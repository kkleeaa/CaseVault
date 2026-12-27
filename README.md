# Case Vault

Case Vault is a detective game website. The player opens case files, questions suspects, looks at the evidence and tries to find out who is guilty. Every case starts with 100 points. Hints and wrong accusations cost points, and the points from solved cases add up to a detective rank.

Project for the web programming course at FIEK, made with HTML, CSS and JavaScript. The Case Files page is also built with React and React Bootstrap in the `react` folder.

**Live demo:** https://kkleeaa.github.io/CaseVault/

## How to run

### Online

Open the live demo: https://kkleeaa.github.io/CaseVault/

### On your computer

1. Clone the repository:

   ```
   git clone https://github.com/kkleeaa/CaseVault.git
   ```

2. Open the `CaseVault` folder and open `index.html` in a browser. No installation is needed.

When the page is opened directly from a file, the browser may block `fetch()`. In that case Detective HQ shows a built-in list of rival detectives. To load them from `data/rivals.json`, use the live demo or a local server such as the Live Server extension in VS Code.

### React app

The React app is the Case Files page (case cards, progress, search and filters, case details). It needs [Node.js](https://nodejs.org) (LTS).

```
cd CaseVault/react
npm install
npm run dev
```

Then open the address shown in the terminal (usually `http://localhost:5173`).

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
├── js/
│   ├── data.js         all the cases
│   ├── main.js         shared functions (points, ranks, header)
│   ├── home.js
│   ├── cases.js
│   ├── case.js
│   ├── detective.js
│   └── agency.js
├── data/
│   └── rivals.json     other detectives for Detective HQ
├── images/
│   └── team/           team photos
└── react/              React app (Vite + React Bootstrap)
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx            starts the app
        ├── App.jsx             state, filters and all the components together
        ├── index.css
        ├── data/
        │   └── cases.js        the cases
        ├── utils/
        │   └── helpers.js      saving solved cases, difficulty colors
        └── components/
            ├── AppNavbar.jsx
            ├── PageHeader.jsx      title and progress bar
            ├── FilterBar.jsx       search and filters
            ├── CaseGrid.jsx
            ├── CaseCard.jsx
            ├── EmptyState.jsx      message when no case matches
            ├── CaseDetailsModal.jsx
            └── Footer.jsx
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
- React, React Bootstrap and Vite (`react` folder)
- GitHub Pages (hosting)

## Tested in

Google Chrome and Microsoft Edge, on desktop and mobile view.

## Links

- Repository: https://github.com/kkleeaa/CaseVault
- Live demo: https://kkleeaa.github.io/CaseVault/
- Kanban board: https://github.com/users/kkleeaa/projects/1 
- Pull Requests: https://github.com/kkleeaa/CaseVault/pulls?q=is%3Apr
