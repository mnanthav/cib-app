/*===========================================================================
  File: ./server/config/db.js
  -------------------------------------------------------------------------
  Desc: Database config and connection module
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------------
//------------------------------------------------------------- IMPORTS
const mongoose = require('mongoose');
//------------------------------------------------------------------
//------------------------------------------------------------- MAIN: dbConnect
const dbConnect = async (uri) => {
    try {

        const mongoUri = uri || process.env.MONGO_URI;
        if (!mongoUri) {
            throw new Error("MONGO_URI is missing!! Check your '.env' file.")
        }
        const cibdb = await mongoose.connect(mongoUri, {
            dbName: "codeingbuddy"
        });

        console.log(`Connected to MongoDB: ${cibdb.connection.host}`);
    } catch (err) {
        console.error(`Database connection error: ${err.message}`);
        
        // Exit connection failure
        process.exit(1);
    }
};
//------------------------------------------------------------------
//------------------------------------------------------------ EXPORT MODULE
module.exports = dbConnect;
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/