/*===========================================================================
  File: ./client/src/data/languageOverview.js
  -------------------------------------------------------------------------
  Desc: Mock data for language overview pages
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------------
// Imports:
//------------------------------------------------------------------

//------------------------------------------------------------------
// [MAIN] (): 
//------------------------------------------------------------------
const languageOverview = {
    cpp: {
        name: 'C++',
        features: ['Compiled', 'OOP + RAII', "Manual memory (smart pointers)"],
        sample: `#include <iostream>\nint main() { std::cout << "Hello, world! from C++"; }`
    },
    java: {
        name: 'Java',
        features: ['Compiled to bytecode', 'OOP + Garbage Collection', 'Platform Independent'],
        sample: `public class HelloWorld {\n public static void main(String[] args) {\n  System.out.println("Hello, world! from Java");\n }\n}`
    },
    js: {
        name: 'JavaScript',
        features: ['Interpreted', 'Prototype-based OOP', 'Dynamic Typing'],
        sample: `console.log("Hello, world! from JavaScript");`
    },
    py: {
        name: 'Python',
        features: ['Interpreted', 'Multi-paradigm', 'Dynamic Typing'],
        sample: `print("Hello, world! from Python")`
    },
};

//------------------------------------------------------------------
// Export ():
//------------------------------------------------------------------
export default languageOverview;
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/