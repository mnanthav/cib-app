/* Offline synthetic checks for the QA sanitizer; these are not service results. */
const fs = require('fs');
const path = require('path');
const assert = require('assert');
const {projectError} = require('./safe-errors.cjs');
const canary = 'DO_NOT_PERSIST_SENSITIVE_TEST_CANARY';
const error = Object.assign(new Error(canary), {name: 'APIConnectionError', status: 503,
    headers: {Authorization: canary}, body: {message: canary},
    cause: Object.assign(new Error(canary), {code: 'EACCES'})});
const result = projectError(error);
const json = JSON.stringify(result);
assert(!json.includes(canary));
assert(result.some(x => x.name === 'APIConnectionError' && x.httpStatus === 503));
assert(result.some(x => x.code === 'EACCES'));
const mongo = Object.assign(new Error(canary), {name: 'MongoServerSelectionError', reason: {
    servers: new Map([[canary, {error: Object.assign(new Error(canary), {code: 'ENOTFOUND'})}]])}});
const nested = JSON.stringify(projectError(mongo));
assert(!nested.includes(canary));
assert(nested.includes('ENOTFOUND'));
const evidence = {utc: new Date().toISOString(), syntheticOfflineOnly: true, status: 'PASS',
    checks: ['Omits messages, headers and bodies', 'Retains safe name/status/connection code',
        'Traverses nested MongoDB error values without retaining host map keys']};
fs.writeFileSync(path.join(__dirname, 'sanitizer-checks.json'), JSON.stringify(evidence, null, 2));
console.log(JSON.stringify(evidence));
