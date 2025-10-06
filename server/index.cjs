/*===========================================================================
  File: ./server/index.cjs
  -------------------------------------------------------------------------
  Desc: Serverless entrypoint for Code{ing} Buddy API
        - Express.js + MongoDB backend
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------------
// Imports:
//-----------
require('dotenv').config(); // load .env vars
//------------- Core Packages ----------------
const express = req
uire('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
//------------- Middleware -------------------
const cookieSession = require('cookie-session');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
// multer later
const validator = require('validator');
//------------- Utilities --------------------
const morgan = require('morgan');
const path = require('path');
//------------- Model Routes -----------------

//------------------------------------------------------------------
// Initialize & configure express server:
//--------------------------------------
const server = express();
const PORT = process.env.PORT || 8888;
//------------------------------------------------------------------
// Database connection:
//-----------------------

//------------------------------------------------------------------
// Middleware setup:
//--------------------

//------------------------------------------------------------------
// Routes:
//----------

//------------------------------------------------------------------
// Start server:
//----------------

//------------------------------------------------------------------
// Export server:
//-----------------

//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/