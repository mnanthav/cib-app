/*===========================================================================
  File: ./server/constants/enums.js
  -------------------------------------------------------------------------
  ENUMS: Used across schemas for validation consistency
  {
    LANG_ENUM,
    LEVEL_ENUM,
    STATUS_ENUM,
  }
===========================================================================*/
//------------------------------------------------------------------ LANG_ENUM
// supported programming languages: 
// cpp: C++, js: JavaScript, py: Python, 0: general/unspecified
const LANG_ENUM = Object.freeze([
  "cpp", "js", "py",
  "0",
]);
//------------------------------------------------------------------ LEVEL_ENUM
// 1: beginner, 2: intermediate, 3: advanced, 0: general
const LEVEL_ENUM = Object.freeze([
  "1", "2", "3", 
  "0",
]);
//------------------------------------------------------------------ STATUS_ENUM
const STATUS_ENUM = Object.freeze([
  "draft", "wip", "ready", "archive",
  "0",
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
//------------------------------------------------------------------ EXPORT ENUMS
module.exports = {
    LANG_ENUM,
    LEVEL_ENUM,
    STATUS_ENUM
};
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/