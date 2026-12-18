// GET-only requests to the unchanged backend after its MongoDB connected event.
const fs=require('fs');const path=require('path');const root=__dirname;
const save=(f,v)=>fs.writeFileSync(path.join(root,f),JSON.stringify(v,null,2)+'\n');
const seed=JSON.parse(fs.readFileSync(path.join(root,'seed-normalized.json')));
const db=JSON.parse(fs.readFileSync(path.join(root,'database-snapshot.json')));
const modules=JSON.parse(fs.readFileSync(path.join(root,'inventory.json'))).modules;
const top=['slug','level','moduleSlug','title','order','description','elements','tags'];
const elem=['langSlug','slug','title','order','definition','codeInput','codeOutput','codeExplanation','notes','tags'];
function content(c){return Object.fromEntries(top.map(k=>[k,k==='elements'?c[k]?.map(e=>Object.fromEntries(elem.map(f=>[f,e[f]]))).sort((a,b)=>a.langSlug.localeCompare(b.langSlug)):c[k]]));}
function differences(a,b,p=''){
 if(JSON.stringify(a)===JSON.stringify(b))return [];
 if(a&&b&&typeof a==='object'&&typeof b==='object')return [...new Set([...Object.keys(a),...Object.keys(b)])].flatMap(k=>differences(a[k],b[k],p?`${p}.${k}`:k));
 return [{field:p,expected:a,actual:b}];
}
(async()=>{
 const connected=JSON.parse(fs.readFileSync(path.join(root,'backend-db-connected.json')));if(connected.readyState!==1)throw new Error('Database readiness not confirmed');
 const requests=[];
 async function get(route,name){const r=await fetch('http://127.0.0.1:5514/api/'+route,{signal:AbortSignal.timeout(15000)});const body=await r.json();save('api/'+name+'.json',body);requests.push({route:'GET /api/'+route,status:r.status,utc:new Date().toISOString()});if(r.status!==200)throw new Error('HTTP status '+r.status);return body;}
 await get('health','health');const actualModules=await get('concepts/modules','modules');const list=(await get('concepts/list','list')).data;
 const results=[];
 for(const c of seed){const one=(await get('concepts/slug/'+c.slug,c.slug)).data;const stored=db.find(x=>x.slug===c.slug);const api=list.find(x=>x.slug===c.slug);const diffs={seed_database:differences(content(c),stored&&content(stored)),database_api_list:differences(stored&&content(stored),api&&content(api)),database_api_slug:differences(stored&&content(stored),one&&content(one))};results.push({slug:c.slug,status:Object.values(diffs).every(d=>!d.length)?'PASS':'FAIL',differences:diffs});}
 save('database-comparison.json',{utc:new Date().toISOString(),connected,counts:{seed:seed.length,database:db.length,api_list:list.length},modules_match:JSON.stringify(actualModules.data)===JSON.stringify(modules),extra_database_slugs:db.filter(c=>!seed.some(s=>s.slug===c.slug)).map(c=>c.slug),extra_api_slugs:list.filter(c=>!seed.some(s=>s.slug===c.slug)).map(c=>c.slug),results,requests,metadata_excluded:['_id','__v','createdAt','updatedAt'],defaults:'Compare to schema-normalized local seed; optional schema defaults are explicit, no silent trimming or output normalization in database comparisons.'});
 console.log(JSON.stringify({counts:{seed:seed.length,database:db.length,api_list:list.length},pass:results.filter(x=>x.status==='PASS').length,fail:results.filter(x=>x.status==='FAIL').length,requests:requests.length}));
})().catch(e=>{console.error(e.name);process.exitCode=1});
