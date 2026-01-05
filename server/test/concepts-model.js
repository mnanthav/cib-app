/*===========================================================================
  File: ./server/test/concepts-model.js
  ---------
  Created on: 2025-12-28
  -------------------------------------------------------------------------
  Desc: Test model for concepts
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------- IMPORTS
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const { 
    LANG_ENUM, 
    LEVEL_ENUM, 
    STATUS_ENUM 
} = require('../constants/enums');
//------------------------------------------------------------- SUB-SCHEMAS
//---------------------------------------------- leaf: tag
const tagSchema = new Schema({
    name: {
        type: String, lowercase: true, trim: true, maxLength: 50,
        required: true
    },
},
{ _id: false });
//---------------------------------------------- leaf: syntax
const syntaxSchema = new Schema({
    slug: { type: String, lowercase: true, trim: true, required: true },
    order: { type: Number, default: 0 },
    code: { type: [String], default: [] },
    output: { type: [String], default: [] },
    explain: { type: String, maxLength: 500, trim: true, default: "" },
    status: { type: String, enum: STATUS_ENUM, lowercase: true, trim: true, default: "0" },
    tags: { type: [tagSchema], default: [] },
},
{ _id: false });
//---------------------------------------------- leaf: element
const elementSchema = new Schema({
    eleSlug: { type: String, lowercase: true, trim: true, required: true },
    title: { type: String, trim: true, maxLength: 80, default: "" },
    defn: { type: String, maxLength: 500, trim: true, default: "" },
    pseudocode: { type: [String], default: [] },
    pitfalls: { type: [String], default: [] },
    notes: { type: String, maxLength: 500, trim: true, default: "" },
    status: { type: String, enum: STATUS_ENUM, lowercase: true, trim: true, default: "0" },
    tags: { type: [tagSchema], default: [] },
    syntax: { type: [syntaxSchema], default: [] },
},
{ _id: false });
//------------------------------------------------------------- CONCEPT SCHEMA
const conceptSchema = new Schema({
    langSlug: { type: String, enum: LANG_ENUM, lowercase: true, trim: true, default: "0" },
    level: { type: String, enum: LEVEL_ENUM, lowercase: true, trim: true, default: "0" },
    modSlug: { type: String, lowercase: true, trim: true, required: true},
    modTitle: { type: String, trim: true, maxLength: 80, default: "" },
    compSlug: { type: String, lowercase: true, trim: true, required: true },
    compTitle: { type: String, trim: true, maxLength: 80, default: "" },
    summary: { type: String, maxLength: 500, trim: true, default: "" },
    status: { type: String, enum: STATUS_ENUM, lowercase: true, trim: true, default: "0" },
    tags: { type: [tagSchema], default: [] },
    elements: { type: [elementSchema], default: [] },
},
{ timestamps: true });
//------------------------------------------------------------ VALIDATION
// Check and validate element slugs are unique in each concept doc
conceptSchema.pre("validate", function (next) {
    const slugs = (this.elements || []).map(ele => ele.eleSlug);
    if (slugs.length !== new Set(slugs).size) {
        return next(new Error("elements[].eleSlug values must be unique within a concept!"));
    }

    next();
});
//------------------------------------------------------------ INDEXES
// unique index for each language/level/module/component
conceptSchema.index(
    { langSlug: 1, level: 1, modSlug: 1, compSlug: 1 },
    { unique: true }
);
// fast listing by module
conceptSchema.index({ langSlug: 1, level: 1, modSlug: 1 });
//------------------------------------------------------------- EXPORT MODULE
let Concept = mongoose.model('Concept', conceptSchema);
module.exports = Concept;
//===========================================================================

//-----------------------------
// 
// {/*  */}
/*  */
/* 
//---------------------------------------------- leaf: syntax
const syntaxSchema = new Schema({
    slug: {
        type: String, lowercase: true, trim: true,
        required: true
    },
    order: { type: Number, default: 0 },
    code: { type: [String], default: [] },
    output: { type: [String], default: [] },
    explain: {
        type: String, maxLength: 500, trim: true,
        default: ""
    },
    status: { type: String, enum: STATUS_ENUM, default: "0" },
    tags: { type: [tagSchema], default: [] },
},
{ _id: false });
//---------------------------------------------- leaf: element
const elementSchema = new Schema({
    eleSlug: {
        type: String, lowercase: true, trim: true,
        required: true
    },
    eleTitle: {
        type: String, trim: true, maxLength: 80,
        required: true
    },
    eleOrder: { type: Number, default: 0 },
    defn: {
        type: String, maxLength: 500, trim: true,
        default: ""
    },
    pseudocode: { type: [String], default: [] },
    pitfalls: { type: [String], default: [] },
    note: {
        type: String, maxLength: 500, trim: true,
        default: ""
    },
    status: { type: String, enum: STATUS_ENUM, default: "0" },
    tags: { type: [tagSchema], default: [] },
    syntaxes: { type: [syntaxSchema], default: [] },

},
{ _id: false });
//---------------------------------------------- leaf: component
const componentSchema = new Schema({
    compSlug: {
        type: String, lowercase: true, trim: true,
        required: true
    },
    compTitle: {
        type: String, trim: true, maxLength: 80,
        required: true
    },
    compOrder: { type: Number, default: 0 },
    defn: {
        type: String, maxLength: 500, trim: true,
        default: ""
    },
    status: { type: String, enum: STATUS_ENUM, default: "0" },
    tags: { type: [tagSchema], default: [] },
    elements: { type: [elementSchema], default: [] },
},
{ _id: false });

//---------------------------------------------- leaf: module
const moduleSchema = new Schema({
    modSlug: {
        type: String, lowercase: true, trim: true,
        required: true
    },
    modTitle: {
        type: String, trim: true, maxLength: 80,
        required: true
    },
    modOrder: { type: Number, default: 0 },
    defn: {
        type: String, maxLength: 500, trim: true,
        default: ""
    },
    status: { type: String, enum: STATUS_ENUM, default: "0" },
    tags: { type: [tagSchema], default: [] },
    components: { type: [componentSchema], default: [] },
},
{ _id: false });
//---------------------------------------------- leaf: tag
const tagSchema = newSchema({
    name: {
        type: String, maxLength: 50, lowercase: true, trim: true,
        required: true
    }
},
{ _id: false });
//------------------------------------------------------------- CONCEPT SCHEMA
const conceptSchema = new Schema({
    langSlug: {
        type: String, enum: LANG_ENUM, lowercase: true, trim: true,
        default: "0"
    },
    level: {
        type: String, enum: LEVEL_ENUM, lowercase: true, trim: true,
        default: "0"
    },
    slug: {
        type: String, lowercase: true, trim: true,
        required: true
    },
    status: {
        type: String, enum: STATUS_ENUM, lowercase: true, trim: true,
        default: "0"
    },
    tags: { type: [tagSchema], default: [] },
    modules: { type: [moduleSchema], default: [] },
},
{ timestamps: true });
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
*/