/* QA-only pass-through observer: preserves the original service return value. */
const fs = require('fs');
const path = require('path');
const repo = path.resolve(__dirname, '../../../../..');
const service = require(path.join(repo, 'server/services/translationService.js'));
const original = service.translateCode;
let count = 0;
service.translateCode = async function (...args) {
    const requestNumber = ++count;
    const result = await original.apply(this, args);
    fs.writeFileSync(path.join(__dirname, 'raw-responses', `${requestNumber}.json`),
        JSON.stringify({ requestNumber, utc: new Date().toISOString(),
            sourceLanguage: args[0], targetLanguage: args[1], sourceCode: args[2],
            mode: process.env.TRANSLATION_MODE, result }, null, 2));
    return result;
};
