/* QA-only pass-through observers. No application source or API options changed. */
const fs = require('fs');
const path = require('path');
const {createRequire} = require('module');
const {projectError} = require('./safe-errors.cjs');
const repo = path.resolve(__dirname, '../../../../..');
const serverRequire = createRequire(path.join(repo, 'server/package.json'));
const event = (kind, details = {}) => console.log('QA_DIAGNOSTIC ' + JSON.stringify({utc: new Date().toISOString(), kind, ...details}));
event('backend-process-start', {node: process.version, pid: process.pid});
process.on('exit', code => event('backend-process-exit', {code}));
const mongoose = serverRequire('mongoose');
const originalConnect = mongoose.connect;
mongoose.connect = async function (...args) {
    event('mongodb-connection-start');
    try {
        const result = await originalConnect.apply(this, args);
        event('mongodb-connected', {readyState: mongoose.connection.readyState});
        return result;
    } catch (error) {
        event('mongodb-connection-failed', {errors: projectError(error)});
        throw error;
    }
};
const cases = JSON.parse(fs.readFileSync(path.join(__dirname, 'cases.json')));
let count = 0;
let current;
const service = serverRequire('./services/translationService.js');
const original = service.translateCode;
service.translateCode = async function (...args) {
    current = cases[count++];
    // Fixture guard prevents unintended/duplicate paid calls in this dedicated test server.
    if (!current || args[0] !== current.source || args[1] !== current.target || args[2] !== current.code) {
        throw new Error('QA fixture or sequence mismatch');
    }
    event('translation-start', {testId: current.id, attempt: count});
    try {
        const result = await original.apply(this, args);
        fs.writeFileSync(path.join(__dirname, 'outputs', current.id + '-service.json'), JSON.stringify({utc: new Date().toISOString(),
            testId: current.id, attempt: count, mode: process.env.TRANSLATION_MODE,
            sourceLanguage: args[0], targetLanguage: args[1], sourceCode: args[2], result}, null, 2));
        event('translation-returned', {testId: current.id, status: result.status});
        return result;
    } catch (error) {
        event('translation-failed', {testId: current.id, errors: projectError(error)});
        throw error;
    }
};
const express = serverRequire('express');
const originalJson = express.response.json;
express.response.json = function (body) {
    if (this.req?.originalUrl === '/api/translate') {
        const response = {utc: new Date().toISOString(), testId: current?.id, httpStatus: this.statusCode,
            body: {success: body?.success, mode: body?.mode}};
        if (body?.data) response.body.data = Object.fromEntries(['sourceLanguage', 'targetLanguage', 'status', 'translatedCode', 'explanation', 'warnings'].map(k => [k, body.data[k]]));
        else Object.assign(response.body, {message: body?.message, warnings: body?.warnings});
        fs.writeFileSync(path.join(__dirname, 'outputs', (current?.id || 'unmatched') + '-http-response.json'), JSON.stringify(response, null, 2));
    }
    return originalJson.call(this, body);
};
