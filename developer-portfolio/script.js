const themeBtn = document.getElementById("themeBtn");
const year = document.getElementById("year");

// Keep the footer year current.
year.textContent = new Date().getFullYear();

// Restore the visitor's theme preference.
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") {
  document.body.classList.add("light-mode");
}

function updateThemeButton() {
  const isLight = document.body.classList.contains("light-mode");
  themeBtn.querySelector(".theme-icon").textContent = isLight ? "☾" : "☼";
  themeBtn.querySelector(".theme-label").textContent = isLight ? "Dark mode" : "Light mode";
  themeBtn.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
}

updateThemeButton();

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
  const selectedTheme = document.body.classList.contains("light-mode") ? "light" : "dark";
  localStorage.setItem("portfolio-theme", selectedTheme);
  updateThemeButton();
});
