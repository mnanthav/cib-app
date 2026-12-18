"""Document the stopped regression run; never invent a translation or execution."""
from pathlib import Path
import hashlib
import importlib.util
import json
import subprocess
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parents[4]
cases = json.loads((ROOT / "cases.json").read_text())
before = json.loads((ROOT / "integrity-before.json").read_text())
changed = [name for name, sha in before.items()
           if not (REPO / name).is_file() or hashlib.sha256((REPO / name).read_bytes()).hexdigest() != sha]
integrity = dict(utc=datetime.now(timezone.utc).isoformat(), files_checked=len(before),
                 changed_baseline_files=changed, baseline_preserved=not changed,
                 git_status=subprocess.check_output(["git", "status", "--short"], cwd=REPO, text=True))
(ROOT / "integrity-after.json").write_text(json.dumps(integrity, indent=2) + "\n")

lines = ["# Phase 6.1.2 — Regression 01 test cases", "", "## Objective", "",
         "Retest T15 and T18 against the user's updated source, then run T13, T14, T16, T17, T07, T09 only if both pass. Maximum eight live requests, sequential, no retries. Evaluate accuracy, explanations, personality, and inline rendering separately.", "",
         "## Preparation", "",
         "- Reviewed current AGENTS.md, branch/status/diff, saved translation service/component, controller, route/API helper, server entrypoint, OpenAI configuration/constants, DB configuration, manifests, lockfiles, and prior Phase 6.1.1/6.1.2 evidence.",
         "- Branch: `capstone-final`; HEAD `1decbc710470c6ebcf4f9a6c88ea0ad66af94e03`. The user's two modified source files are the baseline. No Project Timeline.md was found in the repository file inventory.",
         "- Settings, installed/locked dependencies, compiler/runtime versions and limits: [environment.json](environment.json). Existing model and low reasoning retained; no model recommendation or pricing estimate.",
         "- Copied the exact original fixture bytes and reused the earlier run-reviewed.py without changing its content. Original SHA-256 values are in [cases.json](cases.json). Earlier evidence remains unchanged.",
         "- Test-started Node backend/client use existing `.env` files unchanged; server development/live on 5514 and browser at http://localhost:3000/translate. Frontend compiled successfully.",
         "- QA-only capture-live.cjs is a pass-through wrapper around the service return value to preserve raw code/explanation/warnings. It writes only successful service returns. No application source file is changed. This request threw before a return, so raw-responses/ is empty.", "",
         "## Procedure and acceptance", "",
         "1. Review and execute exact Stage 1 originals using the prior runner in disposable directories and an environment allowlist. Both baseline programs are trusted console-only arithmetic/conditionals; no file/network/shell operations.",
         "2. Submit T15 once through the actual UI. Save the error DOM, browser logs, screenshots, and filtered backend status. Do not retry.",
         "3. Stop all further live requests after the failed Stage 1 attempt. No T18 or Stage 2 submission.",
         "4. A functional pass requires HTTP 200/live, correct target language, unchanged generated code compiling/running, exact stdout, accurate explanation, and necessary warnings. Acknowledged incorrect behavior still fails.",
         "5. Personality requires approachable, accurate explanations, third-person self-reference if present, and no first-person self-reference. Naming CiB or using slang every time is unnecessary.",
         "6. Rendering requires real HTML code elements, preserved inline contents/plain text/spacing, hidden delimiter backticks, multiple references handled, no code fences or frontend errors. Warning branches are NOT TESTED without returned warnings.",
         "7. No generated program was returned or executed. Directory/process isolation in the reused runner is not a hardened OS sandbox; manual safety review is mandatory before any execution.", "", "## Cases", ""]
langs = {"js": "javascript", "py": "python", "cpp": "cpp", "java": "java"}
for c in cases:
    lines += [f"### {c['id']} — {c['source']} → {c['target']}", "", c["description"], "",
              f"Input: [inputs/{c['filename']}](inputs/{c['filename']})", "",
              f"```{langs[c['source']]}", c["code"].rstrip(), "```", "", "Expected stdout:", "",
              "```text", c["expected"].rstrip(), "```", "",
              "Actual: HTTP 502; no translated code. Status: BLOCKED (service failure)." if c["id"] == "T15" else "Actual: No request sent. Status: NOT TESTED (Stage 1 stop condition).", ""]
(ROOT / "test-cases.md").write_text("\n".join(lines), encoding="utf-8")

results = []
for c in cases:
    results.append(dict(id=c["id"], source=c["source"], target=c["target"], expected_stdout=c["expected"],
                        http=502 if c["id"] == "T15" else None,
                        translation_accuracy="NOT TESTED", explanation_accuracy="NOT TESTED",
                        personality="NOT TESTED", inline_code_rendering="NOT TESTED",
                        overall_status="BLOCKED" if c["id"] == "T15" else "NOT TESTED",
                        actual="Service error; no code returned" if c["id"] == "T15" else "Not submitted after Stage 1 stop condition"))
(ROOT / "results.json").write_text(json.dumps(results, indent=2) + "\n")
rows = ["| ID | Previous output / status | Expected | Current actual | Translation accuracy | Explanation accuracy | Personality | Inline code | Overall |",
        "|---|---|---|---|---|---|---|---|---|"]
prior = {"T15": "different / falsy — FAIL", "T18": "12 — FAIL", "T13": "-2 / -1 — PASS", "T14": "-3 / 2 — PASS",
         "T16": "9007199254740995 — PASS", "T17": "-2147483648 — PASS", "T07": "12 — PASS", "T09": "12 — PASS"}
for c in cases:
    expected = " / ".join(c["expected"].splitlines())
    tid = c["id"]
    actual = "HTTP 502; no translation" if tid == "T15" else "Not submitted"
    status = "BLOCKED" if tid == "T15" else "NOT TESTED"
    rows.append(f"| {tid} | {prior[tid]} | `{expected}` | {actual} | NOT TESTED | NOT TESTED | NOT TESTED | NOT TESTED | **{status}** |")
report = """# Phase 6.1.2 — Regression 01 results

## Result

**Regression verification BLOCKED: 0 PASS, 0 semantic FAIL, 1 BLOCKED, 7 NOT TESTED.** One T15 submission returned HTTP 502 in 50.764 ms. No translated code, explanation, warning, or Live badge was produced. The response failed the HTTP-success acceptance check; translation accuracy remains unmeasured. This is a service/infrastructure blocker, not evidence that the old truthiness bug remains or is fixed.

Per the explicit stop condition, no further live request was made. T18 and Stage 2 were not submitted. Stages 3 and 4 could not be evaluated from generated content. No retry, manual repair, or later testing phase occurred.

## Previous versus current

Earlier outcomes below are historical evidence, not current results: [Phase 6.1.2](../test-results.md) and [Phase 6.1.1](../../6.1.1/test-results.md). Outputs use `/` for separate lines.

""" + "\n".join(rows) + """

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
"""
(ROOT / "test-results.md").write_text(report, encoding="utf-8")
(ROOT / "translation-outputs.md").write_text("""# Regression 01 — Translation outputs

No generated translation was returned. The following records preserve the actual failed attempt; no earlier output is substituted as current evidence.

| ID | Generated code | Original explanation / warnings | Rendered explanation | Execution |
|---|---|---|---|---|
| T15 | Empty textarea after HTTP 502 | None returned | No result section or Live badge | Not executed; no program returned |
| T18 | No request | None | None | Not executed |
| T13, T14, T16, T17, T07, T09 | No requests | None | None | Not executed |

T15 exact source: [inputs/T15.js](inputs/T15.js). Actual UI/selected languages/empty output/error: [outputs/T15-error.json](outputs/T15-error.json). Screenshots: [full page](screenshots/T15-error.jpg), [additional view](screenshots/T15-error-bottom.jpg). The service-return observer wrote no raw response because the service threw before returning. HTTP 502 comes from the dedicated backend log, not a captured HTTP response body.

Reviewed original executions: [T15](execution/BASE-T15.json) and [T18](execution/BASE-T18.json). They are source baselines only, not generated-code results.
""", encoding="utf-8")
(ROOT / "api-usage-summary.md").write_text("""# Regression 01 — API usage summary

| Local submission | Case | HTTP | Backend ms | Input tokens | Output tokens |
|---|---|---|---|---|---|
| 1 | T15 JavaScript → Python | 502 | 50.764 | Unknown / not logged | Unknown / not logged |

- Planned maximum: eight live requests. Actual local translation submissions: **one**, sequential; no retry.
- T18, T13, T14, T16, T17, T07, T09 skipped after Stage 1 error.
- Backend was configured development/live; existing model and low reasoning, 2,000 output-token cap, 45-second SDK timeout, zero SDK retries and 60-second frontend timeout preserved.
- Zero successful service returns; no token-usage line. Do not interpret missing usage as zero tokens or zero cost. Provider receipt/billing/account balance were not inspected and remain unknown.
- Evidence: [backend-sanitized.log](backend-sanitized.log), [environment.json](environment.json).
""", encoding="utf-8")
print(json.dumps(integrity, indent=2))
