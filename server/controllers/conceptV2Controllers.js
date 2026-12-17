/*======================================================================================
  PATH: ./server/controllers/
  -> FILE: conceptV2Controllers.js
  -------------------------------------------------
  DESCRIPTION: Handles requests for programming concepts and modules.
======================================================================================*/

//======================================================================================
//---------------------------------------------------------------------------- [IMPORTS]

const ConceptV2 = require('../models/conceptV2Model');

const {
    MODULES,
    MODULE_SLUGS
} = require('../constants/modules');

const {
    LEVEL_ENUM
} = require('../constants/enums');

const {
    formatString,
    handleNotFound,
    handleSuccess,
    catchError
} = require('../utils/controllerHelpers');

//======================================================================================
//------------------------------------------------------------------------ [CONTROLLERS]

/**---------------------------------------------------- getModules():
 *  Fetch configured programming concept modules.
 *
 *  GET /api/concepts/modules
----------------------------------------------------**/

const getModules = (req, res) => {

    return handleSuccess(
        res,
        200,
        "Modules retrieved successfully (:",
        MODULES
    );

};
//----------------------------------- getModules() -> END

/**---------------------------------------------------- getAllConcepts():
 *  GET ALL programming concepts.
 *  - Optional parameters: moduleSlug, level
 *
 *  GET /api/concepts/list
 *      - ./moduleSlug/:moduleSlug
 *      - ./level/:level
----------------------------------------------------**/

const getAllConcepts = async (req, res) => {

    try {

        // If provided, normalize params for filter
        const moduleSlug = formatString(req.query.moduleSlug);
        const level = formatString(req.query.level);

        // Initialize MongoDB filter query
        const filter = {};

        //------------------------------------------- Validate module slug
        // If module slug was provided, verify -> add to filter

        if (moduleSlug) {

            if (!MODULE_SLUGS.includes(moduleSlug)) {
                return res.status(400).json({
                    message: `Invalid module: '${moduleSlug}'`
                });
            }

            filter.moduleSlug = moduleSlug;
        }

        //------------------------------------------- Validate difficulty level
        // If level is valid -> add to filter

        if (level) {

            if (!LEVEL_ENUM.includes(level)) {
                return res.status(400).json({
                    message: `Invalid difficulty level: '${level}'`
                });
            }

            filter.level = level;
        }

        //------------------------------------------- Find concepts
        const concepts = await ConceptV2
            .find(filter)
            .sort({
                moduleSlug: 1,
                order: 1
            })
            .lean(); // Return as JS object

        // Success response + return data
        return handleSuccess(
            res,
            200,
            "Concepts retrieved successfully (:",
            concepts
        );

    } catch (err) {

        return catchError(
            err,
            res,
            "Failed to retrieve concepts ):"
        );
    }

};
//----------------------------------- getAllConcepts() -> END

/**---------------------------------------------------- getConcept():
 *  GET ONE programming concept by it's slug.
 *
 *  GET /api/concepts/slug/:slug
----------------------------------------------------**/

const getConcept = async (req, res) => {

    try {

        // Noralize slug param
        const slug = formatString(req.params.slug);

        // Based on slug, fetch associated cooncept
        const concept = await ConceptV2.findOne({
            slug
        }).lean(); // Return as JS object

        // Error if no concept is found
        if (!concept) {

            return handleNotFound(
                res,
                `Concept '${slug}' not found ):`
            );
        }

        // Success message + return data found
        return handleSuccess(
            res,
            200,
            "Concept retrieved successfully (:",
            concept
        );

    } catch (err) {

        return catchError(
            err,
            res,
            "Failed to retrieve concept ):"
        );
    }

};
//----------------------------------- getConcept() -> END

//======================================================================================
//---------------------------------------------------------------------- [EXPORT MODULE]

module.exports = {
    getModules,
    getAllConcepts,
    getConcept
};