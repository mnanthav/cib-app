# SRS: Software Requirement Specification
**Author:** Mya Nanthavongdouangsy
**Date:** 2025-12-05
**Version:** 1.0

---

## 1. Modules
*from project proposal:*
1. Secure Database Connection
2. Programming Language Details
3. Quick References
4. Language Comparisons
5. User Accounts & Profiles
6. Community Engagement
7. Search Functionality
8. (Opt.) Cross-Language Projects
9. (Opt.) Language-specific Quizzes
10. Programming Language Guides

---

## 2. Scope & Actors
**Scope:** A web application that compares programming languages (C++, Java, JavaScript, and Python) and guides users learning how to code. Services offered are: quick references, language comparisons, search, user accounts, forums, projects, and quizzes.

**Primary Actors:**
- Public: user not logged in
- Private: user logged in and authenticated
- Admin: Moderator

---

## 3. Assumptions & Constraints
*Desktop/laptop optimization first; mobile later (after project is finished)*

**Tech stack:** React.js (frontend), Node.js/Express.js (backend), MongoDB (database)
**Security focus:** TLS/HTTPS, auth, data privacy, content moderation

---

## 2. 35% Completion: PR#1
*Modules/Milestones: system setup + core language info + quick references + comparisons*

---

### R01 (PUBLIC): Main Homepage
The web application shall display a **main homepage**.
- **Description:** When a user enters the provided link in the browser, a page returns with the title ‘Code{ing} Buddy;’ and includes information about the platform and its main features.
- **Precondition:** The user must open a valid browser and enter the correct web address.
- **Postcondition:** The homepage content loads successfully and displays key information and navigation links.

---

- [ ] Code{ing} Buddy; Introduction:
    - [ ] Image of CiB
- Features:
    - [ ] Quick References
        - [ ] quick info
        - [ ] image
    - [ ] Language Comparisons
        - [ ] quick info
        - [ ] image
    - [ ] Forum
        - [ ] quick info
        - [ ] image
- [ ] Send a Request Form
- Inspiring Quotes:
    - [ ] Quote #1
    - [ ] Quote #2
- Cool CS Images:
    - [ ] Image #1
    - [ ] Image #2
- About Me (The Creator):
    - Paragraphs:
        - [ ] p#1
        - [ ] p#2
    - [ ] Self-portrait
    - Links to socials:
        - [ ] GitHub
        - [ ] LinkedIn

---

### R02 (PUBLIC): Global Navigation
*The system shall provide **global navigation** to all main components of the application.*
- **Description:** A navigation bar appears on all pages, allowing users to move between the Homepage, Languages, Quick References, Comparisons, Forums, Search, Resources, and Login/Register pages.
- **Precondition:** Any page of the website is currently loaded.
- **Postcondition:** Selecting a navigation item routes the user to the target page without refreshing or breaking the layout.

---

**Header:**
- Navigation bar:
    - [x] Homepage
    - [x] Search Bar
    - [x] Light/Dark Theme Button
    - [x] Login/Register
- Languages Menu:
    - [x] C++:
        - Quick Reference
        - Quizzes
        - Resources
    - [] (Add after proj completion) Java: 
        - Quick Reference
        - Quizzes
        - Resources
    - [x] JavaScript:
        - Quick Reference
        - Quizzes
        - Resources
    - [x] Python:
        - Quick Reference
        - Quizzes
        - Resources
    - [x] Projects
    - [x] Forum
    - [x] Compare Languages

---

### R03 (c): Language Overview Pages
*The system shall display **Language Overview pages** (C++, Java, JavaScript, and Python) with basic information and navigation to associated modules.*
- **Description:** Each language page provides an overview, key features, practical code examples for core topics, and navigation to the language’s Quick Reference, Resources, and general Forum.
- **Precondition:** The user selects a programming language from the navigation bar or homepage.
- **Postcondition:** The selected language page loads, showing organized content and code snippets.

---

**C++:**
- [x] Background information
- [ ] Front-end:
    - Navigation =>
        - [ ] Quick Reference
        - [ ] Quizzes
        - [ ] Resources
        - [ ] Forum
        - [ ] Compare Languages

Java:
- [ ] Background information
- [ ] Front-end:
    - Navigation =>
        - [ ] Quick Reference
        - [ ] Quizzes
        - [ ] Resources
        - [ ] Forum
        - [ ] Compare Languages

**JavaScript:**
- [x] Background information
- [ ] Front-end:
    - Navigation =>
        - [ ] Quick Reference
        - [ ] Quizzes
        - [ ] Resources
        - [ ] Forum
        - [ ] Compare Languages

**Python:**
- [x] Background information
- Navigation =>
    - [ ] Quick Reference
    - [ ] Quizzes
    - [ ] Resources
    - [ ] Forum
    - [ ] Compare Languages

---

### R04 (PUBLIC): Quick Reference Pages
*The system shall provide **Quick Reference pages** for each programming language.*
- **Description:** Each quick reference page acts as a cheat sheet showing syntax and commonly used commands or functions.
- **Precondition:** The user opens the Quick Reference page for a specific language.
- **Postcondition:** The page loads and displays concise syntax blocks and notes for fast review.

---

**Basic:**

---

**Intermediate:**

---

**Advanced:**

---

### R05 (PUBLIC)  Filter Quick References: 
*The system shall allow users to filter and view specific concepts/modules.*
- **Description:** 
- **Precondition:**
- **Postcondition:**

---

### R06 (PUBLIC): Compare Two Programming Languages
*The web application shall allow users to compare two programming languages.*
- **Description:** The user can select two supported languages to compare side-by-side and view
their pairwise differences in syntax, data types, and structure.
- **Precondition:** The user must open the comparison page and select two valid languages.
- **Postcondition:** The comparison page displays the two languages in categories (variables, loops,
etc), showing similarities and differences.

---

- [ ] C++ <->
    - [ ] Python
    - [ ] JavaScript
    - [ ] Java
- [ ] Python <->
    - [ ] JavaScript
    - [ ] Java
- [ ] JavaScript <->
    - [ ] Java

---

### R07 (PUBLIC): Filter Comparison Topics  
*The web application shall allow users to filter and view specific comparison topics.*
- **Description:**  Users can choose a programming concept, such as loops, variables, or functions, to
focus on during a comparison. The system will display only the related sections for both selected
languages.
- **Precondition:** Two valid languages already selected for comparison.
- **Postcondition:**  The comparison page refreshes to show filtered sections that match the chosen
topic.

---






---
# Template

### R (): 
**
- **Description:**
- **Precondition:**
- **Postcondition:**

---