/*===========================================================================
  File: ./server/controllers/conceptControllers.js
  ---------
  Created on: 2025-12-25
  -------------------------------------------------------------------------
  Desc: Handler functions for concept routes (CRUD + node getters)
  -------------------------------------------------------------------------
  Functions: {
    createConcept,
    getAllConcepts,
    getConcept,
    updateConcept,
    deleteConcept,
    getConceptsFromModule,
    getConceptByComponent,
    getConceptsByLangLevel,
}
  -------------------------------------------------------------------------
  Concept doc shape:
    {
        langSlug, level, moduleSlug, componentSlug, summary, status,
        elements: [{
            elementSlug, defn, psuedocode,
            syntax: [{
                slug, caption, code, output, explain, tags, order
            }],
            pitfalls, notes, tags
        }],
        tags
    }
===========================================================================*/
//------------------------------------------------------------- IMPORTS
const Concept = require('../models/conceptModel');
//------------------------------------------------------------- HELPERS
const {
    normalizeString,
    toNumber,
    handleNotFound,
    handleSuccess,
    catchError,
} = require('../utils/controllerHelpers');
//------------------------------------------------------------------
//------------------------------------------------------------- CRUD CONTROLLERS
/*----------------------------------------------------------- 
    CREATE a new concept
    POST => '/api/concept/'
    Body: { langSlug, level, moduleSlug}
-----------------------------------------------------------*/
const createConcept = async (req, res) => {P
    const conceptData = req.body || {};

    try {
        // normalize key fields
        const concept = {
            langSlug: normalizeString(conceptData.langSlug),
            level: normalizeString(conceptData.level, 'n/a'),
            moduleSlug: normalizeString(conceptData.moduleSlug),
            componentSlug: normalizeString(conceptData.componentSlug),
            summary: conceptData.summary || "",
            status: conceptData.status || "draft",
            elements: Array.isArray(conceptData.elements) 
                ? conceptData.elements.map((e) => ({
                    elementSlug: normalizeString(e.elementSlug),
                    defn: e.defn || "",
                    pseudocode: e.pseudocode || "",
                    ptifalls: e.pitfalls || "",
                    notes: e.notes || "",
                    tags: Array.isArray(e.tags) ? e.tags : [],
                    syntax: Array.isArray(e.syntax)
                        ? e.syntax.map((syn) => ({
                            slug: normalizeString(syn.slug),
                            caption: syn.caption || "",
                            code: syn.code || "",
                            output: syn.output || "",
                            explain: syn.explain || "",
                            tags: Array.isArray(syn.tags) ? syn.tags : [],
                            order: toNumber(syn.order, 0)
                        }))
                    : [],
                }))
            : [],
        };

        // create and save new concept document
        const newConcept = await Concept.create(concept);
        // success response      
        return handleSuccess(
            res,
            201,
            `Concept '${newConcept.componentSlug}' created successfully (:`,
            newConcept
        );
    } 
    catch (err) {
        console.log("Error in 'createConcept()':", err);
        return catchError(
            err, 
            res, 
            "Failed to create concept ):"
        );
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
            res,
            200,
            "All concepts retrieved successfully (:",
            concepts
        );
    } 
    catch (err) {
        console.log("Error in 'getAllConcepts()':", err);
        return catchError(
            err,
            res,
            "Failed to fetch all concepts ):"
        );
    }
};
/*----------------------------------------------------------- 
    GET ONE concept by slugs (keys)
    GET => '/api/concept/:langSlug/:level/:moduleSlug/:componentSlug'
-----------------------------------------------------------*/
const getConcept = async (req, res) => {
    try {
        // Normalize params
        const langSlug = normalizeString(req.params.langSlug);
        const level = normalizeString(req.params.level, 'n/a');
        const moduleSlug = normalizeString(req.params.moduleSlug);
        const componentSlug = normalizeString(req.params.componentSlug);

        // find concept document
        const concept = await Concept.findOne({
            langSlug,
            level,
            moduleSlug,
            componentSlug
        });
        // if not found:
        if (!concept) {
            return handleNotFound(
                res,
                `Concept '${langSlug}/${level}/${moduleSlug}/${componentSlug}' not found.`
            );
        }

        // success response
        return handleSuccess(
            res,
            200,
            `Concept '${componentSlug}' retrieved successfully (:`,
            concept
        );
    } 
    catch (err) {
        console.log("Error in 'getConcept()':", err);
        return catchError(
            err,
            res,
            "Failed to fetch concept ):"
        );
    }
};
/*----------------------------------------------------------- 
    UPDATE ONE concept by keys (slugs)
    PUT => '/api/concept/:langSlug/:level/:moduleSlug/:componentSlug'
-----------------------------------------------------------*/
const updateConcept = async (req, res) => {
    try {
        // Normalize params
        const langSlug = normalizeString(req.params.langSlug);
        const level = normalizeString(req.params.level, 'n/a');
        const moduleSlug = normalizeString(req.params.moduleSlug);
        const componentSlug = normalizeString(req.params.componentSlug);

        const updatedData = req.body || {};

        // normalize nested slugs if elements are being updated
        if (Array.isArray(updatedData.elements)) {
            updatedData.elements = updatedData.elements.map((e) => ({
                ...e,
                elementSlug: normalizeString(e.elementSlug),
                syntax: Array.isArray(e.syntax)
                    ? e.syntax.map((syn) => ({
                        ...syn,
                        slug: normalizeString(syn.slug),
                        order: toNumber(syn.order, 0)
                    }))
                : [],
            }));
        }

        // Normalize top-level key fields if being updated
        if (updatedData.langSlug) {
            updatedData.langSlug = normalizeString(updatedData.langSlug);
        }
        if (updatedData.level) {
            updatedData.level = normalizeString(updatedData.level, 'n/a');
        }
        if (updatedData.moduleSlug) {
            updatedData.moduleSlug = normalizeString(updatedData.moduleSlug);
        }
        if (updatedData.componentSlug) {
            updatedData.componentSlug = normalizeString(updatedData.componentSlug);
        }

        // find and update concept document
        const updatedConcept = await Concept.findOneAndUpdate(
            { langSlug, level, moduleSlug, componentSlug },
            { ...updatedData },
            { new: true, runValidators: true }
        );
        // if not found:
        if (!updatedConcept) {
            return handleNotFound(
                res,
                `Concept '${langSlug}/${level}/${moduleSlug}/${componentSlug}' not found.`,
            );
        }

        // success response
        return handleSuccess(
            res,
            200,
            `Concept '${componentSlug}' updated successfully (:`,
            updatedConcept
        );
    } 
    catch (err) {
        console.log("Error in 'updateConcept()':", err);
        return catchError(
            err,
            res,
            "Failed to update concept ):"
        );
    }
};
/*----------------------------------------------------------- 
    DELETE ONE concept by keys (slugs)
    DELETE => '/api/concept/:langSlug/:level/:moduleSlug/:componentSlug'
-----------------------------------------------------------*/
const deleteConcept = async (req, res) => {
    try {
        // normalize params
        const langSlug = normalizeString(req.params.langSlug);
        const level = normalizeString(req.params.level, 'n/a');
        const moduleSlug = normalizeString(req.params.moduleSlug);
        const componentSlug = normalizeString(req.params.componentSlug);

        // find and delete concept document
        const deletedConcept = await Concept.findOneAndDelete(
            { langSlug, level, moduleSlug, componentSlug }
        );
        // if not found:
        if (!deletedConcept) {
            return handleNotFound(
                res,
                `Concept '${langSlug}/${level}/${moduleSlug}/${componentSlug}' not found.`
            );
        }

        // success response
        return handleSuccess(
            res,
            200,
            `Concept '${componentSlug}' deleted successfully (:`,
            deletedConcept
        );
    } 
    catch (err) {
        console.log("Error in 'deleteConcept()':", err);
        return catchError(
            err,
            res,
            "Failed to delete concept ):"
        );
    }
};
//------------------------------------------------------------- NODE GETTERS
/*----------------------------------------------------------- 
    GET ALL concepts for a module (sidebar -> module page)
    GET => '/api/concept/:langSlug/:level/:moduleSlug/concept/list'
    Returns: [{ componentSlug, summary, status, tags, elementSlugs[]}]
-----------------------------------------------------------*/
const getConceptsFromModule = async (req, res) => {
    try {
        // normalize params
        const langSlug = normalizeString(req.params.langSlug);
        const level = normalizeString(req.params.level, 'n/a');
        const moduleSlug = normalizeString(req.params.moduleSlug);

        // find module
        const module = await Concept.find(
            { langSlug, level, moduleSlug },
            {
                _id: 0,
                langSlug: 1,
                level: 1,
                moduleSlug: 1,
                componentSlug: 1,
                summary: 1,
                status: 1,
                tags: 1,
                "elements.elementSlug": 1,
            }
        ).lean();


        // map module + get components
        const components = (module || []).map((c) => ({
            componentSlug: c.componentSlug,
            summary: c.summary,
            status: c.status,
            tags: c.tags,
            elementSlugs: (c.elements || []).map((ele) => ele.elementSlug),
        }));

        // success response
        return handleSuccess(
            res,
            200,
            `Concept summaries for module '${moduleSlug}' retrieved successfully (:`,
            result
        );
    } 
    catch (err) {
        console.log("Error in 'getConceptsFromModule()':", err);
        return catchError(
            err,
            res,
            "Failed to fetch concept summaries from module ):"
        );
    }
};
/*----------------------------------------------------------- 
    GET ONE concept by 'component'
    GET => '/api/concept/:langSlug/:level/:moduleSlug/component/:componentSlug'
-----------------------------------------------------------*/
const getConceptByComponent = async (req, res) => {
    try {
        // normalize params
        const langSlug = normalizeString(req.params.langSlug);
        const level = normalizeString(req.params.level, 'n/a');
        const moduleSlug = normalizeString(req.params.moduleSlug);
        const componentSlug = normalizeString(req.params.componentSlug);

        // find concept document
        const concept = await Concept.findOne(
            { langSlug, level, moduleSlug, componentSlug }
        );
        // if not found:
        if (!concept) {
            return handleNotFound(
                res,
                `Concept '${langSlug}/${level}/${moduleSlug}/${componentSlug}' not found.`,
            );
        }

        // success response
        return handleSuccess(
            res,
            200,
            `Concept '${componentSlug}' retrieved successfully (:`,
            concept
        );
    } 
    catch (err) {
        console.log("Error in 'getConceptByComponent()':", err);
        return catchError(
            err,
            res,
            "Failed to fetch concept by component ):"
        );
    }
};
/*----------------------------------------------------------- 
    GET ALL concepts for a language+level (quick ref feat)
    GET => '/api/concept/list/:langSlug/:level'
-----------------------------------------------------------*/
const getConceptsByLangLevel = async (req, res) => {
    try {
        // normalize params
        const langSlug = normalizeString(req.params.langSlug);
        const level = normalizeString(req.params.level, 'n/a');

        // fetch concepts
        const concepts = await Concept
                                    .find({ langSlug, level })
                                    .sort({ moduleSlug: 1, componentSlug: 1 });
        // success response
        return handleSuccess(
            res,
            200,
            `Concepts for '${langSlug}/${level}' retrieved successfully (:`,
            concepts
        );
    } 
    catch (err) {
        console.log("Error in 'getConceptsByLangLevel()':", err);
        return catchError(
            err,
            res,
            "Failed to fetch concepts by language and level ):"
        );
    }
};
//------------------------------------------------------------- EXPORT
module.exports = {
    createConcept,
    getAllConcepts,
    getConcept,
    updateConcept,
    deleteConcept,
    getConceptsFromModule,
    getConceptByComponent,
    getConceptsByLangLevel,
}
//===========================================================================

//-----------------------------
// 
// {/*  */}
/*  */
/* 
*/
/*----------------------------------------------------------- 
    
-----------------------------------------------------------*/