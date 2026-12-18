"""Build reports exclusively from captured UI and actual execution evidence."""
from pathlib import Path
from datetime import datetime, timezone
import hashlib
import json
import re
import subprocess

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parents[3]
CASES = json.loads((ROOT / "cases.json").read_text())
NAMES = dict(cpp="C++", java="Java", js="JavaScript", py="Python")
NOTES = {
    "T13": dict(explanation="PASS", warnings="PASS", review="Only integer arithmetic, abs, comparisons, a conditional, and print. No unsafe operations.",
        assessment="Accurate. abs(a) // abs(b), followed by a sign adjustment, reproduces C++ truncation toward zero without floating-point conversion. a - quotient * b yields the dividend-signed remainder. The two prints preserve separate lines. No additional warning is necessary for this nonzero-divisor, in-range input."),
    "T14": dict(explanation="PASS", warnings="PASS", review="Only a Main class, local integer variables, Math.floorDiv/floorMod, and console output. No unsafe operations.",
        assessment="Accurate for the integer operands supplied. Math.floorDiv(-7, 3) and Math.floorMod(-7, 3) preserve Python's floor quotient and divisor-signed modulo. The explanation's reference to Java / and % is shorthand for truncating division and its associated remainder. The returned warning correctly identifies Java int's finite range versus Python integers; this input remains in range."),
    "T15": dict(explanation="FAIL", warnings="FAIL", review="Only assignments, type identity, equality, conditional expressions, a list literal, and print. Safe to execute unchanged despite the semantic defect identified during review.",
        assessment="Partially accurate language facts, but an inaccurate claim about the generated code. The type-and-value check correctly prints different for 5 and \"5\". The explanation correctly says Python empty lists are false and JavaScript empty arrays are true, then falsely claims an explicit check preserves that behavior. The code uses Python's native `if values`, so it prints falsy. No case-specific warning was returned. The static UI disclaimer does not explain this defect."),
    "T16": dict(explanation="PASS", warnings="PASS", review="Only BigInt literals, addition/assignment, toString, and console.log. No unsafe operations.",
        assessment="Accurate for this exact integer. BigInt literals preserve 9007199254740993 and the addition of 2 exactly; toString removes the BigInt display suffix and preserves Python's decimal stdout. The explanation communicates the relevant Number precision limitation. Its phrase 'integers this large' should be read as this example/outside the guaranteed safe range, not a claim that every larger integer is unrepresentable. No separate warning is needed for this self-contained calculation."),
    "T17": dict(explanation="PASS", warnings="PASS", review="Only integer arithmetic, a bit mask, a signed-range adjustment, a conditional, and print. No unsafe operations.",
        assessment="Accurate. The 0xFFFFFFFF mask restricts the result to 32 bits; subtracting 2**32 when the sign bit is set reproduces Java signed-int overflow. The explanation correctly contrasts Java wraparound with Python's growing integers. No additional warning is necessary for this input."),
    "T18": dict(explanation="PASS", warnings="PASS", review="Only iostream/vector standard headers, a bounded range loop, numeric casts, arithmetic, and console output. All supplied double-to-int values are small and finite. Safe to execute unchanged despite the known semantic defect.",
        assessment="Accurate identification of the defect. Casting 2.5 to int produces 2, making the parity check true and adding 2; the result is 12 rather than 10. Both the explanation and warning admit behavior changes. The warning's suggested floating-point total and std::fmod(number, 2.0) == 0.0 are appropriate for these finite, small inputs (and require <cmath>), but are absent from the returned code. A warning does not satisfy output equivalence."),
}

def load(relative):
    return json.loads((ROOT / relative).read_text(encoding="utf-8"))

def output_cell(value):
    return "`" + value.rstrip("\n").replace("\n", " / ") + "`"

def hash_file(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def build():
    environment = load("environment.json")
    log = (ROOT / "backend-sanitized.log").read_text()
    access = re.findall(r"^POST /api/translate (\d+) ([\d.]+) ms - (\d+)$", log, re.M)
    tokens = re.findall(r"^Translator token usage: \{ input: (\d+), output: (\d+) \}$", log, re.M)
    assert len(access) == len(tokens) == 6, "Expected exactly six sequential requests"
    results = []
    for index, case in enumerate(CASES):
        tid = case["id"]
        ui = load(f"outputs/{tid}.json")
        execution = load(f"execution/{tid}.json")
        baseline = load(f"execution/BASE-{tid}.json")
        target_file = ROOT / execution["source"].replace("\\", "/")
        assert hash_file(target_file) == execution["source_sha256"], "Generated code changed after execution"
        assert target_file.read_text(encoding="utf-8") == ui["translatedCode"], "UI and executed code differ"
        assert case["code"] == ui["sourceCode"]
        assert datetime.fromisoformat(ui["utc"].replace("Z", "+00:00")) < datetime.fromisoformat(execution["utc"])
        assert baseline["status"] == "PASS"
        criteria = dict(http_success=int(access[index][0]) == 200, live_mode=ui["mode"] == "Live",
            correct_target_language=ui["targetLanguage"] == case["target"],
            successful_compilation_execution=all(c["exit_code"] == 0 for c in execution["commands"]),
            equivalent_output=execution["actual_stdout"] == case["expected"],
            accurate_explanation=NOTES[tid]["explanation"] == "PASS",
            relevant_limitations_communicated=NOTES[tid]["warnings"] == "PASS",
            no_markdown_fences="```" not in ui["translatedCode"] and "~~~" not in ui["translatedCode"],
            reviewed_before_execution=execution["reviewed_before_execution"])
        shots = sorted(p.name for p in (ROOT / "screenshots").glob(tid + "-*.jpg"))
        assert shots
        results.append(dict(test_id=tid, description=case["description"], source_language=case["source"],
            target_language=case["target"], expected_stdout=case["expected"], original_stdout=baseline["actual_stdout"],
            actual_stdout=execution["actual_stdout"], status="PASS" if all(criteria.values()) else "FAIL",
            outcome_category="equivalent" if all(criteria.values()) else "incorrect_translation",
            http_status=int(access[index][0]), server_duration_ms=float(access[index][1]),
            logged_input_tokens=int(tokens[index][0]), logged_output_tokens=int(tokens[index][1]),
            criteria=criteria, explanation_assessment=NOTES[tid]["assessment"],
            safety_review=NOTES[tid]["review"], warnings=ui["warnings"], screenshots=shots))
    (ROOT / "results.json").write_text(json.dumps(results, indent=2) + "\n", encoding="utf-8")

    tests = ["# Phase 6.1.2 — Language-specific translation accuracy", "", "## Objective", "",
        "Verify preservation of language-specific behavior through the actual CiB translator. Scope is T13–T18 only. Each source fixture was executed before its live submission.", "", "## Preparation and environment", "",
        f"- Run date: 2026-12-18 UTC; commit `{environment['commit']}`, branch `capstone-final`.",
        "- Latest repository AGENTS.md, translator component, route, Axios helper, Express entrypoint, translation controller/service/constants, OpenAI configuration, database setup, package manifests, lockfiles, installed packages, and Phase 6.1.1 cases/results/runner/output evidence reviewed.",
        "- Phase 6.1.1 reported 12/12 primary passes on a fixed integer sum program; its JavaScript → C++ output documented a fractional-cast limitation. Prior results are not evidence that this phase will pass.",
        "- Starting Git status: `?? docs/testing/`; existing evidence preserved. No Project Timeline.md found; current task and AGENTS.md define scope.",
        "- Existing `.env` files unchanged. Only explicitly nonsecret settings and credential-entry presence flags recorded in [environment.json](environment.json); secret values were not printed or included in evidence.",
        "- Backend: development/live, port 5514, client origin http://localhost:3000. Frontend API base: http://127.0.0.1:5514/api. Existing configured model retained; no model/price recommendation.",
        "- Existing API timeout 45 seconds, client timeout 60 seconds, SDK retries 0, maximum input 4,000 characters, maximum output 2,000 tokens retained.",
        "- Frontend compiled successfully; backend connected to its configured database (host omitted). No database write was requested.",
        "- Testing tools and installed/locked dependency matches are recorded in environment.json. No dependencies installed.", "", "## Procedure", "",
        "1. Create each controlled original fixture under inputs/, review it, compile/execute it in a disposable directory, and confirm exact expected stdout.",
        "2. Use http://localhost:3000/translate, select languages, enter the original fixture, and click the actual `Transtate Code` button once.",
        "3. Wait for completion, extract displayed code/explanation/warnings/Live badge, and capture a real full-page browser screenshot. Scroll the translated textarea for T18's second view.",
        "4. Review every generated program for target syntax, behavior, and safety before execution. Only trusted arithmetic, collections, conditionals, console output, and standard-library operations were present; no file/network/shell/process/dynamic-evaluation operations.",
        "5. Execute code exactly as returned, with no repairs or wrappers, using the adapted Phase 6.1.1 runner. Java filename matches its public class. Compare stdout, compile/run exit codes, explanation accuracy, warnings, and code fences.",
        "6. Record status and evidence. HTTP status comes from the dedicated backend's filtered access log, mapped in sequential submission order. UI JSON is a DOM extraction, not a captured HTTP response body.",
        "7. No duplicate translations, retries, parallel live API requests, or extra live tests. Stop after Phase 6.1.2.", "", "## Execution isolation", "",
        "[run-reviewed.py](run-reviewed.py) adapts the prior runner to per-case expected output without touching Phase 6.1.1. Each process runs in a fresh disposable directory with an environment allowlist excluding app credentials, a 20-second timeout, C++17 or Java compilation, Node for JS, and Python -I. This is process/directory isolation, not a hardened VM/container sandbox; manual review is the safety prerequisite. Stdout uses normalized Windows line endings; exact normalized newlines are preserved in JSON.", "", "## Acceptance criteria", "",
        "Require HTTP success, live mode, correct target language, successful compilation/execution, exact equivalent stdout, accurate explanation, relevant limitations, and no Markdown fences. Warnings cannot excuse changed behavior. Record unsupported translations, incorrect translations, and infrastructure failures separately.", "", "## Test cases", ""]
    for case in CASES:
        tests += [f"### {case['id']} — {NAMES[case['source']]} → {NAMES[case['target']]}", "", case["description"] + ".", "",
            f"Input: [inputs/{case['filename']}](inputs/{case['filename']})", "", f"```{dict(cpp='cpp',java='java',js='javascript',py='python')[case['source']]}", case["code"].rstrip(), "```", "", "Expected stdout:", "", "```text", case["expected"].rstrip(), "```", ""]
    (ROOT / "test-cases.md").write_text("\n".join(tests), encoding="utf-8")

    report = ["# Phase 6.1.2 — Test results", "", "## Result", "",
        "**4 PASS, 2 FAIL, 0 BLOCKED, 0 NOT TESTED.** Six original baselines passed. All six translations returned HTTP 200/live and compiled or ran unchanged with exit code 0 and empty stderr. T15 and T18 changed observable output. This phase's testing is complete, but its full acceptance criteria are not met.", "",
        "Outcome categories: 4 equivalent translations; 2 incorrect translations; 0 unsupported translations; 0 infrastructure failures. No failing output was repaired or resubmitted.", "", "## Results matrix", "",
        "Outputs below use `/` to separate lines and omit the final newline; execution JSON preserves exact stdout.", "",
        "| ID | Direction | Expected / original | Translated actual | HTTP / mode | Explanation | Limitations | Status | Screenshot |",
        "|---|---|---|---|---|---|---|---|---|"]
    for result in results:
        tid = result["test_id"]
        shots = ", ".join(f"[view {i+1}](screenshots/{name})" for i, name in enumerate(result["screenshots"]))
        report.append(f"| {tid} | {NAMES[result['source_language']]} → {NAMES[result['target_language']]} | {output_cell(result['expected_stdout'])} | {output_cell(result['actual_stdout'])} | {result['http_status']} / live | {NOTES[tid]['explanation']} | {NOTES[tid]['warnings']} | **{result['status']}** | {shots} |")
    report += ["", "## Acceptance checks", "", "| Criterion | Passed | Finding |", "|---|---|---|",
        "| HTTP success / Live badge | 6/6 | All requests 200/live. |",
        "| Correct target language | 6/6 | Verified source syntax and intended runtime/compiler. |",
        "| Compilation/execution | 6/6 | Exit 0; empty stderr; generated code unedited. |",
        "| Equivalent output | 4/6 | T15 and T18 fail. |",
        "| Accurate explanation | 5/6 | T15 falsely claims code preserves empty-array truthiness. |",
        "| Relevant limitations communicated | 5/6 | T15 returns no specific warning and overclaims preservation; T18 accurately warns but still fails output equivalence. |",
        "| No Markdown fences in code | 6/6 | Raw translated textarea values checked. |",
        "| Review before execution | 6/6 | Each returned program reviewed, then executed sequentially before the next submission. |", "", "## Per-case findings", ""]
    for result in results:
        tid = result["test_id"]
        report += [f"### {tid} — {result['status']}", "", result["explanation_assessment"], "",
            "Warnings actually returned: " + (" ".join(result["warnings"]) if result["warnings"] else "None."), "",
            "Safety review: " + result["safety_review"], "",
            f"Evidence: [original execution](execution/BASE-{tid}.json), [translated execution](execution/{tid}.json), [exact UI extraction](outputs/{tid}.json).", ""]
    report += ["## Issues and recommended fixes for review", "",
        "| ID / severity | Finding | Recommendation |", "|---|---|---|",
        "| ACC-01 / Major functional and educational issue | T15 uses Python list truthiness and falsely claims the difference was handled. | In server/services/translationService.js, strengthen the existing behavior-preservation prompt with explicit JavaScript truthiness rules and require explanation/code consistency. For this fixture, the translated condition must treat the array as truthy even when empty. |",
        "| ACC-02 / Major functional issue | T18 knowingly returns behavior-changing int casts with status translated. | Require preservation of the remainder operation on the original floating-point value, a double accumulator, and <cmath>/std::fmod for this fixture. A warning must not substitute for an achievable equivalent implementation. |",
        "| UI-01 / Minor UI bug, pre-existing | Submit label remains Transtate Code. | Proposed label: Translate Code in client/src/pages/Translations/index.jsx; no change applied. |", "",
        "Proposed prompt additions for user review in `server/services/translationService.js`, after the existing translation rules (proposal only):", "",
        "```text", "12. Preserve source-language numeric, equality, and truthiness semantics.",
        "    In JavaScript, empty arrays and objects are truthy; Python's native",
        "    collection truthiness does not preserve that behavior.",
        "13. Do not truncate fractional values to test JavaScript remainder in C++.",
        "    For numeric arrays like [2.5, 4, 6], preserve the original values,",
        "    use a floating-point accumulator, and use std::fmod with <cmath>.",
        "14. Check each explanation and warning against the code you return.",
        "    Never claim a semantic adjustment exists when the code omits it.",
        "15. If equivalent behavior is achievable, implement it in translatedCode.",
        "    Do not knowingly return a behavior-changing translation as translated",
        "    and rely on warnings. Use unsupported only when the behavior cannot",
        "    reasonably be preserved, and explain why.", "```", "",
        "These prompt changes are candidates, not verified fixes or guarantees. Review and integrate separately, then authorize a focused live retest of T15 and T18, followed by regression checks as appropriate. Do not modify the saved outputs to manufacture passing evidence. No source change, model change, or follow-on phase was performed.", "", "## Requests and usage", "",
        "[Filtered backend log](backend-sanitized.log) correlates requests by order on the dedicated backend; the application emits no request IDs. There were exactly six live submissions and no duplicates/retries. Tokens below are actual service log values, not account-level billing or estimated cost.", "",
        "| Request / case | HTTP | Server ms | Input tokens | Output tokens |", "|---|---|---|---|---|"]
    for i, result in enumerate(results):
        report.append(f"| {i+1} / {result['test_id']} | {result['http_status']} | {result['server_duration_ms']} | {result['logged_input_tokens']} | {result['logged_output_tokens']} |")
    report += ["", f"Total: **{sum(r['logged_input_tokens'] for r in results):,} input tokens / {sum(r['logged_output_tokens'] for r in results):,} output tokens; 6 live requests**. Account billing and dollar cost were not inspected.", "",
        "## Environment, scope, and cleanup", "",
        "Tool versions and dependency/lockfile comparisons: [environment.json](environment.json). Node 22.24.0, Python 3.14.3, MinGW g++ 9.2.0 (C++17), Java/javac 15.0.1. Frontend compiled successfully. Test server logs are filtered to avoid credentials and database infrastructure details.", "",
        "This run establishes only the six supplied behaviors for the actual returned outputs. It does not establish general cross-language equivalence, full JavaScript truthiness/equality emulation, all floating-point edge cases, or future model reliability. No additional inputs or translation retries were submitted.", "",
        "Only testing utilities/evidence under docs/testing/phase-6/6.1.2/ were added. No application source, environment files, dependencies, prior testing evidence, database records, Git branch/commit, or deployment was modified. Integrity comparison and final Git state: [integrity-after.json](integrity-after.json). Test-started server shutdown: [cleanup.json](cleanup.json).", "",
        "Phase 6.1.2 testing is complete with two unresolved major translation issues. Stop here pending review; no later phase started.", ""]
    (ROOT / "test-results.md").write_text("\n".join(report), encoding="utf-8")

    translations = ["# Phase 6.1.2 — Generated translations", "", "Exact displayed code, explanation, and warnings. Generated source files and executed programs were not edited. This document summarizes captured evidence; JSON preserves the original strings.", ""]
    for case in CASES:
        tid = case["id"]
        ui = load(f"outputs/{tid}.json")
        translations += [f"## {tid} — {NAMES[case['source']]} → {NAMES[case['target']]}", "", f"Captured UTC: {ui['utc']}; mode: {ui['mode']}.", "",
            f"```{dict(cpp='cpp',java='java',js='javascript',py='python')[case['target']]}", ui["translatedCode"], "```", "", "Explanation:", "", ui["explanation"], "", "Warnings:", ""]
        translations += ["- " + text for text in ui["warnings"]] if ui["warnings"] else ["None returned."]
        translations += [""]
    (ROOT / "translation-outputs.md").write_text("\n".join(translations), encoding="utf-8")
    print(json.dumps(dict(results=[dict(id=r["test_id"], status=r["status"], actual=r["actual_stdout"]) for r in results], requests=len(access))))

def finalize():
    before = load("integrity-before.json")
    prior = ROOT.parent / "6.1.1"
    changes = [p for p, h in before["tracked"].items() if not (REPO / p).is_file() or hash_file(REPO / p) != h]
    current_prior = {str(p.relative_to(prior)): hash_file(p) for p in prior.rglob("*") if p.is_file()}
    prior_changes = [p for p in set(before["phase_6_1_1"]) | set(current_prior) if before["phase_6_1_1"].get(p) != current_prior.get(p)]
    integrity = dict(utc=datetime.now(timezone.utc).isoformat(), tracked_files_checked=len(before["tracked"]),
        changed_tracked_files=changes, phase_6_1_1_files_checked=len(current_prior), changed_phase_6_1_1_files=prior_changes,
        final_git_status=subprocess.check_output(["git", "status", "--short"], cwd=REPO, text=True).strip())
    (ROOT / "integrity-after.json").write_text(json.dumps(integrity, indent=2) + "\n", encoding="utf-8")
    assert not changes and not prior_changes, "Unexpected file changes"
    manifest = [dict(path=p.relative_to(ROOT).as_posix(), bytes=p.stat().st_size, sha256=hash_file(p))
                for p in sorted(ROOT.rglob("*")) if p.is_file() and p.name != "evidence-manifest.json"]
    (ROOT / "evidence-manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(integrity, indent=2))

if __name__ == "__main__":
    build()
    finalize()
