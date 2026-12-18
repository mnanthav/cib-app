"""Prepare regression evidence without altering app source or earlier evidence."""
from pathlib import Path
import hashlib
import importlib.util
import json
import re
import subprocess
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parents[4]
PRIOR = ROOT.parent
NODE = r"C:\Users\user\AppData\Local\Author Software\nvm\installs\v22.24.0\node.exe"

def digest(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()

def inventory():
    tracked = subprocess.check_output(["git", "ls-files", "-z"], cwd=REPO).decode().split("\0")
    result = {n: digest(REPO / n) for n in tracked if n and (REPO / n).is_file()}
    for area in ("server", "client"):
        p = REPO / area / ".env"
        if p.exists():
            result[str(p.relative_to(REPO))] = digest(p)
    for p in (REPO / "docs/testing").rglob("*"):
        if p.is_file() and ROOT not in p.parents:
            result[str(p.relative_to(REPO))] = digest(p)
    return result

if __name__ == "__main__":
    for name in ("inputs", "outputs", "execution", "screenshots", "raw-responses"):
        (ROOT / name).mkdir(exist_ok=True)
    cases = json.loads((PRIOR / "cases.json").read_text())
    by_id = {c["id"]: c for c in cases}
    for tid, target in (("T07", "cpp"), ("T09", "py")):
        code = (PRIOR.parent / "6.1.1/inputs/js.js").read_text()
        by_id[tid] = dict(id=tid, source="js", target=target, filename=tid + ".js",
                         expected="12\n", description="Integer sumEven regression", code=code)
    ordered = [by_id[i] for i in ("T15", "T18", "T13", "T14", "T16", "T17", "T07", "T09")]
    for case in ordered:
        original = (PRIOR / "inputs" / case["filename"] if case["id"] not in {"T07", "T09"}
                    else PRIOR.parent / "6.1.1/inputs/js.js")
        (ROOT / "inputs" / case["filename"]).write_bytes(original.read_bytes())
        assert (ROOT / "inputs" / case["filename"]).read_text() == case["code"]
        case["original_sha256"] = digest(original)
    (ROOT / "cases.json").write_text(json.dumps(ordered, indent=2) + "\n")
    # Reuse the reviewed prior runner. Only its evidence root changes via location.
    (ROOT / "run-reviewed.py").write_bytes((PRIOR / "run-reviewed.py").read_bytes())
    (ROOT / "integrity-before.json").write_text(json.dumps(inventory(), indent=2))
    settings = {}
    for area, keys in {"server": {"PORT", "CLIENT_URL", "NODE_ENV", "TRANSLATION_MODE", "OPENAI_MODEL"},
                       "client": {"HOST", "BROWSER", "PORT", "REACT_APP_API_URL"}}.items():
        settings[area] = {}
        for line in (REPO / area / ".env").read_text(encoding="utf-8-sig").splitlines():
            # Parse values only for this explicit nonsecret allowlist.
            key = line.split("=", 1)[0].strip()
            if key in keys and "=" in line:
                settings[area][key] = line.split("=", 1)[1].strip().strip("\"'")
            elif key in {"OPENAI_API_KEY", "MONGO_URI"}:
                settings[area][key + "_entry_present"] = True
    assert settings["server"]["TRANSLATION_MODE"] == "live"
    assert settings["server"]["NODE_ENV"] == "development"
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
               branch=subprocess.check_output(["git", "branch", "--show-current"], cwd=REPO, text=True).strip(),
               initial_git_status=subprocess.check_output(["git", "status", "--short"], cwd=REPO, text=True),
               timeline_found=False, reasoning_effort="low", sdk_retries=0, api_timeout_ms=45000,
               client_timeout_ms=60000, max_output_tokens=2000)
    (ROOT / "environment.json").write_text(json.dumps(env, indent=2) + "\n")
    print(json.dumps(env, indent=2))
