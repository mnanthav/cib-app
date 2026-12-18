/*======================================================================================
  PATH: ./client/src/utils/
  -> FILE: api.js
  -------------------------------------------------
  DESCRIPTION: 
======================================================================================*/

//======================================================================================
//---------------------------------------------------------------------------- [IMPORTS]
import axios from "axios";

//================================================================================
//------------------------------------------------------------------- [API CONFIG]
const api = axios.create({
    baseURL: process.env.REACT_APP_API_URL
});

//================================================================================
//------------------------------------------------------------------ [TRANSLATION]

/**---------------------------------------------------- translateCode():
 *  Sends translation request to backend and returns 
 *  the response body.
 *  - `accessCode` is optional but required for production.
----------------------------------------------------**/
async function translateCode(
    sourceLanguage, 
    targetLanguage, 
    code,
    accessCode = ""
) {
    // Verify api url exists
    if (!api.defaults.baseURL) {
        throw new Error(
            "Missing REACT_APP_API_URL! Check 'client/.env' file and restart client."
        );
    }

    // Fetch backend response
    const response = await api.post('/translate', {
        sourceLanguage,
        targetLanguage,
        code
    }, { 
        // user-entered access code
        headers: {
            "X-CiB-Access-Code": accessCode
        },

        // max wait: 1 min
        timeout: 60000 
    });

    // Return response
    return response.data;
}
//----------------------------------- translateCode() -> END

//================================================================================
//--------------------------------------------------------------------- [CONCEPTS]

/**---------------------------------------------------- getAllModules():
 *  Fetches all current programming concept modules.
 *  
 *  Each module holds a group of concepts
 *  - Used for organizing and filtering data
----------------------------------------------------**/
async function getAllModules() {

    // Request all modules from API endpoint
    const response = await api.get('/concepts/modules');

    // Return modules data array
    return response.data.data;
}
//----------------------------------- getAllModules() -> END

/**---------------------------------------------------- getAllConcepts():
 *  Fetches ALL created programming concepts.
 * 
 *  Filters (optional):
 *  - moduleSlug: gather concepts of a specific module
 *  - level: gather concepts by (difficulty) level
----------------------------------------------------**/
async function getAllConcepts(filters = {}) {

    // Note: axios converts filters object -> URL query params
    const response = await api.get('/concepts/list', {
        params: filters
    });

    return response.data.data;
}
//----------------------------------- getAllConcepts() -> END

/**---------------------------------------------------- getConcept():
 *  Fetches ONE programming concept by slug.
----------------------------------------------------**/
async function getConcept(slug) {

    // Encode slug -> URL-friendly
    const encodedSlug = encodeURIComponent(slug);

    const response = await api.get(
        `/concepts/slug/${encodedSlug}`
    );

    return response.data.data;
}
//----------------------------------- getConcept() -> END

//======================================================================================
//----------------------------------------------------------------------------- [EXPORT]
export { 
    translateCode,
    getAllModules,
    getAllConcepts,
    getConcept
};

export default api;

//======================================================================================
//------------------------------------------------------------------------------ [NOTES]
/** NOTES:  
----------------------------------------------------------------------------**/