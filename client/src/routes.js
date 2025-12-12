/*===========================================================================
  File: ./client/src/routes.js
  -------------------------------------------------------------------------
  Desc: 
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------------
// Imports:
//------------------------------------------------------------------
import Homepage from './pages/Home';
// import About from './pages/About';
//----------
import CplusPlus from './pages/Languages/Cpps';
// import Java from './pages/Languages/Javas';
import JavaScript from './pages/Languages/Jses';
import Python from './pages/Languages/Pys';
//----------
import Comparison from './pages/Comparisons';
import Resources from './pages/Resources';
//------------------------------------------------------------------
// Main component: 
//------------------------------------------------------------------
const routes = [
    {
        path: '/', component: <Homepage />,
        exact: true
    },
    //---------- language overview pages
    {
        path: '/lang/cpp/overview', component: <CplusPlus />
    },
    /*
    {
        path: '/lang/java/overview', component: <Java />
    },
    */
    {
        path: '/lang/js/overview', component: <JavaScript />
    },
    {
        path: '/lang/py/overview', component: <Python />
    },
    //---------- comparison pages
    {
        path: '/compare', component: <Comparison />
    },
    //---------- resources page
    {
        path: '/resources', component: <Resources />
    },
    //----------
];
//------------------------------------------------------------------
// Export:
//------------------------------------------------------------------
export default routes;
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 
    //----------
    {
        path: '/', component: < />
    },
*/