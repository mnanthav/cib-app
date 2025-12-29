/*===========================================================================
  File: ./server/seeds/taxonomies-seed.js
  ---------
  Created on: 2025-12-23
  -------------------------------------------------------------------------
  Desc: Seed runner for taxonomy collection (beginner, intermediate, advanced)
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------- IMPORTS
const mongoose = require('mongoose');
const minimist = require('minimist');
require('dotenv').config({
    path: require('path').join(__dirname, '..', '.env')
});
//------------------------------------------------
const dbConnect = require('../config/db');
const Taxonomy = require('../models/taxonomyModel');
//------------------------------------------------------------- HELPERS
const exitSeedFnc = (msg) => {
  console.log("Exiting Seed:", msg);
  process.exit(1);
};
const normalizeString = (str) => {
  return String(str ?? "").trim().toLowerCase();
};
const assertUnique = (items, getKey, context) => {
  const seen = new Set();
  for (const item of items) {
    const key = getKey(item);
    if (!key) exitSeedFnc(`${context}: missing key`);
    if (seen.has(key)) exitSeedFnc(`${context}: duplicate key '${key}'`);
    seen.add(key);
  }
};
const assertUniqueOrder = (items, context) => {
  const seen = new Set();
  for (const item of items) {
    const order = item?.order ?? 0;
    if (seen.has(order)) die(`${context}: duplicate order '${order}'`);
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
//------------------------------------------------------------- SEED FUNCTION
async function seedTaxonomies(
  { mode = "reset", file = "0-taxonomies-beginner" } = {}
) {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    exitSeedFnc("MONGO_URI not defined in .env");
  }
  // load specified taxonomy seed file dynamically
  const seedPath = `./data/${file}`;
  let taxonomies;
  try {
    taxonomies = require(seedPath);
  } catch (err) {
    exitSeedFnc(`Failed to load taxonomy seed file at '${seedPath}.js': ${err.message}`);
  }

  // Connect to MongoDB
  console.log("SEED [Taxonomies]: Connecting to DB...");
  await dbConnect(mongoUri);

  // Validate seed data
  console.log(`SEED [Taxonomies]: Validating taxonomy seed data '${file}'...`);
  validateAll(taxonomies);

  // Seed according to mode
  if (mode === "reset") { // reset mode
    // Delete all existing docs
    console.log("SEED [Taxonomies]: Reset mode: deleting ALL existing taxonomy docs...");
    await Taxonomy.deleteMany({});

    // Insert seed data
    console.log("SEED [Taxonomies]: Inserting taxonomy seed data...");
    const inserted = await Taxonomy.insertMany(taxonomies, { ordered: true });

    // Success log
    console.log(`SEED [Taxonomies]: Successfully seeded ${inserted.length} taxonomy docs (:`);

  } else if (mode === "upsert") { // upsert mode
    // Upsert each taxonomy by langSlug + level
    console.log("SEED [Taxonomies]: Upsert mode: updating/inserting taxonomy docs by (langSlug + level)...");
    let count = 0;

    // for each taxonomy in the seed data
    for (const taxonomy of taxonomies) {
      // normalize keys
      const langSlug = normalizeString(taxonomy.langSlug);
      const level = normalizeString(taxonomy.level);

      // upsert data by langSlug + level
      await Taxonomy.findOneAndUpdate(
        { langSlug, level },
        { ...taxonomy, langSlug, level },
        { upsert: true, new: true, runValidators: true }
      );

      count++;
    }

    console.log(`SEED [Taxonomies]: Successfully upserted ${count} taxonomy docs (:`);
  } else {
    exitSeedFnc(`SEED [Taxonomies]: Unknown seed mode '${mode}'. Use 'reset' or 'upsert'.`);
  }

  console.log("SEED [Taxonomies]: Closing DB connection...");
  await mongoose.connection.close();
  process.exit(0);
}
//------------------------------------------------------------------
const modeArg = process.argv.find((mode) => mode.startsWith('--mode='));
const fileArg = process.argv.find((file) => file.startsWith('--file='));

const mode = modeArg ? modeArg.split("=")[1] : "reset";
const file = fileArg ? fileArg.split("=")[1] : "0-taxonomies-beginner";

//------------------------------------------------------------ EXECUTE SEED
seedTaxonomies({ mode, file }).catch((err) => {
  console.error("SEED [Taxonomies]: Failed during seeding:", err);
  process.exit(1);
});
//===========================================================================

//-----------------------------
// 
// {/*  */}
/*  */
/* 
*/