/*===========================================================================
  File: ./server/models/QuickRefs.js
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
//------------------------------------------------------------- main schema: quick references
const quickRefSchema = new Schema({
    langSlug: { 
        type: String, enum: LANG_ENUM, lowercase: true, trim: true,
        required: true 
    },
    slug: {
        type: String, lowercase: true, trim: true,
        required: true
    },
    level: {
        type: String, enum: [ 'Beginner', '0', 'Intermediate', '1', 'Advanced', '2', 'N/A'],
        default: 'N/A'
    },
    title: { type: String, trim: true, mL: 100 },
    summary: { type: String, trim: true, mL: 500 },
    conceptOrder: { type: [String], default: [] },
    tags: { type: [String], default: [] }
}, {
    timestamps: true
});
//------------------------------------------------------------------
//------------------------------------------------------------- indexes
quickRefSchema.index({ lang: 1, slug: 1 }, { unique: true }); // unique per language
//------------------------------------------------------------------
//------------------------------------------------------------ export model
let QuickRef = mongoose.model('QuickRef', quickRefSchema);
module.exports = QuickRef;
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/