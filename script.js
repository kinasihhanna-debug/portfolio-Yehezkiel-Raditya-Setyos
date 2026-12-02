// MENU NAVIGASI
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
    });
});

// DARK MODE / LIGHT MODE
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");
    themeToggle.textContent = isLight ? "☀️" : "🌙";
});

// PENCARIAN DAN FILTER PROYEK
const searchInput = document.getElementById("projectSearch");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const noProjects = document.getElementById("noProjects");

let currentFilter = "all";

function filterProjects() {
    const keyword = searchInput.value.toLowerCase();
    let visibleCount = 0;

    projectCards.forEach(card => {
        const category = card.dataset.category;
        const text = card.textContent.toLowerCase();

        const matchesCategory =
            currentFilter === "all" || category === currentFilter;

        const matchesSearch = text.includes(keyword);

        const show = matchesCategory && matchesSearch;

        card.hidden = !show;

        if (show) visibleCount++;
    });

    noProjects.hidden = visibleCount !== 0;
}

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");
        filterProjects();
    });
});

searchInput.addEventListener("input", filterProjects);