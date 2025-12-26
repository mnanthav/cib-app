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
const normalizeString = (dataString) => {
    return String(dataString || "").trim().toLowerCase();
};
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
        return ok(res, savedTaxonomy, `Taxonomy for language '${savedTaxonomy.langSlug}'/'${savedTaxonomy.level}' created successfully (:`);
    } catch (err) {
        console.error("Error in createTaxonomy:", err);
        return bad(res, 400, "Failed to create taxonomy.");
    }
};
/*-----------------------------------------------------------
    GET ALL taxonomies or by language + level
    GET => '/api/taxonomy/list' 
-----------------------------------------------------------*/
const getAllTaxonomies = async (req, res) => {
    try {
        const taxonomies = await Taxonomy.find({}).sort({ createdAt: -1 });

        // success response
        return ok(res, taxonomies, "Taxonomies retrieved successfully (:");

    } catch (err) {
        console.error("Error in getAllTaxonomies:", err);
        return bad(res, 500, "Failed to fetch taxonomies.");
    }
};
/*----------------------------------------------------------- 
    Get a taxonomy by language + level
    GET => '/api/taxonomy/:langSlug/:level'
-----------------------------------------------------------*/
const getTaxonomy = async (req, res) => {
    const langSlug = normalizeString(req.params.langSlug);
    const level = normalizeString(req.params.level);

    try {

        const isTaxonomy = await Taxonomy.findOne({ langSlug, level });

        // if not found:
        if (!isTaxonomy) {
            return bad(res, 404, `Taxonomy for language '${langSlug}'/'${level}' not found.`);
        }

        // success response
        return ok(res, isTaxonomy, `Taxonomy for language '${langSlug}'/'${level}' retrieved successfully (:`);
    } catch (err) {
        console.error("Error in getTaxonomyByLangLevel:", err);
        return bad(res, 500, "Failed to fetch taxonomy.");
    }
};
/*----------------------------------------------------------- 
    UPDATE a taxonomy by langSlug + level
    PATCH => '/api/taxonomy/:langSlug/:level'
-----------------------------------------------------------*/
const updateTaxonomy = async (req, res) => {
    const langSlug = normalizeString(req.params.langSlug);
    const level = normalizeString(req.params.level);
    const updatedData = req.body;

    try {
        // dont allow changing identity in an update (keep it clean)
        delete updatedData.langSlug;
        delete updatedData.level;

        const updatedTaxonomy = await Taxonomy.findOneAndUpdate(
            { langSlug, level }, // filter
            { ...updatedData }, // update data
            { new: true, runValidators: true } // options             
        );
        // if not found:
        if (!updatedTaxonomy) {
            return bad(res, 404, `Taxonomy for language '${langSlug}'/'${level}' not found.`);
        }

        // success response
        return ok(res, updatedTaxonomy, `Taxonomy for language '${langSlug}'/'${level}' updated successfully (:`);
    } catch (err) {
        console.error("Error in updateTaxonomy:", err);
        return bad(res, 400, "Failed to update taxonomy.");
    }
};
/*----------------------------------------------------------- 
    DELETE a taxonomy by language + level
    DELETE => '/api/taxonomy/:langSlug/:level'
-----------------------------------------------------------*/
const deleteTaxonomy = async (req, res) => {
    const langSlug = normalizeString(req.params.langSlug);
    const level = normalizeString(req.params.level);

    try {
        const deletedTaxonomy = await Taxonomy.findOneAndDelete({ langSlug, level });
        // if not found:
        if (!deletedTaxonomy) {
            return bad(res, 404, `Taxonomy for language '${langSlug}'/'${level}' not found.`);
        }

        // success response
        return ok(res, deletedTaxonomy, `Taxonomy for language '${langSlug}'/'${level}' deleted successfully (:`);
    } catch (err) {
        console.error("Error in deleteTaxonomy:", err);
        return bad(res, 500, "Failed to delete taxonomy.");
    }
};
//-------------------------------------------------------------  NODE GETTERS (for nav/subnav)
/*-----------------------------------------------------------
    GET ALL modules from taxonomy by language + level
    GET => '/api/taxonomy/:langSlug/:level/module/list'
-----------------------------------------------------------*/
const getModules = async (req, res) => {
    try {
        const langSlug = normalizeString(req.params.langSlug);
        const level = normalizeString(req.params.level);

        const isTaxonomy = await Taxonomy.findOne(
            { langSlug, level },
            { modules: 1, _id: 0 }
        ).lean();
        // if not found:
        if (!isTaxonomy) {
            return bad(res, 404, `Taxonomy for language '${langSlug}' at level '${level}' not found.`);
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
        return ok(res, modules, `Modules for language '${langSlug}' at level '${level}' retrieved successfully (:`);
    } catch (err) {
        console.error("Error in getModulesByLangLevel:", err);
        return bad(res, 500, "Failed to fetch modules.");
    }
};
/*-----------------------------------------------------------
    GET ONE module node with its components + elements
    GET => '/api/taxonomy/:langSlug/:level/module/:moduleSlug'
-----------------------------------------------------------*/
const getModuleData = async (req, res) => {
    try {
        const langSlug = normalizeString(req.params.langSlug);
        const level = normalizeString(req.params.level);
        const moduleSlug = normalizeString(req.params.moduleSlug);

        const isTaxonomy = await Taxonomy.findOne({ langSlug, level }).lean();
        // if not found:
        if (!isTaxonomy) {
            return bad(res, 404, `Taxonomy for language '${langSlug}' at level '${level}' not found.`);
        }

        const moduleData = (isTaxonomy.modules || []).find((mod) => normalizeString(mod.slug) === moduleSlug);
        // if module not found:
        if (!moduleData) {
            return bad(res, 404, `Module with slug '${moduleSlug}' not found in taxonomy for language '${langSlug}' at level '${level}'.`);
        }
        // success response
        return ok(res, moduleData, `Module '${moduleSlug}' for language '${langSlug}' at level '${level}' retrieved successfully (:`);
    } catch (err) {
        console.error("Error in getModuleData:", err);
        return bad(res, 500, "Failed to fetch module data.");
    }
};
/*----------------------------------------------------------- 
    GET ALL components inside a modules (subnav items)
    GET => '/api/taxonomy/:langSlug/:level/module/:moduleSlug/component/list'
-----------------------------------------------------------*/
const getComponentsInModule = async (req, res) => {
    try {
        const langSlug = normalizeString(req.params.langSlug);
        const level = normalizeString(req.params.level);
        const moduleSlug = normalizeString(req.params.moduleSlug);

        const isTaxonomy = await Taxonomy.findOne({ langSlug, level }).lean();
        // if not found:
        if (!isTaxonomy) {
            return bad(res, 404, `Taxonomy for language '${langSlug}' at level '${level}' not found.`);
        }
        const moduleData = (isTaxonomy.modules || []).find((mod) => normalizeString(mod.slug) === moduleSlug);
        // if module not found:
        if (!moduleData) {
            return bad(res, 404, `Module with slug '${moduleSlug}' not found in taxonomy for language '${langSlug}' at level '${level}'.`);
        }

        const components = (moduleData.components || [])
            .map((c) => ({
                slug: c.slug,
                title: c.title,
                order: c.order
            }))
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

        // success response
        return ok(res, components, `Components in module '${moduleSlug}' for language '${langSlug}' at level '${level}' retrieved successfully (:`);
    } catch (err) {
        console.error("Error in getComponentsInModule:", err);
        return bad(res, 500, "Failed to fetch components.");
    }
};
/*----------------------------------------------------------- 
    GET ONE component node with its elements
    GET => '/api/taxonomy/:langSlug/:level/module/:moduleSlug/component/:componentSlug'
-----------------------------------------------------------*/
const getComponentData = async (req, res) => {
    try {
        const langSlug = normalizeString(req.params.langSlug);
        const level = normalizeString(req.params.level);
        const moduleSlug = normalizeString(req.params.moduleSlug);
        const componentSlug = normalizeString(req.params.componentSlug);

        const isTaxonomy = await Taxonomy.findOne({ langSlug, level }).lean();
        // if not found:
        if (!isTaxonomy) {
            return bad(res, 404, `Taxonomy for language '${langSlug}' at level '${level}' not found.`);
        }
        const moduleData = (isTaxonomy.modules || []).find((mod) => normalizeString(mod.slug) === moduleSlug);
        // if module not found:
        if (!moduleData) {
            return bad(res, 404, `Module with slug '${moduleSlug}' not found in taxonomy for language '${langSlug}' at level '${level}'.`);
        }
        const componentData = (moduleData.components || []).find((comp) => normalizeString(comp.slug) === componentSlug);
        // if component not found:
        if (!componentData) {
            return bad(res, 404, `Component with slug '${componentSlug}' not found in module '${moduleSlug}' for language '${langSlug}' at level '${level}'.`);
        }

        // success response
        return ok(res, componentData, `Component '${componentSlug}' in module '${moduleSlug}' for language '${langSlug}' at level '${level}' retrieved successfully (:`);
    } catch (err) {
        console.error("Error in getComponentData:", err);
        return bad(res, 500, "Failed to fetch component data.");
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