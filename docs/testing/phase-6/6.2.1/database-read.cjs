// Read-only MongoDB connectivity and educational-content snapshot. No model/index initialization.
const fs=require('fs'); const path=require('path');
const repo=path.resolve(__dirname,'../../../..'); const server=path.join(repo,'server');
const dotenv=require(path.join(server,'node_modules/dotenv'));
const {MongoClient}=require(path.join(server,'node_modules/mongoose')).mongo;
const env=dotenv.parse(fs.readFileSync(path.join(server,'.env')));
const context=process.argv[2]||'restricted';
const deadline=setTimeout(()=>{
 const result={utc:new Date().toISOString(),context,status:'BLOCKED',error:{name:'AuditConnectivityDeadline',timeout_seconds:25},writes:false};
 fs.writeFileSync(path.join(__dirname,`database-connectivity-${context}.json`),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));process.exit(2);
},25000);
(async()=>{
 let client; const result={utc:new Date().toISOString(),context,operations:['connect','ping','concepts_v2.find with educational projection','close'],writes:false};
 try {
  client=new MongoClient(env.MONGO_URI,{serverSelectionTimeoutMS:10000,connectTimeoutMS:10000}); await client.connect();
  const db=client.db('codeingbuddy'); result.ping=await db.command({ping:1});
  const docs=await db.collection('concepts_v2').find({},{projection:{_id:0,__v:0,createdAt:0,updatedAt:0}}).toArray();
  fs.writeFileSync(path.join(__dirname,'database-snapshot.json'),JSON.stringify(docs,null,2)+'\n');
  Object.assign(result,{status:'PASS',concepts:docs.length,elements:docs.reduce((n,c)=>n+(c.elements?.length||0),0)});
 } catch(e) {Object.assign(result,{status:'BLOCKED',error:{name:e.name,code:typeof e.code==='string'?e.code:null}});}
 finally {if(client)await client.close();clearTimeout(deadline);}
 fs.writeFileSync(path.join(__dirname,`database-connectivity-${context}.json`),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
})().catch(e=>{console.error(e.name);process.exitCode=1});
