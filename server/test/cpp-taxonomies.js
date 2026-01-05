/*===========================================================================
  File: ./server/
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
        0) setup: 
            0. compilers: { ide, extensions, compiler-install, build-tools, project-folders },
            1. hello-world{output, program, iostream, main-fnc, std-cout, return},
            2. execute-code{compile-build, run},
            3. basic-syntax{using-namespace, keywords, identifiers, whitespace, statements},
            4. syntax-punctuation{semicolon, comma, curly-braces, parenthesis},
            5. syntax-comments{single-line, multi-line}
        --------------------------------------------
        1. data-types:
            0. primitive{int, float, double, bool, char},
            1. composite{string, array, vector},
            2. type-conversion{implicit, explicit}
        --------------------------------------------
        2) variables-constants:
            0. variable{declare, assign, initialize},
            1. scope{local, global, block},
            2. constant{declare, constexpr}
        --------------------------------------------
        3) operators:
            0. arithmetic{plus, minus, times, divide, mod},
            1. assignment{equal, plus-equal, minus-equal, times-equal, divide-equal, mod-equal},
            2. incr-decr{increment, decrement, prefix, postfix},
            3. comparison{equal-to, not-equal-to, greater-than, less-than, greater-equal-to, less-equal-to},
            4. logical{and, or, not}
        --------------------------------------------
        4) control-flow:
            0. conditionals{if-statement, else-statement, else-if-statement, switch-statement},
            1. loops{for-loop, while-loop, do-while-loop},
            2. loop-control{break-statement, continue-statement}
        -------------------------------------------
        5) functions:
            0. basics{defn, parameters-args, return-values, scope-intro}
        -------------------------------------------
        6) io:
            0. std{console-input, console-output}
        --------------------------------------------
        7)
    ------------------------------------------------------
    Intermediate = 1:
        1. 
    ------------------------------------------------------
    Advanced = 2:
        1.
===========================================================================*/
const cppTaxonomies = [
    //==================================================================================================
    //---------------------------------------------------------------------------- BEGINNER = 1
    //==================================================================================================
    { 
        langSlug: "cpp", level: "1", 
        modules: [
            //-------------------------------------------------------------------- 0) setup
            { slug: "setup", title: "Getting Started", order: 0, 
                components: [
                    { slug: "env", title: "", order: 0, 
                        elements: [
                            { slug: "ide", title: "", order: 0 },
                        ]
                    },
                    { slug: "program-structure", title: "Your First C++ Program", order: 0, 
                        elements: [
                            { slug: "hello-world", title: "Hello, World!", order: 0 },
                            { slug: "comment", title: "Comments", order: 0 },
                            { slug: "include-iostream", title: "#include <iostream>", order: 0 },
                            { slug: "main-fnc", title: "main() {...}", order: 0 },
                            { slug: "std-cout", title: "std::cout<<", order: 0 },
                            { slug: "return-0", title: "return 0;", order: 0 },
                        ]
                    },
                    { slug: "run-code", title: "", order: 0, 
                        elements: [
                            { slug: "compile-build", title: "", order: 0 },
                            { slug: "run", title: "", order: 0 },
                            { slug: "errors", title: "", order: 0 },
                        ]
                    },
                    { slug: "syntax-basics", title: "", order: 0, 
                        elements: [
                            { slug: "headers", title: "", order: 0 },
                            { slug: "using-namespace-std", title: "", order: 0 },
                            { slug: "keywords", title: "", order: 0 },
                            { slug: "identifiers", title: "", order: 0 },
                            { slug: "literals", title: "", order: 0 },
                            { slug: "whitespace", title: "", order: 0 },
                            { slug: "statements", title: "", order: 0 },
                            { slug: "endl-newline", title: "", order: 0 },
                        ]
                    },
                    { slug: "punctuation", title: "", order: 0, 
                        elements: [
                            { slug: "parenthesis", title: "", order: 0 },
                            { slug: "curly-braces", title: "", order: 0 },
                            { slug: "semicolon", title: "", order: 0 },
                            { slug: "comma", title: "", order: 0 },
                            { slug: "square-brackets", title: "", order: 0 },
                        ]
                    },
                    { slug: "comments", title: "", order: 0, 
                        elements: [
                            { slug: "single-line", title: "", order: 0 },
                            { slug: "multi-line", title: "", order: 0 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 1) data-types
            { slug: "data-types", title: "", order: 0, 
                components: [
                    { slug: "primitive", title: "", order: 0, 
                        elements: [
                            { slug: "int", title: "", order: 0 },
                            { slug: "float", title: "", order: 0 },
                            { slug: "double", title: "", order: 0 },
                            { slug: "bool", title: "", order: 0 },
                            { slug: "char", title: "", order: 0 },
                            { slug: "void", title: "", order: 0 },
                        ]
                    },
                    { slug: "type-modifiers", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                    { slug: "type-conversion", title: "", order: 0, 
                        elements: [
                            { slug: "implicit", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 2) vars-consts
            { slug: "vars-consts", title: "", order: 0, 
                components: [
                    { slug: "variable", title: "", order: 0, 
                        elements: [
                            { slug: "declare", title: "", order: 0 },
                            { slug: "assign", title: "", order: 0 },
                        ]
                    },
                    { slug: "scope", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                    { slug: "constant", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 3) ops
            { slug: "ops", title: "", order: 0, 
                components: [
                    { slug: "arithmetic", title: "", order: 0, 
                        elements: [
                            { slug: "plus", title: "", order: 0 },
                            { slug: "minus", title: "", order: 0 },
                            { slug: "times", title: "", order: 0 },
                            { slug: "divide", title: "", order: 0 },
                            { slug: "mod", title: "", order: 0 },
                        ]
                    },
                    { slug: "assignment", title: "", order: 0, 
                        elements: [
                            { slug: "assign", title: "", order: 0 },
                            { slug: "plus-assign", title: "", order: 0 },
                            { slug: "minus-assign", title: "", order: 0 },
                        ]
                    },
                    { slug: "incr-decr", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                    { slug: "comparison", title: "", order: 0, 
                        elements: [
                            { slug: "greater-than", title: "", order: 0 },
                            { slug: "less-than", title: "", order: 0 },
                            { slug: "greater-equal", title: "", order: 0 },
                            { slug: "less-equal", title: "", order: 0 },
                        ]
                    },
                    { slug: "logical", title: "", order: 0, 
                        elements: [
                            { slug: "and", title: "", order: 0 },
                            { slug: "or", title: "", order: 0 },
                            { slug: "not", title: "", order: 0 },
                        ]
                    },
                    { slug: "bitwise", title: "", order: 0, 
                        elements: [
                            { slug: "bit-and", title: "", order: 0 },
                            { slug: "bit-or", title: "", order: 0 },
                            { slug: "bit-xor", title: "", order: 0 },
                            { slug: "shift", title: "", order: 0 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 4) control-flow
            { slug: "control-flow", title: "", order: 0, 
                components: [
                    { slug: "conditional-statements", title: "", order: 0, 
                        elements: [
                            { slug: "if-statement", title: "", order: 0 },
                            { slug: "else-statement", title: "", order: 0 },
                            { slug: "else-if-statement", title: "", order: 0 },
                            { slug: "switch-statement", title: "", order: 0 },
                        ]
                    },
                    { slug: "loops", title: "", order: 0, 
                        elements: [
                            { slug: "for-loop", title: "", order: 0 },
                            { slug: "while-loop", title: "", order: 0 },
                            { slug: "do-while-loop", title: "", order: 0 },
                        ]
                    },
                    { slug: "control-statements", title: "", order: 0, 
                        elements: [
                            { slug: "break-statement", title: "", order: 0 },
                            { slug: "continue-statement", title: "", order: 0 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 5) fncs
            { slug: "fncs", title: "", order: 0, 
                components: [
                    { slug: "basics", title: "", order: 0, 
                        elements: [
                            { slug: "defn", title: "", order: 0 },
                            { slug: "params-args", title: "", order: 0 },
                            { slug: "return-values", title: "", order: 0 },
                            { slug: "scope", title: "", order: 0 },
                        ]
                    },
                    { slug: "pass-data", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 6) collections
            { slug: "", title: "", order: 0, 
                components: [
                    { slug: "arrays", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                    { slug: "vectors", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                    { slug: "maps", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                    { slug: "lists", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                    { slug: "strings", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 7) io
            { slug: "io", title: "", order: 0, 
                components: [
                    { slug: "console", title: "", order: 0, 
                        elements: [
                            { slug: "input", title: "", order: 0 },
                            { slug: "output", title: "", order: 0 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 8) libs-apis
            { slug: "libs-apis", title: "", order: 0, 
                components: [
                    { slug: "atd", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 9) memory-basics
            { slug: "memory-basics", title: "", order: 0, 
                components: [
                    { slug: "refs", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                ]
            },
        ]
    },
    { 
        langSlug: "cpp", level: "0", 
        modules: [
            //-------------------------------------------------------------------- 0) setup
            { slug: "setup", title: "Getting Started", order: 0, 
                components: [
                    { slug: "env", title: "Setting Up Your Workspace Environment", order: 0, 
                        elements: [
                            { slug: "ide", title: "Choose an IDE (VS Code / CLion / Visual Studio)", order: 0 },
                            { slug: "extensions", title: "Useful Extensions for C++ Development", order: 1 },
                            { slug: "compilerInstall", title: "Install a Compiler (GCC / Clang / MSVC)", order: 2 },
                            { slug: "buildTools", title: "Build Tools (Make / CMake basics)", order: 3 },
                            { slug: "projectFolders", title: "Project Folder Setup (src/, include/, build/)", order: 0 },
                        ]
                    },
                    { slug: "program-structure", title: "Your First C++ Program", order: 1, 
                        elements: [
                            { slug: "helloWorld", title: "Hello, World!", order: 0 },
                            { slug: "comment", title: "Comments", order: 1 },
                            { slug: "iostream", title: "'#include <iostream>'", order: 2 },
                            { slug: "mainFnc", title: "The 'main()' Function", order: 3 },
                            { slug: "stdCout", title: "'std::cout <<'", order: 4 },
                            { slug: "return", title: "'return 0;'", order: 5 },
                        ]
                    },
                    { slug: "run-code", title: "How to Execute Your Code", order: 2, 
                        elements: [
                            { slug: "compileBuild", title: "Compile and Build (g++/clang++)", order: 0 },
                            { slug: "run", title: "Run Your Program", order: 1 },
                            { slug: "errors", title: "Reading Compiler Errors (quick intro)", order: 0 },
                        ]
                    },
                    { slug: "syntax-basics", title: "Intro to C++ Syntax", order: 3, 
                        elements: [
                            { slug: "headers", title: "'#include' Directives", order: 0 },
                            { slug: "using-namespace", title: "'using namespace std;'", order: 1 },
                            { slug: "std-namespace", title: "What 'std::' Means", order: 2 },
                            { slug: "keywords", title: "Common Keywords", order: 3 },
                            { slug: "identifiers", title: "Identifiers", order: 4 },
                            { slug: "literals", title: "Literals (42, 3.14, 'a', \"hi\")", order: 5 },
                            { slug: "whitespace", title: "Whitespace", order: 6 },
                            { slug: "statements", title: "Statements", order: 7 },
                            { slug: "endl-newline", title: "'\n' vs 'std::endl'", order: 8 },          
                        ]
                    },
                    { slug: "punctuation", title: "C++ Punctuation", order: 4, 
                        elements: [
                            { slug: "semicolon", title: "';' Ends Statements", order: 0 },
                            { slug: "comma", title: "',' Separates Items", order: 1 },
                            { slug: "curly-braces", title: "'{' and '}' Define Blocks/Scope", order: 2 },
                            { slug: "parenthesis", title: "'(' and ')' Enclose Arguments (calls/conditions)", order: 3 },
                            { slug: "square-brackets", title: "'[' and ']' Define Arrays/Indexing", order: 4 },
                        ]
                    },
                    { slug: "comments", title: "Comments", order: 5, 
                        elements: [
                            { slug: "single-line", title: "Single-line '//...'", order: 0 },
                            { slug: "multi-line", title: "Multi-line '/* ... */'", order: 1 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 1) data-types
            { slug: "data-types", title: "Data Types", order: 1, 
                components: [
                    { slug: "primitive", title: "Primitive Types", order: 0, 
                        elements: [
                            { slug: "int", title: "'int' (whole numbers)", order: 0 },
                            { slug: "float", title: "'float' (decimal numbers)", order: 1 },
                            { slug: "double", title: "'double' (double precision decimals)", order: 2 },
                            { slug: "bool", title: "'bool' (true/false)", order: 3 },
                            { slug: "char", title: "'char' (single characters)", order: 4 },
                            { slug: "void", title: "'void' (no return type)", order: 5 },
                        ]
                    },
                    { slug: "type-modifiers", title: "Type Modifiers", order: 1, 
                        elements: [
                            { slug: "signed", title: "'signed' Modifier", order: 0 },
                            { slug: "unsigned", title: "'unsigned' Modifier", order: 1 },
                            { slug: "short", title: "'short' Modifier", order: 2 },
                            { slug: "long", title: "'long' Modifier", order: 3 },
                            { slug: "size-t", title: "'size_t' Type (sizes/indices)", order: 4 },
                        ]
                    },
                    { slug: "type-conversion", title: "Type Conversion", order: 2, 
                        elements: [
                            { slug: "implicit", title: "Implicit Conversion", order: 0 },
                            { slug: "explicit", title: "Explicit Casting: static_cast<type>()", order: 1 },
                            { slug: "narrowing", title: "Narrowing Conversions (brace init catches it)", order: 2 },
                        ]
                    },
                    { slug: "strings", title: "Strings", order: 2, 
                        elements: [
                            { slug: "std-string", title: "std::string", order: 0 },
                            { slug: "concat", title: "Concatenation (+) and append()", order: 1 },
                            { slug: "length", title: "length()/size()", order: 2 },
                            { slug: "indexing", title: "Indexing string[i]", order: 3 },
                            { slug: "getline", title: "Reading full lines with getline()", order: 4 },
                            { slug: "c-strings", title: "C-Strings (char arrays) intro", order: 5 },
                            { slug: "null-terminator", title: "Null Terminator '\\0'", order: 6 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 2) variables-constants
            { slug: "variables-constants", title: "Variables and Constants", order: 2, 
                components: [
                    { slug: "variable", title: "Declaration & Assignment", order: 0, 
                        elements: [
                            { slug: "declare", title: "Declaring Variables", order: 0 },
                            { slug: "assign", title: "Assigning Values", order: 1 },
                            { slug: "initialize", title: "Initialization", order: 2 },
                            { slug: "init-styles", title: "Initialization Styles (=, (), {})", order: 3 },
                            { slug: "auto", title: "'auto' type inference (intro)", order: 4 },
                        ]
                    },
                    { slug: "scope", title: "Scope", order: 1, 
                        elements: [
                            { slug: "local", title: "Local Scope", order: 0 },
                            { slug: "global", title: "Global Scope", order: 1 },
                            { slug: "block", title: "Block Scope", order: 2 },
                            { slug: "shadowing", title: "Shadowing (same name, different scope)", order: 3 },
                        ]
                    },
                    { slug: "constant", title: "Constants", order: 2, 
                        elements: [
                            { slug: "declare", title: "Declaring Constants 'const'", order: 0 },
                            { slug: "constexpr", title: "'constexpr' Intro", order: 1 },
                            { slug: "const-ref", title: "const references (read-only values)", order: 2 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 3) operators
            { slug: "operators", title: "Operators", order: 3, 
                components: [
                    { slug: "arithmetic", title: "Arithmetic Operators", order: 0, 
                        elements: [
                            { slug: "plus", title: "Addition '+'", order: 0 },
                            { slug: "minus", title: "Subtraction '-'", order: 1 },
                            { slug: "times", title: "Multiplication '*'", order: 2 },
                            { slug: "divide", title: "Division '/'", order: 3 },
                            { slug: "mod", title: "Modulus '%'", order: 4 },
                        ]
                    },
                    { slug: "assignment", title: "Assignment Operators", order: 1, 
                        elements: [
                            { slug: "equal", title: "Assignment '='", order: 0 },
                            { slug: "plus-equal", title: "Addition Assignment (plus equals) '+='", order: 1 },
                            { slug: "minus-equal", title: "Subtraction Assignment (minus equals) '-='", order: 2 },
                            { slug: "times-equal", title: "Multiplication Assignment (times equals) '*='", order: 3 },
                            { slug: "divide-equal", title: "Division Assignment (divide equals) '/='", order: 4 },
                            { slug: "mod-equal", title: "Modulus Assignment (modulus equals) '%='", order: 5 },
                        ]
                    },
                    { slug: "incr-decr", title: "Increment and Decrement Operators", order: 2, 
                        elements: [
                            { slug: "increment", title: "Increment '++'", order: 0 },
                            { slug: "decrement", title: "Decrement '--'", order: 1 },
                            { slug: "prefix", title: "Prefix '++i' / '--i'", order: 2 },
                            { slug: "postfix", title: "Postfix 'i++' / 'i--'", order: 3 },
                        ]
                    },
                    { slug: "comparison", title: "Comparison Operators", order: 3, 
                        elements: [
                            { slug: "equal-to", title: "Equal To '=='", order: 0 },
                            { slug: "not-equal-to", title: "Not Equal To '!='", order: 1 },
                            { slug: "greater-than", title: "Greater Than '>'", order: 2 },
                            { slug: "less-than", title: "Less Than '<'", order: 3 },
                            { slug: "greater-equal-to", title: "Greater Than or Equal To '>='", order: 4 },
                            { slug: "less-equal-to", title: "Less Than or Equal To '<='", order: 5 },
                        ]
                    },
                    { slug: "logical", title: "Logical Operators", order: 4, 
                        elements: [
                            { slug: "and", title: "Logical AND '&&'", order: 0 },
                            { slug: "or", title: "Logical OR '||'", order: 1 },
                            { slug: "not", title: "Logical NOT '!'", order: 2 },
                            { slug: "short-circuit", title: "Short-circuiting (&& and ||)", order: 0 },
                        ]
                    },
                    { slug: "bitwise", title: "Bitwise Operators (intro)", order: 0, 
                        elements: [
                            { slug: "bit-and", title: "Bitwise AND '&'", order: 0 },
                            { slug: "bit-or", title: "Bitwise OR '|'", order: 1 },
                            { slug: "bit-xor", title: "Bitwise XOR '^'", order: 2 },
                            { slug: "shift", title: "Shifts '<<' and '>>'", order: 3 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 4) control-flow
            { slug: "control-flow", title: "Control Flow", order: 4, 
                components: [
                    { slug: "conditional-statements", title: "Conditional Statements", order: 0, 
                        elements: [
                            { slug: "if", title: "if (condition) ...", order: 0 },
                            { slug: "else", title: "else ...", order: 1 },
                            { slug: "else-if", title: "else if (condition) ...", order: 2 },
                            { slug: "switch", title: "switch (expression) ...", order: 3 },
                            { slug: "ternary", title: "Ternary Operator '? :' (quick if/else)", order: 4 },
                        ]
                    },
                    { slug: "loops", title: "Loops", order: 1, 
                        elements: [
                            { slug: "for", title: "for (initialization; condition; increment) ...", order: 0 },
                            { slug: "while", title: "while (condition) ...", order: 1 },
                            { slug: "do-while", title: "do { ... } while (condition);", order: 2 },
                            { slug: "range-for", title: "Ranged based for (for (auto x : vec))", order: 3 },
                        ]
                    },
                    { slug: "control-statements", title: "Loop Control Statements", order: 2, 
                        elements: [
                            { slug: "break", title: "break;", order: 0 },
                            { slug: "continue", title: "continue;", order: 1 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 5) functions
            { slug: "functions", title: "Functions", order: 5, 
                components: [
                    { slug: "basics", title: "Function Basics", order: 0, 
                        elements: [
                            { slug: "defn", title: "Function Definition", order: 0 },
                            { slug: "params-args", title: "Parameters and Arguments", order: 1 },
                            { slug: "return-vals", title: "Return Values", order: 2 },
                            { slug: "scope", title: "Scope in Functions", order: 3 },
                        ]
                    },
                    { slug: "pass-data", title: "Passing Data (Value vs Reference)", order: 1, 
                        elements: [
                            { slug: "by-value", title: "Pass by Value", order: 0 },
                            { slug: "by-ref", title: "Pass by Reference '&'", order: 1 },
                            { slug: "by-const", title: "Pass by Const Reference 'const &' (best default)", order: 2 },
                        ]
                    },
                    { slug: "overloading", title: "Function Overloading", order: 2, 
                        elements: [
                            { slug: "overload-defn", title: "Overloading Function Definitions", order: 0 },
                            { slug: "overload-resolve", title: "Overload Resolution", order: 1 },
                        ]
                    },
                    { slug: "default-params", title: "Default Parameters", order: 0, 
                        elements: [
                            { slug: "defaults", title: "Default Values in Function Parameters", order: 0 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 6) collections
            { slug: "collections", title: "Collections", order: 6, 
                components: [
                    { slug: "arrays", title: "Arrays", order: 0, 
                        elements: [
                            { slug: "declare", title: "Declaring Arrays", order: 0 },
                            { slug: "index", title: "Indexing and Bounds (0...n-1)", order: 1 },
                            { slug: "limits", title: "Array Limits (fixed size, no resizing)", order: 0 },
                        ]
                    },
                    { slug: "vectors", title: "Vectors (recommended default)", order: 3, 
                        elements: [
                            { slug: "declare", title: "Declare vectors", order: 0 },
                            { slug: "push_back", title: "Push Back", order: 1 },
                            { slug: "pop_back", title: "Pop Back", order: 2 },
                            { slug: "size", title: "size()", order: 3 },
                            { slug: "index", title: "v[i]", order: 4 },
                            { slug: "iterate", title: "Looping through vectors", order: 5 },
                        ]
                    },
                    { slug: "maps", title: "Maps (key -> value)", order: 2, 
                        elements: [
                            { slug: "map-vs-unordered", title: "map vs unordered_map (sorted vs hashed)", order: 0 },
                            { slug: "insert-access", title: "Inserting and Accessing Elements 'm[key]'", order: 1 },
                            { slug: "find", title: "'find()' and checking existence", order: 2 },
                        ]
                    },
                    { slug: "lists", title: "Lists (intro)", order: 1, 
                        elements: [
                            { slug: "when-to-use", title: "When to use list vs vector (usually vector)", order: 0 },
                            { slug: "basics", title: "Basics of Lists", order: 1 },
                            { slug: "push-front", title: "Push Front", order: 2 },
                            { slug: "push-back", title: "Push Back", order: 3 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 7) io
            { slug: "io", title: "Input/Output", order: 7, 
                components: [
                    { slug: "console", title: "Standard I/O", order: 0, 
                        elements: [
                            { slug: "input", title: "Console Input 'cin'", order: 0 },
                            { slug: "output", title: "Console Output 'cout'", order: 1 },
                            { slug: "endl", title: "Formatting Output '\\n' vs 'endl'", order: 2 },
                            { slug: "cin-issues", title: "Common Issues with 'cin' (leftover newline)", order: 3 },
                            { slug: "getline", title: "getline(cin, str) (+ cin.ignore())", order: 4 },
                        ]
                    },
                    { slug: "file", title: "File I/O (intro)", order: 0, 
                        elements: [
                            { slug: "ofstream", title: "Write files (ofstream)", order: 0 },
                            { slug: "ifstream", title: "Read files (ifstream)", order: 1 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 8) libs-apis
            { slug: "libs-apis", title: "Libraries and APIs", order: 8, 
                components: [
                    { slug: "std", title: "Standard Libraries (STL)", order: 0, 
                        elements: [
                            { slug: "lib-iostream", title: "#include <iostream>", order: 0 },
                            { slug: "lib-string", title: "#include <string>", order: 1 },
                            { slug: "lib-vector", title: "#include <vector>", order: 2 },
                            { slug: "lib-iomanip", title: "#include <iomanip> (formatting)", order: 3 },
                            { slug: "lib-cmath", title: "#include <cmath>", order: 4 },
                            { slug: "lib-algorithm", title: "#include <algorithm>", order: 5 },
                            { slug: "lib-map", title: "#include <map> / <unordered_map>", order: 6 },
                            { slug: "lib-fstream", title: "#include <fstream> (file I/O)", order: 7 },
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
        langSlug: "cpp", level: "1", 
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
        langSlug: "cpp", level: "2", 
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
];
/*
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
/*
    { 
        langSlug: "cpp", level: "1", 
        modules: [
            //-------------------------------------------------------------------- 0) setup
            { slug: "setup", title: "Getting Started", order: 0, 
                components: [
                    { slug: "env", title: "", order: 0, 
                        elements: [
                            { slug: "ide", title: "", order: 0 },
                        ]
                    },
                    { slug: "program-structure", title: "", order: 0, 
                        elements: [
                            { slug: "hello-world", title: "", order: 0 },
                            { slug: "comment", title: "", order: 0 },
                        ]
                    },
                    { slug: "run-code", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                    { slug: "syntax-basics", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                    { slug: "punctuation", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                    { slug: "comments", title: "", order: 0, 
                        elements: [
                            { slug: "single-line", title: "", order: 0 },
                            { slug: "multi-line", title: "", order: 0 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 1) data-types
            { slug: "data-types", title: "", order: 0, 
                components: [
                    { slug: "primitive", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                    { slug: "type-modifiers", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                    { slug: "type-conversion", title: "", order: 0, 
                        elements: [
                            { slug: "implicit", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 2) vars-consts
            { slug: "vars-consts", title: "", order: 0, 
                components: [
                    { slug: "variable", title: "", order: 0, 
                        elements: [
                            { slug: "declare", title: "", order: 0 },
                            { slug: "assign", title: "", order: 0 },
                        ]
                    },
                    { slug: "scope", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                    { slug: "constant", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 3) ops
            { slug: "ops", title: "", order: 0, 
                components: [
                    { slug: "arithmetic", title: "", order: 0, 
                        elements: [
                            { slug: "plus", title: "", order: 0 },
                            { slug: "minus", title: "", order: 0 },
                            { slug: "times", title: "", order: 0 },
                            { slug: "divide", title: "", order: 0 },
                            { slug: "mod", title: "", order: 0 },
                        ]
                    },
                    { slug: "assignment", title: "", order: 0, 
                        elements: [
                            { slug: "assign", title: "", order: 0 },
                            { slug: "plus-assign", title: "", order: 0 },
                            { slug: "minus-assign", title: "", order: 0 },
                        ]
                    },
                    { slug: "incr-decr", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                    { slug: "comparison", title: "", order: 0, 
                        elements: [
                            { slug: "greater-than", title: "", order: 0 },
                            { slug: "less-than", title: "", order: 0 },
                            { slug: "greater-equal", title: "", order: 0 },
                            { slug: "less-equal", title: "", order: 0 },
                        ]
                    },
                    { slug: "logical", title: "", order: 0, 
                        elements: [
                            { slug: "and", title: "", order: 0 },
                            { slug: "or", title: "", order: 0 },
                            { slug: "not", title: "", order: 0 },
                        ]
                    },
                    { slug: "bitwise", title: "", order: 0, 
                        elements: [
                            { slug: "bit-and", title: "", order: 0 },
                            { slug: "bit-or", title: "", order: 0 },
                            { slug: "bit-xor", title: "", order: 0 },
                            { slug: "shift", title: "", order: 0 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 4) control-flow
            { slug: "control-flow", title: "", order: 0, 
                components: [
                    { slug: "conditional-statements", title: "", order: 0, 
                        elements: [
                            { slug: "if-statement", title: "", order: 0 },
                            { slug: "else-statement", title: "", order: 0 },
                            { slug: "else-if-statement", title: "", order: 0 },
                            { slug: "switch-statement", title: "", order: 0 },
                        ]
                    },
                    { slug: "loops", title: "", order: 0, 
                        elements: [
                            { slug: "for-loop", title: "", order: 0 },
                            { slug: "while-loop", title: "", order: 0 },
                            { slug: "do-while-loop", title: "", order: 0 },
                        ]
                    },
                    { slug: "control-statements", title: "", order: 0, 
                        elements: [
                            { slug: "break-statement", title: "", order: 0 },
                            { slug: "continue-statement", title: "", order: 0 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 5) fncs
            { slug: "fncs", title: "", order: 0, 
                components: [
                    { slug: "basics", title: "", order: 0, 
                        elements: [
                            { slug: "defn", title: "", order: 0 },
                            { slug: "params-args", title: "", order: 0 },
                            { slug: "return-values", title: "", order: 0 },
                            { slug: "scope", title: "", order: 0 },
                        ]
                    },
                    { slug: "pass-data", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 6) collections
            { slug: "", title: "", order: 0, 
                components: [
                    { slug: "arrays", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                    { slug: "vectors", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                    { slug: "maps", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                    { slug: "lists", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                    { slug: "strings", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 7) io
            { slug: "io", title: "", order: 0, 
                components: [
                    { slug: "console", title: "", order: 0, 
                        elements: [
                            { slug: "input", title: "", order: 0 },
                            { slug: "output", title: "", order: 0 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 8) libs-apis
            { slug: "libs-apis", title: "", order: 0, 
                components: [
                    { slug: "atd", title: "", order: 0, 
                        elements: [
                            { slug: "", title: "", order: 0 },
                            { slug: "", title: "", order: 0 },
                        ]
                    },
                ]
            },
            //-------------------------------------------------------------------- 9) memory-basics
            { slug: "memory-basics", title: "", order: 0, 
                components: [
                    { slug: "refs", title: "", order: 0, 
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