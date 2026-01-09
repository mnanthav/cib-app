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
|  ├─ taxonomyControllers.js
|  ├─ conceptControllers.js=
├─ middleware/
|  └─ index.js
├─ models/
|  ├─ languageModel.js
|  ├─ taxonomyModel.js
|  ├─ conceptModel.js
├─ routes/
|  ├─ languages.cjs
|  ├─ taxonomies.cjs
|  ├─ concepts.cjs
├─ seeds/
|  ├─ data/
|  |  ├─ 0-taxonomies-beginner.js
|  |  ├─ languages-data.js
|  ├─ languages-seed.js
|  ├─ seed.js
|  ├─ taxonomies-seed.js
|  ├─ concepts-from-taxonomies-seed.js
├─ utils/
|  ├─ controllerHelpers.js
|  ├─ modelHelpers.js
|  ├─ seedHelpers.js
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