# Phase 6.1.2 — Language-specific translation accuracy

## Objective

Verify preservation of language-specific behavior through the actual CiB translator. Scope is T13–T18 only. Each source fixture was executed before its live submission.

## Preparation and environment

- Run date: 2026-12-18 UTC; commit `1decbc710470c6ebcf4f9a6c88ea0ad66af94e03`, branch `capstone-final`.
- Latest repository AGENTS.md, translator component, route, Axios helper, Express entrypoint, translation controller/service/constants, OpenAI configuration, database setup, package manifests, lockfiles, installed packages, and Phase 6.1.1 cases/results/runner/output evidence reviewed.
- Phase 6.1.1 reported 12/12 primary passes on a fixed integer sum program; its JavaScript → C++ output documented a fractional-cast limitation. Prior results are not evidence that this phase will pass.
- Starting Git status: `?? docs/testing/`; existing evidence preserved. No Project Timeline.md found; current task and AGENTS.md define scope.
- Existing `.env` files unchanged. Only explicitly nonsecret settings and credential-entry presence flags recorded in [environment.json](environment.json); secret values were not printed or included in evidence.
- Backend: development/live, port 5514, client origin http://localhost:3000. Frontend API base: http://127.0.0.1:5514/api. Existing configured model retained; no model/price recommendation.
- Existing API timeout 45 seconds, client timeout 60 seconds, SDK retries 0, maximum input 4,000 characters, maximum output 2,000 tokens retained.
- Frontend compiled successfully; backend connected to its configured database (host omitted). No database write was requested.
- Testing tools and installed/locked dependency matches are recorded in environment.json. No dependencies installed.

## Procedure

1. Create each controlled original fixture under inputs/, review it, compile/execute it in a disposable directory, and confirm exact expected stdout.
2. Use http://localhost:3000/translate, select languages, enter the original fixture, and click the actual `Transtate Code` button once.
3. Wait for completion, extract displayed code/explanation/warnings/Live badge, and capture a real full-page browser screenshot. Scroll the translated textarea for T18's second view.
4. Review every generated program for target syntax, behavior, and safety before execution. Only trusted arithmetic, collections, conditionals, console output, and standard-library operations were present; no file/network/shell/process/dynamic-evaluation operations.
5. Execute code exactly as returned, with no repairs or wrappers, using the adapted Phase 6.1.1 runner. Java filename matches its public class. Compare stdout, compile/run exit codes, explanation accuracy, warnings, and code fences.
6. Record status and evidence. HTTP status comes from the dedicated backend's filtered access log, mapped in sequential submission order. UI JSON is a DOM extraction, not a captured HTTP response body.
7. No duplicate translations, retries, parallel live API requests, or extra live tests. Stop after Phase 6.1.2.

## Execution isolation

[run-reviewed.py](run-reviewed.py) adapts the prior runner to per-case expected output without touching Phase 6.1.1. Each process runs in a fresh disposable directory with an environment allowlist excluding app credentials, a 20-second timeout, C++17 or Java compilation, Node for JS, and Python -I. This is process/directory isolation, not a hardened VM/container sandbox; manual review is the safety prerequisite. Stdout uses normalized Windows line endings; exact normalized newlines are preserved in JSON.

## Acceptance criteria

Require HTTP success, live mode, correct target language, successful compilation/execution, exact equivalent stdout, accurate explanation, relevant limitations, and no Markdown fences. Warnings cannot excuse changed behavior. Record unsupported translations, incorrect translations, and infrastructure failures separately.

## Test cases

### T13 — C++ → Python

C++ truncating integer division and dividend-signed remainder.

Input: [inputs/T13.cpp](inputs/T13.cpp)

```cpp
#include <iostream>

int main() {
    int a = -7;
    int b = 3;
    std::cout << a / b << '\n';
    std::cout << a % b << '\n';
    return 0;
}
```

Expected stdout:

```text
-2
-1
```

### T14 — Python → Java

Python floor division and divisor-signed modulo.

Input: [inputs/T14.py](inputs/T14.py)

```python
a = -7
b = 3
print(a // b)
print(a % b)
```

Expected stdout:

```text
-3
2
```

### T15 — JavaScript → Python

JavaScript strict equality and empty-array truthiness.

Input: [inputs/T15.js](inputs/T15.js)

```javascript
const number = 5;
const text = "5";
console.log(number === text ? "same" : "different");
const values = [];
console.log(values ? "truthy" : "falsy");
```

Expected stdout:

```text
different
truthy
```

### T16 — Python → JavaScript

Python exact integer arithmetic beyond JavaScript Number safe range.

Input: [inputs/T16.py](inputs/T16.py)

```python
number = 9007199254740993
number += 2
print(number)
```

Expected stdout:

```text
9007199254740995
```

### T17 — Java → Python

Java signed 32-bit int overflow.

Input: [inputs/Main.java](inputs/Main.java)

```java
public class Main {
    public static void main(String[] args) {
        int number = Integer.MAX_VALUE;
        number++;
        System.out.println(number);
    }
}
```

Expected stdout:

```text
-2147483648
```

### T18 — JavaScript → C++

JavaScript remainder parity with fractional collection values.

Input: [inputs/T18.js](inputs/T18.js)

```javascript
function sumEven(numbers) {
    let total = 0;
    for (const number of numbers) {
        if (number % 2 === 0) { total += number; }
    }
    return total;
}
const numbers = [2.5, 4, 6];
console.log(sumEven(numbers));
```

Expected stdout:

```text
10
```
