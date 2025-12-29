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
    order: { type: Number, default: 0 },
    caption: {
        type: String, maxLength: 100, trim: true,
        default: ""
    },
    code: {
        type: String, trim: true,
        default: ""
    },
    output: {
        type: String, trim: true,
        default: ""
    },
    explain: {
        type: String, maxLength: 500, trim: true,
        default: ""
    },
    status: { type: String, enum: ['draft', 'ready'], default: 'draft' },
    tags: { type: [String], default: [] },
}, { _id: false });
//---------------------------------------------- leaf: element
const elementSchema = new Schema({
    elementSlug: {
        type: String, lowercase: true, trim: true,
        required: true
    },
    title: {
        type: String, maxLength: 100, trim: true,
        default: ""
    },
    order: { type: Number, default: 0 },
    defn: {
        type: String, maxLength: 500, trim: true,
        default: ""
    },
    pseudocode: {
        type: String, maxLength: 2000, trim: true,
        default: ""
    },
    pitfalls: {
        type: String, maxLength: 500, trim: true,
        default: ""
    },
    notes: {
        type: String, maxLength: 500, trim: true,
        default: ""
    },
    status: { type: String, enum: ['draft', 'ready'], default: 'draft' },
    tags: { type: [String], default: [] },
    syntax: { type: [syntaxSchema], default: [] },
}, { _id: false });
//------------------------------------------------------------------
//------------------------------------------------------------- MAIN SCHEMA: concepts
//------------------------------------------------------------------
const conceptSchema = new Schema({
    langSlug: {
        type: String, enum: LANG_ENUM, lowercase: true, trim: true,
        required: true
    },
    level: {
        type: String, enum: LEVEL_ENUM, lowercase: true, trim: true,
        required: true
    },
    moduleSlug: {
        type: String, lowercase: true, trim: true,
        required: true
    },
    componentSlug: {
        type: String, lowercase: true, trim: true,
        required: true
    },
    summary: {
        type: String, maxLength: 1000, trim: true,
        default: ""
    },
    status: { type: String, enum: ['draft', 'ready'], default: 'draft' },
    tags: { type: [String], default: [] },
    elements: { type: [elementSchema], default: [] },
}, { timestamps: true });
//------------------------------------------------------------ VALIDATION
// ensure 'elementSlug' is unique within 'elements[]'
conceptSchema.pre("validate", function (next) {
    const slugs = (this.elements || []).map((e) => e.elementSlug);

    if (slugs.length !== new Set(slugs).size) {
        return next(new Error("elements[].elementSlug values must be unique within a concept (component)."));
    }
    next();
});
//------------------------------------------------------------ INDEXES
// unique => one doc/component/language+level
conceptSchema.index(
    { langSlug: 1, level: 1, moduleSlug: 1, componentSlug: 1 },
    { unique: true }
);
// fast listing by module
conceptSchema.index({ langSlug: 1, level: 1, moduleSlug: 1 });
//------------------------------------------------------------ EXPORT CONCEPT MODEL
let Concept = mongoose.model('Concept', conceptSchema);
module.exports = Concept;
//===========================================================================

//-----------------------------
// 
// {/*  */}
/*  */
/* 
conceptSchema.pre("validate", function (next) {
    const slugs = this.elements.map(e => e.elementSlug);

    if (slugs.length !== new Set(slugs).size) {
        return next(new Error("elements[].elementSlug values must be unique within a concept."));
    }
    next();
});
*/