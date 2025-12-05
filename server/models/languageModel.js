/*===========================================================================
  File: ./server/models/languageModel.js
  -------------------------------------------------------------------------
  Desc: Model schema for programming languages
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------------
//------------------------------------------------------------- IMPORTS
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const validator = require('validator');
const { LANG_ENUM } = require('../constants/enums');
//------------------------------------------------------------------
//------------------------------------------------------------- HELPERS
const isArrUnique = (arr) => {
  if (!Array.isArray(arr)) return arr;

  const newArr = arr.map((item) => String(item).trim()).filter(Boolean);
  const cleanedArr = newArr.map((item) => validator.escape(item));

  return [...new Set(cleanedArr)];
};
//------------------------------------------------------------------
//------------------------------------------------------------- LEAF SCHEMAS
// sub-schema: creator
const creatorSchema = new Schema({
    name: {
        type: String, trim: true, mL: 100,
        required: true
    }
}, { _id: false });
//-------------------------------
// sub-schema: type
const typeSchema = new Schema({
    sys: {
        type: String, enum: [ 'Static', 'Dynamic', 'N/A' ],
        default: 'N/A'
    },
    enforce: {
        type: String, enum: [ 'Strong', 'Weak', 'N/A' ],
        default: 'N/A'
    }
}, { _id: false });
//-------------------------------
// sub-schema: memory
const memorySchema = new Schema({
    model: {
        type: String, enum: [ 'Manual', 'Automatic', 'N/A' ],
        default: 'N/A'
    },
    gc: {
        type: Boolean, default: false
    }
}, { _id: false });
//------------------------------------------------------------------
//------------------------------------------------------------- ROOT SCHEMA (Language)

const languageSchema = new Schema({
    slug: { // keep in sync with LANG_ENUM
        type: String, enum: LANG_ENUM, lowercase: true, trim: true, 
        required: true, unique: true
    },
    name: { // display name
        type: String, trim: true, mL: 100,
        required: true, unique: true
    },
    year: { // year created/released
        type: Number, min: 1950, max: new Date().getFullYear(),
        validate: {
            validator: Number.isInteger,
            message: 'Year must be an integer!!'
        }
    },
    creators: { // allow multiple creators
        type: [creatorSchema], default: []
    },
    summary: { // brief description
        type: String, trim: true, mL: 600
    },
    typing: { // typing system
        type: typeSchema, default: () => ({})
    },
    memory: { // memory management
        type: memorySchema, default: () => ({})
    },
    compilation: { // compilation method
        type: String, enum: [ 'Compiled', 'Interpreted', 'Hybrid', 'N/A'],
        default: 'N/A'
    },
    learnCurve: { // learning curve
        type: String, enum: [ 'Easy', 'Moderate', 'Hard', 'N/A'],
        default: 'N/A'
    },
    paradigms: { // programming paradigms
        type: [String], default: []
    },
    useCases: { // common use cases
        type: [String], default: []
    },
    tags: { // tags for searching/filtering
        type: [String], default: []
    }
}, {
    timestamps: true
});

// normalize arrays (no duplicates, trimmed strings)
languageSchema.pre('save', function (next) {
    this.paradigms = isArrUnique(this.paradigms);
    this.useCases = isArrUnique(this.useCases);
    this.tags = isArrUnique(this.tags);
    next();
});
//------------------------------------------------------------------
//------------------------------------------------------------- INDEXES
languageSchema.index( // ensure unique slugs
  { slug: 1 }, 
  { unique: true }
);
languageSchema.index( // ensure unique names
  { name: 1 }, 
  { unique: true }
); 
languageSchema.index( // tag-based queries
  { tags: 1 }
); 
languageSchema.index({ // full-text search
    name: 'text',
    summary: 'text',
    paradigms: 'text',
    useCases: 'text',
    tags: 'text'
}); 
//------------------------------------------------------------------
//------------------------------------------------------------ EXPORT MODEL
let Language = mongoose.model('Language', languageSchema);
module.exports = Language;
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/