"""Start existing app under audit controls; save allowlisted logs only."""
from pathlib import Path
import subprocess, sys, re
from datetime import datetime, timezone
ROOT=Path(__file__).resolve().parent
REPO=ROOT.parents[3]
NODE=r'C:\Users\user\AppData\Local\Author Software\nvm\installs\v22.24.0\node.exe'
area=sys.argv[1];assert area in {'client','server'}
args=[NODE,'--require',str(ROOT/'readonly-preload.cjs'),'index.cjs'] if area=='server' else [NODE,'node_modules/react-scripts/scripts/start.js']
with (ROOT/(area+'-sanitized.log')).open('a',encoding='utf-8',buffering=1) as log:
 child=subprocess.Popen(args,cwd=REPO/area,stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True,encoding='utf-8',errors='replace',creationflags=subprocess.CREATE_NO_WINDOW)
 (ROOT/(area+'-pid.txt')).write_text(str(child.pid))
 def record(line):log.write(line+'\n');print(line,flush=True)
 record(f'{datetime.now(timezone.utc).isoformat()} Started {area}; pid={child.pid}')
 for raw in child.stdout:
  line=re.sub(r'\x1b\[[0-9;]*m','',raw).strip()
  if re.fullmatch(r'GET /api/(?:health|concepts/[^ ]+)(?: \d{3} [\d.]+ ms - \d+)?',line) or re.fullmatch(r'Server running at http://localhost:\d+',line) or line in {'Compiled successfully!','Compiled with warnings.'}: record(line)
  elif line.startswith('Code{ing} Buddy; DB connected:'):record('Database connection established (host omitted).')
  elif line.startswith('DB connection error:'):record('Database connection failed (details omitted).')
 record(f'{area} child exited: {child.wait()}')
