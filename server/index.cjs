/*===========================================================================
  File: ./server/index.cjs
  -------------------------------------------------------------------------
  Desc: Serverless entrypoint for Code{ing} Buddy API
        - Express.js + MongoDB backend
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/

//============================================================== [IMPORTS]

//----------------------------------------- Load .env variables
require('dotenv').config(); 

//----------------------------------------- Core packages
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

//----------------------------------------- Middleware
const cookieSession = require('cookie-session');
// const jwt = require('jsonwebtoken');
// const bcrypt = require('bcryptjs');
// const multer = require('multer');
const validator = require('validator');

//----------------------------------------- Utilities
const morgan = require('morgan');
// const path = require('path');

//----------------------------------------- DB connection module
const dbConnect = require('./config/db')

//----------------------------------------- Model routes
const langRoutes = require('./routes/languages.cjs');
const taxonomyRoutes = require('./routes/taxonomies.cjs');
const conceptRoutes = require('./routes/concepts.cjs');


//======================================================= [EXPRESS SERVER]
// Setup Express app

const app = express();

//----------------------------------------- Extract .env variables

const PORT = process.env.PORT || 8888;

// const HOST = process.env.HOST || 'localhost';

//----------------------------------------- Validate MONGO_URI

if (!process.env.MONGO_URI) {
  console.error("Error: MONGO_URI is not set in .env!");
  process.exit(1);
}

//==================================================== [MIDDLEWARE CONFIG]

//----------------------------------------- Parse JSON req bodies

app.use(express.json()); 

//----------------------------------------- Parse URL-encoded form data

app.use(express.urlencoded({ extended: true }));

//----------------------------------------- Enable CORS

const allowedOrigin = process.env.CLIENT_URL || `http://localhost:${PORT}`;

app.use(cors({
  origin: allowedOrigin,
  credentials: true
})); 

//----------------------------------------- Secure HTTP headers

app.use(helmet()); 

//----------------------------------------- Dev logging

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

//----------------------------------------- Sessions

app.use(cookieSession({
  name: "session",
  secret: process.env.SESSION_SECRET || 'cibSecret',
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production', // needs HTTPS (Vercel is HTTPS)
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
}));

//----------------------------------------- Simple request logger

app.use((req, res, next) => {
  console.log(req.method, req.path);
  next();
});


//================================================== [DATABASE CONNECTION]

dbConnect(process.env.MONGO_URI);

//=============================================================== [ROUTES]

//----------------------------------------- Starter Endpoint

app.get('/api', (req, res) => {
  res.json({ message: "Welcome to Code{ing} Buddy;'s API! (:" });
});

app.get("/api/health", (req, res) => res.json({ ok: true }));

//----------------------------------------- Models 

app.use('/api/languages', langRoutes);

app.use('/api/taxonomies', taxonomyRoutes);

app.use('/api/concepts', conceptRoutes);

//======================================================= [ERROR HANDLING]

//----------------------------------------- 404 handler

app.use((req, res) => {
  res.status(404).json({
    error: "Endpoint not found ):",
    message: "The requested API endpoint does not exist."
  });
});

//----------------------------------------- Global error handler

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: "Internal Server Error: something is broken!!",
    message: err.message

  });
});

//------------------------------------------------------------- LOCAL DEV SERVER

if (require.main === module) {

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
}

//------------------------------------------------------------- EXPORT SERVER

module.exports = app;

//===========================================================================np