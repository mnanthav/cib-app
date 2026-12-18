/*======================================================================================
  PATH: ./client/src/components/Cards/
  -> FILE: ElementSnippet.jsx
  -------------------------------------------------
  DESCRIPTION: Displays ONE language's element code example within a concept.
======================================================================================*/

//======================================================================================
//---------------------------------------------------------------------------- [IMPORTS]

import React from 'react';

import { 
    Alert, 
    Card
} from 'react-bootstrap';

//======================================================================================
//------------------------------------------------------------------------------- [MAIN]

/**---------------------------------------------------------------- ElementSnippet():
 *  Description
----------------------------------------------------------------**/
function ElementSnippet({ 
    langName,
    snippet
}) {
    //================================================================== ERROR HANDLER
    // Prevent crash if no 'snippet' given.
    if (!snippet) {
        return (
            <Alert variant="warning">
                {`C{i}B;`} hasn't had time to add an example for {langName} yet ):
            </Alert>
        );
    }

    //================================================================== MAIN RENDER
    return (
        <Card className="h-100">
            {/**---------------------------------------------------- : Language */}
            <Card.Header className="fw-semibold">
                {langName}
            </Card.Header>

            {/**---------------------------------------------------- : Snippet content */}
            <Card.Body>
                {/**---------------------------------------------- code input */}
                <h6>
                    Code
                </h6>

                {/** Preserve whitespace and indentation. */}
                <pre className="bg-body-tertiary border rounded p-3 overflow-auto">
                    <code className="text-body">
                        {snippet.codeInput}
                    </code>
                </pre>

                {/**---------------------------------------------- expected output */}
                
                {/** If given, display output value */}
                {snippet.codeOutput && (
                    <>
                        <h6>
                            Expected Output
                        </h6>

                        <pre className="bg-body-tertiary border rounded p-3 overflow-auto">
                            <code className="text-body">
                                {snippet.codeOutput}
                            </code>
                        </pre>
                    </>
                )}

                {/**---------------------------------------------- explanation */}
                <h6>
                    What's happening
                </h6>

                <p>
                    {snippet.codeExplanation}
                </p>

                {/**---------------------------------------------- notes */}
                {/** If given, display notes array values */}

                {snippet.notes?.length > 0 && (
                    <>
                        <h6>
                            Things to keep in mind!
                        </h6>

                        <ul className="mb-0">
                            {snippet.notes.map((note, index) => (
                                <li key={index}>
                                    {note}
                                </li>
                            ))}
                        </ul>
                    </>
                )}

            </Card.Body>
        </Card>
    );
}
//------------------------------------------------- [MAIN] ElementSnippet() -> END

//======================================================================================
//----------------------------------------------------------------------------- [EXPORT]
export default ElementSnippet;