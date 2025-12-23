/*===========================================================================
  File: ./client/src/pages/Languages/OverviewTab.jsx
  Created on: 12-20-2025
  -------------------------------------------------------------------------
  Desc: 
  -------------------------------------------------------------------------
  Packages: 
===========================================================================*/
//------------------------------------------------------------------
//------------------------------------------------------------- IMPORTS
//------------------------------------------------------------------
import React from 'react';
import {
    Container,
    Row,
    Col,
    Accordion
} from 'react-bootstrap';

//------------------------------------------------------------------
//------------------------------------------------------------- MAIN (): 
//------------------------------------------------------------------
function OverviewTab(
    { langData }
) {
    const features = langData?.features ?? [];
    const highlights = langData?.highlights ?? [];
    const paradigms = langData?.paradigms ?? [];
    const useCases = langData?.useCases ?? [];

    if (!features.length) {
        return (
            <Container fluid>
                <Row><Col>
                    <p>No features available for this language ):</p>
                </Col></Row>
            </Container>
        );
    }
    
    return (
        <Container fluid>
            <Row>
                <Col sm={8}>
                    {features.map((feat, fidx) => {
                        const isFeatOdd = fidx % 2 === 0;
                        const hidx = Math.floor(fidx / 2);
                        const hgl = isFeatOdd ? highlights[hidx] : null;

                        return (
                            <Row key={`${feat?.title ?? 'feature'}-${fidx}`} className="mb-4">
                                {isFeatOdd ? (
                                    <>
                                        <Col>
                                            <h4>{feat?.title}</h4>
                                            <p>{feat?.desc}</p>
                                        </Col>
                                        {hgl ? (
                                            <Col>
                                                <h6>{hgl?.title}</h6>
                                                <p>{hgl?.desc}</p>
                                            </Col>
                                        ): (
                                            <Col>
                                                <p className="opacity-75">No highlight found.</p>
                                            </Col>
                                        )}
                                    </>
                                ) : (
                                    <>
                                        <Col>
                                            <p className="opacity-75">insert pic or something</p>
                                        </Col>
                                        <Col>
                                            <h4>{feat?.title}</h4>
                                            <p>{feat?.desc}</p>
                                        </Col>
                                    </>
                                )}
                            </Row>
                        );
                    })}
                </Col>
                <Col>
                    <Accordion defaultActiveKey={[ '0' ]} alwaysOpen>
                        <Accordion.Item eventKey="0">
                            <Accordion.Header>Paradigms</Accordion.Header>
                            <Accordion.Body>
                                {paradigms.map((paradigm, pidx) => (
                                    <p key={`paradigm-${pidx}`}>
                                        {paradigm}
                                    </p>
                                ))}
                            </Accordion.Body>
                        </Accordion.Item>
                        <Accordion.Item eventKey="1">
                            <Accordion.Header>Common Use Cases</Accordion.Header>
                            <Accordion.Body>
                                {useCases.map((useCase, uidx) => (
                                    <p key={`usecase-${uidx}`}>
                                        <strong>{useCase?.title}</strong>{' '}{useCase?.desc}
                                    </p>
                                ))}
                            </Accordion.Body>
                        </Accordion.Item>
                    </Accordion>
                </Col>
            </Row>
        </Container>
    );
};
//------------------------------------------------------------------
//------------------------------------------------------------- EXPORT (): 
//------------------------------------------------------------------
export default OverviewTab;
//===========================================================================

//-----------------------------
// 

// {/*  */}

/*  */

/* 

*/