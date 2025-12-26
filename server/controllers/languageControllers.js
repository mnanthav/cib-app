/*===========================================================================
  File: ./server/controllers/langControllers.js
  -------------------------------------------------------------------------
  Desc: Handler functions for language routes
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------- IMPORTS
const Language = require('../models/languageModel');
//------------------------------------------------------------------
//------------------------------------------------------------- HELPERS
const {
    normalizeString,
    handleSuccess,
    handleNotFound,
    catchError,
} = require('../utils/controllerHelpers');

//------------------------------------------------------------------
//------------------------------------------------------------- CONTROLLERS
/*---------------------------- 
    CREATE a new language
    POST => '/api/language/'
---------------------------- */
const createLanguage = async (req, res) => {
    const langData = req.body;

    try {
        // create a new language document
        const lang = new Language(langData);

        // save to DB
        const savedLang = await lang.save();

        // success response
        return handleSuccess(
            res,
            201,
            `Language '${savedLang.name}' created successfully (:`,
            savedLang
        );
    } 
    catch (err) {
        console.log("Error in 'createLanguage()':", err);
        return catchError(
            err,
            res,
            "Failed to create language ):"
        );
    }
};
/*----------------------------
    GET ALL languages
    GET => '/api/language/all'
---------------------------- */
const getAllLanguages = async (req, res) => {
    try {
        // no filters; sorted by returning last created first
        const languages = await Language.find({}).sort({ createdAt: -1 });

        // success response
        return handleSuccess(
            res,
            200,
            "All languages retrieved successfully (:",
            languages
        );
    } 
    catch (err) {
        console.log("Error in 'getAllLanguages()':", err);
        return catchError(
            err,
            res,
            "Failed to retrieve languages ):"
        );
    }
};
/*----------------------------
    GET a language by slug
    GET => '/api/language/:slug'
---------------------------- */
const getLanguage = async (req, res) => {
    const { slug } = req.params;

    try {
        // normalize slug
        const slug = normalizeString(req.params.slug);

        // find language by slug
        const isLang = await Language.findOne({ slug });
        // if not found
        if (!isLang) {
            return handleNotFound(
                res,
                `Language with slug '${slug}' not found`
            );
        }

        // success response
        return handleSuccess(
            res,
            200,
            `Language '${isLang.name}' retrieved successfully (:`,
            isLang
        );
    } 
    catch (err) {
        console.log("Error in 'getLanguage()':", err);
        return catchError(
            err,
            res,
            "Failed to retrieve language ):"
        );
    }
};
/*----------------------------
    UPDATE a language by slug
    PATCH => '/api/language/:slug'
---------------------------- */
const updateLanguage = async (req, res) => {
    const { slug } = req.params;
    // updated data from request body
    const updatedData = req.body;

    try {
        // normalize slug
        const slug = normalizeString(req.params.slug);

        // find and update language by slug
        const updatedLang = await Language.findOneAndUpdate(
            { slug }, // filter
            { ... updatedData }, // update data
            { new: true, runValidators: true } // options
        );

        // if not found
        if (!updatedLang) {
            return handleNotFound(
                res,
                `Language with slug '${slug}' not found`
            );
        }

        // success response
        return handleSuccess(
            res,
            200,
            `Language '${updatedLang.name}' updated successfully (:`,
            updatedLang
        );
    } 
    catch (err) {
        console.log("Error in 'updateLanguage()':", err);
        return catchError(
            err,
            res,
            "Failed to update language ):"
        );
    }
};
/*----------------------------
    DELETE a language by slug
    DELETE => '/api/language/:slug'
---------------------------- */
const deleteLanguage = async (req, res) => {
    const { slug } = req.params;

    try {
        // normalize slug
        const slug = normalizeString(req.params.slug);

        // find and delete language by slug
        const deletedLang = await Language.findOneAndDelete({ slug });
        // if not found
        if (!deletedLang) {
            return handleNotFound(
                res,
                `Language with slug '${slug}' not found`
            );
        }

        // success response
        return handleSuccess(
            res,
            200,
            `Language '${deletedLang.name}' deleted successfully (:`,
            deletedLang
        );
    } 
    catch (err) {
        console.log("Error in 'deleteLanguage()':", err);
        return catchError(
            err,
            res,
            "Failed to delete language ):"
        );
    }
};
//------------------------------------------------------------------
//------------------------------------------------------------ EXPORT CONTROLLERS
module.exports = {
    createLanguage,
    getAllLanguages,
    getLanguage,
    updateLanguage,
    deleteLanguage
};
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/