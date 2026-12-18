"""Launch existing development entrypoints; persist only allowlisted log lines."""
from pathlib import Path
import re
import subprocess
import sys
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parents[3]
NODE = r"C:\Users\user\AppData\Local\Author Software\nvm\installs\v22.24.0\node.exe"
area = sys.argv[1]
if area not in {"client", "server"}:
    raise SystemExit("Choose client or server")
entry = "index.cjs" if area == "server" else "node_modules/react-scripts/scripts/start.js"
child = subprocess.Popen([NODE, entry], cwd=REPO / area, stdout=subprocess.PIPE,
                         stderr=subprocess.STDOUT, text=True, encoding="utf-8", errors="replace",
                         creationflags=subprocess.CREATE_NO_WINDOW)
(ROOT / (area + "-pid.txt")).write_text(str(child.pid), encoding="utf-8")
with (ROOT / ("backend-sanitized.log" if area == "server" else "frontend-sanitized.log")).open("w", encoding="utf-8", buffering=1) as log:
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
