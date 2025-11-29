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
import { Container, Row, Col, Button, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const LANG_ITEMS = [
    { code: 'cpp', name: 'C++' },
    { code: 'java', name: 'Java' },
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
      {/*-------------------------------------------------------------------------*/}
      {/* R1: main content */}
      {/*-------------------------------------------------------------------------*/}
      <Row>
        {/*------------------------------------------------------*/}
        {/* R1_C1: introduction*/}
        {/*------------------------------------------------------*/}
        <Col>
          {/*-------------------------------------*/}
          {/* r1 */}
          {/*-------------------------------------*/}
          <Row><Col>
            <h1>Hello, World!</h1>
          </Col></Row>
          {/*-------------------------------------*/}
          {/* r2 */}
          {/*-------------------------------------*/}
          <Row>
            <Col>
              <p>But since we're friends now, you can just call me CiB (short for Coding Buddy) (; 
                <br/>bc from now on, CiB is here for you and only you (promise)!!
              </p>
            </Col>
            <Col>
                <p>**insert pic of CiB here**</p>
            </Col>
          </Row>
          {/*-------------------------------------*/}
          {/* r3 */}
          {/*-------------------------------------*/}
          <Row><Col>
            <h6>Some things CiB can help with:</h6>
            <ul>
              <li>coding (giving helpful tips and resources)</li>
              <li>learning a new language (with good advice and examples)</li>
            </ul>
          </Col></Row>
          {/*-------------------------------------*/}
          {/* r4 */}
          {/*-------------------------------------*/}
          <Row><Col>
            <h6>Languages CiB has great knowledge of!</h6>
          </Col></Row>
          {/*-------------------------------------*/}
          {/* r5 */}
          {/*-------------------------------------*/}
          <Row>
            <Col>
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
                </Row>
            </Col>
            <Col>
              <p>
                If we become good enough friends, maybe you can help CiB learn more languages (:
              </p>
            </Col>
          </Row>
          {/*-------------------------------------*/}
          {/* r6 */}
          {/*-------------------------------------*/}
          <Row><Col>
            <p>
              CiB hopes to be there to help you accomplish those big brain moments!
            </p>
          </Col></Row>
        </Col>
        {/*------------------------------------------------------*/}
        {/* R1_C2: main components */}
        {/*------------------------------------------------------*/}
        <Col>
          {/*-------------------------------------*/}
          {/* r1 */}
          {/*-------------------------------------*/}
          <Row>
            <Col>
              <p>**insert comparison pic**</p>
            </Col>
            <Col>
              <Row><Col>
                <h4>Language Comparisons</h4> 
              </Col></Row>
              <Row>
                <Col>
                  <p>some quick info about language comparisons</p>
                </Col>
                <Col>
                  <Button
                    as={Link} to="/compare"
                    variant="outline-light"
                  >
                    Learn More
                  </Button>
                </Col>
              </Row>  
            </Col>
          </Row>
          {/*-------------------------------------*/}
          {/* r2 */}
          {/*-------------------------------------*/}
          <Row>
            <Col>
              <Row><Col>
                <h4>Quick References</h4>
              </Col></Row>
              <Row>
                <Col>
                  <Button
                    as={Link} to="/lang/all/quick-ref"
                    variant="outline-light"
                  >
                    Learn More
                  </Button>
                </Col>
                <Col>
                  <p>quick info about quick references</p>
                </Col>
              </Row>
            </Col>
            <Col>
              <p>**insert quick reference pic**</p>
            </Col>
          </Row>
          {/*-------------------------------------*/}
          {/* r3 */}
          {/*-------------------------------------*/}
          <Row>
            <Col>
              <p>**insert forum pic**</p>
            </Col>
            <Col>
              <Row><Col>
                <h4>Forum</h4> 
              </Col></Row>
              <Row>
                <Col>
                  <p>some quick info about forum</p>
                </Col>
                <Col>
                  <Button
                    as={Link} to="/forum"
                    variant="outline-light"
                  >
                    Learn More
                  </Button>
                </Col>
              </Row>  
            </Col>
          </Row>
        </Col>
      </Row>
      {/*-------------------------------------------------------------------------*/}
      {/* R2: send a request */}
      {/*-------------------------------------------------------------------------*/}
      <Row>
        {/*------------------------------------------------------*/}
        {/* R2_C1 */}
        {/*------------------------------------------------------*/}
        <Col>
          {/*-------------------------------------*/}
          {/* r1 */}
          {/*-------------------------------------*/}
          <Row><Col>
            <h4>Send a Request:</h4>
            <p>
              Know of ways to make CiB better?
              <br/>CiB aims to be your best buddy so pls don't keep any secrets {'):<'}
            </p>
          </Col></Row>
          {/*-------------------------------------*/}
          {/* r2 */}
          {/*-------------------------------------*/}
          <Row>
            <Form>
              <Form.Group
                as={Col}
                controlId='cib-reqForm'
              >
                <Form.Control
                  as='textarea'
                  rows={3}
                  placeholder='Type your request here...'
                />
                <Button
                  type='submit'
                  variant='outline-light'
                  disabled
                >
                  Send
                </Button>
              </Form.Group>
            </Form>
          </Row>
        </Col>
        {/*------------------------------------------------------*/}
        {/* R2_C2:  */}
        {/*------------------------------------------------------*/}
        <Col>
          {/*-------------------------------------*/}
          {/* r1 */}
          {/*-------------------------------------*/}
          <Row><Col>
            <p>**insert inspiring quote**</p>
          </Col></Row>
          {/*-------------------------------------*/}
          {/* r2 */}
          {/*-------------------------------------*/}
          <Row><Col>
            <p>**insert cool CS pic**</p>
          </Col></Row>
        </Col>
      </Row>
      {/*-------------------------------------------------------------------------*/}
      {/* R3 */}
      {/*-------------------------------------------------------------------------*/}
      <Row>
        {/*------------------------------------------------------*/}
        {/* R3_C1:  */}
        {/*------------------------------------------------------*/}
        <Col>
          {/*-------------------------------------*/}
          {/* r1 */}
          {/*-------------------------------------*/}
          <Row><Col>
            <p>**insert inspiring quote**</p>
          </Col></Row>
          {/*-------------------------------------*/}
          {/* r2 */}
          {/*-------------------------------------*/}
          <Row><Col>
            <p>**insert cool CS pic**</p>
          </Col></Row>
        </Col>
        {/*------------------------------------------------------*/}
        {/* R3_C2:  */}
        {/*------------------------------------------------------*/}
        <Col>
          {/*-------------------------------------*/}
          {/* r1 */}
          {/*-------------------------------------*/}
          <Row><Col>
            <h4>About Me (The Creator):</h4>
          </Col></Row>
          {/*-------------------------------------*/}
          {/* r2 */}
          {/*-------------------------------------*/}
          <Row>
            <Col>
              <p>**paragraph 1/2**</p>
            </Col>
            <Col>
              <p>**insert pic of myself**</p>
            </Col>
          </Row>
          {/*-------------------------------------*/}
          {/* r3 */}
          {/*-------------------------------------*/}
          <Row>
            <Col>
              <p>**links to socials**</p>
            </Col>
            <Col>
              <p>**paragraph 2/2**</p>
            </Col>
          </Row>
        </Col>
      </Row>
      {/*-------------------------------------------------------------------------*/}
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