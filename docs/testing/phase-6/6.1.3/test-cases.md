# Phase 6.1.3 — Test cases

## Scope and prerequisites

Use the latest saved application, branch `capstone-final`. Preserve source, environment files, dependencies and earlier evidence. Start a dedicated backend on 5516 and frontend on 3001 with process-only mock settings. Verify a genuine MongoDB readyState 1 event before integration tests. No database-record endpoint or live OpenAI call. Record sanitized JSON, browser DOM, actual screenshots and logs. Stop test servers when finished.

## Stage 1 — Actual backend HTTP integration

Base input: `{"sourceLanguage":"js","targetLanguage":"py","code":"console.log(\"Hello, World!\");"}`. Each response must have JSON content type, a boolean success flag, valid success data or a nonempty appropriate error message, no credentials/host/stack details, and a subsequent successful health request.

| ID | Input / description | Expected |
|---|---|---|
| V01 | Base supported fixture | 200, success true, mock, translated Python |
| V02 | targetLanguage js | 400, select different languages |
| V03 | sourceLanguage ruby | 400, unsupported language |
| V04 | targetLanguage ruby | 400, unsupported language |
| V05 | code empty string | 400, code cannot be empty |
| V06 | code spaces, tab and newline | 400, code cannot be empty |
| V07 | Omit each required property in three subcases | 400, required strings |
| V08 | Wrong source/target/code types in three subcases | 400, required strings |
| V09 | Base code padded with ASCII spaces to exactly 4000 characters | 200, mock success |
| V10 | Same padded to 4001 characters | 400, length limit |
| V11 | Truncated JSON body | 400, invalid JSON |
| V12 | Base JSON body with text/plain content type | 415, JSON required |
| V13 | js → py, console.log(42); | 422, unsupported mock, warnings array |

## Stage 2 — Actual browser integration

Each test records the alert/result, enabled controls, cleared loading state, request delta where measurable, and a screenshot. F05/F06 establish a fresh successful translation first. Screenshots include resulting states; setup successes are also captured.

| ID | Action | Expected |
|---|---|---|
| F01 | Set js → js and submit base code | Different-language alert, zero API submissions |
| F02 | js → py, empty code, submit | Empty-code alert, zero API submissions |
| F03 | Whitespace code, submit | Empty-code alert, zero API submissions |
| F04 | 4001-character padded code, submit | Length-limit alert, zero API submissions |
| F05 | Successful mock translation, edit source | Output, explanation and feedback clear without request |
| F06 | Successful mock translation, change target then source language | Stale output and details clear without request |
| F07 | Submit console.log(42); js → py | 422 message; loading clears; usable form |
| F08 | Stop only QA backend; submit valid fixture | Connectivity alert; no stale result; loading clears |
| F09 | Restart QA backend; verify DB; submit same fixture | HTTP 200, Mock badge and Python result; form usable |

## Stage 3 — Isolated failure simulations

Use fresh Node module loading and inject QA-only service doubles before loading the real controller. No real OpenAI client. S01: service throws status 500 → controller 502. S02: throws 429 → 503. S03: throws timeout error → 502. S04/S05: missing/invalid mode → 503 and no service call. S06: invoke the actual service with an injected OpenAI-client double that throws a timeout; no SDK/network call. Keep all simulations explicitly separate from actual integration. Review historical regression-01 502 evidence without replaying it.

## Additional UI fixtures

Use a QA-only local response proxy while preserving the actual React component and API configuration. X01: successful response with multiline explanation, inline backticks and a warning. X02: unsupported response warning with backticks. Verify actual DOM code elements, absence of delimiter backticks, preserved paragraph/newline text and screenshots. If practical, simulate HTTP 502/503 and a delayed request using the same proxy, clearly labeled simulations. Do not shorten application timeouts.

Executed additional fixture cases: X03 returned simulated HTTP 502 (expected generic service alert); X04 returned simulated rate-limit HTTP 503 (expected unavailable alert); X05 delayed the response 65 seconds (expected existing 60-second Axios timeout, loading clears); X06 returned success after X05 (expected same-form recovery without reload). X05 also records an intermediate loading screenshot with disabled source and language controls. None of these fixture requests are forwarded to a real provider.
