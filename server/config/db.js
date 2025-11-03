/*===========================================================================
  File: ./server/config/db.js
  -------------------------------------------------------------------------
  Desc: Database config and connection module
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
// Imports:
//----------------
const mongoose = require('mongoose');
//------------------------------------------------------------------
const dbConnect = async (mongoURI) => {
    try {
        const cibdb = await mongoose.connect(mongoURI, {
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
// Export module:
//----------------
module.exports = dbConnect;
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/