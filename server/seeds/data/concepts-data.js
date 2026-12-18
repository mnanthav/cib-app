/*===========================================================================
  File: ./server/seeds/data/concepts-data.js
  -------------------------------------------------------------------------
  Desc: Educational content for CiB's programming concepts.
===========================================================================*/

const conceptsData = [

    //=====================================================================
    // MODULE 1: FUNDAMENTALS
    //=====================================================================

    //------------------------------------------------------- HELLO WORLD

    {
        slug: "hello-world",
        moduleSlug: "fundamentals",
        title: "Hello World",
        order: 1,
        description: "Ah yes, Hello World! The beginning of every programmer's journey (-: Let's get our program to say something back to us!",
        elements: [
            {
                langSlug: "cpp",
                codeInput: '#include <iostream>\n\nint main() {\n    std::cout << "Hello World" << std::endl;\n    return 0;\n}',
                codeOutput: "Hello World",
                codeExplanation: "C++ uses std::cout to display something to the console. Think of << as sending whatever's on its right over to the console!",
                notes: [ 
                    "Don't forget to include the iostream header!",
                    "std::endl moves us onto the next line."
                ]
            },
            {
                langSlug: "js",
                codeInput: 'console.log("Hello World");',
                codeOutput: "Hello World",
                codeExplanation: "JS keeps things pretty simple here! Put whatever you want to display inside console.log() and bam, there it is."
            },
            {
                langSlug: "py",
                codeInput: 'print("Hello World")',
                codeOutput: "Hello World",
                codeExplanation: "A single line of code?! Yep! Just use print() and put whatever you want to display inside the parentheses (':"
            },
            {
                langSlug: "java",
                codeInput: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello World");\n    }\n}',
                codeOutput: "Hello World",
                codeExplanation: "Java's a little more wordy, but don't let that intimidate you! System.out.println() prints our message and moves us onto the next line.",
                notes: [
                    "Save this program in a file named Main.java.",
                    "We'll learn more about classes and methods later!"
                ]
            }
        ]
    },

    //------------------------------------------------------- VARIABLES

    {
        slug: "variables",
        moduleSlug: "fundamentals",
        title: "Variables",
        order: 2,
        description: "Think of variables as little named boxes where we can store stuff and come back to it whenever we need it!",
        elements: [
            {
                langSlug: "cpp",
                codeInput: '#include <iostream>\n\nint main() {\n    int age = 25;\n    std::cout << age;\n    return 0;\n}',
                codeOutput: "25",
                codeExplanation: "We're creating a variable named age and giving it the value 25. The int keyword tells C++ that we're working with whole numbers.",
                notes: [
                    "C++ needs to know what type of data a variable holds."
                ]
            },
            {
                langSlug: "js",
                codeInput: 'let age = 25;\nconsole.log(age);',
                codeOutput: "25",
                codeExplanation: "Using let, we can create a variable and change its value later. Maybe age will become 26 next year, who knows?"
            },
            {
                langSlug: "py",
                codeInput: 'age = 25\nprint(age)',
                codeOutput: "25",
                codeExplanation: "Python doesn't need us to announce the variable's type beforehand. Just give it a name and assign it a value!"
            },
            {
                langSlug: "java",
                codeInput: 'public class Main {\n    public static void main(String[] args) {\n        int age = 25;\n        System.out.println(age);\n    }\n}',
                codeOutput: "25",
                codeExplanation: "Pretty similar to C++, huh? We declare age as an int, assign it a value, and print it whenever we need it."
            }
        ]
    },

    //------------------------------------------------------- DATA TYPES

    {
        slug: "data-types",
        moduleSlug: "fundamentals",
        title: "Data Types",
        order: 3,
        description: "Numbers, words, true, false... our programs deal with all kinds of stuff! Data types help us understand what kind of data we're working with.",
        elements: [
            {
                langSlug: "cpp",
                codeInput: '#include <iostream>\n#include <string>\n\nint main() {\n    int age = 25;\n    double price = 9.99;\n    std::string name = "Alex";\n    bool active = true;\n    std::cout << name << " " << age;\n    return 0;\n}',
                codeOutput: "Alex 25",
                codeExplanation: "int is for whole numbers, double is for decimal numbers, string is for text, and bool is for true or false values. Each type has its own job!",
                notes: [
                    "std::string comes from the string header.",
                    "These aren't the only data types C++ has to offer."
                ]
            },
            {
                langSlug: "js",
                codeInput: 'let age = 25;\nlet price = 9.99;\nlet name = "Alex";\nlet active = true;\nconsole.log(name + " " + age);',
                codeOutput: "Alex 25",
                codeExplanation: "Notice how we used let for everything? JS determines the types of our values at runtime. Both 25 and 9.99 are Number values in this example!",
                notes: [
                    "JavaScript is dynamically typed."
                ]
            },
            {
                langSlug: "py",
                codeInput: 'age = 25\nprice = 9.99\nname = "Alex"\nactive = True\nprint(name, age)',
                codeOutput: "Alex 25",
                codeExplanation: "Python figures out the types of these values for us. Here we have an int, float, str, and bool! Notice the capital T in True?",
                notes: [
                    "Python's True and False keywords are case-sensitive."
                ]
            },
            {
                langSlug: "java",
                codeInput: 'public class Main {\n    public static void main(String[] args) {\n        int age = 25;\n        double price = 9.99;\n        String name = "Alex";\n        boolean active = true;\n        System.out.println(name + " " + age);\n    }\n}',
                codeOutput: "Alex 25",
                codeExplanation: "Java wants to know what kind of data each variable will hold. Notice how Java uses String instead of string, and boolean instead of bool?"
            }
        ]
    },

    //------------------------------------------------------- CONSTANTS

    {
        slug: "constants",
        moduleSlug: "fundamentals",
        title: "Constants",
        order: 4,
        description: "Sometimes we have values that really shouldn't change. Constants help us keep those values consistent throughout our program!",
        elements: [
            {
                langSlug: "cpp",
                codeInput: '#include <iostream>\n\nint main() {\n    const int MAX_SCORE = 100;\n    std::cout << MAX_SCORE;\n    return 0;\n}',
                codeOutput: "100",
                codeExplanation: "Adding const tells C++ that MAX_SCORE shouldn't be modified after it's initialized. Try assigning it a different value and C++ won't be too happy with you."
            },
            {
                langSlug: "js",
                codeInput: 'const MAX_SCORE = 100;\nconsole.log(MAX_SCORE);',
                codeOutput: "100",
                codeExplanation: "Remember let from variables? const is similar, except we can't reassign its value after declaring it.",
                notes: [
                    "Properties inside objects declared with const can still be changed."
                ]
            },
            {
                langSlug: "py",
                codeInput: 'MAX_SCORE = 100\nprint(MAX_SCORE)',
                codeOutput: "100",
                codeExplanation: "Python doesn't have a dedicated constant keyword. Instead, we typically use uppercase names to let other programmers know that a value shouldn't be changed.",
                notes: [
                    "Python won't actually stop you from reassigning MAX_SCORE."
                ]
            },
            {
                langSlug: "java",
                codeInput: 'public class Main {\n    public static void main(String[] args) {\n        final int MAX_SCORE = 100;\n        System.out.println(MAX_SCORE);\n    }\n}',
                codeOutput: "100",
                codeExplanation: "Instead of const, Java uses final to tell us that a variable can't be reassigned. Different keyword, similar idea!"
            }
        ]
    },

    //------------------------------------------------------- OPERATORS

    {
        slug: "operators",
        moduleSlug: "fundamentals",
        title: "Operators",
        order: 5,
        description: "Need to do some math, compare values, or check whether something is true? Operators are here to help us do all that!",
        elements: [
            {
                langSlug: "cpp",
                codeInput: '#include <iostream>\n\nint main() {\n    int result = 10 + 5;\n    std::cout << result;\n    return 0;\n}',
                codeOutput: "15",
                codeExplanation: "Nothing too crazy here! The + operator adds 10 and 5 together, and we store the result in a variable."
            },
            {
                langSlug: "js",
                codeInput: 'let result = 10 + 5;\nconsole.log(result);',
                codeOutput: "15",
                codeExplanation: "JS uses + for addition too! Since both values are numbers, we get 15.",
                notes: [
                    "If we're working with strings, + can join them together instead."
                ]
            },
            {
                langSlug: "py",
                codeInput: 'result = 10 + 5\nprint(result)',
                codeOutput: "15",
                codeExplanation: "Python adds the two numbers together before assigning the result to our variable. Pretty straightforward, right?"
            },
            {
                langSlug: "java",
                codeInput: 'public class Main {\n    public static void main(String[] args) {\n        int result = 10 + 5;\n        System.out.println(result);\n    }\n}',
                codeOutput: "15",
                codeExplanation: "Java adds our two integers together and stores the answer in result. You're probably starting to notice some similarities between these languages!"
            }
        ]
    },

    //=====================================================================
    // MODULE 2: CONTROL FLOW
    //=====================================================================

    //------------------------------------------------------- IF / ELSE

    {
        slug: "if-else",
        moduleSlug: "control-flow",
        title: "If / Else",
        order: 1,
        description: "Our programs need to make decisions too! If something is true, do this. Otherwise, do something else. That's the idea behind if and else!",
        elements: [
            {
                langSlug: "cpp",
                codeInput: '#include <iostream>\n\nint main() {\n    int age = 20;\n    if (age >= 18) {\n        std::cout << "Adult";\n    } else {\n        std::cout << "Minor";\n    }\n    return 0;\n}',
                codeOutput: "Adult",
                codeExplanation: "We're asking C++ whether age is at least 18. Since 20 is greater than 18, the first block runs and the else block gets skipped."
            },
            {
                langSlug: "js",
                codeInput: 'let age = 20;\nif (age >= 18) {\n    console.log("Adult");\n} else {\n    console.log("Minor");\n}',
                codeOutput: "Adult",
                codeExplanation: "If our condition is true, JS runs the first block. Otherwise, it runs the else block. Only one of these two blocks will execute!"
            },
            {
                langSlug: "py",
                codeInput: 'age = 20\nif age >= 18:\n    print("Adult")\nelse:\n    print("Minor")',
                codeOutput: "Adult",
                codeExplanation: "Notice what's missing? No curly braces! Python uses indentation to figure out which lines belong to each block.",
                notes: [
                    "Need more conditions? Python uses elif instead of else if."
                ]
            },
            {
                langSlug: "java",
                codeInput: 'public class Main {\n    public static void main(String[] args) {\n        int age = 20;\n        if (age >= 18) {\n            System.out.println("Adult");\n        } else {\n            System.out.println("Minor");\n        }\n    }\n}',
                codeOutput: "Adult",
                codeExplanation: "Java checks the condition inside our parentheses and decides which block to execute. Looks a lot like C++ and JS, doesn't it?"
            }
        ]
    },

    //------------------------------------------------------- SWITCH / MATCH

    {
        slug: "switch-match",
        moduleSlug: "control-flow",
        title: "Switch / Match",
        order: 2,
        description: "What if we have a bunch of possible choices? Instead of writing if and else over and over again, we can make our program pick between different cases!",
        elements: [
            {
                langSlug: "cpp",
                codeInput: '#include <iostream>\n\nint main() {\n    int day = 1;\n    switch (day) {\n        case 1:\n            std::cout << "Monday";\n            break;\n        default:\n            std::cout << "Other day";\n    }\n    return 0;\n}',
                codeOutput: "Monday",
                codeExplanation: "Our switch looks at the value of day and finds a matching case. Since day is 1, we get Monday. The default case is our backup plan!",
                notes: [
                    "Don't forget break if you don't want execution to fall through into the next case."
                ]
            },
            {
                langSlug: "js",
                codeInput: 'let day = 1;\nswitch (day) {\n    case 1:\n        console.log("Monday");\n        break;\n    default:\n        console.log("Other day");\n}',
                codeOutput: "Monday",
                codeExplanation: "JS looks through our cases for a match. Once it finds case 1, it prints Monday and break gets us out of the switch."
            },
            {
                langSlug: "py",
                codeInput: 'day = 1\nmatch day:\n    case 1:\n        print("Monday")\n    case _:\n        print("Other day")',
                codeOutput: "Monday",
                codeExplanation: "Python has something called match! It compares a value against patterns, and the underscore acts as our backup case.",
                notes: [
                    "Requires Python 3.10 or newer.",
                    "Unlike traditional switch statements, match doesn't require break between cases."
                ]
            },
            {
                langSlug: "java",
                codeInput: 'public class Main {\n    public static void main(String[] args) {\n        int day = 1;\n        switch (day) {\n            case 1:\n                System.out.println("Monday");\n                break;\n            default:\n                System.out.println("Other day");\n        }\n    }\n}',
                codeOutput: "Monday",
                codeExplanation: "Java's traditional switch works similarly to C++. Find the matching case, execute its code, and use break when we're done."
            }
        ]
    },

    //------------------------------------------------------- FOR LOOPS

    {
        slug: "for-loops",
        moduleSlug: "control-flow",
        title: "For Loops",
        order: 3,
        description: "Imagine having to write the same line of code 100 times... yeah, no thanks. For loops let us repeat our code without all that extra work!",
        elements: [
            {
                langSlug: "cpp",
                codeInput: '#include <iostream>\n\nint main() {\n    for (int i = 1; i <= 3; i++) {\n        std::cout << i << std::endl;\n    }\n    return 0;\n}',
                codeOutput: "1\n2\n3",
                codeExplanation: "We start i at 1, keep looping while i is less than or equal to 3, and increase i after each iteration. Once the condition becomes false, we're done!"
            },
            {
                langSlug: "js",
                codeInput: 'for (let i = 1; i <= 3; i++) {\n    console.log(i);\n}',
                codeOutput: "1\n2\n3",
                codeExplanation: "Our loop prints i, increases it by 1, and repeats until the condition becomes false. No need to write three separate console.log() statements!"
            },
            {
                langSlug: "py",
                codeInput: 'for i in range(1, 4):\n    print(i)',
                codeOutput: "1\n2\n3",
                codeExplanation: "Python lets us loop through a range of numbers! range(1, 4) gives us 1, 2, and 3, one at a time.",
                notes: [
                    "Psssst, the ending number in range() isn't included!"
                ]
            },
            {
                langSlug: "java",
                codeInput: 'public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 3; i++) {\n            System.out.println(i);\n        }\n    }\n}',
                codeOutput: "1\n2\n3",
                codeExplanation: "Just like C++, Java's traditional for loop tells us where to start, when to stop, and how to move towards that stopping point."
            }
        ]
    },

    //------------------------------------------------------- WHILE LOOPS

    {
        slug: "while-loops",
        moduleSlug: "control-flow",
        title: "While Loops",
        order: 4,
        description: "Sometimes we don't know exactly how many times we need to repeat something. A while loop keeps going for as long as its condition is true!",
        elements: [
            {
                langSlug: "cpp",
                codeInput: '#include <iostream>\n\nint main() {\n    int i = 1;\n    while (i <= 3) {\n        std::cout << i << std::endl;\n        i++;\n    }\n    return 0;\n}',
                codeOutput: "1\n2\n3",
                codeExplanation: "While i is less than or equal to 3, we print it and increase it by 1. Eventually i becomes 4, and the loop stops.",
                notes: [
                    "Make sure something can make your condition false, or you might create an infinite loop!"
                ]
            },
            {
                langSlug: "js",
                codeInput: 'let i = 1;\nwhile (i <= 3) {\n    console.log(i);\n    i++;\n}',
                codeOutput: "1\n2\n3",
                codeExplanation: "This does the same thing as our previous for loop! The difference is that we manage the starting value and increment separately."
            },
            {
                langSlug: "py",
                codeInput: 'i = 1\nwhile i <= 3:\n    print(i)\n    i += 1',
                codeOutput: "1\n2\n3",
                codeExplanation: "Python keeps running everything inside the indented block while our condition is true.",
                notes: [
                    "Python doesn't have an increment operator like i++, so we use i += 1."
                ]
            },
            {
                langSlug: "java",
                codeInput: 'public class Main {\n    public static void main(String[] args) {\n        int i = 1;\n        while (i <= 3) {\n            System.out.println(i);\n            i++;\n        }\n    }\n}',
                codeOutput: "1\n2\n3",
                codeExplanation: "Java checks our condition before every iteration. As soon as it becomes false, we move on with the rest of our program!"
            }
        ]
    },

    //------------------------------------------------------- BREAK / CONTINUE

    {
        slug: "break-continue",
        moduleSlug: "control-flow",
        title: "Break / Continue",
        order: 5,
        description: "What if we wanna skip something in a loop or stop looping altogether? Meet our two little friends, break and continue!",
        elements: [
            {
                langSlug: "cpp",
                codeInput: '#include <iostream>\n\nint main() {\n    for (int i = 1; i <= 5; i++) {\n        if (i == 2) continue;\n        if (i == 4) break;\n        std::cout << i << std::endl;\n    }\n    return 0;\n}',
                codeOutput: "1\n3",
                codeExplanation: "continue skips printing 2, while break completely stops our loop when we reach 4. That's why we only see 1 and 3!"
            },
            {
                langSlug: "js",
                codeInput: 'for (let i = 1; i <= 5; i++) {\n    if (i === 2) continue;\n    if (i === 4) break;\n    console.log(i);\n}',
                codeOutput: "1\n3",
                codeExplanation: "Think of continue as saying 'next please' and break as saying 'alright, we're done here'."
            },
            {
                langSlug: "py",
                codeInput: 'for i in range(1, 6):\n    if i == 2:\n        continue\n    if i == 4:\n        break\n    print(i)',
                codeOutput: "1\n3",
                codeExplanation: "Python skips the rest of the iteration when i is 2. When i reaches 4, break gets us out of the loop completely."
            },
            {
                langSlug: "java",
                codeInput: 'public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 5; i++) {\n            if (i == 2) continue;\n            if (i == 4) break;\n            System.out.println(i);\n        }\n    }\n}',
                codeOutput: "1\n3",
                codeExplanation: "Same keywords, same idea! Continue skips the current iteration, while break ends the loop."
            }
        ]
    },

    //=====================================================================
    // MODULE 3: DATA STRUCTURES
    //=====================================================================

    //------------------------------------------------------- ARRAYS / LISTS

    {
        slug: "arrays-lists",
        moduleSlug: "data-structures",
        title: "Arrays / Lists",
        order: 1,
        description: "Remember our little variable boxes? What if we need to store a whole bunch of values together? That's where arrays and lists come in!",
        elements: [
            {
                langSlug: "cpp",
                codeInput: '#include <iostream>\n\nint main() {\n    int numbers[] = {10, 20, 30};\n    for (int number : numbers) {\n        std::cout << number << std::endl;\n    }\n    return 0;\n}',
                codeOutput: "10\n20\n30",
                codeExplanation: "Instead of making three separate variables, we're storing three integers inside one array! Our loop goes through each number and prints it.",
                notes: [
                    "Built-in C++ arrays have a fixed size.",
                    "Need something resizable? Look into std::vector!"
                ]
            },
            {
                langSlug: "js",
                codeInput: 'let numbers = [10, 20, 30];\nfor (let number of numbers) {\n    console.log(number);\n}',
                codeOutput: "10\n20\n30",
                codeExplanation: "JS lets us create an array using square brackets. We can then use a for...of loop to visit each value without manually keeping track of its position!"
            },
            {
                langSlug: "py",
                codeInput: 'numbers = [10, 20, 30]\nfor number in numbers:\n    print(number)',
                codeOutput: "10\n20\n30",
                codeExplanation: "Python calls this a list. We can store multiple values together and easily loop through them using for...in."
            },
            {
                langSlug: "java",
                codeInput: 'public class Main {\n    public static void main(String[] args) {\n        int[] numbers = {10, 20, 30};\n        for (int number : numbers) {\n            System.out.println(number);\n        }\n    }\n}',
                codeOutput: "10\n20\n30",
                codeExplanation: "The [] after int tells Java that we're making an array of integers. Our enhanced for loop visits each element for us.",
                notes: [
                    "Java arrays have a fixed size.",
                    "ArrayList is a great option when you need a resizable collection."
                ]
            }
        ]
    },

    //------------------------------------------------------- STRINGS

    {
        slug: "strings",
        moduleSlug: "data-structures",
        title: "Strings",
        order: 2,
        description: "Names, messages, usernames, and even everything CiB is saying right now! Strings allow our programs to work with text.",
        elements: [
            {
                langSlug: "cpp",
                codeInput: '#include <iostream>\n#include <string>\n\nint main() {\n    std::string name = "Alex";\n    std::cout << name.length();\n    return 0;\n}',
                codeOutput: "4",
                codeExplanation: "We store Alex inside a string and call length() to see how long it is. Since our example contains four letters, we get 4!"
            },
            {
                langSlug: "js",
                codeInput: 'let name = "Alex";\nconsole.log(name.length);',
                codeOutput: "4",
                codeExplanation: "JS gives us a handy length property to check the length of a string. Notice that we're not using parentheses this time!",
                notes: [
                    "length is a property in JavaScript, not a method."
                ]
            },
            {
                langSlug: "py",
                codeInput: 'name = "Alex"\nprint(len(name))',
                codeOutput: "4",
                codeExplanation: "Instead of using name.length, Python has a built-in function called len(). Give it our string and it'll tell us its length!"
            },
            {
                langSlug: "java",
                codeInput: 'public class Main {\n    public static void main(String[] args) {\n        String name = "Alex";\n        System.out.println(name.length());\n    }\n}',
                codeOutput: "4",
                codeExplanation: "Java uses the String class for text. Just like our C++ example, length() gives us the length of the string."
            }
        ]
    },

    //------------------------------------------------------- MAPS / DICTIONARIES

    {
        slug: "maps-dictionaries",
        moduleSlug: "data-structures",
        title: "Maps / Dictionaries",
        order: 3,
        description: "Imagine looking up a friend's name to find their phone number. Maps and dictionaries work kinda like that! We use a key to find its associated value.",
        elements: [
            {
                langSlug: "cpp",
                codeInput: '#include <iostream>\n#include <map>\n#include <string>\n\nint main() {\n    std::map<std::string, int> scores;\n    scores["Alex"] = 100;\n    std::cout << scores["Alex"];\n    return 0;\n}',
                codeOutput: "100",
                codeExplanation: "Our map connects names to scores. Alex is the key, and 100 is its associated value. Whenever we look up Alex, we can retrieve that score!"
            },
            {
                langSlug: "js",
                codeInput: 'const scores = new Map();\nscores.set("Alex", 100);\nconsole.log(scores.get("Alex"));',
                codeOutput: "100",
                codeExplanation: "JS gives us Map! We use set() to associate a key with a value and get() whenever we wanna look up that value."
            },
            {
                langSlug: "py",
                codeInput: 'scores = {"Alex": 100}\nprint(scores["Alex"])',
                codeOutput: "100",
                codeExplanation: "Python calls this a dictionary. The value before the colon is our key, and the value after it is what we're storing."
            },
            {
                langSlug: "java",
                codeInput: 'import java.util.HashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        HashMap<String, Integer> scores = new HashMap<>();\n        scores.put("Alex", 100);\n        System.out.println(scores.get("Alex"));\n    }\n}',
                codeOutput: "100",
                codeExplanation: "Java's HashMap lets us associate keys with values. We put() Alex's score into the map and get() it back whenever we need it!"
            }
        ]
    },

    //------------------------------------------------------- SETS

    {
        slug: "sets",
        moduleSlug: "data-structures",
        title: "Sets",
        order: 4,
        description: "Ever need to remove duplicates from a collection? Sets are perfect for storing values when we only care about having one of each!",
        elements: [
            {
                langSlug: "cpp",
                codeInput: '#include <iostream>\n#include <set>\n\nint main() {\n    std::set<int> numbers = {1, 2, 2, 3};\n    std::cout << numbers.size();\n    return 0;\n}',
                codeOutput: "3",
                codeExplanation: "We tried putting four numbers into our set, but 2 appears twice! Since sets only store unique values, we end up with three elements."
            },
            {
                langSlug: "js",
                codeInput: 'const numbers = new Set([1, 2, 2, 3]);\nconsole.log(numbers.size);',
                codeOutput: "3",
                codeExplanation: "We can give JS an array when creating a new Set, and it'll take care of the duplicates for us. Pretty convenient, huh?"
            },
            {
                langSlug: "py",
                codeInput: 'numbers = {1, 2, 2, 3}\nprint(len(numbers))',
                codeOutput: "3",
                codeExplanation: "Python uses curly braces here to create a set. Even though we included 2 twice, it only gets stored once!"
            },
            {
                langSlug: "java",
                codeInput: 'import java.util.HashSet;\n\npublic class Main {\n    public static void main(String[] args) {\n        HashSet<Integer> numbers = new HashSet<>();\n        numbers.add(1);\n        numbers.add(2);\n        numbers.add(2);\n        numbers.add(3);\n        System.out.println(numbers.size());\n    }\n}',
                codeOutput: "3",
                codeExplanation: "Java's HashSet ignores duplicate elements. Adding 2 a second time doesn't increase the size of our set."
            }
        ]
    },

    //------------------------------------------------------- ACCESSING ELEMENTS

    {
        slug: "accessing-elements",
        moduleSlug: "data-structures",
        title: "Accessing Elements",
        order: 5,
        description: "We've learned how to store a bunch of values together, but how do we grab a specific one? Let's talk about indexing!",
        elements: [
            {
                langSlug: "cpp",
                codeInput: '#include <iostream>\n\nint main() {\n    int numbers[] = {10, 20, 30};\n    std::cout << numbers[1];\n    return 0;\n}',
                codeOutput: "20",
                codeExplanation: "Wait, why did we get 20 instead of 10? Arrays start counting from 0! That means index 1 is actually our second element.",
                notes: [
                    "Be careful not to access an index outside the array."
                ]
            },
            {
                langSlug: "js",
                codeInput: 'let numbers = [10, 20, 30];\nconsole.log(numbers[1]);',
                codeOutput: "20",
                codeExplanation: "JS arrays also start counting from zero. numbers[0] gives us 10, and numbers[1] gives us 20!"
            },
            {
                langSlug: "py",
                codeInput: 'numbers = [10, 20, 30]\nprint(numbers[1])',
                codeOutput: "20",
                codeExplanation: "Python lists use zero-based indexing too! Here's something cool though: Python also lets us use negative indices to count backwards from the end.",
                notes: [
                    "Try numbers[-1] to get the last element!"
                ]
            },
            {
                langSlug: "java",
                codeInput: 'public class Main {\n    public static void main(String[] args) {\n        int[] numbers = {10, 20, 30};\n        System.out.println(numbers[1]);\n    }\n}',
                codeOutput: "20",
                codeExplanation: "Java follows the same zero-based indexing rule. Once you get used to counting from zero, accessing elements becomes second nature!"
            }
        ]
    },

    //=====================================================================
    // MODULE 4: FUNCTIONS & OOP
    //=====================================================================

    //------------------------------------------------------- FUNCTIONS

    {
        slug: "functions",
        moduleSlug: "functions-oop",
        title: "Functions",
        order: 1,
        description: "Why rewrite the same code when we can give it a name and reuse it whenever we want? That's exactly what functions allow us to do!",
        elements: [
            {
                langSlug: "cpp",
                codeInput: '#include <iostream>\n\nvoid greet() {\n    std::cout << "Hello";\n}\n\nint main() {\n    greet();\n    return 0;\n}',
                codeOutput: "Hello",
                codeExplanation: "We've created a function called greet(). Whenever we call it, the code inside executes! The void keyword tells us that this function doesn't return a value."
            },
            {
                langSlug: "js",
                codeInput: 'function greet() {\n    console.log("Hello");\n}\n\ngreet();',
                codeOutput: "Hello",
                codeExplanation: "JS lets us define a reusable block of code using the function keyword. Whenever we wanna say hello, we can just call greet()!"
            },
            {
                langSlug: "py",
                codeInput: 'def greet():\n    print("Hello")\n\ngreet()',
                codeOutput: "Hello",
                codeExplanation: "Python uses def, short for define, to create functions. Calling greet() executes whatever we've put inside its indented block."
            },
            {
                langSlug: "java",
                codeInput: 'public class Main {\n    static void greet() {\n        System.out.println("Hello");\n    }\n\n    public static void main(String[] args) {\n        greet();\n    }\n}',
                codeOutput: "Hello",
                codeExplanation: "Java's functions belong to classes, so we usually call them methods. Making greet() static allows us to call it here without creating an object first."
            }
        ]
    },

    //------------------------------------------------------- PARAMETERS

    {
        slug: "parameters",
        moduleSlug: "functions-oop",
        title: "Parameters",
        order: 2,
        description: "Our functions are reusable now, but wouldn't it be nice if we could give them different information each time? Parameters let us do just that!",
        elements: [
            {
                langSlug: "cpp",
                codeInput: '#include <iostream>\n#include <string>\n\nvoid greet(std::string name) {\n    std::cout << "Hello " << name;\n}\n\nint main() {\n    greet("Alex");\n    return 0;\n}',
                codeOutput: "Hello Alex",
                codeExplanation: "name is our parameter, and Alex is the argument we're passing into it. Try changing Alex to your own name and see what happens!"
            },
            {
                langSlug: "js",
                codeInput: 'function greet(name) {\n    console.log("Hello " + name);\n}\n\ngreet("Alex");',
                codeOutput: "Hello Alex",
                codeExplanation: "Instead of always saying the same thing, greet() can now receive someone's name and use it to create a personalized message."
            },
            {
                langSlug: "py",
                codeInput: 'def greet(name):\n    print("Hello " + name)\n\ngreet("Alex")',
                codeOutput: "Hello Alex",
                codeExplanation: "We put our parameter inside the function's parentheses. When we call greet(), the argument we provide becomes available through name!"
            },
            {
                langSlug: "java",
                codeInput: 'public class Main {\n    static void greet(String name) {\n        System.out.println("Hello " + name);\n    }\n\n    public static void main(String[] args) {\n        greet("Alex");\n    }\n}',
                codeOutput: "Hello Alex",
                codeExplanation: "Just like C++, Java wants us to specify our parameter's type. Here we're telling greet() that it should receive a String."
            }
        ]
    },

    //------------------------------------------------------- RETURN VALUES

    {
        slug: "return-values",
        moduleSlug: "functions-oop",
        title: "Return Values",
        order: 3,
        description: "Functions can do more than just print stuff! They can also give us a result that we can store, reuse, or pass somewhere else in our program.",
        elements: [
            {
                langSlug: "cpp",
                codeInput: '#include <iostream>\n\nint add(int a, int b) {\n    return a + b;\n}\n\nint main() {\n    std::cout << add(5, 3);\n    return 0;\n}',
                codeOutput: "8",
                codeExplanation: "Notice that add() starts with int instead of void? That's because we're expecting it to return an integer. return sends the answer back to wherever we called the function!"
            },
            {
                langSlug: "js",
                codeInput: 'function add(a, b) {\n    return a + b;\n}\n\nconsole.log(add(5, 3));',
                codeOutput: "8",
                codeExplanation: "Our function adds two numbers and hands the answer back to us. We can then print that answer or store it inside another variable!"
            },
            {
                langSlug: "py",
                codeInput: 'def add(a, b):\n    return a + b\n\nprint(add(5, 3))',
                codeOutput: "8",
                codeExplanation: "Python's return keyword sends the calculated value back to whoever called the function. Returning a value isn't the same thing as printing it!"
            },
            {
                langSlug: "java",
                codeInput: 'public class Main {\n    static int add(int a, int b) {\n        return a + b;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(add(5, 3));\n    }\n}',
                codeOutput: "8",
                codeExplanation: "We've told Java that add() will return an integer. The method does its calculation, returns 8, and we print the result."
            }
        ]
    },

    //------------------------------------------------------- CLASSES

    {
        slug: "classes",
        moduleSlug: "functions-oop",
        title: "Classes",
        order: 4,
        description: "Think of a class as a blueprint! If we're making a game with 100 dogs, we don't wanna code every dog from scratch, right? Let's make a Dog class instead (;",
        elements: [
            {
                langSlug: "cpp",
                codeInput: '#include <iostream>\n\nclass Dog {\npublic:\n    void bark() {\n        std::cout << "Woof";\n    }\n};\n\nint main() {\n    Dog dog;\n    dog.bark();\n    return 0;\n}',
                codeOutput: "Woof",
                codeExplanation: "Our Dog class describes what a dog can do. Once we create a Dog object, we can call its bark() method. Congrats, we've made a virtual dog!",
                notes: [
                    "public allows us to access bark() from outside the class.",
                    "Don't forget the semicolon after the class definition!"
                ]
            },
            {
                langSlug: "js",
                codeInput: 'class Dog {\n    bark() {\n        console.log("Woof");\n    }\n}\n\nconst dog = new Dog();\ndog.bark();',
                codeOutput: "Woof",
                codeExplanation: "We define what our Dog class can do, then use new to create an actual dog from that blueprint. Calling dog.bark() makes it bark!"
            },
            {
                langSlug: "py",
                codeInput: 'class Dog:\n    def bark(self):\n        print("Woof")\n\ndog = Dog()\ndog.bark()',
                codeOutput: "Woof",
                codeExplanation: "Python creates our dog when we call Dog(). The self parameter lets the method refer to the specific object that's calling it.",
                notes: [
                    "Python automatically passes the object as self when we call dog.bark()."
                ]
            },
            {
                langSlug: "java",
                codeInput: 'class Dog {\n    void bark() {\n        System.out.println("Woof");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Dog dog = new Dog();\n        dog.bark();\n    }\n}',
                codeOutput: "Woof",
                codeExplanation: "Our Dog class defines the behavior, and new Dog() creates an instance of that class. We can now make as many dogs as our heart desires!"
            }
        ]
    },

    //------------------------------------------------------- CONSTRUCTORS

    {
        slug: "constructors",
        moduleSlug: "functions-oop",
        title: "Constructors",
        order: 5,
        description: "Our dogs can bark now, but they deserve their own names too! Constructors help us set up an object's starting information when we create it.",
        elements: [
            {
                langSlug: "cpp",
                codeInput: '#include <iostream>\n#include <string>\n\nclass Dog {\npublic:\n    std::string name;\n\n    Dog(std::string dogName) {\n        name = dogName;\n    }\n};\n\nint main() {\n    Dog dog("Max");\n    std::cout << dog.name;\n    return 0;\n}',
                codeOutput: "Max",
                codeExplanation: "Notice how our constructor has the same name as the class? When we create a Dog, its constructor receives a name and stores it inside the object."
            },
            {
                langSlug: "js",
                codeInput: 'class Dog {\n    constructor(name) {\n        this.name = name;\n    }\n}\n\nconst dog = new Dog("Max");\nconsole.log(dog.name);',
                codeOutput: "Max",
                codeExplanation: "JS has a special constructor method that runs when we use new. this.name refers to the property belonging to our specific dog."
            },
            {
                langSlug: "py",
                codeInput: 'class Dog:\n    def __init__(self, name):\n        self.name = name\n\ndog = Dog("Max")\nprint(dog.name)',
                codeOutput: "Max",
                codeExplanation: "Python uses __init__() to set up an object after it's created. We give our dog a name and store it using self.name. Welcome to the family, Max!"
            },
            {
                langSlug: "java",
                codeInput: 'class Dog {\n    String name;\n\n    Dog(String name) {\n        this.name = name;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Dog dog = new Dog("Max");\n        System.out.println(dog.name);\n    }\n}',
                codeOutput: "Max",
                codeExplanation: "Java's constructor shares the class name, just like C++. this.name refers to the object's property, while name refers to the parameter we received."
            }
        ]
    }

];

//======================================================================================
//---------------------------------------------------------------------- [EXPORT MODULE]

module.exports = conceptsData;