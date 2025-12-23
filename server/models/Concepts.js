/*===========================================================================
  File: ./server/models/Concepts.js
  -------------------------------------------------------------------------
  Desc: Reusable topics: modules -> components -> elements
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------------
//------------------------------------------------------------- imports
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const {
    LANG_ENUM,
    MODULE_ENUM,
    COMPONENT_ENUM,
    ELEMENT_ENUM
} = require('../constants/enums');
//------------------------------------------------------------------
//------------------------------------------------------------- main schema: concepts
const conceptSchema = new Schema({
    slug: {
        type: String, lowercase: true, trim: true,
        required: true, unique: true
    },
    langSlug: {
        type: String, enum: LANG_ENUM, lowercase: true, trim: true,
        required: true
    },
    level: {
        type: String, enum: [ 'Beginner', '0', 'Intermediate', '1', 'Advanced', '2' ],
        required: true
    },
    module: {
        type: String, enum: MODULE_ENUM,
        required: true
    },
    component: {
        type: String, enum: COMPONENT_ENUM,
        required: true
    },
    element: {
        type: String, enum: ELEMENT_ENUM,
        required: true
    },
    title: {
        type: String, trim: true, mL: 100,
        required: true
    },
    defn: {
        type: String, trim: true, mL: 600
    },
    pitfalls: {
        type: String, trim: true, mL: 300
    },
    tags: { type: [String], default: [] },
    order: {
        type: Number, default: 0
    }
}, {
    timestamps: true
});
//------------------------------------------------------------------
//------------------------------------------------------------ export model
let Concept = mongoose.model('Concept', conceptSchema);
module.exports = Concept;
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/