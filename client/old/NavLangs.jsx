/*===========================================================================
  File: ./client/src/components/Header/NavLangs.js
  -------------------------------------------------------------------------
  Desc: Languages menu navigation bar
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------------
// Imports:
//------------------------------------------------------------------
import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Navbar, Nav, Container, Row, Col, Form, Button, ButtonGroup, Dropdown, } from 'react-bootstrap';
const LANG_ITEMS = [
    { code: 'cpp', name: 'C++' },
    { code: 'js', name: 'JavaScript' },
    { code: 'py', name: 'Python' },
];
//------------------------------------------------------------------
// [MAIN] NavLanguages(): 
//------------------------------------------------------------------
function NavLanguages() {

  return (
    <Navbar
        collapseOnSelect
        bg="dark"
        expand="lg"
        sticky="top"
    >
        <Container fluid>
            <Navbar.Toggle aria-controls="lang-navbar-nav" />
            <Navbar.Collapse id="lang-navbar-nav">
                <Nav
                    className="justify-content-end flex-grow-1 pe-3"
                >
                    <Row>
                        {LANG_ITEMS.map((lang) => (
                        <Col
                            key={lang.code}
                            md="auto"
                            className="mx-2"
                        >
                            <Dropdown as={ButtonGroup} key={lang.name}>
                                <Button 
                                    as={NavLink} to={`/lang/${lang.code}/overview`}
                                >
                                    {lang.name}
                                </Button>
                                <Dropdown.Toggle split id={`dropdown-split-${lang.code}`} />
                                <Dropdown.Menu>
                                    <Dropdown.Item
                                        as={NavLink} to={`/lang/${lang.code}/quick-ref`}
                                        disabled
                                    >
                                        Quick Reference
                                    </Dropdown.Item>
                                    <Dropdown.Item
                                        as={NavLink} to={`/lang/${lang.code}/quizzes`}
                                        disabled
                                    >
                                        Quizzes
                                    </Dropdown.Item>
                                    <Dropdown.Divider />
                                    <Dropdown.Item
                                        as={NavLink} to={`/lang/resources/#${lang.code}`}
                                    >
                                        Resources
                                    </Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </Col>
                        ))}
                        <Col md='auto'>
                            <Nav.Link 
                                as={Link} to="/projects" 
                                disabled
                            >
                                Projects
                            </Nav.Link>
                        </Col>
                        <Col md='auto'>
                            <Nav.Link 
                                as={Link} to="/forum" 
                                disabled
                            >
                                Forum
                            </Nav.Link>
                        </Col>
                        <Col md='auto'>
                            <Nav.Link 
                                as={Link} to="/compare" 
                            >
                                Compare Languages
                            </Nav.Link>
                        </Col>
                    </Row>
                </Nav>
            </Navbar.Collapse>
        </Container>

    </Navbar>
  );
};

//------------------------------------------------------------------
// Export NavLanguages():
//------------------------------------------------------------------
export default NavLanguages;
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 
const langs = [
    { name: 'C++', value: 'cpp', variant: 'outline-warning'},
    { name: 'Python', value: 'py', variant: 'outline-primary'},
    { name: 'Java', value: 'java', variant: 'outline-secondary'},
    { name: 'JavaScript', value: 'js', variant: 'outline-dark'},
];
<Form.Select aria-label='Primary language selection'>
                <option>Select a Primary Language:</option>
                <option value='1'>C++</option>
                <option value='2'>Python</option>
                <option value='3'>Java</option>
                <option value='4'>JavaScript</option>
            </Form.Select>
<Dropdown.Item
                                            as={NavLink}
                                            to={`/languages/projects`}
                                            disabled
                                        >
                                            Projects
                                        </Dropdown.Item>
                                        <Dropdown.Divider />
                        <Col md='auto'>
                            <Button
                                as={NavLink}
                                to='/lang/all/forum'
                                variant='outline-light'
                                className='me-2'
                            >
                                Forum
                            </Button>
                        </Col>
*/