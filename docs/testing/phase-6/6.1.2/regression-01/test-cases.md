# Phase 6.1.2 — Regression 01 test cases

## Objective

Retest T15 and T18 against the user's updated source, then run T13, T14, T16, T17, T07, T09 only if both pass. Maximum eight live requests, sequential, no retries. Evaluate accuracy, explanations, personality, and inline rendering separately.

## Preparation

- Reviewed current AGENTS.md, branch/status/diff, saved translation service/component, controller, route/API helper, server entrypoint, OpenAI configuration/constants, DB configuration, manifests, lockfiles, and prior Phase 6.1.1/6.1.2 evidence.
- Branch: `capstone-final`; HEAD `1decbc710470c6ebcf4f9a6c88ea0ad66af94e03`. The user's two modified source files are the baseline. No Project Timeline.md was found in the repository file inventory.
- Settings, installed/locked dependencies, compiler/runtime versions and limits: [environment.json](environment.json). Existing model and low reasoning retained; no model recommendation or pricing estimate.
- Copied the exact original fixture bytes and reused the earlier run-reviewed.py without changing its content. Original SHA-256 values are in [cases.json](cases.json). Earlier evidence remains unchanged.
- Test-started Node backend/client use existing `.env` files unchanged; server development/live on 5514 and browser at http://localhost:3000/translate. Frontend compiled successfully.
- QA-only capture-live.cjs is a pass-through wrapper around the service return value to preserve raw code/explanation/warnings. It writes only successful service returns. No application source file is changed. This request threw before a return, so raw-responses/ is empty.

## Procedure and acceptance

1. Review and execute exact Stage 1 originals using the prior runner in disposable directories and an environment allowlist. Both baseline programs are trusted console-only arithmetic/conditionals; no file/network/shell operations.
2. Submit T15 once through the actual UI. Save the error DOM, browser logs, screenshots, and filtered backend status. Do not retry.
3. Stop all further live requests after the failed Stage 1 attempt. No T18 or Stage 2 submission.
4. A functional pass requires HTTP 200/live, correct target language, unchanged generated code compiling/running, exact stdout, accurate explanation, and necessary warnings. Acknowledged incorrect behavior still fails.
5. Personality requires approachable, accurate explanations, third-person self-reference if present, and no first-person self-reference. Naming CiB or using slang every time is unnecessary.
6. Rendering requires real HTML code elements, preserved inline contents/plain text/spacing, hidden delimiter backticks, multiple references handled, no code fences or frontend errors. Warning branches are NOT TESTED without returned warnings.
7. No generated program was returned or executed. Directory/process isolation in the reused runner is not a hardened OS sandbox; manual safety review is mandatory before any execution.

## Cases

### T15 — js → py

JavaScript strict equality and empty-array truthiness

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

Actual: HTTP 502; no translated code. Status: BLOCKED (service failure).

### T18 — js → cpp

JavaScript remainder parity with fractional collection values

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

Actual: No request sent. Status: NOT TESTED (Stage 1 stop condition).

### T13 — cpp → py

C++ truncating integer division and dividend-signed remainder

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

Actual: No request sent. Status: NOT TESTED (Stage 1 stop condition).

### T14 — py → java

Python floor division and divisor-signed modulo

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

Actual: No request sent. Status: NOT TESTED (Stage 1 stop condition).

### T16 — py → js

Python exact integer arithmetic beyond JavaScript Number safe range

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

Actual: No request sent. Status: NOT TESTED (Stage 1 stop condition).

### T17 — java → py

Java signed 32-bit int overflow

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

Actual: No request sent. Status: NOT TESTED (Stage 1 stop condition).

### T07 — js → cpp

Integer sumEven regression

Input: [inputs/T07.js](inputs/T07.js)

```javascript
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

Expected stdout:

```text
12
```

Actual: No request sent. Status: NOT TESTED (Stage 1 stop condition).

### T09 — js → py

Integer sumEven regression

Input: [inputs/T09.js](inputs/T09.js)

```javascript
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

Expected stdout:

```text
12
```

Actual: No request sent. Status: NOT TESTED (Stage 1 stop condition).
