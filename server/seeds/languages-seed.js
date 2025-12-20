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
require('dotenv').config({
    path: require('path').join(__dirname, '..', '.env')
});
console.log('MONGO_URI loaded?', Boolean(process.env.MONGO_URI));
//------------------------------------------------
const dbConnect = require('../config/db');
const Language = require('../models/languageModel');
const languagesData = require('./data/languages-data');
//------------------------------------------------------------------
//------------------------------------------------------------- SEED FUNCTION
const seedLanguages = async () => {
    try {
        // connect to DB
        console.log('SEED [Languages]: connecting to DB...');
        await dbConnect(process.env.MONGO_URI);
        //--------------------------------------------------
        // clear existing data
        console.log('SEED [Languages]: clearing existing data...');
        await Language.deleteMany({}); // dev mode: wipe existing data
        //--------------------------------------------------
        // insert seed data
        console.log('SEED [Languages]: inserting seed data...');
        const insertedData = await Language.insertMany(languagesData); // insert 'new' seed data
        //--------------------------------------------------
        // success response
        console.log(`SEED [Languages]: successfully seeded ${insertedData.length} languages (:`);
        //--------------------------------------------------
    } catch (err) {
        // error response
        console.error('Error: [Languages] seeding failed:', err.message);
        //--------------------------------------------------
    } finally {
        // close DB connection
        console.log('SEED [Languages]: closing DB connection...');
        await mongoose.connection.close();
        process.exit(0);
        //--------------------------------------------------
    }
};
//------------------------------------------------------------------
//------------------------------------------------------------- EXECUTE SEED
seedLanguages();
//===========================================================================
