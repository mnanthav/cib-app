# Server Overview
**Date:** 2025-12-10

---

## Purpose

---

## 2. Scope

---

## 3. Folder Structure

```
server/
├─ config/
|  └─ db.js
├─ constants/
|  └─ enums.js
├─ controllers/
|  ├─ langControllers.js
├─ docs/
|  ├─ server-overview.md
|  ├─ languagesCollection.md
|  ├─ overviewsCollection.md
|  ├─ quickRefsCollection.md
|  ├─ comparisonsCollection.md
|  ├─ resourcesCollection.md
|  ├─ usersCollection.md
|  ├─ forumsCollection.md
|  ├─ projectsCollection.md
|  └─ quizzesCollection.md
├─ middleware/
|  └─ index.js
├─ models/
|  ├─ languageModel.js
├─ routes/
|  ├─ languages.cjs
├─ seeds/
|  ├─ seed.js
├─ utils/
|  ├─ controllerHelpers.js
|  ├─ modelHelpers.js
├─ index.cjs
├─ package-lock.json
└─ package.json
```

---

## Collections

---

### .1 languages

**Model Schema:**

| Name | Property | Comments |
|------|----------|----------|
| slug | 

**JS Seed Script:**

```
{
    slug: "",
    name: "",
    officialUrl: "",
    creators: {
        name: "",
        refUrl: ""
    },
    year: NULL,
    desc: "",
    typing: {
        sys: "",
        enforce: ""
    },
    memory: {
        model: "",
        gc: ""
    },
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
}
```

---