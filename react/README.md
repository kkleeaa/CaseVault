# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

# Case Vault - React version

This is the Case Files page of Case Vault, built again with **React** and **React Bootstrap**. It is a separate project from the main Case Vault website (HTML, CSS and JavaScript), made to compare the classic approach with React and a UI library.

## What the page does

- Shows all 6 cases as cards
- Search by title, place or description, and filter by difficulty and status
- Opens a case file in a pop-up (modal) with the story, the suspects and the evidence
- "Mark as solved" / "Mark as unsolved" for each case, saved in `localStorage`
- Progress bar and a counter in the navbar
- The Top Secret case stays locked until 3 cases are solved

## How to run

You need **Node.js** (version 20 or newer) from https://nodejs.org. The React project is in the `react` folder of the repository:

```
cd react
npm install
npm run dev
```

Then open the link shown in the terminal (usually http://localhost:5173).

To make the final version for publishing:

```
npm run build
```

The finished site is created in the `dist` folder.

## Project structure

```
src/
├── main.jsx                 starts the app, loads Bootstrap CSS
├── App.jsx                  main component, holds the state
├── index.css                Case Vault colours and styles on top of Bootstrap
├── data/
│   └── cases.js             all the cases
├── utils/
│   └── helpers.js           localStorage and difficulty colour helpers
└── components/
    ├── AppNavbar.jsx        top navigation bar
    ├── PageHeader.jsx       title and progress bar
    ├── FilterBar.jsx        search and filters
    ├── CaseGrid.jsx         grid of cards
    ├── CaseCard.jsx         one case card
    ├── CaseDetailsModal.jsx pop-up with the full case file
    ├── EmptyState.jsx       message when nothing matches
    └── Footer.jsx           page footer
```

## React concepts used

| Concept | Where |
|---|---|
| Components | Every file in `components/` is one component |
| Props | `CaseCard` gets `caseData`, `isSolved`, `isLocked`, `onOpen`; `FilterBar` gets the filter values and functions to change them |
| State (`useState`) | `App.jsx`: search text, difficulty, status, solved cases, the selected case |
| Effects (`useEffect`) | `App.jsx`: saves the solved cases to `localStorage` when they change |
| Lists and keys | `CaseGrid` uses `map()` to create one `CaseCard` per case |
| Conditional rendering | Locked cards, the SOLVED stamp, the empty state message |
| Events | Search input, filter selects, buttons, closing the modal |

## React Bootstrap components used

`Navbar`, `Nav`, `Container`, `Row`, `Col`, `Card`, `Badge`, `Button`, `Form`, `InputGroup`, `ProgressBar`, `Modal`, `Accordion`, `ListGroup`, `Alert`.

## Classic version vs React version

| Classic (HTML/CSS/JS) | React + React Bootstrap |
|---|---|
| HTML is written in `.html` files, cards are made with `createElement` | Cards are components, made with `map()` in JSX |
| The page is updated by hand (`innerHTML`, `classList`) | React updates the page by itself when the state changes |
| All styles written in our own CSS | Layout, grid, forms and the modal come from Bootstrap |
| Filters read `.value` from the selects on every change | Filter values are kept in state and passed down as props |

## Team

| Member | Part | Files |
|---|---|---|
| ________ | Project setup, App, navbar, footer and styles | `package.json`, `vite.config.js`, `index.html`, `main.jsx`, `App.jsx`, `index.css`, `AppNavbar.jsx`, `Footer.jsx` |
| ________ | Data and helpers | `data/cases.js`, `utils/helpers.js` |
| ________ | Search and filters | `FilterBar.jsx`, `EmptyState.jsx` |
| ________ | Case cards and progress | `CaseGrid.jsx`, `CaseCard.jsx`, `PageHeader.jsx` |
| ________ | Case details pop-up and documentation | `CaseDetailsModal.jsx`, `README.md` |
