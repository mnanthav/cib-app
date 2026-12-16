/*======================================================================================
  PATH: ./server/seeds/
  -> FILE: taxonomies-seed.js
  -------------------------------------------------
  DESCRIPTION: Seed runner for taxonomy collection (beginner, intermediate, advanced, general)

  Command script: `npm run seed:taxonomies`
======================================================================================*/

//======================================================================================
//---------------------------------------------------------------------------- [IMPORTS]
const mongoose = require('mongoose');

require('dotenv').config({
    path: require('path')
        .join(__dirname, '..', '.env')
});
console.log('MONGO_URI loaded?', Boolean(process.env.MONGO_URI));

//------------------------------------------------
const dbConnect = require('../config/db');

const Taxonomy = require('../models/taxonomyModel');


//================================================================================
//---------------------------------------------------------------------- [HELPERS]
const exitSeedFnc = (msg) => {
  
    // Caller will handle error and close DB connection
    throw new Error(msg);
};

const normalizeString = (str) => {

  return String(str ?? "")
    .trim()
    .toLowerCase();
};

const assertUnique = (items, getKey, context) => {
  const seen = new Set();

  for (const item of items) {
    const key = getKey(item);

    if (!key) 
        exitSeedFnc(`${context}: missing key`);

    if (seen.has(key)) 
        exitSeedFnc(`${context}: duplicate key '${key}'`);

    seen.add(key);
  }
};

const assertUniqueOrder = (items, context) => {
  const seen = new Set();

  for (const item of items) {
    const order = item?.order ?? 0;

    if (seen.has(order)) {
        exitSeedFnc(`${context}: duplicate order '${order}'`);
    }

    seen.add(order);
  }
};
//---------------------------------------------------- VALIDATE ONE TAXONOMY
const validateTaxonomy = (taxonomy) => {
  const taxonomyBase = `[${taxonomy.langSlug}/${taxonomy.level}]`;

  if (!taxonomy.langSlug) {
    exitSeedFnc(`${taxonomyBase}: missing langSlug`);
  }
  if (!taxonomy.level) {
    exitSeedFnc(`${taxonomyBase}: missing level`);
  }
  if (!Array.isArray(taxonomy.modules)) {
    exitSeedFnc(`${taxonomyBase}: modules should be an array`);
  }

  // modules: unique slug + order
  assertUnique(
    taxonomy.modules,
    (mod) => normalizeString(mod.slug), `${taxonomyBase} modules`
  );
  assertUniqueOrder(
    taxonomy.modules,
    `${taxonomyBase} modules`
  );

  for (const module of taxonomy.modules) {
    const modTaxonomy = `${taxonomyBase} module("${module.slug}")`;
    
    if (!module.title) {
      exitSeedFnc(`${modTaxonomy}: missing title`);
    }
    if (!Array.isArray(module.components)) {
      exitSeedFnc(`${modTaxonomy}: components should be an array`);
    }

    // components: unique slug + order
    assertUnique(
      module.components,
      (comp) => normalizeString(comp.slug), `${modTaxonomy} components`
    );
    assertUniqueOrder(
      module.components,
      `${modTaxonomy} components`
    );

    for (const component of module.components) {
      const compTaxonomy = `${modTaxonomy} component("${component.slug}")`;

      if (!component.title) {
        exitSeedFnc(`${compTaxonomy}: missing title`);
      }
      if (!Array.isArray(component.elements)) {
        exitSeedFnc(`${compTaxonomy}: elements should be an array`);
      }

      // elements: unique slug + order
      assertUnique(
        component.elements,
        (el) => normalizeString(el.slug), `${compTaxonomy} elements`
      );
      assertUniqueOrder(
        component.elements,
        `${compTaxonomy} elements`
      );

      for (const element of component.elements) {
        const elTaxonomy = `${compTaxonomy} element("${element.slug}")`;
        if (!element.title) {
          exitSeedFnc(`${elTaxonomy}: missing title`);
        }
      }
    }
  }
};
const validateAll = (taxonomies) => {
  if (!Array.isArray(taxonomies)) {
    exitSeedFnc(`Taxonomies seed data should be an array`);
  }

  // Top-level uniqueness by langSlug + level
  const keySet = new Set();
  for (const taxonomy of taxonomies) {
    const key = `${normalizeString(taxonomy.langSlug)}::${normalizeString(taxonomy.level)}`;
    if (keySet.has(key)) {
      exitSeedFnc(`Duplicate taxonomy for key '${key}'`);
    }
    keySet.add(key);
  }

  // Validate each taxonomy doc deeply
  for (const taxonomy of taxonomies) {
    validateTaxonomy(taxonomy);
  }
};

//======================================================================================
//------------------------------------------------------------------------------- [MAIN]

/**---------------------------------------------------------------- seedTaxonomies():
 *  Validates and seeds missing taxonomy documents.
 * 
 *  Behavior:
 *  - Each doc is identified by: langSlug + level
 *  - Existing docs are preserved.
----------------------------------------------------------------**/
async function seedTaxonomies(
  { 
    mode = "upsert", 
    file = "0-taxonomies-beginner" 
  } = {}
) {
    const testRun = process.argv.includes("--dry-run");

    try {
        // Prevent unfamiliar seed mode
        if (mode != "upsert") {
            exitSeedFnc(`Unsupported seed mode: '${mode}'.`)
        }

        // Load requested taxonomy seed file
        const seedPath = `./data/${file}`;
        const taxonomies = require(seedPath);

        // Run hierarchy validation helpers
        validateAll(taxonomies);

        // Record validated docs
        const validatedData = [];

        console.log('SEED [Taxonomies]: Validating seed data...');

        // Iterate through each taxonomy with the model schema
        for (const data of taxonomies) {

            // Create instance of 'new' taxonomy doc
            const taxonomy = new Taxonomy(data);

            // Call model validator
            await taxonomy.validate();

            // Doc -> JS object
            const seedData = taxonomy.toObject();

            // Remove DB generated fields
            delete seedData._id;
            delete seedData.__v;

            // Push to array
            validatedData.push(seedData);

            console.log(
                `Validated taxonomy: ${seedData.langSlug}/${seedData.level}`
            );
        }

        // Test mode: exit before DB connection
        if (testRun) {
            console.log(
                `TEST RUN: ${validatedData.length} taxonomies validated successfully.`
            );

            return;
        }

        // Start DB connection
        console.log("SEED [Taxonomies]: Connecting to DB...")

        await dbConnect();

        // Initialize counters
        let inserted = 0;
        let skipped = 0;

        // Iterate through validated taxonomies
        for (const data of validatedData) {
            
            const result = await Taxonomy.updateOne(
                // Check whether same `langSlug` and `level` pair exists
                {
                    langSlug: data.langSlug,
                    level: data.level
                },

                // Insert if none exists
                {
                    $setOnInsert: data
                },

                {
                    upsert: true,
                    runValidators: true
                }
            );

            if (result.upsertedCount > 0) {
                inserted++;
            } else {
                skipped++;
            }
        }

        console.log("========================================");
        console.log(`Inserted: ${inserted} document(s).`);
        console.log(`Skipped: ${skipped} existing document(s).`);
        console.log("========================================");

        console.log("SEED [Taxonomies]: Closing DB connection...");

    } finally {

        // Close DB connection
        await mongoose.connection.close();

    }
}
//------------------------------------------------- [MAIN] seedTaxonomies() -> END

//================================================================================
//--------------------------------------------------------------------- [CMD ARGS]
const modeArg = process.argv.find(
    (mode) => mode.startsWith('--mode=')
);
const fileArg = process.argv.find(
    (file) => file.startsWith('--file=')
);

const mode = modeArg ? modeArg.split("=")[1] : "upsert";
const file = fileArg ? fileArg.split("=")[1] : "0-taxonomies-beginner";

//======================================================================================
//----------------------------------------------------------------------- [EXECUTE SEED]
seedTaxonomies(
    { mode, file }
).catch((err) => {
  console.error(
    "SEED [Taxonomies] failed:", 
    err.message
  );

  // Exit process with failure
  process.exitCode = 1;
});

//======================================================================================
//------------------------------------------------------------------------------ [NOTES]
/** NOTES:  
----------------------------------------------------------------------------**/
//===========================================================================

//-----------------------------
// 
// {/*  */}
/*  */
/* 
*/