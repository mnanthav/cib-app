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
    @route    POST    /api/languages/
    @desc     Create a new programming language
------------------------------------------------*/
router.post('/', createLanguage);
/*------------------------------------------------
    @route    GET     /api/languages/list
    @desc     Get all programming languages
------------------------------------------------*/
router.get('/list', getAllLanguages);
/*------------------------------------------------
    @route    GET     /api/languages/:slug
    @desc     Get a programming language by slug
------------------------------------------------*/
router.get('/slug/:slug', getLanguage);
/*------------------------------------------------
    @route    PATCH     /api/languages/:slug
    @desc     Update a programming language by slug
------------------------------------------------*/
router.patch('/slug/:slug', updateLanguage);
/*------------------------------------------------
    @route    DELETE     /api/languages/:slug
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