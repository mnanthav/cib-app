/*======================================================================================
  PATH: ./server/seeds/
  -> FILE: concepts-v2-seed.js
  -------------------------------------------------
  DESCRIPTION: Seeds programming concepts into the concepts_v2 collection.

  Test: npm run seed:concepts:v2 -- --dry-run
  Seed: npm run seed:concepts:v2
======================================================================================*/

//======================================================================================
//---------------------------------------------------------------------------- [IMPORTS]

const mongoose = require('mongoose');
const path = require('path');

const dbConnect = require('../config/db');

const ConceptV2 = require('../models/conceptV2Model');
const conceptsData = require('./data/concepts-data');

const { LANG_ENUM } = require('../constants/enums');

//======================================================================================
//------------------------------------------------------------------------------- [MAIN]

/**---------------------------------------------------------------- seedConcepts:
 *  Validates and inserts new programming concept documents.
 *
 *  BEHAVIOR:
 *  - Validates all seed data before connecting to MongoDB.
 *  - Ensures every concept contains all supported languages.
 *  - Preserves existing concept documents.
----------------------------------------------------------------**/

const seedConcepts = async () => {

    // Determine whether test mode run
    const testRun = process.argv.includes("--dry-run");

    try {

        const validatedData = [];
        const seenSlugs = new Set();

        // Exclude the general/unspecified language identifier.
        const supportedLanguages = LANG_ENUM.filter(
            lang => lang !== "0"
        );

        console.log("SEED [Concepts V2]: Validating seed data...");

        //------------------------------------------------------- Validation

        if (!conceptsData.length) {
            throw new Error("No concept seed data found.");
        }

        for (const data of conceptsData) {

            // Create a local document and compare -> model
            const concept = new ConceptV2(data);

            await concept.validate();

            //------------------------------------------- Duplicate concepts

            if (seenSlugs.has(concept.slug)) {
                throw new Error(
                    `Duplicate concept slug: '${concept.slug}'`
                );
            }

            seenSlugs.add(concept.slug);

            //------------------------------------------- Language

            // Fetch all languages from specific concept
            const languageSlugs = concept.elements.map(
                element => element.langSlug
            );

            // Initial: each concept must include one element for each language
            if (
                languageSlugs.length !== supportedLanguages.length ||
                !supportedLanguages.every(
                    lang => languageSlugs.includes(lang)
                )
            ) {
                throw new Error(
                    `Invalid language coverage: '${concept.slug}'`
                );
            }

            //------------------------------------------- Prepare doc

            // Convert doc -> JS object
            const seedData = concept.toObject();

            // Remove DB generated data
            delete seedData._id;
            delete seedData.__v;

            validatedData.push(seedData);

            console.log(`Validated concept: ${seedData.slug}`);
        }

        //------------------------------------------------------- SUMMARY

        const totalElements = validatedData.reduce(
            (total, concept) => total + concept.elements.length,
            0
        );

        console.log("========================================");
        console.log(`Validated concepts: ${validatedData.length}`);
        console.log(`Validated elements: ${totalElements}`);
        console.log("========================================");

        //------------------------------------------------------- TEST RUN

        // Test mode stops here
        if (testRun) {
            console.log("TEST RUN: Concept validation successful! (:");

            return;
        }

        //------------------------------------------------------- DB CONNECTION

        // Load DB connection on actual seed run
        require('dotenv').config({
            path: path.join(__dirname, '..', '.env')
        });

        console.log("SEED [Concepts V2]: Connecting to DB...");

        await dbConnect();

        // Load model
        await ConceptV2.init();

        //------------------------------------------------------- SEED DATA

        let inserted = 0;
        let skipped = 0;

        for (const data of validatedData) {

            const result = await ConceptV2.updateOne(

                // Check whether concept slug already exists
                {
                    slug: data.slug
                },

                // Insert if none; no overwritting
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

        //------------------------------------------------------- RESULTS

        console.log("========================================");
        console.log(`Collection: ${ConceptV2.collection.name}`);
        console.log(`Processed: ${validatedData.length} concept(s).`);
        console.log(`Inserted: ${inserted} document(s).`);
        console.log(`Skipped: ${skipped} existing document(s).`);
        console.log("========================================");

    } catch (err) {

        console.error(
            "SEED [Concepts V2] failed:",
            err.message
        );

        process.exitCode = 1;

    } finally {

        // Close DB connection
        if (mongoose.connection.readyState !== 0) {

            console.log("SEED [Concepts V2]: Closing DB connection...");

            await mongoose.connection.close();
        }
    }
};

//------------------------------------------------- [MAIN] seedConcepts -> END

//======================================================================================
//----------------------------------------------------------------------- [EXECUTE SEED]
seedConcepts();