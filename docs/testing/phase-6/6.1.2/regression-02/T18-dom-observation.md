# T18 — DOM observation retained from the tool result

Observed at `2026-12-18T10:39:13.192Z` on `http://localhost:3000/translate` before moving to T13.

This excerpt is transcribed from the original browser-tool result. The full JSON artifact was accidentally overwritten by T13 because the first capture helper retained the initial case ID in its closure. It is not a later DOM read or a replayed translation.

- Selected source: `js`; target: `cpp`; mode badge: `Live`.
- Explanation `textContent` equaled `innerText`:

```text
CiB used std::vector<double> because JavaScript numbers can hold fractional values, and std::fmod matches JavaScript’s remainder operation for these values. The strict comparison to zero keeps only numbers with no remainder when divided by 2. This program prints 10, just like the original. (-:
```

- Explanation `innerHTML`:

```html
CiB used <code>std::vector&lt;double&gt;</code> because JavaScript numbers can hold fractional values, and <code>std::fmod</code> matches JavaScript’s remainder operation for these values. The strict comparison to zero keeps only numbers with no remainder when divided by 2. This program prints <code>10</code>, just like the original. (-:
```

- Three `CODE` elements, in order: `std::vector<double>`, `std::fmod`, `10`.
- Computed explanation `white-space`: `pre-wrap`.
- Warnings/alerts: empty.
- Source textarea: height/scrollHeight 300/300, scrollTop 0.
- Translated textarea: height/scrollHeight 300/468, scrollTop 0. After Ctrl+End, recorded scrollTop was 168; see [scroll capture](outputs/T18-scroll.json).
- The complete returned code remains in [service JSON](outputs/T18-service.json), [HTTP response](outputs/T18-http-response.json), and [T18.cpp](outputs/T18.cpp). It matches the SHA-256 of the program that was compiled and executed successfully.
- The genuine [bottom screenshot](screenshots/T18-bottom.jpg) survived. It shows the source, selected languages, remainder check, main function, Live badge and formatted explanation. The upper include/function lines are outside its textarea viewport. The earlier top screenshot was overwritten with T13 and is retained with the explicit name `qa-misnamed-T13.jpg`; it is not T18 evidence.
- No live request was repeated to repair the evidence capture. The corrected helper takes the case ID and extension as explicit parameters.
