/*===========================================================================
  File: ./server/models/conceptModel.js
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
//------------------------------------------------------------- MAIN SCHEMA: concepts
const conceptSchema = new Schema({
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
    title: {
        type: String, trim: true, maxLength: 100,
        required: true,
    },
    defn: {
        type: String, trim: true, maxLength: 600
    },
    pitfalls: {
        type: String, trim: true, maxLength: 300
    },
    tags: {
        type: [String], default: []
    }
}, { timestamps: true });
//------------------------------------------------------------------
//------------------------------------------------------------ INDEXES
// unique per: lang + level + slug
conceptSchema.index(
    { langSlug: 1, level: 1, slug: 1 },
    { unique: true }
);
// for searching/filtering
conceptSchema.index(
    { langSlug: 1, level: 1, tags: 1 }
);
//------------------------------------------------------------------
//------------------------------------------------------------ EXPORT
let Concept = mongoose.model('Concept', conceptSchema);
module.exports = Concept;
//===========================================================================

//-----------------------------
// 
// {/*  */}
/*  */
/* 
*/