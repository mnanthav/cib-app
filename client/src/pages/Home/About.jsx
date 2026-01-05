/*===========================================================================
  File: ./client/src/pages/Home/About.jsx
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
    Row,
    Col,
    Image,
    Accordion,
    Button,
} from 'react-bootstrap';
import selfPortrait from '../../assets/images/image_placeholder.jpg';
//------------------------------------------------------------- AboutMe()
function AboutMe() {

  return (
    <Col>
        <Row><Col>
            <h4>About Me (The Creator)</h4>
        </Col></Row>
        <Row>
            <Col>
                <Row><Col sm={10} md={8} lg={7}>
                    <Image src={selfPortrait} alt="Self Portrait" fluid roundedCircle />
                </Col></Row>
                <Row><Col>
                    <Accordion className="mt-3">
                    <Accordion.Item eventKey="0">
                        <Accordion.Header>Socials</Accordion.Header>
                        <Accordion.Body>
                            <Row><Col>
                                <Button
                                    as="a" href="https://github.com/mnanthav"
                                    target="_blank" rel="noopener noreferrer"
                                    variant="dark"
                                    className="mb-2"
                                >GitHub</Button>
                            </Col></Row>
                            <Row><Col>
                                <Button
                                    as="a" href="https://www.linkedin.com/in/mya-nanthavongdouangsy-83aa22379/"
                                    target="_blank" rel="noopener noreferrer"
                                    variant="dark"
                                    className="mb-2"
                                >LinkedIn</Button>
                            </Col></Row>
                        </Accordion.Body>
                    </Accordion.Item>
                </Accordion>
                </Col></Row>
            </Col>
            <Col>
                <Row><Col>
                    <p>
                        Hello! My name is Mya Nanthavongdouangsy, 
                        and I am the sole developer of {`'Code{ing} Buddy;'`}.
                        I am currently a computer science student and will graduate in May 2026. 
                        I have a passion for coding and enjoy helping others learn to code.
                    </p>
                </Col></Row>
                <Row><Col>
                    <p>
                        I created this platform to provide a friendly and supportive environment 
                        for learners of all levels. This project started off as a personal endeavor 
                        to enhance my skills but quickly grew into something more meaningful.
                        I wanted to give back to the coding community and create a useful tool for 
                        my own coding projects.
                    </p>
                </Col></Row>
                <Row><Col>
                    <p>
                        I hope you find {`'Code{ing} Buddy;'`} helpful for all your programming needs (provided I supplied the essential language info!)!
                        Feel free to reach out to me via my socials {`(:`} I'd be more than happy to connect with fellow programmers.
                    </p>
                </Col></Row>
            </Col>
        </Row>
    </Col>
  );
};
//------------------------------------------------------------- EXPORT AboutMe() 
export default AboutMe;
//===========================================================================
//-----------------------------
// {`'Code{ing} Buddy;'`}
// {/*  */}
/*  */
/* 
                    Helloooo! My name is Mya Nanthavongdouangsy. I'm the sole developer for {`'Code{ing} Buddy;'`}.
                    I'm a computer science student (graduating May 2026) with a passion for coding and helping others learn to code.
                    I created this platform to provide a friendly and supportive environment for learners of all levels.
                    This project was created as a personal endeavor to enhance my skills, give back to the coding community, and to create a tool that I could use as well, while coding.
                    I hope you find {`'Code{ing} Buddy;'`} helpful with your programming projects! Feel free to reach out to me via my socials.
*/