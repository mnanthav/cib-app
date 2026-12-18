"""Execute only explicitly reviewed QA programs in disposable working directories.

This is process/directory isolation, not an OS security sandbox. Programs are
manually reviewed before this runner is invoked. No app modules are imported.
Child processes receive an allowlist environment without application secrets.
"""
import argparse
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

def run_reviewed(source, language, test_id):
    code = source.read_text(encoding="utf-8")
    safe_env = {key: value for key, value in os.environ.items()
                if key.upper() in {"SYSTEMROOT", "WINDIR", "PATH", "PATHEXT", "TEMP", "TMP", "COMSPEC"}}
    result = {"test_id": test_id, "language": language, "source": str(source.relative_to(ROOT)),
              "reviewed_before_execution": True, "utc": datetime.now(timezone.utc).isoformat(),
              "commands": [], "expected_stdout": "12\n"}
    with tempfile.TemporaryDirectory(prefix="cib-qa-611-") as temp:
        folder = Path(temp)
        filename = {"cpp": "program.cpp", "java": "Main.java", "js": "program.js", "py": "program.py"}[language]
        if language == "java":
            match = re.search(r"\bpublic\s+class\s+(\w+)", code)
            filename = (match.group(1) if match else "Main") + ".java"
        (folder / filename).write_text(code, encoding="utf-8")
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
                result["commands"].append({"command": [Path(command[0]).name, *command[1:]],
                    "exit_code": execution.returncode, "stdout": execution.stdout, "stderr": execution.stderr})
                if execution.returncode:
                    result.update(status="FAIL", issue="Compilation/execution failed")
                    break
            except subprocess.TimeoutExpired:
                result.update(status="FAIL", issue="20-second execution timeout")
                break
        else:
            output = result["commands"][-1]["stdout"]
            result.update(actual_stdout=output, status="PASS" if output == "12\n" else "FAIL")
    destination = ROOT / "execution" / (test_id + ".json")
    destination.parent.mkdir(exist_ok=True)
    destination.write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(result))

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("source", type=Path)
    parser.add_argument("language", choices=["cpp", "java", "js", "py"])
    parser.add_argument("test_id")
    parser.add_argument("--reviewed", action="store_true", required=True)
    args = parser.parse_args()
    run_reviewed(args.source.resolve(), args.language, args.test_id)
