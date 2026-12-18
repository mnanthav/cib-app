/* Actual HTTP integration against the dedicated mock backend. No upstream calls. */
const fs = require('fs');
const path = require('path');
const assert = require('assert/strict');
const base = {sourceLanguage:'js', targetLanguage:'py', code:'console.log("Hello, World!");'};
const cases = [];
function add(id, changes, expected, message, extra={}) {
    cases.push({id, input:{...base,...changes}, expected, message, ...extra});
}
add('V01',{},200);
add('V02',{targetLanguage:'js'},400,'Select two different programming languages.');
add('V03',{sourceLanguage:'ruby'},400,'Unsupported programming language.');
add('V04',{targetLanguage:'ruby'},400,'Unsupported programming language.');
add('V05',{code:''},400,'Source code cannot be empty.');
add('V06',{code:' \t\r\n  '},400,'Source code cannot be empty.');
for (const key of Object.keys(base)) {
    const input = {...base}; delete input[key];
    add('V07-'+key,{},400,'Source language, target language, and code are required and must be strings.',{input});
}
for (const [key,value] of [['sourceLanguage',12],['targetLanguage',[]],['code',{}]]) {
    add('V08-'+key,{[key]:value},400,'Source language, target language, and code are required and must be strings.');
}
add('V09',{code:base.code.padEnd(4000,' ')},200);
add('V10',{code:base.code.padEnd(4001,' ')},400,'Code cannot exceed 4000 characters.');
add('V11',{},400,'Request body contains invalid JSON.',{raw:'{"sourceLanguage":"js",'});
add('V12',{},415,'Request must contain JSON data.',{contentType:'text/plain'});
add('V13',{code:'console.log(42);'},422,'Mock mode only provides test for (js -> py) hello world output');
const root = __dirname;
async function run() {
    const rows=[];
    for (const c of cases) {
        const response = await fetch('http://127.0.0.1:5516/api/translate', {
            method:'POST',headers:{'Content-Type':c.contentType || 'application/json'},body:c.raw || JSON.stringify(c.input)
        });
        const body=await response.json();
        const health=await fetch('http://127.0.0.1:5516/api/health');
        const healthBody=await health.json();
        const checks={http:response.status===c.expected,
            json:response.headers.get('content-type').includes('application/json'),
            success:body.success===(c.expected===200),health:health.status===200 && healthBody.ok===true,
            noSensitiveDetails:!/(sk-[A-Za-z0-9]|mongodb(?:\+srv)?:\/\/|mongodb\.net|\bat .+:\d+:\d+|api[_-]?key\s*[:=])/i.test(JSON.stringify(body))};
        if(c.expected===200) checks.structure=body.mode==='mock' && body.data?.status==='translated'
            && body.data.sourceLanguage==='js' && body.data.targetLanguage==='py'
            && body.data.translatedCode==='print("Hello, World!")'
            && typeof body.data.explanation==='string' && Array.isArray(body.data.warnings);
        else checks.message=body.message===c.message;
        if(c.expected===422) checks.warnings=body.mode==='mock' && Array.isArray(body.warnings);
        const row={id:c.id,utc:new Date().toISOString(),expectedHTTP:c.expected,actualHTTP:response.status,
            request:{contentType:c.contentType||'application/json',body:c.raw||c.input},
            response:body,checks,status:Object.values(checks).every(Boolean)?'PASS':'FAIL'};
        fs.writeFileSync(path.join(root,'outputs',c.id+'.json'),JSON.stringify(row,null,2));
        rows.push(row); console.log(c.id,row.status,response.status);
    }
    fs.writeFileSync(path.join(root,'outputs/api-results.json'),JSON.stringify(rows,null,2));
    assert(rows.every(r=>r.status==='PASS'));
}
run().catch(()=>{console.error('API QA did not complete successfully; inspect recorded results.');process.exitCode=1;});
