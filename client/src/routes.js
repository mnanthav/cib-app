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
import About from './pages/About';
//----------
import Languages from './pages/Langs';
import CplusPluses from './pages/Langs/Cpps';
import Pythons from './pages/Langs/Pys';
import Javas from './pages/Langs/Javas';
import JavaScripts from './pages/Langs/Jses';
//----------
import QuickReferences from './pages/QuickRefs';
//----------
import Comparisons from './pages/Compares';
//----------
import Users from './pages/Users';
//----------
import Forum from './pages/Forum';
//------------------------------------------------------------------
// Main component: 
//------------------------------------------------------------------
const routes = [
    {
        path: '/', component: <Homepage />,
        exact: true
    },
    {
        path: '/about', component: <About />
    },
    //----------
    {
        path: '/lang/all', component: <Languages />
    },
    {
        path: '/lang/cpp', component: <CplusPluses />
    },
    {
        path: '/lang/py', component: <Pythons />
    },
    {
        path: '/lang/java', component: <Javas />
    },
    {
        path: '/lang/js', component: <JavaScripts />
    },
    //----------
    {
        path: '/quick-ref/all', component: <QuickReferences />
    },
    //----------
    {
        path: '/compare/all', component: <Comparisons />
    },
    //----------
    {
        path: '/user/all', component: <Users />
    },
    //----------
    {
        path: '/forum/all', component: <Forum />
    },

]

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