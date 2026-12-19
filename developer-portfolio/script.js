const themeBtn = document.getElementById("themeBtn");
const menuBtn = document.getElementById("menuBtn");
const mainNav = document.getElementById("mainNav");
const navLinks = document.querySelectorAll(".nav-link");

// Restore the visitor's theme preference without preventing the page from loading.
try {
  const savedTheme = localStorage.getItem("mk-portfolio-theme");
  if (savedTheme === "light") document.body.classList.add("light-mode");
} catch (_) {
  // Storage can be unavailable in private browsing; the default theme still works.
}
syncThemeButton();

function syncThemeButton() {
  const isLight = document.body.classList.contains("light-mode");
  themeBtn.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  themeBtn.setAttribute("aria-pressed", String(isLight));
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const theme = document.body.classList.contains("light-mode") ? "light" : "dark";
  try { localStorage.setItem("mk-portfolio-theme", theme); } catch (_) {}
  syncThemeButton();
});

menuBtn.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
  menuBtn.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open navigation");
  });
});

// Highlight the section currently visible in the viewport.
const sections = [...document.querySelectorAll("main section[id]")];
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const active = link.getAttribute("href") === "#" + entry.target.id;
        link.classList.toggle("active", active);
      });
    });
  }, { rootMargin: "-25% 0px -60% 0px" });
  sections.forEach((section) => observer.observe(section));
}
