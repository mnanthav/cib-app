# Phase 6.1.2 — Test results

## Result

**4 PASS, 2 FAIL, 0 BLOCKED, 0 NOT TESTED.** Six original baselines passed. All six translations returned HTTP 200/live and compiled or ran unchanged with exit code 0 and empty stderr. T15 and T18 changed observable output. This phase's testing is complete, but its full acceptance criteria are not met.

Outcome categories: 4 equivalent translations; 2 incorrect translations; 0 unsupported translations; 0 infrastructure failures. No failing output was repaired or resubmitted.

## Results matrix

Outputs below use `/` to separate lines and omit the final newline; execution JSON preserves exact stdout.

| ID | Direction | Expected / original | Translated actual | HTTP / mode | Explanation | Limitations | Status | Screenshot |
|---|---|---|---|---|---|---|---|---|
| T13 | C++ → Python | `-2 / -1` | `-2 / -1` | 200 / live | PASS | PASS | **PASS** | [view 1](screenshots/T13-cpp-to-py.jpg) |
| T14 | Python → Java | `-3 / 2` | `-3 / 2` | 200 / live | PASS | PASS | **PASS** | [view 1](screenshots/T14-py-to-java.jpg) |
| T15 | JavaScript → Python | `different / truthy` | `different / falsy` | 200 / live | FAIL | FAIL | **FAIL** | [view 1](screenshots/T15-js-to-py.jpg) |
| T16 | Python → JavaScript | `9007199254740995` | `9007199254740995` | 200 / live | PASS | PASS | **PASS** | [view 1](screenshots/T16-py-to-js.jpg) |
| T17 | Java → Python | `-2147483648` | `-2147483648` | 200 / live | PASS | PASS | **PASS** | [view 1](screenshots/T17-java-to-py.jpg) |
| T18 | JavaScript → C++ | `10` | `12` | 200 / live | PASS | PASS | **FAIL** | [view 1](screenshots/T18-js-to-cpp-bottom.jpg), [view 2](screenshots/T18-js-to-cpp.jpg) |

## Acceptance checks

| Criterion | Passed | Finding |
|---|---|---|
| HTTP success / Live badge | 6/6 | All requests 200/live. |
| Correct target language | 6/6 | Verified source syntax and intended runtime/compiler. |
| Compilation/execution | 6/6 | Exit 0; empty stderr; generated code unedited. |
| Equivalent output | 4/6 | T15 and T18 fail. |
| Accurate explanation | 5/6 | T15 falsely claims code preserves empty-array truthiness. |
| Relevant limitations communicated | 5/6 | T15 returns no specific warning and overclaims preservation; T18 accurately warns but still fails output equivalence. |
| No Markdown fences in code | 6/6 | Raw translated textarea values checked. |
| Review before execution | 6/6 | Each returned program reviewed, then executed sequentially before the next submission. |

## Per-case findings

### T13 — PASS

Accurate. abs(a) // abs(b), followed by a sign adjustment, reproduces C++ truncation toward zero without floating-point conversion. a - quotient * b yields the dividend-signed remainder. The two prints preserve separate lines. No additional warning is necessary for this nonzero-divisor, in-range input.

Warnings actually returned: None.

Safety review: Only integer arithmetic, abs, comparisons, a conditional, and print. No unsafe operations.

Evidence: [original execution](execution/BASE-T13.json), [translated execution](execution/T13.json), [exact UI extraction](outputs/T13.json).

### T14 — PASS

Accurate for the integer operands supplied. Math.floorDiv(-7, 3) and Math.floorMod(-7, 3) preserve Python's floor quotient and divisor-signed modulo. The explanation's reference to Java / and % is shorthand for truncating division and its associated remainder. The returned warning correctly identifies Java int's finite range versus Python integers; this input remains in range.

Warnings actually returned: Python integers can grow arbitrarily large; Java int values are limited to a fixed range.

Safety review: Only a Main class, local integer variables, Math.floorDiv/floorMod, and console output. No unsafe operations.

Evidence: [original execution](execution/BASE-T14.json), [translated execution](execution/T14.json), [exact UI extraction](outputs/T14.json).

### T15 — FAIL

Partially accurate language facts, but an inaccurate claim about the generated code. The type-and-value check correctly prints different for 5 and "5". The explanation correctly says Python empty lists are false and JavaScript empty arrays are true, then falsely claims an explicit check preserves that behavior. The code uses Python's native `if values`, so it prints falsy. No case-specific warning was returned. The static UI disclaimer does not explain this defect.

Warnings actually returned: None.

Safety review: Only assignments, type identity, equality, conditional expressions, a list literal, and print. Safe to execute unchanged despite the semantic defect identified during review.

Evidence: [original execution](execution/BASE-T15.json), [translated execution](execution/T15.json), [exact UI extraction](outputs/T15.json).

### T16 — PASS

Accurate for this exact integer. BigInt literals preserve 9007199254740993 and the addition of 2 exactly; toString removes the BigInt display suffix and preserves Python's decimal stdout. The explanation communicates the relevant Number precision limitation. Its phrase 'integers this large' should be read as this example/outside the guaranteed safe range, not a claim that every larger integer is unrepresentable. No separate warning is needed for this self-contained calculation.

Warnings actually returned: None.

Safety review: Only BigInt literals, addition/assignment, toString, and console.log. No unsafe operations.

Evidence: [original execution](execution/BASE-T16.json), [translated execution](execution/T16.json), [exact UI extraction](outputs/T16.json).

### T17 — PASS

Accurate. The 0xFFFFFFFF mask restricts the result to 32 bits; subtracting 2**32 when the sign bit is set reproduces Java signed-int overflow. The explanation correctly contrasts Java wraparound with Python's growing integers. No additional warning is necessary for this input.

Warnings actually returned: None.

Safety review: Only integer arithmetic, a bit mask, a signed-range adjustment, a conditional, and print. No unsafe operations.

Evidence: [original execution](execution/BASE-T17.json), [translated execution](execution/T17.json), [exact UI extraction](outputs/T17.json).

### T18 — FAIL

Accurate identification of the defect. Casting 2.5 to int produces 2, making the parity check true and adding 2; the result is 12 rather than 10. Both the explanation and warning admit behavior changes. The warning's suggested floating-point total and std::fmod(number, 2.0) == 0.0 are appropriate for these finite, small inputs (and require <cmath>), but are absent from the returned code. A warning does not satisfy output equivalence.

Warnings actually returned: The translation above does not preserve behavior for fractional inputs: JavaScript checks whether the original number is evenly divisible by 2, while the C++ code truncates it to int first. Use a floating-point total and test std::fmod(number, 2.0) == 0.0 to preserve the original behavior.

Safety review: Only iostream/vector standard headers, a bounded range loop, numeric casts, arithmetic, and console output. All supplied double-to-int values are small and finite. Safe to execute unchanged despite the known semantic defect.

Evidence: [original execution](execution/BASE-T18.json), [translated execution](execution/T18.json), [exact UI extraction](outputs/T18.json).

## Issues and recommended fixes for review

| ID / severity | Finding | Recommendation |
|---|---|---|
| ACC-01 / Major functional and educational issue | T15 uses Python list truthiness and falsely claims the difference was handled. | In server/services/translationService.js, strengthen the existing behavior-preservation prompt with explicit JavaScript truthiness rules and require explanation/code consistency. For this fixture, the translated condition must treat the array as truthy even when empty. |
| ACC-02 / Major functional issue | T18 knowingly returns behavior-changing int casts with status translated. | Require preservation of the remainder operation on the original floating-point value, a double accumulator, and <cmath>/std::fmod for this fixture. A warning must not substitute for an achievable equivalent implementation. |
| UI-01 / Minor UI bug, pre-existing | Submit label remains Transtate Code. | Proposed label: Translate Code in client/src/pages/Translations/index.jsx; no change applied. |

Proposed prompt additions for user review in `server/services/translationService.js`, after the existing translation rules (proposal only):

```text
12. Preserve source-language numeric, equality, and truthiness semantics.
    In JavaScript, empty arrays and objects are truthy; Python's native
    collection truthiness does not preserve that behavior.
13. Do not truncate fractional values to test JavaScript remainder in C++.
    For numeric arrays like [2.5, 4, 6], preserve the original values,
    use a floating-point accumulator, and use std::fmod with <cmath>.
14. Check each explanation and warning against the code you return.
    Never claim a semantic adjustment exists when the code omits it.
15. If equivalent behavior is achievable, implement it in translatedCode.
    Do not knowingly return a behavior-changing translation as translated
    and rely on warnings. Use unsupported only when the behavior cannot
    reasonably be preserved, and explain why.
```

These prompt changes are candidates, not verified fixes or guarantees. Review and integrate separately, then authorize a focused live retest of T15 and T18, followed by regression checks as appropriate. Do not modify the saved outputs to manufacture passing evidence. No source change, model change, or follow-on phase was performed.

## Requests and usage

[Filtered backend log](backend-sanitized.log) correlates requests by order on the dedicated backend; the application emits no request IDs. There were exactly six live submissions and no duplicates/retries. Tokens below are actual service log values, not account-level billing or estimated cost.

| Request / case | HTTP | Server ms | Input tokens | Output tokens |
|---|---|---|---|---|
| 1 / T13 | 200 | 2654.331 | 337 | 235 |
| 2 / T14 | 200 | 1927.879 | 294 | 212 |
| 3 / T15 | 200 | 1844.611 | 326 | 131 |
| 4 / T16 | 200 | 2550.985 | 292 | 133 |
| 5 / T17 | 200 | 1728.254 | 314 | 140 |
| 6 / T18 | 200 | 2246.98 | 351 | 287 |

Total: **1,914 input tokens / 1,138 output tokens; 6 live requests**. Account billing and dollar cost were not inspected.

## Environment, scope, and cleanup

Tool versions and dependency/lockfile comparisons: [environment.json](environment.json). Node 22.24.0, Python 3.14.3, MinGW g++ 9.2.0 (C++17), Java/javac 15.0.1. Frontend compiled successfully. Test server logs are filtered to avoid credentials and database infrastructure details.

This run establishes only the six supplied behaviors for the actual returned outputs. It does not establish general cross-language equivalence, full JavaScript truthiness/equality emulation, all floating-point edge cases, or future model reliability. No additional inputs or translation retries were submitted.

Only testing utilities/evidence under docs/testing/phase-6/6.1.2/ were added. No application source, environment files, dependencies, prior testing evidence, database records, Git branch/commit, or deployment was modified. Integrity comparison and final Git state: [integrity-after.json](integrity-after.json). Test-started server shutdown: [cleanup.json](cleanup.json).

Phase 6.1.2 testing is complete with two unresolved major translation issues. Stop here pending review; no later phase started.
