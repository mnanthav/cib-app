/*======================================================================================
  PATH: ./client/src/pages/QuickRefs/
  -> FILE: index.jsx
  -------------------------------------------------
  DESCRIPTION: 
======================================================================================*/

//======================================================================================
//---------------------------------------------------------------------------- [IMPORTS]
import React, { useState, useEffect } from 'react';

import {
    useParams,
    useNavigate
} from 'react-router-dom';

import {
    Alert,
    Col,
    Container,
    Form,
    Row,
    Spinner
} from 'react-bootstrap';

import {
    getAllModules,
    getAllConcepts
} from '../../utils/api';

import ElementSnippet from '../../components/Cards/ElementSnippet';

import LANGS from '../../data/supportedLanguages';

//======================================================================================
//------------------------------------------------------------------------------- [MAIN]

/**---------------------------------------------------------------- QuickReference():
 *  Description
----------------------------------------------------------------**/
function QuickReference() {
    //==================================================================== ROUTING

    // Use language slug from URL
    const { langSlug } = useParams(); 
    
    // Update URL when user selects another language
    const navigate = useNavigate(); 

    //==================================================================== STATES

    // Filters
    const [selectedModule, setSelectedModule] = useState('all');
    const [selectedConcept, setSelectedConcept] = useState('all');

    // Concepts data
    const [modules, setModules] = useState([]);
    const [concepts, setConcepts] = useState([]);

    // API request status
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    //==================================================================== GET DATA
    useEffect(() => {
        async function getData() {
            try {
                // Fetch modules and concepts
                const [moduleData, conceptData] = await Promise.all([
                    getAllModules(),
                    getAllConcepts()
                ]);

                // Keep data's specified ordering
                setModules(moduleData);
                setConcepts(conceptData);
            } catch(err) {

                // Log error
                console.error(
                    'Failed fetching quick reference data:',
                    err
                );

                // Client error
                setError(
                    "C{i}B; is having a problem loading the references ): Try refreshing!"
                );
            } finally{
                setIsLoading(false);
            }
        }

        getData();

    }, []);
	
	//==================================================================== HELPERS
	
	//--------------------------------------------------- Language

    // Find language from URL slug
    const language = LANGS.find(
        lang => lang.code === langSlug
    );
	
	/**---------------------------------------------------- Module filter:
     *  Determines displayed modules.
    ----------------------------------------------------**/
    const filterModules = modules.filter(module =>
        selectedModule === 'all' ||
        module.slug === selectedModule
    );

    /**---------------------------------------------------- Filtered module concepts:
     *  Gathers concepts based on selected module(s).
    ----------------------------------------------------**/
    const foundConcepts = filterModules.flatMap(module =>
        concepts
            .filter(concept =>
                concept.moduleSlug === module.slug
            )
            .sort((a, b) => a.order - b.order)
    );

    /**---------------------------------------------------- Concept filter:
     *  Determines displayed concepts.
    ----------------------------------------------------**/
    const filterConcepts = foundConcepts.filter(concept =>
        selectedConcept === 'all' ||
        concept.slug === selectedConcept
    );
	
	//==================================================================== MAIN RENDER
    return (
        <Container className="py-4 mb-5">
            {/**---------------------------------------------------- : Header */}
            <h1>
                {language ? `${language.name} Quick Reference` 
                    : 'Quick Reference'
                }
            </h1>

            <p>
                The place that meets all your quick lookup needs {`(;`}<br />
                {`C{i}B;`} is reporting to duty and (hopefully) has 
                everything you need.
                (psst. you can make a suggestion if I don't)
            </p>

            {/**---------------------------------------------------- : Selectors */}
            <Row className="g-3 mb-4">

                {/**---------------------------------------------- language */}
                <Col md={4}>
                    <Form.Group controlId="langSlug">
                        <Form.Label>
                            Language
                        </Form.Label>

                        <Form.Select
                            value={language ? langSlug : ''}
                            onChange={(e) => {
                                // Navigate -> selected quick reference URL
                                navigate(`/lang/${e.target.value}/quick-ref`);
                            }}
                        >
                            {!language && (
                                <option 
                                    value="" 
                                    disabled
                                >
                                    Select a language
                                </option>
                            )}

                            {LANGS.map((lang, index) => (
                                <option
                                    key={index}
                                    value={lang.code}
                                >
                                    {lang.name}
                                </option>
                            ))}
                        </Form.Select>
                    </Form.Group>
                </Col>

                {/**---------------------------------------------- module */}
                <Col md={4}>
                    <Form.Group controlId="selectedModule">
                        <Form.Label>
                            Module
                        </Form.Label>

                        <Form.Select
                            value={selectedModule}
                            disabled={isLoading || !!error || !language}
                            onChange={(e) => {
                                setSelectedModule(e.target.value);

                                // Reset concepts on module change
                                setSelectedConcept('all');
                            }}
                        >
                            <option value="all">
                                All Modules
                            </option>

                            {modules.map(module => (
                                <option
                                    key={module.slug}
                                    value={module.slug}
                                >
                                    {module.title}
                                </option>
                            ))}
                        </Form.Select>
                    </Form.Group>
                </Col>

                {/**---------------------------------------------- concept */}
                <Col md={4}>
                    <Form.Group controlId="selectedConcept">
                        <Form.Label>
                            Concept
                        </Form.Label>

                        <Form.Select
                            value={selectedConcept}
                            disabled={isLoading || !!error || !language}
                            onChange={(e) => {
                                setSelectedConcept(e.target.value);
                            }}
                        >
                            <option value="all">
                                All Concepts
                            </option>

                            {foundConcepts.map((concept, index) => (
                                <option
                                    key={index}
                                    value={concept.slug}
                                >
                                    {concept.title}
                                </option>
                            ))}
                        </Form.Select>
                    </Form.Group>
                </Col>

            </Row> {/* selectors -> end */}

            {/**---------------------------------------------------- : Invalid Language */}
            {!language && (
                <Alert variant="warning">
                    {`C{i}B;`} doesn't recognize that language ):
                    Try selecting one of our supported languages above!
                </Alert>
            )}
            
            {/**---------------------------------------------------- State: Loading */}
            {language && isLoading && (
                <div role="status">
                    <Spinner animation="border" size="sm" />

                    <span className="ms-2">
                        {`C{i}B;`} is gathering programming concepts...
                    </span>
                </div>
            )}

            {/**---------------------------------------------------- State: Error */}
            {language && error && (
                <Alert variant="danger">
                    {error}
                </Alert>
            )}

            {/**---------------------------------------------------- State: Empty */}
            {language && !isLoading && !error && filterConcepts.length === 0 && (
                <Alert variant="info">
                    {`C{i}B;`} couldn't find any matching concepts -_- 
                    Try picking a different module or concept!
                </Alert>
            )}

            {/**---------------------------------------------------- : Modules */}
            {language && !isLoading && !error && filterModules.map(module => {

                // Fetch filtered concepts from current module
                const moduleConcepts = filterConcepts.filter(
                    concept => concept.moduleSlug === module.slug
                );

                // Skip empty modules (== no concepts)
                if (!moduleConcepts.length) return null;

                return (
                    <section
                        key={module.slug}
                        className="mb-5"
                    >
                        <h2 className="border-bottom pb-2 mb-4">
                            {module.title}
                        </h2>

                        {/**---------------------------------- Module concepts */}

                        {moduleConcepts.map(concept => {
                            // Fetch selected language's snippet data
                            const snippet = concept.elements.find(
                                element => element.langSlug === langSlug
                            );

                            return (
                                <article
                                    key={concept.slug}
                                    className="mb-4"
                                >
                                    <h4>
                                        {concept.title}
                                    </h4>

                                    <p>
                                        {concept.description}
                                    </p>

                                    <ElementSnippet
                                        langName={language.name}
                                        snippet={snippet}
                                    />
                                </article>
                            );
                        })}
                    </section>
                );
            })}
        </Container>
    );
}
//------------------------------------------------- [MAIN] QuickReference() -> END

//======================================================================================
//----------------------------------------------------------------------------- [EXPORT]
export default QuickReference;

// Use this while coding or reviewing languages! 