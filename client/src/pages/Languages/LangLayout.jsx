/*===========================================================================
  File: ./client/src/pages/Languages/LangLayout.jsx
  Created on: 12-20-2025
  -------------------------------------------------------------------------
  Desc: 
  -------------------------------------------------------------------------
  Packages:
===========================================================================*/
//------------------------------------------------------------- IMPORTS
import React, { useState, useEffect } from 'react';
import {
  Spinner,
  Alert,
  Container,
  Row,
  Col,
} from 'react-bootstrap';
// import OverviewTab from './OverviewTab';
import axiosInstance from '../../utils/api';

const TABOPTS = [
  { name: "Overview", value: "overview", index: 0 },
  { name: "Quick Reference", value: "quick-ref", index: 1 },
  { name: "Quizzes", value: "quizzes", index: 2 },
];

//----------------------------------------------- API instance
const baseURL = `${process.env.REACT_APP_API_BASE_URL}/api/languages`;
const languageAPI = axiosInstance(baseURL);

//------------------------------------------------------------- LanguageLayout()
function LanguageLayout({ langSlug }) {

  //----------------------------------------------- STATES
  const [lang, setLang] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  //----------------------------------------------- useEffect()
  useEffect(() => {
    // Return if no langSlug provided
    if (!langSlug) {
      setError("No 'langSlug' provided to LanguageLayout component.");
      setIsLoading(false);
      return;
    }
    // Ensure langSlug is URL-encoded
    const slug = encodeURIComponent(langSlug);

    const fetchLanguage = async () => {
      // Set states before fetch
      setIsLoading(true);
      setError(null);
      setLang(null);

      try {
        const res = await languageAPI.get(`/${slug}`);
        setLang(res.data.data);
        setIsLoading(false);

        console.log("Fetched language:", res.data.data);
      } 
      catch (err) {
        console.error("Error fetching language:", err);
        const errorMsg = err.response?.data?.message || err.message || "Couldn't fetch the language )";
        setError(errorMsg);
        setLang(null);
      }
      finally {
        setIsLoading(false);
      }
    };
    fetchLanguage();
  }, [langSlug]);

  //----------------------------------------------- IF... (renders)
  //------------------------------------- Loading 
  if (isLoading) {
    return (
      <Row className="mt-4"><Col>
          <Spinner animation="border" role="status" />
          <span className="ms-2">Loading language data...</span>
      </Col></Row>
    );
  }
  //------------------------------------- Error
  if (error) {
    return (
      <Row className="mt-4"><Col>
          <Alert variant="danger">{error}</Alert>
      </Col></Row>
    );
  }
  //------------------------------------- No data
  if (!lang) {
    return (
      <Row className="mt-4"><Col>
          <Alert variant="warning">No language data found ):</Alert>
      </Col></Row>
    );
  }

  //----------------------------------------------- MAIN RENDER
  return (
    <Container fluid className="mt-4">
      {/*----------------------------------- ROW 1 */}
      <Row>
        {/*-------------------- C1: language name (header) */}
        <Col>
          <h2>{lang.name}</h2>
          {lang.creators?.map((creator, cidx) => (
            <span key={cidx}>
              {creator.refUrl ? (
                <a
                  href={creator.refUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {creator.name}
                </a>
              ) : (
                creator.name
              )}
              {cidx < lang.creators.length - 1 ? ', ' : ''}
            </span>
          ))}
        </Col>
        {/*-------------------- C2: specs */}
        <Col>
          <ul>
            <li></li>
          </ul>
        </Col>
        {/*-------------------- C3 */}
        <Col>
          <h6>What is {lang.name}?</h6>
          <p>{lang.desc}</p>
        </Col>
      </Row>
      {/*-----------------------------------  */}
    </Container>
  );
}

//------------------------------------------------------------------
//------------------------------------------------------------- EXPORT (): 
//------------------------------------------------------------------
export default LanguageLayout;
//===========================================================================

//-----------------------------
// {/*-----------------------------------  */}
// {/*--------------------  */}
// {/*  */}

/* 
import api from "../utils/api";
const res = await api.get("/api/language"); // baseURL already applied
{lang.creators > 1 
          ? (
            lang.creators.map((creator, idx) => (
              <span key={idx}>
                {creator}{idx < lang.creators.length - 1 ? ', ' : ''}
              </span>
            ))

          ): (
            <span>{lang.creators[0]}</span>
          )}
*/

/*
//------------------------------------------------------------- IMPORTS
import { useParams } from 'react-router-dom'; 
// import { NavLink } from 'react-router-dom';
import {
  Accordion,
  Tab,
  Tabs,
  Button
} from 'react-bootstrap';
//------------------------------------------------------------- LanguageLayout(): 
function LanguageLayout() {
  const { langSlug } = useParams();
  //----------------------------------------------- STATES
  const [ langData, setLangData ] = useState(null);
  const [ isLoading, setIsLoading ] = useState(true);
  const [ error, setError ] = useState(null);
  //----------------------------------------------- useEffect()
  // Fetch language data on mount
  useEffect(() => {
    // Return if language slug doesn't exist
    if (!langSlug) {
      setError("Missing 'langSlug' in route parameters. Check your route path, should look like: /languages/:langSlug");
      setIsLoading(false);
      return;
    }
    // Return if API not available
    if (!api?.defaults?.baseURL) {
      setError("Missing REACT_APP_API_BASE_URL! Check Vercel env vars or .env file and restart client.");
      setIsLoading(false);
      return;
    }

    const fetchLanguage = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const slug = encodeURIComponent(langSlug);

        const res = await api.get(`/api/languages/${slug}`, {
          headers: {
            "Cache-Control": "no-cache"
          },
        });

        setLangData(res.data?.data ?? null);
      }
      catch (err) {
        console.log(
          "Error fetching language:", 
          err?.response?.data || err.message
        );
        setError(
          err?.response?.data?.error || 
          "Failed to load language data ):"
        );
        setLangData(null);
      }
      finally {
        setIsLoading(false);
      }
    };

    fetchLanguage();
  }, [langSlug]);
  //----------------------------------------------- RENDERS
  //------------------------------------- Loading 
  if (isLoading) {
    return (
      <Row className="mt-4">
        <Col>
          <Spinner animation="border" role="status" />
          <span className="ms-2">Loading language data...</span>
        </Col>
      </Row>
    );
  }
  //------------------------------------- Error
  if (error) {
    return (
      <Alert variant="danger" className="mt-4">
        Error: {error}
      </Alert>
    );
  }
  //------------------------------------- No data
  if (!langData) {
    return (
      <Alert variant="warning" className="mt-4">
        No language data found ):
      </Alert>
    );
  }
  //----------------------------------------------- MAIN RENDER
  return (
    <Container fluid className="mt-4">
      <Row>
        <Col><h2>{langData.name}</h2></Col>

      </Row>
    </Container>
  );
}

//------------------------------------------------------------------
//------------------------------------------------------------- EXPORT (): 
//------------------------------------------------------------------
export default LanguageLayout;
//===========================================================================
*/