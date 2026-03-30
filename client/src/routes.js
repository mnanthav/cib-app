/*===========================================================================
  File: ./client/src/routes.js
  -------------------------------------------------------------------------
  Desc: 
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------- IMPORTS
import Homepage from './pages/Home';
//----------
import LanguageLayout from './pages/Languages/LangLayout';
//----------
import Comparison from './pages/Comparisons';
import Resources from './pages/Resources';
//------------------------------------------------------------- ROUTES
// { path: '/', element: < /> },
const routes = [
    { path: '/', element: <Homepage /> },
    //--------------------------------- static language routes
    { path: '/languages/cpp', element: <LanguageLayout langSlug="cpp" /> },
    { path: '/languages/js', element: <LanguageLayout langSlug="js" /> },
    { path: '/languages/py', element: <LanguageLayout langSlug="py" /> },
    //--------------------------------- comparison pages
    {
        path: '/compare', element: <Comparison />
    },
    
    //--------------------------------- resources page
    {
        path: '/resources', element: <Resources />
    },
    //----------
];
//------------------------------------------------------------- EXPORT routes[]
export default routes;
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */
//--------------------------------- dynamic language routes
    // { path: "/languages/:langSlug", element: <LanguageLayout /> },
/* 
    //----------
    {
        path: '/', component: < />
    },
*/