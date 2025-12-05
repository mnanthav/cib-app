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
// leaf-schema: creator
const creatorSchema = new Schema({
    name: { // creator's full name
        type: String, trim: true, maxLength: 100,
        required: true
    },
    refUrl: { // ex. GitHub profile, personal website, etc.
        type: String, trim: true, 
        default: ''
    }
}, { _id: false });
//-------------------------------
// leaf-schema: type
const typeSchema = new Schema({
    sys: { // typing system
        type: String, enum: [ 'Static', 'Dynamic', 'N/A' ],
        default: 'N/A'
    },
    enforce: { // enforcement level
        type: String, enum: [ 'Strong', 'Weak', 'N/A' ],
        default: 'N/A'
    }
}, { _id: false });
//-------------------------------
// leaf-schema: memory
const memorySchema = new Schema({
    model: { // memory management model
        type: String, enum: [ 'Manual', 'Automatic', 'N/A' ],
        default: 'N/A'
    },
    gc: { // garbage collection
        type: Boolean, default: false
    }
}, { _id: false });
//-------------------------------
// leaf-schema: use-case
const useCaseSchema = new Schema({
    title: { // use-case title
        type: String, trim: true, maxLength: 100,
        required: true
    }, 
    desc: { // use-case description
        type: String, trim: true, maxLength: 300,
        default: ''
    }
}, { _id: false });
//-------------------------------
// leaf-schema: feature
const featSchema = new Schema({
    title: { // feature title
        type: String, trim: true, maxLength: 100,
        required: true
    },
    desc: { // feature description
        type: String, trim: true, maxLength: 300,
        default: ''
    }
}, { _id: false });
//-------------------------------
// leaf-schema: highlight
const hglSchema = new Schema({
    title: { // highlight title
        type: String, trim: true, maxLength: 100,
        required: true
    },
    desc: { // highlight description
        type: String, trim: true, maxLength: 300,
        default: ''
    }
}, { _id: false });
//------------------------------------------------------------------
//------------------------------------------------------------- ROOT SCHEMA (Language)

const languageSchema = new Schema({
    slug: { // unique string identifier; syncs with LANG_ENUM
        type: String, enum: LANG_ENUM, lowercase: true, trim: true, 
        required: true, unique: true
    },
    name: { // display name
        type: String, trim: true, maxLength: 50,
        required: true, unique: true
    },
    officialUrl: { // official website
        type: String, trim: true,
        default: ''
    },
    creators: { // allow multiple creators
        type: [creatorSchema], default: []
    },
    year: { // year created/released
        type: Number, min: 1950, max: new Date().getFullYear(),
        validate: {
            validator: Number.isInteger,
            message: 'Year must be an integer!!'
        }
    },
    desc: { // Quick summary/background
        type: String, trim: true, maxLength: 500,
        default: ''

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
        type: [useCaseSchema], default: []
    },
    features: { // notable features
        type: [featSchema], default: []
    },
    highlights: { // key highlights
        type: [hglSchema], default: []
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
    desc: 'text',
    paradigms: 'text',
    useCases: 'text',
    features: 'text',
    highlights: 'text', 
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