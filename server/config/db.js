/*======================================================================================
  PATH: ./server/config/
  -> FILE: db.js
  -------------------------------------------------
  DESCRIPTION: Database config and connection module.
======================================================================================*/

//======================================================================================
//---------------------------------------------------------------------------- [IMPORTS]
const mongoose = require('mongoose');
//================================================================================
//------------------------------------------------------------------------ [STATE]

/**---------------------------------------------------- connectionPromise:
 *  Connection state: 
 *  - Stores in-progress connection to prevent 
 *    unneccesary additional connections.
----------------------------------------------------**/
let connectionPromise = null;

function isProductionEnvironment() {
    return (
        process.env.NODE_ENV === "production" ||
        Boolean(process.env.VERCEL)
    );
}

//======================================================================================
//------------------------------------------------------------------------------- [MAIN]

/**---------------------------------------------------------------- connectDB()):
 *  Establishes and reuses MongoDB connection.
 *  
 *  FEATURES:
 *  - supports local and serverless environments
 *  - Prevents continuous connection attempts
 *  - Failed connections are retried later
----------------------------------------------------------------**/
const connectDB = async () => {

    // Fetch database connection string
    const dbUri = process.env.MONGO_URI;

    if (!dbUri) {
        throw new Error(
            "MONGO_URI is not configured."
        );
    }

    // `readyState` 1 means DB already connected
    // -> Reuse existing connection
    if (mongoose.connection.readyState === 1) {
        return mongoose;
    }

    // If no connection found or not pending, start one
    if (!connectionPromise) {

        // Verify environment
        const isProduction = isProductionEnvironment();

        console.log("DATABASE: Connecting to MongoDB...");

        connectionPromise = mongoose.connect(dbUri, {
            dbName: "codeingbuddy",

            // Wait up to 10 seconds
            serverSelectionTimeoutMS: 10000,

            // Production gets only read access to data
            autoCreate: !isProduction,
            autoIndex: !isProduction
        })
        .then((cibdb) => {
            // Log successful connection
            console.log(
                "DATABASE: Code{ing} Buddy; successfully connected!"

            );

            return cibdb;
        })
        .catch((err) => {
            // Log error type
            console.error("DATABASE: Connection failed.", {
                name: err.name
            });

            throw err;
        })
        .finally(() => {

            // Clear pending connection
            // - Allow future connection attempts when needed
            connectionPromise = null;
        });

    } else if (!isProductionEnvironment()) {
        console.log("DATABASE: Waiting for connection...");
    }

    // Wait then return when DB is availablle
    return await connectionPromise;
};
//------------------------------------------------- [MAIN] connectDB() -> END

//======================================================================================
//----------------------------------------------------------------------------- [EXPORT]
module.exports = connectDB;