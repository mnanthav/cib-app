"""QA launcher: allowlist diagnostics/controller log; never save raw upstream output."""
from pathlib import Path
import re
import subprocess
import sys
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parents[4]
NODE = r"C:\Users\user\AppData\Local\Author Software\nvm\installs\v22.24.0\node.exe"
area = sys.argv[1]
assert area in {"client", "server"}
args = [NODE, "--require", str(ROOT / "observe.cjs"), "index.cjs"] if area == "server" else [NODE, "node_modules/react-scripts/scripts/start.js"]
log_path = ROOT / ("backend-sanitized.log" if area == "server" else "frontend-sanitized.log")
with log_path.open("a", encoding="utf-8", buffering=1) as log:
    def record(line):
        log.write(line + "\n")
        print(line, flush=True)
    child = subprocess.Popen(args, cwd=REPO / area, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                             text=True, encoding="utf-8", errors="replace", creationflags=subprocess.CREATE_NO_WINDOW)
    (ROOT / (area + "-pid.txt")).write_text(str(child.pid))
    record(f"{datetime.now(timezone.utc).isoformat()} Started {area}; pid={child.pid}")
    for raw in child.stdout:
        line = re.sub(r"\x1b\[[0-9;]*m", "", raw).strip()
        allowed = (re.fullmatch(r"(?:POST|OPTIONS) /api/translate(?: \d{3} [\d.]+ ms - \d+)?", line)
                   or re.fullmatch(r"GET /api/health(?: \d{3} [\d.]+ ms - \d+)?", line)
                   or re.fullmatch(r"Translator token usage: \{ input: \d+, output: \d+ \}", line)
                   or re.fullmatch(r"Translation error: \{ name: '[A-Za-z][A-Za-z0-9_]{0,69}', status: (?:undefined|\d{3}) \}", line)
                   or re.fullmatch(r"Server running at http://localhost:\d+", line)
                   or line.startswith('QA_DIAGNOSTIC {')
                   or line in {"Compiled successfully!", "Compiled with warnings."})
        if allowed:
            record(line)
        elif line.startswith("Code{ing} Buddy; DB connected:"):
            record("Database connection established (host omitted).")
        elif line.startswith("DB connection error:"):
            record("Database connection failed (details omitted; see safe diagnostic event).")
    code = child.wait()
    record(f"{datetime.now(timezone.utc).isoformat()} {area} child exited: {code}")
