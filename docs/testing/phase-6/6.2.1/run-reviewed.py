"""Adapted from Phase 6.1.2 regression-02/run-reviewed.py. Only reviewed seed fixtures.
Directory/process isolation, environment allowlist, no source repairs or wrappers.
"""
import hashlib, json, os, re, shutil, subprocess, tempfile
from pathlib import Path
from datetime import datetime, timezone
ROOT = Path(__file__).resolve().parent
NODE = r'C:\Users\user\AppData\Local\Author Software\nvm\installs\v22.24.0\node.exe'
SAFE_ENV = {k:v for k,v in os.environ.items() if k.upper() in {'SYSTEMROOT','WINDIR','PATH','PATHEXT','TEMP','TMP','COMSPEC'}}
def run(command, folder, timeout=20):
    try:
        p=subprocess.run(command,cwd=folder,env=SAFE_ENV,capture_output=True,text=True,encoding='utf-8',errors='replace',timeout=timeout,creationflags=subprocess.CREATE_NO_WINDOW)
        return {'command':[Path(command[0]).name,*command[1:]],'exit_code':p.returncode,'stdout':p.stdout,'stderr':p.stderr}
    except subprocess.TimeoutExpired:
        return {'command':[Path(command[0]).name,*command[1:]],'timeout_seconds':timeout}
def normalize(s):
    return s.replace('\r\n','\n').replace('\r','\n').rstrip('\n')
data=json.loads((ROOT/'seed-raw.json').read_text(encoding='utf-8'))
versions={}
for name, cmd in {'node':[NODE,'--version'],'python':[shutil.which('python'),'--version'],'g++':[shutil.which('g++'),'--version'],'java':[shutil.which('java'),'-version'],'javac':[shutil.which('javac'),'-version']}.items():
    versions[name]=run(cmd,ROOT) if cmd[0] else {'status':'BLOCKED'}
(ROOT/'runtime-versions.json').write_text(json.dumps(versions,indent=2)+'\n',encoding='utf-8')
results=[]
for i,c in enumerate(data,1):
    for e in c['elements']:
        lang=e['langSlug']; code=e['codeInput']; test_id=f'E{i:02}-{lang}'
        result={'test_id':test_id,'module':c['moduleSlug'],'concept_slug':c['slug'],'language':lang,'original_codeInput':code,'stored_codeOutput':e['codeOutput'],'source_sha256':hashlib.sha256(code.encode()).hexdigest(),'utc':datetime.now(timezone.utc).isoformat(),'reviewed_before_execution':True,'safety_review':'Read all 80 source fixtures before batch: declarations, bounded loops, standard collections, methods/classes and console output only. No file/network/process/dynamic execution or credentials.','standalone':True,'wrapper':None,'runtime_versions':{k:v for k,v in versions.items() if k in {'cpp':['g++'],'java':['javac','java'],'js':['node'],'py':['python']}[lang]},'commands':[]}
        with tempfile.TemporaryDirectory(prefix='cib-qa-621-') as temp:
            folder=Path(temp); name={'cpp':'program.cpp','java':'Main.java','js':'program.js','py':'program.py'}[lang]
            (folder/name).write_bytes(code.encode('utf-8'))
            commands={'cpp':[[shutil.which('g++'),'-std=c++17',name,'-o','program.exe'],[str(folder/'program.exe')]],'java':[[shutil.which('javac'),name],[shutil.which('java'),'-cp','.', 'Main']],'js':[[NODE,name]],'py':[[shutil.which('python'),'-I',name]]}[lang]
            for command in commands:
                if not command[0]: result['execution_status']='BLOCKED'; break
                p=run(command,folder,20 if command==commands[0] and lang in ['cpp','java'] else 5)
                result['commands'].append(p)
                if p.get('exit_code')!=0: result['execution_status']='FAIL'; break
            else: result['execution_status']='PASS'
            result['actual_stdout']=result['commands'][-1].get('stdout') if result['execution_status']=='PASS' else None
            result['output_status']=('PASS' if normalize(result['actual_stdout'])==normalize(e['codeOutput']) else 'FAIL') if result['execution_status']=='PASS' else 'BLOCKED'
            result['normalization']='CRLF/CR to LF; remove terminal LF characters only. Preserve spaces and internal blank lines; no unordered-output exceptions needed (sets print size only).'
        (ROOT/'execution'/f'{test_id}.json').write_text(json.dumps(result,indent=2)+'\n',encoding='utf-8');results.append(result)
        print(f"{test_id} {c['slug']} execution={result['execution_status']} output={result['output_status']}",flush=True)
(ROOT/'execution-results.json').write_text(json.dumps(results,indent=2)+'\n',encoding='utf-8')
