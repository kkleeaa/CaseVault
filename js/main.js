
/* =========================================================
   CASE VAULT — main.js
   👤 Jon Geci (Site shell + Home)
   Loaded on EVERY page. Small helper functions that all
   pages use:
   - isSolved(id)       -> true or false
   - getSolved(id)      -> the saved result of a case
   - getTotalPoints()   -> all points added together
   - getSolvedCount()   -> how many cases are solved
   - getRankName(pts)   -> "🔍 Rookie", "🕵️ Inspector", ...
   - getDifficultyClass -> CSS class for the difficulty pill
   - updateRankBadge()  -> shows rank + points in the header

   How we save in localStorage:
   "solved-cookie-heist" -> {"points":85,"hints":1,"wrong":0}
   "detective"           -> {"name":"Klea","avatar":"🦊",...}
   "currentCase"         -> "cookie-heist"
   ========================================================= */

function isSolved(caseId) {
    if (localStorage.getItem("solved-" + caseId) === null) {
        return false;
    } else {
        return true;
    }
}

function getSolved(caseId) {
    const saved = localStorage.getItem("solved-" + caseId);
    return JSON.parse(saved); // null if the case is not solved
}

function getTotalPoints() {
    let total = 0;

    cases.forEach((item) => {
        if (isSolved(item.id)) {
            total = total + getSolved(item.id).points;
        }
    });

    return total;
}

function getSolvedCount() {
    let count = 0;

    cases.forEach((item) => {
        if (isSolved(item.id)) {
            count = count + 1;
        }
    });

    return count;
}

function getRankName(points) {
    if (points >= 520) {
        return "👑 Mastermind";
    } else if (points >= 400) {
        return "⭐ Chief Detective";
    } else if (points >= 250) {
        return "🕵️ Inspector";
    } else if (points >= 100) {
        return "🧐 Junior Sleuth";
    } else {
        return "🔍 Rookie";
    }
}

function getDifficultyClass(difficulty) {
    if (difficulty === "Easy") {
        return "easy";
    } else if (difficulty === "Medium") {
        return "medium";
    } else if (difficulty === "Hard") {
        return "hard";
    } else {
        return "top-secret";
    }
}

function updateRankBadge() {
    const badge = document.querySelector("#rank-badge");
    const points = getTotalPoints();

    let label;

    if (localStorage.getItem("detective") === null) {
        label = getRankName(points);
    } else {
        const detective = JSON.parse(localStorage.getItem("detective"));
        label = detective.avatar + " " + detective.name;
    }

    badge.innerHTML = label + " · <strong>" + points + " pts</strong>";
}

updateRankBadge();


