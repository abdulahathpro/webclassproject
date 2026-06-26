const eventDate = new Date("2026-07-17T08:00:00").getTime();
const countdownTargets = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds"),
};

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const themeToggle = document.querySelector(".theme-toggle");
const themeToggleIcon = document.querySelector(".theme-toggle__icon");
const themeToggleLabel = document.querySelector(".theme-toggle__label");
const root = document.documentElement;

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  root.style.colorScheme = theme;

  if (themeToggle && themeToggleIcon && themeToggleLabel) {
    const isLight = theme === "light";
    themeToggleIcon.textContent = isLight ? "☀️" : "🌙";
    themeToggleLabel.textContent = isLight ? "Light" : "Dark";
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
    themeToggle.setAttribute("aria-pressed", String(isLight));
  }

  try {
    localStorage.setItem("techfeast-theme", theme);
  } catch (error) {
    console.warn("Theme could not be saved", error);
  }
}

function initTheme() {
  const storedTheme = localStorage.getItem("techfeast-theme");
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  const theme = storedTheme || (prefersLight ? "light" : "dark");
  applyTheme(theme);
}

function updateCountdown() {
  const now = Date.now();
  const distance = eventDate - now;

  if (distance <= 0) {
    countdownTargets.days.textContent = "00";
    countdownTargets.hours.textContent = "00";
    countdownTargets.minutes.textContent = "00";
    countdownTargets.seconds.textContent = "00";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  countdownTargets.days.textContent = String(days).padStart(2, "0");
  countdownTargets.hours.textContent = String(hours).padStart(2, "0");
  countdownTargets.minutes.textContent = String(minutes).padStart(2, "0");
  countdownTargets.seconds.textContent = String(seconds).padStart(2, "0");
}

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.addEventListener("click", (event) => {
    if (event.target.matches("a")) {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const currentTheme = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(currentTheme);
  });
}

initTheme();
updateCountdown();
setInterval(updateCountdown, 1000);
