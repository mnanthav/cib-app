/*===========================================================================
  File: ./client/src/pages/Home/index.jsx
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
  Button, 
} from 'react-bootstrap';
import { Link } from 'react-router-dom';
import FeatureCards from './FeatCards';
import AboutMe from './About';
import RequestForm from './ReqForm';

const LANG_ITEMS = [
    { code: 'cpp', name: 'C++' },
    { code: 'js', name: 'JavaScript' },
    { code: 'py', name: 'Python' },
];
//------------------------------------------------------------------
// Main component: 
// {/*  */}
// {/*------------------------------------------------------*/}
// {/*-------------------------------------*/}
//------------------------------------------------------------------
function Homepage() {

  return (
    <Container fluid className="text-light bg-dark py-5">
      {/*------------------------------------------------------- R1: main content */}
      <Row>
        <h1>Hello, World!</h1>
        {/*-------------------------------------------------- R1_C1: introduction */}
        <Col>
          {/*------------------------------------- introduce CiB */}
          <Row>
            <h4>Welcome to {`Code{ing} Buddy;`}</h4>
            <Col>
              <p>
                But you can call me {`C{i}B;`} bc from now on, {`C{i}B;`} is here for you and only you (promise)!! {`(;`}
              </p>
            </Col>
            <Col>
                <p>**insert pic of CiB here**</p>
            </Col>
            <p>
              Let's start our journey together towards becoming a coding master o7
            </p>
          </Row>
          {/*------------------------------------- programming languages */}
          <Row><Col>
              <h6>Programming languages {`C{i}B;`} has great knowledge of:</h6>
              <Row>
                {LANG_ITEMS.map((lang) => (
                  <Col
                    key={lang.code}
                    md="auto"
                    className="mx-2 my-1"
                  >
                    <Button
                      as={Link} to={`/lang/${lang.code}/overview`}
                      variant="outline-light"
                    >
                      {lang.name}
                    </Button>
                  </Col>
                ))}
                <p>
                  (psssst click on one to learn more about it!)
                  <br /> Maybe if we become really good friends, {`C{i}B;`} might learn more languages (-:
                </p>
              </Row>
          </Col></Row>
          {/*------------------------------------- ending sentence */}
          <Row><Col>
              <p>
                {`C{i}B;`} hopes to be there to help you accomplish those big brain moments!
              </p>
          </Col></Row>
        </Col>
        {/*-------------------------------------------------- R1_C2: main features */}
        <FeatureCards />
      </Row>
      {/*------------------------------------------------------- R2: about me + send a request */}
      <Row>
        <Col/>
        <RequestForm />
        <Col/>
      </Row>
      <Row className="mt-4">
        <AboutMe />
      </Row>
    </Container>
  );
};

//------------------------------------------------------------------
// Export:
//------------------------------------------------------------------
export default Homepage;
//===========================================================================

//-----------------------------
// 

/*  */

/* 
<Row>

        <Col>
          <Row><Col><h4>Welcome to Code{`{ing}`} Buddy; (:</h4></Col></Row>
          <Row>
            <Col>
            <p>
              But since we're friends now, you can call me CiB (short for Coding Buddy)
              <br/>bc now CiB is here for you and only you (promise)!!
            </p>
            <p>
              <strong>Some things CiB can help with:</strong>
              <ul>
                <li>coding (give helpful tips and resources)</li>
                <li>learning a new language (comparing features = easy understanding)</li>
              </ul>
            </p>
          </Col>
          <Col><p>**insert pic of CiB here**</p></Col>
        </Row>
        <Row><Col><h6>Languages (CiB has great knowledge of these):</h6></Col></Row>
        <Row>
          <Col className="d-flex justify-content-center gap-2">
            {['C++', 'Java', 'JavaScript', 'Python'].map((lang) => (
              <Button key={lang} variant="outline-light">{lang}</Button>
            ))}
          </Col>
          <Col>
            <p>
              Maybe if we become really good friends, CiB might learn more languages (;
            </p>
          </Col>
        </Row>
        <Row><Col><p>CiB hopes to be there to help you accomplish those big brain moments!</p></Col></Row>

        </Col>

        <Col>
          <Row>
            <Col><p>**insert comparison pic**</p></Col>
            <Col>
              <h4>Language Comparisons</h4>
            </Col>
          </Row>
          <Row>
            <Col>
              <h4>Quick References</h4>
            </Col>
            <Col><p>**insert quick reference pic**</p></Col>
          </Row>
          <Row>
            <Col><p>**insert forum pic**</p></Col>
            <Col>
              <h4>Forum</h4>
            </Col>
          </Row>
        </Col>
      </Row>
      <Row>
        <Col>
          <h4>Send a Request</h4>
        </Col>
      </Row>
*/