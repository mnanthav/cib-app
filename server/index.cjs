/*===========================================================================
  File: ./server/index.cjs
  -------------------------------------------------------------------------
  Desc: Serverless entrypoint for Code{ing} Buddy API
        - Express.js + MongoDB backend
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/

//======================================================================================
//---------------------------------------------------------------------------- [IMPORTS]

//------------------------------------------------ Load .env variables
require('dotenv').config(); 

//------------------------------------------------ Core packages
const express = require('express');
const cors = require('cors');
const helmet = require('helmet').default;

//------------------------------------------------ Middleware
// const cookieSession = require('cookie-session');
// const jwt = require('jsonwebtoken');
// const bcrypt = require('bcryptjs');
// const multer = require('multer');
const validator = require('validator');

//------------------------------------------------ Utilities
const morgan = require('morgan');
// const path = require('path');

//------------------------------------------------ DB connection module
const dbConnect = require('./config/db')

//------------------------------------------------ Model routes
const langRoutes = require('./routes/languages.cjs');
const taxonomyRoutes = require('./routes/taxonomies.cjs');
const conceptRoutes = require('./routes/conceptsV2.cjs');
const translationRoutes  = require('./routes/translations.cjs');


//================================================================================
//--------------------------------------------------------------- [EXPRESS SERVER]

//------------------------------------------------ Setup Express app
const app = express();

//------------------------------------------------ Extract .env variables
// Ensure environment variables are number values -> Express

const PORT = Number(process.env.PORT || 8888);

if (
    !Number.isInteger(PORT) ||
    PORT < 1 ||
    PORT > 65535
) {
    throw new Error(
        "PORT must be an integer between 1 and 65535."
    );
}

// const HOST = process.env.HOST || 'localhost';

//================================================================================
//------------------------------------------------------------ [MIDDLEWARE CONFIG]

//------------------------------------------------ Parse JSON req bodies
app.use(express.json()); 

//------------------------------------------------ Parse URL-encoded form data
app.use(express.urlencoded(
    { extended: true }
));

//------------------------------------------------ Enable CORS

const isProduction =      
    process.env.NODE_ENV === "production" ||
    Boolean(process.env.VERCEL);

// Require frontend URL config
if (isProduction && !process.env.CLIENT_URL) {
    throw new Error(
        "CLIENT_URL is required for deployment."
    );
}

// Else, use local dev server
const allowedOrigin = 
    process.env.CLIENT_URL || `http://localhost:3000`;

app.use(cors({
  origin: allowedOrigin
})); 

//------------------------------------------------ Secure HTTP headers
app.use(helmet()); 

//------------------------------------------------ Dev logging
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

//------------------------------------------------ Simple request logger
app.use((req, res, next) => {
  console.log(req.method, req.path);
  next();
});

//================================================================================
//---------------------------------------------------------- [DATABASE CONNECTION]

/**---------------------------------------------------- requireDB():
 *  Verifies DB is connected before processing requests.
----------------------------------------------------**/
async function requireDB(req, res, next) {
    try {
        // Get DB connection
        await dbConnect();

        return next();

    } catch (err) {
        // Log error type
        console.error("DB connection error:", {
            name: err instanceof Error ? err.name : "UnknownError"
        });

        // Client return error
        return res.status(503).json({
            success: false,
            message: "C{i}B; couldn't connect to the database ):"
        });
    }
}
//----------------------------------- requireDB() -> END
//================================================================================
//----------------------------------------------------------------------- [ROUTES]

/**---------------------------------------------------- readOnly():
 *  Restricts public API routes -> read-only HTTP methods.
 *  - Stops unauthorized users from modifying stored data
----------------------------------------------------**/
function readOnly(req, res, next) {

    // CORS preflight check
    // - only allow requests that pull/look at data
    if (
        req.method === "GET" ||
        req.method === "HEAD" ||
        req.method === "OPTIONS"
    ) {
        return next();
    }

    // Disclose supported HTTP methods
    res.set("Allow", "GET, HEAD, OPTIONS");

    // Reject modify requests
    return res.status(405).json({
        success: false,
        message: "CiB's data is read-only (-:"
    });
}
//----------------------------------- readOnly() -> END

//------------------------------------------------ Starter Endpoint

app.get('/api', 
    (req, res) => {res.json({ 
        message: "Welcome to Code{ing} Buddy;'s API! (:" 
    });
});

//------------------------------------------------ Health Status
app.get('/api/health', 
    requireDB,
    (req, res) => res.json({ ok: true })
);

//------------------------------------------------ Models 

app.use('/api/languages', 
    readOnly, requireDB,
    langRoutes
);

app.use('/api/taxonomies', 
    readOnly, requireDB,
    taxonomyRoutes
);

app.use('/api/concepts', 
    readOnly, requireDB,
    conceptRoutes
);

app.use('/api/translate', // No read-only, translator needs POST request
    translationRoutes
);

//================================================================================
//--------------------------------------------------------------- [ERROR HANDLING]

//------------------------------------------------ 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: "Endpoint not found ):",
    message: 
        "The requested API endpoint does not exist."
  });
});

/**---------------------------------------------------- handleError():
 *  Handles errors passed through Express middleware.
 *  =======================================
 *  @param {unknown} err Error passed to Express. 
 *  @param {import('express').Request} req HTTP request. 
 *  @param {import('express').Response} res HTTP response. 
 *  @param {import('express').NextFunction} next Next middleware. 
----------------------------------------------------**/
function handleError(err, req, res, next) {
    // Let express handle errors after sending headers
    if (res.headersSent) {
        return next(err);
    }

    const errorDetails =
        err !== null && typeof err === "object"
            ? /** @type {Record<string, unknown>} */ (err)
            : {};

    if (errorDetails.type === "entity.parse.failed") {
        return res.status(400).json({
            success: false,
            message: "Request body contains invalid JSON."
        });
    }

    if (errorDetails.type === "entity.too.large") {
        return res.status(413).json({
            success: false,
            message: "Request body is too large."
        });
    }
    
    // Log error
    console.error("Unhandled server error:", {
        name: err instanceof Error ? err.name : "UnknownError"
    });

    // Error message
    return res.status(500).json({
        success: false,
        message: "An unexpected server error occurred."
    });
}
//----------------------------------- handleError() -> END

//------------------------------------------------ Global error handler
app.use(handleError);

//================================================================================
//------------------------------------------------------------- [LOCAL DEV SERVER]
if (require.main === module) {
    let devUrl = "127.0.0.1";

    app.listen(PORT, devUrl, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
}

//======================================================================================
//---------------------------------------------------------------------- [EXPORT MODULE]
module.exports = app;

//======================================================================================
//------------------------------------------------------------------------------ [NOTES]
/** NOTES:  
----------------------------------------------------------------------------**/