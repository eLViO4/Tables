document.addEventListener("DOMContentLoaded", async () => {
    const container = document.getElementById("euro-navbar-placeholder");
    if (!container) return;

    const configPath = container.dataset.config || "seasons.json";

    try {
        const response = await fetch(configPath);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();

        const linksHtml = data.seasons.map(season => {
            return `<li><a class="dropdown-item" href="${season}.html">${season}</a></li>`;
        }).join("\n                        ");

        container.innerHTML = `
<nav class="navbar navbar-expand-lg euro-navbar">
    <div class="container-fluid">
        <a class="navbar-brand euro-brand" href="${data.homeLink}">${data.homeText}</a>

        <!-- Бургер-кнопка -->
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
                data-bs-target="#euroNavbar" aria-controls="euroNavbar"
                aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>

        <!-- Меню -->
        <div class="collapse navbar-collapse" id="euroNavbar">
            <ul class="navbar-nav ms-auto">
                <li class="nav-item dropdown">
                    <a class="nav-link euro-link dropdown-toggle"
                       href="#"
                       id="seasonsDropdown"
                       role="button"
                       data-bs-toggle="dropdown"
                       aria-expanded="false">
                        ${data.dropdownTitle}
                    </a>
                    <ul class="dropdown-menu euro-dropdown" aria-labelledby="seasonsDropdown">
                        ${linksHtml}
                    </ul>
                </li>
            </ul>
        </div>
    </div>
</nav>`;
    } catch (err) {
        console.error("Не удалось загрузить меню Euro из JSON:", err);
    }
});