# 🔀 Case Vault — Team Git workflow

This follows the class guide **"Puna në ekip me Git dhe GitHub"**:
`main → branch → commit → push → Pull Request → review nga Team Lead → merge në main`

- Repository: https://github.com/kkleeaa/CaseVault
- **Team Lead:** Klea (owner of the repo). Reviews and merges every Pull Request.
- **Nobody commits directly to `main`.** Only the Team Lead's very first commit (this README + this file) goes straight to `main`.

## 👥 Who does what

| Person | Branch | Files | Commit message | PR title |
|---|---|---|---|---|
| 1 | `feature/home-and-shared` | `index.html`, `css/base.css`, `css/home.css`, `js/main.js`, `js/home.js` | `Add home page and shared styles` | Add home page and shared styles |
| 2 | `feature/case-files` | `cases.html`, `css/cases.css`, `js/data.js`, `js/cases.js` | `Add case files page and case data` | Add case files page and case data |
| 3 | `feature/investigation-room` | `case.html`, `css/case.css`, `js/case.js` | `Add investigation room page` | Add investigation room page |
| 4 | `feature/detective-hq` | `detective.html`, `css/detective.css`, `js/detective.js` | `Add detective HQ page` | Add detective HQ page |
| 5 | `feature/agency-page` | `agency.html`, `css/agency.css`, `js/agency.js` | `Add agency page` | Add agency page |

Nobody shares a file, so there should be **no merge conflicts**.

> ⚠️ **Merge order:** every page needs `css/base.css` + `js/main.js` (Person 1) and `js/data.js` (Person 2).
> Team Lead: merge **Person 1 first, then Person 2**, then 3, 4 and 5 in any order.

---

## 1️⃣ Team Lead: set up the repo (once)

1. On GitHub: **Settings → Collaborators → Add people** and add the 4 teammates' GitHub usernames. They must accept the email invite.
2. In VS Code terminal, in the folder where you keep projects:

```
git clone https://github.com/kkleeaa/CaseVault.git
cd CaseVault
```

3. Copy `README.md` and `WORKFLOW.md` into the `CaseVault` folder, then:

```
git add .
git commit -m "Initial commit: README and team workflow"
git branch -M main
git push -u origin main
```

---

## 2️⃣ Every member: clone the repo (once)

```
git clone https://github.com/kkleeaa/CaseVault.git
cd CaseVault
```

---

## 3️⃣ Every member: add your part

Replace `feature/your-branch` and the commit message with **your row** from the table above.

```
git switch main
git pull origin main
git switch -c feature/your-branch
```

Now copy **your files** into the `CaseVault` folder. Keep the folders: CSS files go inside `css/`, JS files inside `js/`. Then:

```
git status
git add .
git commit -m "Your commit message"
git push -u origin feature/your-branch
```

Example for Person 3:

```
git switch main
git pull origin main
git switch -c feature/investigation-room
git status
git add .
git commit -m "Add investigation room page"
git push -u origin feature/investigation-room
```

---

## 4️⃣ Every member: open a Pull Request

1. Open https://github.com/kkleeaa/CaseVault
2. Click **Compare & pull request** (or **Pull requests → New pull request**).
3. **base:** `main` ← **compare:** your branch.
4. Title: your PR title from the table.
5. Description, for example:
   > Adds the investigation room page (case.html, css/case.css, js/case.js). To test: open Case Files, click "Open file" on a case, interrogate suspects, use a hint and accuse the culprit.
6. Click **Create pull request**. ❌ Do **not** merge it yourself.

---

## 5️⃣ Team Lead: review and merge

For each PR (Person 1 first, then Person 2):

1. Open the PR → **Files changed**: check that only that person's files are there.
2. Read the code. If something needs fixing, write a comment and ask for changes.
3. If everything is OK: **Merge pull request → Confirm merge**.

After all 5 are merged, everyone updates their computer:

```
git switch main
git pull origin main
```

Then open `index.html` and test the whole site.

---

## 6️⃣ Small follow-up tasks (each in a new branch)

Use a new branch for each small task, for example:

| Task | Who | Branch |
|---|---|---|
| Put the 5 real names in the `team` list in `js/agency.js` | Person 5 | `fix/team-names` |
| Put the names in the README table | Team Lead | `fix/readme-names` |

```
git switch main
git pull origin main
git switch -c fix/team-names
# change the file
git add .
git commit -m "Add real team names"
git push -u origin fix/team-names
```

Then open a Pull Request again → Team Lead merges.

---

## 🆘 If main changed while you're still working

```
git add .
git commit -m "Save my work"
git switch main
git pull origin main
git switch feature/your-branch
git merge main
```

If Git shows a **merge conflict**: open the file in VS Code, keep the right code, delete the `<<<<<<<`, `=======`, `>>>>>>>` lines, then:

```
git add .
git commit -m "Resolve merge conflict"
```
