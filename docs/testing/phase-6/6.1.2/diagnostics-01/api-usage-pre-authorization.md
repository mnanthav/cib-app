# Diagnostics 01 — API usage

- Live translation submissions: **0 of 1 authorized**. No Responses API call, translation retry, or other regression test.
- OpenAI probe: one unauthenticated HTTPS GET to `/v1/models`; failed locally with `EACCES`, before an HTTP response. No API key was sent by this probe.
- No token usage was returned or logged; no model generation was requested. Account billing/balance was not inspected.
- MongoDB: one explicit DNS check and one `mongoose.connect` invocation, then disconnect; neither succeeded. No data write/read endpoint or record modification. Connection probe included a read-only ping only if connected; that branch was not reached. Existing driver DNS/connection behavior was retained; the driver contains its own DNS-timeout retry logic.
- Application model, low reasoning, 2,000 output-token cap, 45-second SDK timeout, zero SDK retries, and 60-second frontend timeout remain unchanged.
