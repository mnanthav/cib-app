# Exact educational examples and execution evidence

Programs extracted unchanged from seed data; temporary executable files were removed after use. Original source text, hashes, compiler/runtime versions, commands, stdout/stderr and status are retained in the per-example JSON records. All snippets are standalone; no wrappers.

## E01-cpp — fundamentals / hello-world / C++

```cpp
#include <iostream>

int main() {
    std::cout << "Hello World" << std::endl;
    return 0;
}
```

Stored codeOutput:

```text
Hello World
```

Actual stdout (JSON string preserves terminal newlines): `"Hello World\n"`. Execution: **PASS**; output: **PASS**. [Full record](E01-cpp.json).

## E01-js — fundamentals / hello-world / JavaScript

```js
console.log("Hello World");
```

Stored codeOutput:

```text
Hello World
```

Actual stdout (JSON string preserves terminal newlines): `"Hello World\n"`. Execution: **PASS**; output: **PASS**. [Full record](E01-js.json).

## E01-py — fundamentals / hello-world / Python

```py
print("Hello World")
```

Stored codeOutput:

```text
Hello World
```

Actual stdout (JSON string preserves terminal newlines): `"Hello World\n"`. Execution: **PASS**; output: **PASS**. [Full record](E01-py.json).

## E01-java — fundamentals / hello-world / Java

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}
```

Stored codeOutput:

```text
Hello World
```

Actual stdout (JSON string preserves terminal newlines): `"Hello World\n"`. Execution: **PASS**; output: **PASS**. [Full record](E01-java.json).

## E02-cpp — fundamentals / variables / C++

```cpp
#include <iostream>

int main() {
    int age = 25;
    std::cout << age;
    return 0;
}
```

Stored codeOutput:

```text
25
```

Actual stdout (JSON string preserves terminal newlines): `"25"`. Execution: **PASS**; output: **PASS**. [Full record](E02-cpp.json).

## E02-js — fundamentals / variables / JavaScript

```js
let age = 25;
console.log(age);
```

Stored codeOutput:

```text
25
```

Actual stdout (JSON string preserves terminal newlines): `"25\n"`. Execution: **PASS**; output: **PASS**. [Full record](E02-js.json).

## E02-py — fundamentals / variables / Python

```py
age = 25
print(age)
```

Stored codeOutput:

```text
25
```

Actual stdout (JSON string preserves terminal newlines): `"25\n"`. Execution: **PASS**; output: **PASS**. [Full record](E02-py.json).

## E02-java — fundamentals / variables / Java

```java
public class Main {
    public static void main(String[] args) {
        int age = 25;
        System.out.println(age);
    }
}
```

Stored codeOutput:

```text
25
```

Actual stdout (JSON string preserves terminal newlines): `"25\n"`. Execution: **PASS**; output: **PASS**. [Full record](E02-java.json).

## E03-cpp — fundamentals / data-types / C++

```cpp
#include <iostream>
#include <string>

int main() {
    int age = 25;
    double price = 9.99;
    std::string name = "Alex";
    bool active = true;
    std::cout << name << " " << age;
    return 0;
}
```

Stored codeOutput:

```text
Alex 25
```

Actual stdout (JSON string preserves terminal newlines): `"Alex 25"`. Execution: **PASS**; output: **PASS**. [Full record](E03-cpp.json).

## E03-js — fundamentals / data-types / JavaScript

```js
let age = 25;
let price = 9.99;
let name = "Alex";
let active = true;
console.log(name + " " + age);
```

Stored codeOutput:

```text
Alex 25
```

Actual stdout (JSON string preserves terminal newlines): `"Alex 25\n"`. Execution: **PASS**; output: **PASS**. [Full record](E03-js.json).

## E03-py — fundamentals / data-types / Python

```py
age = 25
price = 9.99
name = "Alex"
active = True
print(name, age)
```

Stored codeOutput:

```text
Alex 25
```

Actual stdout (JSON string preserves terminal newlines): `"Alex 25\n"`. Execution: **PASS**; output: **PASS**. [Full record](E03-py.json).

## E03-java — fundamentals / data-types / Java

```java
public class Main {
    public static void main(String[] args) {
        int age = 25;
        double price = 9.99;
        String name = "Alex";
        boolean active = true;
        System.out.println(name + " " + age);
    }
}
```

Stored codeOutput:

```text
Alex 25
```

Actual stdout (JSON string preserves terminal newlines): `"Alex 25\n"`. Execution: **PASS**; output: **PASS**. [Full record](E03-java.json).

## E04-cpp — fundamentals / constants / C++

```cpp
#include <iostream>

int main() {
    const int MAX_SCORE = 100;
    std::cout << MAX_SCORE;
    return 0;
}
```

Stored codeOutput:

```text
100
```

Actual stdout (JSON string preserves terminal newlines): `"100"`. Execution: **PASS**; output: **PASS**. [Full record](E04-cpp.json).

## E04-js — fundamentals / constants / JavaScript

```js
const MAX_SCORE = 100;
console.log(MAX_SCORE);
```

Stored codeOutput:

```text
100
```

Actual stdout (JSON string preserves terminal newlines): `"100\n"`. Execution: **PASS**; output: **PASS**. [Full record](E04-js.json).

## E04-py — fundamentals / constants / Python

```py
MAX_SCORE = 100
print(MAX_SCORE)
```

Stored codeOutput:

```text
100
```

Actual stdout (JSON string preserves terminal newlines): `"100\n"`. Execution: **PASS**; output: **PASS**. [Full record](E04-py.json).

## E04-java — fundamentals / constants / Java

```java
public class Main {
    public static void main(String[] args) {
        final int MAX_SCORE = 100;
        System.out.println(MAX_SCORE);
    }
}
```

Stored codeOutput:

```text
100
```

Actual stdout (JSON string preserves terminal newlines): `"100\n"`. Execution: **PASS**; output: **PASS**. [Full record](E04-java.json).

## E05-cpp — fundamentals / operators / C++

```cpp
#include <iostream>

int main() {
    int result = 10 + 5;
    std::cout << result;
    return 0;
}
```

Stored codeOutput:

```text
15
```

Actual stdout (JSON string preserves terminal newlines): `"15"`. Execution: **PASS**; output: **PASS**. [Full record](E05-cpp.json).

## E05-js — fundamentals / operators / JavaScript

```js
let result = 10 + 5;
console.log(result);
```

Stored codeOutput:

```text
15
```

Actual stdout (JSON string preserves terminal newlines): `"15\n"`. Execution: **PASS**; output: **PASS**. [Full record](E05-js.json).

## E05-py — fundamentals / operators / Python

```py
result = 10 + 5
print(result)
```

Stored codeOutput:

```text
15
```

Actual stdout (JSON string preserves terminal newlines): `"15\n"`. Execution: **PASS**; output: **PASS**. [Full record](E05-py.json).

## E05-java — fundamentals / operators / Java

```java
public class Main {
    public static void main(String[] args) {
        int result = 10 + 5;
        System.out.println(result);
    }
}
```

Stored codeOutput:

```text
15
```

Actual stdout (JSON string preserves terminal newlines): `"15\n"`. Execution: **PASS**; output: **PASS**. [Full record](E05-java.json).

## E06-cpp — control-flow / if-else / C++

```cpp
#include <iostream>

int main() {
    int age = 20;
    if (age >= 18) {
        std::cout << "Adult";
    } else {
        std::cout << "Minor";
    }
    return 0;
}
```

Stored codeOutput:

```text
Adult
```

Actual stdout (JSON string preserves terminal newlines): `"Adult"`. Execution: **PASS**; output: **PASS**. [Full record](E06-cpp.json).

## E06-js — control-flow / if-else / JavaScript

```js
let age = 20;
if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}
```

Stored codeOutput:

```text
Adult
```

Actual stdout (JSON string preserves terminal newlines): `"Adult\n"`. Execution: **PASS**; output: **PASS**. [Full record](E06-js.json).

## E06-py — control-flow / if-else / Python

```py
age = 20
if age >= 18:
    print("Adult")
else:
    print("Minor")
```

Stored codeOutput:

```text
Adult
```

Actual stdout (JSON string preserves terminal newlines): `"Adult\n"`. Execution: **PASS**; output: **PASS**. [Full record](E06-py.json).

## E06-java — control-flow / if-else / Java

```java
public class Main {
    public static void main(String[] args) {
        int age = 20;
        if (age >= 18) {
            System.out.println("Adult");
        } else {
            System.out.println("Minor");
        }
    }
}
```

Stored codeOutput:

```text
Adult
```

Actual stdout (JSON string preserves terminal newlines): `"Adult\n"`. Execution: **PASS**; output: **PASS**. [Full record](E06-java.json).

## E07-cpp — control-flow / switch-match / C++

```cpp
#include <iostream>

int main() {
    int day = 1;
    switch (day) {
        case 1:
            std::cout << "Monday";
            break;
        default:
            std::cout << "Other day";
    }
    return 0;
}
```

Stored codeOutput:

```text
Monday
```

Actual stdout (JSON string preserves terminal newlines): `"Monday"`. Execution: **PASS**; output: **PASS**. [Full record](E07-cpp.json).

## E07-js — control-flow / switch-match / JavaScript

```js
let day = 1;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    default:
        console.log("Other day");
}
```

Stored codeOutput:

```text
Monday
```

Actual stdout (JSON string preserves terminal newlines): `"Monday\n"`. Execution: **PASS**; output: **PASS**. [Full record](E07-js.json).

## E07-py — control-flow / switch-match / Python

```py
day = 1
match day:
    case 1:
        print("Monday")
    case _:
        print("Other day")
```

Stored codeOutput:

```text
Monday
```

Actual stdout (JSON string preserves terminal newlines): `"Monday\n"`. Execution: **PASS**; output: **PASS**. [Full record](E07-py.json).

## E07-java — control-flow / switch-match / Java

```java
public class Main {
    public static void main(String[] args) {
        int day = 1;
        switch (day) {
            case 1:
                System.out.println("Monday");
                break;
            default:
                System.out.println("Other day");
        }
    }
}
```

Stored codeOutput:

```text
Monday
```

Actual stdout (JSON string preserves terminal newlines): `"Monday\n"`. Execution: **PASS**; output: **PASS**. [Full record](E07-java.json).

## E08-cpp — control-flow / for-loops / C++

```cpp
#include <iostream>

int main() {
    for (int i = 1; i <= 3; i++) {
        std::cout << i << std::endl;
    }
    return 0;
}
```

Stored codeOutput:

```text
1
2
3
```

Actual stdout (JSON string preserves terminal newlines): `"1\n2\n3\n"`. Execution: **PASS**; output: **PASS**. [Full record](E08-cpp.json).

## E08-js — control-flow / for-loops / JavaScript

```js
for (let i = 1; i <= 3; i++) {
    console.log(i);
}
```

Stored codeOutput:

```text
1
2
3
```

Actual stdout (JSON string preserves terminal newlines): `"1\n2\n3\n"`. Execution: **PASS**; output: **PASS**. [Full record](E08-js.json).

## E08-py — control-flow / for-loops / Python

```py
for i in range(1, 4):
    print(i)
```

Stored codeOutput:

```text
1
2
3
```

Actual stdout (JSON string preserves terminal newlines): `"1\n2\n3\n"`. Execution: **PASS**; output: **PASS**. [Full record](E08-py.json).

## E08-java — control-flow / for-loops / Java

```java
public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 3; i++) {
            System.out.println(i);
        }
    }
}
```

Stored codeOutput:

```text
1
2
3
```

Actual stdout (JSON string preserves terminal newlines): `"1\n2\n3\n"`. Execution: **PASS**; output: **PASS**. [Full record](E08-java.json).

## E09-cpp — control-flow / while-loops / C++

```cpp
#include <iostream>

int main() {
    int i = 1;
    while (i <= 3) {
        std::cout << i << std::endl;
        i++;
    }
    return 0;
}
```

Stored codeOutput:

```text
1
2
3
```

Actual stdout (JSON string preserves terminal newlines): `"1\n2\n3\n"`. Execution: **PASS**; output: **PASS**. [Full record](E09-cpp.json).

## E09-js — control-flow / while-loops / JavaScript

```js
let i = 1;
while (i <= 3) {
    console.log(i);
    i++;
}
```

Stored codeOutput:

```text
1
2
3
```

Actual stdout (JSON string preserves terminal newlines): `"1\n2\n3\n"`. Execution: **PASS**; output: **PASS**. [Full record](E09-js.json).

## E09-py — control-flow / while-loops / Python

```py
i = 1
while i <= 3:
    print(i)
    i += 1
```

Stored codeOutput:

```text
1
2
3
```

Actual stdout (JSON string preserves terminal newlines): `"1\n2\n3\n"`. Execution: **PASS**; output: **PASS**. [Full record](E09-py.json).

## E09-java — control-flow / while-loops / Java

```java
public class Main {
    public static void main(String[] args) {
        int i = 1;
        while (i <= 3) {
            System.out.println(i);
            i++;
        }
    }
}
```

Stored codeOutput:

```text
1
2
3
```

Actual stdout (JSON string preserves terminal newlines): `"1\n2\n3\n"`. Execution: **PASS**; output: **PASS**. [Full record](E09-java.json).

## E10-cpp — control-flow / break-continue / C++

```cpp
#include <iostream>

int main() {
    for (int i = 1; i <= 5; i++) {
        if (i == 2) continue;
        if (i == 4) break;
        std::cout << i << std::endl;
    }
    return 0;
}
```

Stored codeOutput:

```text
1
3
```

Actual stdout (JSON string preserves terminal newlines): `"1\n3\n"`. Execution: **PASS**; output: **PASS**. [Full record](E10-cpp.json).

## E10-js — control-flow / break-continue / JavaScript

```js
for (let i = 1; i <= 5; i++) {
    if (i === 2) continue;
    if (i === 4) break;
    console.log(i);
}
```

Stored codeOutput:

```text
1
3
```

Actual stdout (JSON string preserves terminal newlines): `"1\n3\n"`. Execution: **PASS**; output: **PASS**. [Full record](E10-js.json).

## E10-py — control-flow / break-continue / Python

```py
for i in range(1, 6):
    if i == 2:
        continue
    if i == 4:
        break
    print(i)
```

Stored codeOutput:

```text
1
3
```

Actual stdout (JSON string preserves terminal newlines): `"1\n3\n"`. Execution: **PASS**; output: **PASS**. [Full record](E10-py.json).

## E10-java — control-flow / break-continue / Java

```java
public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 5; i++) {
            if (i == 2) continue;
            if (i == 4) break;
            System.out.println(i);
        }
    }
}
```

Stored codeOutput:

```text
1
3
```

Actual stdout (JSON string preserves terminal newlines): `"1\n3\n"`. Execution: **PASS**; output: **PASS**. [Full record](E10-java.json).

## E11-cpp — data-structures / arrays-lists / C++

```cpp
#include <iostream>

int main() {
    int numbers[] = {10, 20, 30};
    for (int number : numbers) {
        std::cout << number << std::endl;
    }
    return 0;
}
```

Stored codeOutput:

```text
10
20
30
```

Actual stdout (JSON string preserves terminal newlines): `"10\n20\n30\n"`. Execution: **PASS**; output: **PASS**. [Full record](E11-cpp.json).

## E11-js — data-structures / arrays-lists / JavaScript

```js
let numbers = [10, 20, 30];
for (let number of numbers) {
    console.log(number);
}
```

Stored codeOutput:

```text
10
20
30
```

Actual stdout (JSON string preserves terminal newlines): `"10\n20\n30\n"`. Execution: **PASS**; output: **PASS**. [Full record](E11-js.json).

## E11-py — data-structures / arrays-lists / Python

```py
numbers = [10, 20, 30]
for number in numbers:
    print(number)
```

Stored codeOutput:

```text
10
20
30
```

Actual stdout (JSON string preserves terminal newlines): `"10\n20\n30\n"`. Execution: **PASS**; output: **PASS**. [Full record](E11-py.json).

## E11-java — data-structures / arrays-lists / Java

```java
public class Main {
    public static void main(String[] args) {
        int[] numbers = {10, 20, 30};
        for (int number : numbers) {
            System.out.println(number);
        }
    }
}
```

Stored codeOutput:

```text
10
20
30
```

Actual stdout (JSON string preserves terminal newlines): `"10\n20\n30\n"`. Execution: **PASS**; output: **PASS**. [Full record](E11-java.json).

## E12-cpp — data-structures / strings / C++

```cpp
#include <iostream>
#include <string>

int main() {
    std::string name = "Alex";
    std::cout << name.length();
    return 0;
}
```

Stored codeOutput:

```text
4
```

Actual stdout (JSON string preserves terminal newlines): `"4"`. Execution: **PASS**; output: **PASS**. [Full record](E12-cpp.json).

## E12-js — data-structures / strings / JavaScript

```js
let name = "Alex";
console.log(name.length);
```

Stored codeOutput:

```text
4
```

Actual stdout (JSON string preserves terminal newlines): `"4\n"`. Execution: **PASS**; output: **PASS**. [Full record](E12-js.json).

## E12-py — data-structures / strings / Python

```py
name = "Alex"
print(len(name))
```

Stored codeOutput:

```text
4
```

Actual stdout (JSON string preserves terminal newlines): `"4\n"`. Execution: **PASS**; output: **PASS**. [Full record](E12-py.json).

## E12-java — data-structures / strings / Java

```java
public class Main {
    public static void main(String[] args) {
        String name = "Alex";
        System.out.println(name.length());
    }
}
```

Stored codeOutput:

```text
4
```

Actual stdout (JSON string preserves terminal newlines): `"4\n"`. Execution: **PASS**; output: **PASS**. [Full record](E12-java.json).

## E13-cpp — data-structures / maps-dictionaries / C++

```cpp
#include <iostream>
#include <map>
#include <string>

int main() {
    std::map<std::string, int> scores;
    scores["Alex"] = 100;
    std::cout << scores["Alex"];
    return 0;
}
```

Stored codeOutput:

```text
100
```

Actual stdout (JSON string preserves terminal newlines): `"100"`. Execution: **PASS**; output: **PASS**. [Full record](E13-cpp.json).

## E13-js — data-structures / maps-dictionaries / JavaScript

```js
const scores = new Map();
scores.set("Alex", 100);
console.log(scores.get("Alex"));
```

Stored codeOutput:

```text
100
```

Actual stdout (JSON string preserves terminal newlines): `"100\n"`. Execution: **PASS**; output: **PASS**. [Full record](E13-js.json).

## E13-py — data-structures / maps-dictionaries / Python

```py
scores = {"Alex": 100}
print(scores["Alex"])
```

Stored codeOutput:

```text
100
```

Actual stdout (JSON string preserves terminal newlines): `"100\n"`. Execution: **PASS**; output: **PASS**. [Full record](E13-py.json).

## E13-java — data-structures / maps-dictionaries / Java

```java
import java.util.HashMap;

public class Main {
    public static void main(String[] args) {
        HashMap<String, Integer> scores = new HashMap<>();
        scores.put("Alex", 100);
        System.out.println(scores.get("Alex"));
    }
}
```

Stored codeOutput:

```text
100
```

Actual stdout (JSON string preserves terminal newlines): `"100\n"`. Execution: **PASS**; output: **PASS**. [Full record](E13-java.json).

## E14-cpp — data-structures / sets / C++

```cpp
#include <iostream>
#include <set>

int main() {
    std::set<int> numbers = {1, 2, 2, 3};
    std::cout << numbers.size();
    return 0;
}
```

Stored codeOutput:

```text
3
```

Actual stdout (JSON string preserves terminal newlines): `"3"`. Execution: **PASS**; output: **PASS**. [Full record](E14-cpp.json).

## E14-js — data-structures / sets / JavaScript

```js
const numbers = new Set([1, 2, 2, 3]);
console.log(numbers.size);
```

Stored codeOutput:

```text
3
```

Actual stdout (JSON string preserves terminal newlines): `"3\n"`. Execution: **PASS**; output: **PASS**. [Full record](E14-js.json).

## E14-py — data-structures / sets / Python

```py
numbers = {1, 2, 2, 3}
print(len(numbers))
```

Stored codeOutput:

```text
3
```

Actual stdout (JSON string preserves terminal newlines): `"3\n"`. Execution: **PASS**; output: **PASS**. [Full record](E14-py.json).

## E14-java — data-structures / sets / Java

```java
import java.util.HashSet;

public class Main {
    public static void main(String[] args) {
        HashSet<Integer> numbers = new HashSet<>();
        numbers.add(1);
        numbers.add(2);
        numbers.add(2);
        numbers.add(3);
        System.out.println(numbers.size());
    }
}
```

Stored codeOutput:

```text
3
```

Actual stdout (JSON string preserves terminal newlines): `"3\n"`. Execution: **PASS**; output: **PASS**. [Full record](E14-java.json).

## E15-cpp — data-structures / accessing-elements / C++

```cpp
#include <iostream>

int main() {
    int numbers[] = {10, 20, 30};
    std::cout << numbers[1];
    return 0;
}
```

Stored codeOutput:

```text
20
```

Actual stdout (JSON string preserves terminal newlines): `"20"`. Execution: **PASS**; output: **PASS**. [Full record](E15-cpp.json).

## E15-js — data-structures / accessing-elements / JavaScript

```js
let numbers = [10, 20, 30];
console.log(numbers[1]);
```

Stored codeOutput:

```text
20
```

Actual stdout (JSON string preserves terminal newlines): `"20\n"`. Execution: **PASS**; output: **PASS**. [Full record](E15-js.json).

## E15-py — data-structures / accessing-elements / Python

```py
numbers = [10, 20, 30]
print(numbers[1])
```

Stored codeOutput:

```text
20
```

Actual stdout (JSON string preserves terminal newlines): `"20\n"`. Execution: **PASS**; output: **PASS**. [Full record](E15-py.json).

## E15-java — data-structures / accessing-elements / Java

```java
public class Main {
    public static void main(String[] args) {
        int[] numbers = {10, 20, 30};
        System.out.println(numbers[1]);
    }
}
```

Stored codeOutput:

```text
20
```

Actual stdout (JSON string preserves terminal newlines): `"20\n"`. Execution: **PASS**; output: **PASS**. [Full record](E15-java.json).

## E16-cpp — functions-oop / functions / C++

```cpp
#include <iostream>

void greet() {
    std::cout << "Hello";
}

int main() {
    greet();
    return 0;
}
```

Stored codeOutput:

```text
Hello
```

Actual stdout (JSON string preserves terminal newlines): `"Hello"`. Execution: **PASS**; output: **PASS**. [Full record](E16-cpp.json).

## E16-js — functions-oop / functions / JavaScript

```js
function greet() {
    console.log("Hello");
}

greet();
```

Stored codeOutput:

```text
Hello
```

Actual stdout (JSON string preserves terminal newlines): `"Hello\n"`. Execution: **PASS**; output: **PASS**. [Full record](E16-js.json).

## E16-py — functions-oop / functions / Python

```py
def greet():
    print("Hello")

greet()
```

Stored codeOutput:

```text
Hello
```

Actual stdout (JSON string preserves terminal newlines): `"Hello\n"`. Execution: **PASS**; output: **PASS**. [Full record](E16-py.json).

## E16-java — functions-oop / functions / Java

```java
public class Main {
    static void greet() {
        System.out.println("Hello");
    }

    public static void main(String[] args) {
        greet();
    }
}
```

Stored codeOutput:

```text
Hello
```

Actual stdout (JSON string preserves terminal newlines): `"Hello\n"`. Execution: **PASS**; output: **PASS**. [Full record](E16-java.json).

## E17-cpp — functions-oop / parameters / C++

```cpp
#include <iostream>
#include <string>

void greet(std::string name) {
    std::cout << "Hello " << name;
}

int main() {
    greet("Alex");
    return 0;
}
```

Stored codeOutput:

```text
Hello Alex
```

Actual stdout (JSON string preserves terminal newlines): `"Hello Alex"`. Execution: **PASS**; output: **PASS**. [Full record](E17-cpp.json).

## E17-js — functions-oop / parameters / JavaScript

```js
function greet(name) {
    console.log("Hello " + name);
}

greet("Alex");
```

Stored codeOutput:

```text
Hello Alex
```

Actual stdout (JSON string preserves terminal newlines): `"Hello Alex\n"`. Execution: **PASS**; output: **PASS**. [Full record](E17-js.json).

## E17-py — functions-oop / parameters / Python

```py
def greet(name):
    print("Hello " + name)

greet("Alex")
```

Stored codeOutput:

```text
Hello Alex
```

Actual stdout (JSON string preserves terminal newlines): `"Hello Alex\n"`. Execution: **PASS**; output: **PASS**. [Full record](E17-py.json).

## E17-java — functions-oop / parameters / Java

```java
public class Main {
    static void greet(String name) {
        System.out.println("Hello " + name);
    }

    public static void main(String[] args) {
        greet("Alex");
    }
}
```

Stored codeOutput:

```text
Hello Alex
```

Actual stdout (JSON string preserves terminal newlines): `"Hello Alex\n"`. Execution: **PASS**; output: **PASS**. [Full record](E17-java.json).

## E18-cpp — functions-oop / return-values / C++

```cpp
#include <iostream>

int add(int a, int b) {
    return a + b;
}

int main() {
    std::cout << add(5, 3);
    return 0;
}
```

Stored codeOutput:

```text
8
```

Actual stdout (JSON string preserves terminal newlines): `"8"`. Execution: **PASS**; output: **PASS**. [Full record](E18-cpp.json).

## E18-js — functions-oop / return-values / JavaScript

```js
function add(a, b) {
    return a + b;
}

console.log(add(5, 3));
```

Stored codeOutput:

```text
8
```

Actual stdout (JSON string preserves terminal newlines): `"8\n"`. Execution: **PASS**; output: **PASS**. [Full record](E18-js.json).

## E18-py — functions-oop / return-values / Python

```py
def add(a, b):
    return a + b

print(add(5, 3))
```

Stored codeOutput:

```text
8
```

Actual stdout (JSON string preserves terminal newlines): `"8\n"`. Execution: **PASS**; output: **PASS**. [Full record](E18-py.json).

## E18-java — functions-oop / return-values / Java

```java
public class Main {
    static int add(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        System.out.println(add(5, 3));
    }
}
```

Stored codeOutput:

```text
8
```

Actual stdout (JSON string preserves terminal newlines): `"8\n"`. Execution: **PASS**; output: **PASS**. [Full record](E18-java.json).

## E19-cpp — functions-oop / classes / C++

```cpp
#include <iostream>

class Dog {
public:
    void bark() {
        std::cout << "Woof";
    }
};

int main() {
    Dog dog;
    dog.bark();
    return 0;
}
```

Stored codeOutput:

```text
Woof
```

Actual stdout (JSON string preserves terminal newlines): `"Woof"`. Execution: **PASS**; output: **PASS**. [Full record](E19-cpp.json).

## E19-js — functions-oop / classes / JavaScript

```js
class Dog {
    bark() {
        console.log("Woof");
    }
}

const dog = new Dog();
dog.bark();
```

Stored codeOutput:

```text
Woof
```

Actual stdout (JSON string preserves terminal newlines): `"Woof\n"`. Execution: **PASS**; output: **PASS**. [Full record](E19-js.json).

## E19-py — functions-oop / classes / Python

```py
class Dog:
    def bark(self):
        print("Woof")

dog = Dog()
dog.bark()
```

Stored codeOutput:

```text
Woof
```

Actual stdout (JSON string preserves terminal newlines): `"Woof\n"`. Execution: **PASS**; output: **PASS**. [Full record](E19-py.json).

## E19-java — functions-oop / classes / Java

```java
class Dog {
    void bark() {
        System.out.println("Woof");
    }
}

public class Main {
    public static void main(String[] args) {
        Dog dog = new Dog();
        dog.bark();
    }
}
```

Stored codeOutput:

```text
Woof
```

Actual stdout (JSON string preserves terminal newlines): `"Woof\n"`. Execution: **PASS**; output: **PASS**. [Full record](E19-java.json).

## E20-cpp — functions-oop / constructors / C++

```cpp
#include <iostream>
#include <string>

class Dog {
public:
    std::string name;

    Dog(std::string dogName) {
        name = dogName;
    }
};

int main() {
    Dog dog("Max");
    std::cout << dog.name;
    return 0;
}
```

Stored codeOutput:

```text
Max
```

Actual stdout (JSON string preserves terminal newlines): `"Max"`. Execution: **PASS**; output: **PASS**. [Full record](E20-cpp.json).

## E20-js — functions-oop / constructors / JavaScript

```js
class Dog {
    constructor(name) {
        this.name = name;
    }
}

const dog = new Dog("Max");
console.log(dog.name);
```

Stored codeOutput:

```text
Max
```

Actual stdout (JSON string preserves terminal newlines): `"Max\n"`. Execution: **PASS**; output: **PASS**. [Full record](E20-js.json).

## E20-py — functions-oop / constructors / Python

```py
class Dog:
    def __init__(self, name):
        self.name = name

dog = Dog("Max")
print(dog.name)
```

Stored codeOutput:

```text
Max
```

Actual stdout (JSON string preserves terminal newlines): `"Max\n"`. Execution: **PASS**; output: **PASS**. [Full record](E20-py.json).

## E20-java — functions-oop / constructors / Java

```java
class Dog {
    String name;

    Dog(String name) {
        this.name = name;
    }
}

public class Main {
    public static void main(String[] args) {
        Dog dog = new Dog("Max");
        System.out.println(dog.name);
    }
}
```

Stored codeOutput:

```text
Max
```

Actual stdout (JSON string preserves terminal newlines): `"Max\n"`. Execution: **PASS**; output: **PASS**. [Full record](E20-java.json).

