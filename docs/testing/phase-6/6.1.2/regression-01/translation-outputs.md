# Regression 01 — Translation outputs

No generated translation was returned. The following records preserve the actual failed attempt; no earlier output is substituted as current evidence.

| ID | Generated code | Original explanation / warnings | Rendered explanation | Execution |
|---|---|---|---|---|
| T15 | Empty textarea after HTTP 502 | None returned | No result section or Live badge | Not executed; no program returned |
| T18 | No request | None | None | Not executed |
| T13, T14, T16, T17, T07, T09 | No requests | None | None | Not executed |

T15 exact source: [inputs/T15.js](inputs/T15.js). Actual UI/selected languages/empty output/error: [outputs/T15-error.json](outputs/T15-error.json). Screenshots: [full page](screenshots/T15-error.jpg), [additional view](screenshots/T15-error-bottom.jpg). The service-return observer wrote no raw response because the service threw before returning. HTTP 502 comes from the dedicated backend log, not a captured HTTP response body.

Reviewed original executions: [T15](execution/BASE-T15.json) and [T18](execution/BASE-T18.json). They are source baselines only, not generated-code results.
