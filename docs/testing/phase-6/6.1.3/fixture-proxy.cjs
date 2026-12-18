/* Explicit QA-only HTTP response fixtures; never forwards requests or connects to DB/OpenAI. */
const http=require('http'); const fs=require('fs'); const path=require('path');
const log=(kind,details={})=>fs.appendFileSync(path.join(__dirname,'outputs/proxy-events.jsonl'),
    JSON.stringify({utc:new Date().toISOString(),kind,...details})+'\n');
http.createServer(async(req,res)=>{
    res.setHeader('Access-Control-Allow-Origin','http://localhost:3001');
    res.setHeader('Access-Control-Allow-Credentials','true');
    res.setHeader('Access-Control-Allow-Headers','Content-Type');
    res.setHeader('Access-Control-Allow-Methods','POST, OPTIONS');
    if(req.method==='OPTIONS'){res.writeHead(204);res.end();return;}
    if(req.method!=='POST'||req.url!=='/api/translate'){res.writeHead(404);res.end();return;}
    for await(const chunk of req) { /* consume controlled QA request; never execute */ }
    const scenario=fs.readFileSync(path.join(__dirname,'fixture-scenario.txt'),'utf8').trim();
    log('fixture-request',{scenario});
    let status=200; let body={success:true,mode:'mock',data:{sourceLanguage:'js',targetLanguage:'py',
        status:'translated',translatedCode:'print("Hello, World!")',
        explanation:'QA fixture: use `print()` for output.\nA second line mentions `console.log()`.\n\nA separate paragraph keeps its spacing.',
        warnings:['QA fixture warning: inspect `value` before using `print()`.']}};
    if(scenario==='X02'){status=422;body={success:false,mode:'mock',message:'QA fixture: unsupported translation.',
        warnings:['QA fixture warning: `libraryCall()` has no supported mapping.']};}
    if(scenario==='X03'){status=502;body={success:false,message:'Translation failed. Please try again.'};}
    if(scenario==='X04'){status=503;body={success:false,message:'AI usage limit reached. Check API usage or billing.'};}
    if(scenario==='X05') await new Promise(resolve=>setTimeout(resolve,65000));
    fs.writeFileSync(path.join(__dirname,'outputs',scenario+'-fixture-response.json'),JSON.stringify({kind:'SIMULATED HTTP fixture',scenario,httpStatus:status,body},null,2));
    res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(body));
    log('fixture-response',{scenario,status});
}).listen(5516,'127.0.0.1',()=>{log('proxy-start',{pid:process.pid});console.log('QA fixture proxy listening on loopback:5516; no upstream forwarding.');});
