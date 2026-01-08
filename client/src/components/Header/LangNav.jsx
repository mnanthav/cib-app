/*===========================================================================
  File: ./client/src/components/Header/LangNav.jsx
  ---------
  Created on: 
  -------------------------------------------------------------------------
  Desc: 
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------- IMPORTS
import React from 'react';
import {
  Col,
  Dropdown,
  ButtonGroup,
  Button,
} from 'react-bootstrap';
import { NavLink } from 'react-router-dom';

const LANGS = [
    { name: "C++", code: "cpp", variant: "outline-warning" },
    { name: "JavaScript", code: "js", variant: "outline-light" },
    { name: "Python", code: "py", variant: "outline-info" },
];
//------------------------------------------------------------- LanguageNavigation()
function LanguageNavigation() {

  return (
    <>
      {LANGS.map((lang) => (
        <Col
          key={lang.code}
          xs="auto"
          className="gap-2"
        >
          <Dropdown as={ButtonGroup} key={lang.name}>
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
              </Dropdown.Menu>
          </Dropdown>
        </Col>
      ))}
    </>
  );
};
//------------------------------------------------------------- EXPORT LanguageNavigation() 
export default LanguageNavigation;
//===========================================================================
//-----------------------------
// {/*-----------------------------------  */}
// {/*  */}
/*  */
/* 

*/