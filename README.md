# Case Vault

Case Vault is a detective game website. The player opens case files, questions suspects, looks at the evidence and tries to find out who is guilty. Every case starts with 100 points. Hints and wrong accusations cost points, and the points from solved cases add up to a detective rank.

Project for the web programming course at FIEK, made with HTML, CSS and JavaScript.

## How to run

Download or clone the repository and open `index.html` in a browser. No installation is needed.

Progress (solved cases, points, the detective profile) is saved in the browser with `localStorage`, so it stays after refreshing the page.

## Pages

- **Home** (`index.html`) - introduction, how to play and the featured case
- **Case Files** (`cases.html`) - all the cases, with filters for difficulty and status
- **Investigation** (`case.html`) - the page where a case is played: story, suspects, evidence, hints, notebook and accusation
- **Detective HQ** (`detective.html`) - detective ID form, rank, badges, case history and other detectives loaded with `fetch()`
- **The Agency** (`agency.html`) - the team, a form to report a new mystery, and FAQ

## Features

- 6 cases with different difficulty levels; the last one unlocks after solving 3 cases
- Suspects with alibis and motives, evidence notes that open on click
- Hints that cost 15 points, wrong accusations that cost 20 points
- Notebook for each case, saved in `localStorage`
- Ranks from Rookie to Mastermind, and badges
- Forms with validation (detective ID, report a mystery)
- Responsive layout for phones

## Project structure

```
CaseVault/
├── index.html
├── cases.html
├── case.html
├── detective.html
├── agency.html
├── css/
│   ├── base.css        shared styles (header, buttons, cards, footer)
│   ├── home.css
│   ├── cases.css
│   ├── case.css
│   ├── detective.css
│   └── agency.css
└── js/
    ├── data.js         all the cases
    ├── main.js         shared functions (points, ranks, header)
    ├── home.js
    ├── cases.js
    ├── case.js
    ├── detective.js
    └── agency.js
```

Every page loads `data.js` and `main.js` first, then its own script.

## Team

| Member | Part | Files |
|---|---|---|
| Jon Geci | Home page and shared styles | `index.html`, `css/base.css`, `css/home.css`, `js/main.js`, `js/home.js` |
| Jona Dika | Case Files and case data | `cases.html`, `css/cases.css`, `js/data.js`, `js/cases.js` |
| Klea Rexhepi | Investigation page | `case.html`, `css/case.css`, `js/case.js` |
| Ledri Jashari | Detective HQ | `detective.html`, `css/detective.css`, `js/detective.js` |
| Taulant Mecinaj | The Agency | `agency.html`, `css/agency.css`, `js/agency.js` |

Team Lead: Klea Rexhepi

Each member worked on their own branch and opened a Pull Request, which the Team Lead reviewed and merged into `main`.

## Technologies

- HTML (semantic tags, forms, tables)
- CSS (flexbox, grid, transitions, animations, media queries)
- JavaScript (DOM, events, form validation, `localStorage`, `fetch()`)
