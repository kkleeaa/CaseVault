let casePoints = 100;
let hintsUsed = 0;
let wrongGuesses = 0;

const caseId = localStorage.getItem("currentCase");
let currentCase = null;

cases.forEach((item) => {
    if (item.id === caseId) {
        currentCase = item;
    }
});

function showError(title, text) {
    document.querySelector("#case-content").style.display = "none";
    document.querySelector("#case-error").style.display = "block";
    document.querySelector("#error-title").textContent = title;
    document.querySelector("#error-text").textContent = text;
}

function showCaseHeader() {
    document.querySelector("#case-number").textContent = "CASE #" + currentCase.number;
    document.querySelector("#case-icon").textContent = currentCase.icon;
    document.querySelector("#case-title").textContent = currentCase.title;
    document.querySelector("#case-location").textContent = "📍 " + currentCase.location;

    const difficulty = document.querySelector("#case-difficulty");
    difficulty.textContent = currentCase.difficulty;
    difficulty.classList.add(getDifficultyClass(currentCase.difficulty));

    if (isSolved(currentCase.id)) {
        const banner = document.querySelector("#solved-banner");
        banner.style.display = "block";
        banner.textContent = "✅ You already cracked this case for " + getSolved(currentCase.id).points +
            " pts. Play again for fun, your score won't change.";
    }
}

function showStory() {
    const storyBox = document.querySelector("#case-story");

    currentCase.story.forEach((paragraph) => {
        const p = document.createElement("p");
        p.textContent = paragraph;
        storyBox.appendChild(p);
    });
}

function showSuspects() {
    const grid = document.querySelector("#suspect-grid");

    currentCase.suspects.forEach((suspect) => {
        const card = document.createElement("article");
        card.classList.add("card");
        card.classList.add("suspect-card");

        card.innerHTML =
            '<div class="suspect-head">' +
                '<div class="icon-circle">' + suspect.icon + '</div>' +
                '<div>' +
                    '<h3>' + suspect.name + '</h3>' +
                    '<p class="suspect-role">' + suspect.role + '</p>' +
                '</div>' +
            '</div>' +
            '<div class="suspect-details">' +
                '<p class="alibi"><em>"' + suspect.alibi + '"</em></p>' +
                '<p class="motive"><strong>Possible motive:</strong> ' + suspect.motive + '</p>' +
            '</div>';

        const button = document.createElement("button");
        button.type = "button";
        button.classList.add("btn");
        button.classList.add("btn-white");
        button.textContent = "🗣️ Interrogate";

        button.addEventListener("click", () => {
            card.classList.toggle("questioned");
        });

        card.appendChild(button);
        grid.appendChild(card);
    });
}

function showEvidence() {
    const board = document.querySelector("#evidence-board");

    currentCase.evidence.forEach((item) => {
        const note = document.createElement("button");
        note.type = "button";
        note.classList.add("note");

        note.innerHTML =
            '<span class="note-pin">📌</span>' +
            '<span class="note-icon">' + item.icon + '</span>' +
            '<span class="note-name">' + item.name + '</span>' +
            '<span class="note-hint">Click to inspect</span>' +
            '<span class="note-detail">' + item.detail + '</span>';

        note.addEventListener("click", () => {
            note.classList.toggle("open");
        });

        board.appendChild(note);
    });
}

function losePoints(amount) {
    casePoints = casePoints - amount;

    if (casePoints < 10) {
        casePoints = 10;
    }

    document.querySelector("#case-points").textContent = casePoints;
}

function createHints() {
    const list = document.querySelector("#hint-list");

    currentCase.hints.forEach((hint) => {
        const li = document.createElement("li");
        li.classList.add("hint-locked");
        li.textContent = hint;
        list.appendChild(li);
    });
}

const hintButton = document.querySelector("#hint-button");

hintButton.addEventListener("click", () => {
    const nextHint = document.querySelector(".hint-locked");

    if (nextHint === null) {
        return;
    }

    nextHint.classList.remove("hint-locked");
    hintsUsed = hintsUsed + 1;
    losePoints(15);

    if (document.querySelector(".hint-locked") === null) {
        hintButton.textContent = "No more hints!";
    }
});

function setupNotebook() {
    const notes = document.querySelector("#notes");
    const savedNotes = localStorage.getItem("notes-" + currentCase.id);

    if (savedNotes === null) {
        notes.value = "";
    } else {
        notes.value = savedNotes;
    }

    document.querySelector("#save-notes").addEventListener("click", () => {
        localStorage.setItem("notes-" + currentCase.id, notes.value);
        document.querySelector("#save-status").textContent = "✓ Notes saved!";
    });
}

function showAccuseButtons() {
    const container = document.querySelector("#accuse-buttons");
    const feedback = document.querySelector("#feedback");

    currentCase.suspects.forEach((suspect) => {
        const button = document.createElement("button");
        button.type = "button";
        button.classList.add("accuse-button");
        button.innerHTML = '<span class="accuse-icon">' + suspect.icon + '</span>' + suspect.name;

        let ruledOut = false;

        button.addEventListener("click", () => {
            if (ruledOut === true) {
                return;
            }

            if (suspect.name === currentCase.culprit) {
                solveCase();
            } else {
                wrongGuesses = wrongGuesses + 1;
                losePoints(20);
                ruledOut = true;
                button.classList.add("innocent");
                feedback.textContent = "❌ " + suspect.name + " is innocent! You lost 20 points. Keep digging...";
            }
        });

        container.appendChild(button);
    });
}

function solveCase() {
    const alreadySolved = isSolved(currentCase.id);
    const solvedBefore = getSolvedCount();
    const rankBefore = getRankName(getTotalPoints());

    if (alreadySolved === false) {
        const result = {
            points: casePoints,
            hints: hintsUsed,
            wrong: wrongGuesses
        };
        localStorage.setItem("solved-" + currentCase.id, JSON.stringify(result));
        updateRankBadge();
    }

    document.querySelector("#result-culprit").innerHTML =
        "It was <strong>" + currentCase.culprit + "</strong>!";

    document.querySelector("#result-stats").textContent =
        "⭐ " + casePoints + " pts · 💡 " + hintsUsed + " hints · ❌ " + wrongGuesses + " wrong";

    document.querySelector("#result-explanation").textContent = currentCase.explanation;

    const extra = document.querySelector("#result-extra");
    const rankAfter = getRankName(getTotalPoints());

    if (alreadySolved === true) {
        extra.textContent = "Replay finished. Your first score stays the same.";
    } else if (solvedBefore === 2) {
        extra.textContent = "🔓 A TOP SECRET case is now unlocked in the vault!";
    } else if (rankAfter === rankBefore) {
        if (hintsUsed === 0 && wrongGuesses === 0) {
            extra.textContent = "🏆 Perfect solve: no hints, no mistakes!";
        }
    } else {
        extra.textContent = "🎉 Promotion! You are now: " + rankAfter;
    }

    document.querySelector("#accuse-section").style.display = "none";
    document.querySelector("#result").style.display = "block";
}

if (currentCase === null) {
    showError("No case chosen", "Pick a case from the Case Files first.");
} else if (currentCase.locked === true && getSolvedCount() < 3) {
    showError("🔒 Top Secret", "Solve 3 cases to unlock this file.");
} else {
    showCaseHeader();
    showStory();
    showSuspects();
    showEvidence();
    createHints();
    setupNotebook();
    showAccuseButtons();
}