
const caseGrid = document.querySelector("#case-grid");
const difficultySelect = document.querySelector("#difficulty");
const statusSelect = document.querySelector("#status");
const emptyMessage = document.querySelector("#empty-message");
const solvedCount = getSolvedCount();



function createCaseCard(item) {
    const card = document.createElement("article");
    card.classList.add("case-card");
    card.classList.add("fade-in");


    const tab = document.createElement("span");
    tab.classList.add("tab");
    tab.textContent = "CASE #" + item.number;


    const folder = document.createElement("div");
    folder.classList.add("folder");

    const bottom = document.createElement("div");
    bottom.classList.add("case-bottom");
    bottom.innerHTML = '<span class="pill ' + getDifficultyClass(item.difficulty) + '">' + item.difficulty + '</span>';

    if (item.locked === true && solvedCount < 3) {
 
        card.classList.add("locked");

        folder.innerHTML =
            '<div class="icon-circle">❓</div>' +
            '<h2>█████ ████ ██████</h2>' +
            '<p class="case-location">📍 Location: classified</p>' +
            '<p>This file is sealed. Only proven detectives may open it.</p>';

        const lockMessage = document.createElement("span");
        lockMessage.classList.add("lock-message");
        lockMessage.textContent = "🔒 Solve " + (3 - solvedCount) + " more";
        bottom.appendChild(lockMessage);
    } else {
        let stamp = "";
        let points = "";
        let buttonText = "Open file →";

        if (isSolved(item.id)) {
            stamp = '<span class="stamp">SOLVED</span>';
            points = '<p class="case-points">⭐ You earned ' + getSolved(item.id).points + ' pts</p>';
            buttonText = "Replay";
        }

        folder.innerHTML =
            '<div class="case-top">' +
                '<div class="icon-circle">' + item.icon + '</div>' +
                stamp +
            '</div>' +
            '<h2>' + item.title + '</h2>' +
            '<p class="case-location">📍 ' + item.location + '</p>' +
            '<p>' + item.summary + '</p>' +
            points;

        const link = document.createElement("a");
        link.classList.add("btn");
        link.classList.add("btn-red");
        link.href = "case.html";
        link.textContent = buttonText;

     
        link.addEventListener("click", () => {
            localStorage.setItem("currentCase", item.id);
        });

        bottom.appendChild(link);
    }

    folder.appendChild(bottom);
    card.appendChild(tab);
    card.appendChild(folder);
    return card;
}



function showCases() {
    const difficulty = difficultySelect.value;
    const status = statusSelect.value;
    let shownCount = 0;

    caseGrid.innerHTML = "";

    cases.forEach((item) => {
        let matchesDifficulty = false;
        if (difficulty === "all" || item.difficulty === difficulty) {
            matchesDifficulty = true;
        }

        let matchesStatus = false;
        if (status === "all") {
            matchesStatus = true;
        } else if (status === "solved" && isSolved(item.id)) {
            matchesStatus = true;
        } else if (status === "unsolved" && isSolved(item.id) === false) {
            matchesStatus = true;
        }

        if (matchesDifficulty && matchesStatus) {
            caseGrid.appendChild(createCaseCard(item));
            shownCount = shownCount + 1;
        }
    });

    if (shownCount === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }
}

difficultySelect.addEventListener("change", showCases);
statusSelect.addEventListener("change", showCases);



function showProgress() {
    let totalCases = 0;
    cases.forEach(() => {
        totalCases = totalCases + 1;
    });

    document.querySelector("#progress-text").textContent =
        solvedCount + " of " + totalCases + " cases solved";

    document.querySelector("#progress-fill").style.width =
        (solvedCount / totalCases) * 100 + "%";
}

showCases();
showProgress();


