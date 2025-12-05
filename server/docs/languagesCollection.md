# Languages Collection
**Date:** 2025-12-03

---

## 1. Purpose

---

## 2. Scope

---

## 3. Model Schema: languageModel.js

| Name | Property | Contstraints |


| Req'd? | Name | Property | Constraints | Comments |
|--------|------|----------|-------------|----------|
| YES    | slug                   | String            | LANG_ENUM, lowercase, trim, unique | unique identifier |
| YES    | name                   | String            | trim, mL: 100, unique | display name | 
| NO     | year                   | Number            | min: 1950, max: current | year created/released |
| NO     | creators: [{name}]     | [{String}]        | [{trim, mL: 100}] | allow multiple creators|
| NO     | summary                | String.           | trim, mL: 600 | brief description |
| NO     | typing: {sys, enforce} | {String, String}  | ["Static", "Dynamic", "N/A"], ["Strong", "Weak", "N/A"] | typing system |
| NO     | memory: {model, gc}    | {String, Boolean} | ["Manual", "Automatic", "N/A"] | memory management |
| NO     | compilation            | String            | ["Compiled", "Interpreted", "Hybrid", "N/A"] | compilation type |
| NO     | learnCurve             | String            | ["Easy", "Moderate", "Hard", "N/A"] | learning curve |
| NO     | paradigms              | [String]          |  | programming paradigms |
| NO     | useCases               | [String]          |  | common use cases |
| NO     | tags                   | [String]          |  | searching/filtering |

---

### 3.1 JSON Body Request
```
{
    "slug": "",
    "name": "",
    "officialUrl: "",
    "creators": [
        { "name": "", "refUrl": "" }
    ],
    "year": null,
    "desc": "",
    "typing": { "sys": "", "enforce": "" },
    "memory": { "model": "", "gc": false },
    "compilation": "",
    "learnCurve": "",
    "paradigms": [""],
    "useCases": [""],
    "features": [
        { "title": "", "desc": "" },
    ],
    "highlights": [
        { "title": "", "desc": "" },
    ],
    "tags": ""
```

---

## 4. Controllers: langControllers.js

---

### 4.1 CREATE a new language
*(POST => '/api/language/')*

```
const langData = req.body;
```
-  **Success response:**
    - *status code:* 201
    - *message:* `Language ${savedLang.name} created successfully (:` 
    - data: savedLang
- **Error response:**
    - *status code:* 400
    - *message:* `Error: Failed to create language` 


---

### 4.2 GET ALL languages
*(GET => '/api/language/all')*

-  **Success response:**
    - *status code:* 200
    - *message:* `All languages fetched successfully! (:` 
    - data: languages
- **Error response:**
    - *status code:* 500
    - *message:* `Error: Failed to fetch language` 

---

### 4.3 GET ONE language by slug
*(GET => '/api/language/:slug')*

```
const { slug } = req.params;
```
-  **Success response:**
    - *status code:* 200
    - *message:* `Language '${isLang.name}' retrieved successfully (:` 
    - data: isLang
- **Error response:**
    - *status code:* 500
    - *message:* `Failed to retrieve language` 

---

### 4.4 UPDATE ONE language by slug
*(PATCH => '/api/language/:slug')*

```
const { slug } = req.params;
const updatedData = req.body;
```
-  **Success response:**
    - *status code:* 200
    - *message:* `Language '${updatedLang.name}' updated successfully (:` 
    - data: updatedLang
- **Error response:**
    - *status code:* 400
    - *message:* `Failed to update language` 

---

### 4.5 DELETE ONE language by slug
*(DELETE => '/api/language/:slug')*

-  **Success response:**
    - *status code:* 200
    - *message:* `Language '${deletedLang.name}' deleted successfully (:` 
- **Error response:**
    - *status code:* 500
    - *message:* `Failed to delete language` 

---

## 5. Routes: languages.cjs



---
# Templates

## Controllers
### 
*( => '/api/language/')*

-  **Success response:**
    - *status code:*
    - *message:* `` 
    - data: 
- **Error response:**
    - *status code:* 
    - *message:* `` 

---