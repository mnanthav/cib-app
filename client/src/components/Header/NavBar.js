
/*===========================================================================
  File: ./client/src/components/Header/NavBar.js
  -------------------------------------------------------------------------
  Desc: Navigation Bar
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------------
// Imports:
//------------------------------------------------------------------
import React from 'react';
import { useState, useEffect } from 'react';
import { useNavigate, NavLink, useLocation } from 'react-router-dom';
import { Navbar, Nav, Container, Row, Col, Button, ButtonGroup, Dropdown } from 'react-bootstrap';

import SearchBar from './Search';
import ThemeToggleBtn from './ThemeBtn';
//------------------------------------------------------------------
// [MAIN] NavigationBar(): 
//------------------------------------------------------------------
function NavigationBar() {

  return (
    <>
    <Navbar
        collapseOnSelect
        expand='lg'
        sticky='top'
    >
        <Container fluid>
            <Navbar.Brand
                as={NavLink}
                to='/'
            >
                Code{`{ing}`} Buddy;
            </Navbar.Brand>
            <Navbar.Toggle aria-controls='main-navbar-nav' />
            <Navbar.Collapse id='main-navbar-nav'>
                <Nav
                    className='justify-content-end flex-grow-1 pe-3'
                >
                    <Row>
                        <Col md='auto'>
                            <Button
                                as={NavLink}
                                to='/about'
                                variant='outline-light'
                                className='me-2'
                            >
                                About Me & C{`{i}`}B;
                            </Button>
                        </Col>
                        <Col md='auto'>
                            <SearchBar />
                        </Col>
                        <Col md='auto'>
                            <ThemeToggleBtn />
                        </Col>
                        <Col md='auto'>
                            <Button
                                as={NavLink}
                                to='/user/login'
                                variant='outline-light'
                                className='me-2'
                            >
                                Login
                            </Button>
                        </Col>
                    </Row>
                </Nav>
            </Navbar.Collapse>
        </Container>
    </Navbar>

    </>
  );
};

//------------------------------------------------------------------
// Export NavigationBar():
//------------------------------------------------------------------
export default NavigationBar;
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/