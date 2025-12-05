/*===========================================================================
  File: ./server/controllers/langControllers.js
  -------------------------------------------------------------------------
  Desc: Handler functions for language routes
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------------
//------------------------------------------------------------- IMPORTS
const Language = require('../models/languageModel');
//------------------------------------------------------------------
//------------------------------------------------------------- HELPERS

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
        res.status(201).json({
            message: `Language '${savedLang.name}' created successfully (:`,
            data: savedLang
        });
    } catch (err) {
        // error response
        res.status(400).json({
            error: "Failed to create language",
            message: err.message
        });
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
        res.status(200).json({
            message: "All languages retrieved successfully (:",
            data: languages
        });
    } catch (err) {
        // error response
        res.status(500).json({
            error: "Failed to retrieve languages",
            message: err.message
        })
    }
};
/*----------------------------
    GET a language by slug
    GET => '/api/language/:slug'
---------------------------- */
const getLanguage = async (req, res) => {
    const { slug } = req.params;

    try {
        // find language by slug
        const isLang = await Language.findOne({ slug: slug.toLowerCase() });

        // if not found
        if (!isLang) {
            return res.status(404).json({
                error: `Language with slug '${slug}' not found`
            });
        }

        // success response
        res.status(200).json({
            message: `Language '${isLang.name}' retrieved successfully (:`,
            data: isLang
        });
    } catch (err) {
        // error response
        res.status(500).json({
            error: "Failed to retrieve language",
            message: err.message
        });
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
        // find and update language by slug
        const updatedLang = await Language.findOneAndUpdate(
            { slug: slug }, // filter
            { ... updatedData }, // update data
            { new: true, runValidators: true } // options
        );

        // if not found
        if (!updatedLang) {
            return res.status(404).json({
                error: `Language with slug '${slug}' not found`
            });
        }

        // success response
        res.status(200).json({
            message: `Language '${updatedLang.name}' updated successfully (:`,
            data: updatedLang
        });
    } catch (err) {
        // error response
        res.status(400).json({
            error: "Failed to update language",
            message: err.message
        });
    }
};
/*----------------------------
    DELETE a language by slug
    DELETE => '/api/language/:slug'
---------------------------- */
const deleteLanguage = async (req, res) => {
    const { slug } = req.params;

    try {
        // find and delete language by slug
        const deletedLang = await Language.findOneAndDelete({ slug: slug });

        // if not found
        if (!deletedLang) {
            return res.status(404).json({
                error: `Language with slug '${slug}' not found`
            });
        }

        // success response
        res.status(200).json({
            message: `Language '${deletedLang.name}' deleted successfully (:`
        });
    } catch (err) {
        // error response
        res.status(500).json({
            error: "Failed to delete language",
            message: err.message
        });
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