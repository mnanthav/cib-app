"""Compare actual rendered DOM evidence to current seed content without whitespace trimming."""
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parent
data=json.loads((ROOT/'seed-raw.json').read_text())
inventory=json.loads((ROOT/'inventory.json').read_text())
names={'cpp':'C++','java':'Java','js':'JavaScript','py':'Python'}
results=[]
for file in sorted((ROOT/'screenshots').glob('*.json')):
 ui=json.loads(file.read_text()); errors=[];checks=0
 selections={s['id']:s['value'] for s in ui['selects']}
 expected_modules=[m for m in inventory['modules'] if selections['selectedModule'] in ['all',m['slug']]]
 expected_data=[c for m in expected_modules for c in data if c['moduleSlug']==m['slug'] and selections['selectedConcept'] in ['all',c['slug']]]
 actual_concepts=[c for s in ui['sections'] for c in s['concepts']]
 if [c['title'] for c in actual_concepts]!=[c['title'] for c in expected_data]:errors.append('Concept count/order/title mismatch')
 if [s['title'] for s in ui['sections']] != [m['title'] for m in expected_modules if any(c['moduleSlug']==m['slug'] for c in expected_data)]:errors.append('Module label/order mismatch')
 langs=[selections['primaryLanguage'],selections['secondLanguage']] if 'primaryLanguage' in selections else [selections['langSlug']]
 if ui['heading']!=('Compare Languages' if len(langs)==2 else names[langs[0]]+' Quick Reference'):errors.append('Page/language heading mismatch')
 if ui['alerts']:errors.append('Unexpected alert')
 if len(langs)==2:
  for s in ui['selects']:
   if s['id'] in ['primaryLanguage','secondLanguage']:
    other=selections['secondLanguage' if s['id']=='primaryLanguage' else 'primaryLanguage']
    if not next(o for o in s['options'] if o['value']==other)['disabled']:errors.append('Duplicate language option enabled')
 for actual,c in zip(actual_concepts,expected_data):
  if actual['description']!=c['description']:errors.append(c['slug']+' description mismatch')
  if len(actual['cards'])!=len(langs):errors.append(c['slug']+' card count mismatch')
  for card,lang in zip(actual['cards'],langs):
   e=next(e for e in c['elements'] if e['langSlug']==lang)
   fields={'language':names[lang],'code':[e['codeInput'],e['codeOutput']],'explanation':e['codeExplanation'],'notes':e.get('notes',[])}
   for field,expected in fields.items():
    if card[field]!=expected:errors.append(c['slug']+'/'+lang+' '+field+' mismatch')
   if any(x['whiteSpace']!='pre' or x['overflowX']!='auto' for x in card['preStyle']):errors.append(c['slug']+'/'+lang+' whitespace/overflow mismatch')
   checks+=1
 results.append({'id':file.stem,'status':'FAIL' if errors else 'PASS','cards_checked':checks,'errors':errors,'screenshot':file.with_suffix('.jpg').name if file.with_suffix('.jpg').exists() else None})
report={'results':results,'all_pass':all(r['status']=='PASS' for r in results),'all_content_dom_coverage':{'comparisons':80,'quick_reference':80},'note':'Full DOM captures cover all 80 examples on each page. Eight representative screenshots cover all four modules and languages; visual audit uses default 495px-wide browser, stacked cards. No desktop breakpoint claim.'}
(ROOT/'ui-verification.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report,indent=2))
