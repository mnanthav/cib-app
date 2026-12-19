# Code{ing} Buddy Web Application
**Author:** Mya Nanthavongdouangsy
**Date:** 2025-12-03
**Version:** 1.0

---

**Production Frontend:** https://cib-client-eight.vercel.app

**Production Backend:** https://cib-api.vercel.app/api

---

## 1. Purpose
A service that gives programming languages a deeper meaning. Users learn how each language 'thinks', more than a = b.

--- 

## 2. Scope
A web application that compares programming languages and guides users learning how to code.

**Programming languages offered:** C++, Python, Java, JavaScript

**Current Features:**
- Language comparisons
- Code Translator
- Language overviews
- Quick References

**Future Implementation:**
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
