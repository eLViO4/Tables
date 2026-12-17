document.addEventListener("DOMContentLoaded", async () => {
    const container = document.getElementById("leg-navbar-placeholder");
    if (!container) return;

    const configPath = container.dataset.config || "seasons.json";

    try {
        const response = await fetch(configPath);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();

        const dropdownsHtml = data.dropdowns.map(dd => {
            const linksHtml = dd.seasons.map(season => {
                return `<a class="dropdown-item" href="${season}.html">${season}</a>`;
            }).join("\n                ");

            return `
        <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle" href="#" id="${dd.id}" role="button">
                ${dd.title}
            </a>
            <div class="dropdown-menu" aria-labelledby="${dd.id}">
                ${linksHtml}
            </div>
        </li>`;
        }).join("\n");

        container.innerHTML = `
<nav class="navbar">
    <a href="${data.homeLink}" class="navbar-brand">${data.homeText}</a>

    <ul class="navbar-nav">
        ${dropdownsHtml}
    </ul>
</nav>`;
    } catch (err) {
        console.error("Не удалось загрузить меню лиги из JSON:", err);
    }
});