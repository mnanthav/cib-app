/*===========================================================================
  File: ./server/models/QuickRefPlacement.js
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
//------------------------------------------------------------- MAIN SCHEMA: quick reference placements
const quickRefPlacementSchema = new Schema({
    langSlug: {
        type: String, enum: LANG_ENUM, lowercase: true, trim: true,
        required: true
    },
    level: {
        type: String, enum: LEVEL_ENUM, lowercase: true, trim: true,
        required: true
    },
    quickRefSlug: {
        type: String, ref: 'QuickRef', lowercase: true, trim: true,
        required: true
    },
    moduleSlug: {
        type: String, ref: 'Taxonomy', lowercase: true, trim: true,
        required: true
    },
    componentSlug: {
        type: String, ref: 'Taxonomy', lowercase: true, trim: true,
        required: true
    },
    elementSlug: {
        type: String, ref: 'Taxonomy', lowercase: true, trim: true,
        required: true
    },
    order: {
        type: Number, default: 0
    }
}, { timestamps: true });
//------------------------------------------------------------------
//------------------------------------------------------------ INDEXES
// quick reference can appear many places, but once per exact location
quickRefPlacementSchema.index(
    { langSlug: 1, level: 1, quickRefSlug: 1, moduleSlug: 1, componentSlug: 1, elementSlug: 1 },
    { unique: true }
);
// searching/filtering
quickRefPlacementSchema.index(
    { langSlug: 1, level: 1, moduleSlug: 1, componentSlug: 1, elementSlug: 1, order: 1  }
);
//------------------------------------------------------------------
//------------------------------------------------------------ EXPORT
let QuickRefPlacement = mongoose.model('QuickRefPlacement', quickRefPlacementSchema);
module.exports = QuickRefPlacement;
//===========================================================================

//-----------------------------
// 
// {/*  */}
/*  */
/* 
*/