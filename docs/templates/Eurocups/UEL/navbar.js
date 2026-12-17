document.addEventListener("DOMContentLoaded", async () => {
    const container = document.getElementById("el-navbar-placeholder");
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
<nav class="el-navbar navbar navbar-expand-lg">
    <div class="container-fluid">
        <a href="${data.homeLink}" class="el-brand">${data.homeText}</a>

        <button class="navbar-toggler" type="button" data-toggle="collapse"
                data-target="#elNavbar" aria-controls="elNavbar"
                aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon">☰</span>
        </button>

        <div class="collapse navbar-collapse" id="elNavbar">
            <ul class="navbar-nav ml-auto">
                <li class="nav-item dropdown">
                    <a class="el-link dropdown-toggle" href="#" role="button" data-toggle="dropdown" aria-expanded="false">
                        ${data.dropdownTitle}
                    </a>
                    <ul class="dropdown-menu el-dropdown">
                        ${linksHtml}
                    </ul>
                </li>
            </ul>
        </div>
    </div>
</nav>`;
    } catch (err) {
        console.error("Не удалось загрузить меню UEL из JSON:", err);
    }
});