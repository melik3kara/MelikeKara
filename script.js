const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const toggleText = document.querySelector(".toggle-text");

const setTheme = (theme) => {
  if (theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  } else {
    root.removeAttribute("data-theme");
    localStorage.removeItem("theme");
  }

  if (toggleText) {
    toggleText.textContent = theme === "dark" ? "Dark" : "Light";
  }
};

const storedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

if (storedTheme) {
  setTheme(storedTheme);
} else if (prefersDark) {
  setTheme("dark");
} else {
  setTheme("light");
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(nextTheme);
  });
}

const revealItems = document.querySelectorAll(".section, .hero-card, .card, .timeline-content");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

revealItems.forEach((item) => {
  item.classList.add("reveal");
  observer.observe(item);
});
