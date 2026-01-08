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
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import routes from './routes';
import Footer from './components/Footer';

//------------------------------------------------------------------
// [Main] App() component: 
//------------------------------------------------------------------
function App() {
  return (
    <div
      className="min-vh-100 d-flex flex-column"
      style={{ paddingBottom: "60px" }}
    >
      <Router>
        <Header />
        <main className="flex-grow-1">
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
        </main>
        <Footer />
      </Router>
    </div>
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

/* 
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
    </Router>
------------------------------------------------------
import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
    <Routes>
      <Route element={ <MainLayout /> }>
        {routes.map((route, index) => (
          <Route 
            key={index}
            path={route.path}
            element={route.component}
            exact={route.exact}
          />
        ))}
      </Route>
    </Routes>
---------------------------------------------------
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
*/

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
