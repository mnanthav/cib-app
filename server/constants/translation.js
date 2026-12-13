/*======================================================================================
  PATH: ./server/constants/
  -> FILE: translation.js
  -------------------------------------------------
  DESCRIPTION: Supported languages and limits.
======================================================================================*/

/**---------------------------------------------------- Language list
 *  Defines the maintained programming languages.
----------------------------------------------------**/
const LANGUAGES = Object.freeze({
  cpp: "C++",
  java: "Java",
  js: "JavaScript",
  py: "Python"
});

/**---------------------------------------------------- Limit code length
 *  Determines the maximum number of characters in source code.
 *    - helps with API cost; prevent large & expensive reqs
----------------------------------------------------**/
const MAX_CODE_LENGTH = 4000;

/**---------------------------------------------------- Limit token creation
 *  Determines the maximum number of tokens the AI can form.
 *    - includes generated text & reasoning tokens
----------------------------------------------------**/
const MAX_OUTPUT_TOKENS = 2000;

//==============================================================================
//------------------------------------------------------------- [EXPORT MODULE]
module.exports = {
  LANGUAGES,
  MAX_CODE_LENGTH,
  MAX_OUTPUT_TOKENS
};