// Audit-only process controls; application files remain unchanged.
const path=require('path');const fs=require('fs');
const repo=path.resolve(__dirname,'../../../..');
const mongoose=require(path.join(repo,'server/node_modules/mongoose'));
mongoose.set('autoIndex',false); mongoose.set('autoCreate',false);
mongoose.connection.on('connected',()=>fs.writeFileSync(path.join(__dirname,'backend-db-connected.json'),JSON.stringify({utc:new Date().toISOString(),readyState:mongoose.connection.readyState,autoIndex:false,autoCreate:false})+'\n'));
const originalFetch=global.fetch;
global.fetch=(input,options)=>{
 const url=new URL(typeof input==='string'?input:input.url);
 if(!['127.0.0.1','localhost'].includes(url.hostname))throw new Error('Audit blocks outbound HTTP requests');
 return originalFetch(input,options);
};
