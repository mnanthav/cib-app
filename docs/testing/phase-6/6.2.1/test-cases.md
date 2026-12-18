# Phase 6.2.1 — Test cases

## Objective and scope

Audit all existing concept education content; write only this new evidence directory. No source/content/database changes, seeding, dependency installation, Git mutation, deployment or OpenAI requests. Stop after this phase.

## Preparation

Current AGENTS.md, requested seed/model/constants/controllers/routes/components/pages, API helper and route configuration inspected. Existing Phase 6.1.1 results, Phase 6.1.2 results, diagnostics-01, regression-02 and the reviewed execution utilities were read without modification. Branch `capstone-final`, commit `ff8458c3374150a1362eed58e4f8b7aa4b559fe9`. Initial repository status command was clean; git-before.json was saved after this evidence directory was created and therefore shows it as untracked. No Project Timeline.md was found in repository inventory; a focused external-vault lookup was denied, so the supplied Phase 6.2.1 request defines this audit scope.

## Shared procedures

| Test ID | Description / input | Expected result |
|---|---|---|
| INV-01 | Existing server `npm run seed:concepts:v2 -- --dry-run` under Node 22.24.0/npm 10.9.9 | Schema validation succeeds; no DB connection/write path |
| INV-02 | Inspect seed, modules and enums | Exactly 4 modules, 20 unique slugs, 80 examples, one cpp/java/js/py per concept; nonblank required fields; sensible assignments/order |
| DB-01 | Direct MongoDB connect/ping/find | Connection succeeds; stored educational snapshot captured without records/index writes |
| API-01 | GET /api/concepts/modules | HTTP 200; 4 configured modules in expected order |
| API-02 | GET /api/concepts/list | HTTP 200; 20 concepts and 80 elements match normalized seed and direct snapshot |
| API-03 | GET /api/concepts/slug/:slug for all 20 slugs | HTTP 200; same exact educational fields as stored snapshot and seed |
| UI-ALL | Compare cpp/py and java/js; Quick Reference each language with all modules/concepts | Each example rendered with exact code/output/explanation/notes; correct labels/order; no mismatch/alert |
| UI-C01–04 | Select one concept from each module in Comparisons | Correct module/concept/language selections; preserved whitespace, notes and outputs; screenshot |
| UI-Q01–04 | C++ fundamentals, Java control flow, JS data structures, Python functions/OOP | Language route/header and filtered concept correct; screenshot |
| SAFE-01 | Compare final source/config/prior-evidence hashes and Git status | No baseline file changed; only this new directory added |
| CLEAN-01 | Stop verified test-started server/client process trees | Both PIDs gone; no previously running server stopped |

## Execution and technical-review cases

Each E case uses original codeInput from the linked record, no stdin, no arguments, no wrappers or repairs. Review covers description/explanation/notes/definition/code/output and style. C++ uses C++17, Java javac/java, JS existing Node 22.24.0, Python existing interpreter with `-I`. Only reviewed deterministic fixtures run in temporary directories with environment allowlist; no application credentials. Compile timeout 20 seconds, execution timeout 5 seconds. This is process/directory isolation, not a hardened OS sandbox.

Output comparison normalizes CRLF/CR to LF and ignores terminal newlines only. Spaces and internal blank lines remain significant. No unordered-output exception is needed.

| Test ID | Module | Concept / language | Input | Expected stdout (line separators shown as /) |
|---|---|---|---|---|
| E01-cpp | fundamentals | hello-world / C++ | [Exact program](execution/E01-cpp.json) | `Hello World` |
| E01-js | fundamentals | hello-world / JavaScript | [Exact program](execution/E01-js.json) | `Hello World` |
| E01-py | fundamentals | hello-world / Python | [Exact program](execution/E01-py.json) | `Hello World` |
| E01-java | fundamentals | hello-world / Java | [Exact program](execution/E01-java.json) | `Hello World` |
| E02-cpp | fundamentals | variables / C++ | [Exact program](execution/E02-cpp.json) | `25` |
| E02-js | fundamentals | variables / JavaScript | [Exact program](execution/E02-js.json) | `25` |
| E02-py | fundamentals | variables / Python | [Exact program](execution/E02-py.json) | `25` |
| E02-java | fundamentals | variables / Java | [Exact program](execution/E02-java.json) | `25` |
| E03-cpp | fundamentals | data-types / C++ | [Exact program](execution/E03-cpp.json) | `Alex 25` |
| E03-js | fundamentals | data-types / JavaScript | [Exact program](execution/E03-js.json) | `Alex 25` |
| E03-py | fundamentals | data-types / Python | [Exact program](execution/E03-py.json) | `Alex 25` |
| E03-java | fundamentals | data-types / Java | [Exact program](execution/E03-java.json) | `Alex 25` |
| E04-cpp | fundamentals | constants / C++ | [Exact program](execution/E04-cpp.json) | `100` |
| E04-js | fundamentals | constants / JavaScript | [Exact program](execution/E04-js.json) | `100` |
| E04-py | fundamentals | constants / Python | [Exact program](execution/E04-py.json) | `100` |
| E04-java | fundamentals | constants / Java | [Exact program](execution/E04-java.json) | `100` |
| E05-cpp | fundamentals | operators / C++ | [Exact program](execution/E05-cpp.json) | `15` |
| E05-js | fundamentals | operators / JavaScript | [Exact program](execution/E05-js.json) | `15` |
| E05-py | fundamentals | operators / Python | [Exact program](execution/E05-py.json) | `15` |
| E05-java | fundamentals | operators / Java | [Exact program](execution/E05-java.json) | `15` |
| E06-cpp | control-flow | if-else / C++ | [Exact program](execution/E06-cpp.json) | `Adult` |
| E06-js | control-flow | if-else / JavaScript | [Exact program](execution/E06-js.json) | `Adult` |
| E06-py | control-flow | if-else / Python | [Exact program](execution/E06-py.json) | `Adult` |
| E06-java | control-flow | if-else / Java | [Exact program](execution/E06-java.json) | `Adult` |
| E07-cpp | control-flow | switch-match / C++ | [Exact program](execution/E07-cpp.json) | `Monday` |
| E07-js | control-flow | switch-match / JavaScript | [Exact program](execution/E07-js.json) | `Monday` |
| E07-py | control-flow | switch-match / Python | [Exact program](execution/E07-py.json) | `Monday` |
| E07-java | control-flow | switch-match / Java | [Exact program](execution/E07-java.json) | `Monday` |
| E08-cpp | control-flow | for-loops / C++ | [Exact program](execution/E08-cpp.json) | `1 / 2 / 3` |
| E08-js | control-flow | for-loops / JavaScript | [Exact program](execution/E08-js.json) | `1 / 2 / 3` |
| E08-py | control-flow | for-loops / Python | [Exact program](execution/E08-py.json) | `1 / 2 / 3` |
| E08-java | control-flow | for-loops / Java | [Exact program](execution/E08-java.json) | `1 / 2 / 3` |
| E09-cpp | control-flow | while-loops / C++ | [Exact program](execution/E09-cpp.json) | `1 / 2 / 3` |
| E09-js | control-flow | while-loops / JavaScript | [Exact program](execution/E09-js.json) | `1 / 2 / 3` |
| E09-py | control-flow | while-loops / Python | [Exact program](execution/E09-py.json) | `1 / 2 / 3` |
| E09-java | control-flow | while-loops / Java | [Exact program](execution/E09-java.json) | `1 / 2 / 3` |
| E10-cpp | control-flow | break-continue / C++ | [Exact program](execution/E10-cpp.json) | `1 / 3` |
| E10-js | control-flow | break-continue / JavaScript | [Exact program](execution/E10-js.json) | `1 / 3` |
| E10-py | control-flow | break-continue / Python | [Exact program](execution/E10-py.json) | `1 / 3` |
| E10-java | control-flow | break-continue / Java | [Exact program](execution/E10-java.json) | `1 / 3` |
| E11-cpp | data-structures | arrays-lists / C++ | [Exact program](execution/E11-cpp.json) | `10 / 20 / 30` |
| E11-js | data-structures | arrays-lists / JavaScript | [Exact program](execution/E11-js.json) | `10 / 20 / 30` |
| E11-py | data-structures | arrays-lists / Python | [Exact program](execution/E11-py.json) | `10 / 20 / 30` |
| E11-java | data-structures | arrays-lists / Java | [Exact program](execution/E11-java.json) | `10 / 20 / 30` |
| E12-cpp | data-structures | strings / C++ | [Exact program](execution/E12-cpp.json) | `4` |
| E12-js | data-structures | strings / JavaScript | [Exact program](execution/E12-js.json) | `4` |
| E12-py | data-structures | strings / Python | [Exact program](execution/E12-py.json) | `4` |
| E12-java | data-structures | strings / Java | [Exact program](execution/E12-java.json) | `4` |
| E13-cpp | data-structures | maps-dictionaries / C++ | [Exact program](execution/E13-cpp.json) | `100` |
| E13-js | data-structures | maps-dictionaries / JavaScript | [Exact program](execution/E13-js.json) | `100` |
| E13-py | data-structures | maps-dictionaries / Python | [Exact program](execution/E13-py.json) | `100` |
| E13-java | data-structures | maps-dictionaries / Java | [Exact program](execution/E13-java.json) | `100` |
| E14-cpp | data-structures | sets / C++ | [Exact program](execution/E14-cpp.json) | `3` |
| E14-js | data-structures | sets / JavaScript | [Exact program](execution/E14-js.json) | `3` |
| E14-py | data-structures | sets / Python | [Exact program](execution/E14-py.json) | `3` |
| E14-java | data-structures | sets / Java | [Exact program](execution/E14-java.json) | `3` |
| E15-cpp | data-structures | accessing-elements / C++ | [Exact program](execution/E15-cpp.json) | `20` |
| E15-js | data-structures | accessing-elements / JavaScript | [Exact program](execution/E15-js.json) | `20` |
| E15-py | data-structures | accessing-elements / Python | [Exact program](execution/E15-py.json) | `20` |
| E15-java | data-structures | accessing-elements / Java | [Exact program](execution/E15-java.json) | `20` |
| E16-cpp | functions-oop | functions / C++ | [Exact program](execution/E16-cpp.json) | `Hello` |
| E16-js | functions-oop | functions / JavaScript | [Exact program](execution/E16-js.json) | `Hello` |
| E16-py | functions-oop | functions / Python | [Exact program](execution/E16-py.json) | `Hello` |
| E16-java | functions-oop | functions / Java | [Exact program](execution/E16-java.json) | `Hello` |
| E17-cpp | functions-oop | parameters / C++ | [Exact program](execution/E17-cpp.json) | `Hello Alex` |
| E17-js | functions-oop | parameters / JavaScript | [Exact program](execution/E17-js.json) | `Hello Alex` |
| E17-py | functions-oop | parameters / Python | [Exact program](execution/E17-py.json) | `Hello Alex` |
| E17-java | functions-oop | parameters / Java | [Exact program](execution/E17-java.json) | `Hello Alex` |
| E18-cpp | functions-oop | return-values / C++ | [Exact program](execution/E18-cpp.json) | `8` |
| E18-js | functions-oop | return-values / JavaScript | [Exact program](execution/E18-js.json) | `8` |
| E18-py | functions-oop | return-values / Python | [Exact program](execution/E18-py.json) | `8` |
| E18-java | functions-oop | return-values / Java | [Exact program](execution/E18-java.json) | `8` |
| E19-cpp | functions-oop | classes / C++ | [Exact program](execution/E19-cpp.json) | `Woof` |
| E19-js | functions-oop | classes / JavaScript | [Exact program](execution/E19-js.json) | `Woof` |
| E19-py | functions-oop | classes / Python | [Exact program](execution/E19-py.json) | `Woof` |
| E19-java | functions-oop | classes / Java | [Exact program](execution/E19-java.json) | `Woof` |
| E20-cpp | functions-oop | constructors / C++ | [Exact program](execution/E20-cpp.json) | `Max` |
| E20-js | functions-oop | constructors / JavaScript | [Exact program](execution/E20-js.json) | `Max` |
| E20-py | functions-oop | constructors / Python | [Exact program](execution/E20-py.json) | `Max` |
| E20-java | functions-oop | constructors / Java | [Exact program](execution/E20-java.json) | `Max` |
