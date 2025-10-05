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
import { NavLink } from 'react-router-dom';
import { Navbar, Nav, Container, Row, Col, Form, Button, ButtonGroup, Dropdown, } from 'react-bootstrap';

const langs = [
    { name: 'C++', value: 'cpp', variant: 'outline-warning'},
    { name: 'Python', value: 'py', variant: 'outline-primary'},
    { name: 'Java', value: 'java', variant: 'outline-secondary'},
    { name: 'JavaScript', value: 'js', variant: 'outline-dark'},
];
//------------------------------------------------------------------
// [MAIN] NavLanguages(): 
//------------------------------------------------------------------
function NavLanguages() {

  return (
    <Navbar
        collapseOnSelect
        expand='lg'
        sticky='top'
    >
        <Container fluid>
            <Navbar.Toggle aria-controls='lang-navbar-nav' />
            <Navbar.Collapse id='lang-navbar-nav'>
                <Nav
                    className='justify-content-end flex-grow-1 pe-3'
                >
                    <Row>
                        <Col md='auto' className='mx-2'>
                            <Button
                        as={NavLink}
                        to='/lang/all'
                        variant='outline-success'
                    >
                        All Languages
                    </Button>
                        </Col>
                        {langs.map((lang) => (
                            <Col
                                key={lang.value}
                                md='auto'
                                className='mx-2'
                            >
                                <Dropdown
                                    as={ButtonGroup}
                                    key={lang.value}
                                >
                                    <Button
                                        variant={lang.variant}
                                        as={NavLink}
                                        to={`/lang/${lang.value}`}
                                    >
                                        {lang.name}
                                    </Button>
                                    <Dropdown.Toggle split variant={lang.variant} id={`dropdown-split-${lang.value}`} />
                                    <Dropdown.Menu>
                                        <Dropdown.Item
                                            as={NavLink}
                                            to={`/lang/${lang.value}/quick-refs`}
                                            disabled
                                        >
                                            Quick Refs
                                        </Dropdown.Item>
                                        <Dropdown.Divider />
                                        <Dropdown.Item
                                            as={NavLink}
                                            to={`/lang/${lang.value}/projs`}
                                            disabled
                                        >
                                            Projects
                                        </Dropdown.Item>
                                        <Dropdown.Divider />
                                        <Dropdown.Item
                                            as={NavLink}
                                            to={`/lang/${lang.value}/quizzes`}
                                            disabled
                                        >
                                            Quizzes
                                        </Dropdown.Item>
                                    </Dropdown.Menu>
                                </Dropdown>
                            </Col>
                        ))}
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
<Form.Select aria-label='Primary language selection'>
                <option>Select a Primary Language:</option>
                <option value='1'>C++</option>
                <option value='2'>Python</option>
                <option value='3'>Java</option>
                <option value='4'>JavaScript</option>
            </Form.Select>
*/