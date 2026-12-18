/*======================================================================================
  PATH: ./client/src/pages/Languages/
  -> FILE: LangLayout.jsx
  -------------------------------------------------
  DESCRIPTION: 
======================================================================================*/

//======================================================================================
//---------------------------------------------------------------------------- [IMPORTS]
import React, { useState, useEffect } from 'react';

import axios from 'axios';

import {
    NavLink,
    useNavigate
} from 'react-router-dom';

import {
    Spinner,
    Alert,
    Container,
    Row,
    Col,
    Accordion,
    Tab,
    Tabs,
    Button
} from 'react-bootstrap';

import OverviewTab from './OverviewTab';

const SERVER = process.env.REACT_APP_API_URL;

//======================================================================================
//------------------------------------------------------------------------------- [MAIN]

/**---------------------------------------------------------------- LanguageLayout():
 *  Description
----------------------------------------------------------------**/
function LanguageLayout(
    { langSlug }
) {
    //==================================================================== ROUTER
    const navigate = useNavigate();

    //==================================================================== STATES
    const [lang, setLang] = useState(null);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [key, setKey] = useState('overview');

    //==================================================================== GET DATA
    // Fetch language data
    useEffect(() => {
        // Return if language slug does not exist:
        if (!langSlug) return;

        if (!SERVER) {
            setError('Missing REACT_APP_API_URL! Check .env and restart client.');
            setIsLoading(false);
            return;
        }

        setIsLoading(true);
        setError('');
        setLang(null);

        const encodedSlug = encodeURIComponent(langSlug);

        axios
            .get(`${SERVER}/languages/slug/${encodedSlug}`)

            .then((res) => {
                setLang(res?.data?.data ?? null);
            })

            .catch((err) => {
                console.log("Error fetching language data:", err);
                setError('Failed to load language data.');
                setLang(null);
            })

            .finally(() => {
                setIsLoading(false);
            });
    }, [langSlug]);

    //==================================================================== 
    // Render loading, error, or content
    if (isLoading) {
        return (
            <Row className="mt-4"><Col>
                <Spinner animation="border" role="status" />
                <span className="ms-2">Loading...</span>
            </Col></Row>
        );
    }
    if (error) {
        return (
            <Alert variant="danger" className="mt-4">
                {error}
            </Alert>
        );
    }
    if (!lang) {
        return (
            <Alert variant="warning" className="mt-4">
                No language data found.
            </Alert>
        );
    }
    //==================================================================== MAIN RENDER
    return (
        <Container>
            <Row className="mt-3">
                {/*-----------------------------------------*/}
                <Col>
                    <Row>
                        <Col>
                            <h2>{lang?.name ?? 'N/A'}</h2>
                        </Col>
                        <Col>
                            <p><strong>Created:</strong> {lang?.year ?? 'N/A'}</p>
                            <p><strong>By: </strong>
                                {lang?.creators?.length ?
                                    (
                                        lang.creators.map((creator, idx) => (
                                            <span key={`${creator?.name ?? 'creator'}-${idx}`}>
                                                <a href={creator?.refUrl} target="_blank" rel="noopener noreferrer">
                                                    {creator?.name ?? 'Unknown'}
                                                </a>
                                                {idx < lang.creators.length - 1 ? ', ' : ''}
                                            </span>
                                        ))
                                    ) : (
                                        <span>N/A</span>
                                    )}
                            </p>
                        </Col>
                    </Row>

                    <Row><Col>
                        <p>
                            <strong>Official Website:</strong>{' '}
                            {lang?.officialUrl ? (
                                <a href={lang.officialUrl} target="_blank" rel="noopener noreferrer">
                                    {lang.officialUrl}
                                </a>
                            ) : (
                                'N/A'
                            )}
                            <br />
                            <strong>Learning Curve:</strong> {lang?.learnCurve ?? 'N/A'}
                        </p>
                    </Col></Row>
                </Col>

                <Col>
                    <h6>Summary:</h6>
                    <p>{lang?.desc ?? 'N/A'}</p>
                </Col>

                <Col>
                    <p>
                        <strong>Type System:</strong> {lang?.typing?.sys ?? 'N/A'}
                        <br /><span>Enforce:</span> {lang?.typing?.enforce ?? 'N/A'}
                    </p>
                    <p>
                        <strong>Memory Management:</strong> {lang?.memory?.model ?? 'N/A'}
                        <br /><span>Garbage Collection?</span> {lang?.memory?.gc ? 'Yes' : 'No'}
                    </p>
                    <p>
                        <strong>Compilation:</strong> {lang?.compilation ?? 'N/A'}
                    </p>
                </Col>
            </Row>

            <Row>
                <Col sm={9}>
                    <Tabs
                        className="mb-3"
                        id="lang-top-tabs"
                        activeKey={key}
                        onSelect={(k) => {
                            // Open language's Quick Ref page
                            if (k === 'quick-ref') {
                                navigate(`/lang/${langSlug}/quick-ref`);
                                return;
                            }

                            // Else, update overview tab
                            if (k) setKey(k);
                        }}
                    >
                        <Tab eventKey="overview" title="Overview">
                            <OverviewTab langData={lang} />
                        </Tab>

                        <Tab 
                            eventKey="quick-ref" 
                            title="Quick Reference" 
                        />

                        <Tab eventKey="quizzes" title="Quizzes" disabled>
                            Tab content for Quizzes
                        </Tab>
                    </Tabs>
                </Col>

                <Col sm={3}>
                    <Row><Col>
                        <Button
                            as={NavLink} to='/project/all'
                            variant="outline-light"
                            disabled
                        >
                            Cross-Language Projects
                        </Button>
                    </Col></Row>

                    <Row className="mt-3"><Col>
                        <Button
                            as={NavLink} 
                            to='/compare'
                            variant="outline-secondary"
                        >
                            Let's Compare Languages!
                        </Button>
                    </Col></Row>

                    <Row className="mt-3"><Col>
                        <Accordion defaultActiveKey={['0']} alwaysOpen>
                            <Accordion.Item eventKey="0">
                                <Accordion.Header>Resources</Accordion.Header>
                                <Accordion.Body>
                                    Resources coming soon!
                                </Accordion.Body>
                            </Accordion.Item>
                        </Accordion>
                    </Col></Row>
                </Col>
            </Row>
        </Container>
    );
};
//------------------------------------------------- [MAIN] LanguageLayout() -> END

//======================================================================================
//----------------------------------------------------------------------------- [EXPORT]
export default LanguageLayout;

/* 
import api from "../utils/api";
const res = await api.get("/api/language"); // baseURL already applied

*/

/* 
const TABOPTS = [
  { name:  "Overview", value: "overview", index: 0 },
  { name:  "Quick Reference", value: "quick-ref", index: 1 },
  { name:  "Quizzes", value: "quizzes" , index: 2 },
]; 
*/