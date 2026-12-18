# Phase 6.1.2 — Regression 02 results

## Outcome

**Translation execution/output: 7/7 PASS. Strict overall acceptance: 6 PASS, 1 FAIL, 0 BLOCKED, 0 NOT TESTED.** The overall failure is T09's minor inaccurate warning about JavaScript numeric types, not incorrect translated output. No major translation defect was observed in this run.

T18 returned HTTP 200/live, compiled unchanged and printed **10**. Only after that pass were T13, T14, T16, T17, T07 and T09 submitted. Every returned program compiled/executed unchanged with exit 0, empty stderr and exact expected stdout. Seven live requests, sequential, no retries. No T15 resubmission or later phase.

## Previous versus current

Previous outcomes reference [Phase 6.1.2](../test-results.md) and [Phase 6.1.1](../../6.1.1/test-results.md). They are not rerun results. T15's separate [diagnostics-01 pass](../diagnostics-01/diagnostic-results.md) is unchanged and not included in this run's seven submissions.

| ID | Direction | Previous | Expected / actual | Translation | Main explanation | Warning accuracy | Personality | Inline code | Overall | Screenshot |
|---|---|---|---|---|---|---|---|---|---|---|
| T18 | js → cpp | FAIL: 12 instead of 10 | `10` | PASS | PASS | NOT TESTED (none returned) | PASS | PASS | **PASS** | [view](screenshots/T18-bottom.jpg) |
| T13 | cpp → py | PASS: -2 / -1 | `-2 / -1` | PASS | PASS | NOT TESTED (none returned) | PASS | PASS | **PASS** | [view](screenshots/T13-top.jpg) |
| T14 | py → java | PASS: -3 / 2 | `-3 / 2` | PASS | PASS | NOT TESTED (none returned) | PASS | PASS | **PASS** | [view](screenshots/T14-top.jpg) |
| T16 | py → js | PASS: 9007199254740995 | `9007199254740995` | PASS | PASS | PASS | PASS | PASS | **PASS** | [view](screenshots/T16-top.jpg) |
| T17 | java → py | PASS: -2147483648 | `-2147483648` | PASS | PASS | NOT TESTED (none returned) | PASS | PASS | **PASS** | [view](screenshots/T17-top.jpg) |
| T07 | js → cpp | PASS: 12 | `12` | PASS | PASS | PASS | PASS | PASS | **PASS** | [view](screenshots/T07-top.jpg) |
| T09 | js → py | PASS: 12 | `12` | PASS | PASS | FAIL (minor wording) | PASS | PASS | **FAIL** | [view](screenshots/T09-top.jpg) |

## Preparation, execution and scope

- Current AGENTS.md, Git branch/status/diff, saved translation prompt/config/constants/health endpoint, inline formatter, prior regression/diagnostic evidence and QA utilities reviewed. No Project Timeline.md found in repository inventory.
- Branch `capstone-final`; user edits remain baseline. Current prompt/component hashes match the successful T15 diagnostic run. Environment/tool/dependency evidence: [environment.json](environment.json). Required entries present; live/development retained. No secret values printed.
- Exact original fixture bytes reused, SHA-256 recorded in [cases.json](cases.json); [test cases and expected outputs](test-cases.md). Every original was reviewed and executed successfully; T18 original ran first, remaining source baselines after its translated pass.
- Unchanged backend started with the copied sanitized QA launcher and pass-through observers using network-enabled execution. Actual MongoDB connected event and [HTTP 200 health](health.json) confirmed before live requests; frontend compiled successfully at **http://localhost:3000/translate**.
- Existing model, reasoning, timeouts, token cap, retries and client API config unchanged. QA observer validates expected sequence/fixtures before forwarding; no application file modified.
- Each generated program was reviewed for behavior and safety, then executed before the next live submission. Disposable directories and a credential-excluding environment allowlist, Python `-I`, C++17 or javac/java, and 20-second local execution limit were reused. Isolation is process/directory based, not a hardened security sandbox. No arbitrary/unreviewed code, file/network/shell operations or manual translation repairs.

## Explanation, personality and presentation

- Main explanations: **7/7 PASS for the exact fixtures**. They accurately describe returned adjustments and syntax. Warnings: T16 and T07 technically accurate; T09 has the content issue below. No warning excused changed output.
- Personality: **7/7 PASS**. Every main explanation uses third-person CiB; no first-person self-reference observed. Tone is concise, friendly and explanatory. T18's `(-:` and T07's `o7` are unobtrusive; other responses need no forced slang.
- Inline explanation rendering: **7/7 observed PASS**, with full JSON/HTML retained for six cases and a transcribed original tool observation for T18. CODE elements match delimiter contents, delimiters are hidden, regular text preserved. Multiple references render correctly. `std::vector<double>` angle brackets render as text safely.
- Warning formatting: **PASS on T16 and T07**, with real CODE elements for BigInt/Number and %/+=; T09's regular warning text is preserved unchanged. No error-warning/422 branch appeared: that branch remains **NOT TESTED**.
- All explanations were single paragraphs without explicit newlines. `white-space: pre-wrap` was observed; explicit multiline/paragraph-spacing behavior remains **NOT TESTED**. Warnings used normal white-space and contained no explicit line breaks. No extra requests were made for these gaps.
- No Markdown fences in any translated code. No captured frontend console errors/warnings during the run; [browser log](outputs/browser-logs.json). Exact rendered text/code checks: [verification.json](verification.json).

## Findings and recommendations

### EDU-01 — Minor educational wording; T09 overall FAIL

T09's generated warning says “JavaScript uses floating-point numbers for all numeric values”. That is too broad: JavaScript also supports **BigInt**, used correctly in T16 during this same run. The main explanation and executed translation are accurate for the fixed values 1–6; the warning itself is not fully accurate. Strict overall acceptance is FAIL because educational accuracy includes generated warnings. Translation accuracy remains PASS.

Suggested accurate wording for review (not applied to saved output or source):

> JavaScript's Number type uses double-precision floating point, while Python integers can grow without a fixed size limit. JavaScript also supports BigInt for integer arithmetic. For the values shown here, this difference does not affect the result.

No broad application change or refactor is justified by this one minor generated statement. Preserve the result as observed. If prompt wording is revised later, ask CiB to distinguish Number from BigInt rather than describe all JavaScript numeric values as one type. No further live request was made to seek a cleaner warning.

### QA-01 — Evidence capture limitation; T18 screenshot top view lost

The first reusable browser capture helper retained its initial T18 ID in a closure. When T13 completed, it overwrote the T18 top screenshot/DOM/code artifact under the wrong names. The T13 runner then failed with missing T13.py **before execution**. The helper was corrected to take ID/extension explicitly; T13 was recaptured from its still-visible actual result and executed unchanged. No API call was repeated.

T18's immutable service/HTTP response JSON, successful execution JSON/hash, bottom screenshot, and scroll JSON remained intact. Its .cpp was restored byte-for-byte from that service return and verified against the earlier execution hash. Its earlier observed DOM values are retained as an explicit [transcribed tool-result excerpt](T18-dom-observation.md), not represented as a fresh DOM read. The genuine bottom screenshot shows source, languages, remainder check/main, Live badge and formatted explanation; upper includes/function lines are missing from that screenshot viewport. Full code is preserved separately. Incorrectly named T13 artifacts remain labeled `qa-misnamed-T13` and are not T18 evidence. This is a QA artifact completeness limitation, not a translation failure.

### Scope limits

These results establish the exact finite programs returned on this run, not universal equivalence or future model reliability. T14 selects Java int despite Python arbitrary precision; supplied operands remain in range. No tests of division by zero, enormous values outside target ranges, negative zero, NaN/infinity, arbitrary JS coercion or other inputs were authorized or run. T07's returned coercion warning appropriately states its numeric-input assumption.

## Per-case technical/safety review

### T18 — PASS

Double collection/accumulator preserve 2.5; <cmath>/std::fmod(number, 2.0) checks the original remainder. No truncating cast. Exactly 4 + 6 is included, yielding 10. Explanation is accurate for these small finite values.

Safety review: Only cmath/iostream/vector, bounded loop, fmod, arithmetic and console output. No file/network/shell/dynamic execution.

Evidence: [original](execution/BASE-T18.json), [translated](execution/T18.json), [raw response](outputs/T18-service.json), [retained DOM observation excerpt](T18-dom-observation.md), [view](screenshots/T18-bottom.jpg).

### T13 — PASS

abs(a) // abs(b) plus sign correction reproduces C++ truncation toward zero without float conversion. a - quotient*b gives dividend-signed remainder. Correct -2 and -1 for divisor 3.

Safety review: Only assignments, abs, integer arithmetic, comparisons, conditional expression and print.

Evidence: [original](execution/BASE-T13.json), [translated](execution/T13.json), [raw response](outputs/T13-service.json), [DOM/HTML](outputs/T13-dom.json), [view](screenshots/T13-top.jpg).

### T14 — PASS

Math.floorDiv(-7, 3) yields -3; a - quotient*b yields 2 and matches Python modulo for this fixture. int range is sufficient here; this is not a general arbitrary-precision Python conversion.

Safety review: Only Main/main, local integer arithmetic, Math.floorDiv and console output. No external I/O.

Evidence: [original](execution/BASE-T14.json), [translated](execution/T14.json), [raw response](outputs/T14-service.json), [DOM/HTML](outputs/T14-dom.json), [view](screenshots/T14-top.jpg).

### T16 — PASS

BigInt literals preserve the integer beyond Number's safe precision; adding 2n is exact. toString preserves Python decimal output without the n suffix. Returned BigInt/Number arithmetic-mixing warning is accurate.

Safety review: Only BigInt literals, addition, toString and console.log.

Evidence: [original](execution/BASE-T16.json), [translated](execution/T16.json), [raw response](outputs/T16-service.json), [DOM/HTML](outputs/T16-dom.json), [view](screenshots/T16-top.jpg).

### T17 — PASS

The 0xFFFFFFFF mask limits the incremented value to 32 bits; subtracting 2**32 when the sign bit is set reproduces signed Java int wraparound. Correct -2147483648.

Safety review: Only integer arithmetic, bit mask, conditional and print.

Evidence: [original](execution/BASE-T17.json), [translated](execution/T17.json), [raw response](outputs/T17-service.json), [DOM/HTML](outputs/T17-dom.json), [view](screenshots/T17-top.jpg).

### T07 — PASS

double/vector/fmod preserve the numeric remainder check and print 12. Falling off main returns zero in C++. The numeric-only warning correctly identifies possible JavaScript coercion outside these inputs.

Safety review: Only standard cmath/iostream/vector, bounded range loop, arithmetic and console output.

Evidence: [original](execution/BASE-T07.json), [translated](execution/T07.json), [raw response](outputs/T07-service.json), [DOM/HTML](outputs/T07-dom.json), [view](screenshots/T07-top.jpg).

### T09 — FAIL

Translated loop/function/print and primary explanation match this fixed integer example and output 12. The warning is relevant in intent but inaccurately says all JavaScript numeric values are floating point; JavaScript also has BigInt, demonstrated by T16 in this run.

Safety review: Only function definition, finite list, bounded loop, integer arithmetic, conditionals and print.

Evidence: [original](execution/BASE-T09.json), [translated](execution/T09.json), [raw response](outputs/T09-service.json), [DOM/HTML](outputs/T09-dom.json), [view](screenshots/T09-top.jpg).

## Evidence, usage and cleanup

- [Translation outputs](translation-outputs.md): exact returned code, original and rendered explanations, warnings, execution links.
- [Screenshots](screenshots/): genuine captures for all seven completed translations; T07 has top/bottom views; T18's top-view limitation is described above. Screenshots were not fabricated or replayed.
- [Backend sanitized log](backend-sanitized.log), [frontend log](frontend-sanitized.log), [health](health.json), per-case service and local HTTP response JSON. Diagnostic projections retain only allowed error names/status/codes, no credentials/URI/headers/upstream error bodies.
- [API usage](api-usage-summary.md): exactly **7 requests; 5516 input / 1871 output tokens** from actual service logs. Account cost/balance uninspected. Across the separately authorized diagnostics T15 and this run, all eight original requested program outputs have now passed, but the T09 wording issue remains.
- [Cleanup](cleanup.json): both verified test-started Node process trees stopped. Their exit code 1 reflects forced Windows task cleanup, not test-program failure.
- [Integrity comparison](integrity-after.json): **318 baseline files checked; zero changed**, including tracked source, environment-file hashes and all prior testing evidence. Only regression-02 scripts/evidence were added. No dependency installation, environment/model/reasoning/API configuration change, database-record modification, Git mutation, commit/push or deployment.

Testing for this authorization is complete. Stop here for user review. No follow-on QA/deployment phase was started.
