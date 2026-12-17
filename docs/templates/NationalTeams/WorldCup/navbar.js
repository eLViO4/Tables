document.addEventListener("DOMContentLoaded", async () => {
    const container = document.getElementById("wc-navbar-placeholder");
    if (!container) return;

    const configPath = container.dataset.config || "seasons.json";

    try {
        const response = await fetch(configPath);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();

        const dropdownsHtml = data.dropdowns.map(dd => {
            const linksHtml = dd.seasons.map(season => {
                return `<li><a class="dropdown-item" href="${season}.html">${season}</a></li>`;
            }).join("\n                        ");

            return `
                <li class="nav-item dropdown">
                    <a class="nav-link wc-link dropdown-toggle"
                       href="#"
                       id="${dd.id}"
                       role="button"
                       data-bs-toggle="dropdown"
                       aria-expanded="false">
                        ${dd.title}
                    </a>
                    <ul class="dropdown-menu wc-dropdown" aria-labelledby="${dd.id}">
                        ${linksHtml}
                    </ul>
                </li>`;
        }).join("\n");

        container.innerHTML = `
<nav class="navbar navbar-expand-lg wc-navbar">
    <div class="container-fluid">
        <a class="navbar-brand wc-brand" href="${data.homeLink}">${data.homeText}</a>

        <!-- Бургер-кнопка -->
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                data-bs-target="#wcNavbar" aria-controls="wcNavbar"
                aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>

        <!-- Меню -->
        <div class="collapse navbar-collapse" id="wcNavbar">
            <ul class="navbar-nav ms-auto">
                ${dropdownsHtml}
            </ul>
        </div>
    </div>
</nav>`;
    } catch (err) {
        console.error("Не удалось загрузить меню World Cup из JSON:", err);
    }
});