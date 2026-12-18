/* Phase 6.2.1 audit preparation. Reads source/config; writes only new QA evidence. */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const cp = require('child_process');
const root = __dirname;
const repo = path.resolve(root, '../../../../');
const server = path.join(repo, 'server');
const data = require(path.join(server, 'seeds/data/concepts-data.js'));
const Model = require(path.join(server, 'models/conceptV2Model.js'));
const { MODULES } = require(path.join(server, 'constants/modules.js'));
const save = (name, value) => fs.writeFileSync(path.join(root, name), JSON.stringify(value, null, 2) + '\n');
const hash = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const git = args => cp.execFileSync('git', args, {cwd:repo, encoding:'utf8', windowsHide:true}).trim();
(async () => {
  for (const dir of ['execution', 'screenshots', 'api']) fs.mkdirSync(path.join(root, dir), {recursive:true});
  const files = git(['ls-files', '-z']).split('\0').filter(Boolean);
  for (const dir of ['client', 'server']) {
    for (const name of fs.readdirSync(path.join(repo, dir)).filter(n => n.startsWith('.env'))) files.push(`${dir}/${name}`);
  }
  save('integrity-before.json', {utc:new Date().toISOString(), files:Object.fromEntries([...new Set(files)].filter(f=>fs.statSync(path.join(repo,f)).isFile()).map(f=>[f,hash(path.join(repo,f))]))});
  save('git-before.json', {branch:git(['branch','--show-current']), commit:git(['rev-parse','HEAD']), status:git(['status','--short']), recent:git(['log','-5','--oneline'])});
  save('seed-raw.json', data);
  const normalized=[];
  for (const concept of data) {const doc=new Model(concept); await doc.validate(); const obj=doc.toObject(); delete obj._id; delete obj.__v; normalized.push(obj);}
  save('seed-normalized.json', normalized);
  const {LANG_ENUM, LEVEL_ENUM}=require(path.join(server,'constants/enums.js'));
  const langs=LANG_ENUM.filter(x=>x!=='0');
  const checks={modules_exact:JSON.stringify(MODULES.map(x=>x.slug))===JSON.stringify(['fundamentals','control-flow','data-structures','functions-oop']), concepts_exact:data.length===20, examples_exact:data.reduce((n,c)=>n+c.elements.length,0)===80, unique_slugs:new Set(data.map(c=>c.slug)).size===data.length, language_coverage:data.every(c=>c.elements.length===4&&langs.every(l=>c.elements.filter(e=>e.langSlug===l).length===1)), required_nonblank:data.every(c=>[c.slug,c.moduleSlug,c.title,c.description].every(v=>typeof v==='string'&&v.trim())&&c.elements.every(e=>[e.codeInput,e.codeExplanation,e.codeOutput].every(v=>typeof v==='string'&&v.trim()))), schema_validation:true, module_ordering:MODULES.every(m=>JSON.stringify(data.filter(c=>c.moduleSlug===m.slug).map(c=>c.order))==='[1,2,3,4,5]')};
  save('inventory.json',{utc:new Date().toISOString(), modules:MODULES, LANG_ENUM, LEVEL_ENUM, checks, concepts:data.map(c=>({slug:c.slug,moduleSlug:c.moduleSlug,title:c.title,order:c.order,languages:c.elements.map(e=>e.langSlug),definition_count:c.elements.filter(e=>e.definition).length})), optional_defaults:'level beginner; element slug capstone-final; title/definition empty; element order 0; notes/tags empty arrays; concept tags empty array'});
  const dotenv=require(path.join(server,'node_modules/dotenv'));
  const environment={};
  for (const area of ['client','server']) {
    const f=path.join(repo,area,'.env'); const env=fs.existsSync(f)?dotenv.parse(fs.readFileSync(f)):{};
    environment[area]={};
    for(const key of area==='server'?['MONGO_URI','OPENAI_API_KEY','PORT','CLIENT_URL','NODE_ENV','TRANSLATION_MODE']:['HOST','BROWSER','REACT_APP_API_URL']) environment[area][key]=['MONGO_URI','OPENAI_API_KEY'].includes(key)?Boolean(env[key]):env[key]||null;
  }
  save('environment-config.json',environment);
  console.log(JSON.stringify({checks,environment}));
})().catch(e=>{console.error(e.name);process.exitCode=1});
