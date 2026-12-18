# Phase 6.1.3 — API response evidence

Actual HTTP integration against the unchanged Express application in temporary **mock** mode. 17 requests cover V01–V13, with three missing-property and three type subcases. Exact padded inputs are retained in the linked JSON files. Each case also passed a subsequent health request.

## V01 — PASS

Expected HTTP **200**; actual **200**.

Input: `{"sourceLanguage": "js", "targetLanguage": "py", "code": "console.log(\"Hello, World!\");"}`

Content-Type: `application/json`. [Full request, response and checks](outputs/V01.json).

```json
{
  "success": true,
  "mode": "mock",
  "data": {
    "sourceLanguage": "js",
    "targetLanguage": "py",
    "status": "translated",
    "translatedCode": "print(\"Hello, World!\")",
    "explanation": "Python uses `print()` instead of `console.log()` to display output.",
    "warnings": []
  }
}
```

## V02 — PASS

Expected HTTP **400**; actual **400**.

Input: `{"sourceLanguage": "js", "targetLanguage": "js", "code": "console.log(\"Hello, World!\");"}`

Content-Type: `application/json`. [Full request, response and checks](outputs/V02.json).

```json
{
  "success": false,
  "message": "Select two different programming languages."
}
```

## V03 — PASS

Expected HTTP **400**; actual **400**.

Input: `{"sourceLanguage": "ruby", "targetLanguage": "py", "code": "console.log(\"Hello, World!\");"}`

Content-Type: `application/json`. [Full request, response and checks](outputs/V03.json).

```json
{
  "success": false,
  "message": "Unsupported programming language."
}
```

## V04 — PASS

Expected HTTP **400**; actual **400**.

Input: `{"sourceLanguage": "js", "targetLanguage": "ruby", "code": "console.log(\"Hello, World!\");"}`

Content-Type: `application/json`. [Full request, response and checks](outputs/V04.json).

```json
{
  "success": false,
  "message": "Unsupported programming language."
}
```

## V05 — PASS

Expected HTTP **400**; actual **400**.

Input: `{"sourceLanguage": "js", "targetLanguage": "py", "code": ""}`

Content-Type: `application/json`. [Full request, response and checks](outputs/V05.json).

```json
{
  "success": false,
  "message": "Source code cannot be empty."
}
```

## V06 — PASS

Expected HTTP **400**; actual **400**.

Input: `{"sourceLanguage": "js", "targetLanguage": "py", "code": " \t\r\n  "}`

Content-Type: `application/json`. [Full request, response and checks](outputs/V06.json).

```json
{
  "success": false,
  "message": "Source code cannot be empty."
}
```

## V07-sourceLanguage — PASS

Expected HTTP **400**; actual **400**.

Input: `{"targetLanguage": "py", "code": "console.log(\"Hello, World!\");"}`

Content-Type: `application/json`. [Full request, response and checks](outputs/V07-sourceLanguage.json).

```json
{
  "success": false,
  "message": "Source language, target language, and code are required and must be strings."
}
```

## V07-targetLanguage — PASS

Expected HTTP **400**; actual **400**.

Input: `{"sourceLanguage": "js", "code": "console.log(\"Hello, World!\");"}`

Content-Type: `application/json`. [Full request, response and checks](outputs/V07-targetLanguage.json).

```json
{
  "success": false,
  "message": "Source language, target language, and code are required and must be strings."
}
```

## V07-code — PASS

Expected HTTP **400**; actual **400**.

Input: `{"sourceLanguage": "js", "targetLanguage": "py"}`

Content-Type: `application/json`. [Full request, response and checks](outputs/V07-code.json).

```json
{
  "success": false,
  "message": "Source language, target language, and code are required and must be strings."
}
```

## V08-sourceLanguage — PASS

Expected HTTP **400**; actual **400**.

Input: `{"sourceLanguage": 12, "targetLanguage": "py", "code": "console.log(\"Hello, World!\");"}`

Content-Type: `application/json`. [Full request, response and checks](outputs/V08-sourceLanguage.json).

```json
{
  "success": false,
  "message": "Source language, target language, and code are required and must be strings."
}
```

## V08-targetLanguage — PASS

Expected HTTP **400**; actual **400**.

Input: `{"sourceLanguage": "js", "targetLanguage": [], "code": "console.log(\"Hello, World!\");"}`

Content-Type: `application/json`. [Full request, response and checks](outputs/V08-targetLanguage.json).

```json
{
  "success": false,
  "message": "Source language, target language, and code are required and must be strings."
}
```

## V08-code — PASS

Expected HTTP **400**; actual **400**.

Input: `{"sourceLanguage": "js", "targetLanguage": "py", "code": {}}`

Content-Type: `application/json`. [Full request, response and checks](outputs/V08-code.json).

```json
{
  "success": false,
  "message": "Source language, target language, and code are required and must be strings."
}
```

## V09 — PASS

Expected HTTP **200**; actual **200**.

Input: Supported hello-world code + ASCII spaces; exact code length 4000.

Content-Type: `application/json`. [Full request, response and checks](outputs/V09.json).

```json
{
  "success": true,
  "mode": "mock",
  "data": {
    "sourceLanguage": "js",
    "targetLanguage": "py",
    "status": "translated",
    "translatedCode": "print(\"Hello, World!\")",
    "explanation": "Python uses `print()` instead of `console.log()` to display output.",
    "warnings": []
  }
}
```

## V10 — PASS

Expected HTTP **400**; actual **400**.

Input: Supported hello-world code + ASCII spaces; exact code length 4001.

Content-Type: `application/json`. [Full request, response and checks](outputs/V10.json).

```json
{
  "success": false,
  "message": "Code cannot exceed 4000 characters."
}
```

## V11 — PASS

Expected HTTP **400**; actual **400**.

Input: `"{\"sourceLanguage\":\"js\","`

Content-Type: `application/json`. [Full request, response and checks](outputs/V11.json).

```json
{
  "success": false,
  "message": "Request body contains invalid JSON."
}
```

## V12 — PASS

Expected HTTP **415**; actual **415**.

Input: `{"sourceLanguage": "js", "targetLanguage": "py", "code": "console.log(\"Hello, World!\");"}`

Content-Type: `text/plain`. [Full request, response and checks](outputs/V12.json).

```json
{
  "success": false,
  "message": "Request must contain JSON data."
}
```

## V13 — PASS

Expected HTTP **422**; actual **422**.

Input: `{"sourceLanguage": "js", "targetLanguage": "py", "code": "console.log(42);"}`

Content-Type: `application/json`. [Full request, response and checks](outputs/V13.json).

```json
{
  "success": false,
  "mode": "mock",
  "message": "Mock mode only provides test for (js -> py) hello world output",
  "warnings": []
}
```

## Simulations

S01–S06 are isolated module tests, not provider integration. [Exact inputs and simulated controller responses](outputs/simulated-results.json). X01–X06 are synthetic loopback HTTP fixtures, not application-server or OpenAI responses. [Proxy request/response events](outputs/proxy-events.jsonl). X05 deliberately delays its response beyond the existing 60-second Axios timeout.
