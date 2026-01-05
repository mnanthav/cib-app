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
        mSlug, mTitle, mOrder,
        cSlug, cTitle, cOrder,
        summary, status,
        tags: [{ name }],
        elements: [{
            eSlug, eTitle, eOrder, 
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
            eSlug: formatString(e.eleSlug),
            eTitle: e.title || "",
            eOrder: formatNumber(e.eOrder, 0),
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
            mSlug: formatString(data.mSlug),
            mTitle: data.mTitle || "",
            mOrder: formatNumber(data.mOrder, 0),
            cSlug: formatString(data.cSlug),
            cTitle: data.cTitle || "",
            cOrder: formatNumber(data.cOrder, 0),
            summary: data.summary || "",
            status: formatString(data.status, "0"),
            tags: formatTags(data.tags),
            elements: formatElements(data.elements),
        };

        // Create and save new concept doc
        const newConcept = await Concept.create(concept);
        return handleSuccess(
            res, 201, `Concept '${newConcept.cSlug}' created successfully (:`, 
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
    GET => '/api/concept/:langSlug/:level/:mSlug/:cSlug'
-----------------------------------------------------------*/
const getConcept = async (req, res) => {
    // Normalize params
    const langSlug = formatString(req.params.langSlug);
    const level = formatString(req.params.level);
    const mSlug = formatString(req.params.mSlug);
    const cSlug = formatString(req.params.cSlug);

    try {
        // Find concept
        const isConcept = await Concept.findOne(
            { langSlug, level, mSlug, cSlug }
        );
        if (!isConcept) { // If not found => error
            return handleNotFound( 
                res, `Concept '${langSlug}/${level}/${mSlug}/${cSlug}' not found.`
            );
        }

        // Success response => return data
        return handleSuccess(
            res, 200, `Concept '${cSlug}' retrieved successfully (:`, 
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
    PUT => '/api/concept/:langSlug/:level/:mSlug/:cSlug'
-----------------------------------------------------------*/
const updateConcept = async (req, res) => {
    // Normalize params
    const langSlug = formatString(req.params.langSlug);
    const level = formatString(req.params.level);
    const mSlug = formatString(req.params.mSlug);
    const cSlug = formatString(req.params.cSlug);

    // retrieve updated data from request body
    const update = req.body || {};

    try {
        // Find concept with params
        const isConcept = await Concept.findOne(
            { langSlug, level, mSlug, cSlug }
        );
        if (!isConcept) { // If not found => error
            return handleNotFound(
                res, `Concept '${langSlug}/${level}/${mSlug}/${cSlug}' not found.`
            );
        }

        // Top-level updates
        if (update.langSlug) isConcept.langSlug = formatString(update.langSlug);
        if (update.level) isConcept.level = formatString(update.level);

            // module updates
        if (update.mSlug)  isConcept.mSlug = formatString(update.mSlug);
        if (update.mTitle !== undefined) isConcept.mTitle = update.mTitle || "";
        if (update.mOrder !== undefined) isConcept.mOrder = formatNumber(update.mOrder, 0);

            // component updates
        if (update.cSlug)  isConcept.cSlug = formatString(update.cSlug);
        if (update.cTitle !== undefined) isConcept.cTitle = update.cTitle || "";
        if (update.cOrder !== undefined) isConcept.cOrder = formatNumber(update.cOrder, 0);

        if (update.summary !== undefined) isConcept.summary = update.summary || "";
        if (update.status) isConcept.status = formatString(update.status, "0");

        // Nested updates
        if (Array.isArray(update.tags)) isConcept.tags = formatTags(update.tags);
        if (Array.isArray(update.elements)) isConcept.elements = formatElements(update.elements);

        // Update and save concept doc
        const savedConcept = await isConcept.save();
        return handleSuccess( // Success response => return data
            res, 200, `Concept '${cSlug}' updated successfully (:`, 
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
    DELETE => '/api/concept/:langSlug/:level/:mSlug/:cSlug'
-----------------------------------------------------------*/
const deleteConcept = async (req, res) => {
    // Normalize params
    const langSlug = formatString(req.params.langSlug);
    const level = formatString(req.params.level);
    const mSlug = formatString(req.params.mSlug);
    const cSlug = formatString(req.params.cSlug);

    try {
        // Find and delete concept doc
        const deletedConcept = await Concept.findOneAndDelete(
            { langSlug, level, moduleSlug, componentSlug }
        );
        if (!deletedConcept) { // If not found => error
            return handleNotFound(
                res, `Concept '${langSlug}/${level}/${mSlug}/${cSlug}' not found.`
            );
        }

        return handleSuccess( // Success response => return data
            res, 200, `Concept '${cSlug}' deleted successfully (:`, 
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
    Returns: [{ mSlug, mTitle, mOrder }]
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
                    _id: "$mSlug",
                    mSlug: { $first: "$mSlug" },
                    mTitle: { $first: "$mTitle" },
                    mOrder: { $first: "$mOrder" },
                },
            },
            { $sort: { mOrder: 1, mSlug: 1 } },
            { $project: { _id: 0, mSlug: 1, mTitle: 1, mOrder: 1 } },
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
    GET => '/api/concept/:langSlug/:level/module/:mSlug/component/list'
    Returns: [{ cSlug, cTitle, cOrder, summary, status, tags, elementSlugs[] }]
-----------------------------------------------------------*/
const getConceptsFromModule = async (req, res) => {
    // Normalize params
    const langSlug = formatString(req.params.langSlug);
    const level = formatString(req.params.level);
    const mSlug = formatString(req.params.mSlug);

    try {
        // Find module
        const module = await Concept.find(
            { langSlug, level, mSlug },
            {
                _id: 0,
                cSlug: 1,
                cTitle: 1,
                cOrder: 1,
                summary: 1,
                status: 1,
                tags: 1,
                "elements.eSlug": 1,
            }
        ).sort({ cOrder: 1, cSlug: 1 }).lean();
        if (!module.length) { // If not found => error
            return handleNotFound(
                res, `Module '${langSlug}/${level}/${mSlug}' not found.`
            );
        }

        // map module -> get components
        const components = module.map((comp) => ({
            cSlug: comp.cSlug,
            cTitle: comp.cTitle,
            cOrder: comp.cOrder,
            summary: comp.summary,
            status: comp.status,
            tags: comp.tags,
            elementSlugs: (comp.elements || []).map((ele) => ele.eSlug),
        }));

        return handleSuccess( // Success response => return data
            res, 200, `Concept summaries for module '${mSlug}' retrieved successfully (:`, 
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
    GET => '/api/concept/:langSlug/:level/module/:mSlug/component/:cSlug'
-----------------------------------------------------------*/
const getConceptByComponent = async (req, res) => {
    // Normalize params
    const langSlug = formatString(req.params.langSlug);
    const level = formatString(req.params.level);
    const mSlug = formatString(req.params.mSlug);
    const cSlug = formatString(req.params.cSlug);
    
    try {
        // Find concept
        const isConcept = await Concept.findOne(
            { langSlug, level, mSlug, cSlug }
        );
        if (!isConcept) { // If not found => error
            return handleNotFound(
                res, `Concept '${langSlug}/${level}/${mSlug}/${cSlug}' not found.`,
            );
        }

        return handleSuccess(
            res, 200, `Concept '${cSlug}' retrieved successfully (:`,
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
            .sort({ mOrder: 1, cOrder: 1, mSlug: 1, cSlug: 1 });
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