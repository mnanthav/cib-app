/*======================================================================================
  PATH: ./server/models/
  -> FILE: conceptV2Model.js
  -------------------------------------------------
  DESCRIPTION: Stores reusable programming concept content
               for all four supported languages.
======================================================================================*/

//======================================================================================
//---------------------------------------------------------------------------- [IMPORTS]

const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const { MODULE_SLUGS } = require('../constants/modules');
const { 
    LANG_ENUM, 
    LEVEL_ENUM
} = require('../constants/enums');

//================================================================================
//------------------------------------------------------------------ [SUB-SCHEMAS]

/**---------------------------------------------------- tagSchema:
 *  Description
----------------------------------------------------**/
const tagSchema = new Schema({

    //------------------------------------------- : name 
    name: {
        type: String, 
        lowercase: true, 
        trim: true, 
        maxLength: 50,
        required: true
    }

}, { 
    _id: false 
});

/**---------------------------------------------------- elementSchema:
 *  Description
----------------------------------------------------**/
const elementSchema = new Schema({
    //------------------------------------------- : language slug
    langSlug: {
        type: String,
        required: true,

        enum: LANG_ENUM
    },

    //------------------------------------------- : element slug (item of a concept)
    // Add unique: true after project and remove default
    slug: {
        type: String,
        required: true,

        lowercase: true,
        trim: true,
        match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,

        default: "capstone-final"
    },

    //------------------------------------------- : element title
    // Keep this optional for the project final because we're using basic data examples
    title: {
        type: String,

        trim: true,
        default: ""
    },

    //------------------------------------------- : element order
    order: {
        type: Number, 
        default: 0 
    },

    //------------------------------------------- : definition
    // This value can stay blank for project final
    definition: {
        type: String,

        default: ""
    },

    //------------------------------------------- : code input
    codeInput: {
        type: String,
        required: true
    },

    //------------------------------------------- : code output
    codeOutput: {
        type: String,
        default: ""
    },

    //------------------------------------------- : code explanation
    codeExplanation: {
        type: String,
        trim: true,
        required: true
    },

    //------------------------------------------- : notes
    notes: {
        type: [String],
        default: []
    },

    //------------------------------------------- : tags
    tags: { 
        type: [tagSchema], 
        default: [] 
    }
    
}, {
    _id: false
});
//----------------------------------- elementSchema -> END

//======================================================================================
//------------------------------------------------------------------------------- [MAIN]

/**---------------------------------------------------------------- conceptSchema:
 *  Description
----------------------------------------------------------------**/
const conceptSchema = new Schema({
    //------------------------------------------------------ : Concept slug
    slug: {
        type: String,
        required: true,
        unique: true,

        lowercase: true,
        trim: true,
        match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/ // Keep slug URL-friendly
    },

    //------------------------------------------------------ : concept level
    // We can default to beginner until after project
    level: { 
        type: String, 
        required: true,

        enum: LEVEL_ENUM,
        default: "beginner"
    },

    //------------------------------------------------------ : Module slug
    moduleSlug: {
        type: String,
        required: true,

        enum: MODULE_SLUGS
    },

    //------------------------------------------------------ : Title
    title: {
        type: String,
        required: true,

        trim: true
    },

    //------------------------------------------------------ : Display order
    order: {
        type: Number,
        required: true,

        min: 0,
        max: 100,
        validate: {
            validator: Number.isInteger,
            message: "Display order must be an integer between 0 and 100."
        },
        default: 0
    },

    //------------------------------------------------------ : Description
    description: {
        type: String,
        required: true,
        trim: true
    },

    //------------------------------------------------------ : elements
    elements: {
        type: [elementSchema],
        default: []
    },

    //------------------------------------------------------ : tags
    tags: { 
        type: [tagSchema], 
        default: [] 
    }
}, {
    collection: "concepts_v2"
});
//------------------------------------------------- [MAIN] conceptSchema -> END

//================================================================================
//---------------------------------------------------------------------- [INDEXES]

// Fetch concepts by module + order
conceptSchema.index({
    moduleSlug: 1,
    order: 1
});

//======================================================================================
//---------------------------------------------------------------------- [EXPORT MODULE]
const ConceptV2 = mongoose.model('ConceptV2', conceptSchema);

module.exports = ConceptV2;