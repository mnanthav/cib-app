# Phase 6.2.1 — Stored database and API comparison

**PASS: 20/20 concepts, all 80 elements.** The direct MongoDB snapshot contains 20 concepts; the API list contains 20, with no missing or extra slugs. Configured modules match the modules endpoint exactly. All 20 detail endpoints returned HTTP 200 and match the direct stored content.

## Method and boundaries

1. Read current connection configuration internally; never print credentials or the URI.
2. Initial restricted probe did not complete and was interrupted; it does not establish connectivity. Network-enabled read-only probe then connected, pinged successfully and read `concepts_v2` directly.
3. Start existing backend with a QA preload that disables Mongoose automatic index/collection creation and blocks outbound HTTP. The actual connected event records readyState 1 before API tests.
4. GET health, modules, list and each of the 20 slugs (23 requests in the explicit API batch). Frontend adds its own GET requests while rendering actual pages. No translation endpoint request.
5. Compare semantic educational fields, matching concepts by slug and elements by langSlug. No trimming/output normalization in these comparisons. Exclude MongoDB `_id`, `__v`, timestamps; do not compare transport success/message fields with content.

The raw seed omits optional schema defaults that stored documents contain: concept level beginner and empty tags; element slug capstone-final, empty title/definition, order 0, empty notes/tags where absent. [seed-normalized.json](seed-normalized.json) materializes exactly these model defaults without connecting to MongoDB. These expected schema additions are distinguished from content drift. The same default element slug is not a duplicate *concept* slug; UI selection uses langSlug. No element-slug uniqueness feature is introduced during freeze.

Module/concept ordering: 4 configured modules in display order, each with 5 concepts ordered 1–5. API list is sorted by moduleSlug then order, while both pages regroup by configured module order; observed UI ordering is correct. Module metadata comes from constants, not a separate MongoDB modules collection.

| Concept | Seed vs MongoDB | MongoDB vs list | MongoDB vs detail |
|---|---|---|---|
| hello-world | PASS | PASS | PASS |
| variables | PASS | PASS | PASS |
| data-types | PASS | PASS | PASS |
| constants | PASS | PASS | PASS |
| operators | PASS | PASS | PASS |
| if-else | PASS | PASS | PASS |
| switch-match | PASS | PASS | PASS |
| for-loops | PASS | PASS | PASS |
| while-loops | PASS | PASS | PASS |
| break-continue | PASS | PASS | PASS |
| arrays-lists | PASS | PASS | PASS |
| strings | PASS | PASS | PASS |
| maps-dictionaries | PASS | PASS | PASS |
| sets | PASS | PASS | PASS |
| accessing-elements | PASS | PASS | PASS |
| functions | PASS | PASS | PASS |
| parameters | PASS | PASS | PASS |
| return-values | PASS | PASS | PASS |
| classes | PASS | PASS | PASS |
| constructors | PASS | PASS | PASS |

## Evidence

- [Direct stored snapshot](database-snapshot.json), [schema-normalized seed](seed-normalized.json), [raw seed](seed-raw.json).
- [Network-enabled connectivity](database-connectivity-network-enabled.json), [restricted limitation](database-connectivity-restricted.json), [backend readiness](backend-db-connected.json).
- [Field differences and HTTP request records](database-comparison.json), [API responses](api/), [backend log](server-sanitized.log).

These are snapshots of the saved database during this run, not an assumption that seeding happened. No insert, update, delete, reseed or index creation was performed. Direct-driver operations were connect, ping and find; backend audit controls disabled automatic index/collection creation.
