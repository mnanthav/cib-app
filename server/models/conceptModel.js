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
    slug:    { type: String, lowercase: true, trim: true, required: true },
    order:   { type: Number, default: 0 },
    code:    { type: [String], default: [] },
    output:  { type: [String], default: [] },
    explain: { type: String, maxLength: 500, trim: true, default: "" },
    status:  { type: String, enum: STATUS_ENUM, lowercase: true, trim: true, default: "0" },
    tags:    { type: [tagSchema], default: [] },
},
{ _id: false });
//---------------------------------------------- leaf: element
const elementSchema = new Schema({
    eSlug:      { type: String, lowercase: true, trim: true, required: true },
    eTitle:     { type: String, trim: true, maxLength: 80, default: "" },
    eOrder:     { type: Number, default: 0 },
    defn:       { type: String, maxLength: 500, trim: true, default: "" },
    pseudocode: { type: [String], default: [] },
    pitfalls:   { type: [String], default: [] },
    notes:      { type: String, maxLength: 500, trim: true, default: "" },
    status:     { type: String, enum: STATUS_ENUM, lowercase: true, trim: true, default: "0" },
    tags:       { type: [tagSchema], default: [] },
    syntax:     { type: [syntaxSchema], default: [] },
},
{ _id: false });
//------------------------------------------------------------- CONCEPT SCHEMA
const conceptSchema = new Schema({
    langSlug: { type: String, enum: LANG_ENUM, lowercase: true, trim: true, required: true },
    level:    { type: String, enum: LEVEL_ENUM, lowercase: true, trim: true, required: true },
    mSlug:    { type: String, lowercase: true, trim: true, required: true},
    mTitle:   { type: String, trim: true, maxLength: 80, default: "" },
    mOrder:   { type: Number, default: 0 },
    cSlug:    { type: String, lowercase: true, trim: true, required: true },
    cTitle:   { type: String, trim: true, maxLength: 80, default: "" },
    cOrder:   { type: Number, default: 0 },
    summary:  { type: String, maxLength: 500, trim: true, default: "" },
    status:   { type: String, enum: STATUS_ENUM, lowercase: true, trim: true, default: "0" },
    tags:     { type: [tagSchema], default: [] },
    elements: { type: [elementSchema], default: [] },
},
{ timestamps: true });
//------------------------------------------------------------ VALIDATION
// Check and validate element slugs are unique in each concept doc
conceptSchema.pre("validate", function (next) {
    const slugs = (this.elements || []).map(ele => ele.eSlug);
    if (slugs.length !== new Set(slugs).size) {
        return next(new Error("elements[].eSlug values must be unique within a concept!"));
    }

    next();
});
//------------------------------------------------------------ INDEXES
// unique index for each language/level/module/component
conceptSchema.index(
    { langSlug: 1, level: 1, mSlug: 1, cSlug: 1 },
    { unique: true }
);
// fast listing by module
conceptSchema.index({ langSlug: 1, level: 1, mSlug: 1 });
//------------------------------------------------------------- EXPORT MODULE
let Concept = mongoose.model('Concept', conceptSchema);
module.exports = Concept;
//===========================================================================

//-----------------------------
// 
// {/*  */}
/*  */