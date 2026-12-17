/*======================================================================================
  PATH: ./client/src/pages/Comparisons/
  -> FILE: 
  -------------------------------------------------
  DESCRIPTION: index.jsx
======================================================================================*/

//======================================================================================
//---------------------------------------------------------------------------- [IMPORTS]
import React, { useEffect } from 'react';

import {
    getAllModules,
    getAllConcepts,
    getConcept
} from '../../utils/api';

//======================================================================================
//------------------------------------------------------------------------------- [MAIN]
function Comparison() {

    // Temp: verify frontend reaches concept backend
    useEffect(() => {

    async function testConceptAPI() {

        try {

            const modules = await getAllModules();

            const concepts = await getAllConcepts();

            const fundamentals = await getAllConcepts({
                moduleSlug: 'fundamentals'
            });

            const variables = await getConcept('variables');

            console.log('Modules:', modules);
            console.log('Concepts:', concepts);
            console.log('Fundamentals:', fundamentals);
            console.log('Variables:', variables);

        } catch (err) {

            console.error('Concept API test failed:', err);

        }
    }

    testConceptAPI();

    }, []);

    return (
        <>
            <h1>Comparison Page</h1>
        </>
    );
};

//======================================================================================
//----------------------------------------------------------------------------- [EXPORT]
export default Comparison;