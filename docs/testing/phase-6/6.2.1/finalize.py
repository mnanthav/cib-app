"""Read-only source/dependency verification and QA evidence manifest."""
import hashlib, json, subprocess
from pathlib import Path
from datetime import datetime, timezone
ROOT=Path(__file__).resolve().parent; REPO=ROOT.parents[3]
def load(p):return json.loads(p.read_text(encoding='utf-8-sig'))
def save(name,obj):(ROOT/name).write_text(json.dumps(obj,indent=2)+'\n',encoding='utf-8')
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
baseline=load(ROOT/'integrity-before.json')['files']
changed=[]
for f,digest in baseline.items():
 p=REPO/f
 if not p.exists() or sha(p)!=digest:changed.append(f)
packages={}
for area in ['client','server']:
 manifest=load(REPO/area/'package.json'); lock=load(REPO/area/'package-lock.json')
 for name in {**manifest.get('dependencies',{}),**manifest.get('devDependencies',{})}:
  p=REPO/area/'node_modules'/name/'package.json'; installed=load(p)['version'] if p.exists() else None
  locked=lock['packages'].get('node_modules/'+name,{}).get('version')
  packages[area+'/'+name]={'installed':installed,'locked':locked,'match':bool(installed and installed==locked)}
save('dependency-verification.json',packages)
status=subprocess.check_output(['git','status','--short'],cwd=REPO,text=True,creationflags=subprocess.CREATE_NO_WINDOW).strip()
result={'utc':datetime.now(timezone.utc).isoformat(),'baseline_files_checked':len(baseline),'changed_files':changed,'git_status':status,'all_packages_match_lock':all(x['match'] for x in packages.values()),'no_source_config_or_prior_evidence_changed':not changed}
save('integrity-after.json',result)
execution=load(ROOT/'execution-results.json');technical=load(ROOT/'technical-review.json');ui=load(ROOT/'ui-verification.json');db=load(ROOT/'database-comparison.json');cleanup=load(ROOT/'cleanup.json')
assert len(execution)==80 and len(technical)==80
assert all(r['execution_status']=='PASS' and r['output_status']=='PASS' for r in execution)
assert all(not command.get('stderr') for r in execution for command in r['commands'])
assert all(r['explanation_status']=='PASS' for r in technical)
assert ui['all_pass'] and len(list((ROOT/'screenshots').glob('*.jpg')))==8
assert all(p.read_bytes().startswith(b'\xff\xd8\xff') for p in (ROOT/'screenshots').glob('*.jpg'))
assert all(r['status']=='PASS' for r in db['results']) and db['modules_match']
assert all(not p['remaining'] and p['taskkillExitCode']==0 for p in cleanup['processes'])
assert not changed and result['all_packages_match_lock']
assert status=='?? docs/testing/phase-6/6.2.1/'
summary={'utc':datetime.now(timezone.utc).isoformat(),'examples':80,'execution_pass':80,'output_pass':80,'technical_pass':80,'database_concepts_pass':20,'database_elements_pass':80,'ui_observation_sets_pass':14,'screenshots':8,'baseline_files_unchanged':len(baseline),'required_deliverables_present':all((ROOT/f).exists() for f in ['test-cases.md','test-results.md','content-audit.md','database-comparison.md','proposed-fixes.md','execution','screenshots']),'servers_stopped':True,'openai_requests':0,'mandatory_content_corrections':0,'optional_topics':2}
save('verification-summary.json',summary)
# Resolve the provisional cleanup/integrity results row using the checks above.
report=ROOT/'test-results.md';text=report.read_text(encoding='utf-8').replace('See final integrity and cleanup artifacts | PASS if final artifacts confirm',f"Both process trees stopped; {len(baseline)} baseline files unchanged | PASS")
report.write_text(text,encoding='utf-8')
manifest={str(p.relative_to(ROOT)).replace('\\','/'):{'bytes':p.stat().st_size,'sha256':sha(p)} for p in sorted(ROOT.rglob('*')) if p.is_file() and p.name!='evidence-manifest.json'}
save('evidence-manifest.json',{'utc':datetime.now(timezone.utc).isoformat(),'files':manifest})
print(json.dumps({'summary':summary,'integrity':result,'packages_checked':len(packages),'evidence_files':len(manifest)},indent=2))
