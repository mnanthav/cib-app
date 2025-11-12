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
    tags: { type: [String], default: [] }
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