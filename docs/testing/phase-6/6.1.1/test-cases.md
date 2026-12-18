# Phase 6.1.1 — Translation test cases

## Objective and scope

Verify every ordered translation between C++, Java, JavaScript, and Python through the actual translator at `http://localhost:3000/translate`, using the equivalent programs below. Each program sums even numbers in `[1, 2, 3, 4, 5, 6]`; expected stdout is exactly `12` followed by one newline. This phase tests this one controlled example, not arbitrary program equivalence.

Each input demonstrates a function, a collection parameter, an array/list (C++ vector), a running-total variable, a loop, a conditional parity test, a return value, and console output. All four inputs were compiled/run before submitting live translations and produced `12`.

## Preconditions and evidence methods

- Repository: `M:/Projects/cib-app`; branch `capstone-final`; starting working tree clean.
- Commit: `1decbc710470c6ebcf4f9a6c88ea0ad66af94e03`.
- Review: repository AGENTS.md; README; client/server overviews; software requirements; current translator component, routes, Axios helper, Express entrypoint, controller, service, constants, OpenAI client, database connection, package manifests, lockfiles, and installed versions.
- `Project Timeline.md` was not present in the repository inventory; the current AGENTS.md Phase 6 roadmap and this task defined scope. Older overview documents omit the current translator and were treated as historical.
- Existing server environment verified through safe configuration names only: `TRANSLATION_MODE=live`, `NODE_ENV=development`, port `5514`, client origin `http://localhost:3000`. No secret values were printed or included in evidence.
- Frontend existing API base: `http://127.0.0.1:5514/api`; backend route: `POST /api/translate`.
- Installed Node 22.24.0 was invoked by its absolute path because the default version-manager shim had no active version. No runtime or dependency was installed.
- Browser: ChatGPT in-app browser; native/Playwright form interactions, real form submission, DOM reads of visible controls/details, and full-page browser screenshots.
- HTTP status is evidenced by the real backend's filtered Morgan access log, correlated in sequential request order. Saved output JSON files are UI extractions, not captured HTTP response bodies.
- Live mode is evidenced by both the configured backend mode and the actual Live badge. Current source renders this badge from the response mode.
- No direct API translation calls, parallel live calls, model changes, timeout changes, or automatic retries were used.

## Procedure for each case

1. Select the source and target languages and fill the exact source fixture through the browser form.
2. Click the actual `Transtate Code` submit button once (the spelling is the current application label).
3. Wait for completion; verify the selected languages, result, explanation, Live badge, and any warnings/errors.
4. Save the unmodified textarea output and extracted UI text to `outputs/`; capture the actual browser page. Scroll textarea content and save a second screenshot when required.
5. Review generated code before execution: check target-language syntax and entry point, collection contents, even-number condition, accumulation, return, and output. Check for Markdown fences and unsafe operations. These outputs contain only standard collection/arithmetic/console operations; no file, network, shell, dynamic evaluation, or process operations were present.
6. Run reviewed code using `run-reviewed.py --reviewed` in a fresh temporary working directory with an allowlist environment, no application imports/credentials, and a 20-second command timeout. Compile C++ with `g++ -std=c++17`, Java with `javac`, and run JavaScript with Node and Python with `python -I`.
7. Record exit codes, stdout/stderr, explanation assessment, warnings, HTTP result, screenshot references, and final status. Do not repair generated code before testing.

The execution arrangement provides process/directory isolation; it is not a hardened VM/container security boundary. Every program was manually reviewed and trusted before running. Java files are named after their public class inside the temporary directory without editing their contents. Temporary compilation products are removed by the runner.

## Shared acceptance criteria

Every test requires HTTP 200, live mode, correct target language, preservation of the supplied program's behavior, review before execution, successful compilation/run, exact stdout `12\n`, technically accurate explanation, relevant warnings if present, and no Markdown fences in the translated code. Screenshots must show the selected languages, source/output, explanation, Live badge, and warnings/errors where applicable. Additional top/bottom views cover overflow.

## Test matrix

| ID | Description / direction | Exact source fixture | Expected output | Expected HTTP / mode |
|---|---|---|---|---|
| T01 | Translate C++ → Java | [inputs/cpp.cpp](inputs/cpp.cpp) | `12\n` | 200 / live |
| T02 | Translate C++ → JavaScript | [inputs/cpp.cpp](inputs/cpp.cpp) | `12\n` | 200 / live |
| T03 | Translate C++ → Python | [inputs/cpp.cpp](inputs/cpp.cpp) | `12\n` | 200 / live |
| T04 | Translate Java → C++ | [inputs/Main.java](inputs/Main.java) | `12\n` | 200 / live |
| T05 | Translate Java → JavaScript | [inputs/Main.java](inputs/Main.java) | `12\n` | 200 / live |
| T06 | Translate Java → Python | [inputs/Main.java](inputs/Main.java) | `12\n` | 200 / live |
| T07 | Translate JavaScript → C++ | [inputs/js.js](inputs/js.js) | `12\n` | 200 / live |
| T08 | Translate JavaScript → Java | [inputs/js.js](inputs/js.js) | `12\n` | 200 / live |
| T09 | Translate JavaScript → Python | [inputs/js.js](inputs/js.js) | `12\n` | 200 / live |
| T10 | Translate Python → C++ | [inputs/py.py](inputs/py.py) | `12\n` | 200 / live |
| T11 | Translate Python → Java | [inputs/py.py](inputs/py.py) | `12\n` | 200 / live |
| T12 | Translate Python → JavaScript | [inputs/py.py](inputs/py.py) | `12\n` | 200 / live |

## Exact source programs

### C++ — inputs/cpp.cpp

```cpp
#include <iostream>
#include <vector>
int sumEven(const std::vector<int>& numbers) {
    int total = 0;
    for (int number : numbers) {
        if (number % 2 == 0) { total += number; }
    }
    return total; }
int main() {
    std::vector<int> numbers = {1, 2, 3, 4, 5, 6};
    std::cout << sumEven(numbers) << '\n';
    return 0; }
```

### Java — inputs/Main.java

```java
public class Main {
    public static int sumEven(int[] numbers) {
        int total = 0;
        for (int number : numbers) {
            if (number % 2 == 0) { total += number; }
        }
        return total; }
    public static void main(String[] args) {
        int[] numbers = {1, 2, 3, 4, 5, 6};
        System.out.println(sumEven(numbers));
    } }
```

### JavaScript — inputs/js.js

```js
function sumEven(numbers) {
    let total = 0;
    for (const number of numbers) {
        if (number % 2 === 0) { total += number; }
    }
    return total;
}
const numbers = [1, 2, 3, 4, 5, 6];
console.log(sumEven(numbers));
```

### Python — inputs/py.py

```python
def sum_even(numbers):
    total = 0
    for number in numbers:
        if number % 2 == 0:
            total += number
    return total

numbers = [1, 2, 3, 4, 5, 6]
print(sum_even(numbers))
```

## Evidence retry

After T12, repeat T01 once as `T01-evidence-retry` to recover complete screenshot coverage: keyboard navigation left the original result textarea scrolled past the opening lines. Both original T01 captures and its code/explanation/warning are retained. The retry has its own result, screenshots, execution record, and usage entry; it is not presented as the first response. Native textarea scrolling resolved the capture issue. Total: 13 live requests for 12 primary cases.

## Reproducing execution without another live request

From the repository root, for example:

```powershell
python docs/testing/phase-6/6.1.1/run-reviewed.py docs/testing/phase-6/6.1.1/outputs/T01.java java T01 --reviewed
```

Review any program again before using `--reviewed`. This command only reruns the saved translation. It does not contact OpenAI. `build-report.py` assembles reports from the existing captured evidence without contacting the application or OpenAI.
