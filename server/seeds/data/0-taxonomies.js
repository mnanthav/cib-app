/*===========================================================================
  File: ./server/seeds/data/0-taxonomies.js
  Created: 2025-12-22
  -------------------------------------------------------------------------
  Desc: Seed data for taxonomy collection
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
const beginnerTaxonomies = [
    //==========================================================================================
    //---------------------------------------------------------------------------------- C++
    //==========================================================================================
    { 
        langSlug: "cpp", level: "beginner", 
        modules: [
            //------------------------------------------------------------------------ 0) Getting Started
            { 
                slug: "setup", title: "Getting Started", order: 0, 
                components: [
                    { 
                        slug: "paradigms", title: "Programming Paradigms", order: 0, 
                        elements: [
                            { slug: "procedural", title: "Procedural", order: 0 },
                            { slug: "object-oriented", title: "Object-Oriented", order: 1 },
                            { slug: "generic", title: "Generic", order: 2 },
                            { slug: "functional", title: "Functional", order: 3 },
                            { slug: "imperative", title: "Imperative", order: 4 },
                        ]
                    },
                    { 
                        slug: "syntax-basics", title: "Syntax Basics", order: 1, 
                        elements: [
                            { slug: "keywords", title: "Common Keywords (intro)", order: 0 },
                            { slug: "punctuation", title: "Punctuation ';','{}', and '()'", order: 1 },
                            { slug: "statements", title: "Statements (what are they?)", order: 2 },
                            { slug: "using-namespace", title: "using namespace std;", order: 3 },
                        ]
                    },
                    { 
                        slug: "hello-world", title: "Your First Program", order: 2, 
                        elements: [
                            { slug: "hello-world", title: "Hello, World!", order: 0 },
                            { slug: "main-function", title: "The 'main ()' Function", order: 1 },
                            { slug: "include-iostream", title: "#include <iostream>", order: 2 },
                            { slug: "std-cout", title: "std::cout <<", order: 3 },
                            { slug: "return-0", title: "return 0;", order: 4 },
                        ]
                    },
                    { 
                        slug: "running-code", title: "Running Code", order: 3, 
                        elements: [
                            { slug: "compile", title: "Compiling (g++ / build)", order: 0 },
                            { slug: "run", title: "Running the Program", order: 1 },
                        ]
                    },
                    { 
                        slug: "comments", title: "Comments", order: 4, 
                        elements: [ 
                            { slug: "single-line", title: "Single-line '//'", order: 0 },
                            { slug: "multi-line", title: "Multi-line '/* ... */'", order: 1 },
                        ]
                    },
                ]
            },
            //------------------------------------------------------------------------ 1) Data Types
            { 
                slug: "data-types", title: "Data Types", order: 1, 
                components: [
                    { 
                        slug: "primitive", title: "Primitive Types", order: 0, 
                        elements: [
                            { slug: "int", title: "int (Integer)", order: 0 },
                            { slug: "float", title: "float (Floating Point; long decimal)", order: 1 },
                            { slug: "double", title: "double (Double Precision Floating Point; precise decimal)", order: 2 },
                            { slug: "bool", title: "bool (Boolean)", order: 3 },
                            { slug: "char", title: "char (Character)", order: 4 },
                        ]
                    },
                    { 
                        slug: "composite", title: "Composite Types", order: 1, 
                        elements: [
                            { slug: "string", title: "std::string", order: 0 },
                            { slug: "array", title: "Basic Array (int arr[size])", order: 1 },
                            { slug: "vector", title: "std::vector (dynamic array)", order: 2 },
                        ]
                    },
                    { 
                        slug: "type-conversion", title: "Type Conversions", order: 2, 
                        elements: [
                            { slug: "implicit-casting", title: "Implicit Conversion", order: 0 },
                            { slug: "explicit-casting", title: "Explicit Conversion", order: 1 },
                        ]
                    },
                ]
            },
            //------------------------------------------------------------------------ 2) Variables and Constants
            { 
                slug: "variables-constants", title: "Variables and Constants", order: 2, 
                components: [
                    { 
                        slug: "declaration", title: "Declaration & Assignment", order: 0, 
                        elements: [
                            { slug: "declare-variable", title: "Declaring Variables", order: 0 },
                            { slug: "assign-variable", title: "Assigning Values", order: 1 },
                            { slug: "initialize-variable", title: "Initialization", order: 2 },
                        ]
                    },
                    { 
                        slug: "scope", title: "Scope", order: 1, 
                        elements: [
                            { slug: "local-scope", title: "Local Scope", order: 0 },
                            { slug: "global-scope", title: "Global Scope", order: 1 },
                            { slug: "block-scope", title: "Block Scope", order: 2 },
                        ]
                    },
                    { 
                        slug: "constants", title: "Constants", order: 2, 
                        elements: [
                            { slug: "const", title: "const", order: 0 },
                            { slug: "constexpr-intro", title: "constexpr (intro)", order: 1 },
                        ]
                    },
                ]
            },
            //------------------------------------------------------------------------ 3) Operators
            { 
                slug: "operators", title: "Operators", order: 3, 
                components: [
                    { 
                        slug: "arithmetic", title: "Arithmetic Operators", order: 0, 
                        elements: [
                            { slug: "plus", title: "Addition '+'", order: 0 },
                            { slug: "minus", title: "Subtraction '-'", order: 1 },
                            { slug: "multiply", title: "Multiplication '*'", order: 2 },
                            { slug: "divide", title: "Division '/'", order: 3 },
                            { slug: "modulus", title: "Modulus '%'", order: 4 },
                        ]
                    },
                    { 
                        slug: "assignment", title: "Assignment Operators", order: 1, 
                        elements: [
                            { slug: "assign", title: "Assignment '='", order: 0 },
                            { slug: "plus-equals", title: "Plus Equals '+='", order: 1 },
                            { slug: "minus-equals", title: "Minus Equals '-='", order: 2 },
                            { slug: "times-equals", title: "Times Equals '*='", order: 3 },
                            { slug: "divide-equals", title: "Divide Equals '/='", order: 4 },
                            { slug: "mod-equals", title: "Modulus Equals '%='", order: 5 },
                        ]
                    },
                    { 
                        slug: "increment-decrement", title: "Increment / Decrement Operators", order: 2, 
                        elements: [
                            { slug: "increment", title: "Increment '++'", order: 0 },
                            { slug: "decrement", title: "Decrement '--'", order: 1 },
                            { slug: "prefix-postfix", title: "Prefix vs Postfix", order: 2 },
                        ]
                    },
                    { 
                        slug: "comparison", title: "Comparison Operators", order: 3, 
                        elements: [
                            { slug: "equal", title: "Equal To '=='", order: 0 },
                            { slug: "not-equal", title: "Not Equal To '!='", order: 1 },
                            { slug: "greater-than", title: "Greater Than '>'", order: 2 },
                            { slug: "less-than", title: "Less Than '<'", order: 3 },
                            { slug: "greater-equal", title: "Greater Than or Equal To '>='", order: 4 },
                            { slug: "less-equal", title: "Less Than or Equal To '<='", order: 5 },
                        ]
                    },
                    { 
                        slug: "logical", title: "Logical Operators", order: 4, 
                        elements: [
                            { slug: "and", title: "Logical AND '&&'", order: 0 },
                            { slug: "or", title: "Logical OR '||'", order: 1 },
                            { slug: "not", title: "Logical NOT '!'", order: 2 },
                        ]
                    },
                ]
            },
            //------------------------------------------------------------------------ 4) Control Flow
            { 
                slug: "control-flow", title: "Control Flow", order: 4, 
                components: [
                    { 
                        slug: "conditionals", title: "Conditionals", order: 0, 
                        elements: [
                            { slug: "if-statement", title: "if (condition)...", order: 0 },
                            { slug: "else-statement", title: "else...", order: 1 },
                            { slug: "else-if-statement", title: "else if (condition)...", order: 2 },
                            { slug: "switch-statement", title: "switch (expression)...", order: 3 },
                        ]
                    },
                    { 
                        slug: "loops", title: "Loops", order: 1, 
                        elements: [
                            { slug: "for-loop", title: "for (expression)...", order: 0 },
                            { slug: "while-loop", title: "while (condition)...", order: 1 },
                            { slug: "do-while-loop", title: "do-while (condition)...", order: 2 },
                        ]   
                    },
                    { 
                        slug: "loop-control", title: "Loop Control", order: 2, 
                        elements: [
                            { slug: "break", title: "break", order: 0 },
                            { slug: "continue", title: "continue", order: 1 },
                        ]
                    },
                ]
            },
            //------------------------------------------------------------------------ 5) Functions
            { 
                slug: "functions", title: "Functions", order: 5, 
                components: [
                    { 
                        slug: "basics", title: "Function Basics", order: 0, 
                        elements: [
                            { slug: "function-definition", title: "Function Definition", order: 0 },
                            { slug: "parameters-arguments", title: "Parameters & Arguments", order: 1 },
                            { slug: "return-values", title: "Return Values", order: 2 },
                            { slug: "scope-basics", title: "Scope in Functions", order: 3 },
                        ]
                    },
                ]
            },
            //------------------------------------------------------------------------ 6) Input/Output (console only)
            { 
                slug: "io", title: "Input/Output", order: 6, 
                components: [
                    { 
                        slug: "std-io", title: "Standard Input/Output", order: 0,
                        elements: [
                            { slug: "console-input", title: "Console Input 'cin'", order: 0 },
                            { slug: "console-output", title: "Console Output 'cout'", order: 1 },
                        ]
                    },
                ]
            },
            //------------------------------------------------------------------------ 7) Libraries and APIs (intro)
            {  
                slug: "libs-apis", title: "Libraries & APIs", order: 7, 
                components: [
                    { 
                        slug: "std-libs", title: "Standard Libraries (STL) Intro", order: 0, 
                        elements: [
                            { slug: "iostream", title: "<iostream>", order: 0 },
                            { slug: "stl-string", title: "<string>", order: 1 },
                            { slug: "stl-vector", title: "<vector>", order: 2 },

                        ]
                    },
                ]
            },
        ]
    },
    //==========================================================================================
    //---------------------------------------------------------------------------------- JavaScript
    //==========================================================================================
    { 
        langSlug: "js", level: "0", 
        modules: [
            //------------------------------------------------------------------------ 0) Getting Started
            { 
                slug: "setup", title: "Getting Started", order: 0, 
                components: [
                    { 
                        slug: "paradigms", title: "Programming Paradigms", order: 0, 
                        elements: [
                            { slug: "event-driven", title: "Event-Driven", order: 0 },
                            { slug: "functional", title: "Functional", order: 1 },
                            { slug: "imperative", title: "Imperative", order: 2 },
                            { slug: "object-oriented", title: "Object-Oriented", order: 3 },
                        ]
                    },
                    { 
                        slug: "syntax-basics", title: "Syntax Basics", order: 1, 
                        elements: [
                            { slug: "keywords", title: "Common Keywords (intro)", order: 0 },
                            { slug: "punctuation", title: "Punctuation ';','{}', and '()'", order: 1 },
                            { slug: "statements", title: "Statements (what are they?)", order: 2 },
                            { slug: "strict-mode", title: "'use strict ';", order: 3 },
                        ]
                    },
                    { 
                        slug: "hello-world", title: "Your First Program", order: 2, 
                        elements: [
                            { slug: "hello-world", title: "Hello, World!", order: 0 },
                            { slug: "console-log", title: "console.log()", order: 1 },
                        ]
                    },
                    { 
                        slug: "running-code", title: "Running Code", order: 3, 
                        elements: [
                            { slug: "run", title: "Running JS (Browser / Node)", order: 0 },
                            { slug: "interpret", title: "Interpreted / JIT (Just-In-Time) Compilation", order: 1 },
                            
                        ]
                    },
                    { 
                        slug: "comments", title: "Comments", order: 4, 
                        elements: [ 
                            { slug: "single-line", title: "Single-line '//'", order: 0 },
                            { slug: "multi-line", title: "Multi-line '/* ... */'", order: 1 },
                        ]
                    },
                ]
            },
            //------------------------------------------------------------------------ 1) Data Types
            { 
                slug: "data-types", title: "Data Types", order: 1, 
                components: [
                    { 
                        slug: "primitive", title: "Primitive Types", order: 0, 
                        elements: [
                            { slug: "number", title: "number", order: 0 },
                            { slug: "bigint", title: "bigint (intro)", order: 1 },
                            { slug: "boolean", title: "boolean", order: 2 },
                            { slug: "string", title: "string (intro)", order: 3 },
                            { slug: "undefined", title: "undefined", order: 4 },
                            { slug: "null", title: "null", order: 5 },
                            { slug: "symbol", title: "symbol (intro)", order: 6 },
                        ]
                    },
                    { 
                        slug: "composite", title: "Composite Types", order: 1, 
                        elements: [
                            { slug: "array", title: "Array", order: 0 },
                            { slug: "object", title: "Object", order: 1 },
                        ]
                    },
                    { 
                        slug: "type-conversion", title: "Type Conversions", order: 2, 
                        elements: [
                            { slug: "implicit-casting", title: "Implicit Conversion", order: 0 },
                            { slug: "explicit-casting", title: "Explicit Conversion", order: 1 },
                        ]
                    },
                ]
            },
            //------------------------------------------------------------------------ 2) Variables and Constants
            { 
                slug: "variables-constants", title: "Variables & Constants", order: 2, 
                components: [
                    { 
                        slug: "declaration", title: "Declaration & Assignment", order: 0, 
                        elements: [
                            { slug: "let", title: "let", order: 0 },
                            { slug: "const", title: "const", order: 1 },
                            { slug: "var", title: "var (legacy)", order: 2 },
                            { slug: "assign-variable", title: "Assigning Values", order: 3 },
                        ]
                    },
                    { 
                        slug: "scope", title: "Scope", order: 1, 
                        elements: [
                            { slug: "block-scope", title: "Block Scope", order: 0 },
                            { slug: "function-scope", title: "Function Scope", order: 1 },
                            { slug: "global-scope", title: "Global Scope", order: 2 },
                        ]
                    },
                    { 
                        slug: "constants", title: "Constants", order: 2, 
                        elements: [
                            { slug: "const", title: "const (revisited)", order: 0 },
                            { slug: "mutability-note", title: "const vs. object mutability", order: 1 },
                        ]
                    },
                ]
            },
            //------------------------------------------------------------------------ 3) Operators
            { 
                slug: "operators", title: "Operators", order: 3, 
                components: [
                    { 
                        slug: "arithmetic", title: "Arithmetic Operators", order: 0, 
                        elements: [
                            { slug: "plus", title: "Addition '+'", order: 0 },
                            { slug: "minus", title: "Subtraction '-'", order: 1 },
                            { slug: "multiply", title: "Multiplication '*'", order: 2 },
                            { slug: "divide", title: "Division '/'", order: 3 },
                            { slug: "modulus", title: "Modulus '%'", order: 4 },
                        ]
                    },
                    { 
                        slug: "assignment", title: "Assignment Operators", order: 1, 
                        elements: [
                            { slug: "assign", title: "Assignment '='", order: 0 },
                            { slug: "plus-equals", title: "Plus Equals '+='", order: 1 },
                            { slug: "minus-equals", title: "Minus Equals '-='", order: 2 },
                            { slug: "times-equals", title: "Times Equals '*='", order: 3 },
                            { slug: "divide-equals", title: "Divide Equals '/='", order: 4 },
                            { slug: "mod-equals", title: "Modulus Equals '%='", order: 5 },
                        ]
                    },
                    { 
                        slug: "increment-decrement", title: "Increment / Decrement Operators", order: 2, 
                        elements: [
                            { slug: "increment", title: "Increment '++'", order: 0 },
                            { slug: "decrement", title: "Decrement '--'", order: 1 },
                            { slug: "prefix-postfix", title: "Prefix vs Postfix", order: 2 },
                        ]
                    },
                    { 
                        slug: "comparison", title: "Comparison Operators", order: 3, 
                        elements: [
                            { slug: "equal", title: "Equal To '=='", order: 0 },
                            { slug: "not-equal", title: "Not Equal To '!='", order: 1 },
                            { slug: "strict-equal", title: "Strict Equal '==='", order: 2 },
                            { slug: "strict-not-equal", title: "Strict Not Equal '!=='", order: 3 },
                            { slug: "greater-than", title: "Greater Than '>'", order: 4 },
                            { slug: "less-than", title: "Less Than '<'", order: 5 },
                            { slug: "greater-equal", title: "Greater Than or Equal To '>='", order: 6 },
                            { slug: "less-equal", title: "Less Than or Equal To '<='", order: 7 },
                        ]
                    },
                    { 
                        slug: "logical", title: "Logical Operators", order: 4, 
                        elements: [
                            { slug: "and", title: "Logical AND '&&'", order: 0 },
                            { slug: "or", title: "Logical OR '||'", order: 1 },
                            { slug: "not", title: "Logical NOT '!'", order: 2 },
                        ]
                    },
                ]
            },
            //------------------------------------------------------------------------ 4) Control Flow
            { slug: "control-flow", title: "Control Flow", order: 4, 
                components: [
                    { 
                        slug: "conditionals", title: "Conditional Statements", order: 0, 
                        elements: [
                            { slug: "if-statement", title: "if (condition)...", order: 0 },
                            { slug: "else-statement", title: "else ...", order: 1 },
                            { slug: "else-if-statement", title: "else if (condition) ...", order: 2 },
                            { slug: "switch-statement", title: "switch (expression) ...", order: 3 },
                            { slug: "ternary-operator", title: "Ternary '?:'", order: 4 },
                        ]
                    },
                    { 
                        slug: "loops", title: "Loops", order: 1, 
                        elements: [
                            { slug: "for-loop", title: "for (expression) ...", order: 0 },
                            { slug: "while-loop", title: "while (condition) ...", order: 1 },
                            { slug: "do-while-loop", title: "do ... while (condition)", order: 2 },
                            { slug: "for-of", title: "for...of (arrays)", order: 3 },
                            { slug: "for-in", title: "for...in (object)", order: 4 },
                        ]   
                    },
                    { 
                        slug: "loop-control", title: "Loop Control", order: 2, 
                        elements: [
                            { slug: "break", title: "break", order: 0 },
                            { slug: "continue", title: "continue", order: 1 },
                        ]
                    },
                ]
            },
            //------------------------------------------------------------------------ 5) Functions
            { 
                slug: "functions", title: "Functions", order: 5, 
                components: [
                    { 
                        slug: "basics", title: "Function Basics", order: 0, 
                        elements: [
                            { slug: "function-definition", title: "Function Definition", order: 0 },
                            { slug: "parameters-arguments", title: "Parameters & Arguments", order: 1 },
                            { slug: "return-values", title: "Return Values", order: 2 },
                            { slug: "scope-basics", title: "Scope in Functions", order: 3 },
                            { slug: "arrow-functions", title: "Arrow Functions (intro)", order: 4 },
                        ]
                    },
                ]
            },
            //------------------------------------------------------------------------ 6) Input/Output (console only)
            { 
                slug: "io", title: "Input/Output", order: 6, 
                components: [
                    { 
                        slug: "std-io", title: "Standard Input/Output", order: 0,
                        elements: [
                            { slug: "console-input", title: "Input (prompt / readline intro)", order: 0 },
                            { slug: "console-output", title: "Console Output 'console.log'", order: 1 },
                        ]
                    },
                ]
            },
            //------------------------------------------------------------------------ 7) Libraries and APIs (intro)
            {  
                slug: "libs-apis", title: "Libraries & APIs", order: 7, 
                components: [
                    { 
                        slug: "std-libs", title: "Standard Libraries (Built-ins) Intro", order: 0, 
                        elements: [
                            { slug: "math-object", title: "'Math' Object", order: 0 },
                            { slug: "string-methods", title: "'String' Methods", order: 1 },
                            { slug: "array-methods", title: "'Array' Methods", order: 2 },

                        ]
                    },
                ]
            },
        ]
    },
    //==========================================================================================
    //---------------------------------------------------------------------------------- Python
    //==========================================================================================
    {
        langSlug: "py", level: "beginner",
        modules: [
            //------------------------------------------------------------------------ 0) Getting Started
            { 
                slug: "setup", title: "Getting Started", order: 0, 
                components: [
                    { 
                        slug: "paradigms", title: "Programming Paradigms", order: 0, 
                        elements: [
                            { slug: "procedural", title: "Procedural", order: 0 },
                            { slug: "object-oriented", title: "Object-Oriented", order: 1 },
                            { slug: "functional", title: "Functional", order: 2 },
                            { slug: "imperative", title: "Imperative", order: 3 },
                            { slug: "reflective", title: "Reflective", order: 4 },
                        ]
                    },
                    { 
                        slug: "syntax-basics", title: "Syntax Basics", order: 1, 
                        elements: [
                            { slug: "keywords", title: "Common Keywords (intro)", order: 0 },
                            { slug: "punctuation", title: "Punctuation ';','{}', and '()'", order: 1 },
                            { slug: "statements", title: "Statements (what are they?)", order: 2 },
                            { slug: "indentation", title: "Indentation (Python blocks)", order: 0 },
                        ]
                    },
                    { 
                        slug: "hello-world", title: "Your First Program", order: 2, 
                        elements: [
                            { slug: "hello-world", title: "Hello, World!", order: 0 },
                            { slug: "print", title: "print()", order: 1 },
                        ]
                    },
                    { 
                        slug: "running-code", title: "Running Code", order: 3, 
                        elements: [
                            { slug: "run", title: "Running Python (.py file)", order: 0 },
                            { slug: "interpret", title: "Interpreted (high-level idea)", order: 1 },
                        ]
                    },
                    { 
                        slug: "comments", title: "Comments", order: 4, 
                        elements: [ 
                            { slug: "single-line", title: "Single-line '#'", order: 0 },
                            { slug: "multi-line", title: "Multi-line (docstring intro)", order: 1 },
                        ]
                    },
                ]
            },
            //------------------------------------------------------------------------ 1) Data Types
            { 
                slug: "data-types", title: "Data Types", order: 1, 
                components: [
                    { 
                        slug: "primitive", title: "Primitive Types", order: 0, 
                        elements: [
                            { slug: "int", title: "int (Integer)", order: 0 },
                            { slug: "float", title: "float (Floating Point; long decimal)", order: 1 },
                            { slug: "bool", title: "bool (Boolean)", order: 3 },
                            { slug: "str", title: "str (string)", order: 0 },
                        ]
                    },
                    { 
                        slug: "composite", title: "Composite Types", order: 1, 
                        elements: [
                            { slug: "list", title: "list", order: 0 },
                            { slug: "tuple", title: "tuple (intro)", order: 1 },
                            { slug: "dict", title: "dict (dictionary)", order: 2 },
                            { slug: "set", title: "set (intro)", order: 3 },
                        ]
                    },
                    { 
                        slug: "type-conversion", title: "Type Conversions", order: 2, 
                        elements: [
                            { slug: "implicit-casting", title: "Implicit Conversion (limited)", order: 0 },
                            { slug: "explicit-casting", title: "Explicit Conversion 'int()', 'float()', 'str()'", order: 1 },
                        ]
                    },
                ]
            },
            //------------------------------------------------------------------------ 2) Variables and Constants
            { 
                slug: "variables-constants", title: "Variables and Constants", order: 2, 
                components: [
                    { 
                        slug: "declaration", title: "Assignment", order: 0, 
                        elements: [
                            { slug: "assign-variable", title: "Assigning Values", order: 0 },
                            { slug: "dynamic-typing", title: "Dynamic Typing", order: 1 },
                        ]
                    },
                    { 
                        slug: "scope", title: "Scope", order: 1, 
                        elements: [
                            { slug: "local-scope", title: "Local Scope", order: 0 },
                            { slug: "global-scope", title: "Global Scope", order: 1 },
                        ]
                    },
                    { 
                        slug: "constants", title: "Constants (by convention)", order: 2, 
                        elements: [
                            { slug: "constant-convention", title: "'UPPER_CASE' Convention", order: 0 },
                        ]
                    },
                ]
            },
            //------------------------------------------------------------------------ 3) Operators
            { 
                slug: "operators", title: "Operators", order: 3, 
                components: [
                    { 
                        slug: "arithmetic", title: "Arithmetic Operators", order: 0, 
                        elements: [
                            { slug: "plus", title: "Addition '+'", order: 0 },
                            { slug: "minus", title: "Subtraction '-'", order: 1 },
                            { slug: "multiply", title: "Multiplication '*'", order: 2 },
                            { slug: "divide", title: "Division '/'", order: 3 },
                            { slug: "floor-divide", title: "Floor Division '//'", order: 4 },
                            { slug: "modulus", title: "Modulus '%'", order: 5 },
                            { slug: "power", title: "Exponentiation '**'", order: 6 },
                        ]
                    },
                    { 
                        slug: "assignment", title: "Assignment Operators", order: 1, 
                        elements: [
                            { slug: "assign", title: "Assignment '='", order: 0 },
                            { slug: "plus-equals", title: "Plus Equals '+='", order: 1 },
                            { slug: "minus-equals", title: "Minus Equals '-='", order: 2 },
                            { slug: "times-equals", title: "Times Equals '*='", order: 3 },
                            { slug: "divide-equals", title: "Divide Equals '/='", order: 4 },
                            { slug: "mod-equals", title: "Modulus Equals '%='", order: 5 },
                        ]
                    },
                    { 
                        slug: "comparison", title: "Comparison Operators", order: 2, 
                        elements: [
                            { slug: "equal", title: "Equal To '=='", order: 0 },
                            { slug: "not-equal", title: "Not Equal To '!='", order: 1 },
                            { slug: "greater-than", title: "Greater Than '>'", order: 2 },
                            { slug: "less-than", title: "Less Than '<'", order: 3 },
                            { slug: "greater-equal", title: "Greater Than or Equal To '>='", order: 4 },
                            { slug: "less-equal", title: "Less Than or Equal To '<='", order: 5 },
                        ]
                    },
                    { 
                        slug: "logical", title: "Logical Operators", order: 3, 
                        elements: [
                            { slug: "and", title: "Logical AND 'and'", order: 0 },
                            { slug: "or", title: "Logical OR 'or'", order: 1 },
                            { slug: "not", title: "Logical NOT 'not'", order: 2 },
                        ]
                    },
                ]
            },
            //------------------------------------------------------------------------ 4) Control Flow
            { 
                slug: "control-flow", title: "Control Flow", order: 4, 
                components: [
                    { 
                        slug: "conditionals", title: "Conditionals", order: 0, 
                        elements: [
                            { slug: "if-statement", title: "if ...", order: 0 },
                            { slug: "else-statement", title: "else ...", order: 1 },
                            { slug: "elif-statement", title: "elif ...:", order: 2 },
                            { slug: "match-statement", title: "match ...: (intro)", order: 3 },
                        ]
                    },
                    { 
                        slug: "loops", title: "Loops", order: 1, 
                        elements: [
                            { slug: "for-loop", title: "for x in ...:", order: 0 },
                            { slug: "while-loop", title: "while ...:", order: 1 },
                        ]   
                    },
                    { 
                        slug: "loop-control", title: "Loop Control", order: 2, 
                        elements: [
                            { slug: "break", title: "break", order: 0 },
                            { slug: "continue", title: "continue", order: 1 },
                        ]
                    },
                ]
            },
            //------------------------------------------------------------------------ 5) Functions
            { 
                slug: "functions", title: "Functions", order: 5, 
                components: [
                    { 
                        slug: "basics", title: "Function Basics", order: 0, 
                        elements: [
                            { slug: "function-definition", title: "def function():", order: 0 },
                            { slug: "parameters-arguments", title: "Parameters & Arguments", order: 1 },
                            { slug: "return-values", title: "Return Values", order: 2 },
                            { slug: "scope-basics", title: "Scope in Functions", order: 3 },
                        ]
                    },
                ]
            },
            //------------------------------------------------------------------------ 6) Input/Output (console only)
            { 
                slug: "io", title: "Input/Output", order: 6, 
                components: [
                    { 
                        slug: "std-io", title: "Standard Input/Output", order: 0,
                        elements: [
                            { slug: "console-input", title: "Console Input 'input()'", order: 0 },
                            { slug: "console-output", title: "Console Output 'print()'", order: 1 },
                        ]
                    },
                ]
            },
            //------------------------------------------------------------------------ 7) Libraries and APIs (intro)
            {  
                slug: "libs-apis", title: "Libraries & APIs", order: 7, 
                components: [
                    { 
                        slug: "std-libs", title: "Standard Libraries (Built-ins) Intro", order: 0, 
                        elements: [
                            { slug: "math", title: "math", order: 0 },
                            { slug: "random", title: "random (intro)", order: 1 },
                            { slug: "string", title: "string (module intro)", order: 2 },
                        ]
                    },
                ]
            },
        ]
    },
];
//---------------------------------------------------------------------
//------------------------------------------------------------ EXPORT
//---------------------------------------------------------------------
module.exports = beginnerTaxonomies;
//===========================================================================

//-----------------------------
// 
// {/*  */}
/*

*/
/* 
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
    }
*/