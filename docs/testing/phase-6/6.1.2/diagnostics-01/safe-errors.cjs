/* Project-independent QA error projection: never serialize messages or bodies. */
const connectionCodes = new Set(['EACCES', 'EPERM', 'ECONNREFUSED', 'ECONNRESET',
    'ETIMEDOUT', 'ETIMEOUT', 'ENOTFOUND', 'EAI_AGAIN', 'ENETUNREACH', 'EHOSTUNREACH', 'EPIPE',
    'ESERVFAIL', 'EREFUSED', 'ENODATA', 'ENOTIMP', 'EBADQUERY', 'EBADNAME', 'EOF',
    'ENETDOWN', 'ECONNABORTED', 'ERR_SOCKET_CONNECTION_TIMEOUT', 'UND_ERR_CONNECT_TIMEOUT',
    'ERR_TLS_CERT_ALTNAME_INVALID', 'CERT_HAS_EXPIRED', 'UNABLE_TO_VERIFY_LEAF_SIGNATURE',
    'SELF_SIGNED_CERT_IN_CHAIN', 'DEPTH_ZERO_SELF_SIGNED_CERT', 'ABORT_ERR']);
const safeName = value => typeof value === 'string' && /^[A-Za-z][A-Za-z0-9_]{0,69}$/.test(value) ? value : undefined;
function projectError(error) {
    const seen = new WeakSet();
    const records = [];
    function visit(value) {
        if (!value || typeof value !== 'object' || seen.has(value) || records.length >= 16) return;
        seen.add(value);
        const item = {name: safeName(value.name), class: safeName(value.constructor?.name)};
        if (Number.isInteger(value.status) && value.status >= 100 && value.status <= 599) item.httpStatus = value.status;
        if (connectionCodes.has(value.code) || Number.isInteger(value.code)) item.code = value.code;
        if (Object.values(item).some(v => v !== undefined)) records.push(item);
        visit(value.cause); visit(value.reason); visit(value.error);
        if (Array.isArray(value.errors)) value.errors.forEach(visit);
        if (value.servers instanceof Map) value.servers.forEach(visit); // values only; host keys never retained
    }
    visit(error);
    return records;
}
module.exports = {projectError, safeName};
