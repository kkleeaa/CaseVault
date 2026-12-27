/* Detective HQ - registration, progress and rival detectives */
(function () {
    const form = document.getElementById("detective-form");
    const layout = document.querySelector(".registration-layout");
    const idCard = document.getElementById("detective-id-card");
    const submitButton = form.querySelector('button[type="submit"]');
    const resetButton = document.getElementById("reset-progress");

    const profileKey = "detective";
    const rankSteps = document.querySelectorAll("#rank-ladder li");
    const ranks = Array.from(rankSteps, function (step) { return step.textContent; });
    const oldAvatars = {
        detective: "🕵️",
        magnifier: "🔍",
        owl: "🦉",
        fox: "🦊"
    };

    function readStorage(key, fallback) {
        try {
            const item = localStorage.getItem(key);
            return item === null ? fallback : JSON.parse(item);
        } catch (error) {
            return fallback;
        }
    }

    let profile = readStorage(profileKey, null);
    if (!profile || typeof profile !== "object" || !profile.name) {
        profile = null;
    } else if (Object.hasOwn(oldAvatars, profile.avatar)) {
        // Older IDs stored a word like "fox". The shared header expects the emoji.
        profile.avatar = oldAvatars[profile.avatar];
        try {
            localStorage.setItem(profileKey, JSON.stringify(profile));
        } catch (error) {
            // The ID card can still display the converted avatar in this tab.
        }
    }

    function element(tag, text, className) {
        const item = document.createElement(tag);
        item.textContent = text;
        if (className) item.className = className;
        return item;
    }

    const message = element("p", "", "form-message");
    message.setAttribute("role", "alert");
    message.hidden = true;
    form.appendChild(message);

    function showMessage(text) {
        message.textContent = text;
        message.hidden = !text;
    }

    function updateSubmitButton() {
        submitButton.disabled = !form.elements.oath.checked;
    }

    function showRegistration() {
        form.hidden = false;
        layout.classList.remove("registered");
        idCard.replaceChildren(element("p", "Your detective ID will appear here after registration."));
        submitButton.textContent = profile ? "Save detective ID" : "Create detective ID";
        updateSubmitButton();
    }

    function editProfile() {
        showRegistration();
        ["name", "email", "age", "avatar", "specialty", "motto"].forEach(function (field) {
            form.elements[field].value = profile[field] || "";
        });
        form.elements.oath.checked = Boolean(profile.oath);
        updateSubmitButton();
        form.elements.name.focus();
    }

    function renderProfile() {
        if (!profile) {
            showRegistration();
            return;
        }

        form.hidden = true;
        layout.classList.add("registered");

        const card = element("div", "", "id-card");
        card.appendChild(element("span", profile.avatar || "🕵️", "icon-circle"));
        card.appendChild(element("span", "DETECTIVE ID", "label"));
        card.appendChild(element("h4", profile.name));
        card.appendChild(element("p", "Email: " + profile.email));
        card.appendChild(element("p", "Age: " + profile.age));
        card.appendChild(element("p", "Specialty: " + profile.specialty));
        card.appendChild(element("p", profile.motto, "id-motto"));
        const edit = element("button", "Edit ID", "btn btn-white");
        edit.type = "button";
        edit.addEventListener("click", editProfile);
        card.appendChild(edit);
        idCard.replaceChildren(card);
    }

    form.addEventListener("input", function () {
        showMessage("");
        updateSubmitButton();
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const detective = {
            name: form.elements.name.value.trim(),
            email: form.elements.email.value.trim(),
            age: Number(form.elements.age.value),
            avatar: form.elements.avatar.value,
            specialty: form.elements.specialty.value,
            motto: form.elements.motto.value.trim(),
            oath: form.elements.oath.checked
        };

        if (!detective.name || !detective.email || !detective.age ||
            !detective.avatar || !detective.specialty || !detective.motto || !detective.oath) {
            showMessage("Please complete every field and accept the detective oath.");
            return;
        }
        if (/[<>]/.test(detective.name)) {
            showMessage("Please enter a detective name without angle brackets.");
            return;
        }
        if (!form.checkValidity() || !Number.isInteger(detective.age) ||
            detective.age < 1 || detective.age > 120) {
            form.reportValidity();
            return;
        }

        try {
            localStorage.setItem(profileKey, JSON.stringify(detective));
        } catch (error) {
            showMessage("Your browser could not save the ID. Please check its storage settings.");
            return;
        }

        profile = detective;
        showMessage("");
        renderProfile();
        updateProgress();
        idCard.querySelector("button").focus();
    });

    // The investigation page saves one result per case. Titles and difficulty
    // come from data.js, while getSolved reads the first score and hint count.
    function historyEntries() {
        const entries = [];
        cases.forEach(function (item) {
            const result = getSolved(item.id);
            if (result) {
                entries.push({
                    title: item.title,
                    difficulty: item.difficulty,
                    points: result.points,
                    hints: result.hints
                });
            }
        });
        return entries;
    }

    function renderHistory(entries) {
        const body = document.getElementById("history-body");
        body.replaceChildren();

        if (entries.length === 0) {
            const row = document.createElement("tr");
            const cell = element("td", "No cases solved yet.");
            cell.colSpan = 4;
            row.appendChild(cell);
            body.appendChild(row);
            return;
        }

        entries.forEach(function (entry) {
            const row = document.createElement("tr");
            [entry.title, entry.difficulty, entry.points, "Solved"].forEach(function (value) {
                row.appendChild(element("td", value));
            });
            body.appendChild(row);
        });
    }

    function updateProgress() {
        const entries = historyEntries();
        const total = getTotalPoints();
        const solved = entries.length;
        const rank = getRankName(total);

        const badges = {
            "first-case": solved >= 1,
            "sharp-eye": solved >= 3,
            "no-hints": entries.some(function (entry) { return entry.hints === 0; }),
            "perfect-case": entries.some(function (entry) { return entry.points === 100; }),
            "top-secret": entries.some(function (entry) { return entry.difficulty === "Top Secret"; }),
            mastermind: rank === ranks[ranks.length - 1]
        };

        const badgeRules = {
            "first-case": "Solve one case",
            "sharp-eye": "Solve three cases",
            "no-hints": "Solve a case without hints",
            "perfect-case": "Earn 100 points in a case",
            "top-secret": "Solve a Top Secret case",
            mastermind: "Reach Mastermind rank"
        };

        let earned = 0;
        Object.keys(badges).forEach(function (key) {
            const badge = document.getElementById("badge-" + key);
            const unlocked = badges[key];
            badge.classList.toggle("unlocked", unlocked);
            badge.querySelector("p").textContent = (unlocked ? "Unlocked — " : "Locked — ") + badgeRules[key];
            if (unlocked) earned++;
        });

        document.getElementById("current-rank").textContent = rank;
        document.getElementById("total-points").textContent = total;
        document.getElementById("cases-solved").textContent = solved;
        document.getElementById("badges-earned").textContent = earned;
        updateRankBadge();

        const current = ranks.indexOf(rank);
        rankSteps.forEach(function (item, index) {
            item.classList.toggle("completed", index < current);
            item.textContent = ranks[index];
            if (index === current) {
                item.setAttribute("aria-current", "step");
                item.textContent += " (current rank)";
            } else {
                item.removeAttribute("aria-current");
            }
        });

        renderHistory(entries);
        const hasNotes = cases.some(function (item) {
            return localStorage.getItem("notes-" + item.id) !== null;
        });
        resetButton.disabled = !profile && solved === 0 && !hasNotes && !localStorage.getItem("currentCase");
    }

    function renderRivals(rivals) {
        const list = document.getElementById("rivals-list");
        list.replaceChildren();
        rivals.slice().sort(function (a, b) {
            return b.points - a.points;
        }).forEach(function (rival) {
            const item = document.createElement("li");
            item.appendChild(element("strong", rival.name));
            item.appendChild(element("span", getRankName(rival.points) + " · " + rival.points + " pts"));
            list.appendChild(item);
        });
    }

    // Local fictional rivals are loaded asynchronously; handle file:// or offline errors.
    fetch("data/rivals.json")
        .then(function (response) {
            if (!response.ok) throw new Error("Could not load rivals");
            return response.json();
        })
        .then(renderRivals)
        .catch(function () {
            renderRivals([
                { name: "Detective Raven", points: 460 },
                { name: "Inspector Finch", points: 320 },
                { name: "Agent Fox", points: 180 }
            ]);
        });

    resetButton.addEventListener("click", function () {
        if (!window.confirm("Reset your detective ID, case notes and all case progress?")) return;

        // Only remove data belonging to this game, including unsolved cases' notes.
        localStorage.removeItem(profileKey);
        localStorage.removeItem("currentCase");
        cases.forEach(function (item) {
            localStorage.removeItem("solved-" + item.id);
            localStorage.removeItem("notes-" + item.id);
        });

        profile = null;
        form.reset();
        showMessage("");
        renderProfile();
        updateProgress();
        form.elements.name.focus();
    });

    renderProfile();
    updateProgress();
})();
