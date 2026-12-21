# Code{ing} Buddy; (C{i}B;)

**Author:** Mya Nanthavongdouangsy
**Version:** 1.0
**Created:** 2025-12-03
**Last Updated:** 2026-12-20

---

## 1. Purpose
Code{ing} Buddy; is an educational web application that helps users develop a deeper understanding of programming languages. Rather than simply showing that one syntax is equivalent to another, CiB helps users understand how each programming language works, thinks, and approaches common programming concepts.

The application combines AI-powered code translation with structured, database-driven educational content.

--- 

## 2. Accessing the Application

The application is deployed on Vercel and can be accessed directly through a web browser. No installation or local environment setup is required.

| Service | URL |
|---|---|
| Web Application | https://cib-client-eight.vercel.app |
| Backend API | https://cib-api.vercel.app/api |

**Note:** The production code translator requires an access code to prevent unauthorized API usage. Authorized users will receive the access code separately. All other core features are accessible without an access code.

---

## 3. Scope & Features

### Supported Programming Languages

- C++
- Java
- JavaScript
- Python

### Current Features

- AI-powered code translation across 12 translation directions
- Side-by-side programming language comparisons
- Programming language overviews
- Programming language quick references
- 4 programming concept modules
- 20 beginner programming concepts
- 80 language-specific code examples

### Programming Concept Modules

| Module | Concepts |
|---|---:|
| Fundamentals | 5 |
| Control Flow | 5 |
| Data Structures | 5 |
| Functions & OOP | 5 |
| **Total** | **20** |

### Future Implementation

- Search functionality
- User accounts and profiles
- Community forums
- Expanded learning resources
- Cross-language projects
- Programming quizzes
- Intermediate and advanced programming concepts

---

## 4. Using the Application

### 4.1 Code Translator

1. Navigate to the Code Translator page.
2. Select a source programming language.
3. Select a target programming language.
4. Enter or paste a code snippet.
5. Enter the provided access code.
6. Submit the translation request.
7. Review the translated code and accompanying explanation.

### 4.2 Language Comparisons

1. Navigate to the Language Comparisons page.
2. Select two different programming languages.
3. Filter the content by module or programming concept.
4. Review the side-by-side code examples and explanations.

### 4.3 Language Overviews

1. Select one of the four supported programming languages.
2. Explore its characteristics, common uses, and background.

### 4.4 Quick References

1. Navigate to the Quick References page.
2. Select a programming language.
3. Filter by module or concept as needed.
4. Review the corresponding code examples and explanations.

---

## 5. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js, Bootstrap, Sass |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| AI Integration | OpenAI API |
| Deployment | Vercel |
| Version Control | Git, GitHub |

The frontend communicates with the backend through a REST API. The backend retrieves programming content from MongoDB Atlas and processes translation requests through the OpenAI API.

---

## 6. Local Development Setup

Local development is optional because the application is already deployed.

### 6.1 Prerequisites

- Node.js 22.x
- npm
- MongoDB Atlas account and database
- OpenAI API key (required only for live translations)

### 6.2 Backend Configuration

Create a `server/.env` file with the following environment variables:

```env
NODE_ENV=development
PORT=5514
CLIENT_URL=http://localhost:3000

MONGO_URI=your_mongodb_connection_string

TRANSLATION_MODE=mock
```

Mock mode allows developers to test the translator without making live OpenAI API requests.

For live translations, configure the following:

```env
TRANSLATION_MODE=live
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=your_openai_model_id
```

### 6.3 Running the Backend

Starting from `cib-app/`:

```bash
cd server
npm ci
npm run dev
```

**Backend URL:** http://localhost:5514/api

**Connection status:** http://localhost:5514/api/health

### 6.4 Frontend Configuration

Create a `client/.env` file:

```env
REACT_APP_API_URL=http://localhost:5514/api
```

### 6.5 Running the Frontend

Open a separate terminal and navigate to `cib-app/`:

```bash
cd client
npm ci
npm start
```

**Frontend URL:** http://localhost:3000

Both the frontend and backend must remain running during local development.

---

## 7. Project Structure

```text
cib-app/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── styles/
│   │   └── utils/
│   └── package.json
├── server/
│   ├── config/
│   ├── constants/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seeds/
│   ├── services/
│   ├── utils/
│   ├── index.cjs
│   └── package.json
├── .gitignore
├── package.json
└── README.md
```

---

## 8. Testing & Deployment

Code{ing} Buddy; was successfully deployed to Vercel and passed production acceptance testing.

### Testing Summary

| Testing Area | Result |
|---|---|
| Code Translation Directions | 12/12 baseline tests passed |
| Programming Concept Examples | 80/80 passed |
| Production Acceptance Testing | 7/7 passed |
| Frontend Production Build | Passed |

Testing included translation accuracy, programming concept examples, API validation, access control, and production functionality.

---

## 9. Security & Access Control

- Production translation requests require a valid access code.
- API keys and database credentials are stored in environment variables.
- Public programming content API routes are restricted to read-only access.
- The production database uses read-only database permissions.
- Environment files containing sensitive information are excluded from version control.

Production credentials and translator access codes are not included in this repository.