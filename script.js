/*
  FILE 3 of 4: script.js -> the small "actions" of the site (JavaScript).
  Only two things happen here:
    1. The Light mode / Dark mode button.
    2. The current year in the footer.
*/

// ---------- 1. DARK / LIGHT BUTTON ----------
var page = document.documentElement;           // the whole page
var button = document.getElementById("theme"); // the button (id="theme" in index.html)

// Switches the theme. style.css reads data-theme and swaps the colours.
function setTheme(mode) {
  page.setAttribute("data-theme", mode);
  button.textContent = (mode === "dark") ? "Light mode" : "Dark mode"; // button offers the opposite
}

// When the button is clicked, switch to the other theme
button.onclick = function () {
  setTheme(page.getAttribute("data-theme") === "light" ? "dark" : "light");
};

setTheme("dark"); // start in dark mode. Change to "light" if you prefer

// ---------- 2. YEAR IN THE FOOTER ----------
// Fills <span id="yr"> with this year, so you never update it by hand
document.getElementById("yr").textContent = new Date().getFullYear();
