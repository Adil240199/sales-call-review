/* Theme controller — light / dark / follow-system, persisted.
   The initial theme is applied by a tiny inline snippet in each page's <head>
   (no flash of the wrong theme). This file only wires up the toggle buttons and
   keeps them in sync with the OS when the user is following the system. */
(function () {
  "use strict";
  var KEY = "theme"; // "light" | "dark" | absent (= follow system)
  var mql = window.matchMedia("(prefers-color-scheme: dark)");

  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function resolved() { return stored() || (mql.matches ? "dark" : "light"); }

  function apply(theme) {
    document.documentElement.dataset.theme = theme;
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(theme === "dark"));
      var label = window.I18N ? window.I18N.t(theme === "dark" ? "themeLight" : "themeDark") : (theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
      var use = btn.querySelector("[data-theme-icon] use, use[data-theme-icon]");
      if (use) use.setAttribute("href", theme === "dark" ? "#i-sun" : "#i-moon");
    });
  }

  function set(theme) {
    try { localStorage.setItem(KEY, theme); } catch (e) {}
    apply(theme);
  }

  function toggle(e, btn) {
    var next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduced) { set(next); return; }
    // Iris the new theme in from the toggle button.
    var r = btn.getBoundingClientRect();
    var x = (e && e.clientX) || r.left + r.width / 2;
    var y = (e && e.clientY) || r.top + r.height / 2;
    var el = document.documentElement;
    el.style.setProperty("--vt-x", x + "px");
    el.style.setProperty("--vt-y", y + "px");
    el.style.setProperty("--vt-r", Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + "px");
    el.dataset.vt = "theme";
    document.startViewTransition(function () { set(next); }).finished.finally(function () { delete el.dataset.vt; });
  }
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-theme-toggle]");
    if (btn) toggle(e, btn);
  });

  // Follow the OS only while the user hasn't chosen explicitly.
  mql.addEventListener("change", function () { if (!stored()) apply(resolved()); });

  apply(resolved());
  if (window.I18N) window.I18N.onChange(function () { apply(document.documentElement.dataset.theme); });
})();
