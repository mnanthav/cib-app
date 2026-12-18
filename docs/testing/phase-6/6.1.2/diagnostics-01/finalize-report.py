"""Build final diagnostic evidence from actual probes, response, DOM and execution."""
from pathlib import Path
import hashlib
import json
import re
import subprocess
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parents[4]
read = lambda name: json.loads((ROOT / name).read_text(encoding="utf-8-sig"))
restricted = read("environment-verification.json")
allowed = read("environment-network-authorized.json")
service = read("outputs/T15-service.json")
http = read("outputs/T15-http-response.json")
dom = read("outputs/T15-dom.json")
execution = read("execution/T15.json")
baseline = read("execution/BASE-T15.json")
original = (ROOT / "inputs/T15.js").read_text()
raw = service["result"]["explanation"]
expected_refs = re.findall(r"`([^`]+)`", raw)
expected_text = re.sub(r"`([^`]+)`", r"\1", raw)
checks = dict(
    source_fixture_matches=service["sourceCode"] == dom["sourceCode"] == original,
    live_http_200=http["httpStatus"] == 200 and http["body"]["mode"] == "live" and dom["mode"] == "Live",
    code_unchanged=service["result"]["translatedCode"] == http["body"]["data"]["translatedCode"] == dom["translatedCode"] == (ROOT / "outputs/T15.py").read_text(),
    raw_explanation_preserved=raw == http["body"]["data"]["explanation"],
    expected_output=execution["actual_stdout"] == baseline["actual_stdout"] == "different\ntruthy\n",
    inline_code_contents=[item["textContent"] for item in dom["inlineCode"]] == expected_refs,
    html_code_elements=all(item["tagName"] == "CODE" for item in dom["inlineCode"]),
    delimiters_not_visible="`" not in dom["explanationInnerText"],
    regular_text_preserved=dom["explanationTextContent"] == dom["explanationInnerText"] == expected_text,
    pre_wrap_style=dom["whiteSpace"] == "pre-wrap",
    no_code_fences="```" not in dom["translatedCode"],
    no_captured_frontend_errors=not any(item["level"] in {"error", "warn"} for item in read("outputs/browser-logs.json")),
    both_servers_stopped=all(not p["running_after"] for p in read("cleanup.json")["processes"]),
)
assert all(checks.values()), checks
before = read("integrity-before.json")
changed = [n for n, sha in before.items() if not (REPO / n).is_file()
           or hashlib.sha256((REPO / n).read_bytes()).hexdigest() != sha]
integrity = dict(utc=datetime.now(timezone.utc).isoformat(), files_checked=len(before),
                 changed_baseline_files=changed, baseline_preserved=not changed,
                 git_status=subprocess.check_output(["git", "status", "--short"], cwd=REPO, text=True))
assert not changed
(ROOT / "integrity-after.json").write_text(json.dumps(integrity, indent=2))
(ROOT / "verification.json").write_text(json.dumps(dict(utc=datetime.now(timezone.utc).isoformat(),
    checks=checks, inline_code_count=len(expected_refs), warning_formatting="NOT TESTED",
    multiline_explanation_spacing="NOT TESTED", no_sensitive_environment_values_recorded=True), indent=2))
log = (ROOT / "backend-sanitized.log").read_text()
requests = re.findall(r"POST /api/translate (\d{3}) ([\d.]+) ms - (\d+)", log)
usage = re.findall(r"Translator token usage: \{ input: (\d+), output: (\d+) \}", log)
assert len(requests) == len(usage) == 1
tokens_in, tokens_out = map(int, usage[0])
results = dict(test_id="T15", http_status=200, mode="live", expected_stdout="different\ntruthy\n",
    actual_stdout=execution["actual_stdout"], translation_accuracy="PASS", explanation_accuracy="PASS (exact fixture)",
    personality="PASS", inline_code_rendering="PASS (observed explanation)", warning_formatting="NOT TESTED",
    multiline_explanation_spacing="NOT TESTED", overall="PASS", live_requests=1,
    input_tokens=tokens_in, output_tokens=tokens_out,
    safety_review="Only assignments, type(), identity/equality comparisons, list literal, conditional expressions and print. No imports, file/network/shell/process operations.")
(ROOT / "results.json").write_text(json.dumps(results, indent=2))
(ROOT / "api-usage.md").write_text(f"""# Diagnostics 01 — API usage

| Translation | HTTP | Backend ms | Input tokens | Output tokens |
|---|---|---|---|---|
| T15 JavaScript → Python (one submission) | 200 / live | {requests[0][1]} | {tokens_in} | {tokens_out} |

- **Exactly one live translation request**, no resubmission and zero configured SDK retries. No T18 or other regression translation.
- Before authorization: one unauthenticated GET to OpenAI `/v1/models` failed locally with EACCES; one explicit MongoDB DNS check and one connection invocation failed.
- After explicit network authorization: one unauthenticated OpenAI GET returned 401 (reachable); one MongoDB connection plus read-only ping succeeded, then disconnected. A separate backend startup connection also succeeded.
- No model generation occurred during preflight. API key was not sent on either unauthenticated reachability probe. Existing credentials are used internally only by the normal backend/driver paths.
- One restricted-context loopback health check failed with Windows socket permission error 10013; one network-enabled health check returned 200. Neither was a translation.
- No application-level automatic retry. The MongoDB driver retains its existing internal DNS-timeout retry behavior; no driver settings changed.
- Actual token counts come from the service log, not account billing. Cost, balance, and account usage were not inspected.
- Existing model, low reasoning, 2,000-token output cap, 45-second SDK timeout, zero SDK retries, and 60-second frontend timeout unchanged.
""", encoding="utf-8")
(ROOT / "translation-outputs.md").write_text("""# Diagnostics 01 — T15 output

HTTP 200; live; target Python. Returned code was not edited before execution.

```python
""" + service["result"]["translatedCode"] + """
```

Exact original explanation (including delimiter backticks):

```text
""" + raw + """
```

Rendered explanation:

```text
""" + dom["explanationInnerText"] + """
```

Warnings returned: none. Actual original and translated stdout, both exit 0 with empty stderr:

```text
different
truthy
```

Evidence: [service return](outputs/T15-service.json), [local HTTP response](outputs/T15-http-response.json), [DOM/HTML](outputs/T15-dom.json), [unchanged Python](outputs/T15.py), [execution](execution/T15.json), [source baseline](execution/BASE-T15.json), [screenshot](screenshots/T15-js-to-py.jpg).
""", encoding="utf-8")
report = f"""# Phase 6.1.2 — Diagnostics 01

## Outcome

**Network blocker resolved for this test session; the single authorized T15 retest PASS.** MongoDB DNS/connect/ping and OpenAI transport reachability passed in network-enabled execution. The unchanged backend connected to MongoDB, `/api/health` returned 200 with `ok: true`, frontend compiled successfully, and T15 at **http://localhost:3000/translate** returned HTTP 200/live. Its unchanged Python output was exactly `different` followed by `truthy`.

No application source, credential, `.env`, Atlas setting, model, reasoning effort, dependency or API-limit change was needed. No T18 or other regression request was sent. Both test-started server processes and the frontend child were stopped after testing.

## Diagnosis and evidence limits

The restricted-context OpenAI probe returned `AggregateError` with `EACCES` before any HTTP response; MongoDB DNS/connectivity also failed. After authorization, the same preflight operations passed with network-enabled execution. A loopback health request also reproduced Windows socket error 10013 in the restricted context and succeeded in the permitted context. This comparison isolates the **execution context's network restrictions as the current testing blocker**. No persistent system/network permission or database-access setting was changed.

The exact exception behind regression-01's historical 502 remains unavailable because that launcher's allowlist discarded the controller error line. The controlled comparison and successful unchanged live translation make the same environment restriction a strong explanation, not a recovered historical stack trace. MongoDB is not used by the translation service itself; its connection is a separate backend startup requirement.

Restricted results are retained in [environment-verification.json](environment-verification.json), and the earlier diagnostic report is preserved in [diagnostic-results-pre-authorization.md](diagnostic-results-pre-authorization.md). Authorized results: [environment-network-authorized.json](environment-network-authorized.json). The backend log contains the initial preflight summary and later real application events in order.

## Preparation and scope

- Reviewed latest AGENTS.md, Git branch/status/diff, regression-01 reports/log/launcher, database/OpenAI configuration, translation controller/service, translator formatting component, dependency manifests/lockfiles, and backend health route.
- Branch `capstone-final`; the two user-modified application files remained the baseline. No Project Timeline.md was found in the repository inventory.
- Node v22.24.0; all checked direct frontend/backend dependencies available and matching their lockfiles. Required environment entries were nonempty; values were not printed. Development/live confirmed; VERCEL flag absent.
- Explicit user network authorization applied only to connectivity checks and one T15 retest. There was no extra authorization prompt, translation retry, or later phase.

## Test results

| ID | Description / input | Expected | Actual | Status |
|---|---|---|---|---|
| D01 | Node executable | v22.24.0 | v22.24.0 | PASS |
| D02 | Installed direct client/server dependencies vs locks | Present/matching | All checked packages present/matching | PASS |
| D03 | Required environment entries; live/development flags | Present; correct mode | Confirmed without secret values | PASS |
| D04 | Restricted unauthenticated OpenAI reachability | HTTP transport response | Local EACCES, no HTTP response | BLOCKED (historical context check) |
| D05 | Restricted MongoDB DNS/connection | Successful connection | Failed, then disconnected | BLOCKED (historical context check) |
| D06 | Authorized OpenAI unauthenticated `/v1/models` | HTTP response; no generation | 401, reachable | PASS |
| D07 | Authorized MongoDB DNS/connect/read-only ping | Success then disconnect | All successful | PASS |
| D08 | Actual backend MongoDB startup | Connected event | Connected, readyState 1 | PASS |
| D09 | Backend `/api/health` after DB connected | HTTP 200, ok:true | HTTP 200, ok:true in permitted context | PASS |
| D10 | Frontend startup at localhost:3000 | Successful compilation | Compiled successfully | PASS |
| T15 | Exact original JavaScript → Python | HTTP 200/live; different / truthy | HTTP 200/live; exact stdout, exit 0 | **PASS** |

One orchestration detail: the first health check was run in the restricted shell and failed before reaching the backend. The frontend process was started before the corrected permitted-context health check; both DB connection and successful health were verified **before** the single live submission. There was no repeated translation.

## T15 acceptance, evaluated separately

| Area | Result | Finding |
|---|---|---|
| Translation accuracy | PASS (exact fixture) | Correct Python; exit 0, empty stderr; stdout `different` and `truthy`. |
| Strict equality | PASS (fixture) | Exact type plus value check distinguishes integer 5 from string 5. |
| Empty-array truthiness | PASS (fixture) | `values is not None` keeps the known empty list truthy, preserving this source array's branch. |
| Technical explanation | PASS (fixture) | Accurately describes both implemented checks and actual outputs. |
| CiB personality | PASS | Third-person “CiB”; no first-person self-reference; calm, approachable and focused on why the checks differ. No forced slang; humor is optional. |
| HTML inline code | PASS | Six real CODE elements: {', '.join('`' + x + '`' for x in expected_refs)}. Contents match raw references exactly. |
| Delimiter backticks / regular text | PASS | No visible delimiter backticks; rendered text equals raw explanation with delimiters removed. |
| Multiple references | PASS | All six references render in order, no content loss. |
| Text wrapping | PASS for observed paragraph | `white-space: pre-wrap`; rendered text preserved; visual wrapping normal. |
| Explicit multiline/paragraph spacing | NOT TESTED | Returned explanation was one paragraph with no explicit line breaks; no extra request made. |
| Success-warning / error-warning formatting | NOT TESTED | No warnings returned; no fabricated warning or extra request. |
| No Markdown code fences | PASS | Returned/HTTP/displayed/executed code matches and contains no fences. |
| Frontend errors | PASS for observed flow | No captured console errors/warnings; rendered successful result. |
| Overall T15 | **PASS** | Functional, explanation, personality and observed formatting criteria satisfied. |

This is not proof of universal JavaScript equality or truthiness emulation: a Python exact-type test and an `is not None` condition are suitable for these fixed values but do not emulate every JavaScript value. No expanded semantic input was requested or tested. No warning was necessary for this fixed program, and no unsupported behavior claim is inferred.

Safety review before execution: only assignments, `type`, equality/identity, a list literal, conditional expressions and `print`; no imports, dynamic evaluation, file/network/shell/process operations. Code executed unchanged in a disposable directory with the earlier runner's environment allowlist, Python `-I` and 20-second timeout. This is process/directory isolation, not a hardened OS sandbox. [Original execution](execution/BASE-T15.json), [translated execution](execution/T15.json).

## Prior versus current T15

| Run | HTTP/result | Output | Explanation | Overall |
|---|---|---|---|---|
| Original Phase 6.1.2 | 200/live | different / falsy | Incorrectly claimed truthiness was handled | FAIL |
| regression-01 | 502, no translation | None | None | BLOCKED |
| diagnostics-01 authorized retest | 200/live | different / truthy | Matches returned checks | **PASS** |

Earlier reports remain untouched. This single pass does not complete the eight-case regression suite; T18 and the remaining six translations were not submitted in this diagnostic task.

## QA-only diagnostic changes

[launch-server.py](launch-server.py) now retains the exact sanitized controller `Translation error: {{ name, status }}` shape, safe projected error name/class/HTTP status/known connection and DNS codes, MongoDB outcome, token usage, HTTP statuses and timestamped process lifecycle. [observe.cjs](observe.cjs) provides pass-through in-memory observers; it preserves successful values and rethrows original exceptions. It saves the local application response's allowed fields separately from diagnostic errors. No sensitive upstream error body, URI, authorization header, raw error message or stack is retained.

The sanitizer's synthetic offline checks passed. Its initial restricted-stage allowlist omitted MongoDB's DNS error code; known DNS codes were added before the authorized run without repeating a restricted probe. No real translation error occurred in the authorized run, so real controller-failure logging remains unexercised; no deliberate failing paid request was generated. QA observers/logging are test instrumentation, not application changes.

## API usage and evidence

Exactly **one** live translation submission, no retries: **{tokens_in} input / {tokens_out} output tokens**, actual service log counts. Backend response time {requests[0][1]} ms. Account billing and dollar cost were not inspected. [Full usage summary](api-usage.md).

- [Backend sanitized log](backend-sanitized.log), [frontend log](frontend-sanitized.log), [health response](health.json).
- [HTTP status/application response](outputs/T15-http-response.json), [original service return](outputs/T15-service.json), [original and rendered explanation/code](translation-outputs.md).
- [DOM/HTML extraction](outputs/T15-dom.json), [browser console](outputs/browser-logs.json), [render/content comparisons](verification.json).
- [Full-page screenshot](screenshots/T15-js-to-py.jpg): selected languages, complete original/generated code, Live badge, explanation and inline code. Neither textarea overflowed, so no additional capture was necessary.
- [Cleanup](cleanup.json): both verified test Node processes no longer running. Windows cleanup required the permitted execution context; the frontend tree was terminated. Launcher exit codes reflect forced test cleanup, not runtime test failure.
- [Integrity](integrity-after.json): {len(before)} baseline files checked, zero changed. Application source, `.env` hashes and all prior phases/regression-01 evidence preserved. Earlier diagnostic summaries are archived with `-pre-authorization` filenames.

## Next steps and stop point

The current testing environment blocker is resolved by using the authorized network-enabled context for backend/external checks. No app fix is proposed from this diagnosis. Keep the safe QA launcher for any separately authorized continuation. T18 and remaining regression checks still require review/authorization before proceeding; no later phase, deployment or Git mutation occurred. Stop here for user review.
"""
(ROOT / "diagnostic-results.md").write_text(report, encoding="utf-8")
manifest = {str(p.relative_to(ROOT)): dict(bytes=p.stat().st_size, sha256=hashlib.sha256(p.read_bytes()).hexdigest())
            for p in ROOT.rglob("*") if p.is_file() and p.name != "evidence-manifest.json"}
(ROOT / "evidence-manifest.json").write_text(json.dumps(manifest, indent=2))
print(json.dumps(dict(overall="PASS", live_requests=1, input_tokens=tokens_in, output_tokens=tokens_out,
    baseline_files_checked=len(before), changed=changed, checks=checks, evidence_files=len(manifest))))
