
/* =========================================================
   CASE VAULT — home.js
   👤 Jon Geci (Site shell + Home)
   1. Featured case (the case with featured: true)
   ========================================================= */

/* ---------- 1. Featured case ---------- */

function showFeaturedCase() {
    const container = document.querySelector("#featured-case");

    cases.forEach((item) => {
        if (item.featured === true) {
            let stamp = "";
            let buttonText = "Investigate →";

            if (isSolved(item.id)) {
                stamp = '<span class="stamp">SOLVED</span>';
                buttonText = "Replay case";
            }

            container.innerHTML =
                '<span class="tab">CASE #' + item.number + '</span>' +
                '<div class="folder featured fade-in">' +
                    '<div class="icon-circle">' + item.icon + '</div>' +
                    '<div>' +
                        '<span class="case-number">' + item.location + '</span>' +
                        '<h3>' + item.title + '</h3>' +
                        '<p>' + item.summary + '</p>' +
                        '<div class="featured-bottom">' +
                            '<span class="pill ' + getDifficultyClass(item.difficulty) + '">' + item.difficulty + '</span>' +
                            stamp +
                            '<a class="btn btn-red" id="featured-button" href="case.html">' + buttonText + '</a>' +
                        '</div>' +
                    '</div>' +
                '</div>';

            // remember which case to open on case.html
            const button = document.querySelector("#featured-button");
            button.addEventListener("click", () => {
                localStorage.setItem("currentCase", item.id);
            });
        }
    });
}

showFeaturedCase();


