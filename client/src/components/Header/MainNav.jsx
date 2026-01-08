/*===========================================================================
  File: ./client/src/components/Header/MainNav.jsx
  ---------
  Created on: 2026-01-05
  -------------------------------------------------------------------------
  Desc: 
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------- IMPORTS
import React from 'react';
import {
    Row,
    Col,
    Navbar,
    Nav,
} from 'react-bootstrap';
import { NavLink, Link } from 'react-router-dom';

import SearchBar from './Search';
import SetThemeMode from './SetTheme';

//------------------------------------------------------------- MainNavigation()
function MainNavigation() {
  return (
    <Row
        className="align-items-center g-2"
    >
        {/*----------------------------------- Logo/Brand */}
        <Col xs="auto">
            <Navbar.Brand 
                as={NavLink} to="/"
                //className="d-flex align-items-center gap-2 m-0"
            >
                <div style={{ width: 34, height: 34, borderRadius: 8, background: "#ddd"}} />
                <span className="fw-bold">{`Code{ing} Buddy;`}</span>
            </Navbar.Brand>
        </Col>
        {/*----------------------------------- Toggle (mobile) */}
        <Col xs="auto" className="ms-auto d-lg-none">
            <Navbar.Toggle aria-controls="cib-navbar-nav"/>
        </Col>
        {/*----------------------------------- Desktop right-side controls */}
        <Col className="d-none d-lg-block">
            <SearchBar />
        </Col>
        <Col xs="auto"
            className="d-none d-lg-flex align-items-center gap-2"
        >
            <SetThemeMode />
            <Nav.Link
            as={Link} to="/auth/login"
            className="px-2"
            disabled
            >
            Login/Register
            </Nav.Link>
        </Col>
    </Row>
  );
};
//------------------------------------------------------------- EXPORT MainNavigation()
export default MainNavigation;
//===========================================================================
//-----------------------------
// {/*-----------------------------------  */}
// {/*  */}
/*  */
/* 
        <Col>
            <SearchBar />
        </Col>
        <Col md="auto" className="d-flex align-items-center gap-2">
            <SetThemeMode />
            <Button size="md" variant="outline-dark" disabled>
                Login/Register
            </Button>
        </Col>
*/