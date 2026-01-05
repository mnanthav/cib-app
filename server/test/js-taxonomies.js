/*===========================================================================
  File: ./server/test/js-taxonomies.js
  ---------
  Created on: 
  -------------------------------------------------------------------------
  Desc: 
  -------------------------------------------------------------------------
  Packages:
  -------------------------------------------------------------------------
  Beginner = 0 | Intermediate = 1 | Advanced = 2
  -------------------------------------------------------------------------
  [ Outlines ]
    Beginner = 0: 
        --------------------------------------------
===========================================================================*/
const jsTaxonomies = [
    //==================================================================================================
    //---------------------------------------------------------------------------- BEGINNER = 1
    //==================================================================================================
    { 
        langSlug: "js", level: "0", 
        modules: [
            //-------------------------------------------------------------------- 0) setup
            { slug: "setup", title: "Getting Started", order: 0, 
                components: [
                    { slug: "env", title: "Setting Up Your Workspace", order: 0, 
                        elements: [
                            { slug: "ide", title: "", order: 0 },
                            { slug: "extensions", title: "", order: 0 },
                            { slug: "nodeInstall", title: "", order: 0 },
                            { slug: "projectSetup", title: "", order: 0 },
                        ]
                    },
                    { slug: "programStructure", title: "", order: 0, 
                        elements: [
                            { slug: "helloWorld", title: "", order: 0 },
                            { slug: "comments", title: "", order: 0 },
                            { slug: "consoleLog", title: "", order: 0 },
                        ]
                    },
                    { slug: "runCode", title: "How to Run JavaScript", order: 0, 
                        elements: [
                            { slug: "runNode", title: "Run with Node.js", order: 0 },
                            { slug: "runBrowser", title: "Run in Browser", order: 0 },
                            { slug: "devTools", title: "Browser DevTools Console", order: 0 },
                        ]
                    },
                    { slug: "syntaxBasics", title: "JavaScript Syntax Basics", order: 0, 
                        elements: [
                            { slug: "statements", title: "", order: 0 },
                            { slug: "identifiers", title: "", order: 0 },
                            { slug: "whitespace", title: "", order: 0 },
                            { slug: "stringsQuotes", title: "", order: 0 },
                        ]
                    },
                    { slug: "punctuation", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 1) data-types
            { slug: "data-types", title: "Data Types", order: 0, 
                components: [
                    { slug: "primitive", title: "Primitive Types", order: 0, 
                        elements: [
                            { slug: "number", title: "number (integer + decimals)", order: 0 },
                            { slug: "string", title: "string (text)", order: 0 },
                            { slug: "boolean", title: "boolean (true/false)", order: 0 },
                            { slug: "null", title: "null (intentional empty)", order: 0 },
                            { slug: "undefined", title: "undefined (not assigned)", order: 0 },
                            { slug: "bigint", title: "bigint (very large integers)", order: 0 },
                            { slug: "symbol", title: "symbol (unique identifiers, intro)", order: 0 },
                        ]
                    },
                    { slug: "reference", title: "Reference Types", order: 0, 
                        elements: [
                            { slug: "object", title: "object (key-value pairs)", order: 0 },
                            { slug: "array", title: "array (ordered list)", order: 0 },
                            { slug: "functionTypes", title: "functions are values (executable code)", order: 0 },
                        ]
                    },
                    { slug: "typeChecking", title: "Type Checking and Con", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                ]
            },
        ]
    },
    //==================================================================================================
    //---------------------------------------------------------------------------- INTERMEDIATE = 2
    //==================================================================================================
    { 
        langSlug: "", level: "0", 
        modules: [
            { slug: "", title: "", order: 0, 
                components: [
                    { slug: "", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                ]
            },
        ]
    },
    //==================================================================================================
    //---------------------------------------------------------------------------- ADVANCED = 3
    //==================================================================================================
    { 
        langSlug: "", level: "0", 
        modules: [
            { slug: "", title: "", order: 0, 
                components: [
                    { slug: "", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                ]
            },
        ]
    },
]


//------------------------------------------------------------- EXPORT
module.exports = jsTaxonomies;
//==================================================================================================
//----------------------------------------------------------------------------  = 
//==================================================================================================
//-------------------------------------------------------------------- )
    { 
        langSlug: "", level: "0", 
        modules: [
            { slug: "", title: "", order: 0, 
                components: [
                    { slug: "", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                ]
            },
        ]
    },
*/