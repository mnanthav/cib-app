/*===========================================================================
  File: ./server/models/languageModel.js
  -------------------------------------------------------------------------
  Desc: Model schema for programming languages
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------- IMPORTS
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const validator = require('validator');
const { LANG_ENUM } = require('../constants/enums');
//------------------------------------------------------------- HELPERS
const { validateUrl, dedupeArr } = require('../utils/modelHelpers');
//------------------------------------------------------------- LEAF SCHEMAS
//----------------------------------------------- [{creator}]
const creatorSchema = new Schema({
    name: { // creator's full name
        type: String, trim: true, maxLength: 100,
        required: true
    },
    refUrl: { // ex. GitHub profile, personal website, etc.
        type: String, trim: true, 
        default: '',
        validate: {
            validator: validateUrl,
            message: `'refUrl' must be a valid URL that starts with 'https://'`
        }
    }
}, { _id: false });
//----------------------------------------------- {type}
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
//----------------------------------------------- [{memory}]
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
//----------------------------------------------- [{titleDesc}]
// used for: paradigms, useCases, features, highlights
const titleDescSchema = new Schema({
    title: {
        type: String, trim: true, maxLength: 100,
        required: true
    },
    desc: {
        type: String, trim: true, maxLength: 300,
        default: ''
    }
}, { _id: false });
//----------------------------------------------- [{tag}]
const tagSchema = new Schema({
    label: {
        type: String, lowercase: true, trim: true, maxLength: 50,
        required: true
    }
}, { _id: false });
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
        default: '',
        validate: {
            validator: validateUrl,
            message: `'officialUrl' must be a valid URL that starts with 'https://'`
        }
    },
    creators: { // allow multiple creators
        type: [creatorSchema], 
        default: []
    },
    year: { // year created/released
        type: Number, min: 1950, max: new Date().getFullYear(),
        default: 1950,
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
        type: typeSchema, 
        default: () => ({})
    },
    memory: { // memory management
        type: memorySchema, 
        default: () => ({})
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
        type: [titleDescSchema], 
        default: []
    },
    useCases: { // common use cases
        type: [titleDescSchema], 
        default: []
    },
    features: { // notable features
        type: [titleDescSchema], 
        default: []
    },
    highlights: { // key highlights
        type: [titleDescSchema], 
        default: []
    },
    tags: { // tags for searching/filtering
        type: [tagSchema], 
        default: []
    }
}, 
{ timestamps: true }
);

// normalize arrays (no duplicates, trimmed strings)
languageSchema.pre('save', function (next) {
    // dedupe object arrays based on keys
    // this.creators = dedupeArr(this.creators, 'name');
    this.paradigms = dedupeArr(this.paradigms, 'title');
    this.useCases = dedupeArr(this.useCases, 'title');
    this.features = dedupeArr(this.features, 'title');
    this.highlights = dedupeArr(this.highlights, 'title');
    this.tags = dedupeArr(this.tags, 'label');

    next();
});
//------------------------------------------------------------- INDEXES
//------------------------------------------- tag-based queries
languageSchema.index({ 'tags.label': 1 }); 
//------------------------------------------- full-text search
languageSchema.index({ 
    name: 'text', desc: 'text',
    'paradigms.title': 'text', 'paradigms.desc': 'text',
    'useCases.title': 'text', 'useCases.desc': 'text',
    'features.title': 'text', 'features.desc': 'text',
    'highlights.title': 'text', 'highlights.desc': 'text', 
    'tags.label': 'text',
}); 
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