/*===========================================================================
  File: ./client/src/
  ---------
  Created on: 2026-01-04
  -------------------------------------------------------------------------
  Desc: 
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
/*======================================================================================
  PATH: ./client/src/pages/Home/
  -> FILE: FeatCards.jsx
  -------------------------------------------------
  DESCRIPTION: 
======================================================================================*/

//======================================================================================
//---------------------------------------------------------------------------- [IMPORTS]
import React from 'react';

import {
    Col,
    Row,
    Card,
    Nav,
    Tab,
    Button,
} from 'react-bootstrap';
import { Link } from 'react-router-dom';

//======================================================================================
//------------------------------------------------------------------------------- [MAIN]

/**---------------------------------------------------------------- FeatureCards():
 *  Description
----------------------------------------------------------------**/
function FeatureCards() {
    return (
        <Col>
            <Row><Col>
                <h4>What does {`C{i}B;`} have to offer?</h4>
                <p>
                    {`C{i}B;`} thinks these are cool and useful features to use while coding {`(:`}
                </p>
            </Col></Row>
            <Row><Col>
                <Tab.Container defaultActiveKey="feature1">
                    <Card className="mb-3">
                        {/*--------------------------------------------- HEADER*/}
                        <Card.Header>
                            <Nav variant="tabs">
                                <Nav.Item>
                                    <Nav.Link eventKey="feature1">Language Comparisons</Nav.Link>
                                </Nav.Item>
                                <Nav.Item>
                                    <Nav.Link eventKey="feature2">Quick References</Nav.Link>
                                </Nav.Item>
                                <Nav.Item>
                                    <Nav.Link eventKey="feature3">Forum</Nav.Link>
                                </Nav.Item>
                            </Nav>
                        </Card.Header>
                        {/*--------------------------------------------- BODY*/}
                        <Card.Body>
                            <Tab.Content>
                                {/*------------------------------ TAB: feature1*/}
                                <Tab.Pane eventKey="feature1">
                                    <Card.Title>
                                        Compare any two (provided) programming languages side-by-side!
                                    </Card.Title>

                                    <Card.Text>
                                        This feature lets you pick two programming languages and see
                                        how they differ in syntax, paradigms, use cases, and more.
                                        Perfect for those looking to learn a new language or understand
                                        the strengths and weaknesses of different languages!
                                    </Card.Text>

                                    <Button
                                        as={Link}
                                        to="/compare"
                                        variant="outline-primary"
                                    >
                                        Check it out!
                                    </Button>
                                </Tab.Pane>
                                {/*------------------------------ TAB: feature2*/}
                                <Tab.Pane eventKey="feature2">
                                    <Card.Title>
                                        Use {`C{i}B;`}'s comprehensive reference guides to quickly look up syntax and common functions!
                                    </Card.Title>

                                    <Card.Text>
                                        Whether you're a beginner or an experienced coder, having quick access
                                        to language references is invaluable. {`C{i}B;`} provides detailed
                                        reference guides for each supported programming language,
                                        covering syntax, data structures, libraries, and more.
                                    </Card.Text>

                                    <Button
                                        as={Link}
                                        to="/lang/cpp/quick-ref"
                                        variant="outline-primary"
                                    > {/** TODO: update later so no default language is selected */}
                                        Check it out!
                                    </Button>
                                </Tab.Pane>
                                {/*------------------------------ TAB: feature3*/}
                                <Tab.Pane eventKey="feature3">
                                    <Card.Title>
                                        Join the {`C{i}B;`} community forum to ask questions, share knowledge, and connect with fellow coders!
                                    </Card.Title>

                                    <Card.Text>
                                        CiB is working on a place where learners can ask questions,
                                        share ideas, and help each other become better programmers.
                                        Stay tuned! (;
                                    </Card.Text>

                                    <Button
                                        as={Link}
                                        to="/forum"
                                        variant="outline-primary"
                                        disabled
                                    >
                                        Coming Soon!
                                    </Button>
                                </Tab.Pane>
                                {/*------------------------------*/}
                            </Tab.Content>
                        </Card.Body>
                        {/*-------------------------------------*/}
                    </Card>
                </Tab.Container>
            </Col></Row>
        </Col>
    );
};
//------------------------------------------------- [MAIN] FeatureCards() -> END

//======================================================================================
//----------------------------------------------------------------------------- [EXPORT]
export default FeatureCards;
/**
 * The forum is a place where you can engage with other users,
   ask for help, share your projects, and discuss all things coding.
   It's a supportive environment designed to foster learning and collaboration.
 */
/* 
<Card className="mb-3">
      <Card.Header>
        <Nav variant="tabs" defaultActiveKey="#feature1">
          <Nav.Item>
            <Nav.Link href="#feature1">
              Language Comparisons
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link href="#feature2">
              Quick References
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link href="#feature3">
              Forum
            </Nav.Link>
          </Nav.Item>
        </Nav>
      </Card.Header>
      <Card.Body eventKey="#feature1">
        <Card.Title>
          lang compare card
        </Card.Title>
      </Card.Body>
      <Card.Body eventKey="#feature2">
        <Card.Title>quick references card</Card.Title>
      </Card.Body>
      <Card.Body eventKey="#feature3">
        <Card.Title>forum card</Card.Title>
      </Card.Body>
    </Card>
*/