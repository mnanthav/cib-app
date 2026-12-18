"""Phase 6.1.3 QA preparation and integrity inventory. No application edits."""
from pathlib import Path
import hashlib, json, subprocess
from datetime import datetime, timezone

ROOT = Path(__file__).resolve().parent
REPO = ROOT.parents[3]
NODE = r'C:\Users\user\AppData\Local\Author Software\nvm\installs\v22.24.0\node.exe'

def inventory():
    tracked = subprocess.check_output(['git', 'ls-files', '-z'], cwd=REPO).decode().split('\0')
    paths = [REPO / n for n in tracked if n]
    paths += [p for area in ('server', 'client') for p in (REPO / area).glob('.env*')]
    paths += [p for p in (REPO / 'docs/testing').rglob('*') if ROOT not in p.parents]
    return {p.relative_to(REPO).as_posix(): hashlib.sha256(p.read_bytes()).hexdigest()
            for p in paths if p.is_file()}

if __name__ == '__main__':
    for name in ('outputs', 'screenshots'):
        (ROOT / name).mkdir(exist_ok=True)
    (ROOT / 'integrity-before.json').write_text(json.dumps(inventory(), indent=2))
    packages = {}
    for area in ('client', 'server'):
        manifest = json.loads((REPO / area / 'package.json').read_text())
        lock = json.loads((REPO / area / 'package-lock.json').read_text())
        for name in {**manifest.get('dependencies', {}), **manifest.get('devDependencies', {})}:
            installed = json.loads((REPO / area / 'node_modules' / name / 'package.json').read_text())['version']
            locked = lock['packages']['node_modules/' + name]['version']
            packages[area + '/' + name] = dict(installed=installed, locked=locked, match=installed == locked)
    env = dict(utc=datetime.now(timezone.utc).isoformat(),
        branch=subprocess.check_output(['git','branch','--show-current'], cwd=REPO, text=True).strip(),
        commit=subprocess.check_output(['git','rev-parse','HEAD'], cwd=REPO, text=True).strip(),
        git_status=subprocess.check_output(['git','status','--short'], cwd=REPO, text=True),
        node=subprocess.check_output([NODE,'--version'], text=True).strip(), packages=packages,
        test_process_settings=dict(TRANSLATION_MODE='mock', NODE_ENV='development', PORT=5516,
            CLIENT_URL='http://localhost:3001', REACT_APP_API_URL='http://127.0.0.1:5516/api',
            frontend_PORT=3001, BROWSER='none', credentials='OpenAI key/model blanked in temporary backend process'),
        roadmap='No Project Timeline.md found in repository file search.')
    (ROOT / 'environment.json').write_text(json.dumps(env, indent=2))
    print(json.dumps(dict(branch=env['branch'], node=env['node'], packages_match=all(x['match'] for x in packages.values()))))
