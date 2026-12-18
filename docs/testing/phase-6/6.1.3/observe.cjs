/* QA-only observer: pass through MongoDB connection, forbid OpenAI client use. */
const fs = require('fs');
const path = require('path');
const {createRequire} = require('module');
const repo = path.resolve(__dirname, '../../../..');
const serverRequire = createRequire(path.join(repo, 'server/package.json'));
const event = (kind, detail = {}) => {
    const row = {utc: new Date().toISOString(), kind, ...detail};
    fs.appendFileSync(path.join(__dirname, 'outputs/backend-events.jsonl'), JSON.stringify(row) + '\n');
    console.log('QA_EVENT ' + JSON.stringify(row));
};
if (process.env.TRANSLATION_MODE !== 'mock') throw new Error('QA requires mock mode');
serverRequire('./config/openai').getOpenAIClient = () => {
    event('blocked-openai-client');
    throw new Error('OpenAI client disabled by mock-only QA guard');
};
const mongoose = serverRequire('mongoose');
const connect = mongoose.connect;
mongoose.connect = async function (...args) {
    event('mongodb-connection-start');
    try {
        const result = await connect.apply(this, args);
        event('mongodb-connected', {readyState: mongoose.connection.readyState});
        return result;
    } catch (error) {
        event('mongodb-connection-failed', {name: /^[A-Za-z0-9_]+$/.test(error.name) ? error.name : 'Error'});
        throw error;
    }
};
const express = serverRequire('express');
const json = express.response.json;
express.response.json = function (body) {
    if (this.req?.originalUrl === '/api/translate') {
        event('translation-response', {httpStatus: this.statusCode, success: body?.success, mode: body?.mode});
    }
    return json.call(this, body);
};
event('backend-process-start', {pid: process.pid, node: process.version, mode: process.env.TRANSLATION_MODE});
