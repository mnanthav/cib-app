/*======================================================================================
  PATH: ./client/src/components/Header/
  -> FILE: index.js
  -------------------------------------------------
  DESCRIPTION: 
======================================================================================*/

//======================================================================================
//---------------------------------------------------------------------------- [IMPORTS]
import React from 'react';
import { 
  Navbar,
  Nav,
  Container, 
  Row, 
  Col,
  Dropdown,
  ButtonGroup,
  Button,
} from 'react-bootstrap';
import { NavLink, Link } from 'react-router-dom';
import SearchBar from './Search';
import SetThemeMode from './SetTheme';

//import MainNavigation from './MainNav';
//import LanguageNavigation from './LangNav';

//================================================================================
//-------------------------------------------------------------------- [CONSTANTS]
const LANGS = [
    { name: "C++", code: "cpp", variant: "outline-warning" },
    { name: "JavaScript", code: "js", variant: "outline-light" },
    { name: "Python", code: "py", variant: "outline-info" },
    { name: "Java", code: "java", variant: "outline-danger" },
];

//======================================================================================
//------------------------------------------------------------------------------- [MAIN]
function Header() {
  return (
    <Navbar
      collapseOnSelect 
      bg="dark" variant="dark"
      expand="lg" 
      sticky="top"
      className="py-3 border-bottom border-secondary"
    >
      <Container fluid className="d-flex flex-column">
        <div className="w-100">
          <Row className="align-items-center g-2">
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
              <Col 
                xs="auto"
                className="d-none d-lg-flex align-items-center gap-2"
              >
                <SetThemeMode />
                <Nav.Link
                  as={Link} to="/auth/login"
                  className="px-2"
                  disabled
                >Login/Register</Nav.Link>
              </Col>
          </Row>
          {/*----------------------------------- COLLAPSE: mobile versions of controls */}
          <Navbar.Collapse id="cib-navbar-nav" className="mt-3">
            {/*----------------------------------- Mobile-only => search + theme + auth */}
            <div
              className="d-lg-none mb-3"
            >
              <Row
                className="g-2 align-items-center d-flex justify-content-end"
              >
                <Col xs={12}>
                  <SearchBar />
                </Col>
                <Col xs="auto">
                  <SetThemeMode />
                </Col>
                <Col xs="auto">
                  <Nav.Link
                    as={Link} to="/auth/login"
                    className="px-2"
                    disabled
                  >
                    Login/Register
                  </Nav.Link>
                </Col>
              </Row>
            </div>
            {/*----------------------------------- ROW 2: Language buttons/dropdowns */}
            <Nav className="w-100">
              <Row
                className="g-2 w-100 d-flex align-items-center justify-content-end"
              >
                {LANGS.map((lang) => (
                  <Col key={lang.code} xs={12} sm="auto">
                    <Dropdown as={ButtonGroup} className="w-100">
                      <Button
                        as={NavLink} 
                        to={`/lang/${lang.code}/overview`}
                        variant={lang.variant}
                        className="w-100"
                      >
                        {lang.name}
                      </Button>
                      <Dropdown.Toggle 
                        split 
                        id={`dropdown-split-${lang.code}`} 
                        variant={lang.variant}
                      />
                      <Dropdown.Menu>
                        <Dropdown.Item 
                          as={NavLink} 
                          to={`/lang/${lang.code}/quick-ref`}
                        >
                          Quick Reference
                        </Dropdown.Item>
                        <Dropdown.Item
                          as={NavLink} 
                          to={`/lang/${lang.code}/quizzes`}
                          disabled
                        >
                          Quizzes
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </Col>
                ))}
                <Col xs={12} sm="auto">
                  <Nav.Link
                    as={Link} 
                    to="/projects"
                    className="px-2"
                    disabled
                  >
                    Projects
                  </Nav.Link>
                </Col>
                <Col xs={12} sm="auto">
                  <Nav.Link
                    as={Link} 
                    to="/forum"
                    className="px-2"
                    disabled
                  >
                    Forum
                  </Nav.Link>
                </Col>
                {/**--------------------------------- comparisons */}
                <Col xs={12} sm="auto">
                  <Nav.Link
                    as={Link} 
                    to="/compare"
                    className="px-2"
                  >
                    Compare Languages
                  </Nav.Link>
                </Col>
                {/**--------------------------------- translations */}
                <Col xs={12} sm="auto">
                    <Nav.Link
                        as={NavLink} 
                        to="/translate"
                        className="px-2"
                    >
                        Translate Code
                    </Nav.Link>
                </Col>
              </Row>
            </Nav>
          </Navbar.Collapse>
        </div>
      </Container>
    </Navbar>
  );
};

//======================================================================================
//----------------------------------------------------------------------------- [EXPORT]
export default Header;

//===========================================================================

//-----------------------------
// {/*-----------------------------------  */}

// {/*  */}

/*  */

/* 
          <Navbar.Toggle aria-controls="cib-navbar-nav"/>
          <Navbar.Collapse id="cib-navbar-nav">
            <Nav
              className="justify-content-end flex-grow-1 pe-3"
            >
              <Row className="d-flex align-items-center g-2 w-100 justify-content-end">
                <Col md={6}>
                  <SearchBar />
                </Col>
                <Col md="auto">
                  <SetThemeMode />
                </Col>
                <Col md="auto" className="ms-2">
                  <Nav.Link 
                    as={Link} to="/login"
                    disabled
                  >
                    Login/Register
                  </Nav.Link>
                </Col>
              </Row>
            </Nav>
            <Nav>
              <Row>
                {LANGS.map((lang, idx) => (
                  <Col
                    key={idx}
                    md="auto"
                    className="mx-2"
                  >
                    <Dropdown as={ButtonGroup} key={lang.code}>
                      <Button
                        as={NavLink} to={`/lang/${lang.code}/overview`}
                        variant={lang.variant}
                      >
                        {lang.name}
                      </Button>
                      <Dropdown.Toggle split id={`dropdown-split-${lang.code}`} variant={lang.variant}/>
                      <Dropdown.Menu>
                        <Dropdown.Item
                          as={NavLink} to={`/lang/${lang.code}/quick-ref`}
                        >
                          Quick Reference
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </Col>
                ))}
              </Row>
            </Nav>
          </Navbar.Collapse>
--------------------------------------------------
<Container fluid>
      <Row><Col>
          <NavigationBar />
      </Col></Row>
      <Row><Col>
          <NavLanguages />
      </Col></Row>
    </Container>
*/