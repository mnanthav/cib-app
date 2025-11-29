/*===========================================================================
  File: ./client/src/data/comparisonMock.js
  -------------------------------------------------------------------------
  Desc: Mock data for language comparisons
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
const comparisonTopics = [
    'variables',
    'loops',
    'functions'
];

const comparisonData = {
    variables: {
        cpp: { syntax: 'int x = 0;', note: 'static' },
        java: { syntax: 'int x = 0;', note: 'static, JVM' },
        js: { syntax: 'let x = 0;', note: 'dynamic' },
        py: { syntax: 'x = 0', note: 'dynamic' }
    },
    loops: {
        cpp: { syntax: 'for (int i = 0; i < n; i++) { }' },
        java: { syntax: 'for (int i = 0; i < n; i++) { }'  },
        js: { syntax: 'for (let i = 0; i < n; i++) { }'  },
        py: { syntax: 'for i in range(n):' }
    }, 
    functions: {
        cpp: { syntax: 'int add(int a, int b) { return a + b; }' },
        java: { syntax: 'int add(int a, int b) { return a + b; }'  },
        js: { syntax: 'const add = (a, b) => a + b;'  },
        py: { syntax: 'def add(a, b): return a + b' }
    }
};

export { comparisonTopics, comparisonData };
//===========================================================================