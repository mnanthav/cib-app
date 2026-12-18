# Phase 6.2.1 — Proposed corrections for review

No mandatory code, output or technical-explanation correction was identified. These are optional educational refinements; no proposal has been applied. Preserve the current examples and output values.

| Classification | Finding count |
|---|---:|
| Critical | 0 |
| Major technical/content error | 0 |
| Minor wording issue requiring correction | 0 |
| Optional improvement | 2 topics / 5 exact field proposals |
| Test or environment limitation | 4, detailed in test-results.md |

All proposed fields belong to `server/seeds/data/concepts-data.js`.

## OPT-01-cpp — strings / C++

- Classification: **Optional improvement**.
- Exact field: `notes`.
- Reason: Existing ASCII example/output/explanation is accurate; optional limitation helps learners generalize beyond ASCII.
- [Authoritative reference](https://eel.is/c++draft/string.capacity).

Original (field absent in raw seed; normalized value shown):

```json
[]
```

Proposed value:

```json
[
  "For this ASCII name, length() is 4. With multibyte text such as UTF-8, std::string counts char units (bytes), which may differ from the number of visible characters."
]
```

## OPT-01-js — strings / JavaScript

- Classification: **Optional improvement**.
- Exact field: `notes`.
- Reason: Existing ASCII example/output/explanation is accurate; optional limitation helps learners generalize beyond ASCII.
- [Authoritative reference](https://tc39.es/ecma262/multipage/text-processing.html#sec-properties-of-string-instances-length).

Original:

```json
[
  "length is a property in JavaScript, not a method."
]
```

Proposed value:

```json
[
  "length is a property in JavaScript, not a method.",
  "String length counts UTF-16 code units. Some emojis use two code units, so length isn't always the number of visible characters!"
]
```

## OPT-01-py — strings / Python

- Classification: **Optional improvement**.
- Exact field: `notes`.
- Reason: Existing ASCII example/output/explanation is accurate; optional limitation helps learners generalize beyond ASCII.
- [Authoritative reference](https://docs.python.org/3.14/library/stdtypes.html#text-sequence-type-str).

Original (field absent in raw seed; normalized value shown):

```json
[]
```

Proposed value:

```json
[
  "len() counts Unicode code points in a string. A visible character can use more than one code point, so text length can get a little more interesting!"
]
```

## OPT-01-java — strings / Java

- Classification: **Optional improvement**.
- Exact field: `notes`.
- Reason: Existing ASCII example/output/explanation is accurate; optional limitation helps learners generalize beyond ASCII.
- [Authoritative reference](https://docs.oracle.com/en/java/javase/15/docs/api/java.base/java/lang/String.html#length()).

Original (field absent in raw seed; normalized value shown):

```json
[]
```

Proposed value:

```json
[
  "String.length() counts UTF-16 code units. Some emojis use two code units, so the result isn't always the number of visible characters!"
]
```

## OPT-02 — constructors / Java

- Classification: **Optional improvement**.
- Exact field: `codeExplanation`.
- Reason: Java specification calls declared member variables fields. The existing informal property wording still identifies the right value and does not change the correct behavior.
- [Authoritative reference](https://docs.oracle.com/javase/specs/jls/se15/html/jls-8.html#jls-8.3).

Original:

```json
"Java's constructor shares the class name, just like C++. this.name refers to the object's property, while name refers to the parameter we received."
```

Proposed value:

```json
"Java's constructor shares the class name, just like C++. this.name refers to the object's field, while name refers to the parameter we received."
```

## Integration and retest

Review and Mya-fy any optional wording before manual integration. The seeder uses `$setOnInsert`, so rerunning it would skip existing records rather than update wording; no seeding or database update is authorized by this audit. Any future content synchronization needs its own reviewed change plan. For text-only changes, rerun the dry-run and compare the affected seed/database/API/UI fields. Unchanged code does not need another execution batch.
