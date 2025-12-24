/*===========================================================================
  File: ./server/models/conceptModel.js
  ---------
  Created on: 2025-12-23
  -------------------------------------------------------------------------
  Desc: 
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------- IMPORTS
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const { LANG_ENUM, LEVEL_ENUM } = require('../constants/enums');
//------------------------------------------------------------- SUB-SCHEMAS
//---------------------------------------------- leaf: syntax
const syntaxSchema = new Schema({
    slug: {
        type: String, lowercase: true, trim: true,
        required: true
    },
    caption: {
        type: String, maxLength: 100, trim: true,
        default: ""
    },
    code: {
        type: String, 
        required: true
    },
    output: {
        type: String, trim: true,
        default: ""
    },
    explain: {
        type: String, maxLength: 300, trim: true,
        default: ""
    },
    tags: { type: [String], default: [] },
    order: { type: Number, default: 0 }
}, { _id: false });
//---------------------------------------------- leaf: conceptVariant
const conceptVariantSchema = new Schema({
    langSlug: {
        type: String, enum: LANG_ENUM, lowercase: true, trim: true,
        required: true
    },
    // language-specific slug
    slug: {
        type: String, lowercase: true, trim: true,
        required: true
    },
    title: {
        type: String, maxLength: 100, trim: true,
        required: true
    },
    defn: {
        type: String, maxLength: 600, trim: true,
        default: ""
    },
    pseudocode: {
        type: String, trim: true,
        default: ""
    },
    syntax: {
        type: [syntaxSchema], default: []
    },
    notes: {
        type: String, maxLength: 500, trim: true,
        default: ""
    },
    tags: { type: [String], default: [] },
    status: { type: String, enum: ['draft', 'ready'], default: 'draft'},
    order: { type: Number, default: 0 }
}, { _id: false });

//------------------------------------------------------------------
//------------------------------------------------------------- MAIN SCHEMA: concepts
//------------------------------------------------------------------
const conceptSchema = new Schema({
    canonSlug: {
        type: String, lowercase: true, trim: true,
        required: true
    },
    level: {
        type: String, enum: LEVEL_ENUM, lowercase: true, trim: true,
        required: true
    },
    // shared placement info (one concept maps to one node in taxonomy)
    moduleSlug: {
        type: String, lowercase: true, trim: true,
        required: true
    },
    componentSlug: {
        type: String, lowercase: true, trim: true,
        required: true
    },
    elementSlug: {
        type: String, lowercase: true, trim: true,
        required: true
    },
    // canonical (shared) display info
    title: {
        type: String, maxLength: 120, trim: true,
        required: true
    },
    notes: {
        type: String, maxLength: 1000, trim: true,
        default: ""
    },
    tags: { type: [String], default: [] },
    // ANY number of language-specific variants
    variants: { type: [conceptVariantSchema], default: [] },
    order: { type: Number, default: 0 }
}, { timestamps: true });
//------------------------------------------------------------ VALIDATION
// ensure each variant of a concept has unique langSlug
conceptSchema.pre("validate", function (next) {
    const langs = this.variants.map(v => v.langSlug);
    const unique = new Set(langs);

    if (langs.length !== unique.size) {
        return next(new Error("Each concept variant must have a unique langSlug value."));
    }

    next();
});
//------------------------------------------------------------ INDEXES
// one canon concept/level
conceptSchema.index(
    { level: 1, canonSlug: 1 },
    { unique: true }
);
// fast lookup for taxonomy node
conceptSchema.index(
    { level: 1, moduleSlug: 1, componentSlug: 1, elementSlug: 1, order: 1 }
);
// faster queries by variant language
conceptSchema.index({ "variants.langSlug": 1 });
//------------------------------------------------------------ EXPORT CONCEPT MODEL
let Concept = mongoose.model('Concept', conceptSchema);
module.exports = Concept;
//===========================================================================

//-----------------------------
// 
// {/*  */}
/*  */
/* 
*/