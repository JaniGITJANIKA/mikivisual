/* MIKI VISUAL | Világos és sötét mód.
   Az első megnyitás sötét, a látogató választása megmarad. */
(() => {
  "use strict";
  const root = document.documentElement;
  const key = "miki-visual-theme";
  let theme = "dark";
  try {
    const saved = localStorage.getItem(key);
    if (saved === "light" || saved === "dark") theme = saved;
  } catch { /* A fájl közvetlenül, tároló nélkül is működik. */ }
  root.dataset.theme = theme;

  document.addEventListener("DOMContentLoaded", () => {
    const controls = [...document.querySelectorAll("[data-theme-toggle]")];
    const meta = document.querySelector('meta[name="theme-color"]');

    function updateControls() {
      const isDark = root.dataset.theme === "dark";
      const label = isDark ? "Váltás világos módra" : "Váltás sötét módra";
      controls.forEach(button => {
        button.setAttribute("aria-label", label);
        button.title = label;
        button.querySelector(".theme-text").textContent = isDark ? "Világos" : "Sötét";
      });
      if (meta) meta.content = isDark ? "#111110" : "#f5f4f0";
    }
    function setTheme(next, remember = true) {
      root.classList.add("theme-ready");
      root.dataset.theme = next;
      if (remember) {
        try { localStorage.setItem(key, next); } catch { /* nem szükséges */ }
      }
      updateControls();
    }
    controls.forEach(button => button.addEventListener("click", () => {
      setTheme(root.dataset.theme === "dark" ? "light" : "dark");
    }));
    window.addEventListener("storage", event => {
      if (event.key === key && ["light", "dark"].includes(event.newValue)) {
        setTheme(event.newValue, false);
      }
    });
    updateControls();
  });
})();
