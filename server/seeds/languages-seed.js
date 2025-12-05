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
const monggoose = require('mongoose');
const path = require('path');
require('dotenv').config({
    path: path.join(__dirname, '..', '..', '.env')
});
const dbConnect = require('../config/db');
const Language = require('../models/languageModel');
const languagesData = require('./data/langs-data');
//------------------------------------------------------------------
//------------------------------------------------------------- SEED FUNCTION
const seedLanguages = async () => {
    try {
        console.log('SEED [Languages]: connecting to DB...');
        await dbConnect();

        console.log('SEED [Languages]: clearing existing data...');
        await Language.deleteMany({}); // dev mode: wipe existing data

        console.log('SEED [Languages]: inserting seed data...');
        const insertedData = await Language.insertMany(languagesData); // insert 'new' seed data

        console.log(`SEED [Languages]: successfully seeded ${insertedData.length} languages (:`);
    } catch (err) {
        console.error('Error: [Languages] seeding failed:', err.message);
    } finally {
        console.log('SEED [Languages]: closing DB connection...');
        await monggoose.connection.close();
        process.exit(0);
    }
};
//------------------------------------------------------------------
//------------------------------------------------------------- EXECUTE SEED
seedLanguages();
//===========================================================================
