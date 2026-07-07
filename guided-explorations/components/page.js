/* ==========================================================
   STILL HEART GUIDED EXPLORATIONS
   PAGE COMPONENT
   ========================================================== */

function createPage(options = {}) {

    const page = document.createElement("section");

    page.className = "ge-page";

    page.innerHTML = `

        <div class="ge-frame">

            <main class="ge-content ${options.width || "narrow"} ${options.centred ? "ge-centred" : ""}">

                ${options.eyebrow ? `<div class="ge-eyebrow">${options.eyebrow}</div>` : ""}

                ${options.ruleTop ? `<div class="ge-rule"></div>` : ""}

                ${options.title ? `<h1 class="ge-heading">${options.title}</h1>` : ""}

                ${options.lead ? `<p class="ge-lead">${options.lead}</p>` : ""}

                ${options.content || ""}

                ${options.ruleBottom ? `<div class="ge-rule"></div>` : ""}

            </main>

            <footer>

                <div class="ge-nav">

                    ${options.back ?
                        `<button class="ge-button secondary" onclick="GE.previous()">${options.back}</button>`
                        : ""
                    }

                    ${options.next ?
                        `<button class="ge-button primary" onclick="GE.next()">${options.next}</button>`
                        : ""
                    }

                </div>

                <div class="ge-footer">

                    <img src="../assets/logos/still-heart-logo-gold.png"
                         alt="Still Heart">

                    <span>Still Heart Psychology</span>

                </div>

            </footer>

        </div>

    `;

    return page;

}