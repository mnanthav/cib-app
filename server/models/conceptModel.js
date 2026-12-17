/*======================================================================================
  PATH: ./server/models/
  -> FILE: conceptModel.js
  -------------------------------------------------
  DESCRIPTION: 
======================================================================================*/

//======================================================================================
//---------------------------------------------------------------------------- [IMPORTS]
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const { 
    LANG_ENUM, 
    LEVEL_ENUM, 
    STATUS_ENUM 
} = require('../constants/enums');

//================================================================================
//------------------------------------------------------------------ [SUB-SCHEMAS]

//===================================================== TAGS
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

//===================================================== SYNTAX
const syntaxSchema = new Schema({

    //------------------------------------------- : slug
    slug: { 
        type: String, 
        lowercase: true, 
        trim: true, 
        required: true 
    },

    //------------------------------------------- : order
    order: { 
        type: Number, 
        default: 0 
    },
    
    //------------------------------------------- : code
    code: { 
        type: [String], 
        default: []
     },

    //------------------------------------------- : output
    output:  { 
        type: [String], 
        default: [] 
    },

    //------------------------------------------- : explain
    explain: { 
        type: String, 
        maxLength: 500, 
        trim: true, 
        default: "" 
    },

    //------------------------------------------- : status
    status: { 
        type: String, 
        enum: STATUS_ENUM, 
        lowercase: true, 
        trim: true, 
        default: "0" 
    },

    //------------------------------------------- : tags
    tags: { 
        type: [tagSchema], 
        default: [] 
    }

}, { 
    _id: false 
});

//===================================================== ELEMENTS
const elementSchema = new Schema({

    //------------------------------------------- : elementSlug
    elementSlug: { 
        type: String, 
        lowercase: true, 
        trim: true, 
        required: true 
    },

    //------------------------------------------- : title
    title: { 
        type: String, 
        trim: true, 
        maxLength: 80, 
        default: "" 
    },

    //------------------------------------------- : order
    order: { 
        type: Number, 
        default: 0 
    },

    //------------------------------------------- : defn
    defn: { 
        type: String, 
        maxLength: 500, 
        trim: true, 
        default: "" 
    },

    //------------------------------------------- : pseudocode
    pseudocode: { 
        type: [String], 
        default: [] 
    },

    //------------------------------------------- : pitfalls
    pitfalls: { 
        type: [String], 
        default: [] 
    },

    //------------------------------------------- : notes
    notes: { 
        type: String, 
        maxLength: 500, 
        trim: true, 
        default: "" 
    },

    //------------------------------------------- : status
    status: { 
        type: String, 
        enum: STATUS_ENUM, 
        lowercase: true, 
        trim: true, 
        default: "0" 
    },

    //------------------------------------------- : tags
    tags: { 
        type: [tagSchema], 
        default: [] 
    },

    //------------------------------------------- : syntax
    syntax: { 
        type: [syntaxSchema], 
        default: [] 
    }

}, { 
    _id: false 
});

//======================================================================================
//------------------------------------------------------------------------------- [MAIN]

//================================================================ CONCEPTS
const conceptSchema = new Schema({

    //------------------------------------------------------ : langSlug
    langSlug: { 
        type: String, 
        enum: LANG_ENUM, 
        lowercase: true, 
        trim: true, 
        required: true 
    },

    //------------------------------------------------------ : level
    level: { 
        type: String, 
        enum: LEVEL_ENUM, 
        lowercase: true, 
        trim: true, 
        required: true 
    },

    //------------------------------------------------------ : moduleSlug
    moduleSlug: { 
        type: String, 
        lowercase: true, 
        trim: true, 
        required: true
    },

    //------------------------------------------------------ : moduleTitle
    moduleTitle: { 
        type: String, 
        trim: true, 
        maxLength: 80, 
        default: "" 
    },

    //------------------------------------------------------ : moduleOrder
    moduleOrder: { 
        type: Number, 
        default: 0 

    },

    //------------------------------------------------------ : componentSlug
    componentSlug: { 
        type: String, 
        lowercase: true, 
        trim: true, 
        required: true 

    },

    //------------------------------------------------------ : componentTitle
    componentTitle: { 
        type: String, 
        trim: true, 
        maxLength: 80, 
        default: "" 

    },

    //------------------------------------------------------ : componentOrder
    componentOrder: { 
        type: Number,
        default: 0 

    },

    //------------------------------------------------------ : summary
    summary: { 
        type: String, 
        maxLength: 500, 
        trim: true, 
        default: "" 
    },

    //------------------------------------------------------ : status
    status: { 
        type: String, 
        enum: STATUS_ENUM, 
        lowercase: true, 
        trim: true, 
        default: "0" 
    },

    //------------------------------------------------------ : tags
    tags: { 
        type: [tagSchema], 
        default: [] 
    },

    //------------------------------------------------------ : elements
    elements: { 
        type: [elementSchema], 
        default: [] 
    }

}, { 
    timestamps: true 
});

//================================================================================
//------------------------------------------------------------------- [MIDDLEWARE]

/**---------------------------------------------------- Validation:
 *  Validate whether every element within a concept 
 *  has a unique slug.
----------------------------------------------------**/
conceptSchema.pre("validate", function () {

    // Extract slugs from each element
    const slugs = (this.elements || [])
        .map(ele => ele.elementSlug);

    // Remove duplicate slugs; different lengths denotes a duplicate
    if (slugs.length !== new Set(slugs).size) {

        // Set elements field as invalid; mongoose will reject invalid doc
        this.invalidate(
            "elements",
            "elements[].elementSlug values must be unique within a concept!"
        );
    }
});

/**---------------------------------------------------- Indexes:
 *  Index concepts by:
 *  - each language/level/module/component
 *  - only by module (fast listing)
----------------------------------------------------**/
conceptSchema.index(
    { 
        langSlug: 1, 
        level: 1, 
        moduleSlug: 1, 
        componentSlug: 1 
    },
    { unique: true }
);

conceptSchema.index(
    { 
        langSlug: 1, 
        level: 1, 
        moduleSlug: 1 
    }
);

//======================================================================================
//---------------------------------------------------------------------- [EXPORT MODULE]
let Concept = mongoose.model('Concept', conceptSchema);

module.exports = Concept;

//======================================================================================
//------------------------------------------------------------------------------ [NOTES]
/** NOTES:  
----------------------------------------------------------------------------**/

//===========================================================================

//-----------------------------
// 
// {/*  */}
/*  */