/*===========================================================================
  File: ./server/models/ConceptPlacement.js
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
//------------------------------------------------------------- MAIN SCHEMA: concept placements
const conceptPlacementSchema = new Schema({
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
let ConceptPlacement = mongoose.model('ConceptPlacement', conceptPlacementSchema);
//------------------------------------------------------------------
//------------------------------------------------------------ INDEXES
// concept can appear many places, but once per exact location
ConceptPlacement.index(
    { langSlug: 1, level: 1, conceptSlug: 1, moduleSlug: 1, componentSlug: 1, elementSlug: 1 },
    { unique: true }
);
// searching/filtering
ConceptPlacement.index(
    { langSlug: 1, level: 1, moduleSlug: 1, componentSlug: 1, elementSlug: 1, order: 1  }
);
//------------------------------------------------------------------
//------------------------------------------------------------ EXPORT
module.exports = ConceptPlacement;
//===========================================================================

//-----------------------------
// 
// {/*  */}
/*  */
/* 
*/