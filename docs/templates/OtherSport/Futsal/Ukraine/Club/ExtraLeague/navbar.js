document.addEventListener("DOMContentLoaded", async () => {
    const container = document.getElementById("navbar-placeholder");
    if (!container) return;

    const configPath = container.dataset.config || "seasons.json";

    try {
        const response = await fetch(configPath);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();

        const linksHtml = data.seasons.map(season => {
            const label = season.replace("-", "–");
            return `<a class="dropdown-item" href="${season}.html">${label}</a>`;
        }).join("\n                ");

        container.innerHTML = `
<nav class="navbar">
    <a href="${data.homeLink}" class="navbar-brand">${data.homeText}</a>

    <ul class="navbar-nav">
        <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle" href="#" id="dropdown" role="button">
                ${data.dropdownTitle}
            </a>
            <div class="dropdown-menu" aria-labelledby="dropdown">
                ${linksHtml}
            </div>
        </li>
    </ul>
</nav>`;
    } catch (err) {
        console.error("Не удалось загрузить меню из JSON:", err);
    }
});