/*===========================================================================
  File: ./server/models/taxonomyModel.js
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
const {
    LANG_ENUM,
    LEVEL_ENUM
} = require('../constants/enums');
//------------------------------------------------------------------
//------------------------------------------------------------- SUB-SCHEMAS
//---------------------------------------------- leaf: element
const elementSchema = new Schema({
    slug: {
        type: String, lowercase: true, trim: true,
        required: true
    },
    title: {
        type: String, trim: true, maxLength: 80,
        required: true
    },
    order: {
        type: Number, default: 0
    }
}, { _id: false });
//---------------------------------------------- leaf: component
const componentSchema = new Schema({
    slug: {
        type: String, lowercase: true, trim: true,
        required: true
    },
    title: {
        type: String, trim: true, maxLength: 80,
        required: true
    },
    order: {
        type: Number, default: 0
    },
    elements: {
        type: [elementSchema], default: []
    },
}, { _id: false });
//---------------------------------------------- leaf: module
const moduleSchema = new Schema({
    slug: {
        type: String, lowercase: true, trim: true,
        required: true
    },
    title: {
        type: String, trim: true, maxLength: 80,
        required: true
    },
    order: {
        type: Number, default: 0
    },
    components: {
        type: [componentSchema], default: []
    }
}, { _id: false });
//------------------------------------------------------------------
//------------------------------------------------------------- MAIN SCHEMA: taxonomies
const taxonomySchema = new Schema({
    langSlug: {
        type: String, enum: LANG_ENUM, lowercase: true, trim: true,
        required: true
    },
    level: {
        type: String, enum: LEVEL_ENUM, lowercase: true, trim: true,
        required: true
    },
    // module(n) -> compnents -> elements
    modules: {
        type: [moduleSchema], default: []
    }
}, { timestamps: true });
//------------------------------------------------------------------
//------------------------------------------------------------- INDEXES
// one taxonomy per language + level
taxonomySchema.index(
    { langSlug: 1, level: 1 },
    { unique: true }
);
//------------------------------------------------------------------
//------------------------------------------------------------ EXPORT
let Taxonomy = mongoose.model('Taxonomy', taxonomySchema);
module.exports = Taxonomy;
//===========================================================================

//-----------------------------
// 
// {/*  */}
/*  */
/* 
*/