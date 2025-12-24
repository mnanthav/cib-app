/*===========================================================================
  File: ./server/seeds/cannonSlugMap.js
  ---------
  Created on: 2025-12-23
  -------------------------------------------------------------------------
  Desc: Standardizes language syntax for comparison across languages
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
const cannonSlugMap = {
    //========================= Types
    number: {
        cpp: ['int', 'float', 'double', 'long', 'short', 'unsigned'],
        js: ['number', 'bigint'],
        py: ['int', 'float', 'complex'],
        //java: ['byte', 'short', 'int', 'long', 'float', 'double'],
    },
    boolean: {
        cpp: ['bool'],
        js: ['boolean'],
        py: ['bool'],
    },
    string: {
        cpp: ['string', 'char'],
        js: ['string'],
        py: ['str', 'bytes'],
    },
    array: {
        cpp: ['array', 'vector', 'list', 'deque'],
        js: ['array'],
        py: ['list', 'tuple', 'set'],
    },
    //========================= VARIABLES/CONSTANTS
    variables: {
        cpp: ["declare-variable", "asssign-variable", "initialize-variable"],
        js: ["let", "var", "assign-variable"],
        py: ["assign-variable", "dynamic-typing"],
    },
    constants: {
        cpp: ["const", "constexpr-intro"],
        js: ["const", "mutability-note"],
        py: ["constant-convention"],
    },
    //========================= CONTROL FLOW
    if_else: {
        cpp: ["if-statement", "else-statement", "else-if-statement"],
        js: ["if-statement", "else-statement", "else-if-statement"],
        py: ["if-statement", "else-statement", "elif-statement"],
    },
    switch_match: {
        cpp: ["switch-statement"],
        js: ["switch-statement"],
        py: ["match-statement"],
    },
    loops: {
        cpp: ["for-loop", "while-loop", "do-while-loop"],
        js: ["for-loop", "while-loop", "do-while-loop", "for-of", "for-in"],
        py: ["for-loop", "while-loop"],
    },
    loop_control: {
        cpp: ["break", "continue"],
        js: ["break", "continue"],
        py: ["break", "continue"],
    },
    //========================= OPERATORS
    arithmetic_ops: {
        cpp: ["plus", "minus", "multiply", "divide", "modulus"],
        js: ["plus", "minus", "multiply", "divide", "modulus"],
        py: ["plus", "minus", "multiply", "divide", "floor-divide", "modulus", "power"],
    },
    comparison_ops: {
        cpp: ["equal", "not-equal", "greater-than", "less-than", "greater-equal", "less-equal"],
        js: ["equal", "not-equal", "strict-equal", "strict-not-equal", "greater-than", "less-than", "greater-equal", "less-equal"],
        py: ["equal", "not-equal", "greater-than", "less-than", "greater-equal", "less-equal"],
    },
    logical_ops: {
        cpp: ["and", "or", "not"],
        js: ["and", "or", "not"],
        py: ["and", "or", "not"],
    },
    //========================= FUNCTIONS
    function_basics: {
        cpp: ["function-definition", "parameters-arguments", "return-values", "scope-basics"],
        js: ["function-definition", "parameters-arguments", "return-values", "scope-basics", "arrow-functions"],
        py: ["function-definition", "parameters-arguments", "return-values", "scope-basics"],
    },
    //========================= I/O
    io_std: {
        cpp: ["console-input", "console-output"],
        js: ["console-input", "console-output"],
        py: ["console-input", "console-output"],
    }


}



//------------------------------------------------------------------
//------------------------------------------------------------ EXPORT

//===========================================================================

//-----------------------------
// 
// {/*  */}
/*  */
/* 
*/