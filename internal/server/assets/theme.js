(function () {
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  function applyTheme(mode) {
    const isDark = mode === "dark" || (mode === "auto" && media.matches);
    document.documentElement.classList.toggle("wa-dark", isDark);
    document.documentElement.classList.toggle("wa-light", !isDark);
  }

  window.__ntteApplyTheme = applyTheme;

  const saved = localStorage.getItem("ntte-theme") || "auto";
  applyTheme(saved);

  media.addEventListener("change", function () {
    if ((localStorage.getItem("ntte-theme") || "auto") === "auto") {
      applyTheme("auto");
    }
  });
})();
