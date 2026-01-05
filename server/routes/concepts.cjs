/*===========================================================================
  File: ./server/routes/concepts.cjs
  ---------
  Created on: 2025-12-26
  -------------------------------------------------------------------------
  Desc: Routes for concept-related API endpoints
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------- IMPORTS
const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/conceptControllers');
//------------------------------------------------------------- ROUTES: CRUD
/*----------------------------------------------------------- 
    @route      POST    /api/concept/
    @desc       Create a new concept
-----------------------------------------------------------*/
router.post('/', createConcept);
/*----------------------------------------------------------- 
    @route      GET     /api/concept/list
    @desc       Get all concepts
-----------------------------------------------------------*/
router.get('/list', getAllConcepts);
/*----------------------------------------------------------- 
    @route      GET   /api/concept/:langSlug/:level/:mSlug/:cSlug
    @desc       Get one concept by keys (slugs)
-----------------------------------------------------------*/
router.get('/:langSlug/:level/:mSlug/:cSlug', getConcept);
/*----------------------------------------------------------- 
    @route      PATCH    /api/concept/:langSlug/:level/:mSlug/:cSlug
    @desc       Update one concept by keys (slugs)
-----------------------------------------------------------*/
router.patch('/:langSlug/:level/:mSlug/:cSlug', updateConcept);
/*----------------------------------------------------------- 
    @route      DELETE    /api/concept/:langSlug/:level/:mSlug/:cSlug
    @desc       Delete one concept by keys (slugs)
-----------------------------------------------------------*/
router.delete('/:langSlug/:level/:mSlug/:cSlug', deleteConcept);

//------------------------------------------------------------- ROUTES: NODE GETTERS
/*----------------------------------------------------------- 
    @route      GET    /api/concept/:langSlug/:level/module/list
    @desc       Get all modules for a language + level (sidebar)
-----------------------------------------------------------*/
router.get('/:langSlug/:level/module/list', getModulesByLangLevel);
/*----------------------------------------------------------- 
    @route      GET    /api/concept/:langSlug/:level/module/:mSlug/component/list
    @desc       Get all concept summaries for a module (sidebar -> module page)
-----------------------------------------------------------*/
router.get('/:langSlug/:level/module/:mSlug/component/list', getConceptsFromModule);
/*----------------------------------------------------------- 
    @route      GET   /api/concept/:langSlug/:level/module/:mSlug/component/:cSlug
    @desc       Get one concept by component (for element page)
-----------------------------------------------------------*/
router.get('/:langSlug/:level/module/:mSlug/component/:cSlug', getConceptByComponent);
/*----------------------------------------------------------- 
    @route      GET  /api/concept/list/:langSlug/:level
    @desc       Get all concepts for a language + level
-----------------------------------------------------------*/
router.get('/list/:langSlug/:level', getConceptsByLangLevel);

//------------------------------------------------------------- EXPORT
module.exports = router;
//===========================================================================

//-----------------------------
// 
// {/*  */}
/*  */
/* 
*/
/*----------------------------------------------------------- 
    @route      
    @desc       
-----------------------------------------------------------*/