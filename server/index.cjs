/*===========================================================================
  File: ./server/index.cjs
  -------------------------------------------------------------------------
  Desc: Serverless entrypoint for Code{ing} Buddy API
        - Express.js + MongoDB backend
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------------
//------------------------------------------------------------- IMPORTS
// Load .env variables
require('dotenv').config(); 
// Core packages
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
//------------------------------------------------
// Middleware
const cookieSession = require('cookie-session');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
// const multer = require('multer');
const validator = require('validator');
//------------------------------------------------
// Utilities
const morgan = require('morgan');
const path = require('path');
//------------------------------------------------
// Database connection module
const dbConnect = require('./config/db')
//------------------------------------------------
// Model Routes:
const langRoutes = require('./routes/languages.cjs');
const taxonomyRoutes = require('./routes/taxonomies.cjs');
const conceptRoutes = require('./routes/concepts.cjs');
//------------------------------------------------------------------
//------------------------------------------------------------- EXPRESS SERVER SETUP
const server = express();
//------------------------------------------------
// Environment variables
const PORT = process.env.PORT || 8888;
// const HOST = process.env.HOST || 'localhost';

// Validate MONGO_URI
if (!process.env.MONGO_URI) {
  console.error("Error: MONGO_URI is not defined in environment variables.");
  process.exit(1);
}
//------------------------------------------------
// Connect to MongoDB
dbConnect(process.env.MONGO_URI);
//------------------------------------------------------------------
//------------------------------------------------------------- MIDDLEWARE CONFIG
server.use(express.json()); // Parse JSON req bodies
server.use(express.urlencoded({ 
  extended: true 
})); // Parse URL-encoded form data
server.use(cors()); // Enable CORS
server.use(helmet()); // Secure HTTP headers
//------------------------------------------------
// Dev logging
if (process.env.NODE_ENV !== 'production') {
  server.use(morgan('dev'));
}
//------------------------------------------------
// Sessions
server.use(cookieSession({
  name: "session",
  secret: process.env.SESSION_SECRET || 'cibSecret',
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
}));
//------------------------------------------------
// Simple request logger
server.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});
//------------------------------------------------------------------
//------------------------------------------------------------- ROUTES
// Starter EP: '/api'
server.get('/api', (req, res) => {
  res.json({
    message: "Welcome to Code{ing} Buddy;'s API! (:"
  });
});
//------------------------------------------------
// Models -
server.use('/api/language', langRoutes);
server.use('/api/taxonomy', taxonomyRoutes);
server.use('/api/concept', conceptRoutes);
//------------------------------------------------
// 404 handler
server.use((req, res) => {
  res.status(404).json({
    error: "Endpoint not found"
  })
});
//------------------------------------------------
// Global error handler
server.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: "Internal Server Error: something is broken!!",
    message: err.message
  });
});
//------------------------------------------------------------------
//------------------------------------------------------------- START SERVER
server.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});
//------------------------------------------------------------------
//------------------------------------------------------------- EXPORT SERVER
// module.exports = server;
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/