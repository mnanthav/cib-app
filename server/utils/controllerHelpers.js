/*===========================================================================
  File: ./server/utils/controllerHelpers.js
  -------------------------------------------------------------------------
  Desc: Helper functions for controllers
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------------
//------------------------------------------------------------- IMPORTS
const mongoose = require('mongoose');
//------------------------------------------------------------------
//-------------------------------------------------------- helper: isValidObjectId
// Validate MongoDB ObjectId
function isValidObjectId(id, res) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
            error: "Invalid ID format"
        });
    }
    return true;
};
//-------------------------------------------------------- helper: handleError
// Standardized error handling (validaton/server errors)
function handleError(err, res) {
    if (err.name === 'ValidationError') { // If validation error
        return res.status(400).json({
            error: "Validation Error",
            message: err.message
        });
    } else { // Else, server error
        return res.status(500).json({
            error: "Server Error",
            message: err.message
        });
    }
};
//-------------------------------------------------------- helper: escapeInput
// Escape user input to prevent XSS
const escapeInput = (input) => {
    if (typeof input === 'string') {
        return input
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
    return input;
};
//-------------------------------------------------------- helper: escapeRegex
// Escape special characters in regex
const escapeRegex = (text) => {
    return text.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
};
//-------------------------------------------------------- helper: langNotFound
// If language not found in DB...
function langNotFound(lang, res) {
    return res.status(404).json({
        message: `Language '${lang}' not found! Requested resource does not exist.`
    });
};


//------------------------------------------------------------------
//------------------------------------------------------------ EXPORT CONTROLLER HELPERS
module.exports = {
    isValidObjectId,
    handleError,
    escapeInput,
    escapeRegex,
    langNotFound
};
//===========================================================================
//-------------------------------------------------------- helper:
//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/