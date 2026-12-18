"""Prepare new regression evidence; preserve source and every prior test run."""
from pathlib import Path
import hashlib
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
    names = subprocess.check_output(["git", "ls-files", "-z"], cwd=REPO).decode().split("\0")
    paths = [REPO / n for n in names if n] + [REPO / a / ".env" for a in ("server", "client")]
    paths += [p for p in (REPO / "docs/testing").rglob("*") if ROOT not in p.parents]
    return {str(p.relative_to(REPO)): digest(p) for p in paths if p.is_file()}

if __name__ == "__main__":
    for name in ("inputs", "outputs", "execution", "screenshots"):
        (ROOT / name).mkdir(exist_ok=True)
    (ROOT / "integrity-before.json").write_text(json.dumps(inventory(), indent=2))
    prior_cases = json.loads((PRIOR / "cases.json").read_text())
    by_id = {c["id"]: c for c in prior_cases}
    for tid, target in (("T07", "cpp"), ("T09", "py")):
        code = (PRIOR.parent / "6.1.1/inputs/js.js").read_text()
        by_id[tid] = dict(id=tid, source="js", target=target, filename=tid + ".js", expected="12\n",
                         description="Integer sumEven regression", code=code)
    ordered = [by_id[i] for i in ("T18", "T13", "T14", "T16", "T17", "T07", "T09")]
    for c in ordered:
        original = PRIOR / "inputs" / c["filename"] if c["id"] not in {"T07", "T09"} else PRIOR.parent / "6.1.1/inputs/js.js"
        (ROOT / "inputs" / c["filename"]).write_bytes(original.read_bytes())
        assert (ROOT / "inputs" / c["filename"]).read_text() == c["code"]
        c["original_sha256"] = digest(original)
    (ROOT / "cases.json").write_text(json.dumps(ordered, indent=2))
    for filename in ("launch-server.py", "safe-errors.cjs", "run-reviewed.py"):
        (ROOT / filename).write_bytes((PRIOR / "diagnostics-01" / filename).read_bytes())
    settings = {}
    for area, required in {"server": ["PORT", "CLIENT_URL", "NODE_ENV", "MONGO_URI", "OPENAI_API_KEY", "OPENAI_MODEL", "TRANSLATION_MODE"],
                           "client": ["HOST", "BROWSER", "REACT_APP_API_URL"]}.items():
        settings[area] = {}
        for line in (REPO / area / ".env").read_text(encoding="utf-8-sig").splitlines():
            key = line.split("=", 1)[0].strip()
            if key in required and "=" in line:
                # Record only presence for credentials; configuration values only on explicit allowlist.
                if key in {"OPENAI_API_KEY", "MONGO_URI", "OPENAI_MODEL"}:
                    settings[area][key + "_entry_present"] = bool(line.split("=", 1)[1].strip())
                else:
                    settings[area][key] = line.split("=", 1)[1].strip().strip("\"'")
    assert settings["server"]["NODE_ENV"] == "development" and settings["server"]["TRANSLATION_MODE"] == "live"
    packages = {}
    for area in ("client", "server"):
        manifest = json.loads((REPO / area / "package.json").read_text())
        lock = json.loads((REPO / area / "package-lock.json").read_text())
        for name in {**manifest.get("dependencies", {}), **manifest.get("devDependencies", {})}:
            installed = json.loads((REPO / area / "node_modules" / name / "package.json").read_text())["version"]
            locked = lock["packages"]["node_modules/" + name]["version"]
            packages[area + "/" + name] = dict(installed=installed, locked=locked, match=installed == locked)
    versions = {}
    for name, cmd in {"node": [NODE, "--version"], "python": ["python", "--version"], "g++": ["g++", "--version"],
                      "java": ["java", "-version"], "javac": ["javac", "-version"]}.items():
        p = subprocess.run(cmd, capture_output=True, text=True)
        versions[name] = (p.stdout + p.stderr).strip().splitlines()[0]
    prior_inventory = {n.replace('\\', '/'): sha for n, sha in json.loads((PRIOR / 'diagnostics-01/integrity-before.json').read_text()).items()}
    matches_t15 = all(digest(REPO / n) == prior_inventory[n] for n in ('client/src/pages/Translations/index.jsx', 'server/services/translationService.js'))
    env = dict(utc=datetime.now(timezone.utc).isoformat(), settings=settings, tools=versions, packages=packages,
        branch=subprocess.check_output(["git", "branch", "--show-current"], cwd=REPO, text=True).strip(),
        commit=subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=REPO, text=True).strip(),
        git_status=subprocess.check_output(["git", "status", "--short"], cwd=REPO, text=True),
        source_matches_successful_T15_run=matches_t15,
        reasoning_effort="low", sdk_retries=0, api_timeout_ms=45000, client_timeout_ms=60000, max_output_tokens=2000)
    (ROOT / "environment.json").write_text(json.dumps(env, indent=2))
    md = ["# Phase 6.1.2 — Regression 02 cases", "", "Run T18 first. Stop live requests if T18 fails; otherwise run T13, T14, T16, T17, T07, T09 sequentially, once each. Maximum seven live submissions. T15 is not repeated.", "",
          "Acceptance: HTTP 200/live, correct target, unmodified reviewed program executes/compiles, exact stdout, accurate explanation and relevant warnings. Record personality and inline code separately. Warnings do not excuse incorrect behavior.", "",
          "Exact original fixture bytes are copied; hashes in cases.json. Backend must connect to MongoDB and pass health; frontend is http://localhost:3000/translate. Existing model/reasoning/limits preserved. No dependency install, app-source/environment/DB-record changes, Git mutation, retries or deployment.", ""]
    for c in ordered:
        md += [f"## {c['id']} — {c['source']} → {c['target']}", "", c["description"], "",
               f"Input: [inputs/{c['filename']}](inputs/{c['filename']})", "", "```" + {"js":"javascript","py":"python","cpp":"cpp","java":"java"}[c["source"]],
               c["code"].rstrip(), "```", "", "Expected stdout:", "", "```text", c["expected"].rstrip(), "```", ""]
    (ROOT / "test-cases.md").write_text("\n".join(md), encoding="utf-8")
    print(json.dumps(dict(settings=settings, tools=versions, all_packages_match=all(p["match"] for p in packages.values()),
        cases=ordered), indent=2))
