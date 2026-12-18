# Phase 6.1.2 — Regression 02 cases

Run T18 first. Stop live requests if T18 fails; otherwise run T13, T14, T16, T17, T07, T09 sequentially, once each. Maximum seven live submissions. T15 is not repeated.

Acceptance: HTTP 200/live, correct target, unmodified reviewed program executes/compiles, exact stdout, accurate explanation and relevant warnings. Record personality and inline code separately. Warnings do not excuse incorrect behavior.

Exact original fixture bytes are copied; hashes in cases.json. Backend must connect to MongoDB and pass health; frontend is http://localhost:3000/translate. Existing model/reasoning/limits preserved. No dependency install, app-source/environment/DB-record changes, Git mutation, retries or deployment.

## T18 — js → cpp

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

## T13 — cpp → py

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

## T14 — py → java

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

## T16 — py → js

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

## T17 — java → py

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

## T07 — js → cpp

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

## T09 — js → py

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
