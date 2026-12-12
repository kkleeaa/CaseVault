# 🔐 Case Vault

A fun detective game website: open a case file, interrogate suspects, inspect evidence, use hints and accuse the culprit. Solve cases to earn points, climb the ranks and unlock the Top Secret case.

Built with **HTML, CSS and JavaScript only**, using **only** what we learned in class (the CampusHub project). No extra libraries, no features we didn't cover.

## 🔀 Team workflow

We work with branches and Pull Requests. Team Lead: **Klea**. See **[WORKFLOW.md](WORKFLOW.md)** for every person's branch and commands.

## ▶️ How to run

Open `index.html` in the browser. That's it. Progress is saved in `localStorage`, so it stays after you refresh.

> Tip: In VS Code, the "Live Server" extension makes it even easier.

## 📁 Project structure

```
case-vault/
├── index.html        Home page                     (Person 1)
├── cases.html        Case Files page               (Person 2)
├── case.html         Investigation room            (Person 3)
├── detective.html    Detective HQ                  (Person 4)
├── agency.html       The Agency                    (Person 5)
├── css/
│   ├── base.css      Shared styles for all pages   (Person 1)
│   ├── home.css                                    (Person 1)
│   ├── cases.css                                   (Person 2)
│   ├── case.css                                    (Person 3)
│   ├── detective.css                               (Person 4)
│   └── agency.css                                  (Person 5)
└── js/
    ├── main.js       Shared: progress, ranks, menu (Person 1)
    ├── home.js                                     (Person 1)
    ├── data.js       All 6 mysteries               (Person 2)
    ├── cases.js                                    (Person 2)
    ├── case.js                                     (Person 3)
    ├── detective.js                                (Person 4)
    └── agency.js                                   (Person 5)
```

Every page loads the scripts in this order: `data.js` → `main.js` → the page's own script.

## 👥 Who does what

Each of the **5 people** owns **one page + its CSS + its JS**, so everyone has an equal part to present.
Every file starts with `START: PERSON X` and ends with `END: PERSON X`.

| Person | Part | Files | What it covers |
|---|---|---|---|
| **Person 1** — ________ | Site shell + Home | `index.html`, `css/base.css`, `css/home.css`, `js/main.js`, `js/home.js` | Shared styles (header, nav, buttons, cards, footer). Shared helper functions (points, ranks, header badge). Home page: hero, stats, how to play, featured case. |
| **Person 2** — ________ | Case Files | `cases.html`, `css/cases.css`, `js/data.js`, `js/cases.js` | Writing the 6 mysteries (array of objects). Creating the case cards with `createElement`, difficulty + status filters, progress bar, locked Top Secret case. |
| **Person 3** — ________ | Investigation room | `case.html`, `css/case.css`, `js/case.js` | Story, interrogating suspects, evidence board, hints that cost points, notebook saved in localStorage, accusing the culprit, result box. |
| **Person 4** — ________ | Detective HQ | `detective.html`, `css/detective.css`, `js/detective.js` | Registration form, Detective ID card, rank, badges, case history **table**, rival detectives loaded with **fetch()**, reset progress. |
| **Person 5** — ________ | The Agency | `agency.html`, `css/agency.css`, `js/agency.js` | Team cards made from an array with `createElement`, "Report a mystery" form with a live case-file preview saved in localStorage, FAQ accordion. |

### Working together
- Only edit **your own files**. If you need something in a shared file (`base.css`, `main.js`, `data.js`), ask its owner.
- Helper functions in `main.js` that every page can use: `isSolved(id)`, `getSolved(id)`, `getTotalPoints()`, `getSolvedCount()`, `getRankName(points)`, `getDifficultyClass(difficulty)`, `updateRankBadge()`.

### How the pages talk to each other (localStorage)
| Key | Example value | Saved by | Used by |
|---|---|---|---|
| `currentCase` | `cookie-heist` | cases.js / home.js (when you click "Open file") | case.js |
| `solved-cookie-heist` | `{"points":85,"hints":1,"wrong":0}` | case.js | every page |
| `notes-cookie-heist` | `Leo is sus` | case.js | case.js |
| `detective` | `{"name":"Klea","avatar":"🦊",...}` | detective.js | header + detective.js |
| `reportedMystery` | `{"title":"The Missing Burek",...}` | agency.js | agency.js |

## 📚 Class topics used (and where)

| Topic from class | Where it's used |
|---|---|
| Semantic HTML (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`) | All pages |
| Forms: text, email, number, select, textarea, checkbox, `required`, `minlength`, `min/max` | `detective.html`, `agency.html` |
| Tables (`thead`, `tbody`, `th scope`) | Case history in `detective.html` |
| `<strong>`, `<em>` | All pages |
| CSS Flexbox + Grid, `repeat(minmax())` | All CSS files |
| `:hover`, `:focus`, `transition`, `transform: translateY` | Buttons and cards |
| `@keyframes` (fade-in) + `prefers-reduced-motion` | `base.css` |
| Media queries (800px, 520px) | All CSS files |
| `let` / `const`, `if / else if / else`, `&&`, `\|\|`, `===`, functions with `return` | All JS files |
| `onclick="..."` in HTML | FAQ in `agency.html` |
| `getElementById`, `querySelector`, `querySelectorAll` | All JS files |
| `textContent`, `innerHTML`, `.value`, `.style.display`, `.style.width` | All JS files |
| `createElement` + `appendChild` | `cases.js`, `case.js`, `detective.js` |
| `classList.add / remove / toggle` | FAQ, team cards, suspects, evidence notes, hints, badges |
| `addEventListener` (click, change, submit) + arrow functions | All JS files |
| `event.preventDefault()` on a form | `detective.js`, `agency.js` |
| Arrays + objects + `forEach`, `slice` | `data.js` and every JS file |
| `localStorage` + `JSON.stringify` / `JSON.parse` / `clear` | `main.js`, `case.js`, `detective.js` |
| `fetch()` + `.then()` + `.catch()` (jsonplaceholder.typicode.com) | Rival detectives in `detective.js` |

## 🕵️ Spoilers (for testing only!)

Cookie Heist → Leo · Exam Papers → Gent · Library Ghost → Dafina · Golden Mic → Kushtrim · Robotics Lab → Rina · Painting → Besim
