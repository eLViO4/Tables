document.addEventListener("DOMContentLoaded", async () => {
    const container = document.getElementById("ucl-navbar-placeholder");
    if (!container) return;

    // Позволяет при необходимости указать свой путь к json через data-config, по умолчанию берет seasons.json
    const configPath = container.dataset.config || "seasons.json";

    try {
        const response = await fetch(configPath);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();

        const currentPage = window.location.pathname.split("/").pop();

        const dropdownsHtml = data.dropdowns.map(group => {
            const linksHtml = group.seasons.map(season => {
                const fileName = `${season}.html`;
                const label = season.replace("-", "–"); // превращает обычный дефис в короткое тире для красоты
                const activeClass = currentPage === fileName ? " active" : "";
                return `<a class="dropdown-item${activeClass}" href="${fileName}">${label}</a>`;
            }).join("\n                        ");

            return `
                <li class="nav-item dropdown">
                    <a class="ucl-link dropdown-toggle" href="#" id="${group.id}" role="button"
                       data-toggle="dropdown" aria-expanded="false">
                        ${group.title}
                    </a>
                    <div class="dropdown-menu ucl-dropdown" aria-labelledby="${group.id}">
                        ${linksHtml}
                    </div>
                </li>`;
        }).join("\n");

        container.innerHTML = `
<nav class="ucl-navbar navbar navbar-expand-lg">
    <div class="container-fluid">
        <a href="${data.homeLink}" class="ucl-brand">${data.homeText}</a>

        <button class="navbar-toggler" type="button" data-toggle="collapse"
                data-target="#uclNavbar" aria-controls="uclNavbar"
                aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon">☰</span>
        </button>

        <div class="collapse navbar-collapse" id="uclNavbar">
            <ul class="navbar-nav ml-auto">
                ${dropdownsHtml}
            </ul>
        </div>
    </div>
</nav>`;
    } catch (err) {
        console.error("Не удалось загрузить меню из JSON:", err);
    }
});