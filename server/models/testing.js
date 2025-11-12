// ./server/models/testing.js
// testing future schemas
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const validator = require('validator');
const { 
    LANG_ENUM, 
    MODULE_ENUM, 
    COMPONENT_ENUM, 
    ELEMENT_ENUM 
} = require('../constants/enums');
//------------------------------------------------ Collection: Languages
/* one document/language: general language overview
class Languages:
    +slug: String (unique, required)  'unique lowercase ID: url-friendly & for quick DB lookup'
    +name: String (unique, required)  'Full language name'
    +createdBy: { name: String, year: Number } 'Creator's name and year of creation'
    +website: String 'Official website URL'
    +summary: String 'Brief overview of the language (max 600 chars)'
    +paradigms: [String] 'Programming paradigms supported (e.g., OOP, Functional)'
    +typeSystem: { system: String (Static/Dynamic/N/A), enforcement: String (Strong/Weak/N/A) } 'Type system details'
    +memory: { model: String (Manual/Automatic), gc: Boolean } 'Memory management details'  
    +compilation: String (Compiled/Interpreted/Hybrid/N/A) 'Compilation method'
    +learnCurve: String (Easy/Moderate/Hard/N/A) 'Learning curve difficulty'
    +useCases: [String] 'Common use cases (e.g., Web Dev, Data Science)'
    +tags: [String] 'Tags for categorization and searchability'
    =timestamps: true
*/
//------------------------------------------------------ helpers
const isArrUnique = v => {
    if (!Array.isArray(v)) return v;
    const cleanedArr = v
        .map(x => String(x).trim())
        .filter(Boolean);

    return [...new Set(cleanedArr)];
};
//------------------------------------------------------ leaf schemas
const creatorSchema = new Schema({
    name: { type: String, trim: true, maxLength: 30 },
}, { _id: false });

const typeSchema = new Schema({
    sys:     { type: String, enum: [ 'Static', 'Dynamic', 'N/A' ], default: 'N/A' },
    enforce: { type: String, enum: [ 'Strong', 'Weak', 'N/A'], default: 'N/A' }
}, { _id: false });

const memorySchema = new Schema({
    model: { type: String, enum: [ 'Manual', 'Automatic', 'N/A' ], default: 'N/A' },
    gc:    { type: Boolean, default: false }
}, { _id: false });
//------------------------------------------------------ root schema (Language)
const languageSchema = new Schema({
    // keep slug in sync with LANG_ENUM: "cpp", "java", "js", "py"
    slug:        { type: String, enum: LANG_ENUM, trim: true, lowercase: true, required: true, unique: true }, 
    // name: "C++", "Java", "JavaScript", "Python"
    name:        { type: String, trim: true, maxLength: 50, required: true, unique: true }, 
    // allow multiple creators
    createdBy:   { type: [creatorSchema], default: [] },
    year:        {
        type: Number, min: 1950, max: new Date().getFullYear(),
        validate: {
            validator: Number.isInteger,
            message: 'Year must be an integer!'
        }
    },
    website:     {
        type: String, trim: true,
        validate: {
            validator: (v) => !v || validator.isURL(v, { require_protocol: true }), 
            message: 'website must be a valid URL (incl. http/https)'
        }
    },
    summary:     { type: String, trim: true, maxLength: 600 },
    paradigms:   { type: [String], default: [] },
    typing:      { type: typeSchema, default: () => ({}) },
    memory:      { type: memorySchema, default: () => ({}) },
    compilation: { type: String, enum: [ 'Compiled', 'Interpreted', 'Hybrid', 'N/A'], default: 'N/A' },
    learnCurve:  { type: String, enum: [ 'Easy', 'Moderate', 'Hard', 'N/A'], default: 'N/A' },
    useCases:    { type: [String], default: [] },
    tags:        { type: [String], default: [] }
}, { timestamps: true });

// normalize arrays (no duplicates, trimmed strings)
languageSchema.pre('save', function (next) {
    this.paradigms = isArrUnique(this.paradigms);
    this.useCases = isArrUnique(this.useCases);
    this.tags = isArrUnique(this.tags);
    next();
});
// ------------------------------------------------------ indexes
languageSchema.index({ slug: 1 }, { unique: true }); // Ensure unique slug
languageSchema.index({ name: 1 }, { unique: true }); // Ensure unique name
languageSchema.index({ tags: 1 }); // For tag-based searches
languageSchema.index({ name: 'text', summary: 'text', paradigms: 'text', useCases: 'text', tags: 'text' }); // Full-text search

let Language = mongoose.model('Language', languageSchema);
module.exports = Language;
//======================================================================
//------------------------------------------------ Collection: Concepts
/* used for language quick reference pages: 
    => one doc/one language concepts: modules -> components -> elements
    => ex. module: "data-types", component: "primitives", element: "integers"
----
class Concepts:
    +slug: String (unique, required)
    +lang: String (enum: LANG_ENUM, required)  'Language code reference'
    +title: String (max 100 chars)
    +modules: [ ModuleSchema ]
    +summary: String (max 500 chars)
    +tags: [String] 'Tags for categorization and searchability'

class ModuleSchema:
    +slug: String (unique, required)
    +name: String (enum: MODULE_ENUM, required)  'Module name from predefined list'
    +title: String (max 100 chars)
    +defn: String  (max 500 chars) 'Brief definition of the module'
    +components: [ ComponentSchema ]
    +tags: [String] 'Tags for categorization and searchability'

class ComponentSchema:
    +slug: String (unique, required)
    +name: String (enum: COMPONENT_ENUM, required)  'Component name from predefined list'
    +title: String (max 100 chars)
    +defn: String  (max 300 chars) 'Brief definition of the component'
    +elements: [ ElementSchema ]
    +tags: [String] 'Tags for categorization and searchability'
class ElementSchema:
    +slug: String (unique, required)
    +name: String (enum: ELEMENT_ENUM, required)  'Element name from predefined list'
    +title: String (max 100 chars)
    +defn: String  (max 300 chars) 'Brief definition of the element'
    +syntax: [ SyntaxSchema ]
    +tags: [String] 'Tags for categorization and searchability'
class SyntaxSchema:
    +slug: String (unique, required)
    +caption: String (max 100 chars) 'Short caption describing the syntax example'
    +code: String (required) 'Code snippet demonstrating the syntax'
    +space: String 'Space complexity (if applicable)'
    +time: String 'Time complexity (if applicable)'
    +tags: [String] 'Tags for categorization and searchability'

*/
// helpers
// const isUnique = (arrr, key) => {}
/*
const noDupesBy = (arr, key) => {
  if (!Array.isArray(arr)) return true;
  const seen = new Set();
  for (const it of arr) {
    const v = it?.[key];
    if (v == null) continue;
    const k = String(v).toLowerCase();
    if (seen.has(k)) return false;
    seen.add(k);
  }
  return true;
};
*/
//------------------------------------------------------ leaf schemas
//----------------------------------- leaf: syntaxSchema
const syntaxSchema = new Schema({
    slug:    { type: String, required: true, trim: true, lowercase: true },
    caption: { type: String, trim: true, maxLength: 100 },
    code:    { type: String },
    space:   { type: String, trim: true },
    time:    { type: String, trim: true },
    tags:    { type: [String], default: [] }
});
//------------------------------------------------------
const elementSchema = new Schema({
    slug:   { type: String, required: true, trim: true, lowercase: true },
    name:   { type: String, enum: ELEMENT_ENUM, required: true },
    title:  { type: String, trim: true, maxLength: 100 },
    defn:   { type: String, trim: true, maxLength: 300 },
    syntax: {
        type: [syntaxSchema],
        default: [],
        // validate:
    },
    tags:   { type: [String], default: [] }
});
//------------------------------------------------------
const compSchema = new Schema({
    slug:     { type: String, required: true, trim: true, lowercase: true },
    name:     { type: String, enum: COMPONENT_ENUM, required: true },
    title:    { type: String, trim: true, maxLength: 100 },
    defn:     { type: String, trim: true, maxLength: 300 },
    elements: {
        type: [elementSchema],
        default: [],
        // validate:
    },
    tags:     { type: [String], default: [] }
});
//------------------------------------------------------
const moduleSchema = new Schema({
    slug:       { type: String, required: true, trim: true, lowercase: true },
    name:       { type: String, enum: MODULE_ENUM, required: true },
    title:      { type: String, trim: true, maxLength: 100 },
    defn:       { type: String, trim: true, maxLength: 500 },
    components: {
        type: [compSchema],
        default: [],
        // validate:
    },
    tags:       { type: [String], default: [] }
});
//------------------------------------------------------ root schema (Concepts)
const conceptSchema = new Schema({
    slug:    { type: String, required: true, trim: true, lowercase: true },
    lang:    { type: String, enum: LANG_ENUM, required: true },
    title:   { type: String, trim: true, maxLength: 100 },
    modules: {
        type:    [moduleSchema],
        default: [],
        // validate: 
    },
    summary: { type: String, trim: true, maxLength: 500 },
    tags:    { type: [String], default: [] }
}, {
    timestamps: true,
    strict: true
});

conceptSchema.index({ lang: 1, slug: 1 }, { unique: true }); // Unique per language
//------------------------------------------------------ quick lookups
conceptSchema.index({ lang: 1 }); // For quick lookup by language
conceptSchema.index({ tags: 1 }); // For tag-based searches
conceptSchema.index({ title: 'text', summary: 'text', tags: 'text' }); // Full-text search

//------------------------------------------------------ indexes for nested fields
// Concept { modules }
conceptSchema.index({ 'modules.slug': 1 }); // For module-level queries
conceptSchema.index({ 'modules.name': 1 }); // For module name queries
// Concept { modules -> components }
conceptSchema.index({ 'modules.components.slug': 1 }); // For component-level queries
conceptSchema.index({ 'modules.components.name': 1 }); // For component name queries
// Concept { modules -> components -> elements }
conceptSchema.index({ 'modules.components.elements.slug': 1 }); // For element-level queries
conceptSchema.index({ 'modules.components.elements.name': 1 }); // For element name queries
// Concept { modules -> components -> elements -> syntax }
conceptSchema.index({ 'modules.components.elements.syntax.slug': 1 }); // For syntax-level queries


let Concept = mongoose.model('Concept', conceptSchema);
module.exports = Concept;
//======================================================================
//------------------------------------------------ Collection: Snippets

//======================================================================
//------------------------------------------------ Collection: Comparisons

//======================================================================
//------------------------------------------------ Collection: Resources

//======================================================================
//------------------------------------------------ Collection: Users

//======================================================================
//------------------------------------------------ Collection: Forums

//======================================================================
//------------------------------------------------ Collection: Projects

//======================================================================
//------------------------------------------------ Collection: Quizzes

//======================================================================
// Concepts and Comparisons
//---------------------------------------------------------------------- item schema
const itemSchema = new Schema({
    slug: { type: String, required: true, trim: true, lowercase: true, unique: true },
    module: { type: String, enum: MODULE_ENUM, required: true },
    component: { type: String, enum: COMPONENT_ENUM, required: true },
    element: { type: String, enum: ELEMENT_ENUM, required: true },
    title: { type: String, trim: true, maxLength: 100 },
    defn: { type: String, trim: true, maxLength: 500 },
    tags: { type: [String], default: [] }
},{ timestamps: true });
//------------------------------------------------------ export: itemSchema
let Item = mongoose.model('Item', itemSchema);
module.exports = Item;
//---------------------------------------------------------------------- codeExample schema
const codeExampleSchema = new Schema({
    itemSlug: { type: String, ref: 'Item', required: true, lowercase: true, trim: true },
    lang:     { type: String, enum: LANG_ENUM, required: true },
    caption:  { type: String, trim: true, maxLength: 100 },
    code:     { type: String, required: true },
    notes:    { type: String, trim: true, maxLength: 500 },
    space:    { type: String, trim: true },
    time:     { type: String, trim: true },
    tags:     { type: [String], default: [] }
}, { timestamps: true });

// Unique example per item-language pair
codeExampleSchema.index({ itemSlug: 1, lang: 1 }, { unique: true }); 
//------------------------------------------------------ export: codeExampleSchema
let CodeExample = mongoose.model('CodeExample', codeExampleSchema);
module.exports = CodeExample;
//---------------------------------------------------------------------- quick reference schema
const quickRefSchema = new Schema({
    lang: { type: String, enum: LANG_ENUM, required: true },
    slug: { type: String, required: true, trim: true, lowercase: true },
    title: { type: String, trim: true, maxLength: 100 },
    summary: { type: String, trim: true, maxLength: 500 },
    itemOrder: { type: [String], default: [] }, // array of Item slugs in desired order
    tags: { type: [String], default: [] }
}, { timestamps: true });
quickRefSchema.index({ lang: 1,  slug: 1 }, { unique: true }); // Unique per language
//------------------------------------------------------ export: quickRefSchema
let QuickRef = mongoose.model('QuickRef', quickRefSchema);
module.exports = QuickRef;
//---------------------------------------------------------------------- comparison schema
// pair schema
const pairSchema = new Schema({
    sourceId: { type: Schema.Types.ObjectId, ref: 'CodeExample', required: true },
    targetId: { type: Schema.Types.ObjectId, ref: 'CodeExample', required: true },
    similars: { type: [String], default: [] },
    differs: { type: [String], default: [] }
},{ _id: false });
// section schema
const sectionSchema = new Schema({
    slug: { type: String, required: true, trim: true, lowercase: true },
    itemSlug: { type: String, ref: 'Item', required: true, lowercase: true, trim: true },
    title: { type: String, trim: true, maxLength: 100 },
    pseudocode: { type: String },
    syntax: { type: pairSchema, required: true },
    tags: { type: [String], default: [] }
},{ _id: false });
//-------------------------------------------------------------- main comparison schema
const comparisonSchema = new Schema({
    slug: { type: String, required: true, trim: true, lowercase: true },
    sourceLang: { type: String, enum: LANG_ENUM, required: true },
    targetLang: { type: String, enum: LANG_ENUM, required: true },
    title: { type: String, trim: true, maxLength: 100 },
    summary: { type: String, trim: true, maxLength: 500 },
    sections: { type: [sectionSchema], default: [] },
    tags: { type: [String], default: [] }
}, { timestamps: true
});

comparisonSchema.index({ sourceLang: 1, targetLang: 1, slug: 1 }, { unique: true }); // Unique per language pair
comparisonSchema.path('targetLang').validate(function (v) { 
    return v !== this.sourceLang; 
}, 'sourceLang and targetLang must differ');
//------------------------------------------------------ export: comparisonSchema
let Comparison = mongoose.model('Comparison', comparisonSchema);
module.exports = Comparison;
//===========================================================================
