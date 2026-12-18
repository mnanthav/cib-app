# Phase 6.1.2 — Regression 01 results

## Result

**Regression verification BLOCKED: 0 PASS, 0 semantic FAIL, 1 BLOCKED, 7 NOT TESTED.** One T15 submission returned HTTP 502 in 50.764 ms. No translated code, explanation, warning, or Live badge was produced. The response failed the HTTP-success acceptance check; translation accuracy remains unmeasured. This is a service/infrastructure blocker, not evidence that the old truthiness bug remains or is fixed.

Per the explicit stop condition, no further live request was made. T18 and Stage 2 were not submitted. Stages 3 and 4 could not be evaluated from generated content. No retry, manual repair, or later testing phase occurred.

## Previous versus current

Earlier outcomes below are historical evidence, not current results: [Phase 6.1.2](../test-results.md) and [Phase 6.1.1](../../6.1.1/test-results.md). Outputs use `/` for separate lines.

| ID | Previous output / status | Expected | Current actual | Translation accuracy | Explanation accuracy | Personality | Inline code | Overall |
|---|---|---|---|---|---|---|---|---|
| T15 | different / falsy — FAIL | `different / truthy` | HTTP 502; no translation | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | **BLOCKED** |
| T18 | 12 — FAIL | `10` | Not submitted | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | **NOT TESTED** |
| T13 | -2 / -1 — PASS | `-2 / -1` | Not submitted | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | **NOT TESTED** |
| T14 | -3 / 2 — PASS | `-3 / 2` | Not submitted | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | **NOT TESTED** |
| T16 | 9007199254740995 — PASS | `9007199254740995` | Not submitted | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | **NOT TESTED** |
| T17 | -2147483648 — PASS | `-2147483648` | Not submitted | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | **NOT TESTED** |
| T07 | 12 — PASS | `12` | Not submitted | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | **NOT TESTED** |
| T09 | 12 — PASS | `12` | Not submitted | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | **NOT TESTED** |

## Stage 1 evidence

- T15 exact original executed successfully: `different / truthy` (separate lines), exit 0, empty stderr. [Baseline execution](execution/BASE-T15.json).
- T18 exact original executed successfully: `10`, exit 0, empty stderr. [Baseline execution](execution/BASE-T18.json). Its live translation was never submitted.
- T15 selected JavaScript → Python with the exact source fixture. Actual alert: “The translation service encountered an error ): Check the server.” The translated textarea was empty.
- [Backend log](backend-sanitized.log): exactly one `POST /api/translate`, HTTP 502, 67-byte response. No token-usage line. [DOM extraction](outputs/T15-error.json), [screenshot](screenshots/T15-error.jpg), [additional view](screenshots/T15-error-bottom.jpg).
- [Browser logs](outputs/browser-logs.json): React DevTools informational message only; no captured error/warning. The application remained rendered and displayed the service error. This does not verify the result-formatting branches.

## Independent acceptance results

| Area | Result | Evidence / limitation |
|---|---|---|
| Original Stage 1 baselines | PASS, 2/2 | Exact expected stdout, exit 0. |
| T15 HTTP success | FAIL | HTTP 502 rather than 200. |
| Live configuration | PASS (configuration only) | Current development/live settings; no successful Live badge. |
| Generated target/code execution | NOT TESTED | No generated program. |
| T15 strict equality/empty-array truthiness | NOT TESTED | No translation to inspect or execute. |
| T18 fractional values/remainder/output | NOT TESTED | Stopped before submission. |
| Explanation technical accuracy | NOT TESTED | No generated explanation. |
| CiB personality / third-person narration | NOT TESTED | No generated explanation or warning. |
| HTML code elements / removed delimiter backticks | NOT TESTED | No formatted result content. |
| Inline contents/plain text/multiple references | NOT TESTED | No formatted result content. |
| Paragraph spacing/line breaks | NOT TESTED | No returned explanation. Source inspection alone is insufficient. |
| Success-warning and error-warning formatting | NOT TESTED | No warning returned; no extra request generated. |
| No Markdown fences in generated code | NOT TESTED | Empty output cannot establish this. |
| Frontend compile/error presentation | PASS (limited) | Compiled successfully; service alert rendered; no captured browser errors. |
| Backend service syntax | PASS (limited) | `node --check server/services/translationService.js`, exit 0. This does not exercise its live call. |

## Findings and proposed next step

**Major testing blocker — T15 service error.** The current controller maps non-429 exceptions from the service to HTTP 502. The evidence proves that path was reached but cannot distinguish provider rejection, connection failure, or a service processing exception. The log launcher retained status/usage lines only and discarded the controller's error-name/status line, so the underlying cause is not available in this run. No API/token/billing claim is inferred from the 50.764 ms duration.

No application fix is justified by this evidence alone. For a separately authorized retest, first improve the QA launcher's allowlist to retain the controller's sanitized `Translation error` name/status and a safe error-class/code observer (never credential values, headers, or full upstream bodies). Then investigate the identified cause before resuming T15. Do not change model/reasoning or the saved failing evidence. This report proposes that follow-up; it does not execute it.

**Additional infrastructure blocker — database connection failure.** After the T15 error, the unchanged backend's startup connection failed and its process exited with code 1. This is recorded in backend-sanitized.log with host/details omitted. No successful database connection was observed. This supports investigating the test environment's external connectivity, but does not establish the cause of the earlier translation error: translation does not query MongoDB in the inspected path. Review safe connection error codes and reachability before another live run; do not change credentials or records based on this evidence alone.

**Minor existing UI issue:** the submit button still reads `Transtate Code`. This did not cause the backend error. No unrelated source correction was applied.

## API usage

One local translation submission; zero retries; seven planned submissions skipped. No successful service return and no token-usage record. Whether the request reached the provider, consumed tokens, or incurred billing is **unknown**. See [api-usage-summary.md](api-usage-summary.md).

## Integrity, cleanup, and limits

The two user-modified source files are preserved as the baseline. All previously inventoried tracked files, `.env` file hashes, and prior testing evidence match the before-run inventory; details in [integrity-after.json](integrity-after.json). Only the new regression-01 evidence/scripts were intentionally added. No dependency installation, environment-file/model/reasoning edit, database-record operation, commit, push, branch creation, or deployment was performed.

The unchanged server entrypoint initiated its existing database connection, which failed and exited the backend. No database endpoint was requested; database host/details were never recorded. The frontend process was stopped explicitly; both test-started Node processes are no longer running, as recorded in [cleanup.json](cleanup.json). The frontend dev server was used; no production build or wider QA phase was run. Stop here for user review.
