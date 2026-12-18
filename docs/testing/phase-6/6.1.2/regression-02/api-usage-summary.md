# Regression 02 — API usage

Exactly seven live translation requests, sequential, one per fixture, no retries. No extra requests for personality or formatting. T15 was not repeated.

| Order | Case | HTTP | Backend ms | Input tokens | Output tokens |
|---|---|---|---|---|---|
| 1 | T18 | 200 | 4426.704 | 810 | 362 |
| 2 | T13 | 200 | 2677.047 | 796 | 275 |
| 3 | T14 | 200 | 1730.704 | 753 | 157 |
| 4 | T16 | 200 | 2480.392 | 751 | 189 |
| 5 | T17 | 200 | 2126.876 | 773 | 216 |
| 6 | T07 | 200 | 4067.979 | 817 | 416 |
| 7 | T09 | 200 | 3159.634 | 816 | 256 |

Total: **5516 input / 1871 output tokens** (actual service log counts). Account billing, dollar cost and balance were not inspected.

Existing model, low reasoning, 2,000-token output cap, 45-second SDK timeout, zero SDK retries and 60-second frontend timeout preserved. Backend/health used explicitly authorized network-enabled execution. Health 200 and a real MongoDB-connected event preceded all live requests. No separate paid or authenticated provider probe was made.

T18 passed before any of the six follow-up live submissions. The initial T13 local runner invocation failed before executing any code because the QA helper had saved its file under the wrong name; it was corrected from the actual UI without repeating a live request. This was not an API retry.