document.addEventListener("click", function (e) {
  const hamburger = document.querySelector(".hamburger");
  const mobileNav = document.querySelector(".mobile-nav");

  if (hamburger && e.target.closest(".hamburger")) {
    mobileNav.classList.toggle("active");
  }
});

// Add this to your main JS file to load the navbar into all pages
document.addEventListener("DOMContentLoaded", () => {
    const navHTML = ``;
    const container = document.getElementById('navbar-container');
    if(container) {
        container.innerHTML = navHTML;
        initThemeToggle(); // Call theme toggle after injection
    }
});

// ==========================
// THEME TOGGLE SYSTEM
// ==========================

function initThemeToggle() {
  const toggleBtn = document.getElementById("themeToggle");

  if (!toggleBtn) return; // Prevent errors if not loaded yet

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
      toggleBtn.textContent = "🌞";
      localStorage.setItem("theme", "light");
    } else {
      toggleBtn.textContent = "🌙";
      localStorage.setItem("theme", "dark");
    }
  });

  // Load saved theme
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    toggleBtn.textContent = "🌞";
  }
}

// Wait until navbar is actually loaded
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(initThemeToggle, 100);
});