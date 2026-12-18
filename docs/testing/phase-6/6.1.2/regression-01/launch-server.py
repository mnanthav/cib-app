"""Launch unchanged dev entrypoints, recording only safe log messages."""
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
args = [NODE, "--require", str(ROOT / "capture-live.cjs"), "index.cjs"] if area == "server" else [NODE, "node_modules/react-scripts/scripts/start.js"]
child = subprocess.Popen(args, cwd=REPO / area, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                         text=True, encoding="utf-8", errors="replace", creationflags=subprocess.CREATE_NO_WINDOW)
(ROOT / (area + "-pid.txt")).write_text(str(child.pid))
with (ROOT / ("backend-sanitized.log" if area == "server" else "frontend-sanitized.log")).open("x", encoding="utf-8", buffering=1) as log:
    log.write(f"{datetime.now(timezone.utc).isoformat()} Started {area}; pid={child.pid}\n")
    for raw in child.stdout:
        line = re.sub(r"\x1b\[[0-9;]*m", "", raw).strip()
        allowed = (re.fullmatch(r"(?:POST|OPTIONS) /api/translate(?: \d{3} [\d.]+ ms - \d+)?", line)
                   or re.fullmatch(r"Translator token usage: \{ input: \d+, output: \d+ \}", line)
                   or line.startswith("Server running at http://localhost:")
                   or line in {"Compiled successfully!", "Compiled with warnings."})
        if allowed:
            log.write(line + "\n")
            print(line, flush=True)
        elif line.startswith("Code{ing} Buddy; DB connected:"):
            log.write("Database connection established (host omitted).\n")
            print("Database connection established (host omitted).", flush=True)
        elif "DB connection error:" in line:
            log.write("Database connection failed (details omitted).\n")
            print("Database connection failed (details omitted).", flush=True)
    code = child.wait()
    log.write(f"Child exited: {code}\n")
    print(f"{area} child exited: {code}", flush=True)
