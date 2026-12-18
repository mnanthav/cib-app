/* Isolated simulations. Actual controllers/service, injected doubles; no network or DB. */
const fs=require('fs'); const path=require('path'); const assert=require('assert/strict');
const {createRequire}=require('module');
const sr=createRequire(path.resolve(__dirname,'../../../../server/package.json'));
const servicePath=sr.resolve('./services/translationService');
const controllerPath=sr.resolve('./controllers/translationControllers');
const config=sr('./config/openai');
const rows=[]; let serviceCalls=0; let simulatedClientCalls=0;
const base={sourceLanguage:'js',targetLanguage:'py',code:'console.log("Hello, World!");'};
async function controllerCase(id,mode,error,expected,message) {
    process.env.NODE_ENV='development'; delete process.env.VERCEL;
    if(mode===undefined) delete process.env.TRANSLATION_MODE; else process.env.TRANSLATION_MODE=mode;
    delete require.cache[controllerPath];
    require.cache[servicePath]={id:servicePath,filename:servicePath,loaded:true,exports:{translateCode:async()=>{serviceCalls++;throw error;}}};
    const {translate}=sr(controllerPath);
    const req={body:base,is:t=>t==='application/json'};
    const res={statusCode:200,status(n){this.statusCode=n;return this;},json(body){this.body=body;return this;}};
    const before=serviceCalls;
    await translate(req,res);
    const checks={status:res.statusCode===expected,message:res.body.message===message,success:res.body.success===false,
        serviceCalls:serviceCalls-before===(mode==='mock'?1:0),noRawError:!JSON.stringify(res.body).includes('QA_PRIVATE_SENTINEL')};
    rows.push({id,kind:'SIMULATED controller test',input:{mode:mode??'(missing)',errorName:error.name,errorStatus:error.status},
        expected:{http:expected,message},actual:{http:res.statusCode,body:res.body,serviceCalls:serviceCalls-before},checks,
        status:Object.values(checks).every(Boolean)?'PASS':'FAIL'});
}
async function main(){
    await controllerCase('S01','mock',Object.assign(new Error('QA_PRIVATE_SENTINEL'),{status:500}),502,'Translation failed. Please try again.');
    await controllerCase('S02','mock',Object.assign(new Error('QA_PRIVATE_SENTINEL'),{status:429}),503,'AI usage limit reached. Check API usage or billing.');
    await controllerCase('S03','mock',Object.assign(new Error('QA_PRIVATE_SENTINEL'),{name:'APIConnectionTimeoutError'}),502,'Translation failed. Please try again.');
    await controllerCase('S04',undefined,new Error('QA_PRIVATE_SENTINEL'),503,'Translation mode is not configured.');
    await controllerCase('S05','invalid-qa-mode',new Error('QA_PRIVATE_SENTINEL'),503,'Translation mode is not configured.');
    // Exercise the actual service failure propagation using an in-memory client only.
    delete require.cache[servicePath];
    process.env.TRANSLATION_MODE='qa-isolated-client-double'; process.env.OPENAI_MODEL='qa-fictional-model';
    config.getOpenAIClient=()=>({responses:{create:async()=>{simulatedClientCalls++;
        throw Object.assign(new Error('QA timeout fixture'),{name:'APIConnectionTimeoutError'});}}});
    const {translateCode}=sr(servicePath); let caught;
    try{await translateCode('js','py',base.code);}catch(e){caught=e.name;}
    rows.push({id:'S06',kind:'SIMULATED service timeout propagation',input:'Injected in-memory client throws timeout; no SDK instantiation',
        expected:'APIConnectionTimeoutError propagated once',actual:{caught,simulatedClientCalls},
        status:caught==='APIConnectionTimeoutError'&&simulatedClientCalls===1?'PASS':'FAIL'});
    fs.writeFileSync(path.join(__dirname,'outputs/simulated-results.json'),JSON.stringify(rows,null,2));
    console.log(JSON.stringify(rows)); assert(rows.every(r=>r.status==='PASS'));
}
main().catch(()=>{console.error('Simulation failure; inspect evidence.');process.exitCode=1;});
