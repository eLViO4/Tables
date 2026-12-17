document.addEventListener("DOMContentLoaded", async () => {
    const container = document.getElementById("cwc-navbar-placeholder");
    if (!container) return;

    const configPath = container.dataset.config || "seasons.json";

    try {
        const response = await fetch(configPath);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();

        const linksHtml = data.seasons.map(season => {
            return `<a class="dropdown-item" href="${season}.html">${season}</a>`;
        }).join("\n                        ");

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
                <li class="nav-item dropdown">
                    <a class="ucl-link dropdown-toggle" href="#" id="dropdownCwc" role="button"
                       data-toggle="dropdown" aria-expanded="false">
                        ${data.dropdownTitle}
                    </a>
                    <div class="dropdown-menu ucl-dropdown" aria-labelledby="dropdownCwc">
                        ${linksHtml}
                    </div>
                </li>
            </ul>
        </div>
    </div>
</nav>`;
    } catch (err) {
        console.error("Не удалось загрузить меню CWC из JSON:", err);
    }
});