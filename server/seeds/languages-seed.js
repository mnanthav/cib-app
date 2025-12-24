/*===========================================================================
  File: ./server/seeds/languages-seed.js
  -------------------------------------------------------------------------
  Desc: Seed data for programming languages collection
    --------------------------------------------------------
    To run: `npm run seed:languages
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//===========================================================================
//------------------------------------------------------------- IMPORTS
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config(
    { path: path.join(__dirname, '..', '..', '.env') }
);
const dbConnect = require('../config/db');
const Language = require('../models/languageModel');
const languagesData = require('./data/data-languages');
//------------------------------------------------------------------
//------------------------------------------------------------- SEED FUNCTION
const seedLanguages = async () => {
    try {
        // Connect to DB:
        console.log('SEED [Languages]: connecting to DB...');
        await dbConnect();

        // Clear existing data:
        console.log('SEED [Languages]: clearing existing data...');
        await Language.deleteMany({});

        // Insert seed data:
        console.log('SEED [Languages]: inserting seed data...');
        const insertedData = await Language.insertMany(languagesData);

        // Log success:
        console.log(`SEED [Languages]: successfully seeded ${insertedData.length} languages (:`);
    } catch (err) {
        // Log error:
        console.error('Error: [Languages] seeding failed:', err.message);
    } finally {
        // Close DB connection:
        console.log('SEED [Languages]: closing DB connection...');
        await mongoose.connection.close();
        process.exit(0);
    }
};
//------------------------------------------------------------------
//------------------------------------------------------------- EXECUTE SEED
seedLanguages();
//===========================================================================
