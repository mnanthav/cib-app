"""Phase 6.1.1 runner adapted for per-case output, preserving prior evidence.

Only reviewed trusted QA programs; disposable directory and filtered environment.
This is process/directory isolation, not a hardened OS sandbox.
"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import tempfile
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parent
NODE = r"C:\Users\user\AppData\Local\Author Software\nvm\installs\v22.24.0\node.exe"

def run_reviewed(case, original=False):
    suffix = {"cpp": ".cpp", "java": ".java", "js": ".js", "py": ".py"}
    source = ROOT / ("inputs" if original else "outputs") / (case["filename"] if original else case["id"] + suffix[case["target"]])
    language = case["source"] if original else case["target"]
    code = source.read_text(encoding="utf-8")
    safe_env = {key: value for key, value in os.environ.items()
                if key.upper() in {"SYSTEMROOT", "WINDIR", "PATH", "PATHEXT", "TEMP", "TMP", "COMSPEC"}}
    test_id = ("BASE-" if original else "") + case["id"]
    result = dict(test_id=test_id, language=language, source=str(source.relative_to(ROOT)),
                  source_sha256=hashlib.sha256(source.read_bytes()).hexdigest(),
                  reviewed_before_execution=True, utc=datetime.now(timezone.utc).isoformat(),
                  commands=[], expected_stdout=case["expected"])
    with tempfile.TemporaryDirectory(prefix="cib-qa-612-") as temp:
        folder = Path(temp)
        filename = "program" + suffix[language]
        if language == "java":
            match = re.search(r"\bpublic\s+class\s+(\w+)", code)
            filename = (match.group(1) if match else "Main") + ".java"
        # Copy code exactly: no repairs, wrappers, formatting, or added trailing newline.
        (folder / filename).write_text(code, encoding="utf-8", newline="\n")
        commands = {
            "cpp": [[shutil.which("g++"), "-std=c++17", filename, "-o", "program.exe"], [str(folder / "program.exe")]],
            "java": [[shutil.which("javac"), filename], [shutil.which("java"), "-cp", ".", Path(filename).stem]],
            "js": [[NODE, filename]],
            "py": [[shutil.which("python"), "-I", filename]],
        }[language]
        for command in commands:
            if not command[0]:
                result.update(status="BLOCKED", issue="Required compiler/runtime unavailable")
                break
            try:
                execution = subprocess.run(command, cwd=folder, env=safe_env, capture_output=True,
                                           text=True, timeout=20, creationflags=subprocess.CREATE_NO_WINDOW)
                result["commands"].append(dict(command=[Path(command[0]).name, *command[1:]],
                    exit_code=execution.returncode, stdout=execution.stdout, stderr=execution.stderr))
                if execution.returncode:
                    result.update(status="FAIL", issue="Compilation/execution failed")
                    break
            except subprocess.TimeoutExpired:
                result.update(status="FAIL", issue="20-second execution timeout")
                break
        else:
            output = result["commands"][-1]["stdout"]
            result.update(actual_stdout=output, status="PASS" if output == case["expected"] else "FAIL")
    (ROOT / "execution" / (test_id + ".json")).write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(result))

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("test_id")
    parser.add_argument("--original", action="store_true")
    parser.add_argument("--reviewed", action="store_true", required=True)
    args = parser.parse_args()
    case = next(c for c in json.loads((ROOT / "cases.json").read_text()) if c["id"] == args.test_id)
    run_reviewed(case, args.original)
