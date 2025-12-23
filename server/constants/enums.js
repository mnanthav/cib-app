/*===========================================================================
  File: ./server/constants/enums.js
  -------------------------------------------------------------------------
  ENUMS: used across schemas for validation consistency
===========================================================================*/
// supported programming languages: C++, Java, JavaScript, Python
const LANG_ENUM = Object.freeze([
  'cpp','java','js','py'
]);
//------------------------------------------------------------------
// major conceptual modules (top-level categories)
const MODULE_ENUM = Object.freeze([
  'general',
  'syntax',
  'data-types',
  'control-flow',
  'functions',
  'oop',
  'error-handling',
  'modules-packages',
  'io',
  'standard-library',  
]);
//------------------------------------------------------------------
// submodules - components within a module (ex: 'primitives' inside 'data-types')
const COMPONENT_ENUM = Object.freeze([

]);
//------------------------------------------------------------------
// specific elements within a component (ex: 'integers' inside 'primitives')
const ELEMENT_ENUM = Object.freeze([

]);
//------------------------------------------------------------------
const LEVEL_ENUM = ['Beginner', '0', 'Intermediate', '1', 'Advanced', '2', 'N/A'];

//------------------------------------------------------------------
// EXPORTS
//----------------
module.exports = {
    LANG_ENUM,
    MODULE_ENUM,
    COMPONENT_ENUM,
    ELEMENT_ENUM,
    LEVEL_ENUM
};
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/