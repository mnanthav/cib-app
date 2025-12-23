/*===========================================================================
  File: ./server/models/Snippets.js
  -------------------------------------------------------------------------
  Desc: 
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------------
//------------------------------------------------------------- imports
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const { LANG_ENUM } = require('../constants/enums');
//------------------------------------------------------------------
//------------------------------------------------------------- main schema: snippets
const snippetSchema = new Schema({
    langSlug: {
        type: String, enum: LANG_ENUM, lowercase: true, trim: true,
        required: true
    },
    level: {
        type: String, enum: [ 'Beginner', '0', 'Intermediate', '1', 'Advanced', '2', 'N/A'],
        default: 'N/A'
    },
    conceptSlug: {
        type: String, ref: 'Concept', lowercase: true, trim: true,
        required: true
    },
    caption: { type: String, trim: true, mL: 100 },
    code: { type: String, required: true },
    notes: { type: String, trim: true, mL: 500 },
    tags: { type: [String], default: [] }
}, {
    timestamps: true
});
//------------------------------------------------------------------
//------------------------------------------------------------- indexes
snippetSchema.index({ conceptSlug: 1, lang: 1 }, { unique: true }); // unique snippet per concept-language pair
//------------------------------------------------------------------
//------------------------------------------------------------ export model
let Snippet = mongoose.model('Snippet', snippetSchema);
module.exports = Snippet;
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/