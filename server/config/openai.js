/*======================================================================================
  PATH: ./server/config/
  -> FILE: openai.js
  -------------------------------------------------
  DESCRIPTION: OpenAI client configuration.
======================================================================================*/

//======================================================================================
//---------------------------------------------------------------------------- [IMPORTS]
const { OpenAI } = require('openai');

//================================================================================
//---------------------------------------------------------------- [CLIENT CONFIG]
// Store API client for translation request reuse

/**---------------------------------------------------- client:
 *  @type {InstanceType<typeof OpenAI> | null}
 *  -------------------------------------------
 *  Client starts as `null` and initialized when needed. 
----------------------------------------------------**/
let client = null;

//================================================================================
//-------------------------------------------------------------- [CLIENT FUNCTION]

/**---------------------------------------------------- getOpenAIClient():
 *  Fetches OpenAI API client.
 *  - Client is created only when needed.
 *  - Allows server to run without API key in mock mode.
 *  - Reuses same client for future translation requests.
 *  -------------------------------------------
 *  @returns {InstanceType<typeof OpenAI>} OpenAI API client instance.
----------------------------------------------------**/
function getOpenAIClient() {
	if (!client) { // If client not found,
		client = new OpenAI({
			// Fetch key from '.env'
			apiKey: process.env.OPENAI_API_KEY,
		
			// Wait maximum of 45 sec
			timeout: 45000,

			// Disable auto retries -> limit reqs and API cost
			maxRetries: 0
		});

	}

	return client;
}
//----------------------------------- getOpenAIClient() -> END


//======================================================================================
//---------------------------------------------------------------------- [EXPORT MODULE]
module.exports = { getOpenAIClient };
