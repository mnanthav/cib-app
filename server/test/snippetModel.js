/*===========================================================================
  File: ./server/models/snippetModel.js
  Created: 2025-12-22
  -------------------------------------------------------------------------
  Desc: 
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------------
//------------------------------------------------------------- IMPORTS
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const { LANG_ENUM, LEVEL_ENUM } = require('../constants/enums');
//------------------------------------------------------------------
//------------------------------------------------------------- MAIN SCHEMA: snippets
const snippetSchema = new Schema({
    slug: {
        type: String, lowercase: true, trim: true,
        required: true
    },
    langSlug: {
        type: String, enum: LANG_ENUM, lowercase: true, trim: true,
        required: true
    },
    level: {
        type: String, enum: LEVEL_ENUM, lowercase: true, trim: true,
        required: true
    },
    conceptSlug: {
        type: String, ref: 'Concept', lowercase: true, trim: true,
        required: true
    },
    caption: { 
        type: String, trim: true, maxLength: 100
    },
    code: {
        type: String, 
        required: true
    },
    output: {
        type: String, trim: true, maxLength: 600
    },
    notes: {
        type: String, trim: true, maxLength: 500
    },
    tags: {
        type: [String], default: []
    }
}, { timestamps: true });
//------------------------------------------------------------------
//------------------------------------------------------------ INDEXES
// unique snippet per concept-language-level
snippetSchema.index(
    { conceptId: 1, langSlug: 1, level: 1 },
    { unique: true }
);
//------------------------------------------------------------------
//------------------------------------------------------------ EXPORT
let Snippet = mongoose.model('Snippet', snippetSchema);
module.exports = Snippet;
//===========================================================================

//-----------------------------
// 
// {/*  */}
/*  */
/* 
*/