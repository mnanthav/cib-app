/* Stage 1: no translations, no API key transmitted, no database record changes. */
const fs = require('fs');
const path = require('path');
const https = require('https');
const dns = require('dns').promises;
const {createRequire} = require('module');
const {projectError} = require('./safe-errors.cjs');
const repo = path.resolve(__dirname, '../../../../..');
const serverRequire = createRequire(path.join(repo, 'server/package.json'));
const dotenv = serverRequire('dotenv');
dotenv.config({path: path.join(repo, 'server/.env'), quiet: true});
const clientEnv = dotenv.parse(fs.readFileSync(path.join(repo, 'client/.env')));
const authorized = process.argv.includes('--network-authorized');
const outputFile = path.join(__dirname, authorized ? 'environment-network-authorized.json' : 'environment-verification.json');
const checks = {utc: new Date().toISOString(), node: process.version,
    nodeExpected: process.version === 'v22.24.0',
    serverEnvironmentPresent: Object.fromEntries(['PORT', 'CLIENT_URL', 'NODE_ENV', 'MONGO_URI',
        'OPENAI_API_KEY', 'OPENAI_MODEL', 'TRANSLATION_MODE'].map(k => [k, Boolean(process.env[k])])),
    clientEnvironmentPresent: Object.fromEntries(['HOST', 'BROWSER', 'REACT_APP_API_URL'].map(k => [k, Boolean(clientEnv[k])])),
    liveMode: process.env.TRANSLATION_MODE === 'live', development: process.env.NODE_ENV === 'development',
    vercelFlagPresent: Boolean(process.env.VERCEL), packages: {}, translationRequests: 0, networkExecutionAuthorized: authorized};
function save() { fs.writeFileSync(outputFile, JSON.stringify(checks, null, 2)); }
for (const area of ['client', 'server']) {
    const manifest = JSON.parse(fs.readFileSync(path.join(repo, area, 'package.json')));
    const lock = JSON.parse(fs.readFileSync(path.join(repo, area, 'package-lock.json')));
    for (const name of Object.keys({...manifest.dependencies, ...manifest.devDependencies})) {
        try {
            const installed = JSON.parse(fs.readFileSync(path.join(repo, area, 'node_modules', name, 'package.json'))).version;
            const locked = lock.packages['node_modules/' + name]?.version;
            checks.packages[area + '/' + name] = {available: true, installed, locked, matchesLock: installed === locked};
        } catch { checks.packages[area + '/' + name] = {available: false}; }
    }
}
async function openaiReachability() {
    // A single unauthenticated GET, no redirects and no retries; ignore body/headers.
    return new Promise(resolve => {
        const request = https.get('https://api.openai.com/v1/models', {timeout: 10000}, response => {
            response.resume();
            resolve({reachable: true, httpStatus: response.statusCode, authenticated: false, translations: 0});
        });
        request.on('timeout', () => request.destroy(Object.assign(new Error(), {code: 'ETIMEDOUT'})));
        request.on('error', err => resolve({reachable: false, diagnostics: projectError(err)}));
    });
}
async function mongoConnectivity() {
    const mongoose = serverRequire('mongoose');
    const result = {};
    try {
        // Host extraction and credential use stay inside the driver/probe, never in output.
        const hostname = new URL(process.env.MONGO_URI).hostname;
        try {
            if (process.env.MONGO_URI.startsWith('mongodb+srv:')) await dns.resolveSrv('_mongodb._tcp.' + hostname);
            else await dns.lookup(hostname);
            result.dns = {success: true};
        } catch (err) { result.dns = {success: false, diagnostics: projectError(err)}; }
        await mongoose.connect(process.env.MONGO_URI, {dbName: 'codeingbuddy'});
        result.connected = true;
        const ping = await mongoose.connection.db.admin().ping();
        result.pingOk = ping.ok === 1;
    } catch (err) {
        result.connected = false;
        result.diagnostics = projectError(err);
    } finally {
        await mongoose.disconnect();
        result.disconnected = true;
    }
    return result;
}
(async () => {
    save();
    const [openai, mongodb] = await Promise.all([
        openaiReachability().then(result => { checks.openai = result; save(); console.log(JSON.stringify({probe: 'openai', ...result})); return result; }),
        mongoConnectivity().then(result => { checks.mongodb = result; save(); console.log(JSON.stringify({probe: 'mongodb', ...result})); return result; })
    ]);
    Object.assign(checks, {openai, mongodb, finishedUtc: new Date().toISOString()});
    save();
    console.log(JSON.stringify({finishedUtc: checks.finishedUtc, node: checks.node, liveMode: checks.liveMode,
        development: checks.development, allPackagesMatch: Object.values(checks.packages).every(p => p.available && p.matchesLock), translationRequests: 0}));
})().catch(error => {
    const safe = {utc: new Date().toISOString(), fatal: projectError(error), translationRequests: 0};
    fs.writeFileSync(path.join(__dirname, authorized ? 'preflight-network-fatal.json' : 'preflight-fatal.json'), JSON.stringify(safe, null, 2));
    console.log(JSON.stringify(safe));
    process.exitCode = 1;
});
