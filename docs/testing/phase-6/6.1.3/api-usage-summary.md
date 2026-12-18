# Phase 6.1.3 — API usage

- Live OpenAI requests: **0**. Paid retries: **0**. Generated-token use for this phase: **0**; no OpenAI request was sent. Account usage dashboard was not accessed.
- Real local mock-backend translation requests: **22** — 17 API subcases plus five browser success/unsupported/recovery submissions. [Observer events](outputs/backend-events.jsonl).
- Real backend HTTP status distribution: {"200": 6, "400": 13, "415": 1, "422": 2}.
- Local health checks: 17 successful GETs, one after every API subcase.
- F01–F04 invalid frontend submissions: **0** backend translation requests.
- F05/F06 input/language edits: **0** extra backend requests. Fresh successes used for setup are included above.
- F08: one browser connection attempt while backend was stopped; no backend response.
- Synthetic fixture requests: **6**; no forwarding, DB or provider access. One intentionally delayed response triggered the existing 60-second client timeout; next request recovered.
- Isolated module simulations: **6**; injected service/client doubles, no network. Controller's mock mode remained a local simulation setting; missing/invalid-mode cases used isolated process memory. S06's fictional model was never sent externally.
- The sandbox-context API runner initially could not fetch the network-enabled backend. It produced no response; the network-enabled runner then completed. No duplicate paid request or retry occurred.
- Existing regression-01 genuine 502 evidence was reviewed only. Its historical account/billing uncertainty remains unchanged.
