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
// Cache connection across hot reloads / serverless invocations
let cached = global.__mongoose;
if (!cached) {
    cached = global.__mongoose = { conn: null, promise: null };
}
//------------------------------------------------------------- MAIN: dbConnect
const dbConnect = async (uri) => {
    const mongoUri = uri || process.env.MONGO_URI;
    if (!mongoUri) {
        throw new Error("MONGO_URI is missing!! Check your Vercel env vars / '.env' file.")
    }
    // If already connected, reuse it
    if (cached.conn) {
        return cached.conn;
    }
    // If a connection in progress, wait for it
    if (!cached.promise) {
        cached.promise = mongoose.connect(mongoUri, {
            dbName: "codeingbuddy"
        });
    }

    cached.conn = await cached.promise;
    console.log(`Connected to MongoDB: ${cached.conn.connection.host}`);
    return cached.conn;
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
try {

        const cibdb = await mongoose.connect(mongoUri, {
            dbName: "codeingbuddy"
        });

        console.log(`Connected to MongoDB: ${cibdb.connection.host}`);
    } catch (err) {
        console.error(`Database connection error: ${err.message}`);
        
        // Exit connection failure
        process.exit(1);
    }
*/