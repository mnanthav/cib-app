"""Build regression reports from actual captured response, DOM and execution files."""
from pathlib import Path
import hashlib
import json
import re
import subprocess
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parents[4]
read = lambda name: json.loads((ROOT / name).read_text(encoding="utf-8-sig"))
cases = read("cases.json")
logs = (ROOT / "backend-sanitized.log").read_text()
statuses = re.findall(r"POST /api/translate (\d{3}) ([\d.]+) ms - (\d+)", logs)
usage = re.findall(r"Translator token usage: \{ input: (\d+), output: (\d+) \}", logs)
assert len(statuses) == len(usage) == len(cases) == 7
assert len(re.findall(r'"kind":"translation-start"', logs)) == 7
assert all(not p["running_after"] for p in read("cleanup.json")["processes"])
assert not any(x["level"] in {"warn", "error"} for x in read("outputs/browser-logs.json"))
suffix = {"cpp": ".cpp", "java": ".java", "js": ".js", "py": ".py"}
checks = {}
results = []
notes = {
    "T18": ("Double collection/accumulator preserve 2.5; <cmath>/std::fmod(number, 2.0) checks the original remainder. No truncating cast. Exactly 4 + 6 is included, yielding 10. Explanation is accurate for these small finite values.",
             "Only cmath/iostream/vector, bounded loop, fmod, arithmetic and console output. No file/network/shell/dynamic execution."),
    "T13": ("abs(a) // abs(b) plus sign correction reproduces C++ truncation toward zero without float conversion. a - quotient*b gives dividend-signed remainder. Correct -2 and -1 for divisor 3.",
             "Only assignments, abs, integer arithmetic, comparisons, conditional expression and print."),
    "T14": ("Math.floorDiv(-7, 3) yields -3; a - quotient*b yields 2 and matches Python modulo for this fixture. int range is sufficient here; this is not a general arbitrary-precision Python conversion.",
             "Only Main/main, local integer arithmetic, Math.floorDiv and console output. No external I/O."),
    "T16": ("BigInt literals preserve the integer beyond Number's safe precision; adding 2n is exact. toString preserves Python decimal output without the n suffix. Returned BigInt/Number arithmetic-mixing warning is accurate.",
             "Only BigInt literals, addition, toString and console.log."),
    "T17": ("The 0xFFFFFFFF mask limits the incremented value to 32 bits; subtracting 2**32 when the sign bit is set reproduces signed Java int wraparound. Correct -2147483648.",
             "Only integer arithmetic, bit mask, conditional and print."),
    "T07": ("double/vector/fmod preserve the numeric remainder check and print 12. Falling off main returns zero in C++. The numeric-only warning correctly identifies possible JavaScript coercion outside these inputs.",
             "Only standard cmath/iostream/vector, bounded range loop, arithmetic and console output."),
    "T09": ("Translated loop/function/print and primary explanation match this fixed integer example and output 12. The warning is relevant in intent but inaccurately says all JavaScript numeric values are floating point; JavaScript also has BigInt, demonstrated by T16 in this run.",
             "Only function definition, finite list, bounded loop, integer arithmetic, conditionals and print."),
}
previous = {"T18": "FAIL: 12 instead of 10", "T13": "PASS: -2 / -1", "T14": "PASS: -3 / 2",
            "T16": "PASS: 9007199254740995", "T17": "PASS: -2147483648", "T07": "PASS: 12", "T09": "PASS: 12"}
output_lines = ["# Regression 02 — Actual translation outputs", "", "Exact raw code/explanations/warnings below come from the successful service returns. Generated code was reviewed and executed without corrections. Rendered text/HTML is saved separately.", ""]
rows = ["| ID | Direction | Previous | Expected / actual | Translation | Main explanation | Warning accuracy | Personality | Inline code | Overall | Screenshot |",
        "|---|---|---|---|---|---|---|---|---|---|---|"]
details = []
for index, c in enumerate(cases):
    tid = c["id"]
    raw = read(f"outputs/{tid}-service.json")
    http = read(f"outputs/{tid}-http-response.json")
    ex = read(f"execution/{tid}.json")
    base = read(f"execution/BASE-{tid}.json")
    code_file = ROOT / "outputs" / (tid + suffix[c["target"]])
    code = raw["result"]["translatedCode"]
    explanation = raw["result"]["explanation"]
    warnings = raw["result"]["warnings"]
    refs = re.findall(r"`([^`]+)`", explanation)
    plain = re.sub(r"`([^`]+)`", r"\1", explanation)
    ch = dict(source_exact=raw["sourceCode"] == c["code"] == (ROOT / "inputs" / c["filename"]).read_text(),
        http_live=http["httpStatus"] == 200 and http["body"]["mode"] == raw["mode"] == "live",
        languages=http["body"]["data"]["sourceLanguage"] == c["source"] and http["body"]["data"]["targetLanguage"] == c["target"],
        code_exact=code == code_file.read_text() == http["body"]["data"]["translatedCode"],
        execution_hash_matches=hashlib.sha256(code_file.read_bytes()).hexdigest() == ex["source_sha256"],
        execution_output=ex["status"] == base["status"] == "PASS" and ex["actual_stdout"] == base["actual_stdout"] == c["expected"],
        no_fences="```" not in code, primary_explanation_no_first_person=not re.search(r"\b(I|me|my)\b", explanation))
    if tid != "T18":
        dom = read(f"outputs/{tid}-dom.json")
        ch.update(dom_code_exact=dom["translatedCode"] == code,
            dom_mode=dom["mode"] == "Live", references=[x["textContent"] for x in dom["inlineCode"]] == refs,
            actual_code_elements=all(x["tagName"] == "CODE" for x in dom["inlineCode"]),
            regular_text=dom["explanationInnerText"] == dom["explanationTextContent"] == plain,
            no_visible_backticks="`" not in dom["explanationInnerText"], pre_wrap=dom["whiteSpace"] == "pre-wrap",
            warning_count=len(dom["warnings"]) == len(warnings))
        for wi, (warning, rendered) in enumerate(zip(warnings, dom["warnings"])):
            ch[f"warning_{wi}_code"] = rendered["codes"] == re.findall(r"`([^`]+)`", warning)
            ch[f"warning_{wi}_text"] = rendered["textContent"] == rendered["innerText"] == re.sub(r"`([^`]+)`", r"\1", warning)
        rendered_explanation = dom["explanationInnerText"]
        dom_link = f"[DOM/HTML](outputs/{tid}-dom.json)"
    else:
        # Explicitly transcribed earlier tool observation; never label a reconstructed file a fresh DOM capture.
        ch["dom_observation_retained_as_excerpt"] = (ROOT / "T18-dom-observation.md").exists()
        rendered_explanation = plain
        dom_link = "[retained DOM observation excerpt](T18-dom-observation.md)"
    assert all(ch.values()), (tid, ch)
    checks[tid] = ch
    warning_accuracy = "FAIL (minor wording)" if tid == "T09" else ("PASS" if warnings else "NOT TESTED (none returned)")
    overall = "FAIL" if tid == "T09" else "PASS"
    result = dict(id=tid, source=c["source"], target=c["target"], http=200, mode="live",
        expected_stdout=c["expected"], actual_stdout=ex["actual_stdout"], translation_accuracy="PASS", explanation_accuracy="PASS (fixed fixture)",
        warning_accuracy=warning_accuracy, personality="PASS", inline_code_rendering="PASS (observed)",
        overall=overall, severity="Minor educational wording" if tid == "T09" else None,
        input_tokens=int(usage[index][0]), output_tokens=int(usage[index][1]),
        screenshot_completeness="PARTIAL: original top view lost; genuine bottom view retained" if tid == "T18" else "PASS",
        safety_review=notes[tid][1])
    results.append(result)
    shot = f"[view](screenshots/{tid}-bottom.jpg)" if tid == "T18" else f"[view](screenshots/{tid}-top.jpg)"
    shown = " / ".join(c["expected"].splitlines())
    rows.append(f"| {tid} | {c['source']} → {c['target']} | {previous[tid]} | `{shown}` | PASS | PASS | {warning_accuracy} | PASS | PASS | **{overall}** | {shot} |")
    output_lines += [f"## {tid} — {c['source']} → {c['target']}", "", f"HTTP 200/live. Expected and actual stdout: `{shown}`.", "",
        "```" + {"cpp":"cpp","java":"java","js":"javascript","py":"python"}[c["target"]], code, "```", "",
        "Original explanation (with backticks):", "", "```text", explanation, "```", "", "Rendered explanation:", "", "```text", rendered_explanation, "```", "",
        "Original warnings:", "", *( ["```text", "\n".join(warnings), "```"] if warnings else ["None."] ), "",
        f"Evidence: [service](outputs/{tid}-service.json), [HTTP response](outputs/{tid}-http-response.json), {dom_link}, [execution](execution/{tid}.json), {shot}.", ""]
    details += [f"### {tid} — {overall}", "", notes[tid][0], "", "Safety review: " + notes[tid][1], "",
                f"Evidence: [original](execution/BASE-{tid}.json), [translated](execution/{tid}.json), [raw response](outputs/{tid}-service.json), {dom_link}, {shot}.", ""]
totals = dict(input=sum(r["input_tokens"] for r in results), output=sum(r["output_tokens"] for r in results), live_requests=7)
(ROOT / "results.json").write_text(json.dumps(dict(results=results, totals=totals,
    translation_accuracy=dict(PASS=7, FAIL=0), overall=dict(PASS=6, FAIL=1, BLOCKED=0, NOT_TESTED=0)), indent=2))
(ROOT / "verification.json").write_text(json.dumps(checks, indent=2))
(ROOT / "translation-outputs.md").write_text("\n".join(output_lines), encoding="utf-8")
usage_lines = ["# Regression 02 — API usage", "", "Exactly seven live translation requests, sequential, one per fixture, no retries. No extra requests for personality or formatting. T15 was not repeated.", "",
               "| Order | Case | HTTP | Backend ms | Input tokens | Output tokens |", "|---|---|---|---|---|---|"]
for i, c in enumerate(cases):
    usage_lines.append(f"| {i+1} | {c['id']} | {statuses[i][0]} | {statuses[i][1]} | {usage[i][0]} | {usage[i][1]} |")
usage_lines += ["", f"Total: **{totals['input']} input / {totals['output']} output tokens** (actual service log counts). Account billing, dollar cost and balance were not inspected.", "",
    "Existing model, low reasoning, 2,000-token output cap, 45-second SDK timeout, zero SDK retries and 60-second frontend timeout preserved. Backend/health used explicitly authorized network-enabled execution. Health 200 and a real MongoDB-connected event preceded all live requests. No separate paid or authenticated provider probe was made.", "",
    "T18 passed before any of the six follow-up live submissions. The initial T13 local runner invocation failed before executing any code because the QA helper had saved its file under the wrong name; it was corrected from the actual UI without repeating a live request. This was not an API retry."]
(ROOT / "api-usage-summary.md").write_text("\n".join(usage_lines), encoding="utf-8")
before = read("integrity-before.json")
changed = [n for n, sha in before.items() if not (REPO / n).is_file() or hashlib.sha256((REPO / n).read_bytes()).hexdigest() != sha]
assert not changed, changed
integrity = dict(utc=datetime.now(timezone.utc).isoformat(), files_checked=len(before), changed_baseline_files=changed,
    baseline_preserved=not changed, git_status=subprocess.check_output(["git", "status", "--short"], cwd=REPO, text=True))
(ROOT / "integrity-after.json").write_text(json.dumps(integrity, indent=2))
report = f"""# Phase 6.1.2 — Regression 02 results

## Outcome

**Translation execution/output: 7/7 PASS. Strict overall acceptance: 6 PASS, 1 FAIL, 0 BLOCKED, 0 NOT TESTED.** The overall failure is T09's minor inaccurate warning about JavaScript numeric types, not incorrect translated output. No major translation defect was observed in this run.

T18 returned HTTP 200/live, compiled unchanged and printed **10**. Only after that pass were T13, T14, T16, T17, T07 and T09 submitted. Every returned program compiled/executed unchanged with exit 0, empty stderr and exact expected stdout. Seven live requests, sequential, no retries. No T15 resubmission or later phase.

## Previous versus current

Previous outcomes reference [Phase 6.1.2](../test-results.md) and [Phase 6.1.1](../../6.1.1/test-results.md). They are not rerun results. T15's separate [diagnostics-01 pass](../diagnostics-01/diagnostic-results.md) is unchanged and not included in this run's seven submissions.

""" + "\n".join(rows) + f"""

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

""" + "\n".join(details) + f"""
## Evidence, usage and cleanup

- [Translation outputs](translation-outputs.md): exact returned code, original and rendered explanations, warnings, execution links.
- [Screenshots](screenshots/): genuine captures for all seven completed translations; T07 has top/bottom views; T18's top-view limitation is described above. Screenshots were not fabricated or replayed.
- [Backend sanitized log](backend-sanitized.log), [frontend log](frontend-sanitized.log), [health](health.json), per-case service and local HTTP response JSON. Diagnostic projections retain only allowed error names/status/codes, no credentials/URI/headers/upstream error bodies.
- [API usage](api-usage-summary.md): exactly **7 requests; {totals['input']} input / {totals['output']} output tokens** from actual service logs. Account cost/balance uninspected. Across the separately authorized diagnostics T15 and this run, all eight original requested program outputs have now passed, but the T09 wording issue remains.
- [Cleanup](cleanup.json): both verified test-started Node process trees stopped. Their exit code 1 reflects forced Windows task cleanup, not test-program failure.
- [Integrity comparison](integrity-after.json): **{len(before)} baseline files checked; zero changed**, including tracked source, environment-file hashes and all prior testing evidence. Only regression-02 scripts/evidence were added. No dependency installation, environment/model/reasoning/API configuration change, database-record modification, Git mutation, commit/push or deployment.

Testing for this authorization is complete. Stop here for user review. No follow-on QA/deployment phase was started.
"""
(ROOT / "test-results.md").write_text(report, encoding="utf-8")
manifest = {str(p.relative_to(ROOT)): dict(bytes=p.stat().st_size, sha256=hashlib.sha256(p.read_bytes()).hexdigest())
    for p in ROOT.rglob("*") if p.is_file() and p.name != "evidence-manifest.json"}
(ROOT / "evidence-manifest.json").write_text(json.dumps(manifest, indent=2))
print(json.dumps(dict(translation_pass=7, overall_pass=6, overall_fail=1, token_usage=totals,
    baseline_preserved=not changed, files_checked=len(before), evidence_files=len(manifest))))
