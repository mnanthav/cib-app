/*===========================================================================
  File: ./server/controllers/conceptControllers.js
  ---------
  Created on: 2025-12-25
  -------------------------------------------------------------------------
  Desc: Handler functions for concept routes (CRUD + node getters)
  -------------------------------------------------------------------------
  Functions: {
    // CRUD
    createConcept,
    getAllConcepts,
    getConcept,
    updateConcept,
    deleteConcept,
    // Node getters
    getModulesByLangLevel,
    getConceptsFromModule,
    getConceptByComponent,
    getConceptsByLangLevel,
}
  -------------------------------------------------------------------------
  Concept doc shape:
    {
        langSlug, level, 
        moduleSlug, moduleTitle, moduleOrder,
        componentSlug, componentTitle, componentOrder,
        summary, status,
        tags: [{ name }],
        elements: [{
            elementSlug, title, order, 
            defn, [pseudocode], [pitfalls], notes, status,
            tags: [{ name }],
            syntax: [{
                slug, order, [code], [output], explain, status,
                tags: [{ name }],
            }],
        }],
    },
===========================================================================*/
//------------------------------------------------------------- IMPORTS
const Concept = require('../models/conceptModel');
//------------------------------------------------------------- HELPERS
const {
    formatString,
    formatNumber,
    formatTags,
    formatStrArray,
    handleNotFound,
    handleSuccess,
    catchError,
} = require('../utils/controllerHelpers');

//------------------------------------------------------------- FORMATTERS
const formatSyntax = (syntaxArr) => (
    Array.isArray(syntaxArr)
        ? syntaxArr.map((syn) => ({
            slug: formatString(syn.slug),
            order: formatNumber(syn.order, 0),
            code: formatStrArray(syn.code),
            output: formatStrArray(syn.output),
            explain: syn.explain || "",
            status: formatString(syn.status, "0"),
            tags: formatTags(syn.tags),
        }))
    : []
);

const formatElements = (elementArr) => (
    Array.isArray(elementArr)
        ? elementArr.map((e) => ({
            elementSlug: formatString(e.elementSlug),
            title: e.title || "",
            order: formatNumber(e.order, 0),
            defn: e.defn || "",
            pseudocode: formatStrArray(e.pseudocode),
            pitfalls: formatStrArray(e.pitfalls),
            notes: e.notes || "",
            status: formatString(e.status, "0"),
            tags: formatTags(e.tags),
            syntax: formatSyntax(e.syntax),
        }))
        : []
);
//------------------------------------------------------------- CRUD CONTROLLERS
/*----------------------------------------------------------- 
    CREATE a new concept
    POST => '/api/concept/'
    Body: { langSlug, level, moduleSlug}
-----------------------------------------------------------*/
const createConcept = async (req, res) => {
    // retrieve data from request body
    const data = req.body || {};

    try {
        // Format to concept schema
        const concept = {
            langSlug: formatString(data.langSlug),
            level: formatString(data.level),
            moduleSlug: formatString(data.moduleSlug),
            moduleTitle: data.moduleTitle || "",
            moduleOrder: formatNumber(data.moduleOrder, 0),
            componentSlug: formatString(data.componentSlug),
            componentTitle: data.componentTitle || "",
            componentOrder: formatNumber(data.componentOrder, 0),
            summary: data.summary || "",
            status: formatString(data.status, "0"),
            tags: formatTags(data.tags),
            elements: formatElements(data.elements),
        };

        // Create and save new concept doc
        const newConcept = await Concept.create(concept);
        return handleSuccess(
            res, 201, `Concept '${newConcept.componentSlug}' created successfully (:`, 
            newConcept
        );
    }
    catch (err) {
        console.log("Error in 'createConcept()':", err);
        return catchError(err, res, "Failed to create concept ):");
    }
};
/*----------------------------------------------------------- 
    GET ALL concepts
    GET => '/api/concept/list'
-----------------------------------------------------------*/
const getAllConcepts = async (req, res) => {
    try {
        // fetch all concepts
        const concepts = await Concept.find({}).sort({ createdAt: -1 });
        // success response
        return handleSuccess(
            res, 200, "All concepts retrieved successfully (:", 
            concepts
        );
    } 
    catch (err) {
        console.log("Error in 'getAllConcepts()':", err);
        return catchError(err, res, "Failed to fetch all concepts ):");
    }
};
/*----------------------------------------------------------- 
    GET ONE concept by slugs (keys)
    GET => '/api/concept/:langSlug/:level/:moduleSlug/:componentSlug'
-----------------------------------------------------------*/
const getConcept = async (req, res) => {
    // Normalize params
    const langSlug = formatString(req.params.langSlug);
    const level = formatString(req.params.level);
    const moduleSlug = formatString(req.params.moduleSlug);
    const componentSlug = formatString(req.params.componentSlug);

    try {
        // Find concept
        const isConcept = await Concept.findOne(
            { langSlug, level, moduleSlug, componentSlug }
        );
        if (!isConcept) { // If not found => error
            return handleNotFound( 
                res, `Concept '${langSlug}/${level}/${moduleSlug}/${componentSlug}' not found.`
            );
        }

        // Success response => return data
        return handleSuccess(
            res, 200, `Concept '${componentSlug}' retrieved successfully (:`, 
            isConcept
        );
    } 
    catch (err) {
        console.log("Error in 'getConcept()':", err);
        return catchError(err, res, "Failed to fetch concept ):");
    }
};
/*----------------------------------------------------------- 
    UPDATE ONE concept by keys (slugs)
    PUT => '/api/concept/:langSlug/:level/:moduleSlug/:componentSlug'
-----------------------------------------------------------*/
const updateConcept = async (req, res) => {
    // Normalize params
    const langSlug = formatString(req.params.langSlug);
    const level = formatString(req.params.level);
    const moduleSlug = formatString(req.params.moduleSlug);
    const componentSlug = formatString(req.params.componentSlug);

    // retrieve updated data from request body
    const update = req.body || {};

    try {
        // Find concept with params
        const isConcept = await Concept.findOne(
            { langSlug, level, moduleSlug, componentSlug }
        );
        if (!isConcept) { // If not found => error
            return handleNotFound(
                res, `Concept '${langSlug}/${level}/${moduleSlug}/${componentSlug}' not found.`
            );
        }

        // Top-level updates
        if (update.langSlug) isConcept.langSlug = formatString(update.langSlug);
        if (update.level) isConcept.level = formatString(update.level);

            // module updates
        if (update.moduleSlug)  isConcept.moduleSlug = formatString(update.moduleSlug);
        if (update.moduleTitle !== undefined) isConcept.moduleTitle = update.moduleTitle || "";
        if (update.moduleOrder !== undefined) isConcept.moduleOrder = formatNumber(update.moduleOrder, 0);

            // component updates
        if (update.componentSlug)  isConcept.componentSlug = formatString(update.componentSlug);
        if (update.componentTitle !== undefined) isConcept.componentTitle = update.componentTitle || "";
        if (update.componentOrder !== undefined) isConcept.componentOrder = formatNumber(update.componentOrder, 0);

        if (update.summary !== undefined) isConcept.summary = update.summary || "";
        if (update.status) isConcept.status = formatString(update.status, "0");

        // Nested updates
        if (Array.isArray(update.tags)) isConcept.tags = formatTags(update.tags);
        if (Array.isArray(update.elements)) isConcept.elements = formatElements(update.elements);

        // Update and save concept doc
        const savedConcept = await isConcept.save();
        return handleSuccess( // Success response => return data
            res, 200, `Concept '${componentSlug}' updated successfully (:`, 
            savedConcept
        );
    } 
    catch (err) {
        console.log("Error in 'updateConcept()':", err);
        return catchError(err, res, "Failed to update concept ):");
    }
};
/*----------------------------------------------------------- 
    DELETE ONE concept by keys (slugs)
    DELETE => '/api/concept/:langSlug/:level/:moduleSlug/:componentSlug'
-----------------------------------------------------------*/
const deleteConcept = async (req, res) => {
    // Normalize params
    const langSlug = formatString(req.params.langSlug);
    const level = formatString(req.params.level);
    const moduleSlug = formatString(req.params.moduleSlug);
    const componentSlug = formatString(req.params.componentSlug);

    try {
        // Find and delete concept doc
        const deletedConcept = await Concept.findOneAndDelete(
            { langSlug, level, moduleSlug, componentSlug }
        );
        if (!deletedConcept) { // If not found => error
            return handleNotFound(
                res, `Concept '${langSlug}/${level}/${moduleSlug}/${componentSlug}' not found.`
            );
        }

        return handleSuccess( // Success response => return data
            res, 200, `Concept '${componentSlug}' deleted successfully (:`, 
            deletedConcept
        );
    } 
    catch (err) {
        console.log("Error in 'deleteConcept()':", err);
        return catchError(err, res, "Failed to delete concept ):");
    }
};
//------------------------------------------------------------- NODE GETTERS
/*----------------------------------------------------------- 
    GET ALL modules for a language+level
    GET => '/api/concept/:langSlug/:level/module/list'
    Returns: [{ moduleSlug, moduleTitle, moduleOrder }]
-----------------------------------------------------------*/
const getModulesByLangLevel = async (req, res) => {
    // Normalize params
    const langSlug = formatString(req.params.langSlug);
    const level = formatString(req.params.level);

    try {
        // Find modules
        const modules = await Concept.aggregate([
            { $match: { langSlug, level } },
            {
                $group: {
                    _id: "$moduleSlug",
                    moduleSlug: { $first: "$moduleSlug" },
                    moduleTitle: { $first: "$moduleTitle" },
                    moduleOrder: { $first: "$moduleOrder" },
                },
            },
            { $sort: { moduleOrder: 1, moduleSlug: 1 } },
            { $project: { _id: 0, moduleSlug: 1, moduleTitle: 1, moduleOrder: 1 } },
        ]);
        if (!modules.length) { // If not found => error
            return handleNotFound(
                res, `No modules found for '${langSlug}/${level}'.`,
            );    
        }

        return handleSuccess( // Success response => return data
            res, 200, `Modules for '${langSlug}/${level}' fetched successfully (:`,
            modules
        );
    }
    catch (err) {
        console.log("Error in 'getModulesByLangLevel()':", err);
        return catchError(err, res, "Failed to fetch modules by language and level ):");
    }
};
/*----------------------------------------------------------- 
    GET ALL concepts in a module (component list)
    GET => '/api/concept/:langSlug/:level/module/:moduleSlug/component/list'
    Returns: [{ componentSlug, componentTitle, componentOrder, summary, status, tags, elementSlugs[] }]
-----------------------------------------------------------*/
const getConceptsFromModule = async (req, res) => {
    // Normalize params
    const langSlug = formatString(req.params.langSlug);
    const level = formatString(req.params.level);
    const moduleSlug = formatString(req.params.moduleSlug);

    try {
        // Find module
        const module = await Concept.find(
            { langSlug, level, moduleSlug },
            {
                _id: 0,
                componentSlug: 1,
                componentTitle: 1,
                componentOrder: 1,
                summary: 1,
                status: 1,
                tags: 1,
                "elements.elementSlug": 1,
            }
        ).sort({ componentOrder: 1, componentSlug: 1 }).lean();
        if (!module.length) { // If not found => error
            return handleNotFound(
                res, `Module '${langSlug}/${level}/${moduleSlug}' not found.`
            );
        }

        // map module -> get components
        const components = module.map((comp) => ({
            componentSlug: comp.componentSlug,
            componentTitle: comp.componentTitle,
            componentOrder: comp.componentOrder,
            summary: comp.summary,
            status: comp.status,
            tags: comp.tags,
            elementSlugs: (comp.elements || []).map((ele) => ele.elementSlug),
        }));

        return handleSuccess( // Success response => return data
            res, 200, `Concept summaries for module '${moduleSlug}' retrieved successfully (:`, 
            components
        );
    } 
    catch (err) {
        console.log("Error in 'getConceptsFromModule()':", err);
        return catchError(err, res, "Failed to fetch concept summaries from module ):");
    }
};
/*----------------------------------------------------------- 
    GET ONE concept by 'component'
    GET => '/api/concept/:langSlug/:level/module/:moduleSlug/component/:componentSlug'
-----------------------------------------------------------*/
const getConceptByComponent = async (req, res) => {
    // Normalize params
    const langSlug = formatString(req.params.langSlug);
    const level = formatString(req.params.level);
    const moduleSlug = formatString(req.params.moduleSlug);
    const componentSlug = formatString(req.params.componentSlug);
    
    try {
        // Find concept
        const isConcept = await Concept.findOne(
            { langSlug, level, moduleSlug, componentSlug }
        );
        if (!isConcept) { // If not found => error
            return handleNotFound(
                res, `Concept '${langSlug}/${level}/${moduleSlug}/${componentSlug}' not found.`,
            );
        }

        return handleSuccess(
            res, 200, `Concept '${componentSlug}' retrieved successfully (:`,
            isConcept
        );
    } 
    catch (err) {
        console.log("Error in 'getConceptByComponent()':", err);
        return catchError(err, res, "Failed to fetch concept by component ):");
    }
};
/*----------------------------------------------------------- 
    GET ALL concepts for a language+level (quick ref feat)
    GET => '/api/concept/list/:langSlug/:level'
-----------------------------------------------------------*/
const getConceptsByLangLevel = async (req, res) => {
    // normalize params
    const langSlug = formatString(req.params.langSlug);
    const level = formatString(req.params.level);

    try {
        // Find concepts
        const concepts = await Concept
            .find({ langSlug, level })
            .sort({ moduleOrder: 1, componentOrder: 1, moduleSlug: 1, componentSlug: 1 });
        if (!concepts.length) { // If not found => error
            return handleNotFound(
                res, `No concepts found for '${langSlug}/${level}'.`,
            );
        }            

        return handleSuccess( // Success response => return data
            res, 200, `Concepts for '${langSlug}/${level}' fetched successfully (:`,
            concepts
        );
    } 
    catch (err) {
        console.log("Error in 'getConceptsByLangLevel()':", err);
        return catchError(err, res, "Failed to fetch concepts by language and level ):");
    }
};
//------------------------------------------------------------- EXPORT
module.exports = {
    // CRUD
    createConcept,
    getAllConcepts,
    getConcept,
    updateConcept,
    deleteConcept,
    // Node getters
    getModulesByLangLevel,
    getConceptsFromModule,
    getConceptByComponent,
    getConceptsByLangLevel,
};
//===========================================================================

//-----------------------------
// 
// {/*  */}
/*  */
/* 
*/
/*----------------------------------------------------------- 
    
-----------------------------------------------------------*/