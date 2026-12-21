/* Detective HQ - registration, progress and rival detectives */
(function () {
    const form = document.getElementById("detective-form");
    const layout = document.querySelector(".registration-layout");
    const idCard = document.getElementById("detective-id-card");
    const submitButton = form.querySelector('button[type="submit"]');
    const resetButton = document.getElementById("reset-progress");

    const profileKey = "detective";
    const solvedKeys = ["solvedCases", "caseVaultSolved", "casevault_solved", "solved"];
    const avatars = {
        detective: "🕵️",
        magnifier: "🔍",
        owl: "🦉",
        fox: "🦊"
    };
    const ranks = ["Rookie", "Investigator", "Detective", "Inspector", "Mastermind"];
    const rankPoints = [0, 100, 200, 350, 500];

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
        card.appendChild(element("span", avatars[profile.avatar] || "🕵️", "icon-circle"));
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

    /* Use the shared progress helpers (main.js) when available.
       The local fallback also lets HQ run before the other pages are finished. */
    function savedCases() {
        if (typeof getSolved === "function") {
            const saved = getSolved();
            if (saved && typeof saved === "object") return saved;
        }
        for (const key of solvedKeys) {
            const saved = readStorage(key, null);
            if (saved && typeof saved === "object") return saved;
        }
        return {};
    }

    function findCase(id) {
        const allCases = typeof CASES !== "undefined" ? CASES :
            typeof cases !== "undefined" ? cases : [];
        if (Array.isArray(allCases)) {
            return allCases.find(function (item) {
                return String(item.id) === String(id);
            }) || {};
        }
        return allCases[id] || {};
    }

    function historyEntries(saved) {
        const entries = Array.isArray(saved) ? saved.map(function (record, index) {
            if (record && typeof record === "object") {
                return [record.id || record.caseId || index, record];
            }
            return [record, true];
        }) : Object.entries(saved);

        return entries.filter(function (entry) {
            const value = entry[1];
            return value !== false && value !== null && value !== undefined &&
                !(typeof value === "object" && value.solved === false);
        }).map(function (entry) {
            const id = entry[0];
            const value = entry[1];
            const record = typeof value === "object" ? value : {};
            const details = findCase(id);
            const rawPoints = typeof value === "number" ? value :
                record.points ?? record.score ?? 0;
            return {
                title: record.title || record.name || details.title || details.name || String(id),
                difficulty: record.difficulty || details.difficulty || "—",
                points: Math.max(0, Number(rawPoints) || 0),
                hints: record.hintsUsed ?? record.hints,
                allClues: record.allClues === true || record.allEvidence === true
            };
        });
    }

    function rankName(points) {
        if (typeof getRankName === "function") {
            const name = getRankName(points);
            if (ranks.includes(name)) return name;
        }
        let rank = ranks[0];
        rankPoints.forEach(function (minimum, index) {
            if (points >= minimum) rank = ranks[index];
        });
        return rank;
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
        const entries = historyEntries(savedCases());
        const total = typeof getTotalPoints === "function" ?
            Number(getTotalPoints()) || 0 : entries.reduce(function (sum, entry) {
                return sum + entry.points;
            }, 0);
        const solved = typeof getSolvedCount === "function" ?
            Number(getSolvedCount()) || 0 : entries.length;
        const rank = rankName(total);

        const badges = {
            "first-case": solved >= 1,
            "sharp-eye": solved >= 3 || entries.some(function (entry) { return entry.allClues; }),
            "no-hints": entries.some(function (entry) {
                return entry.hints === 0 || (entry.hints === undefined && entry.points === 100);
            }),
            "perfect-case": entries.some(function (entry) { return entry.points === 100; }),
            "top-secret": entries.some(function (entry) {
                return String(entry.difficulty).toLowerCase().replace(/[-_]/g, " ") === "top secret";
            }),
            mastermind: rank === "Mastermind"
        };

        const badgeRules = {
            "first-case": "Solve one case",
            "sharp-eye": "Inspect all clues in a solved case or solve three cases",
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
        document.getElementById("rank-badge").textContent = "🔍 " + rank + " · " + total + " pts";

        const current = ranks.indexOf(rank);
        document.querySelectorAll("#rank-ladder li").forEach(function (item, index) {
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
        resetButton.disabled = !profile && solved === 0 && total === 0 && !hasSavedNotes();
    }

    function hasSavedNotes() {
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (/^(notebook|case[-_]?notes?|notes)([-_]|$)/i.test(key)) return true;
        }
        return false;
    }

    function renderRivals(rivals) {
        const list = document.getElementById("rivals-list");
        list.replaceChildren();
        rivals.slice().sort(function (a, b) {
            return b.points - a.points;
        }).forEach(function (rival) {
            const item = document.createElement("li");
            item.appendChild(element("strong", rival.name));
            item.appendChild(element("span", rankName(rival.points) + " · " + rival.points + " pts"));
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
        if (!window.confirm("Reset your detective ID and all case progress?")) return;

        // Clear game progress only, leaving other sites' or unrelated saved data alone.
        const keys = [profileKey, ...solvedKeys, "totalPoints", "badges", "caseVaultProgress",
            "casevault_progress", "notes", "notebook"];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (/^(notebook|case[-_]?notes?|notes)([-_]|$)/i.test(key) ||
                /^(casevault|caseVault)[-_]?(solved|points|badges|notes|progress|profile|detective)/i.test(key)) {
                keys.push(key);
            }
        }
        keys.forEach(function (key) { localStorage.removeItem(key); });

        profile = null;
        form.reset();
        renderProfile();
        updateProgress();
        form.elements.name.focus();
    });

    renderProfile();
    updateProgress();
})();
