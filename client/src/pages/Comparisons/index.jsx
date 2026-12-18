/*======================================================================================
  PATH: ./client/src/pages/Comparisons/
  -> FILE: 
  -------------------------------------------------
  DESCRIPTION: index.jsx
======================================================================================*/

//======================================================================================
//---------------------------------------------------------------------------- [IMPORTS]
import React, { 
    useState, 
    useEffect
} from 'react';


import {
    Alert,
    Breadcrumb,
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

function Comparison() {

    //==================================================================== STATES

    // Languages set by user
    const [primaryLanguage, setPrimaryLanguage] = useState('cpp');
    const [secondLanguage, setSecondLanguage] = useState('py');

    // Filters selected by user
    const [selectedModule, setSelectedModule] = useState('all');
    const [selectedConcept, setSelectedConcept] = useState('all');
    
    // Content from backend
    const [modules, setModules] = useState([]);
    const [concepts, setConcepts] = useState([]);

    // API request status
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    //==================================================================== GET DATA
    useEffect(() => {
        async function getData() {
            try {
                // Fetch both modules and concepts data 
                const [moduleData, conceptData] = await Promise.all([
                    getAllModules(),
                    getAllConcepts()
                ]);

                setModules(moduleData);

                setConcepts(conceptData);

            } catch (err) {
                // Log error
                console.error(
                    'Failed to load comparison data:', 
                    err
                );

                // Client error message
                setError(
                    "{`C{i}B;`} couldn't load programming concepts ): Try refreshing the page!"
                )

            } finally {
                setIsLoading(false);
            }
        }

        getData();
    }, []);
	
	//==================================================================== HELPERS

    //--------------------------------------------------- Language display names
    // Find language codes (slugs) display name

    const primaryName = LANGS.find(
        lang => lang.code === primaryLanguage
    )?.name;

    const secondName = LANGS.find(
        lang => lang.code === secondLanguage
    )?.name;

    /**---------------------------------------------------- Module filter:
     *  Determines which modules are displayed.
    ----------------------------------------------------**/
    const filterModules = modules.filter(module =>
        selectedModule === 'all' ||
        module.slug === selectedModule
    );

    /**---------------------------------------------------- Filtered module concepts:
     *  Gathers concepts that belong to each module.
     *  - used for concept dropdown
     * 
     *  `flatMap()` grabs concepts from multiple modules 
     *  to put them into one array
     *  - Keeps concepts specified ordering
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
                Compare Languages
            </h1>

            <p>
                <strong>Same idea, different syntax.</strong><br/>
                Pick two languages and see how each one tackles the same concepts!
            </p>

            {/**---------------------------------------------------- : Language selectors */}
            <Row className="g-3 mb-4">
                {/**---------------------------------------------- first language */}
                <Col md={6}>
                    <Form.Group controlId="primaryLanguage">
                        <Form.Label>
                            Language 1
                        </Form.Label>

                        <Form.Select
                            value={primaryLanguage}
                            onChange={(e) =>
                                setPrimaryLanguage(e.target.value)
                            }
                        >
                            {LANGS.map(lang => (
                                <option
                                    key={lang.code}
                                    value={lang.code}
                                    disabled={
                                        lang.code === secondLanguage
                                    }
                                >
                                    {lang.name}
                                </option>
                            ))}
                        </Form.Select>
                    </Form.Group>
                </Col>
                {/**---------------------------------------------- second language */}
                <Col md={6}>
                    <Form.Group controlId="secondLanguage">
                        <Form.Label>
                            Language 2
                        </Form.Label>

                        <Form.Select
                            value={secondLanguage}
                            onChange={(e) => 
                                setSecondLanguage(e.target.value)
                            }
                        >
                            {LANGS.map(lang => (
                                <option
                                    key={lang.code}
                                    value={lang.code}
                                    disabled={
                                        lang.code === primaryLanguage
                                    }
                                >
                                    {lang.name}
                                </option>
                            ))}
                        </Form.Select>
                    </Form.Group>
                </Col>
            </Row>

            {/**---------------------------------------------------- : Filter selectors */}
            <Row className="g-3 mb-4">
                {/**---------------------------------------------- module filter */}
                <Col md={6}>
                    <Form.Group controlId="selectedModule">
                        <Form.Label>
                            Module
                        </Form.Label>

                        <Form.Select
                            value={selectedModule}
                            disabled={isLoading || !!error}
                            onChange={(e) => {
                                setSelectedModule(e.target.value);

                                // Reset concept values whenever user changes module
                                setSelectedConcept('all');
                            }}
                        >
                            <option value="all">
                                All  modules
                            </option>

                            {modules.map((module, index) => (
                                <option
                                    key={index}
                                    value={module.slug}
                                >
                                    {module.title}
                                </option>
                            ))}
                        </Form.Select>
                    </Form.Group>
                </Col>

                {/**---------------------------------------------- concept filter */}
                <Col md={6}>
                    <Form.Group controlId="selectedConcept">
                        <Form.Label>
                            Concept
                        </Form.Label>

                        <Form.Select
                            value={selectedConcept}
                            disabled={isLoading || !!error}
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

            </Row>

            {/**---------------------------------------------------- : Loading state */}
            {isLoading && (
                <div role="status">
                    <Spinner animation="border" size="sm" />
                    <span className="ms-2">
                        {`C{i}B;`} is loading programming concepts...
                    </span>
                </div>
            )}

            {/**---------------------------------------------------- : Error state */}
            {error && (
                <Alert variant="danger">
                    {error}
                </Alert>
            )}

            {/**---------------------------------------------------- : Empty State */}
            {!isLoading && !error && filterConcepts.length === 0 && (
                <Alert variant="info">
                    {`C{i}B;`} could't find any concepts ):<br />
                    Try picking a different module or concept! 
                </Alert>
            )}

            {/**---------------------------------------------------- : Modules */}
            {!isLoading && !error && filterModules.map(module => {

                // Fetch concepts from selected module
                // - returns filtered concepts if specified
                const moduleConcepts = filterConcepts.filter(
                    concept => concept.moduleSlug === module.slug
                );

                // Skip empty modules
                if (!moduleConcepts.length) return null;

                return (
                    <section 
                        key={module.slug} 
                        className="mb-5"
                    >
                        <h2 className="border-bottom pb-2 mb-4">
                            {module.title}
                        </h2>

                        {/**---------------------------------- module concepts */}
                        {moduleConcepts.map(concept => {

                            // Find language-specific snippets
                            const primarySnippet = concept.elements.find(
                                element => element.langSlug === primaryLanguage
                            );

                            const secondSnippet = concept.elements.find(
                                element => element.langSlug === secondLanguage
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

                                    {/** Snippet view
                                     *   - desktop browser: side-by-side
                                     *   - mobile: stacked view 
                                    */}
                                    <Row className="g-3">
                                        <Col md={6}>
                                            <ElementSnippet
                                                langName={primaryName}
                                                snippet={primarySnippet}
                                            />
                                        </Col>

                                        <Col md={6}>
                                            <ElementSnippet 
                                                langName={secondName}
                                                snippet={secondSnippet}
                                            />
                                        </Col>
                                    </Row>
                                </article>
                            );
                        })}
                    </section>
                );
            })}
        </Container>
    );
};

//======================================================================================
//----------------------------------------------------------------------------- [EXPORT]
export default Comparison;