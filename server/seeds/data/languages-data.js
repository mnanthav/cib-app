/*===========================================================================
  File: ./server/seeds/data/languages-data.js
  -------------------------------------------------------------------------
  Desc: Seed data for programming languages collection
  -------------------------------------------------------------------------
  Packages: 
===========================================================================*/
/*
    {
        slug: "",
        name: "",
        officialUrl: "",
        creators: [
            { name: "", refUrl: "" },
        ],
        year: null,
        desc: 
            ``,
        typing: { sys: "", enforce: "" },
        memory: { model: "", gc:  },
        compilation: "",
        learnCurve: "",
        paradigms: [
            { title: "", desc: "" },
        ],
        useCases: [
            { title: "", desc: "" },
        ],
        features: [
            { title: "", desc: "" },
        ],
        highlights: [
            { title: "", desc: "" },
        ],
        tags: [
            { label: "" },
        ]
    },
*/
//------------------------------------------------------------- LANGUAGES DATA
const languagesData = [
    //----------------------------------------------------------------------------------------- C++
    {
        slug: "cpp",
        name: "C++",
        officialUrl: "https://isocpp.org/",
        creators: [
            { name: "Bjarne Stroustrup", refUrl: "https://www.stroustrup.com/" },
        ],
        year: 1985,
        desc: 
            `A fast and powerful language that gives you a lot of control. 
            Commonly used for games, engines, and systems where performance really matters. 
            If you want low-level power with high-level features, C++ is the move.`,
        typing: { sys: "Static", enforce: "Strong" },
        memory: { model: "Manual", gc: false },
        compilation: "Compiled",
        learnCurve: "Hard",
        paradigms: [
            { title: "Procedural", desc: "" },
            { title: "Object-Oriented", desc: "" },
            { title: "Generic", desc: "" },
            { title: "Functional", desc: "" },
            { title: "Imperative", desc: "" },
        ],
        useCases: [
            { title: "Game Development", desc: "Used in engines like Unreal Engine for real-time, performance-heavy games." },
            { title: "System Programming", desc: "Ideal for operating systems, drivers, and low-level hardware access." },
            { title: "Embedded Systems", desc: "Used in IoT devices, robotics, and hardware-level software." },
            { title: "High-Frequency Finance", desc: "Popular in trading systems requiring speed and precision." },
        ],
        features: [
            { title: "Multi-Paradigm", desc: "Lets you code in different styles depending on what you need." },
            { title: "Manual Memory Control", desc: "Gives developers fine control over memory using pointers and allocation." },
            { title: "High Performance", desc: "Runs extremely fast with very little overhead." },
            { title: "Standard Template Library (STL)", desc: "STL includes common data structures and algorithms for fast development." },
            { title: "Operator Overloading", desc: "Allows custom behavior for operators like +, -, *, and more." },
        ],
        highlights: [
            { title: "Backbone of Big Software", desc: "Used in major applications and systems that need speed and control." },
            { title: "Popular in Game Engines", desc:  "A top choice for engines that require real-time performance." },
            { title: "No Garbage Collector", desc: "C++ gives full control of memory. Efficient, but risky without care." },
        ],
        tags: [
            { label: "systems" },
            { label: "performance" },
            { label: "oop" },
            { label: "games" },
            { label: "compiled" },
            { label: "manual-memory" },
            { label: "high-performance" },
            { label: "low-level" },
            { label: "stl" },
            { label: "multi-paradigm" }
        ]
    },
    //----------------------------------------------------------------------------------------- JAVASCRIPT
    {
        slug: "js",
        name: "JavaScript",
        officialUrl: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        creators: [
            { name: "Brendan Eich", refUrl: "https://brendaneich.com/" },
        ],
        year: 1995,
        desc: 
            `The main language of the web. 
            Used to make websites interactive and can also run on servers with Node.js. 
            If you want to build anything in the browser, JavaScript is your go-to.`,
        typing: { sys: "Dynamic", enforce: "Weak" },
        memory: { model: "Automatic", gc: true },
        compilation: "Hybrid",
        learnCurve: "Moderate",
        paradigms: [
            { title: "Event-Driven", desc: "Responds to user actions like clicks, input, and scrolling." },
            { title: "Functional", desc: "Supports functional programming concepts like first-class functions and closures." },
            { title: "Imperative", desc: "Allows for step-by-step instructions and state changes." },
            { title: "Object-Oriented", desc: "Supports object-oriented programming with prototypes and classes." },
        ],
        useCases: [
            { title: "Full-Stack Web Development", desc: "Lets you build both the client and server using one language." },
            { title: "Mobile Apps", desc: "Used with frameworks like React Native to build cross-platform mobile apps." },
            { title: "Server-Side Development", desc: "Node.js allows JavaScript to run backend services and APIs." },
            { title: "Browser Extensions", desc: "Used to create extensions for Chrome, Firefox, and other browsers." },
        ],
        features: [
            { title: "Runs in the Browser", desc: "Executes directly in web browsers to power interactive websites." },
            { title: "Event-Driven", desc: "JavaScript responds to user actions like clicks, input, and scrolling." },
            { title: "Dynamic Typing", desc: "Variables can hold different types of values and don't need explicit type declarations." },
            { title: "Asynchronous Programming", desc: "Uses callbacks, promises, and async/await to handle tasks smoothly." },
            { title: "Cross-Platform", desc: "Works on almost every device with a browser. Also used on servers with Node.js." },
        ],
        highlights: [
            { title: "Created in 10 Days", desc: "JavaScript was designed and built by Brendan Eich in just 10 days in 1995." },
            { title: "Misleading Name", desc: "JavaScript has no relation to Java. The name was marketing." },
            { title: "Now Everywhere", desc: "Originally for browsers, JavaScript now powers full apps, servers, games, and even robots." },
        ],
        tags: [
            { label: "web" },
            { label: "browser" },
            { label: "server" },
            { label: "full-stack" },
            { label: "dynamic" },
            { label: "asynchronous" },
            { label: "frontend" },
            { label: "nodejs" },
            { label: "cross-platform" },
        ]
    },
    //----------------------------------------------------------------------------------------- PYTHON
    {
        slug: "py",
        name: "Python",
        officialUrl: "https://www.python.org/",
        creators: [
            { name: "Guido van Rossum", refUrl: "https://gvanrossum.github.io/" },
        ],
        year: 1991,
        desc: 
            `A beginner-friendly language focused on readability and simplicity. 
            Popular for data science, automation, machine learning, and backend development. 
            If you want something easy to learn and powerful, Python is a great choice.`,
        typing: { sys: "Dynamic", enforce: "Strong" },
        memory: { model: "Automatic", gc: true },
        compilation: "Interpreted",
        learnCurve: "Easy",
        paradigms: [
            { title: "Procedural", desc: "Focuses on procedures or routines." },
            { title: "Object-Oriented", desc: "Supports classes and objects." },
            { title: "Functional", desc: "Supports functional programming concepts." },
            { title: "Imperative", desc: "Allows for step-by-step instructions and state changes." },
            { title: "Reflective", desc: "Supports runtime modification of program structure." },
        ],
        useCases: [
            { title: "Data Science & Machine Learning", desc: "Popular for analytics, AI, and ML using tools like Pandas and Scikit-learn." },
            { title: "Backend Web Development", desc: "Used with frameworks like Django and Flask to build websites and APIs." },
            { title: "Automation & Scripting", desc: "Ideal for automating repetitive tasks, file handling, and testing workflows." },
            { title: "Prototyping", desc: "Simple syntax makes it easy to test ideas and build concepts quickly." }
        ],
        features: [
            { title: "Readable Syntax", desc: "Designed to be easy to read and write, even for beginners." },
            { title: "Interpreted Language", desc: "Python code is executed line by line, which helps with quick testing and debugging." },
            { title: "Dynamic Typing", desc: "No need to declare variable types—Python figures it out at runtime." },
            { title: "Large Standard Library", desc: "Python comes with modules for math, file I/O, web servers, and more." },
            { title: "Massive Ecosystem", desc: "Thousands of third-party libraries like NumPy, Django, and TensorFlow support diverse use cases." },
        ],
        highlights: [
            { title: "Popular in Data Science", desc: "A top choice for analyzing data, training models, and research." },
            { title: "Creator Called it a 'Hobby Project'",  desc: "Guido van Rossum created Python as a holiday project in the late 1980s." },
            { title: "White Space Matters", desc: "Python uses indentation instead of curly braces to define blocks of code." },
        ],
        tags: [
            { label: "beginner-friendly" },
            { label: "data-science" },
            { label: "automation" },
            { label: "web-development" },
            { label: "ml" },
            { label: "dynamic" },
            { label: "readable" },
            { label: "scripting" },
            { label: "backend" },
            { label: "interpreted" },
            { label: "large-ecosystem" }
        ]
    },
];
//------------------------------------------------------------- EXPORT LANGUAGES DATA
module.exports = languagesData;
//===========================================================================

//-----------------------------
// 

// {/*  */}
/*
    {
        slug: "",
        name: "",
        officialUrl: "",
        creators: [
            { name: "", refUrl: "" },
        ],
        year: null,
        desc: 
            ``,
        typing: { sys: "", enforce: "" },
        memory: { model: "", gc:  },
        compilation: "",
        learnCurve: "",
        paradigms: [
            { title: "", desc: "" },
        ],
        useCases: [
            { title: "", desc: "" },
        ],
        features: [
            { title: "", desc: "" },
        ],
        highlights: [
            { title: "", desc: "" },
        ],
        tags: [
            { label: "" },
        ]
    },
*/
/*
    {
        slug: "cpp",
        name: "C++",
        officialUrl: "https://isocpp.org/",
        creators: [
            { name: "Bjarne Stroustrup", refUrl: "https://www.stroustrup.com/" }
        ],
        year: 1985,
        desc: "A fast and powerful language that gives you a lot of control. Commonly used for games, engines, and systems where performance really matters. If you want low-level power with high-level features, C++ is the move.",
        typing: { sys: "Static", enforce: "Strong" },
        memory: { model: "Manual", gc: false },
        compilation: "Compiled",
        learnCurve: "Hard",
        paradigms: [
            "Procedural",
            "Object-Oriented",
            "Generic",
            "Functional",
            "Imperative",
        ],
        useCases: [
            { 
                title: "Game Development", 
                desc: "Used in engines like Unreal Engine for real-time, performance-heavy games." 
            },
            { 
                title: "System Programming", 
                desc: "Ideal for operating systems, drivers, and low-level hardware access." 
            },
            { 
                title: "Embedded Systems", 
                desc: "Used in IoT devices, robotics, and hardware-level software." 
            },
            { 
                title: "High-Frequency Finance", 
                desc: "Popular in trading systems requiring speed and precision." 
            },

        ],
        features: [
            { 
                title: "Multi-Paradigm", 
                desc: "Lets you code in different styles depending on what you need."
            },
            { 
                title: "Manual Memory Control", 
                desc: "Gives developers fine control over memory using pointers and allocation." 
            },
            { 
                title: "High Performance", 
                desc: "Runs extremely fast with very little overhead."
            },
            { 
                title: "Standard Template Library (STL)", 
                desc: "STL includes common data structures and algorithms for fast development." 
            },
            { 
                title: "Operator Overloading", 
                desc: "Allows custom behavior for operators like +, -, *, and more." 
            },

        ],
        highlights: [
            { 
                title: "Backbone of Big Software", 
                desc: "Used in major applications and systems that need speed and control." 
            },
            { 
                title: "Popular in Game Engines", 
                desc:  "A top choice for engines that require real-time performance."
            },
            { 
                title: "No Garbage Collector", 
                desc: "C++ gives full control of memory. Efficient, but risky without care." 
            },
        ],
        tags: [
            "systems", 
            "performance", 
            "oop", 
            "games", 
            "compiled", 
            "manual-memory", 
            "high-performance",
            "low-level",
            "stl",
            "multi-paradigm"
        ]
    },
    {
        slug: "js",
        name: "JavaScript",
        officialUrl: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        creators: [
            { name: "Brendan Eich", refUrl: "https://brendaneich.com/" }
        ],
        year: 1995,
        desc: "The main language of the web. Used to make websites interactive and can also run on servers with Node.js. If you want to build anything in the browser, JavaScript is your go-to.",
        typing: { sys: "Dynamic", enforce: "Weak" },
        memory: { model: "Automatic", gc: true },
        compilation: "Hybrid",
        learnCurve: "Moderate",
        paradigms: [
            "Event-Driven",
            "Functional",
            "Imperative",
            "Object-Oriented",
        ],
        useCases: [
            { 
                title: "Full-Stack Web Development", 
                desc: "Lets you build both the client and server using one language."
            },
            { 
                title: "Mobile Apps", 
                desc: "Used with frameworks like React Native to build cross-platform mobile apps." 
            },
            { 
                title: "Server-Side Development", 
                desc: "Node.js allows JavaScript to run backend services and APIs." 
            },
            { 
                title: "Browser Extensions", 
                desc: "Used to create extensions for Chrome, Firefox, and other browsers." 
            },
        ],
        features: [
            { 
                title: "Runs in the Browser", 
                desc: "Executes directly in web browsers to power interactive websites."
            },
            { 
                title: "Event-Driven", 
                desc: "JavaScript responds to user actions like clicks, input, and scrolling." 
            },
            { 
                title: "Dynamic Typing", 
                desc: "Variables can hold different types of values and don't need explicit type declarations." 
            },
            { 
                title: "Asynchronous Programming", 
                desc: "Uses callbacks, promises, and async/await to handle tasks smoothly."
            },
            { 
                title: "Cross-Platform", 
                desc: "Works on almost every device with a browser. Also used on servers with Node.js." 
            },
        ],
        highlights: [
            { 
                title: "Created in 10 Days", 
                desc: "JavaScript was designed and built by Brendan Eich in just 10 days in 1995." 
            },
            { 
                title: "Misleading Name", 
                desc: "JavaScript has no relation to Java. The name was marketing." 
            },
            { 
                title: "Now Everywhere", 
                desc: "Originally for browsers, JavaScript now powers full apps, servers, games, and even robots." 
            },
        ],
        tags: [
            "web",
            "frontend",
            "nodejs",
            "dynamic",
            "asynchronous",
            "browser",
            "cross-platform",
        ]
    },
    {
        slug: "py",
        name: "Python",
        officialUrl: "https://www.python.org/",
        creators: [
            { name: "Guido van Rossum", refUrl: "https://gvanrossum.github.io/" }
        ],
        year: 1991,
        desc: "A beginner-friendly language focused on readability and simplicity. Popular for data science, automation, machine learning, and backend development. If you want something easy to learn and powerful, Python is a great choice.",
        typing: { sys: "Dynamic", enforce: "Strong" },
        memory: { model: "Automatic", gc: true },
        compilation: "Interpreted",
        learnCurve: "Easy",
        paradigms: [
            "procedural",
            "object-oriented",
            "functional",
            "imperative",
            "reflective",
        ],
        useCases: [
            { 
                title: "Data Science & Machine Learning", 
                desc: "Popular for analytics, AI, and ML using tools like Pandas and Scikit-learn." 
            },
            { 
                title: "Backend Web Development", 
                desc: "Used with frameworks like Django and Flask to build websites and APIs." 
            },
            { 
                title: "Automation & Scripting", 
                desc: "Ideal for automating repetitive tasks, file handling, and testing workflows." 
            },
            {
                title: "Prototyping",
                desc: "Simple syntax makes it easy to test ideas and build concepts quickly."
            }
        ],
        features: [
            { 
                title: "Readable Syntax", 
                desc: "Designed to be easy to read and write, even for beginners."
            },
            { 
                title: "Interpreted Language", 
                desc: "Python code is executed line by line, which helps with quick testing and debugging." 
            },
            { 
                title: "Dynamic Typing", 
                desc: "No need to declare variable types—Python figures it out at runtime." 
            },
            { 
                title: "Large Standard Library", 
                desc: "Python comes with modules for math, file I/O, web servers, and more." 
            },
            { 
                title: "Massive Ecosystem", 
                desc: "Thousands of third-party libraries like NumPy, Django, and TensorFlow support diverse use cases." 
            },
        ],
        highlights: [
            { 
                title: "Popular in Data Science", 
                desc: "A top choice for analyzing data, training models, and research."
            },
            { 
                title: "Creator Called it a 'Hobby Project'", 
                desc: "Guido van Rossum created Python as a holiday project in the late 1980s."  
            },
            { 
                title: "White Space Matters", 
                desc: "Python uses indentation instead of curly braces to define blocks of code." 
            },
        ],
        tags: [
            "beginner-friendly",
            "data-science",
            "automation",
            "ml",
            "dynamic",
            "readable",
            "scripting",
            "backend",
            "interpreted",
            "large-ecosystem",
        ]
    },
*/

/* 
    {
        slug: "",
        name: "",
        officialUrl: "",
        creators: [
            { name: "", refUrl: "" }
        ],
        year: null,
        desc: "",
        typing: { sys: "", enforce: "" },
        memory: { model: "", gc:  },
        compilation: "",
        learnCurve: "",
        paradigms: [
            "",
        ],
        useCases: [
            { 
                title: "", 
                desc: "" 
            },
        ],
        features: [
            { 
                title: "", 
                desc: "" 
            },
        ],
        highlights: [
            { 
                title: "", 
                desc: "" 
            },
        ],
        tags: [
            "",
        ]
    },
*/

/*
//----------------------------------------------------------------------------------------- Java
     {
        slug: "java",
        name: "Java",
        officialUrl: "https://dev.java",
        creators: [
            { name: "James Gosling", refUrl: "http://nighthacks.com/" }
        ],
        year: 1995,
        desc: "An object-oriented language designed to be stable and portable. Commonly used for backend systems, large applications, and Android apps. If you want something reliable for long-term projects, Java is a solid pick.",
        typing: { sys: "Static", enforce: "Strong" },
        memory: { model: "Automatic", gc: true },
        compilation: "Hybrid",
        learnCurve: "Moderate",
        paradigms: [
            "Object-Oriented",
            "Class-Based",
            "Concurrent",
            "Imperative",
        ],
        useCases: [
            { 
                title: "Android Development", 
                desc: "Used for many native Android apps and older Android projects."
            },
            { 
                title: "Enterprise Applications", 
                desc: "Common in large, long-running systems used by companies and organizations." 
            },
            { 
                title: "Backend Web Servcices", 
                desc: "Used to build stable APIs and services that handle lots of users and data."
            },
            { 
                title: "Big Data & Analytics", 
                desc: "Java is often used in big data tools like Hadoop and Apache Spark." 
            },
        ],
        features: [
            { 
                title: "Object-Oriented", 
                desc: "Java is designed around objects and classes, making it easy to organize and reuse code." 
            },
            { 
                title: "Runs on the JVM (Java Virtual Machine)", 
                desc: "Java code runs on the Java Virtual Machine, making it easier to run on different platforms." 
            },
            { 
                title: "Automatic Memory Management", 
                desc: "Built-in garbage collection handles memory cleanup, reducing the chances of memory leaks." 
            },
            { 
                title: "Rich Standard Library", 
                desc: "Comes with a huge library of pre-built functions for networking, data structures, GUI, and more." 
            },
            { 
                title: "Secure & Robust", 
                desc: "Java has strong type-checking, exception handling, and a secure execution environment." 
            },
        ],
        highlights: [
            { 
                title: "Used in Large-Scale Systems", 
                desc: "Chosen for apps that need to run for years and handle heavy workloads." 
            },
            { 
                title: "Good for Big Teams", 
                desc: "Its structure and conventions make it easier for teams to work on the same codebase."
            },
            { 
                title: "Stable & Well-Supported", 
                desc: "Backed by a long history, active updates, and strong tooling support." 
            },
        ],
        tags: [
            "backend",
            "enterprise",
            "android",
            "jvm",
            "oop",
            "stable",
        ]
    },
*/