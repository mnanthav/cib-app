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
    createConcept,
    getAllConcepts,
    getConcept,
    updateConcept,
    deleteConcept,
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
    @route      GET   /api/concept/:langSlug/:level/:moduleSlug/:componentSlug
    @desc       Get one concept by keys (slugs)
-----------------------------------------------------------*/
router.get('/:langSlug/:level/:moduleSlug/:componentSlug', getConcept);
/*----------------------------------------------------------- 
    @route      PATCH    /api/concept/:langSlug/:level/:moduleSlug/:componentSlug
    @desc       Update one concept by keys (slugs)
-----------------------------------------------------------*/
router.patch('/:langSlug/:level/:moduleSlug/:componentSlug', updateConcept);
/*----------------------------------------------------------- 
    @route      DELETE    /api/concept/:langSlug/:level/:moduleSlug/:componentSlug
    @desc       Delete one concept by keys (slugs)
-----------------------------------------------------------*/
router.delete('/:langSlug/:level/:moduleSlug/:componentSlug', deleteConcept);
//------------------------------------------------------------- ROUTES: NODE GETTERS
/*----------------------------------------------------------- 
    @route      GET    /api/concept/:langSlug/:level/module/:moduleSlug
    @desc       Get all concept summaries for a module (sidebar -> module page)
-----------------------------------------------------------*/
router.get('/:langSlug/:level/module/:moduleSlug', getConceptsFromModule);
/*----------------------------------------------------------- 
    @route      GET   /api/concept/:langSlug/:level/module/:moduleSlug/component/:componentSlug
    @desc       Get one concept by component (for element page)
-----------------------------------------------------------*/
router.get('/:langSlug/:level/module/:moduleSlug/component/:componentSlug', getConceptByComponent);
/*----------------------------------------------------------- 
    @route      GET  /api/concept/:langSlug/:level
    @desc       Get all concepts for a language + level
-----------------------------------------------------------*/
router.get('/:langSlug/:level', getConceptsByLangLevel);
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