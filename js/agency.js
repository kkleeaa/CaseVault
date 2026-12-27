const team = [
    { name: "Jon Geci", photo: "images/team/jon.jpg", area: "Home", work: "Built the home page, shared styles and rank display." },
    { name: "Jona Dika", photo: "images/team/jona.jpg", area: "Case Files", work: "Organized the case data and built the case filters." },
    { name: "Klea Rexhepi", photo: "images/team/klea.jpg", area: "Investigation", work: "Led the team and built the investigation room, from clues to accusations." },
    { name: "Ledri Jashari", area: "Detective HQ", work: "Built detective profiles, badges and case history." },
    { name: "Taulant Mecinaj", area: "The Agency", work: "Built the team cards, mystery reports and frequently asked questions." }
];

const teamGrid = document.getElementById("team-grid");

team.forEach(function (member) {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "card team-card";
    card.setAttribute("aria-expanded", "false");

    let picture;
    if (member.photo) {
        picture = document.createElement("img");
        picture.className = "team-photo";
        picture.src = member.photo;
        picture.alt = "Photo of " + member.name;
    } else {
        picture = document.createElement("span");
        picture.className = "icon-circle";
        picture.setAttribute("aria-hidden", "true");
        picture.textContent = member.name.split(" ").map(part => part[0]).join("");
    }

    const name = document.createElement("strong");
    name.textContent = member.name;

    const area = document.createElement("span");
    area.textContent = member.area;

    const work = document.createElement("span");
    work.className = "member-work";
    work.textContent = member.work;
    work.hidden = true;

    card.addEventListener("click", function () {
        const open = card.classList.toggle("open");
        card.setAttribute("aria-expanded", String(open));
        work.hidden = !open;
    });

    card.append(picture, name, area, work);
    teamGrid.appendChild(card);
});

const reportForm = document.getElementById("report-form");
const reportStatus = document.getElementById("report-status");
const reportKey = "agency-report";

function showPreview(report) {
    const difficulty = document.getElementById("preview-difficulty");
    difficulty.textContent = report.difficulty;
    difficulty.className = "pill " + getDifficultyClass(report.difficulty);
    document.getElementById("preview-title").textContent = report.title;
    document.getElementById("preview-place").textContent = report.place;
    document.getElementById("preview-story").textContent = report.story;
    document.getElementById("preview-author").textContent = "Reported by " + report.name;
    document.getElementById("preview-help").hidden = true;
    document.getElementById("preview-content").hidden = false;
}

reportForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Required text fields must still have a value after removing spaces.
    for (const field of reportForm.querySelectorAll("input[type=text], input[type=email], textarea")) {
        field.value = field.value.trim();
    }
    if (!reportForm.reportValidity()) return;

    const report = Object.fromEntries(new FormData(reportForm));
    report.original = reportForm.elements.original.checked;
    showPreview(report);

    try {
        localStorage.setItem(reportKey, JSON.stringify(report));
        reportStatus.textContent = "Report saved in this browser.";
    } catch {
        reportStatus.textContent = "Preview ready. This browser could not save your report.";
    }
});

reportForm.querySelector("button[type=submit]").disabled = false;
reportForm.addEventListener("input", function () {
    reportStatus.textContent = "";
});

try {
    const saved = JSON.parse(localStorage.getItem(reportKey));
    const fields = ["name", "title", "place", "difficulty", "story"];
    if (saved && fields.every(key => typeof saved[key] === "string" && saved[key].trim())) {
        showPreview(saved);
    }
} catch {
    reportStatus.textContent = "Could not load your last report.";
}

// Keep the native keyboard controls and match the style to the open question.
document.querySelectorAll(".faq details").forEach(function (question) {
    question.addEventListener("toggle", function () {
        question.classList.toggle("open", question.open);
    });
});
