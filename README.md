# Code{ing} Buddy Web Application
**Author:** Mya Nanthavongdouangsy
**Date:** 2025-12-03
**Version:** 1.0

---

**Domain:** www.codeingbuddy.com

---

## 1. Purpose
A service that gives programming languages a deeper meaning. Users learn how each language 'thinks', more than a = b.

--- 

## 2. Scope
A web application that compares programming languages and guides users learning how to code.

**Programming languages offered:** C++, Python, Java, JavaScript

**Services offered:**
- Quick References
- Language Comparisons
- Search
- User Accounts
- Forums
- Resources
- Cross-language projects
- Quizzes

---

## 3. System Setup

| System   | Architecture                    | Packages                            |
|----------|---------------------------------|-------------------------------------|
| Frontend | React.js                        | axios, bootstrap, jsonwebtoken, sass, webfontloader, react-router-dom | 
| Backend  | Node.js w/ Express.js Framework | bcryptjs, cookie-session, cors, dotenv, express, helmet, jsonwebtoken, mongoose, multer, validator, eslint, morgan, nodemon |
| Database | MongoDB Atlas                   | mongoose |

---

### 3.1 Running Backend
Starting from `cib-app/`:
    ```
    cd server
    npm run dev
    ```
- host url: "https://localhost:5514/api"

### 3.2 Running Frontend
Starting from `cib-app/`:
    ```
    cd client
    npm start
    ```
- host url: "https://localhost:3000"

---

## 4. Folder Structure

---

### 4.1 Main Project Structure
```
cib-app/
├─ client/
├─ server/
├─ .gitignore
├─ package.json
└─ README.md
```

---

When working on branch:
- Creating a branch:
    ```
    git checkout -b branch_name
    git push -u origin branch_name
    ```
- Pushing a commit:
    ```
    git add .
    git commit -m "message here"
    git push
    ```
- Updating a branch with 'main':
    ```
    git checkout main
    git pull

    git checkout branch_name
    git fetch origin
    git rebase origin/main
    ```

---

### 4.2 Frontend Structure (client/)

```
client/
├─ public/
|  └─ index.html
├─ src/
│  ├─ assets/
│  ├─ components/
|  |  ├─ common/
|  |  ├─ Footer/
|  |  |  └─ index.jsx
|  |  └─ Header/
|  |     ├─ index.jsx
|  |     ├─ NavBar.jsx
|  |     ├─ NavLangs.jsx
|  |     ├─ Search.js
|  |     └─ ThemeBtn.js
|  ├─ data/
|  |  ├─ comparisonMock.js
|  |  ├─ overviewMock.js
|  |  ├─ quickRefMock.js
|  |  └─ resourcesMock.js
|  ├─ hooks/
|  ├─ pages/
|  |  ├─ Comparisons/
|  |  |  └─ index.jsx
|  |  ├─ Home/
|  |  |  └─ index.jsx
|  |  ├─ Languages/
|  |  |  ├─ Cpps/
|  |  |  |  └─ index.jsx
|  |  |  ├─ Javas/
|  |  |  |  └─ index.jsx
|  |  |  ├─ Jses/
|  |  |  |  └─ index.jsx
|  |  |  └─ Pys/
|  |  |  |  └─ index.jsx
|  |  ├─ Overviews/
|  |  |  └─ index.jsx
|  |  ├─ QuickRefs/
|  |  |  └─ index.jsx
|  |  └─ Resources/
|  |  |  └─ index.jsx
|  ├─ styles/
|  |  └─ globals.scss
|  └─ utils/
├─ App.jsx
├─ index.jsx
├─ reportWebVitals.js
├─ package-lock.json
└─ package.json
```

---

### 4.3 Backend Structure (server/)

```
server/
├─ config/
|  ├─ db.js
├─ constants/
|  └─ enums.js
├─ controllers/
|  ├─ langControllers.js
├─ middleware/
|  ├─ index.js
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