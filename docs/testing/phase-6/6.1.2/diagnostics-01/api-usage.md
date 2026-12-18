# Diagnostics 01 — API usage

| Translation | HTTP | Backend ms | Input tokens | Output tokens |
|---|---|---|---|---|
| T15 JavaScript → Python (one submission) | 200 / live | 4548.146 | 785 | 369 |

- **Exactly one live translation request**, no resubmission and zero configured SDK retries. No T18 or other regression translation.
- Before authorization: one unauthenticated GET to OpenAI `/v1/models` failed locally with EACCES; one explicit MongoDB DNS check and one connection invocation failed.
- After explicit network authorization: one unauthenticated OpenAI GET returned 401 (reachable); one MongoDB connection plus read-only ping succeeded, then disconnected. A separate backend startup connection also succeeded.
- No model generation occurred during preflight. API key was not sent on either unauthenticated reachability probe. Existing credentials are used internally only by the normal backend/driver paths.
- One restricted-context loopback health check failed with Windows socket permission error 10013; one network-enabled health check returned 200. Neither was a translation.
- No application-level automatic retry. The MongoDB driver retains its existing internal DNS-timeout retry behavior; no driver settings changed.
- Actual token counts come from the service log, not account billing. Cost, balance, and account usage were not inspected.
- Existing model, low reasoning, 2,000-token output cap, 45-second SDK timeout, zero SDK retries, and 60-second frontend timeout unchanged.
