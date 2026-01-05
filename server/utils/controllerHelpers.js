/*===========================================================================
  File: ./server/utils/controllerHelpers.js
  -------------------------------------------------------------------------
  Desc: Helper functions for controllers
  -------------------------------------------------------------------------
  Functions: {
    isValidObjectId,
    escapeInput,
    escapeRegex,
    langNotFound,
    formatString,
    formatNumber,
    handleNotFound,
    handleSuccess,
    catchError,
  }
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
//-------------------------------------------------------- helper: formatString
function formatString(str) {
    return String(str || "").trim().toLowerCase();
};
//-------------------------------------------------------- helper: formatNumber
// Convert to number with fallback
function formatNumber(value, defaultValue = 0) {
    const num = Number(value);
    return Number.isFinite(num) ? num : defaultValue;
};
//-------------------------------------------------------- helper: formatTags
function formatTags(tagArr) {
    if (!Array.isArray(tagArr)) return [];

    return tagArr.map((tag) => ({
        name: formatString(tag.name) || "",    
    }));
};

function formatStrArray(arr) {
    if (!Array.isArray(arr)) return [];

    return arr;
}
//-------------------------------------------------------- helper: handleNotFound
function handleNotFound(res, message) {
    res.status(404).json({
        message: message || "Resource not found"
    });
};
//-------------------------------------------------------- helper: handleSuccess
function handleSuccess(res, statusCode, message, data) {
    res.status(statusCode).json({
        message: message || "Success",
        data
    });
};
//-------------------------------------------------------- helper: 
function catchError(err, res, message) {
    if (err.code === 11000) { // Duplicate key error
        return res.status(409).json({
            error: err.message,
            message: `Duplicate Key Error: ${message || "Resource already exists."}`
        });
    }
    else if (err.name === 'ValidationError') { // Validation error
        return res.status(400).json({
            error: err.message,
            message: `Validation Error: ${message || "Invalid data provided."}`
        });
    }
    else {
        return res.status(500).json({ // General server error
            error: err.message,
            message: `Server Error: ${message || "An unexpected error occurred."}`
        });
    }
};
//------------------------------------------------------------------
//------------------------------------------------------------ EXPORT CONTROLLER HELPERS
module.exports = {
    isValidObjectId,
    escapeInput,
    escapeRegex,
    langNotFound,
    formatString,
    formatNumber,
    formatTags,
    formatStrArray,
    handleNotFound,
    handleSuccess,
    catchError,
};
//===========================================================================
//-------------------------------------------------------- helper:
//-----------------------------
// 

// {/*  */}

/*  */

/* 
//-------------------------------------------------------- helper: handleSuccessRes
// Standardized success response
function handleSuccessRes(res,  message, data) {
    return res.status(200).json({
        message,
        data
    });
};

//-------------------------------------------------------- helper: handleErrorRes
// Standardized error handling (validaton/server errors)
function handleErrorRes(res, statusCode, msg) {
    if (res.name === 'ValidationError') { // If validation error
        return res.status(400).json({
            error: "Validation Error",
            message: res.message
        });
    } else if (res.name === 'ServerError') { // Else, server error
        return res.status(500).json({
            error: "Server Error",
            message: err.message
        });
    } else {
        return res.status(statusCode).json({
            message: msg,
            error: err.message
        });
    }
};
//-------------------------------------------------------- helper: handleCreatedRes
// Standardized created response
function handleCreatedRes(res, message, data) {
    return res.status(201).json({
        message,
        data
    });
};
*/