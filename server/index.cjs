/*===========================================================================
  File: ./server/index.cjs
  -------------------------------------------------------------------------
  Desc: Serverless entrypoint for Code{ing} Buddy API
        - Express.js + MongoDB backend
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------- IMPORTS
require('dotenv').config();                       // Load env vars from .env
//----------------------------------------- Core packages
const express = require('express');               // Node.js framework for server functions
const cors = require('cors');                     // Allow cross-origin requests
const helmet = require('helmet');                 // Secure HTTP headers
//----------------------------------------- Middleware
const cookieSession = require('cookie-session');  // Store user cookie sessions
const validator = require('validator');           // Validate and sanitize inputs
//----------------------------------------- Utilities
const morgan = require('morgan');                 // Dev logging
//----------------------------------------- DB connection module
const connectDB = require('./config/db')
//----------------------------------------- Model routes
const langRoutes = require('./routes/languages.cjs');
//------------------------------------------------------------- EXPRESS SERVER SETUP
const app = express();
//------------------------------------------ Extract .env vars
const PORT = process.env.PORT || 8888;
const HOST = process.env.HOST || 'http://localhost';
//------------------------------------------ Validate MONGO_URI
if (!process.env.MONGO_URI) {
  console.error("Error: MONGO_URI is not set in .env/environment variables!");

  process.exit(1);
}
//------------------------------------------------------------- DATABASE CONNECTION
connectDB();
//------------------------------------------------------------- MIDDLEWARE CONFIG
//--------------------------------- Parse JSON req bodies
app.use(express.json());
//--------------------------------- Parse URL-encoded form data
app.use(express.urlencoded({ extended: true }));
//--------------------------------- Enable CORS
app.use(cors());
//--------------------------------- Secure HTTP headers
app.use(helmet());
//--------------------------------- Logging - only in dev mode
if (process.env.NODE_ENV !== 'production') app.use(morgan('dev'));
//--------------------------------- Sessions
app.use(cookieSession({
  name: "session",
  secret: process.env.SESSION_SECRET || 'cibSecret',
  httpOnly: true
}));
//--------------------------------- Simple request logger
app.use((req, res, next) => {
  // Log HTTP request type and path
  console.log(req.method, req.path);
  
  next();
});
//------------------------------------------------------------- ROUTES
//-------------------------------------------- Starter endpoint
app.get('/api', (req, res) => {
  res.json({
    message: `Welcome to Code{ing} Buddy;'s API! (:`
  });
});
//-------------------------------------------- Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});
//------------------------------------------ Models 
app.use('/api/languages', langRoutes);
//------------------------------------------------------------- ERROR HANDLING
//---------------------------------------- 404 handler
app.use((req, res) => {
  // Log unhandled request
  console.log(`404 - Not Found: ${req.method} ${req.originalUrl}`);

  res.status(404).json({
    error: "Endpoint not found ):",
    message: "The requested API endpoint does not exist."
  });
});
//---------------------------------------- Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack); // Log error stack trace

  res.status(500).json({
    error: "Internal Server Error: something is broken!!",
    message: err.message
  });
});
//------------------------------------------------------------- START SERVER
app.listen(PORT, () => {
  console.log(`Server is running on ${HOST}:${PORT}`);
});
//------------------------------------------------------------- EXPORT SERVER
module.exports = app;
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 
//------------------------------------------------------------- IMPORTS
//----------------------------------------- Load .env variables

//----------------------------------------- Core packages

//----------------------------------------- Middleware
// const jwt = require('jsonwebtoken');
// const bcrypt = require('bcryptjs');
// const multer = require('multer');
//----------------------------------------- Utilities
// const path = require('path');
//----------------------------------------- DB connection module
//----------------------------------------- Model routes
const taxonomyRoutes = require('./routes/taxonomies.cjs');
const conceptRoutes = require('./routes/concepts.cjs');
//------------------------------------------------------------- EXPRESS SERVER SETUP
//----------------------------------------- Extract .env variables
//----------------------------------------- Validate MONGO_URI
//------------------------------------------------------------- MIDDLEWARE CONFIG
//----------------------------------------- Parse JSON req bodies
//----------------------------------------- Parse URL-encoded form data
//----------------------------------------- Enable CORS
const allowedOrigins = [
  process.env.CLIENT_URL,
  "http://localhost:3000",
  "http://127.0.0.1:3000"
].filter(Boolean);
const corsOpts = {
  origin(origin, callback) {
    if (!origin) return callback (null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);

    return callback(new Error(`CORS blocked: ${origin}`))
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOpts));
*/
//app.options(/.*/, cors(corsOpts)); // enable pre-flight for all routes
/*
//----------------------------------------- Secure HTTP headers
//----------------------------------------- Dev logging

//----------------------------------------- Sessions
app.use(cookieSession({
  secure: process.env.NODE_ENV === 'production', // needs HTTPS (Vercel is HTTPS)
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
}));
//----------------------------------------- Simple request logger

//------------------------------------------------------------- DATABASE CONNECTION
//------------------------------------------------------------- ROUTES
//----------------------------------------- Starter EP: '/api'

//----------------------------------------- Models 

app.use('/api/taxonomies', taxonomyRoutes);
app.use('/api/concepts', conceptRoutes);
//------------------------------------------------------------- ERROR HANDLING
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
//------------------------------------------------------------- START SERVER
app.listen(PORT, () => {
  console.log(`Server is running on port: ${PORT}`);
});
//------------------------------------------------------------- EXPORT SERVER
module.exports = app;
//===========================================================================
*/