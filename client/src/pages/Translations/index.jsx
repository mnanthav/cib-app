/*======================================================================================
  PATH: ./client/src/pages/Translations/
  -> FILE: index.jsx
  -------------------------------------------------
  DESCRIPTION: 
======================================================================================*/

//======================================================================================
//---------------------------------------------------------------------------- [IMPORTS]
import React, { useState } from 'react';

import {
    Alert,
    Badge,
    Button,
    Col,
    Container,
    Form,
    Row,
    Spinner,
} from 'react-bootstrap';

import { translateCode } from '../../utils/api';

//================================================================================
//-------------------------------------------------------------------- [CONSTANTS]
// Sync with server translation constants

const LANGS = [
  { code: 'cpp', name: 'C++' },
  { code: 'java', name: 'Java' },
  { code: 'js', name: 'JavaScript' },
  { code: 'py', name: 'Python' },
];

const MAX_CODE_LENGTH = 4000;

//================================================================================
//--------------------------------------------------------------- [ERROR HANDLING]

/**---------------------------------------------------- getErrorMessage():
 *  Description
----------------------------------------------------**/
function getErrorMessage(err) {

    if (
        err.code === "ECONNABORTED" || 
        err.code === "ETIMEDOUT"
    ) {
        return "Translation timed out ): Please try again.";
    }

    if (!err.response) {
        if (!err.isAxiosError) {
            return err.message || "Translation failed.";
        }

        return "Could not reach server. Ensure backend is running."
    }

    const { status, data } = err.response;

    if (status === 503) {
        return "Translation is currently unavailable. Check backend environment and translation config."
    }

    if (status >= 500) {
        return "The translation service encountered an error ): Check the server."
    }

    const messages = [
        data?.message,
        data?.data?.explanation,
        data?.error?.message,
        data?.error,
        data,
    ];

    return messages.find(
        (msg) => typeof msg === "string" && msg.trim()
    ) || `Translation failed (HTTP ${status}).`; 


}
//----------------------------------- getErrorMessage() -> END

//======================================================================================
//------------------------------------------------------------------------------- [MAIN]

/**---------------------------------------------------------------- Translation():
 *  Description
----------------------------------------------------------------**/
function Translation() {

    //==================================================================== STATES

    // User-selected/entered values
    const [accessCode, setAccessCode] = useState('');

    const [sourceLanguage, setSourceLanguage] = useState('js');
    const [targetLanguage, setTargetLanguage] = useState('py');

    const [code, setCode] = useState('');

    // API respnse + request status
    const [result, setResult] = useState(null);

    const [error, setError] = useState('');
    const [errorWarnings, setErrorWarnings] = useState([]);

    const [isLoading, setIsLoading] = useState(false);

    //==================================================================== HELPERS

    //--------------------------------------------------- clearFeedback():
    function clearFeedback() {
        setError('');
        setErrorWarnings([]);
        setResult(null);
    }

    /**-------------------------------------------------- handleSubmit():
     * Validate form, send code -> API, save response.
	--------------------------------------------------**/
    async function handleSubmit(e) {

        // Prevent browser refresh
        e.preventDefault();

        if (isLoading) return;

        clearFeedback();

        // Same language selection 
        if (sourceLanguage === targetLanguage) {
            setError('Select two different programming languages.');
            return;
        }

        // Empty code
        if (!code.trim()) {
            setError("Enter some code to translate.");
            return;
        }

        // Code value too long
        if (code.length > MAX_CODE_LENGTH) {
            setError(`Code cannot exceeed ${MAX_CODE_LENGTH} characters.`);
            return;
        }

        setIsLoading(true);

        try {
            const response = await translateCode(
                sourceLanguage, 
                targetLanguage, 
                code,
                accessCode
            );

            // Translation error message
            if (
                response?.success !== true ||
                response?.data?.status !== "translated"
            ) {
                setError(
                    response?.data?.explanation ||
                    "No translation was returned."
                );

                return;
            }

            setResult(response);
        } catch(err) {
            setError(getErrorMessage(err));

            const warnings = err.response?.data?.warnings;

            if (
                err.response?.status === 422 && 
                Array.isArray(warnings)
            ) {
                setErrorWarnings(warnings.filter((warning) =>
                    typeof warning === "string" && 
                    warning.trim()
                ));
            }
        } finally {
            setIsLoading(false);
        }

    }
    //--------------------------------- handleSubmit() -> END

    /**---------------------------------------------------- formatInlineCode:
     *  Converts text inside backticks (ex. `text`)
     *  -> inline code elements
    ----------------------------------------------------**/
    function formatInlineCode(text) {


        // Seperate text without backticks
        return text.split(/(`[^`]+`)/g).map((part, index) => {

            // Find and return enclosed text as code element
            if (part.startsWith('`') && part.endsWith('`')) {
                return (
                    <code key={index}>
                        {part.slice(1, -1)}
                    </code>
                );
            }

            // Return regular text
            return part;
        });
    }

    //==================================================================== MAIN RENDER
    return (
        <Container className="py-4 mb-5">
            {/**------------------------------------------------------ : Header */}
            <h1>
                Code Translator
            </h1>
            <p>
                Translate code into another programming language and learn how it works!
            </p>

            {/**------------------------------------------------------ : Errors */}
            {error && (
                <Alert variant="danger">
                    {error}
                    {errorWarnings.length > 0 && (
                        <>
                            <div className="fw-semibold mt-2">
                                Warnings:
                            </div>
                            <ul className="mb-0">
                                {errorWarnings.map((warning, index) => (
                                    <li key={index}>
                                        {formatInlineCode(warning)}
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </Alert>
            )}

            {/**------------------------------------------------------ : Translation form */}
            <Form onSubmit={handleSubmit}>

                {/**---------------------------------------------- access code */}
                <Form.Group
                    controlId="translationAccessCode"
                    className="mb-3"
                >
                    <Form.Label>
                        Access Code:
                    </Form.Label>

                    <Form.Control
                        type="password"
                        placeholder="Enter C{i}B; trusted code..."
                        value={accessCode}

                        onChange={(e) => {
                            setAccessCode(e.target.value);
                            clearFeedback();
                        }}

                        disabled={isLoading}
                        autoComplete="off"
                    />

                    <Form.Text muted>
                        Sorry friend! An access code is required to 
                        use the code translator atm {'):'} 
                        Make a request to {'C{i}B;'} if you don't have one!
                    </Form.Text>
                </Form.Group>

                <Row className="g-3">
                    {/**-------------------------------------- source language */}
                    <Col md={6}>
                        <Form.Group controlId="sourceLang">
                            <Form.Label>
                                Source Language
                            </Form.Label>
                            <Form.Select
                                value={sourceLanguage}

                                onChange={(e) => {
                                    setSourceLanguage(e.target.value);
                                    clearFeedback();
                                }}

                                disabled={isLoading}
                            >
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

                    {/**-------------------------------------- target language */}
                    <Col md={6}>
                        <Form.Group controlId="targetLang">
                            <Form.Label>
                                Target Language    
                            </Form.Label>
                            <Form.Select
                                value={targetLanguage}

                                onChange={(e) => {
                                    setTargetLanguage(e.target.value);
                                    clearFeedback();
                                }}

                                disabled={isLoading}
                            >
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

                    {/**-------------------------------------- code input */} 
                    <Col md={6}>
                        <Form.Group controlId="sourceCode">
                            <Form.Label>
                                Code:
                            </Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={12}
                                className="font-monospace"
                                spellCheck={false}
                                placeholder="Enter code here (:"
                                value={code}
                                onChange={(e) => {
                                    setCode(e.target.value);
                                    clearFeedback();
                                }}

                                disabled={isLoading}
                            />
                            <Form.Text muted>
                                {code.length} / {MAX_CODE_LENGTH} characters
                            </Form.Text>
                        </Form.Group>
                    </Col>

                    {/**-------------------------------------- translation output */}
                    <Col md={6}>
                        <Form.Group controlId="translatedCode">
                            <Form.Label>
                                Translated Code
                            </Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={12}
                                className="font-monospace"
                                spellCheck={false}
                                value={result?.data?.translatedCode ?? ''}
                                placeholder="C{i}B; will output the translated code here..."
                                readOnly
                            />
                        </Form.Group>
                    </Col>     
                </Row>

                {/**---------------------------------------------- submit button */}
                <Button
                    type="submit"
                    variant="primary"
                    className="mt-3"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <>
                            <Spinner 
                                animation="border"
                                size="sm"
                                aria-hidden="true"
                                className="me-2"
                            /> Translating...
                        </>    
                    ) : 'Transtate Code'}
                </Button>
                {/**---------------------------------------------- status */}
                <span
                    role="status"
                    className="visually-hidden"
                >
                    {isLoading ? "Translation in progress" : result ? "Translation complete!" : ""}
                </span>
            </Form>

            {/**---------------------------------------------------- : Translation details */}
            {result && (
                <section className="mt-4">
                    <h4>
                        Explanation{' '}
                        <Badge 
                            bg={result.mode === 'mock' ? 'secondary' : 'success'}
                        >
                            {result.mode === 'mock' ? 'Mock' : 'Live'}
                        </Badge>
                    </h4>
                    <p
                        style={{ whiteSpace: 'pre-wrap' }}
                    >
                        {formatInlineCode(result.data.explanation)}
                    </p>
                    
                    {result.data.warnings?.length > 0 && (
                        <Alert variant="warning">
                            <Alert.Heading as="h5">
                                Warnings
                            </Alert.Heading>
                            <ul className="mb-0">
                                {result.data.warnings.map((warning, index) => (
                                    <li key={index}>
                                        {formatInlineCode(warning)}
                                    </li>
                                ))}
                            </ul>
                        </Alert>
                    )}
                </section>
            )}

            {/**---------------------------------------------------- : Disclaimer */}
            <p className="text-body-secondary small mt-4">
                AI-generated translations may contain errors. Please 
                review and test the translated code yourself before 
                using it!
            </p>
        </Container>
    );

}
//--------------------------------------- [MAIN] Translation() -> END

//======================================================================================
//----------------------------------------------------------------------------- [EXPORT]
export default Translation;

//======================================================================================
//------------------------------------------------------------------------------ [NOTES]
/** NOTES:  
----------------------------------------------------------------------------**/