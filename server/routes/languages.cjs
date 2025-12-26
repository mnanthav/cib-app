/*===========================================================================
  File: ./server/routes/languages.cjs
  -------------------------------------------------------------------------
  Desc: 
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------------
//------------------------------------------------------------- IMPORTS
const express = require('express');
const {
    createLanguage,
    getAllLanguages,
    getLanguage,
    updateLanguage,
    deleteLanguage
} = require('../controllers/languageControllers'); // HTTP-CRUD handlers
const router = express.Router();
//------------------------------------------------------------------
//------------------------------------------------------------- ROUTES
/*------------------------------------------------
    @route    POST    /api/language/
    @desc     Create a new programming language
------------------------------------------------*/
router.post('/', createLanguage);
/*------------------------------------------------
    @route    GET     /api/language/all
    @desc     Get all programming languages
------------------------------------------------*/
router.get('/all', getAllLanguages);
/*------------------------------------------------
    @route    GET     /api/language/:slug
    @desc     Get a programming language by slug
------------------------------------------------*/
router.get('/slug/:slug', getLanguage);
/*------------------------------------------------
    @route    PATCH     /api/language/:slug
    @desc     Update a programming language by slug
------------------------------------------------*/
router.patch('/slug/:slug', updateLanguage);
/*------------------------------------------------
    @route    DELETE     /api/language/:slug
    @desc     Delete a programming language by slug
------------------------------------------------*/
router.delete('/slug/:slug', deleteLanguage);
//------------------------------------------------------------------
//------------------------------------------------------------ EXPORT
module.exports = router;
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/