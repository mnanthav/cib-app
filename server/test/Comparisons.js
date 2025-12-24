/*===========================================================================
  File: ./server/models/Topic.js
  -------------------------------------------------------------------------
  Desc: 
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------------
//------------------------------------------------------------- imports
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const { LANG_ENUM } = require('../constants/enums');
//------------------------------------------------------------------
const TopicSchema = new Schema({
    slug: { type: String, required: true, trim: true, lowercase: true, unique: true },
    
})

//------------------------------------------------------------------
//------------------------------------------------------------- main schema: comparisons
const comparisonSchema = new Schema({
  slug: {
    type: String, lowercase: true, trim: true,
    required: true
  },
  sourceLang: { type: String, enum: LANG_ENUM, required: true },
  targetLang: { type: String, enum: LANG_ENUM, required: true },
  title: { type: String, trim: true, mL: 100 },
  summary: { type: String, trim: true, mL: 500 },
  

});


//------------------------------------------------------------------
// Export:
//----------------
// module.exports = ;
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/