# Client Overview
**Date:** 2025-12-10
**URL:** www.codeingbuddy.com

---

## Folder Structure
```
client/
├─ node_modules/
├─ public/
|  └─ index.html
├─ src/
|  ├─ assets/
|  |  ├─ fonts/
|  |  ├─ icons/
|  |  ├─ images/
|  |  └─ resources/
|  ├─ components
|  |  ├─ Header/
|  |  |  ├─ index.js
|  |  |  ├─ LangNav.jsx
|  |  |  ├─ MainNav.jsx
|  |  |  ├─ Search.js
|  |  |  └─ SetTheme.jsx
|  |  └─ Footer/
|  |     └─ index.jsx
|  ├─ data/
|  |  ├─ comparisonMock.js
|  |  ├─ overviewMock.js
|  |  ├─ quickRefMock.js
|  |  └─ resourceMock.js
|  ├─ hooks/index.js
|  ├─ pages/
|  |  ├─ Comparisons/index.jsx
|  |  ├─ Home/index.jsx
|  |  |  ├─ About.jsx
|  |  |  ├─ FeatCards.jsx
|  |  |  └─ ReqForm.jsx
|  |  ├─ Languages/
|  |  |  ├─ Cpps/index.jsx
|  |  |  ├─ Jses/index.jsx
|  |  |  ├─ Pys/index.jsx
|  |  |  ├─ LangLayout.jsx
|  |  |  └─ OverviewTab.jsx
|  |  ├─ QuickRefs/index.jsx
|  |  └─ Resources/index.jsx
|  ├─ styles/
|  |  ├─ globals.scss
|  ├─ utils/index.js
|  ├─ App.jsx
|  ├─ index.jsx
|  └─ routes.js
├─ .env
├─ package-lock.json
├─ package.json
└─ README.md
```

---

## Routes:

- `/` => home
- `/lang/{lang_code}`: languages' ...
    - ...`/overview` => overview page
    - ...`/quick-ref` => quick ref page
- `/resources/#{lang_code}` => languages' resource section