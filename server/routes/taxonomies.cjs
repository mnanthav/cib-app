/*===========================================================================
  File: ./server/routes/taxonomyRoutes.cjs
  ---------
  Created on: 2025-12-25
  -------------------------------------------------------------------------
  Desc: Routes for taxonomy-related API endpoints
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------- IMPORTS
const express = require('express');
const {
    createTaxonomy,
    getAllTaxonomies,
    getTaxonomy,
    updateTaxonomy,
    deleteTaxonomy,
    getModules,
    getModuleData,
    getComponentsInModule,
    getComponentData
} = require('../controllers/taxonomyControllers'); // HTTP-CRUD handlers
const router = express.Router();
//------------------------------------------------------------- ROUTES: CRUD
/*----------------------------------------------------------- 
    @route      POST    /api/taxonomy/
    @desc       Create a new taxonomy
-----------------------------------------------------------*/
router.post('/', createTaxonomy);
/*----------------------------------------------------------- 
    @route      GET     /api/taxonomy/list
    @desc       Get all taxonomies
-----------------------------------------------------------*/
router.get('/list', getAllTaxonomies);
/*----------------------------------------------------------- 
    @route      GET    /api/taxonomy/:langSlug/:level
    @desc       Get taxonomy by language + level
-----------------------------------------------------------*/
router.get('/:langSlug/:level', getTaxonomy);
/*----------------------------------------------------------- 
    @route      PATCH    /api/taxonomy/:langSlug/:level
    @desc       Update taxonomy by language + level
-----------------------------------------------------------*/
router.patch('/:langSlug/:level', updateTaxonomy);
/*----------------------------------------------------------- 
    @route      DELETE    /api/taxonomy/:langSlug/:level
    @desc       Delete taxonomy by language + level
-----------------------------------------------------------*/
router.delete('/:langSlug/:level', deleteTaxonomy);
//------------------------------------------------------------- ROUTES: NODE GETTERS
/*----------------------------------------------------------- 
    @route      GET    /api/taxonomy/:langSlug/:level/module/list
    @desc       Get all modules from taxonomy by language + level
-----------------------------------------------------------*/
router.get('/:langSlug/:level/module/list', getModules);
/*----------------------------------------------------------- 
    @route      GET    /api/taxonomy/:langSlug/:level/module/:moduleSlug
    @desc       Get one module node with its components + elements
-----------------------------------------------------------*/
router.get('/:langSlug/:level/module/:moduleSlug', getModuleData);
/*----------------------------------------------------------- 
    @route      GET    /api/taxonomy/:langSlug/:level/module/:moduleSlug/component/list
    @desc       Get all components in a module
-----------------------------------------------------------*/
router.get('/:langSlug/:level/module/:moduleSlug/component/list', getComponentsInModule);
/*----------------------------------------------------------- 
    @route      GET    /api/taxonomy/:langSlug/:level/module/:moduleSlug/component/:componentSlug
    @desc       Get one component node with its elements
-----------------------------------------------------------*/
router.get('/:langSlug/:level/module/:moduleSlug/component/:componentSlug', getComponentData);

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