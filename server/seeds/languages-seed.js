/*======================================================================================
  PATH: ./server/seeds/
  -> FILE: languages-seed.js
  -------------------------------------------------
  DESCRIPTION: Seed runner for programming languages collection

  Command script: `npm run seed:languages`
======================================================================================*/

//======================================================================================
//---------------------------------------------------------------------------- [IMPORTS]
const mongoose = require('mongoose');

require('dotenv').config({
    path: require('path')
        .join(__dirname, '..', '.env')
});
console.log('MONGO_URI loaded?', Boolean(process.env.MONGO_URI));

const dbConnect = require('../config/db');

const Language = require('../models/languageModel');
const languagesData = require('./data/languages-data');

//======================================================================================
//------------------------------------------------------------------------------- [MAIN]

/**---------------------------------------------------------------- seedLanguages:
 *  Seeds 'new' programming language documents.
 * 
 *  BEHAVIOR:
 *  - Validates data before DB connection
 *  - Preserves existing language docs
 *  - Supports dry-run testing
----------------------------------------------------------------**/
const seedLanguages = async () => {

    // Determine test mode
    const testRun = process.argv.includes("--dry-run");

    try {
        // Initialize empty array to record validated docs
        const validatedData = [];

        console.log('SEED [Languages]: Validating seed data...');

        // Start new document validation
        for (const data of languagesData) {

            // Create instance of 'new' language doc
            const language = new Language(data);

            // Doc -> model validator
            await language.validate();

            // Convert doc -> JS object
            const seedData = language.toObject();

            // Remove DB generated fields
            delete seedData._id;
            delete seedData.__v;

            // Push doc to array
            validatedData.push(seedData);

            // Log successful validation
            console.log(
                `Validated language: ${seedData.slug}`
            );
        }

        // Test mode does NOT connect with MongoDB
        if (testRun) {
            console.log(
                `TEST RUN:  ${validatedData.length} languages validated successfully.`
            );

            return;
        }

        // Start DB connection
        console.log("SEED [Languages]: Connecting to DB...");

        await dbConnect();

        // Count inserted and skipped docs
        let inserted = 0;
        let skipped = 0;

        // Iterate through validated languages
        for (const data of validatedData) {

            const result = await Language.updateOne(
                
                // Check whether slug already exists in DB
                { 
                    slug: data.slug 
                },

                // Insert data if the doc doesnt exist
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

    } catch (err) {
        console.error("SEED [Languages] failed:", err.message);

        // Exit process with failure
        process.exitCode = 1;

    } finally {

        // Close DB connection
        console.log("SEED [Languages]: Closing DB connection...");
        await mongoose.connection.close();
    }
};
//------------------------------------------------- [MAIN] seedLanguages -> END

//======================================================================================
//----------------------------------------------------------------------- [EXECUTE SEED]
seedLanguages();

//======================================================================================
//------------------------------------------------------------------------------ [NOTES]
/** NOTES:  
----------------------------------------------------------------------------**/

