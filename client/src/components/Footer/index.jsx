/*===========================================================================
  File: ./client/src/components/Footer/index.js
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
  Container,
  Row,
  Col,
} from 'react-bootstrap';

//------------------------------------------------------------------
// Main component: 
//------------------------------------------------------------------
function Footer() {
  return (
    <>
      <footer
        className="fixed-bottom mt-auto border-top border-secondary bg-dark text-light"
      >
        <Container fluid className="py-3">
          <Row className="align-items-center g-2">
            <Col xs="auto" className="d-flex align-items-center gap-3">
              <p>
                Icons by {" "}
                <a
                  href="https://icons8.com/"
                  target="_blank" rel="noreferrer"
                  className="text-light text-decoration-underline"
                  aria-label="Icons8"
                  title="Icons8"
                >Icons8</a>
              </p>
            </Col>
            <Col className="text-end">
              <div className="small opacity-75">
                Created by <span className="fw-semi-bold">Mya Nanthavongdouangsy</span>
              </div>
              <div className="small opacity-75">
                Senior Capstone Project 2026 • California State University, Fullerton
              </div>
              <div className="small opacity-75">
                Thank you to Dr. Bruce McKenzie and Dr. Lidia Morrison for making this project possible!
              </div>
            </Col>
          </Row>
        </Container>
      </footer>
    </>
  );
};

//------------------------------------------------------------------
// Export:
//------------------------------------------------------------------
export default Footer;
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/