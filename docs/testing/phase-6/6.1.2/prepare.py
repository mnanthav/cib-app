"""Prepare Phase 6.1.2 fixtures and nonsecret environment/integrity evidence."""
from pathlib import Path
import hashlib
import json
import re
import subprocess
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parents[3]
NODE = r"C:\Users\user\AppData\Local\Author Software\nvm\installs\v22.24.0\node.exe"
CASES = [
    dict(id="T13", source="cpp", target="py", filename="T13.cpp", expected="-2\n-1\n",
         description="C++ truncating integer division and dividend-signed remainder",
         code='#include <iostream>\n\nint main() {\n    int a = -7;\n    int b = 3;\n    std::cout << a / b << \'\\n\';\n    std::cout << a % b << \'\\n\';\n    return 0;\n}\n'),
    dict(id="T14", source="py", target="java", filename="T14.py", expected="-3\n2\n",
         description="Python floor division and divisor-signed modulo",
         code='a = -7\nb = 3\nprint(a // b)\nprint(a % b)\n'),
    dict(id="T15", source="js", target="py", filename="T15.js", expected="different\ntruthy\n",
         description="JavaScript strict equality and empty-array truthiness",
         code='const number = 5;\nconst text = "5";\nconsole.log(number === text ? "same" : "different");\nconst values = [];\nconsole.log(values ? "truthy" : "falsy");\n'),
    dict(id="T16", source="py", target="js", filename="T16.py", expected="9007199254740995\n",
         description="Python exact integer arithmetic beyond JavaScript Number safe range",
         code='number = 9007199254740993\nnumber += 2\nprint(number)\n'),
    dict(id="T17", source="java", target="py", filename="Main.java", expected="-2147483648\n",
         description="Java signed 32-bit int overflow",
         code='public class Main {\n    public static void main(String[] args) {\n        int number = Integer.MAX_VALUE;\n        number++;\n        System.out.println(number);\n    }\n}\n'),
    dict(id="T18", source="js", target="cpp", filename="T18.js", expected="10\n",
         description="JavaScript remainder parity with fractional collection values",
         code='function sumEven(numbers) {\n    let total = 0;\n    for (const number of numbers) {\n        if (number % 2 === 0) { total += number; }\n    }\n    return total;\n}\nconst numbers = [2.5, 4, 6];\nconsole.log(sumEven(numbers));\n'),
]

def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

if __name__ == "__main__":
    for name in ("inputs", "outputs", "execution", "screenshots"):
        (ROOT / name).mkdir(exist_ok=True)
    for case in CASES:
        (ROOT / "inputs" / case["filename"]).write_text(case["code"], encoding="utf-8", newline="\n")
    (ROOT / "cases.json").write_text(json.dumps(CASES, indent=2) + "\n", encoding="utf-8")
    tracked = subprocess.check_output(["git", "ls-files", "-z"], cwd=REPO).decode().split("\0")
    before = {name: digest(REPO / name) for name in tracked if name and (REPO / name).is_file()}
    prior = ROOT.parent / "6.1.1"
    previous = {str(p.relative_to(prior)): digest(p) for p in prior.rglob("*") if p.is_file()}
    (ROOT / "integrity-before.json").write_text(json.dumps(dict(tracked=before, phase_6_1_1=previous), indent=2), encoding="utf-8")
    # Only select explicitly nonsecret settings. Never print or inspect credential values.
    settings = {}
    for area, keys in {"server": {"PORT", "CLIENT_URL", "NODE_ENV", "TRANSLATION_MODE", "OPENAI_MODEL"},
                       "client": {"HOST", "BROWSER", "PORT", "REACT_APP_API_URL"}}.items():
        settings[area] = {}
        env_file = REPO / area / ".env"
        if env_file.exists():
            for line in env_file.read_text(encoding="utf-8-sig").splitlines():
                match = re.match(r"\s*([A-Z_]+)\s*=\s*(.*)", line)
                if match and match[1] in keys:
                    settings[area][match[1]] = match[2].strip().strip("\"'")
                elif match and match[1] in {"OPENAI_API_KEY", "MONGO_URI"}:
                    settings[area][match[1] + "_entry_present"] = True
    versions = {}
    for name, cmd in {"node": [NODE, "--version"], "python": ["python", "--version"],
                      "g++": ["g++", "--version"], "javac": ["javac", "-version"], "java": ["java", "-version"]}.items():
        p = subprocess.run(cmd, capture_output=True, text=True)
        versions[name] = (p.stdout + p.stderr).strip().splitlines()[0]
    packages = {}
    for area, names in {"client": ["react", "react-dom", "react-router-dom", "axios", "react-scripts"],
                        "server": ["express", "openai", "mongoose"]}.items():
        lock = json.loads((REPO / area / "package-lock.json").read_text())
        for name in names:
            installed = json.loads((REPO / area / "node_modules" / name / "package.json").read_text())["version"]
            locked = lock["packages"]["node_modules/" + name]["version"]
            packages[area + "/" + name] = dict(installed=installed, locked=locked, match=installed == locked)
    env = dict(utc=datetime.now(timezone.utc).isoformat(), settings=settings, tools=versions, packages=packages,
               commit=subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=REPO, text=True).strip(),
               initial_git_status="?? docs/testing/", timeline_found=False)
    (ROOT / "environment.json").write_text(json.dumps(env, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(env, indent=2))
