# Phase 6.1.2 — Generated translations

Exact displayed code, explanation, and warnings. Generated source files and executed programs were not edited. This document summarizes captured evidence; JSON preserves the original strings.

## T13 — C++ → Python

Captured UTC: 2026-12-18T08:39:18.316Z; mode: Live.

```python
a = -7
b = 3

# C++ integer division truncates toward zero, unlike Python's //.
quotient = abs(a) // abs(b)
if (a < 0) != (b < 0):
    quotient = -quotient

remainder = a - quotient * b
print(quotient)
print(remainder)
```

Explanation:

C++ integer division truncates toward zero, so this prints -2 and -1. Python's // rounds down for negative results, so the translation computes the quotient explicitly and derives the remainder to match C++ behavior.

Warnings:

None returned.

## T14 — Python → Java

Captured UTC: 2026-12-18T08:39:35.762Z; mode: Live.

```java
public class Main {
    public static void main(String[] args) {
        int a = -7;
        int b = 3;
        System.out.println(Math.floorDiv(a, b));
        System.out.println(Math.floorMod(a, b));
    }
}
```

Explanation:

Java's / and % truncate division toward zero, while Python's // rounds down and % follows the divisor's sign. Math.floorDiv and Math.floorMod match Python's behavior here.

Warnings:

- Python integers can grow arbitrarily large; Java int values are limited to a fixed range.

## T15 — JavaScript → Python

Captured UTC: 2026-12-18T08:39:45.404Z; mode: Live.

```python
number = 5
text = "5"
print("same" if type(number) is type(text) and number == text else "different")
values = []
print("truthy" if values else "falsy")

```

Explanation:

JavaScript's `===` checks both type and value, so the Python translation checks the types as well as equality. Python treats an empty list as false, while JavaScript treats an empty array as true, so the conditional uses an explicit check to preserve JavaScript's behavior.

Warnings:

None returned.

## T16 — Python → JavaScript

Captured UTC: 2026-12-18T08:40:03.334Z; mode: Live.

```javascript
let number = 9007199254740993n;
number += 2n;
console.log(number.toString());
```

Explanation:

Python integers keep arbitrary precision, but JavaScript Number values can’t exactly represent integers this large. BigInt preserves the original calculation; converting to a string makes the output match Python’s printed value.

Warnings:

None returned.

## T17 — Java → Python

Captured UTC: 2026-12-18T08:40:10.846Z; mode: Live.

```python
number = 2**31 - 1
number = (number + 1) & 0xFFFFFFFF
if number >= 2**31:
    number -= 2**32
print(number)
```

Explanation:

Java's int is a signed 32-bit value, so incrementing Integer.MAX_VALUE wraps to -2147483648. Python integers grow without overflow, so this code explicitly reproduces Java's 32-bit wraparound.

Warnings:

None returned.

## T18 — JavaScript → C++

Captured UTC: 2026-12-18T08:40:20.979Z; mode: Live.

```cpp
#include <iostream>
#include <vector>

int sumEven(const std::vector<double>& numbers) {
    int total = 0;
    for (const double number : numbers) {
        if (static_cast<int>(number) % 2 == 0) {
            total += static_cast<int>(number);
        }
    }
    return total;
}

int main() {
    const std::vector<double> numbers = {2.5, 4, 6};
    std::cout << sumEven(numbers) << '\n';
    return 0;
}
```

Explanation:

This uses a vector for the JavaScript array and range-based for loop for iteration. JavaScript's strict equality check compares the remainder to the number 0. C++ needs a matching numeric type; this version converts each value to int, which changes the behavior for fractional numbers such as 2.5.

Warnings:

- The translation above does not preserve behavior for fractional inputs: JavaScript checks whether the original number is evenly divisible by 2, while the C++ code truncates it to int first. Use a floating-point total and test std::fmod(number, 2.0) == 0.0 to preserve the original behavior.
