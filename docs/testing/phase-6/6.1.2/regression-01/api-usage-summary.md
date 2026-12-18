# Regression 01 — API usage summary

| Local submission | Case | HTTP | Backend ms | Input tokens | Output tokens |
|---|---|---|---|---|---|
| 1 | T15 JavaScript → Python | 502 | 50.764 | Unknown / not logged | Unknown / not logged |

- Planned maximum: eight live requests. Actual local translation submissions: **one**, sequential; no retry.
- T18, T13, T14, T16, T17, T07, T09 skipped after Stage 1 error.
- Backend was configured development/live; existing model and low reasoning, 2,000 output-token cap, 45-second SDK timeout, zero SDK retries and 60-second frontend timeout preserved.
- Zero successful service returns; no token-usage line. Do not interpret missing usage as zero tokens or zero cost. Provider receipt/billing/account balance were not inspected and remain unknown.
- Evidence: [backend-sanitized.log](backend-sanitized.log), [environment.json](environment.json).
