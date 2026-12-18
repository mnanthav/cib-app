/*======================================================================================
  PATH: ./client/src/
  -> FILE: routes.js
  -------------------------------------------------
  DESCRIPTION: Central application navigation routes.
======================================================================================*/

//======================================================================================
//---------------------------------------------------------------------------- [IMPORTS]

//------------------------------------------------------- Home
import Homepage from './pages/Home';
// import About from './pages/About';

//------------------------------------------------------- Languages
import CplusPlus from './pages/Languages/Cpps';
// import Java from './pages/Languages/Javas';
import JavaScript from './pages/Languages/Jses';
import Python from './pages/Languages/Pys';

//------------------------------------------------------- Features
import Comparison from './pages/Comparisons';
import Resources from './pages/Resources';
import Translation from './pages/Translations';
import QuickReference from './pages/QuickRefs';

//======================================================================================
//------------------------------------------------------------------------------- [MAIN]
const routes = [
    //=========================================================== HOME
    {
        path: '/', component: <Homepage />,
        exact: true
    },

    //=========================================================== LANGUAGE OVERVIEWS

    //-------------------------------------------------- : C++
    {
        path: '/lang/cpp/overview', 
        component: <CplusPlus />
    },

    //-------------------------------------------------- : Java
    /*
    {
        path: '/lang/java/overview', 
        component: <Java />
    },
    */

    //-------------------------------------------------- : JavaScript
    {
        path: '/lang/js/overview', 
        component: <JavaScript />
    },

    //-------------------------------------------------- : Python
    {
        path: '/lang/py/overview', 
        component: <Python />
    },

    //=========================================================== FEATURES
    //-------------------------------------------------- : Comparisons
    {
        path: '/compare', 
        component: <Comparison />
    },

    //-------------------------------------------------- : Resources
    {
        path: '/resources', 
        component: <Resources />
    },

    //-------------------------------------------------- : Translation
    {
        path: '/translate', 
        component: <Translation />
    },

    //-------------------------------------------------- : Quick References
    {
        path: '/lang/:langSlug/quick-ref', 
        component: <QuickReference />
    },
];
//======================================================================================
//----------------------------------------------------------------------------- [EXPORT]
export default routes;

//======================================================================================
//------------------------------------------------------------------------------ [NOTES]
/** NOTES:  
----------------------------------------------------------------------------**/

/* 

    //=========================================================== 
    //-------------------------------------------------- : 
    {
        path: '/', 
        component: < />
    },

*/