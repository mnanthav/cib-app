/*======================================================================================
  PATH: ./server/routes/
  -> FILE: conceptsV2.cjs
  -------------------------------------------------
  DESCRIPTION: API routes for programming concepts.
======================================================================================*/

//======================================================================================
//---------------------------------------------------------------------------- [IMPORTS]

const express = require('express');
const router = express.Router();

const {
    getModules,
    getAllConcepts,
    getConcept
} = require('../controllers/conceptV2Controllers');

//======================================================================================
//------------------------------------------------------------------------------- [ROUTES]

/*----------------------------------------------------------- Get all modules:
    @route      GET /api/concepts/modules
    @desc       Fetch configured modules from constant.
-----------------------------------------------------------*/
router.get('/modules', getModules);

/*----------------------------------------------------------- Get all concepts: 
    @route      GET /api/concepts/list
                - ?moduleSlug=name
                - ?level=name
                - ?moduleSlug=name&level=name
    @desc       Fetch all concepts. 
                Additional parameters for moduleSlug and level are supported.
-----------------------------------------------------------*/
router.get('/list', getAllConcepts);

/*----------------------------------------------------------- Get one concept:
    @route      GET /api/concepts/slug/:slug
    @desc       Fetch one concept by slug.
-----------------------------------------------------------*/
router.get('/slug/:slug', getConcept);

//======================================================================================
//---------------------------------------------------------------------- [EXPORT MODULE]
module.exports = router;