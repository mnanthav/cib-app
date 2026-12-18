# Regression 02 — Actual translation outputs

Exact raw code/explanations/warnings below come from the successful service returns. Generated code was reviewed and executed without corrections. Rendered text/HTML is saved separately.

## T18 — js → cpp

HTTP 200/live. Expected and actual stdout: `10`.

```cpp
#include <cmath>
#include <iostream>
#include <vector>

double sumEven(const std::vector<double>& numbers) {
    double total = 0;
    for (double number : numbers) {
        if (std::fmod(number, 2.0) == 0.0) {
            total += number;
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

Original explanation (with backticks):

```text
CiB used `std::vector<double>` because JavaScript numbers can hold fractional values, and `std::fmod` matches JavaScript’s remainder operation for these values. The strict comparison to zero keeps only numbers with no remainder when divided by 2. This program prints `10`, just like the original. (-:
```

Rendered explanation:

```text
CiB used std::vector<double> because JavaScript numbers can hold fractional values, and std::fmod matches JavaScript’s remainder operation for these values. The strict comparison to zero keeps only numbers with no remainder when divided by 2. This program prints 10, just like the original. (-:
```

Original warnings:

None.

Evidence: [service](outputs/T18-service.json), [HTTP response](outputs/T18-http-response.json), [retained DOM observation excerpt](T18-dom-observation.md), [execution](execution/T18.json), [view](screenshots/T18-bottom.jpg).

## T13 — cpp → py

HTTP 200/live. Expected and actual stdout: `-2 / -1`.

```python
a = -7
b = 3

# C++ integer division truncates toward zero.
quotient = (abs(a) // abs(b)) * (1 if (a >= 0) == (b >= 0) else -1)
remainder = a - quotient * b

print(quotient)
print(remainder)

```

Original explanation (with backticks):

```text
CiB used `abs(a) // abs(b)` to get the magnitude of the quotient, then applied its sign so division truncates toward zero like C++. Python’s `//` rounds down instead, and its `%` follows a different sign rule, so the remainder is calculated as `a - quotient * b`. The output is `-2` followed by `-1`.
```

Rendered explanation:

```text
CiB used abs(a) // abs(b) to get the magnitude of the quotient, then applied its sign so division truncates toward zero like C++. Python’s // rounds down instead, and its % follows a different sign rule, so the remainder is calculated as a - quotient * b. The output is -2 followed by -1.
```

Original warnings:

None.

Evidence: [service](outputs/T13-service.json), [HTTP response](outputs/T13-http-response.json), [DOM/HTML](outputs/T13-dom.json), [execution](execution/T13.json), [view](screenshots/T13-top.jpg).

## T14 — py → java

HTTP 200/live. Expected and actual stdout: `-3 / 2`.

```java
public class Main {
    public static void main(String[] args) {
        int a = -7;
        int b = 3;

        int quotient = Math.floorDiv(a, b);
        int remainder = a - quotient * b;

        System.out.println(quotient);
        System.out.println(remainder);
    }
}
```

Original explanation (with backticks):

```text
CiB used `Math.floorDiv` because Python’s `//` rounds down, while Java’s `/` truncates toward zero. The remainder is calculated from that floor-based quotient so it matches Python’s `%`. The output is `-3` followed by `2`.
```

Rendered explanation:

```text
CiB used Math.floorDiv because Python’s // rounds down, while Java’s / truncates toward zero. The remainder is calculated from that floor-based quotient so it matches Python’s %. The output is -3 followed by 2.
```

Original warnings:

None.

Evidence: [service](outputs/T14-service.json), [HTTP response](outputs/T14-http-response.json), [DOM/HTML](outputs/T14-dom.json), [execution](execution/T14.json), [view](screenshots/T14-top.jpg).

## T16 — py → js

HTTP 200/live. Expected and actual stdout: `9007199254740995`.

```javascript
let number = 9007199254740993n;
number += 2n;
console.log(number.toString());
```

Original explanation (with backticks):

```text
CiB uses JavaScript `BigInt` values (the trailing `n`) to preserve Python’s exact integer arithmetic. Converting the result to a string makes the printed output match Python’s decimal output.
```

Rendered explanation:

```text
CiB uses JavaScript BigInt values (the trailing n) to preserve Python’s exact integer arithmetic. Converting the result to a string makes the printed output match Python’s decimal output.
```

Original warnings:

```text
JavaScript `BigInt` values cannot be mixed directly with regular `Number` values in arithmetic.
```

Evidence: [service](outputs/T16-service.json), [HTTP response](outputs/T16-http-response.json), [DOM/HTML](outputs/T16-dom.json), [execution](execution/T16.json), [view](screenshots/T16-top.jpg).

## T17 — java → py

HTTP 200/live. Expected and actual stdout: `-2147483648`.

```python
number = 2**31 - 1
number = (number + 1) & 0xFFFFFFFF
if number >= 2**31:
    number -= 2**32
print(number)
```

Original explanation (with backticks):

```text
Java `int` uses signed 32-bit arithmetic, so incrementing its maximum value wraps around to `-2147483648`. Python integers can grow without a fixed limit, so CiB uses a bit mask and a signed-range adjustment to preserve Java’s wraparound behavior.
```

Rendered explanation:

```text
Java int uses signed 32-bit arithmetic, so incrementing its maximum value wraps around to -2147483648. Python integers can grow without a fixed limit, so CiB uses a bit mask and a signed-range adjustment to preserve Java’s wraparound behavior.
```

Original warnings:

None.

Evidence: [service](outputs/T17-service.json), [HTTP response](outputs/T17-http-response.json), [DOM/HTML](outputs/T17-dom.json), [execution](execution/T17.json), [view](screenshots/T17-top.jpg).

## T07 — js → cpp

HTTP 200/live. Expected and actual stdout: `12`.

```cpp
#include <cmath>
#include <iostream>
#include <vector>

double sumEven(const std::vector<double>& numbers) {
    double total = 0;
    for (double number : numbers) {
        if (std::fmod(number, 2.0) == 0.0) {
            total += number;
        }
    }
    return total;
}

int main() {
    const std::vector<double> numbers = {1, 2, 3, 4, 5, 6};
    std::cout << sumEven(numbers) << '\n';
}

```

Original explanation (with backticks):

```text
CiB used `std::vector<double>` to represent JavaScript’s general-purpose `Number` values. C++ uses `%` for integer remainders, so `std::fmod` handles the remainder check for doubles. The program prints `12`, just like the original. o7
```

Rendered explanation:

```text
CiB used std::vector<double> to represent JavaScript’s general-purpose Number values. C++ uses % for integer remainders, so std::fmod handles the remainder check for doubles. The program prints 12, just like the original. o7
```

Original warnings:

```text
This translation assumes the array contains numeric values. JavaScript can coerce other value types during `%` and `+=`, while this C++ version accepts only numbers.
```

Evidence: [service](outputs/T07-service.json), [HTTP response](outputs/T07-http-response.json), [DOM/HTML](outputs/T07-dom.json), [execution](execution/T07.json), [view](screenshots/T07-top.jpg).

## T09 — js → py

HTTP 200/live. Expected and actual stdout: `12`.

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

Original explanation (with backticks):

```text
CiB used Python’s `def` to define the function and `print()` in place of `console.log()`. The loop and even-number check work the same for integer inputs, so this prints `12`.
```

Rendered explanation:

```text
CiB used Python’s def to define the function and print() in place of console.log(). The loop and even-number check work the same for integer inputs, so this prints 12.
```

Original warnings:

```text
JavaScript uses floating-point numbers for all numeric values, while Python integers can grow without a fixed size limit. For the integer values shown here, that difference does not affect the result.
```

Evidence: [service](outputs/T09-service.json), [HTTP response](outputs/T09-http-response.json), [DOM/HTML](outputs/T09-dom.json), [execution](execution/T09.json), [view](screenshots/T09-top.jpg).
