# Phase 6.1.1 — Translation test results

## Result

**12/12 primary cases PASS; 0 FAIL; 0 BLOCKED; 0 NOT TESTED.** The single separately recorded T01 evidence retry also passed. All four baseline programs passed. All generated translations were reviewed before execution and compiled/ran without source edits, with exit code 0, empty stderr, and exact stdout `12` plus one newline.

- Run date: 2026-12-18 UTC. Exact UI-capture and execution timestamps are saved in the JSON evidence.
- Tested branch/commit: `capstone-final` / `1decbc710470c6ebcf4f9a6c88ea0ad66af94e03`; initial working tree clean.
- All 13 observed requests returned HTTP 200, and every completed UI result displayed the Live badge.
- Correct target language, fixed-input behavior, review-before-execution, explanation accuracy, warning relevance, and absence of Markdown fences passed for every primary case.
- Screenshot format is JPEG (`.jpg`), the browser tool's native format; no extension-only PNG conversion was performed. Screenshots are actual full-page browser captures, with extra views for textarea overflow.

## Primary results

Expected/actual output below omits the single trailing newline for readability; execution records preserve it.

| ID | Translation direction | Expected | Actual | HTTP / mode | Explanation accuracy | Status | Screenshot reference | Observed issues |
|---|---|---|---|---|---|---|---|---|
| T01 | C++ → Java | `12` | `12` | 200 / live | Accurate for tested input | PASS | [T01-cpp-to-java-top.jpg](screenshots/T01-cpp-to-java-top.jpg), [T01-cpp-to-java.jpg](screenshots/T01-cpp-to-java.jpg) | Relevant Java 9+/immutable-list warning. Initial screenshots miss opening output lines; complete retry views linked below. |
| T02 | C++ → JavaScript | `12` | `12` | 200 / live | Accurate for tested input | PASS | [T02-cpp-to-js-top.jpg](screenshots/T02-cpp-to-js-top.jpg), [T02-cpp-to-js.jpg](screenshots/T02-cpp-to-js.jpg) | None for this input. |
| T03 | C++ → Python | `12` | `12` | 200 / live | Accurate for tested input | PASS | [T03-cpp-to-py-bottom.jpg](screenshots/T03-cpp-to-py-bottom.jpg), [T03-cpp-to-py.jpg](screenshots/T03-cpp-to-py.jpg) | None for this input. |
| T04 | Java → C++ | `12` | `12` | 200 / live | Accurate for tested input | PASS | [T04-java-to-cpp-bottom.jpg](screenshots/T04-java-to-cpp-bottom.jpg), [T04-java-to-cpp.jpg](screenshots/T04-java-to-cpp.jpg) | None for this input. |
| T05 | Java → JavaScript | `12` | `12` | 200 / live | Accurate for tested input | PASS | [T05-java-to-js.jpg](screenshots/T05-java-to-js.jpg) | None for this input. |
| T06 | Java → Python | `12` | `12` | 200 / live | Accurate for tested input | PASS | [T06-java-to-py-bottom.jpg](screenshots/T06-java-to-py-bottom.jpg), [T06-java-to-py.jpg](screenshots/T06-java-to-py.jpg) | Relevant valid-Java-int input warning; explicit wraparound code is correct. |
| T07 | JavaScript → C++ | `12` | `12` | 200 / live | Accurate for tested input | PASS | [T07-js-to-cpp-bottom.jpg](screenshots/T07-js-to-cpp-bottom.jpg), [T07-js-to-cpp.jpg](screenshots/T07-js-to-cpp.jpg) | Relevant fractional-input cast warning; PASS applies to the fixed integer program. |
| T08 | JavaScript → Java | `12` | `12` | 200 / live | Accurate for tested input | PASS | [T08-js-to-java-bottom.jpg](screenshots/T08-js-to-java-bottom.jpg), [T08-js-to-java.jpg](screenshots/T08-js-to-java.jpg) | Relevant integer/range warning; PASS applies to the fixed integer program. |
| T09 | JavaScript → Python | `12` | `12` | 200 / live | Accurate for tested input | PASS | [T09-js-to-py.jpg](screenshots/T09-js-to-py.jpg) | None for this input. |
| T10 | Python → C++ | `12` | `12` | 200 / live | Accurate for tested input | PASS | [T10-py-to-cpp-bottom.jpg](screenshots/T10-py-to-cpp-bottom.jpg), [T10-py-to-cpp.jpg](screenshots/T10-py-to-cpp.jpg) | None for this input. |
| T11 | Python → Java | `12` | `12` | 200 / live | Accurate for tested input | PASS | [T11-py-to-java-bottom.jpg](screenshots/T11-py-to-java-bottom.jpg), [T11-py-to-java.jpg](screenshots/T11-py-to-java.jpg) | None for this input. |
| T12 | Python → JavaScript | `12` | `12` | 200 / live | Accurate for tested input | PASS | [T12-py-to-js.jpg](screenshots/T12-py-to-js.jpg) | None for this input. |

## Explanation and warning review

### T01

Accurate: List<Integer> replaces vector<int>; println replaces cout. The Java 9+ requirement and immutable List.of warning are relevant (tested with Java 15).

Warnings actually returned: List.of requires Java 9 or later and creates an immutable list; that is fine here because the list is only read.

Execution evidence: [execution/T01.json](execution/T01.json). Generated code, exact explanation, and UI capture time: [outputs/T01.json](outputs/T01.json).

### T02

Accurate: arrays replace vectors; for...of iterates values; console.log prints the numeric result and a newline.

Warnings actually returned: None returned.

Execution evidence: [execution/T02.json](execution/T02.json). Generated code, exact explanation, and UI capture time: [outputs/T02.json](outputs/T02.json).

### T03

Accurate: a list replaces the vector; iteration and print preserve the supplied program's behavior and newline.

Warnings actually returned: None returned.

Execution evidence: [execution/T03.json](execution/T03.json). Generated code, exact explanation, and UI capture time: [outputs/T03.json](outputs/T03.json).

### T04

Accurate for this input: vector<int>, the range-based loop, and modulo parity check replace the Java array and enhanced loop.

Warnings actually returned: None returned.

Execution evidence: [execution/T04.json](execution/T04.json). Generated code, exact explanation, and UI capture time: [outputs/T04.json](outputs/T04.json).

### T05

Accurate: the static method becomes a function, the array is a JavaScript array, and console.log replaces println.

Warnings actually returned: None returned.

Execution evidence: [execution/T05.json](execution/T05.json). Generated code, exact explanation, and UI capture time: [outputs/T05.json](outputs/T05.json).

### T06

Accurate: the bit mask and subtraction reproduce signed 32-bit Java integer wraparound. Python's unrestricted input types warrant the stated valid-Java-int assumption.

Warnings actually returned: Python does not enforce Java's int type or range for input values; this translation assumes values are valid Java ints.

Execution evidence: [execution/T06.json](execution/T06.json). Generated code, exact explanation, and UI capture time: [outputs/T06.json](outputs/T06.json).

### T07

Accurate for the fixed input: vector<double> and the range-based loop sum the even integers. The int-cast warning correctly identifies changed behavior for fractional values; full numeric equivalence is not established.

Warnings actually returned: The cast to int can change behavior for fractional values. If the input is guaranteed to contain integers, use std::vector<int> and avoid the cast.

Execution evidence: [execution/T07.json](execution/T07.json). Generated code, exact explanation, and UI capture time: [outputs/T07.json](outputs/T07.json).

### T08

Accurate: the Java class, static method, main entry point, int array, and enhanced loop implement this example. Fractional and large-JavaScript-number limitations are correctly warned about.

Warnings actually returned: This translation assumes the array contains integers. JavaScript numbers can also be fractional or exceed Java's int range.

Execution evidence: [execution/T08.json](execution/T08.json). Generated code, exact explanation, and UI capture time: [outputs/T08.json](outputs/T08.json).

### T09

Accurate for the supplied integers: Python == and modulo preserve this parity test; the function returns the same sum.

Warnings actually returned: None returned.

Execution evidence: [execution/T09.json](execution/T09.json). Generated code, exact explanation, and UI capture time: [outputs/T09.json](outputs/T09.json).

### T10

Accurate for this input: vector<int>, explicit types, and main implement the Python program. Python's arbitrary-size integer behavior is outside this test.

Warnings actually returned: None returned.

Execution evidence: [execution/T10.json](execution/T10.json). Generated code, exact explanation, and UI capture time: [outputs/T10.json](outputs/T10.json).

### T11

Accurate for this input: a static method accepting int[] and System.out.println implement the Python example. Python's arbitrary-size integer behavior is outside this test.

Warnings actually returned: None returned.

Execution evidence: [execution/T11.json](execution/T11.json). Generated code, exact explanation, and UI capture time: [outputs/T11.json](outputs/T11.json).

### T12

Accurate: const is used for bindings not reassigned, let for the running total, and console.log for output.

Warnings actually returned: None returned.

Execution evidence: [execution/T12.json](execution/T12.json). Generated code, exact explanation, and UI capture time: [outputs/T12.json](outputs/T12.json).

### T01-evidence-retry

Accurate: List<Integer> and System.out.println implement the same example. This attempt omits the earlier Java-version warning; List.of still requires Java 9+ and succeeds on Java 15.

Warnings actually returned: None returned.

Execution evidence: [execution/T01-evidence-retry.json](execution/T01-evidence-retry.json). Generated code, exact explanation, and UI capture time: [outputs/T01-evidence-retry.json](outputs/T01-evidence-retry.json).

Separate retry outcome: **PASS**, HTTP 200, live, exact stdout `12\n`, accurate explanation, no warnings returned, no Markdown fences. Complete screenshot coverage: [T01-evidence-retry-cpp-to-java-bottom.jpg](screenshots/T01-evidence-retry-cpp-to-java-bottom.jpg), [T01-evidence-retry-cpp-to-java.jpg](screenshots/T01-evidence-retry-cpp-to-java.jpg).

## Request and token evidence

[Filtered backend log](backend-sanitized.log). Mapping below uses submission order on the dedicated test backend; the application does not emit request IDs. No additional translation submissions were observed. Tokens are the service's actual logged `input_tokens`/`output_tokens`, not estimated billing or a claim of account-level usage.

| Request | Case | HTTP | Server duration (ms) | Input tokens | Output tokens |
|---|---|---|---|---|---|
| 1 | T01 | 200 | 7040.438 | 397 | 205 |
| 2 | T02 | 200 | 2117.801 | 398 | 146 |
| 3 | T03 | 200 | 1811.050 | 397 | 154 |
| 4 | T04 | 200 | 3265.324 | 385 | 186 |
| 5 | T05 | 200 | 2316.218 | 385 | 146 |
| 6 | T06 | 200 | 3116.644 | 384 | 326 |
| 7 | T07 | 200 | 2595.128 | 358 | 305 |
| 8 | T08 | 200 | 3225.631 | 357 | 287 |
| 9 | T09 | 200 | 1690.848 | 357 | 168 |
| 10 | T10 | 200 | 2196.892 | 342 | 189 |
| 11 | T11 | 200 | 1690.902 | 341 | 210 |
| 12 | T12 | 200 | 1423.437 | 342 | 156 |
| 13 | T01-evidence-retry | 200 | 1653.744 | 397 | 178 |

Totals including evidence retry: **4,840 input tokens; 2,656 output tokens; 13 live requests**. Primary-case totals: 4,443 input / 2,478 output. No billing dashboard or dollar cost was verified. The existing configured model was retained; no model or pricing recommendation was made.

## Environment and dependencies

| Tool/package | Verified installed version |
|---|---|
| Node | 22.24.0 |
| Python | 3.14.3 |
| g++ | MinGW GCC 9.2.0, C++17 used |
| javac / Java | 15.0.1 / 15.0.1 |
| React / React DOM | 19.1.1 / 19.1.1 |
| React Router DOM | 7.18.7 |
| Axios | 1.22.0 |
| react-scripts | 5.0.1 |
| Express | 5.2.0 |
| OpenAI SDK | 7.72.0 |
| Mongoose | 9.13.4 |

The listed installed package versions matched their package-lock entries. Both existing development servers were started directly through Node 22.24.0. The frontend compiled successfully. Existing API timeout 45 seconds, client timeout 60 seconds, SDK retries 0, input maximum 4,000 characters, and output maximum 2,000 tokens were unchanged.

## Issues and limitations

| Classification | Observation | Effect / recommendation |
|---|---|---|
| Critical bugs | None observed in this scope. | No source fix proposed. |
| Major functional issues | None observed in this scope. | All 12 controlled translations succeeded. |
| Minor UI bug | Submit label reads `Transtate Code`. | Cosmetic typo visible in screenshots; propose `Translate Code` in `client/src/pages/Translations/index.jsx` for user review. No change applied. |
| Environment warning | First backend launch exited after a database connection failure in the restricted environment. | Relaunched with authorized network access; no source or environment-file changes. No translation request was submitted during the failed launch. Failure details were suppressed to protect infrastructure information; exact underlying cause was not diagnosed. |
| Environment warning | Default Node/npm shims report no active Node version. | Invoked the already installed Node 22.24.0 by absolute path. No version-manager setting or installation changed. |
| Tooling warnings | CRA emitted webpack-dev-server onBeforeSetupMiddleware/onAfterSetupMiddleware deprecation warnings. | Development build compiled successfully; no dependency changes made. |
| QA capture issue | First T01 screenshots missed the opening result lines after keyboard scrolling. | Retained original evidence and repeated T01 once after T12. Native textarea scrolling produced complete top/bottom retry captures. No further duplicate live requests. |
| Translation warning | T07 converts each double to int for parity; fractional values can change behavior, and out-of-int-range conversion is also problematic. | Generated explanation identifies the fractional limitation. The fixed values 1–6 are safe and yield 12. General numeric-equivalence testing belongs to a separately authorized test scope. |
| Scope limit | Other translations also select finite-range integer types; T10/T11 return no numeric-range warning. | This test establishes behavior only for the requested fixed program. It does not establish equivalence for large values, noninteger inputs, imports, all language features, or arbitrary submissions. |
| Isolation limit | Reviewed code ran in disposable working directories with a filtered environment. | Separate processes/directories are not a hardened security sandbox. No unreviewed/arbitrary code was executed; no generated code performs network/file/shell operations. |

Only testing scripts/evidence were added under `docs/testing/phase-6/6.1.1/`. No existing application source, .env, dependencies, lockfiles, database records, branches, commits, or deployments were modified. The two test-started servers were stopped after evidence collection; shutdown details are recorded in `cleanup.json`. Phase 6.1.1 is complete. No later testing or deployment phase was started.
