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
                {/**----------------------------------------------  */}

                {/**----------------------------------------------  */}

                {/**----------------------------------------------  */}
            </Row> {/* selectors -> end */}
        </Container>
  );
};
//------------------------------------------------- [MAIN] QuickReference() -> END

//======================================================================================
//----------------------------------------------------------------------------- [EXPORT]
export default QuickReference;

// Use this while coding or reviewing languages! 