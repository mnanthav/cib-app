/*===========================================================================
  File: ./server/models/quickRefModel.js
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
//------------------------------------------------------------- MAIN SCHEMA: quick references
const quickRefSchema = new Schema({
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
        default: 'n/a'
    },
    title: {
        type: String, trim: true, maxLength: 120,
        required: true
    },
    summary: {
        type: String, trim: true, maxLength: 500
    },
    items: {
        type: [
            {
                label: {
                    type: String, trim: true, maxLength: 80,
                    required: true
                },
                syntax: {
                    type: String, trim: true, maxLength: 300, 
                    required: true
                },
                notes: {
                    type: String, trim: true, maxLength: 200
                },
                conceptSlug: {
                    type: String, ref: 'Concept', lowercase: true, trim: true
                },
                snippetSlug: {
                    type: String, ref: 'Snippet', lowercase: true, trim: true
                }
            },
        ],
        default: []
    },
    tags: {
        type: [String], default: []
    }
}, { timestamps: true });
//------------------------------------------------------------------
//------------------------------------------------------------- INDEXES
// unique per: lang + level + slug
quickRefSchema.index(
    { langSlug: 1, level: 1, slug: 1 },
    { unique: true }
);
//------------------------------------------------------------------
//------------------------------------------------------------ EXPORT
let QuickRef = mongoose.model('QuickRef', quickRefSchema);
module.exports = QuickRef;
//===========================================================================

//-----------------------------
// 
// {/*  */}
/*  */
/* 
*/