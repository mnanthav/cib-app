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
// 0: general/unspecified

const LANG_ENUM = Object.freeze([
    "cpp", 
    "js", 
    "py",
    "java",
    "0"
]);
//------------------------------------------------------------------ LEVEL_ENUM
// Language learning difficulty and/or content levels:

const LEVEL_ENUM = Object.freeze([
    "beginner", 
    "intermediate", 
    "advanced", 
    "general"
]);

//------------------------------------------------------------------ STATUS_ENUM
const STATUS_ENUM = Object.freeze([
    "draft", 
    "wip", 
    "ready", 
    "archive",
    "0"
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