/*===========================================================================
  File: ./client/src/data/quickReferences.js
  -------------------------------------------------------------------------
  Desc: Mock data for quick references
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/

const quickReferences = {
    cpp: {
        variables: { syntax: 'int x = 0;', note: 'static typing' },
        loop: { syntax: 'for (int i = 0; i < n; i++) { }', note: 'classic for' }
    },
    java: {
        variables: { syntax: "int x = 0;", note: "class-based" },
        loop: { syntax: "for (int i = 0; i < n; i++) { }", note: "enhanced for" }
    },
    js: {
        variables: { syntax: "let x = 0;", note: "let/const/var" },
        loop: { syntax: "for (let i = 0; i < n; i++) { }", note: "for..of/for..in" }
    },
    py: {
        variables: { syntax: "x = 0", note: "dynamic typing" },
        loop: { syntax: "for i in range(n):", note: "iterables" }
    },
};

export { quickReferences };
//===========================================================================