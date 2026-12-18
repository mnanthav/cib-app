# Phase 6.1.1 — Actual translation outputs

These are the exact translated-code textarea values and AI details captured from the live translator. Code fences below are documentation formatting only; none were present in the actual translated code. All code files in `outputs/` retain the captured code unchanged. JSON files contain UI extractions rather than intercepted HTTP bodies. Expected stdout for all cases is `12\n`.

Each translation was manually reviewed for safe standard-library arithmetic/collection/output operations before execution. The original T01 and its later evidence retry are separate outputs; warning differences between them are preserved.

## T01 — C++ → Java

- UI capture UTC: `2026-12-18T08:24:56.015Z`
- Source: [inputs/cpp.cpp](inputs/cpp.cpp)
- Captured output: [outputs/T01.java](outputs/T01.java)
- HTTP: 200; mode: live; target language: correct; Markdown fences: absent.
- Review completed before execution: yes. Compilation/execution: PASS; all exit codes 0; stderr empty.
- Actual console output: `12\n`. [Execution record](execution/T01.json)
- Screenshots: [T01-cpp-to-java-top.jpg](screenshots/T01-cpp-to-java-top.jpg), [T01-cpp-to-java.jpg](screenshots/T01-cpp-to-java.jpg)

### Translated code

```java
import java.util.List;

public class Main {
    static int sumEven(List<Integer> numbers) {
        int total = 0;
        for (int number : numbers) {
            if (number % 2 == 0) { total += number; }
        }
        return total; }

    public static void main(String[] args) {
        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6);
        System.out.println(sumEven(numbers));
    }
}
```

### AI explanation (verbatim)

Java uses List<Integer> instead of std::vector<int>, and System.out.println replaces std::cout. The program prints the sum of the even numbers: 12.

### AI warnings (verbatim when present)

List.of requires Java 9 or later and creates an immutable list; that is fine here because the list is only read.

### Technical review

Accurate: List<Integer> replaces vector<int>; println replaces cout. The Java 9+ requirement and immutable List.of warning are relevant (tested with Java 15).

## T02 — C++ → JavaScript

- UI capture UTC: `2026-12-18T08:25:20.157Z`
- Source: [inputs/cpp.cpp](inputs/cpp.cpp)
- Captured output: [outputs/T02.js](outputs/T02.js)
- HTTP: 200; mode: live; target language: correct; Markdown fences: absent.
- Review completed before execution: yes. Compilation/execution: PASS; all exit codes 0; stderr empty.
- Actual console output: `12\n`. [Execution record](execution/T02.json)
- Screenshots: [T02-cpp-to-js-top.jpg](screenshots/T02-cpp-to-js-top.jpg), [T02-cpp-to-js.jpg](screenshots/T02-cpp-to-js.jpg)

### Translated code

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

### AI explanation (verbatim)

JavaScript arrays replace C++ vectors, and `for...of` iterates over their values. `console.log` prints the result, followed by a newline. The example prints `12`.

### AI warnings (verbatim when present)

None returned.

### Technical review

Accurate: arrays replace vectors; for...of iterates values; console.log prints the numeric result and a newline.

## T03 — C++ → Python

- UI capture UTC: `2026-12-18T08:25:46.399Z`
- Source: [inputs/cpp.cpp](inputs/cpp.cpp)
- Captured output: [outputs/T03.py](outputs/T03.py)
- HTTP: 200; mode: live; target language: correct; Markdown fences: absent.
- Review completed before execution: yes. Compilation/execution: PASS; all exit codes 0; stderr empty.
- Actual console output: `12\n`. [Execution record](execution/T03.json)
- Screenshots: [T03-cpp-to-py-bottom.jpg](screenshots/T03-cpp-to-py-bottom.jpg), [T03-cpp-to-py.jpg](screenshots/T03-cpp-to-py.jpg)

### Translated code

```python
def sum_even(numbers):
    total = 0
    for number in numbers:
        if number % 2 == 0:
            total += number
    return total


def main():
    numbers = [1, 2, 3, 4, 5, 6]
    print(sum_even(numbers))


if __name__ == "__main__":
    main()
```

### AI explanation (verbatim)

The C++ vector becomes a Python list, and the range-based for loop becomes a direct iteration over that list. Python's print adds a newline by default, matching the original output.

### AI warnings (verbatim when present)

None returned.

### Technical review

Accurate: a list replaces the vector; iteration and print preserve the supplied program's behavior and newline.

## T04 — Java → C++

- UI capture UTC: `2026-12-18T08:25:56.192Z`
- Source: [inputs/Main.java](inputs/Main.java)
- Captured output: [outputs/T04.cpp](outputs/T04.cpp)
- HTTP: 200; mode: live; target language: correct; Markdown fences: absent.
- Review completed before execution: yes. Compilation/execution: PASS; all exit codes 0; stderr empty.
- Actual console output: `12\n`. [Execution record](execution/T04.json)
- Screenshots: [T04-java-to-cpp-bottom.jpg](screenshots/T04-java-to-cpp-bottom.jpg), [T04-java-to-cpp.jpg](screenshots/T04-java-to-cpp.jpg)

### Translated code

```cpp
#include <iostream>
#include <vector>

int sumEven(const std::vector<int>& numbers) {
    int total = 0;
    for (int number : numbers) {
        if (number % 2 == 0) { total += number; }
    }
    return total;
}

int main() {
    std::vector<int> numbers = {1, 2, 3, 4, 5, 6};
    std::cout << sumEven(numbers) << '\n';
    return 0;
}
```

### AI explanation (verbatim)

This C++ version uses std::vector<int> in place of Java's int array. The range-based loop and even-number check work the same way. It prints 12.

### AI warnings (verbatim when present)

None returned.

### Technical review

Accurate for this input: vector<int>, the range-based loop, and modulo parity check replace the Java array and enhanced loop.

## T05 — Java → JavaScript

- UI capture UTC: `2026-12-18T08:26:23.820Z`
- Source: [inputs/Main.java](inputs/Main.java)
- Captured output: [outputs/T05.js](outputs/T05.js)
- HTTP: 200; mode: live; target language: correct; Markdown fences: absent.
- Review completed before execution: yes. Compilation/execution: PASS; all exit codes 0; stderr empty.
- Actual console output: `12\n`. [Execution record](execution/T05.json)
- Screenshots: [T05-java-to-js.jpg](screenshots/T05-java-to-js.jpg)

### Translated code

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

### AI explanation (verbatim)

The Java method becomes a JavaScript function, and the int array becomes a regular array. The loop and even-number check work the same way. JavaScript uses console.log instead of System.out.println.

### AI warnings (verbatim when present)

None returned.

### Technical review

Accurate: the static method becomes a function, the array is a JavaScript array, and console.log replaces println.

## T06 — Java → Python

- UI capture UTC: `2026-12-18T08:26:28.129Z`
- Source: [inputs/Main.java](inputs/Main.java)
- Captured output: [outputs/T06.py](outputs/T06.py)
- HTTP: 200; mode: live; target language: correct; Markdown fences: absent.
- Review completed before execution: yes. Compilation/execution: PASS; all exit codes 0; stderr empty.
- Actual console output: `12\n`. [Execution record](execution/T06.json)
- Screenshots: [T06-java-to-py-bottom.jpg](screenshots/T06-java-to-py-bottom.jpg), [T06-java-to-py.jpg](screenshots/T06-java-to-py.jpg)

### Translated code

```python
def sum_even(numbers):
    total = 0
    for number in numbers:
        if number % 2 == 0:
            total = (total + number) & 0xFFFFFFFF
            if total >= 0x80000000:
                total -= 0x100000000
    return total


if __name__ == "__main__":
    numbers = [1, 2, 3, 4, 5, 6]
    print(sum_even(numbers))
```

### AI explanation (verbatim)

This keeps the same even-number check and sum. Python integers do not overflow, so the addition explicitly wraps to Java's signed 32-bit int range to preserve Java behavior. The example prints 12.

### AI warnings (verbatim when present)

Python does not enforce Java's int type or range for input values; this translation assumes values are valid Java ints.

### Technical review

Accurate: the bit mask and subtraction reproduce signed 32-bit Java integer wraparound. Python's unrestricted input types warrant the stated valid-Java-int assumption.

## T07 — JavaScript → C++

- UI capture UTC: `2026-12-18T08:26:33.987Z`
- Source: [inputs/js.js](inputs/js.js)
- Captured output: [outputs/T07.cpp](outputs/T07.cpp)
- HTTP: 200; mode: live; target language: correct; Markdown fences: absent.
- Review completed before execution: yes. Compilation/execution: PASS; all exit codes 0; stderr empty.
- Actual console output: `12\n`. [Execution record](execution/T07.json)
- Screenshots: [T07-js-to-cpp-bottom.jpg](screenshots/T07-js-to-cpp-bottom.jpg), [T07-js-to-cpp.jpg](screenshots/T07-js-to-cpp.jpg)

### Translated code

```cpp
#include <iostream>
#include <vector>

 double sumEven(const std::vector<double>& numbers) {
    double total = 0;
    for (double number : numbers) {
        if (static_cast<int>(number) % 2 == 0) {
            total += number;
        }
    }
    return total;
}

int main() {
    const std::vector<double> numbers = {1, 2, 3, 4, 5, 6};
    std::cout << sumEven(numbers) << '\n';
    return 0;
}
```

### AI explanation (verbatim)

This uses a vector for the JavaScript array and a range-based for loop. The program prints 12. JavaScript numbers can be fractional, but this translation casts each value to int for the parity check; that matches the intended behavior for the integer values in the example.

### AI warnings (verbatim when present)

The cast to int can change behavior for fractional values. If the input is guaranteed to contain integers, use std::vector<int> and avoid the cast.

### Technical review

Accurate for the fixed input: vector<double> and the range-based loop sum the even integers. The int-cast warning correctly identifies changed behavior for fractional values; full numeric equivalence is not established.

## T08 — JavaScript → Java

- UI capture UTC: `2026-12-18T08:26:39.179Z`
- Source: [inputs/js.js](inputs/js.js)
- Captured output: [outputs/T08.java](outputs/T08.java)
- HTTP: 200; mode: live; target language: correct; Markdown fences: absent.
- Review completed before execution: yes. Compilation/execution: PASS; all exit codes 0; stderr empty.
- Actual console output: `12\n`. [Execution record](execution/T08.json)
- Screenshots: [T08-js-to-java-bottom.jpg](screenshots/T08-js-to-java-bottom.jpg), [T08-js-to-java.jpg](screenshots/T08-js-to-java.jpg)

### Translated code

```java
public class Main {
    static int sumEven(int[] numbers) {
        int total = 0;
        for (int number : numbers) {
            if (number % 2 == 0) { total += number; }
        }
        return total;
    }

    public static void main(String[] args) {
        int[] numbers = {1, 2, 3, 4, 5, 6};
        System.out.println(sumEven(numbers));
    }
}
```

### AI explanation (verbatim)

The Java version uses an int array and an enhanced for loop, which is the closest match for this example. It prints 12. Java requires the function to be inside a class, and the main method provides the program entry point.

### AI warnings (verbatim when present)

This translation assumes the array contains integers. JavaScript numbers can also be fractional or exceed Java's int range.

### Technical review

Accurate: the Java class, static method, main entry point, int array, and enhanced loop implement this example. Fractional and large-JavaScript-number limitations are correctly warned about.

## T09 — JavaScript → Python

- UI capture UTC: `2026-12-18T08:27:00.531Z`
- Source: [inputs/js.js](inputs/js.js)
- Captured output: [outputs/T09.py](outputs/T09.py)
- HTTP: 200; mode: live; target language: correct; Markdown fences: absent.
- Review completed before execution: yes. Compilation/execution: PASS; all exit codes 0; stderr empty.
- Actual console output: `12\n`. [Execution record](execution/T09.json)
- Screenshots: [T09-js-to-py.jpg](screenshots/T09-js-to-py.jpg)

### Translated code

```python
def sumEven(numbers):
    total = 0
    for number in numbers:
        if number % 2 == 0:
            total += number
    return total

numbers = [1, 2, 3, 4, 5, 6]
print(sumEven(numbers))
```

### AI explanation (verbatim)

The Python version loops through the numbers, adds each even value to the total, and prints the result. Python uses `==` for equality checks; here, the modulo check works the same way as in JavaScript.

### AI warnings (verbatim when present)

None returned.

### Technical review

Accurate for the supplied integers: Python == and modulo preserve this parity test; the function returns the same sum.

## T10 — Python → C++

- UI capture UTC: `2026-12-18T08:27:04.594Z`
- Source: [inputs/py.py](inputs/py.py)
- Captured output: [outputs/T10.cpp](outputs/T10.cpp)
- HTTP: 200; mode: live; target language: correct; Markdown fences: absent.
- Review completed before execution: yes. Compilation/execution: PASS; all exit codes 0; stderr empty.
- Actual console output: `12\n`. [Execution record](execution/T10.json)
- Screenshots: [T10-py-to-cpp-bottom.jpg](screenshots/T10-py-to-cpp-bottom.jpg), [T10-py-to-cpp.jpg](screenshots/T10-py-to-cpp.jpg)

### Translated code

```cpp
#include <iostream>
#include <vector>

int sum_even(const std::vector<int>& numbers) {
    int total = 0;
    for (int number : numbers) {
        if (number % 2 == 0) {
            total += number;
        }
    }
    return total;
}

int main() {
    std::vector<int> numbers = {1, 2, 3, 4, 5, 6};
    std::cout << sum_even(numbers) << '\n';
    return 0;
}
```

### AI explanation (verbatim)

The Python list is represented as a C++ std::vector<int>, and the function and loop preserve the original behavior. C++ needs a main function and explicit type declarations.

### AI warnings (verbatim when present)

None returned.

### Technical review

Accurate for this input: vector<int>, explicit types, and main implement the Python program. Python's arbitrary-size integer behavior is outside this test.

## T11 — Python → Java

- UI capture UTC: `2026-12-18T08:27:08.747Z`
- Source: [inputs/py.py](inputs/py.py)
- Captured output: [outputs/T11.java](outputs/T11.java)
- HTTP: 200; mode: live; target language: correct; Markdown fences: absent.
- Review completed before execution: yes. Compilation/execution: PASS; all exit codes 0; stderr empty.
- Actual console output: `12\n`. [Execution record](execution/T11.json)
- Screenshots: [T11-py-to-java-bottom.jpg](screenshots/T11-py-to-java-bottom.jpg), [T11-py-to-java.jpg](screenshots/T11-py-to-java.jpg)

### Translated code

```java
public class Main {
    public static int sumEven(int[] numbers) {
        int total = 0;
        for (int number : numbers) {
            if (number % 2 == 0) {
                total += number;
            }
        }
        return total;
    }

    public static void main(String[] args) {
        int[] numbers = {1, 2, 3, 4, 5, 6};
        System.out.println(sumEven(numbers));
    }
}
```

### AI explanation (verbatim)

The Python function is translated to a Java static method that accepts an int array. Java uses System.out.println for output; the loop and even-number check work the same way.

### AI warnings (verbatim when present)

None returned.

### Technical review

Accurate for this input: a static method accepting int[] and System.out.println implement the Python example. Python's arbitrary-size integer behavior is outside this test.

## T12 — Python → JavaScript

- UI capture UTC: `2026-12-18T08:27:13.818Z`
- Source: [inputs/py.py](inputs/py.py)
- Captured output: [outputs/T12.js](outputs/T12.js)
- HTTP: 200; mode: live; target language: correct; Markdown fences: absent.
- Review completed before execution: yes. Compilation/execution: PASS; all exit codes 0; stderr empty.
- Actual console output: `12\n`. [Execution record](execution/T12.json)
- Screenshots: [T12-py-to-js.jpg](screenshots/T12-py-to-js.jpg)

### Translated code

```js
function sum_even(numbers) {
    let total = 0;
    for (const number of numbers) {
        if (number % 2 === 0) {
            total += number;
        }
    }
    return total;
}

const numbers = [1, 2, 3, 4, 5, 6];
console.log(sum_even(numbers));
```

### AI explanation (verbatim)

This JavaScript function sums the even numbers in the array. It uses `const` for values that are not reassigned, `let` for the running total, and `console.log` instead of Python's `print`.

### AI warnings (verbatim when present)

None returned.

### Technical review

Accurate: const is used for bindings not reassigned, let for the running total, and console.log for output.

## T01-evidence-retry — C++ → Java

- UI capture UTC: `2026-12-18T08:27:22.395Z`
- Source: [inputs/cpp.cpp](inputs/cpp.cpp)
- Captured output: [outputs/T01-evidence-retry.java](outputs/T01-evidence-retry.java)
- HTTP: 200; mode: live; target language: correct; Markdown fences: absent.
- Review completed before execution: yes. Compilation/execution: PASS; all exit codes 0; stderr empty.
- Actual console output: `12\n`. [Execution record](execution/T01-evidence-retry.json)
- Screenshots: [T01-evidence-retry-cpp-to-java-bottom.jpg](screenshots/T01-evidence-retry-cpp-to-java-bottom.jpg), [T01-evidence-retry-cpp-to-java.jpg](screenshots/T01-evidence-retry-cpp-to-java.jpg)

### Translated code

```java
import java.util.List;

public class Main {
    static int sumEven(List<Integer> numbers) {
        int total = 0;
        for (int number : numbers) {
            if (number % 2 == 0) { total += number; }
        }
        return total;
    }

    public static void main(String[] args) {
        List<Integer> numbers = List.of(1, 2, 3, 4, 5, 6);
        System.out.println(sumEven(numbers));
    }
}
```

### AI explanation (verbatim)

Java uses List<Integer> in place of std::vector<int>, and System.out.println prints the result followed by a newline. The sum is 12.

### AI warnings (verbatim when present)

None returned.

### Technical review

Accurate: List<Integer> and System.out.println implement the same example. This attempt omits the earlier Java-version warning; List.of still requires Java 9+ and succeeds on Java 15.
