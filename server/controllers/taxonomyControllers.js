/*===========================================================================
  File: ./server/controllers/taxonomyController.js
  ---------
  Created on: 2025-12-25
  -------------------------------------------------------------------------
  Desc: Handler functions for taxonomy routes (CRUD + node getters)
  -------------------------------------------------------------------------
  Controllers: {
    // CRUD
    createTaxonomy,
    getAllTaxonomies,
    getTaxonomy,
    updateTaxonomy,
    deleteTaxonomy,
    // Node getters
    getModules,
    getModuleData,
    getComponentsInModule,
    getComponentData,
  };
  -------------------------------------------------------------------------
  Taxomomy doc shape:
    {
        langSlug, level,
        modules: [
        {
            slug, title, order,
            compoents: [
                {
                    slug, title, order, 
                    elements: [{ slug, title, order}]
            }]
        }]
    }
===========================================================================*/
//------------------------------------------------------------- IMPORTS
const Taxonomy = require("../models/taxonomyModel");
//------------------------------------------------------------- HELPERS
const {
    normalizeString,
    handleSuccess,
    handleNotFound,
    catchError,
} = require('../utils/controllerHelpers');

// consistent response helpers
const ok = (res, data, message) => {
    res.status(200).json({ success: true, message, data });
};
const bad = (res, status, message) => {
    res.status(status).json({ sucess: false, message });
};
//------------------------------------------------------------- CRUD OPERATIONS
/*----------------------------------------------------------- 
    CREATE a new taxonomy
    POST => '/api/taxonomy/'
-----------------------------------------------------------*/
const createTaxonomy = async (req, res) => {
    const taxonomyData = req.body;

    try {
        // normalize key fields if present:
        if (taxonomyData.langSlug) {
            taxonomyData.langSlug = normalizeString(taxonomyData.langSlug);
        }
        if (taxonomyData.level) {
            taxonomyData.level = normalizeString(taxonomyData.level);
        }
        const taxonomy = new Taxonomy(taxonomyData);
        // save to DB
        const savedTaxonomy = await taxonomy.save();

        // success response
        return handleSuccess(
            res,
            201,
            `Taxonomy for language '${savedTaxonomy.langSlug}'/'${savedTaxonomy.level}' created successfully (:`,
            savedTaxonomy
        );
    } 
    catch (err) {
        console.error("Error in 'createTaxonomy()':", err);
        return catchError(
            err,
            res,
            "Failed to create taxonomy ):"
        );
    }
};
/*-----------------------------------------------------------
    GET ALL taxonomies or by language + level
    GET => '/api/taxonomy/list' 
-----------------------------------------------------------*/
const getAllTaxonomies = async (req, res) => {
    try {
        // no filters; sorted by returning last created first
        const taxonomies = await Taxonomy.find({}).sort({ createdAt: -1 });

        // success response
        return handleSuccess(
            res,
            200,
            "All taxonomies retrieved successfully (:",
            taxonomies
        );
    } 
    catch (err) {
        console.error("Error in 'getAllTaxonomies()':", err);
        return catchError(
            err,
            res,
            "Failed to fetch taxonomies ):"
        );
    }
};
/*----------------------------------------------------------- 
    Get a taxonomy by language + level
    GET => '/api/taxonomy/:langSlug/:level'
-----------------------------------------------------------*/
const getTaxonomy = async (req, res) => {
    // normalize params
    const langSlug = normalizeString(req.params.langSlug);
    const level = normalizeString(req.params.level);

    try {
        // fetch taxonomy by langSlug + level
        const isTaxonomy = await Taxonomy.findOne({ langSlug, level });

        // if not found:
        if (!isTaxonomy) {
            return handleNotFound(
                res,
                `Taxonomy for language '${langSlug}'/'${level}' not found.`
            );
        }

        // success response
        return handleSuccess(
            res,
            200,
            `Taxonomy for language '${langSlug}'/'${level}' retrieved successfully (:`,
            isTaxonomy
        );
    } 
    catch (err) {
        console.error("Error in 'getTaxonomy()':", err);
        return catchError(
            err,
            res,
            "Failed to fetch taxonomy ):"
        );
    }
};
/*----------------------------------------------------------- 
    UPDATE a taxonomy by langSlug + level
    PATCH => '/api/taxonomy/:langSlug/:level'
-----------------------------------------------------------*/
const updateTaxonomy = async (req, res) => {
    // normalize params
    const langSlug = normalizeString(req.params.langSlug);
    const level = normalizeString(req.params.level);
    // temp store updated data from body
    const updatedData = req.body;

    try {
        // dont allow changing identity in an update (keep it clean)
        delete updatedData.langSlug;
        delete updatedData.level;

        // find and update taxonomy
        const updatedTaxonomy = await Taxonomy.findOneAndUpdate(
            { langSlug, level }, // filter
            { ...updatedData }, // update data
            { new: true, runValidators: true } // options             
        );
        // if not found:
        if (!updatedTaxonomy) {
            return handleNotFound(
                res,
                `Taxonomy for language '${langSlug}'/'${level}' not found.`
            );
        }

        // success response
        return handleSuccess(
            res,
            200,
            `Taxonomy for language '${langSlug}'/'${level}' updated successfully (:`,
            updatedTaxonomy
        );
    } 
    catch (err) {
        console.error("Error in 'updateTaxonomy()':", err);
        return catchError(
            err,
            res,
            "Failed to update taxonomy ):"
        );
    }
};
/*----------------------------------------------------------- 
    DELETE a taxonomy by language + level
    DELETE => '/api/taxonomy/:langSlug/:level'
-----------------------------------------------------------*/
const deleteTaxonomy = async (req, res) => {
    // normalize params
    const langSlug = normalizeString(req.params.langSlug);
    const level = normalizeString(req.params.level);

    try {
        // find and delete taxonomy
        const deletedTaxonomy = await Taxonomy.findOneAndDelete({ langSlug, level });
        // if not found:
        if (!deletedTaxonomy) {
            return handleNotFound(
                res,
                `Taxonomy for language '${langSlug}'/'${level}' not found.`
            );
        }

        // success response
        return handleSuccess(
            res,
            200,
            `Taxonomy for language '${langSlug}'/'${level}' deleted successfully (:`,
            deletedTaxonomy
        );
    } 
    catch (err) {
        console.error("Error in 'deleteTaxonomy()':", err);
        return catchError(
            err,
            res,
            "Failed to delete taxonomy ):"
        );
    }
};
//-------------------------------------------------------------  NODE GETTERS (for nav/subnav)
/*-----------------------------------------------------------
    GET ALL modules from taxonomy by language + level
    GET => '/api/taxonomy/:langSlug/:level/module/list'
-----------------------------------------------------------*/
const getModules = async (req, res) => {
    try {
        // normalize params
        const langSlug = normalizeString(req.params.langSlug);
        const level = normalizeString(req.params.level);

        // fetch taxonomy by langSlug + level
        const isTaxonomy = await Taxonomy.findOne(
            { langSlug, level },
            { modules: 1, _id: 0 }
        ).lean();
        // if not found:
        if (!isTaxonomy) {
            return handleNotFound(
                res,
                `Taxonomy for language '${langSlug}'/'${level}' not found.`
            );
        }

        // return module data only
        const modules = (isTaxonomy.modules || [])
            .map((mod) => ({
                slug: mod.slug,
                title: mod.title,
                order: mod.order
            }))
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        
        // success response
        return handleSuccess(
            res,
            200,
            `Modules for language '${langSlug}'/'${level}' retrieved successfully (:`,
            modules
        );
    } 
    catch (err) {
        console.error("Error in 'getModules()':", err);
        return catchError(
            err,
            res,
            "Failed to fetch modules ):"
        );
    }
};
/*-----------------------------------------------------------
    GET ONE module node with its components + elements
    GET => '/api/taxonomy/:langSlug/:level/module/:moduleSlug'
-----------------------------------------------------------*/
const getModuleData = async (req, res) => {
    try {
        // normalize params
        const langSlug = normalizeString(req.params.langSlug);
        const level = normalizeString(req.params.level);
        const moduleSlug = normalizeString(req.params.moduleSlug);

        // fetch taxonomy by langSlug + level
        const isTaxonomy = await Taxonomy.findOne({ langSlug, level }).lean();
        // if not found:
        if (!isTaxonomy) {
            return handleNotFound(
                res,
                `Taxonomy for language '${langSlug}'/'${level}' not found.`
            );
        }

        // find module data
        const moduleData = (isTaxonomy.modules || []).find((mod) => normalizeString(mod.slug) === moduleSlug);
        // if module not found:
        if (!moduleData) {
            return handleNotFound(
                res,
                `Module with slug '${moduleSlug}' not found in taxonomy for language '${langSlug}'/'${level}'.`
            );
        }
        // success respons
        return handleSuccess(
            res,
            200,
            `Module '${moduleSlug}' for language '${langSlug}' at level '${level}' retrieved successfully (:`,
            moduleData
        );
    } catch (err) {
        console.error("Error in 'getModuleData()':", err);
        return catchError(
            err,
            res,
            "Failed to fetch module data."
        );
    }
};
/*----------------------------------------------------------- 
    GET ALL components inside a modules (subnav items)
    GET => '/api/taxonomy/:langSlug/:level/module/:moduleSlug/component/list'
-----------------------------------------------------------*/
const getComponentsInModule = async (req, res) => {
    try {
        // normalize params
        const langSlug = normalizeString(req.params.langSlug);
        const level = normalizeString(req.params.level);
        const moduleSlug = normalizeString(req.params.moduleSlug);

        // fetch taxonomy by langSlug + level
        const isTaxonomy = await Taxonomy.findOne({ langSlug, level }).lean();
        // if not found:
        if (!isTaxonomy) {
            return handleNotFound(
                res,
                `Taxonomy for language '${langSlug}' at level '${level}' not found.`
            );
        }

        // find module data
        const moduleData = (isTaxonomy.modules || []).find((mod) => normalizeString(mod.slug) === moduleSlug);
        // if module not found:
        if (!moduleData) {
            return handleNotFound(
                res,
                `Module with slug '${moduleSlug}' not found in taxonomy for language '${langSlug}' at level '${level}'.`
            );
        }

        // map through module to get all components
        const components = (moduleData.components || [])
            .map((c) => ({
                slug: c.slug,
                title: c.title,
                order: c.order
            }))
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

        // success response
        return handleSuccess(
            res,
            200,
            `Components in module '${moduleSlug}' for language '${langSlug}' at level '${level}' retrieved successfully (:`,
            components
        );
    } 
    catch (err) {
        console.error("Error in 'getComponentsInModule()':", err);
        return catchError(
            err,
            res,
            "Failed to fetch components list ):"
        );
    }
};
/*----------------------------------------------------------- 
    GET ONE component node with its elements
    GET => '/api/taxonomy/:langSlug/:level/module/:moduleSlug/component/:componentSlug'
-----------------------------------------------------------*/
const getComponentData = async (req, res) => {
    try {
        // normalize params
        const langSlug = normalizeString(req.params.langSlug);
        const level = normalizeString(req.params.level);
        const moduleSlug = normalizeString(req.params.moduleSlug);
        const componentSlug = normalizeString(req.params.componentSlug);

        // fetch taxonomy by langSlug + level
        const isTaxonomy = await Taxonomy.findOne({ langSlug, level }).lean();
        // if not found:
        if (!isTaxonomy) {
            return handleNotFound(
                res,
                `Taxonomy for language '${langSlug}' at level '${level}' not found.`
            );
        }

        // find module data
        const moduleData = (isTaxonomy.modules || []).find((mod) => normalizeString(mod.slug) === moduleSlug);
        // if module not found:
        if (!moduleData) {
            return handleNotFound(
                res,
                `Module with slug '${moduleSlug}' not found in taxonomy for language '${langSlug}' at level '${level}'.`
            );
        }
        // find component data
        const componentData = (moduleData.components || []).find((comp) => normalizeString(comp.slug) === componentSlug);
        // if component not found:
        if (!componentData) {
            return handleNotFound(
                res,
                `Component with slug '${componentSlug}' not found in module '${moduleSlug}' for language '${langSlug}' at level '${level}'.`
            );
        }

        // success response
        return handleSuccess(
            res,
            200,
            `Component '${componentSlug}' in module '${moduleSlug}' for language '${langSlug}' at level '${level}' retrieved successfully (:`,
            componentData
        );
    } catch (err) {
        console.error("Error in 'getComponentData()':", err);
        return catchError(
            err,
            res,
            "Failed to fetch component data."
        );
    }
};
//------------------------------------------------------------- EXPORT
module.exports = {
    // CRUD
    createTaxonomy,
    getAllTaxonomies,
    getTaxonomy,
    updateTaxonomy,
    deleteTaxonomy,
    // Node getters
    getModules,
    getModuleData,
    getComponentsInModule,
    getComponentData,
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