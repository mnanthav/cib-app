/*===========================================================================
  File: ./server/
  -------------------------------------------------------------------------
  Desc: 
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------------
//-------------------------------------------------------- imports
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const validator = require('validator');
const { LANG_ENUM } = require('../constants/enums');
//------------------------------------------------------------------
//------------------------------------------------------------- helpers
const validateArray = (v) => {
  if (!Array.isArray(v)) return v;

  const cleanArr = v
    .map(x => String(x).trim())
    .filter(Boolean);
    
  return [...new Set(cleanArr)];
};
//----------------------------------
const validateURL = (url) => {
  if (!url) return true; // Allow empty values
  return validator.isURL(url);
};
//------------------------------------------------------------------
//--------------------------------------------------------- sub-schemas
const creatorSchema = new Schema({
  name: {
    type: String, trim: true, mL: 50,
    required: true
  },
  url: {
    type: String, trim: true
  }
}, { _id: false });
//---------------------------------------
const typeSchema = new Schema({
  sys: {
    type: String, enum: ['static', 'dynamic', 'n/a'],
    default: 'n/a'
  },
  enforce: {
    type: String, enum: ['strong', 'weak', 'n/a'],
    default: 'n/a'
  }
}, { _id: false });
//---------------------------------------
const memorySchema = new Schema({
  model: {
    type: String, enum: ['manual', 'automatic', 'n/a'],
    default: 'n/a'
  },
  gc: { type: Boolean, default: false }
}, { _id: false });
//------------------------------------------------------------------
//---------------------------------------------- main schema: languages
const languageSchema = new Schema({
  slug: {
    type: String, enum: LANG_ENUM, lowercase: true, trim: true,
    required: true, unique: true
  },
  name: {
    type: String, trim: true, mL: 30,
    required: true, unique: true
  },
  createdBy: { type: [creatorSchema], default: [] },
  year: {
    type: Number, min: 1940, max: new Date().getFullYear(),
    validate: {
      validator: Number.isInteger, message: 'Year must be an integer!'
    }
  },
  website: { 
    type: String, trim: true,
    validate: {
      validator: validateURL,
      message: 'Invalid URL format!'
    }
  },
  summary: { type: String, trim: true, mL: 1000 },
  paradigms: { type: [String], default: []},
  typing: { type: [typeSchema], default: [] },
  memory: { type: [memorySchema], default: [] },
  compilation: {
    type: String, enum: ['compiled', 'interpreted', 'hybrid', 'n/a'],
    default: 'n/a'
  },
  learnCurve: {
    type: String, enum: ['easy', 'moderate', 'hard', 'n/a'],
    default: 'n/a'
  },
  useCases: { type: [String], default: [] },
  tags: { type: [String], default: [] }
}, { 
  timestamps: true 
});
//----------------------------------------------------
// normalize arrays before saving (no duplicates, no nulls, trimmed)
languageSchema.pre('save', function(next) {
  this.paradigms = validateArray(this.paradigms);
  this.useCases = validateArray(this.useCases);
  this.tags = validateArray(this.tags);
  next();
});
//----------------------------------------------------
// indexes
languageSchema.index({ slug: 1 }); // lookups by slug
languageSchema.index({ name: 1 }); // lookups by name
languageSchema.index({ tags: 1 }); // filtering by tags
languageSchema.index({ 
  name: 'text', summary: 'text', 
  paradigms: 'text', useCases: 'text', 
  tags: 'text' 
}); // Full-text search
//------------------------------------------------------------------
//------------------------------------------------------------ export model
let Language = mongoose.model('Language', languageSchema);
module.exports = Language;
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/