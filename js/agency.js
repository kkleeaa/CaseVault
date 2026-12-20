const teamMembers = [
    { name: "Jon Geci", role: "Home and shared styles" },
    { name: "Jona Dika", role: "Case Files and case data" },
    { name: "Klea Rexhepi", role: "Team lead and Investigation" },
    { name: "Ledri Jashari", role: "Detective HQ" },
    { name: "Taulant Mecinaj", role: "The Agency" }
];

const teamGrid = document.getElementById("team-grid");

for (const member of teamMembers) {
    const card = document.createElement("article");
    card.className = "card team-member";

    const name = document.createElement("h3");
    name.textContent = member.name;
    const role = document.createElement("p");
    role.textContent = member.role;

    card.append(name, role);
    teamGrid.appendChild(card);
}

const reportForm = document.getElementById("report-form");
const previewHelp = document.getElementById("preview-help");
const previewContent = document.getElementById("preview-content");

reportForm.addEventListener("input", function (event) {
    const field = event.target;
    if (field.type === "text" || field.type === "textarea") {
        field.setCustomValidity(field.value.trim() ? "" : "Please enter some text.");
    }

    previewContent.hidden = true;
    previewHelp.hidden = false;
});

reportForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const report = new FormData(reportForm);
    document.getElementById("preview-title").textContent = report.get("title").trim();
    document.getElementById("preview-meta").textContent = report.get("place").trim() + " · " + report.get("difficulty");
    document.getElementById("preview-story").textContent = report.get("story").trim();
    document.getElementById("preview-author").textContent = "Reported by " + report.get("name").trim();

    previewHelp.hidden = true;
    previewContent.hidden = false;
    document.getElementById("report-preview").scrollIntoView({ block: "nearest" });
});

reportForm.querySelector("button").disabled = false;
