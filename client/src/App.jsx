/*===========================================================================
  File: ./client/src/App.jsx
  -------------------------------------------------------------------------
  Desc: 
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------------
// Imports:
//------------------------------------------------------------------
import React from 'react';
import {
  BrowserRouter as Router, Route, Routes
} from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import routes from './routes';

//------------------------------------------------------------------
// [Main] App() component: 
//------------------------------------------------------------------
function App() {
  return (
    <Router>
      <Header />
      <div>
        <Routes>
          {routes.map((route, index) => (
            <Route 
              key={index}
              path={route.path}
              element={route.component}
              exact={route.exact}
            />
          ))}
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}
//------------------------------------------------------------------
// Export App():
//------------------------------------------------------------------
export default App;
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 
<div className="App">
      <header className="App-header">
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
*/
