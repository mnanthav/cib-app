"""Assemble Phase 6.1.1 reports from saved browser and execution evidence.
This script does not submit translation requests or modify application files.
"""
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent
NAMES = {"cpp": "C++", "java": "Java", "js": "JavaScript", "py": "Python"}
CASES = [("cpp", "java"), ("cpp", "js"), ("cpp", "py"),
         ("java", "cpp"), ("java", "js"), ("java", "py"),
         ("js", "cpp"), ("js", "java"), ("js", "py"),
         ("py", "cpp"), ("py", "java"), ("py", "js")]
INPUTS = {"cpp": "cpp.cpp", "java": "Main.java", "js": "js.js", "py": "py.py"}
REVIEWS = {
    "T01": "Accurate: List<Integer> replaces vector<int>; println replaces cout. The Java 9+ requirement and immutable List.of warning are relevant (tested with Java 15).",
    "T02": "Accurate: arrays replace vectors; for...of iterates values; console.log prints the numeric result and a newline.",
    "T03": "Accurate: a list replaces the vector; iteration and print preserve the supplied program's behavior and newline.",
    "T04": "Accurate for this input: vector<int>, the range-based loop, and modulo parity check replace the Java array and enhanced loop.",
    "T05": "Accurate: the static method becomes a function, the array is a JavaScript array, and console.log replaces println.",
    "T06": "Accurate: the bit mask and subtraction reproduce signed 32-bit Java integer wraparound. Python's unrestricted input types warrant the stated valid-Java-int assumption.",
    "T07": "Accurate for the fixed input: vector<double> and the range-based loop sum the even integers. The int-cast warning correctly identifies changed behavior for fractional values; full numeric equivalence is not established.",
    "T08": "Accurate: the Java class, static method, main entry point, int array, and enhanced loop implement this example. Fractional and large-JavaScript-number limitations are correctly warned about.",
    "T09": "Accurate for the supplied integers: Python == and modulo preserve this parity test; the function returns the same sum.",
    "T10": "Accurate for this input: vector<int>, explicit types, and main implement the Python program. Python's arbitrary-size integer behavior is outside this test.",
    "T11": "Accurate for this input: a static method accepting int[] and System.out.println implement the Python example. Python's arbitrary-size integer behavior is outside this test.",
    "T12": "Accurate: const is used for bindings not reassigned, let for the running total, and console.log for output.",
    "T01-evidence-retry": "Accurate: List<Integer> and System.out.println implement the same example. This attempt omits the earlier Java-version warning; List.of still requires Java 9+ and succeeds on Java 15.",
}

def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))

def details(data):
    content = data["text"].split("Explanation Live\n", 1)[1].split("AI-generated translations", 1)[0].strip()
    parts = content.split("\n\nWarnings\n", 1)
    return parts[0].strip(), parts[1].strip() if len(parts) > 1 else "None returned."

def shots(test_id):
    return sorted(p for p in (ROOT / "screenshots").glob(test_id + "-*.jpg")
                  if test_id != "T01" or not p.name.startswith("T01-evidence-retry-"))

def links(paths):
    return ", ".join(f"[{p.name}]({p.relative_to(ROOT).as_posix()})" for p in paths)

log = (ROOT / "backend-sanitized.log").read_text(encoding="utf-8-sig")
http = re.findall(r"POST /api/translate (\d+) ([\d.]+) ms - (\d+)", log)
usage = re.findall(r"Translator token usage: \{ input: (\d+), output: (\d+) \}", log)
assert len(http) == len(usage) == 13, "Expected twelve sequential cases and one documented evidence retry"
ids = [f"T{i:02}" for i in range(1, 13)] + ["T01-evidence-retry"]
rows = []
for index, test_id in enumerate(ids):
    data = read_json(ROOT / "outputs" / (test_id + ".json"))
    execution = read_json(ROOT / "execution" / (test_id + ".json"))
    source, target = (CASES[index] if index < 12 else CASES[0])
    assert data["sourceLanguage"] == source and data["targetLanguage"] == target
    assert data["sourceCode"] == (ROOT / "inputs" / INPUTS[source]).read_text(encoding="utf-8")
    assert data["translatedCode"] == (ROOT / "outputs" / (test_id + "." + target)).read_text(encoding="utf-8")
    assert "```" not in data["translatedCode"] and "~~~" not in data["translatedCode"]
    assert http[index][0] == "200" and execution["status"] == "PASS" and execution["actual_stdout"] == "12\n"
    assert "Explanation Live" in data["text"] and shots(test_id)
    explanation, warnings = details(data)
    rows.append(dict(test_id=test_id, source=source, target=target, data=data, execution=execution,
                     explanation=explanation, warnings=warnings, http_status=int(http[index][0]),
                     elapsed_ms=float(http[index][1]), input_tokens=int(usage[index][0]), output_tokens=int(usage[index][1])))

case_doc = """# Phase 6.1.1 — Translation test cases

## Objective and scope

Verify every ordered translation between C++, Java, JavaScript, and Python through the actual translator at `http://localhost:3000/translate`, using the equivalent programs below. Each program sums even numbers in `[1, 2, 3, 4, 5, 6]`; expected stdout is exactly `12` followed by one newline. This phase tests this one controlled example, not arbitrary program equivalence.

Each input demonstrates a function, a collection parameter, an array/list (C++ vector), a running-total variable, a loop, a conditional parity test, a return value, and console output. All four inputs were compiled/run before submitting live translations and produced `12`.

## Preconditions and evidence methods

- Repository: `M:/Projects/cib-app`; branch `capstone-final`; starting working tree clean.
- Commit: `1decbc710470c6ebcf4f9a6c88ea0ad66af94e03`.
- Review: repository AGENTS.md; README; client/server overviews; software requirements; current translator component, routes, Axios helper, Express entrypoint, controller, service, constants, OpenAI client, database connection, package manifests, lockfiles, and installed versions.
- `Project Timeline.md` was not present in the repository inventory; the current AGENTS.md Phase 6 roadmap and this task defined scope. Older overview documents omit the current translator and were treated as historical.
- Existing server environment verified through safe configuration names only: `TRANSLATION_MODE=live`, `NODE_ENV=development`, port `5514`, client origin `http://localhost:3000`. No secret values were printed or included in evidence.
- Frontend existing API base: `http://127.0.0.1:5514/api`; backend route: `POST /api/translate`.
- Installed Node 22.24.0 was invoked by its absolute path because the default version-manager shim had no active version. No runtime or dependency was installed.
- Browser: ChatGPT in-app browser; native/Playwright form interactions, real form submission, DOM reads of visible controls/details, and full-page browser screenshots.
- HTTP status is evidenced by the real backend's filtered Morgan access log, correlated in sequential request order. Saved output JSON files are UI extractions, not captured HTTP response bodies.
- Live mode is evidenced by both the configured backend mode and the actual Live badge. Current source renders this badge from the response mode.
- No direct API translation calls, parallel live calls, model changes, timeout changes, or automatic retries were used.

## Procedure for each case

1. Select the source and target languages and fill the exact source fixture through the browser form.
2. Click the actual `Transtate Code` submit button once (the spelling is the current application label).
3. Wait for completion; verify the selected languages, result, explanation, Live badge, and any warnings/errors.
4. Save the unmodified textarea output and extracted UI text to `outputs/`; capture the actual browser page. Scroll textarea content and save a second screenshot when required.
5. Review generated code before execution: check target-language syntax and entry point, collection contents, even-number condition, accumulation, return, and output. Check for Markdown fences and unsafe operations. These outputs contain only standard collection/arithmetic/console operations; no file, network, shell, dynamic evaluation, or process operations were present.
6. Run reviewed code using `run-reviewed.py --reviewed` in a fresh temporary working directory with an allowlist environment, no application imports/credentials, and a 20-second command timeout. Compile C++ with `g++ -std=c++17`, Java with `javac`, and run JavaScript with Node and Python with `python -I`.
7. Record exit codes, stdout/stderr, explanation assessment, warnings, HTTP result, screenshot references, and final status. Do not repair generated code before testing.

The execution arrangement provides process/directory isolation; it is not a hardened VM/container security boundary. Every program was manually reviewed and trusted before running. Java files are named after their public class inside the temporary directory without editing their contents. Temporary compilation products are removed by the runner.

## Shared acceptance criteria

Every test requires HTTP 200, live mode, correct target language, preservation of the supplied program's behavior, review before execution, successful compilation/run, exact stdout `12\\n`, technically accurate explanation, relevant warnings if present, and no Markdown fences in the translated code. Screenshots must show the selected languages, source/output, explanation, Live badge, and warnings/errors where applicable. Additional top/bottom views cover overflow.

## Test matrix

| ID | Description / direction | Exact source fixture | Expected output | Expected HTTP / mode |
|---|---|---|---|---|
"""
for index, (source, target) in enumerate(CASES, 1):
    case_doc += f"| T{index:02} | Translate {NAMES[source]} → {NAMES[target]} | [inputs/{INPUTS[source]}](inputs/{INPUTS[source]}) | `12\\n` | 200 / live |\n"
case_doc += "\n## Exact source programs\n"
for language, filename in INPUTS.items():
    case_doc += f"\n### {NAMES[language]} — inputs/{filename}\n\n```{language if language != 'py' else 'python'}\n{(ROOT / 'inputs' / filename).read_text(encoding='utf-8')}```\n"
case_doc += """
## Evidence retry

After T12, repeat T01 once as `T01-evidence-retry` to recover complete screenshot coverage: keyboard navigation left the original result textarea scrolled past the opening lines. Both original T01 captures and its code/explanation/warning are retained. The retry has its own result, screenshots, execution record, and usage entry; it is not presented as the first response. Native textarea scrolling resolved the capture issue. Total: 13 live requests for 12 primary cases.

## Reproducing execution without another live request

From the repository root, for example:

```powershell
python docs/testing/phase-6/6.1.1/run-reviewed.py docs/testing/phase-6/6.1.1/outputs/T01.java java T01 --reviewed
```

Review any program again before using `--reviewed`. This command only reruns the saved translation. It does not contact OpenAI. `build-report.py` assembles reports from the existing captured evidence without contacting the application or OpenAI.
"""
(ROOT / "test-cases.md").write_text(case_doc, encoding="utf-8")

result_doc = """# Phase 6.1.1 — Translation test results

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
"""
for row in rows[:12]:
    tid, source, target = row["test_id"], row["source"], row["target"]
    issue = {"T01": "Relevant Java 9+/immutable-list warning. Initial screenshots miss opening output lines; complete retry views linked below.",
             "T06": "Relevant valid-Java-int input warning; explicit wraparound code is correct.",
             "T07": "Relevant fractional-input cast warning; PASS applies to the fixed integer program.",
             "T08": "Relevant integer/range warning; PASS applies to the fixed integer program."}.get(tid, "None for this input.")
    result_doc += f"| {tid} | {NAMES[source]} → {NAMES[target]} | `12` | `12` | 200 / live | Accurate for tested input | PASS | {links(shots(tid))} | {issue} |\n"
result_doc += "\n## Explanation and warning review\n"
for row in rows:
    tid = row["test_id"]
    result_doc += f"\n### {tid}\n\n{REVIEWS[tid]}\n\nWarnings actually returned: {row['warnings']}\n\nExecution evidence: [execution/{tid}.json](execution/{tid}.json). Generated code, exact explanation, and UI capture time: [outputs/{tid}.json](outputs/{tid}.json).\n"
    if tid == "T01-evidence-retry":
        result_doc += f"\nSeparate retry outcome: **PASS**, HTTP 200, live, exact stdout `12\\n`, accurate explanation, no warnings returned, no Markdown fences. Complete screenshot coverage: {links(shots(tid))}.\n"

result_doc += "\n## Request and token evidence\n\n[Filtered backend log](backend-sanitized.log). Mapping below uses submission order on the dedicated test backend; the application does not emit request IDs. No additional translation submissions were observed. Tokens are the service's actual logged `input_tokens`/`output_tokens`, not estimated billing or a claim of account-level usage.\n\n| Request | Case | HTTP | Server duration (ms) | Input tokens | Output tokens |\n|---|---|---|---|---|---|\n"
for index, row in enumerate(rows, 1):
    result_doc += f"| {index} | {row['test_id']} | {row['http_status']} | {row['elapsed_ms']:.3f} | {row['input_tokens']} | {row['output_tokens']} |\n"
result_doc += f"\nTotals including evidence retry: **{sum(r['input_tokens'] for r in rows):,} input tokens; {sum(r['output_tokens'] for r in rows):,} output tokens; 13 live requests**. Primary-case totals: {sum(r['input_tokens'] for r in rows[:12]):,} input / {sum(r['output_tokens'] for r in rows[:12]):,} output. No billing dashboard or dollar cost was verified. The existing configured model was retained; no model or pricing recommendation was made.\n"
result_doc += """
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
"""
(ROOT / "test-results.md").write_text(result_doc, encoding="utf-8")

output_doc = """# Phase 6.1.1 — Actual translation outputs

These are the exact translated-code textarea values and AI details captured from the live translator. Code fences below are documentation formatting only; none were present in the actual translated code. All code files in `outputs/` retain the captured code unchanged. JSON files contain UI extractions rather than intercepted HTTP bodies. Expected stdout for all cases is `12\\n`.

Each translation was manually reviewed for safe standard-library arithmetic/collection/output operations before execution. The original T01 and its later evidence retry are separate outputs; warning differences between them are preserved.
"""
for row in rows:
    tid, source, target = row["test_id"], row["source"], row["target"]
    output_doc += f"\n## {tid} — {NAMES[source]} → {NAMES[target]}\n\n- UI capture UTC: `{row['data']['utc']}`\n- Source: [inputs/{INPUTS[source]}](inputs/{INPUTS[source]})\n- Captured output: [outputs/{tid}.{target}](outputs/{tid}.{target})\n- HTTP: {row['http_status']}; mode: live; target language: correct; Markdown fences: absent.\n- Review completed before execution: yes. Compilation/execution: PASS; all exit codes 0; stderr empty.\n- Actual console output: `12\\n`. [Execution record](execution/{tid}.json)\n- Screenshots: {links(shots(tid))}\n\n### Translated code\n\n```{target if target != 'py' else 'python'}\n{row['data']['translatedCode']}\n```\n\n### AI explanation (verbatim)\n\n{row['explanation']}\n\n### AI warnings (verbatim when present)\n\n{row['warnings']}\n\n### Technical review\n\n{REVIEWS[tid]}\n"
(ROOT / "translation-outputs.md").write_text(output_doc, encoding="utf-8")
print(json.dumps({"primary_cases": 12, "primary_pass": 12, "live_requests": 13,
                  "input_tokens": sum(r["input_tokens"] for r in rows),
                  "output_tokens": sum(r["output_tokens"] for r in rows),
                  "screenshots": len(list((ROOT / "screenshots").glob("*.jpg")))}, indent=2))
