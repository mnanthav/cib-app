"""Build Phase 6.1.3 reports from recorded evidence; assert acceptance results."""
import json, hashlib, re
from pathlib import Path
from collections import Counter
from datetime import datetime, timezone
from prepare import ROOT, REPO, inventory

def read(name): return json.loads((ROOT / name).read_text(encoding='utf-8'))
def write(name, text): (ROOT / name).write_text(text, encoding='utf-8')
def j(value): return json.dumps(value, ensure_ascii=False, indent=2)
api=read('outputs/api-results.json')
sim=read('outputs/simulated-results.json')
assert len(api)==17 and all(r['status']=='PASS' for r in api)
assert len(sim)==6 and all(r['status']=='PASS' for r in sim)

expected_alerts={
 'F01':'Select two different programming languages.',
 'F02':'Enter some code to translate.', 'F03':'Enter some code to translate.',
 'F04':'Code cannot exceeed 4000 characters.',
 'F07':'Mock mode only provides test for (js -> py) hello world output',
 'F08':'Could not reach server. Ensure backend is running.',
 'X03':'The translation service encountered an error ): Check the server.',
 'X04':'Translation is currently unavailable. Check backend environment and translation config.',
 'X05':'Translation timed out ): Please try again.'}
ui=[]
for tid in ['F01','F02','F03','F04','F05','F06','F07','F08','F09','X01','X02','X03','X04','X05','X06']:
    filename='F01-verified' if tid=='F01' else tid
    row=read('outputs/'+filename+'-dom.json'); a=row['actual']
    checks={'loadingCleared':a['loading'] is False,'sourceEnabled':a['sourceDisabled'] is False}
    if tid in expected_alerts: checks['message']=a['alerts']==[expected_alerts[tid]]
    if tid in ['F01','F02','F03','F04','F05','F06','F07','F08','X02','X03','X04','X05']:
        checks['outputCleared']=a['translatedCode']=='' and a['explanation']==''
    if tid in ['F01','F02','F03','F04','F05','F06']: checks['noAPIResponse']=row['apiResponseDelta']==0
    if tid in ['F07','F09']: checks['oneAPIResponse']=row['apiResponseDelta']==1
    if tid in ['F09','X01','X06']:
        checks['translatedCode']=a['translatedCode']=='print("Hello, World!")'
        checks['mockBadge']='Mock' in a['explanation']
        checks['inlineCode']=a['inlineCode'][:2]==['print()','console.log()']
    if tid=='F04': checks['exactInputLength']=a['sourceLength']==4001
    if tid in ['F05','F06']:
        setup=read('outputs/'+tid+'-before-dom.json')
        checks['setupSuccess']=setup['actual']['translatedCode']=='print("Hello, World!")'
    if tid=='F06':
        source=read('outputs/F06-source-dom.json')
        checks['sourceChangeClears']=source['actual']['translatedCode']=='' and source['actual']['explanation']=='' and source['apiResponseDelta']==0
    if tid=='X01':
        f=read('outputs/X01-formatting.json')
        checks['multiline']=f['whiteSpace']=='pre-wrap' and '\n\n' in f['explanationText'] and f['paragraphHeight']==96
        checks['noBackticks']=f['textHasBackticks'] is False
        checks['warningInline']=f['warningCode']==['value','print()']
    if tid=='X02': checks['warningInline']=a['inlineCode']==['libraryCall()']
    if tid=='X05':
        loading=read('outputs/X05-loading-dom.json')
        checks['loadingObserved']=loading['actual']['loading'] and loading['actual']['sourceDisabled']
    ui.append(dict(id=tid,expected=row['expected'],actual=a,checks=checks,status='PASS' if all(checks.values()) else 'FAIL',
                   screenshot=row['screenshot'],evidence='outputs/'+filename+'-dom.json',kind=row['kind']))
assert all(x['status']=='PASS' for x in ui)
write('outputs/ui-results.json',j(ui))

events=[json.loads(x) for x in (ROOT/'outputs/backend-events.jsonl').read_text().splitlines()]
proxy=[json.loads(x) for x in (ROOT/'outputs/proxy-events.jsonl').read_text().splitlines()]
responses=[x for x in events if x['kind']=='translation-response']
assert len([x for x in events if x['kind']=='mongodb-connected' and x['readyState']==1])==2
assert not any(x['kind']=='blocked-openai-client' for x in events)
assert len(responses)==22
assert len([x for x in proxy if x['kind']=='fixture-request'])==6

md=['# Phase 6.1.3 — API response evidence','',
    'Actual HTTP integration against the unchanged Express application in temporary **mock** mode. '
    '17 requests cover V01–V13, with three missing-property and three type subcases. '
    'Exact padded inputs are retained in the linked JSON files. Each case also passed a subsequent health request.','']
for r in api:
    request=r['request'];body=request['body']
    if r['id'] in ['V09','V10']:
        inp='Supported hello-world code + ASCII spaces; exact code length '+str(len(body['code']))+'.'
    else: inp='`'+json.dumps(body,ensure_ascii=False)+'`'
    md += [f"## {r['id']} — {r['status']}",'',f"Expected HTTP **{r['expectedHTTP']}**; actual **{r['actualHTTP']}**.",
        '',f"Input: {inp}",'',f"Content-Type: `{request['contentType']}`. [Full request, response and checks](outputs/{r['id']}.json).",'',
        '```json',j(r['response']),'```','']
md += ['## Simulations','',
    'S01–S06 are isolated module tests, not provider integration. [Exact inputs and simulated controller responses](outputs/simulated-results.json). '
    'X01–X06 are synthetic loopback HTTP fixtures, not application-server or OpenAI responses. '
    '[Proxy request/response events](outputs/proxy-events.jsonl). X05 deliberately delays its response beyond the existing 60-second Axios timeout.','']
write('api-responses.md','\n'.join(md))

md=['# Phase 6.1.3 — Validation and error-handling results','',
    '## Outcome','',
    '**PASS: 13/13 backend cases (17/17 HTTP subcases), 9/9 frontend cases, 6/6 isolated failure simulations, and 6/6 additional UI fixture checks.** '
    'No failed functional acceptance checks, critical bugs or major functional issues were found in this scope. '
    'Historical 502 evidence was reviewed separately; it was not replayed.','',
    'This is development/mock QA. It does not establish live provider reliability, production readiness or translation accuracy beyond the fixed mock example.','',
    '## Environment and integrity','',
    '- Branch: `capstone-final`; Node `v22.24.0`; all direct installed dependency versions matched current lockfiles. [Environment](environment.json).',
    '- Actual backend MongoDB connections reached readyState **1** before both the initial API tests and F09 recovery. '
    '[Connection and response events](outputs/backend-events.jsonl), [sanitized backend log](backend-sanitized.log). No database-record endpoint was called.',
    '- Dedicated backend: `127.0.0.1:5516`; frontend: `localhost:3001/translate`. Settings were temporary child-process overrides. '
    'OpenAI key/model were blank in the backend process and the client accessor was guarded. No live request was sent.',
    '- User-modified Translation component and service were preserved as the baseline. '
    '[Integrity verification](integrity-after.json) covers tracked files, environment files and previous testing evidence. '
    '[Final cleanup](cleanup-final.json) records stopped test processes and released ports. '
    'The initial PowerShell cleanup left the frontend running; a subsequent targeted Python process termination completed cleanup. '
    'The incomplete first attempt remains recorded in cleanup.json.',
    '- [Test plan and inputs](test-cases.md), [QA tools and execution caveats](qa-notes.md).','',
    '## Stage 1 — Actual backend integration','',
    '| ID | Expected | Actual | Status | Evidence / issues |',
    '|---|---|---|---|---|']
for tid in [f'V{i:02}' for i in range(1,14)]:
    rs=[r for r in api if r['id']==tid or r['id'].startswith(tid+'-')]
    first=rs[0];actual=f"HTTP {first['actualHTTP']}; success {str(first['response']['success']).lower()}"
    if len(rs)>1: actual+=f'; {len(rs)} subcases'
    if tid in ['V09','V10']:actual+='; '+str(len(first['request']['body']['code']))+' characters'
    links=', '.join(f"[{r['id']}](outputs/{r['id']}.json)" for r in rs)
    md += [f"| {tid} | HTTP {first['expectedHTTP']} with JSON contract | {actual} | PASS | {links}; no issue |"]
md += ['', 'Every response passed HTTP/content-type/success/message-or-data checks and sensitive-detail screening. '
    'V01/V09 returned the exact expected Python output. V13 included mock mode and a warnings array. '
    'All 17 follow-up health requests returned HTTP 200 with `ok: true`. [Sanitized response bodies](api-responses.md).','',
    '## Stage 2 — Actual frontend integration','',
    '| ID | Input/action | Expected | Actual | Status | Evidence |','|---|---|---|---|---|---|']
actions={'F01':'js → js, base code','F02':'js → py, empty code','F03':'Whitespace only','F04':'4001-character padded base code',
 'F05':'Successful result, then edit code','F06':'Fresh success, change target; repeat success, change source',
 'F07':'js → py, console.log(42);','F08':'Backend stopped, valid base code','F09':'Backend restarted, DB reconnected, same submission'}
for r in ui[:9]:
    a=r['actual'];actual='; '.join(a['alerts']) if a['alerts'] else ('Python output + Mock badge' if a['translatedCode'] else 'Output and explanation cleared')
    actual+=f"; loading cleared; backend response delta {read(r['evidence'])['apiResponseDelta']}"
    md += [f"| {r['id']} | {actions[r['id']]} | {r['expected']} | {actual} | {r['status']} | [DOM]({r['evidence']}), [screenshot]({r['screenshot']}) |"]
md += ['', 'F01–F04 produced zero backend responses and no extra translation submission in the dedicated backend log. '
    'F05/F06 cleared stale results with zero request deltas. Both source and target changes were exercised. '
    'F07 displayed the real 422 response message. F08 showed the connectivity error and F09 recovered without a page reload. '
    'All final form states had enabled source input and submit controls.', '',
    'Setup evidence: [F05 success](screenshots/F05-before.jpg), [F06 success](screenshots/F06-before.jpg), '
    '[F06 source change](screenshots/F06-source.jpg). Corrected F01 selector evidence: [explanation](qa-notes.md).','',
    '## Stage 3 — Failure handling','',
    '**All S tests below are simulations with injected in-memory doubles; no actual provider request.** '
    'The actual controller and service modules were loaded from saved source. [Full simulation results](outputs/simulated-results.json).','',
    '| ID | Simulated input | Expected | Actual | Status |', '|---|---|---|---|---|']
for r in sim:
    md += [f"| {r['id']} | {json.dumps(r['input'],ensure_ascii=False)} | {json.dumps(r['expected'],ensure_ascii=False)} | {json.dumps(r['actual'],ensure_ascii=False)} | {r['status']} |"]
md += ['', 'S01–S03 responses omitted the private error sentinel. S04/S05 made zero service calls. '
    'S06 propagated the timeout once through the actual service using a fictional model value and injected client; no OpenAI SDK client was created. '
    'The backend maps a timeout exception to generic HTTP 502; it does not return a special timeout status.','',
    '**Historical integration review: PASS.** [Original genuine HTTP 502 evidence and limits](historical-502.md). '
    'That historical event established the local 502/error-UI path; its underlying cause and billing were unknown.','',
    '## Additional formatting and browser failure fixtures','',
    '**All X tests used synthetic HTTP responses from a QA-only loopback server; actual React/Axios code was unchanged.** '
    'These are UI/transport integration checks with a simulated backend, not real upstream failures.','',
    '| ID | Expected | Actual | Status | Evidence |', '|---|---|---|---|---|']
for r in ui[9:]:
    a=r['actual'];actual=('; '.join(a['alerts']) if a['alerts'] else a['explanation']).replace('\n',' / ')
    md += [f"| {r['id']} | {r['expected']} | {actual} | {r['status']} | [DOM]({r['evidence']}), [screenshot]({r['screenshot']}) |"]
timing=read('outputs/X05-end.json')
md += ['', '- X01: explanation rendered `print()` / `console.log()` as actual HTML code elements; warning rendered `value` / `print()`. '
    'Backtick delimiters were absent. Two newlines preserved a blank line between paragraphs. Computed `white-space: pre-wrap`, 24px line height and 96px paragraph height matched four visual lines. '
    '[Formatting metrics](outputs/X01-formatting.json).',
    '- X02: unsupported-response warning rendered `libraryCall()` as an HTML code element. '
    'The normal mock response has no warnings, so warning formatting was verified with fixtures.',
    '- X03/X04: real frontend error branches displayed service/unavailable messages for simulated 502/503 responses. '
    'The 503 branch uses a generic configuration-oriented message even when the simulated cause is rate limiting.',
    f"- X05: existing 60000ms timeout fired; completion observed {timing['observedElapsedMs']}ms after click. "
    'This is an observation interval, not a precise timer measurement. [Loading screenshot](screenshots/X05-loading.jpg), '
    '[start](outputs/X05-start.json), [end](outputs/X05-end.json). The proxy delayed 65000ms; no application timeout was shortened.',
    '- X06: a subsequent fixture translation succeeded in the same form after the timeout, without a reload.','',
    '## Issues, warnings and limitations','',
    '| Severity | Observation | Recommendation |', '|---|---|---|',
    '| Minor UI bug | Submit button says `Transtate Code`; length alert says `exceeed`. Neither prevents validation or recovery. | When reviewing copy, replace with `Translate Code` and `exceed` in the Translation component. No fix applied. |',
    '| Warning | HTTP 503 frontend text directs users to environment/config even for a rate-limit cause. | Optional: use an appropriate safe rate-limit message when the backend identifies that cause. Current unavailable handling passed. |',
    '| Warning | CRA compiled with warnings and emitted two development-tool deprecation warnings. Exact compiler warning details were filtered by the allowlist. | Review compiler warnings separately during production readiness; this run does not classify their root cause. |',
    '| Limitation | Console capture reported React DevTools info only; no captured warnings/errors or page crash. | Browser log capture has finite scope; it is not a complete network/HMR error audit. |',
    '| Limitation | No real OpenAI 429, provider outage or SDK network timeout was induced. | Simulations cover error branches without paid requests. Real provider fault behavior is NOT TESTED this phase. |',
    '| Limitation | No production deployment/build, arbitrary-code execution or wider QA phase. | Phase 6.1.3 scope only. |','',
    'Browser evidence: [stage 2 console](outputs/browser-logs-stage2-final.json), [final console](outputs/browser-logs-final.json), '
    '[sanitized frontend log](frontend-sanitized.log). No unhandled frontend exception was captured.','',
    '## Usage and final state','',
    '[API usage summary](api-usage-summary.md): zero live calls, zero paid retries, 22 real local mock-backend requests '
    '(17 API subcases + 5 browser setup/recovery submissions), six synthetic fixture submissions and six isolated module simulations. '
    'Backend health checks are additional local GETs. No database-record writes were requested.','',
    'Application source, environment files, lockfiles, Git branch/index/HEAD and previous testing evidence were preserved. '
    'All test-started servers were stopped. Phase 6.1.3 is complete; stop here for user review before another phase.','']
write('test-results.md','\n'.join(md))

write('api-usage-summary.md','''# Phase 6.1.3 — API usage

- Live OpenAI requests: **0**. Paid retries: **0**. Generated-token use for this phase: **0**; no OpenAI request was sent. Account usage dashboard was not accessed.
- Real local mock-backend translation requests: **22** — 17 API subcases plus five browser success/unsupported/recovery submissions. [Observer events](outputs/backend-events.jsonl).
- Real backend HTTP status distribution: '''+json.dumps(dict(Counter(str(r['httpStatus']) for r in responses)))+'''.
- Local health checks: 17 successful GETs, one after every API subcase.
- F01–F04 invalid frontend submissions: **0** backend translation requests.
- F05/F06 input/language edits: **0** extra backend requests. Fresh successes used for setup are included above.
- F08: one browser connection attempt while backend was stopped; no backend response.
- Synthetic fixture requests: **6**; no forwarding, DB or provider access. One intentionally delayed response triggered the existing 60-second client timeout; next request recovered.
- Isolated module simulations: **6**; injected service/client doubles, no network. Controller's mock mode remained a local simulation setting; missing/invalid-mode cases used isolated process memory. S06's fictional model was never sent externally.
- The sandbox-context API runner initially could not fetch the network-enabled backend. It produced no response; the network-enabled runner then completed. No duplicate paid request or retry occurred.
- Existing regression-01 genuine 502 evidence was reviewed only. Its historical account/billing uncertainty remains unchanged.
''')

before=read('integrity-before.json'); after=inventory()
cleanup=read('cleanup-final.json')
assert not cleanup['listening_test_ports'] and all(not p['running'] for p in cleanup['processes'])
changed=[n for n,h in before.items() if after.get(n)!=h]
integrity=dict(utc=datetime.now(timezone.utc).isoformat(),checked_files=len(before),changed_or_missing=changed,
    preserved=not changed,includes='Tracked files, environment files and previous testing evidence; hashes only for environment content')
assert not changed
write('integrity-after.json',j(integrity))
print(j(dict(backend_cases=13,http_subcases=17,frontend=9,isolated_simulations=6,ui_fixtures=6,
    all_passed=True,real_local_translation_requests=len(responses),preserved_files=len(before))))
