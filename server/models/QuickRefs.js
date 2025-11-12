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
    lang: { 
        type: String, enum: LANG_ENUM, 
        required: true 
    },
    slug: {
        type: String, lowercase: true, trim: true,
        required: true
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