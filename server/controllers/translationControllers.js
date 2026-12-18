/*======================================================================================
  PATH: ./server/controllers/
  -> FILE: translationControllers.js
  -------------------------------------------------
  DESCRIPTION: Translation request validation and HTTP responses.
======================================================================================*/

//======================================================================================
//---------------------------------------------------------------------------- [IMPORTS]
const { createHash, timingSafeEqual } = require("node:crypto");

const {
	LANGUAGES,
	MAX_CODE_LENGTH
} = require("../constants/translation");

const {
	translateCode
} = require("../services/translationService");

//================================================================================
//------------------------------------------------------------------ [JSDOC TYPES]

/**----------------------------------------------------
 * Use languages enum properties as identifiers.
 * @typedef {keyof typeof LANGUAGES} LanguageCode
 ----------------------------------------------------**/

 //================================================================================
//----------------------------------------------------------------------- [HELPERS]

/**---------------------------------------------------- isLanguageValid():
 *  Validates language string matches with a value from 
 *  `LanguageCode`.
 *  =======================================
 *  @param {string} value Language ID.
 *  ----------------------------------
 *  @returns {value is LanguageCode} Flag un/supported language.
----------------------------------------------------**/
function isLanguageValid(value) {
    return Object.hasOwn(LANGUAGES, value);
}
//----------------------------------- isLanguageValid() -> END

//================================================================================
//------------------------------------------------------------------------- [POST]

/**---------------------------------------------------- translate():
 *  Validates request, calls translation service,
 *  and returns appropriate HTTP response.
 *  ----------------------------
 *  POST => /api/translate
 *  =======================================
 *  @param {import('express').Request} req HTTP request. 
 *  @param {import('express').Response} res HTTP response. 
 *  ----------------------------------
 *  @returns {Promise<import('express').Response>} JSON response.
----------------------------------------------------**/
async function translate(req, res) {

    //========================================================== TRANSLATION ACCESS

    // Require access code for production
    const requiresAccessCode =
        process.env.NODE_ENV !== "development" ||
        Boolean(process.env.VERCEL);

    if (requiresAccessCode) {

        // Fetch deployment configs
        const enabled = process.env.TRANSLATION_ENABLED;
        const accessCode = process.env.TRANSLATION_ACCESS_CODE;

        // Disable translations if:
        // - intentionally disabled or no access code
        if (
            enabled !== "true" ||
            !accessCode
        ) {
            return res.status(503).json({
                success: false,
                message: "Translation is currently unavailable."
            });
        }

        // REQ access code from user
        const submittedCode = req.get("X-CiB-Access-Code") || "";

        // Hash both codes so `timingSafeEqual` can compare accurately
        const expectedHash = createHash("sha256")
            .update(accessCode)
            .digest();

        const submittedHash = createHash("sha256")
            .update(submittedCode)
            .digest();

        // Reject unauthorized users (no translator)
        if (
            !submittedCode ||
            !timingSafeEqual(expectedHash, submittedHash)
        ) {
            return res.status(403).json({
                success: false,
                message: "Enter a valid access code to translate."
            });
        }
    }

    // Get translation mode
    const mode = process.env.TRANSLATION_MODE;

    // Ensure `mode` is configured
    if (
        mode !== "mock" &&
        mode !== "live"
    ) {
        return res.status(503).json({
            success: false,
            message: "Translation mode is not configured."
        });
    }

    // Request JSON data
    if (!req.is('application/json')) {
        return res.status(415).json({
            success: false,
            message: "Request must contain JSON data."
        });
    }

    // Set initial request as unknown until verified
    const body = /** @type {unknown} */ (req.body);

    // Verify request has JSON format
    if (
        body === null ||
        typeof body !== "object" ||
        Array.isArray(body)
    ) {
        return res.status(400).json({
            success: false,
            message: "Request body must be a JSON object."
        });
    }

    // Extract request data values
    const {
        sourceLanguage,
        targetLanguage,
        code
    } = /** @type {Record<string, unknown>} */ (body);

    //========================================================== INPUT VALIDATION

    // Check types before using methods or IDs
    if (
        typeof sourceLanguage !== "string" ||
        typeof targetLanguage !== "string" ||
        typeof code !== "string"
    ) {
        return res.status(400).json({
            success: false,
            message: 
                "Source language, target language, and code are required and must be strings."
        });
    }


    // Check whether languages are supported
    if (
        !isLanguageValid(sourceLanguage) ||
        !isLanguageValid(targetLanguage)
    ) {
        return res.status(400).json({
            success: false,
            message: "Unsupported programming language."
        });
    }

    // Prevent translating lang -> itself
    if (sourceLanguage === targetLanguage) {
        return res.status(400).json({
            success: false,
            message: "Select two different programming languages."
        });
    }

    // Handle empty submissions
    if (!code.trim()) {
        return res.status(400).json({
            success: false,
            message: "Source code cannot be empty."
        });
    }

    // Handle large submissions
    if (code.length > MAX_CODE_LENGTH) {
        return res.status(400).json({
            success: false,
            message: `Code cannot exceed ${MAX_CODE_LENGTH} characters.`
        });
    }

    // Confirm API key exists for "live" requests
    if (
        mode === "live" && 
        (
            !process.env.OPENAI_API_KEY ||
            !process.env.OPENAI_MODEL
        )
    ) {
        return res.status(503).json({
            success: false,
            message: "OpenAI API key or model is not configured. Check '.env' file."
        });
    }


    //========================================================== TRANSLATION REQUEST

    try {
        // Call translation service
        const result = await translateCode(
            sourceLanguage,
            targetLanguage,
            code
        );

        // Handle untranslated code
        if (result.status === "unsupported") {
            return res.status(422).json({
                success: false,
                mode,
                message: result.explanation,
                warnings: result.warnings
            });
        }

        // Success response
        return res.status(200).json({
            success: true,

            mode, // mock or model result

            data: {
                sourceLanguage,
                targetLanguage,
                ...result
            }
        });
    } catch (err) {
        // Intitialize error shape
        const errorDetails = 
            err !== null && typeof err === "object"
                ? /** @type {Record<string, unknown>} */ (err)
                : {};
        
        const status = 
            typeof errorDetails.status === "number"
                ? errorDetails.status
                : undefined;

        // Log error
        console.error("Translation error:", {
            name: err instanceof Error ? err.name : "UnknownError",
            status
        });

        // Handle API usage / rate limit
        if (status === 429) {
            return res.status(503).json({
                success: false,
                message: 
                    "AI usage limit reached. Check API usage or billing."
            });
        }

        // Error message -> client
        return res.status(502).json({
            success: false,
            message: "Translation failed. Please try again."
        });
    }
} 
//----------------------------------- translate() -> END

//======================================================================================
//---------------------------------------------------------------------- [EXPORT MODULE]
module.exports = { translate };

//======================================================================================
//------------------------------------------------------------------------------ [NOTES]
/** NOTES:  
----------------------------------------------------------------------------**/
