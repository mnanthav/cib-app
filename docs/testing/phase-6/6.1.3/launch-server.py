"""Launch dedicated QA servers with temporary settings and allowlisted logs."""
from pathlib import Path
import os, re, subprocess, sys, json
from datetime import datetime, timezone
from prepare import ROOT, REPO, NODE

area = sys.argv[1]
assert area in {'client', 'server'}
env = os.environ.copy()
if area == 'server':
    env.update(TRANSLATION_MODE='mock', NODE_ENV='development', PORT='5516',
               CLIENT_URL='http://localhost:3001', OPENAI_API_KEY='', OPENAI_MODEL='', VERCEL='')
    args = [NODE, '--require', str(ROOT / 'observe.cjs'), 'index.cjs']
else:
    env.update(PORT='3001', HOST='127.0.0.1', BROWSER='none',
               REACT_APP_API_URL='http://127.0.0.1:5516/api')
    args = [NODE, 'node_modules/react-scripts/scripts/start.js']
log_path = ROOT / ('backend-sanitized.log' if area == 'server' else 'frontend-sanitized.log')
with log_path.open('a', encoding='utf-8', buffering=1) as log:
    def record(line):
        log.write(line + '\n')
        print(line, flush=True)
    child = subprocess.Popen(args, cwd=REPO / area, env=env, stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT, text=True, encoding='utf-8', errors='replace', creationflags=subprocess.CREATE_NO_WINDOW)
    with (ROOT / 'processes.jsonl').open('a') as pids:
        pids.write(json.dumps(dict(area=area, pid=child.pid, utc=datetime.now(timezone.utc).isoformat())) + '\n')
    record(f'{datetime.now(timezone.utc).isoformat()} Started {area}; pid={child.pid}')
    for raw in child.stdout:
        line = re.sub(r'\x1b\[[0-9;]*m', '', raw).strip()
        allowed = (line.startswith('QA_EVENT {')
            or re.fullmatch(r'(?:POST|OPTIONS) /api/translate(?: \d{3} [\d.]+ ms - \d+)?', line)
            or re.fullmatch(r'GET /api/health(?: \d{3} [\d.]+ ms - \d+)?', line)
            or re.fullmatch(r'Server running at http://localhost:\d+', line)
            or line in {'Compiled successfully!', 'Compiled with warnings.'})
        if allowed: record(line)
        elif line.startswith('Code{ing} Buddy; DB connected:'): record('Database connection established (host omitted).')
        elif line.startswith('DB connection error:'): record('Database connection failed (details omitted).')
        elif 'DeprecationWarning' in line: record('Development tool deprecation warning (details omitted).')
    record(f'{datetime.now(timezone.utc).isoformat()} {area} child exited: {child.wait()}')
