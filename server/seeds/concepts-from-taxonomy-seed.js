/*======================================================================================
  PATH: ./server/seeds/
  -> FILE: concepts-from-taxonomy-seed.js
  -------------------------------------------------
  DESCRIPTION: Seed runner for concept colletion to create skeletons from existing 
               taxonomy docs (one doc/component[elements])

  Insert missing/new only (safe) (mode = upsert):
  `node ./seeds/concepts-from-taxonomy-seed.js --level=beginner --mode=upsert`
======================================================================================*/

//======================================================================================
//---------------------------------------------------------------------------- [IMPORTS]
const mongoose = require('mongoose');

const path = require('path');
require('dotenv').config({
    path: path
        .join(__dirname, '..', '.env')
});
console.log('MONGO_URI loaded?', Boolean(process.env.MONGO_URI));

const dbConnect = require('../config/db');
const Taxonomy = require('../models/taxonomyModel');
const Concept = require('../models/conceptModel');

const { 
    LEVEL_ENUM 
} = require('../constants/enums');

const {
    normalizeString
} = require('../utils/seedHelpers');

//================================================================================
//--------------------------------------------------------------------- [BUILDERS]

/**---------------------------------------------------- buildSyntaxSkeleton():
 *  Creates empy syntax example for each element.
 *  - Actual content entered manually later.
----------------------------------------------------**/
function buildSyntaxSkeleton() {

    return [
        {
            slug: "ex-01",
            order: 0,
            code: [],
            output: [],
            explain: "",
            status: "draft",
            tags: []
        }
    ];

}
//----------------------------------- buildSyntaxSkeleton() -> END

/**---------------------------------------------------- buildElementSkeleton():
 *  Converts taxonomy element -> concept element.
 *  
 *  NOTE:
 *  - Taxonomy: WHAT the user learns
 *  - Concept: educational content
----------------------------------------------------**/
function buildElementSkeleton(taxElement) {

    return {
        eSlug: normalizeString(taxElement.slug),
        eTitle: taxElement.title,
        eOrder: taxElement.order ?? 0,

        // Placeholders
        defn: "",
        pseudocode: [],
        pitfalls: [],
        notes: "",
        status: "draft",
        tags: [],
        syntax: buildSyntaxSkeleton(),
    };

}
//----------------------------------- buildElementSkeleton() -> END

/**---------------------------------------------------- buildConceptDocuments():
 *  Generatees and validates one concept document for 
 *  each taxonomy component.
----------------------------------------------------**/
async function buildConceptDocuments(taxonomies) {

    const concepts = [];

    // Track concept IDs; detect dupes
    const seen = new Set();

    // Iterate through each taxonomy
    for (const data of taxonomies) {
        
        // Create instance of the taxonomy to validate
        const taxonomy = new Taxonomy(data);
        await taxonomy.validate();

        for (const mod of taxonomy.modules) {
            for (const comp of mod.components) {
                
                // Generate local concept document
                const concept = new Concept({

                    // Identifiers
                    langSlug: taxonomy.langSlug,
                    level: taxonomy.level,

                    // Module metadata
                    mSlug: mod.slug,
                    mTitle: mod.title,
                    mOrder: mod.order,

                    // Component metadata
                    cSlug: comp.slug,
                    cTitle: comp.title,
                    cOrder: comp.order,

                    // Content
                    summary: "",
                    status: "draft",
                    tags: [],

                    // Convert taxonomy elements -> concept elements
                    elements: comp.elements.map(buildElementSkeleton)
                });

                // Validate with model schema
                await concept.validate();

                // Convert -> JS object
                const seedData = concept.toObject();

                // Remove DB generated fields
                delete seedData._id;
                delete seedData.__v;

                // Construct unique ID to match concept index
                const key = [
                    seedData.langSlug,
                    seedData.level,
                    seedData.mSlug,
                    seedData.cSlug
                ].join("/");

                if (seen.has(key)) {
                    throw new Error(`Duplicate concept: ${key}`)
                }

                seen.add(key);
                concepts.push(seedData);
            }
        }
    }

    return concepts;

}
//----------------------------------- buildConceptDocuments() -> END

/**---------------------------------------------------- mergeElement():
 *  Merge existing element with taxonomy element.
 *  - preserve content but update/refresh title/order
----------------------------------------------------**/
function mergeElement(currentEle, newTaxEle) {
    const merged = {
        ...currentEle,
        title: newTaxEle.title || currentEle.title || "",
        order: typeof newTaxEle.order === "number" ? newTaxEle.order : (currentEle.order ?? 0),

        // Check fields: status + tags + syntax
        status: currentEle.status || "draft",
        tags: Array.isArray(currentEle.tags) ? currentEle.tags : [],
        syntax: Array.isArray(currentEle.syntax) ? currentEle.syntax : [],
    };

    // Check if syntax items have status + order + at least one example
    if (!merged.syntax.length) { // if empty, build skeleton
        merged.syntax = buildSyntaxSkeleton();
    }

    // Otherwise, check each syntax item for all other fields
    merged.syntax = merged.syntax.map((syn, idx) => ({
        slug: syn.slug || `ex-${String(idx + 1).padStart(2, '0')}`,
        order: typeof syn.order === "number" ? syn.order : idx,
        caption: syn.caption ?? "",
        code: syn.code ?? "",
        output: syn.output ?? "",
        explain: syn.explain ?? "",
        status: syn.status || "draft",
        tags: Array.isArray(syn.tags) ? syn.tags : [],
    }));

    return merged;
}

//======================================================================================
//------------------------------------------------------------------------------- [MAIN]

/**---------------------------------------------------------------- seedConceptsFromTaxonomy():
 *  Generates missing/new concept docs from taxonomies.
 *  
 *  Behavior:
 *  - Validates all docs before inserting
 *  - Preserves existing content
----------------------------------------------------------------**/
async function seedConceptsFromTaxonomy(
    { 
        level = "beginner", 
        mode = "upsert" 
    } = {}
) {
    // Test mode instance
    const testRun = process.argv.includes("--dry-run");

    try {
        // Assign arguments -> local variables
        const conceptLv = normalizeString(level);
        const conceptMode = normalizeString(mode);

        // Prevent unfamiliar difficulty level
        if (!LEVEL_ENUM.includes(conceptLv)) {
            throw new Error(`Unsupported level: '${conceptLv}'.`);
        }

        // Prevent unfamiliar seed mode
        if (conceptMode !== "upsert") {
            throw new Error(`Unsupported seed mode: '${conceptMode}'.`)
        }

        let taxonomies;

        if (testRun) {

            // Test mode only available for beginner
            if (conceptLv !== "beginner") {
                throw new Error(
                    `No local seed data available for '${conceptLv}'.`
                );
            }

            // Read seed data w/o connecting to DB
            taxonomies = require("./data/0-taxonomies-beginner");

        } else {

            // Not test mode connect -> DB
            console.log("SEED [Concepts]: Connecting to DB...");
            
            await dbConnect();

            // Fetch existing taxonomy docs
            taxonomies = await Taxonomy.find({
                level: conceptLv
            }).lean();

        }

        // Prevent success when no taxonomy exists for a level
        if (!taxonomies.length) {
            throw new Error(
                `No taxonomies found for '${conceptLv}'.`
            );
        }

        console.log("SEED [Concepts]: Building concept documents...");

        // Create and validate all concepts
        const concepts = await buildConceptDocuments(taxonomies);

        if (!concepts.length) {
            throw new Error(
                "No concept documents were created."
            );
        }

        // Count the total number of elements from data
        const totalElements = concepts.reduce(
            (total, concept) => total + concept.elements.length,
            0
        );

        console.log(`Validated concepts: ${concepts.length}`);
        console.log(`Validated elements: ${totalElements}`);

        // Stop test run
        if (testRun) {
            console.log(
                "TEST RUN: Concept validation successful!"
            );

            return;
        }

        // Temp counters
        let inserted = 0;
        let skipped = 0;

        // Iterate through each built concept doc
        for (const data of concepts) {
            
            const result = await Concept.updateOne(
                // Check whether concept's unique index exists
                // langSlug/level/mSlug/cSlug
                {
                    langSlug: data.langSlug,
                    level: data.level,
                    mSlug: data.mSlug,
                    cSlug: data.cSlug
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
        console.log(`Processed: ${concepts.length}`);
        console.log(`Inserted: ${inserted} document(s).`);
        console.log(`Skipped: ${skipped} existing document(s).`);
        console.log("========================================");

        console.log("SEED [Concepts]: Closing DB connection...");
        
    } finally {

        // Close DB connection
        await mongoose.connection.close();

    }
}
//------------------------------------------------- [MAIN] seedConceptsFromTaxonomy() -> END

//================================================================================
//--------------------------------------------------------------------- [CMD ARGS]
const levelArg = process.argv.find(
    (lv) => lv.startsWith('--level=')
);
const modeArg = process.argv.find(
    (md) => md.startsWith('--mode=')
);

const level = levelArg ? levelArg.split("=")[1] : "beginner";
const mode = modeArg ? modeArg.split("=")[1] : "upsert";

//======================================================================================
//----------------------------------------------------------------------- [EXECUTE SEED]

seedConceptsFromTaxonomy({ level, mode })
    .catch((err) => {

        console.error(
            "SEED [Concepts] failed:", 
            err
        );

        process.exit(1);

    }
);

//======================================================================================
//------------------------------------------------------------------------------ [NOTES]
/** NOTES:  
----------------------------------------------------------------------------**/