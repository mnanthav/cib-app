# Phase 6.1.2 — Diagnostics 01

## Finding and status

**Stage 1 BLOCKED by external network access.** The unauthenticated OpenAI endpoint probe failed with `AggregateError` and nested **`EACCES`** connection errors; no HTTP response was received. MongoDB SRV DNS lookup and the subsequent connection attempt also failed. All required environment-presence checks passed, Node is v22.24.0, and all direct frontend/backend dependencies are present and match their lockfiles.

`EACCES` establishes a local connection-permission failure for this probe. The shell is configured with restricted network access, which is consistent with this result. It does not identify whether the sandbox or another local control produced the denial, and it does not prove the exact exception from regression-01, whose log omitted it. The earlier fast 502 and later MongoDB failure are consistent with the same environmental blocker. No application source correction is supported yet.

Per the user's explicit instruction to stop and request authorization if network access needs it, **no application server or frontend was started and no live translation was submitted**. Network-enabled execution approval was requested. The single authorized T15 request remains unused. Stage 3 is pending authorization and successful connectivity checks.

## Preparation

- Reviewed current AGENTS.md, `capstone-final` Git status/diff, regression-01 results/log/launcher/observer, current `server/config/db.js`, OpenAI configuration, translation controller/service, server entrypoint/health route, package manifests and lockfiles.
- The user's two source modifications remain the baseline: `client/src/pages/Translations/index.jsx` and `server/services/translationService.js`.
- Earlier testing evidence was not changed. Exact original T15 fixture and the earlier reviewed execution runner are copied only into this diagnostic folder. No Project Timeline.md was found in the file inventory.

## Stage 1 — Actual results

| ID | Check / input | Expected | Actual | Status |
|---|---|---|---|---|
| D01 | Exact Node executable | v22.24.0 | v22.24.0 | PASS |
| D02 | Direct client/server dependency manifests versus installed files and lockfiles | All present/matching | All present/matching | PASS |
| D03 | Required server and client environment entries | Present without disclosure | All checked entries nonempty; values omitted | PASS |
| D04 | Mode/environment/VERCEL flags | live/development; VERCEL absent | Confirmed using booleans; no values dumped | PASS |
| D05 | One unauthenticated GET https://api.openai.com/v1/models | Any HTTP response establishes transport reachability; commonly 401 without authentication | No HTTP response; EACCES | BLOCKED |
| D06 | MongoDB SRV DNS and one connect using existing configuration | Successful connection and read-only ping, then disconnect | DNS failed, connection failed, disconnected | BLOCKED |
| D07 | Backend health after DB success | HTTP 200 with ok:true | Not requested; prerequisite failed | NOT TESTED |
| D08 | Frontend compile/browser T15 | Successful compile and one live result | Not started/submitted | NOT TESTED |

Full safe projections and versions: [environment-verification.json](environment-verification.json). The initial error allowlist retained no MongoDB-specific error code; it recorded only the class/name. The allowlist has since been expanded with standard DNS codes for future authorized checks; no DNS request was repeated to fill this gap. No MongoDB host, URI, raw message, stack, header, or upstream body was recorded.

## Stage 2 — QA-only changes

- [launch-server.py](launch-server.py) adapts the earlier launcher in this new folder. It preserves the controller's `Translation error: { name, status }` line, safe diagnostic JSON events, token usage, translation/health statuses, compilation status, DB success/failure, and timestamped process startup/shutdown.
- [observe.cjs](observe.cjs) observes MongoDB connect and translation service calls in memory, rethrows the same errors, and returns unchanged successful values. It projects safe error names/classes, numeric HTTP status, known connection/DNS codes, and nested causes without storing messages or host-map keys.
- Successful application translation outputs can be saved separately from diagnostic errors. The observer captures the local HTTP status and allowed application response fields; it does not capture sensitive OpenAI upstream error bodies or headers.
- [safe-errors.cjs](safe-errors.cjs) provides the allowlist. [check-sanitizer.cjs](check-sanitizer.cjs) uses synthetic offline examples to verify messages, authorization fields, bodies, and host keys are omitted while safe names/status/codes survive. [sanitizer-checks.json](sanitizer-checks.json): PASS. These examples are not real API or MongoDB results.
- Node syntax checks for the observer/probe and Python syntax check for the launcher passed. Runtime observation of real controller errors and backend lifecycle is NOT TESTED until a server can be started for the authorized phase.

## Stage 3 — Controlled T15 retest

**NOT TESTED.** No live translation request. Translation accuracy, technical explanation, CiB personality, HTML inline code, warnings, and generated-program execution remain NOT TESTED. No screenshot was captured because this stop occurred in the terminal preflight before browser testing; screenshots/ is intentionally empty.

The original source expects separate lines `different` and `truthy`. Neither previous failed code nor prior screenshots are substituted as current evidence.

## Recommended next steps

1. Authorize network-enabled execution for the existing MongoDB connection and unauthenticated OpenAI reachability probe. This permission is needed because the restricted-shell probe failed with EACCES; no credential, environment, model, database-access-setting or source edit is proposed.
2. After authorization, rerun only the connectivity prerequisites in the permitted execution context, preserving this restricted-context failure. If MongoDB still fails, use the expanded safe DNS/connection codes to distinguish local permissions, DNS, TLS, authentication, or Atlas/network reachability. A separate problem may remain; do not assume credentials are wrong or change Atlas settings automatically.
3. If connectivity passes, start the unchanged backend with the diagnostic QA launcher, wait for a real MongoDB connected event, then verify `/api/health`. The existing health endpoint itself does not check MongoDB state, so a 200 alone is insufficient.
4. Start the frontend and confirm compilation, submit original T15 once through the UI, capture status/logs/screenshot, review and execute returned code unchanged if safe, and evaluate all requested quality/rendering checks. No T18 or other test.
5. Stop both test-started servers and stop for review.

## Evidence, usage, and integrity

- [Safe preflight summary log](backend-sanitized.log) explicitly records that no application backend was started. It contains no fabricated startup event or controller result.
- [API usage](api-usage.md): zero translation calls; one unauthenticated reachability attempt.
- [Integrity comparison](integrity-after.json): source, environment-file hashes, and all earlier evidence preserved.
- [Cleanup](cleanup.json): preflight completed, MongoDB disconnected, no application servers started or left running.
- No dependency installs, application/environment/API/model/reasoning changes, database record operations, Git mutations, commits, pushes or deployments.
