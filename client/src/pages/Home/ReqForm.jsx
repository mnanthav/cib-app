/*===========================================================================
  File: ./client/src/pages/Home/ReqForm.jsx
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
  Form,
  Button,
} from 'react-bootstrap';
//------------------------------------------------------------- ()
function RequestForm() {
  return (
    <Col>
      {/*-------------------------------------*/}
      <Row><Col>
          <h4>Send a Request:</h4>
          <p>
            Is <strong>{`C{i}B;`}</strong> missing something (or know of ways to make me better)?
            {`C{i}B;`} aims to be best buddy so pls don't keep any secrets bc friends tell friends {'):<'}
          </p>
      </Col></Row>
      {/*-------------------------------------*/}
      <Form>
        <Row>
          <Col>
            <Form.Group controlId="cib-reqForm">
              <Form.Control 
                as="textarea"
                rows={3}
                placeholder="Type your request here..."
              />
            </Form.Group>
          </Col>
          <Col xs="auto">
            <Button
              type="submit"
              variant="outline-success"
              className="mt-2"
              disabled
            >send it {`(:`}</Button>
          </Col>
        </Row>
      </Form>
      {/*-------------------------------------*/}
    </Col>
  );
};
//------------------------------------------------------------- EXPORT () 
export default RequestForm;
//===========================================================================
//-----------------------------
// 
// {/*  */}
/*  */
/* 

*/