"""Prepare separate diagnostic evidence, preserving all previous files."""
from pathlib import Path
import hashlib
import json
import subprocess
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parents[4]

def inventory():
    names = subprocess.check_output(["git", "ls-files", "-z"], cwd=REPO).decode().split("\0")
    paths = [REPO / n for n in names if n]
    paths += [REPO / a / ".env" for a in ("server", "client")]
    paths += [p for p in (REPO / "docs/testing").rglob("*") if ROOT not in p.parents]
    return {str(p.relative_to(REPO)): hashlib.sha256(p.read_bytes()).hexdigest()
            for p in paths if p.is_file()}

if __name__ == "__main__":
    for folder in ("screenshots", "outputs", "inputs", "execution"):
        (ROOT / folder).mkdir(exist_ok=True)
    (ROOT / "integrity-before.json").write_text(json.dumps(inventory(), indent=2))
    prior = ROOT.parent
    case = next(c for c in json.loads((prior / "cases.json").read_text()) if c["id"] == "T15")
    (ROOT / "cases.json").write_text(json.dumps([case], indent=2))
    (ROOT / "inputs/T15.js").write_bytes((prior / "inputs/T15.js").read_bytes())
    (ROOT / "run-reviewed.py").write_bytes((prior / "run-reviewed.py").read_bytes())
    (ROOT / "git-before.json").write_text(json.dumps(dict(utc=datetime.now(timezone.utc).isoformat(),
        branch=subprocess.check_output(["git", "branch", "--show-current"], cwd=REPO, text=True).strip(),
        commit=subprocess.check_output(["git", "rev-parse", "HEAD"], cwd=REPO, text=True).strip(),
        status=subprocess.check_output(["git", "status", "--short"], cwd=REPO, text=True)), indent=2))
    print("Prepared diagnostic-only evidence; prior files and source untouched.")
