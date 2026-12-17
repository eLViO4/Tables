document.addEventListener("DOMContentLoaded", async () => {
    const container = document.getElementById("uec-navbar-placeholder");
    if (!container) return;

    const configPath = container.dataset.config || "seasons.json";

    try {
        const response = await fetch(configPath);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();

        const linksHtml = data.seasons.map(season => {
            const label = season.replace("-", "–");
            return `<a class="dropdown-item" href="${season}.html">${label}</a>`;
        }).join("\n                        ");

        container.innerHTML = `
<nav class="navbar navbar-expand-lg uec-navbar">
    <div class="container-fluid">
        <a class="navbar-brand uec-brand" href="${data.homeLink}">${data.homeText}</a>

        <!-- Бургер-кнопка -->
        <button class="navbar-toggler" type="button" data-toggle="collapse"
                data-target="#uecNavbar" aria-controls="uecNavbar"
                aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>

        <!-- Меню -->
        <div class="collapse navbar-collapse" id="uecNavbar">
            <ul class="navbar-nav ml-auto">
                <li class="nav-item dropdown">
                    <a class="nav-link uec-link dropdown-toggle"
                       href="#"
                       id="seasonsDropdown"
                       role="button"
                       data-toggle="dropdown"
                       aria-haspopup="true"
                       aria-expanded="false">
                        ${data.dropdownTitle}
                    </a>
                    <div class="dropdown-menu uec-dropdown" aria-labelledby="seasonsDropdown">
                        ${linksHtml}
                    </div>
                </li>
            </ul>
        </div>
    </div>
</nav>`;
    } catch (err) {
        console.error("Не удалось загрузить меню UEC из JSON:", err);
    }
});