/* App-shell interactions — mobile sidebar, view switching, tabs, switches,
   toast and count-up. Vanilla and tiny on purpose: this is the seam where a
   real app would swap in its framework/router without touching the design system. */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---- Mobile sidebar --------------------------------------------------- */
  var sidebar = $(".sidebar");
  var backdrop = $(".backdrop");
  function setSidebar(open) {
    if (!sidebar) return;
    sidebar.classList.toggle("is-open", open);
    if (backdrop) backdrop.classList.toggle("is-open", open);
    var btn = $(".menu-btn");
    if (btn) btn.setAttribute("aria-expanded", String(open));
  }
  document.addEventListener("click", function (e) {
    if (e.target.closest(".menu-btn")) setSidebar(!sidebar.classList.contains("is-open"));
    else if (e.target.closest(".backdrop")) setSidebar(false);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setSidebar(false); });

  /* ---- View switching (sidebar nav -> [data-page]) ----------------------
     Animated: the current view drops away, the next view's blocks rise and
     stagger in (see .is-leaving / .is-entering in layout.css), count-ups replay,
     and the content scrolls to the top — a clean, record-friendly transition. */
  function activateNav(view) {
    $$(".nav-item[data-view]").forEach(function (n) {
      if (n.getAttribute("data-view") === view) n.setAttribute("aria-current", "page");
      else n.removeAttribute("aria-current");
    });
  }
  document.addEventListener("click", function (e) {
    var item = e.target.closest("[data-view]");
    if (!item) return;
    if (item.tagName === "A") e.preventDefault();
    var view = item.getAttribute("data-view");
    var pages = $$("[data-page]");
    var next = pages.filter(function (p) { return p.getAttribute("data-page") === view; })[0];
    var current = pages.filter(function (p) { return !p.hidden; })[0];
    if (!next) return;
    activateNav(view);
    var crumb = $("[data-breadcrumb]");
    if (crumb) crumb.textContent = (window.I18N && item.getAttribute("data-title-key")) ? window.I18N.t(item.getAttribute("data-title-key")) : item.textContent.trim();
    setSidebar(false);
    if (next === current) return;

    function enter() {
      pages.forEach(function (p) { p.hidden = p !== next; });
      $$("[data-countup]", next).forEach(function (el) { delete el.dataset.done; }); // replay numbers
      if (!reduced) {
        next.classList.remove("is-entering");
        void next.offsetWidth; // restart the stagger
        next.classList.add("is-entering");
        setTimeout(function () { next.classList.remove("is-entering"); }, 900);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      runCountUps();
    }

    if (current && !reduced) {
      current.classList.add("is-leaving");
      var done = false;
      var finish = function () { if (done) return; done = true; current.classList.remove("is-leaving"); enter(); };
      current.addEventListener("animationend", finish, { once: true });
      setTimeout(finish, 220); // fallback if animationend never fires
    } else {
      if (current) current.classList.remove("is-leaving");
      enter();
    }
  });

  /* ---- Tabs ([role=tablist]) -------------------------------------------- */
  document.addEventListener("click", function (e) {
    var tab = e.target.closest("[role=tab]");
    if (!tab) return;
    var list = tab.closest("[role=tablist]");
    $$("[role=tab]", list).forEach(function (t) { t.setAttribute("aria-selected", String(t === tab)); });
  });

  /* ---- Switches (pointer + keyboard) ------------------------------------ */
  function flipSwitch(sw) { sw.setAttribute("aria-checked", sw.getAttribute("aria-checked") === "true" ? "false" : "true"); }
  document.addEventListener("click", function (e) {
    var sw = e.target.closest(".switch");
    if (sw) flipSwitch(sw);
  });
  document.addEventListener("keydown", function (e) {
    var sw = e.target.closest && e.target.closest(".switch");
    if (sw && (e.key === " " || e.key === "Enter")) { e.preventDefault(); flipSwitch(sw); }
  });

  /* ---- Toast ------------------------------------------------------------ */
  var toastEl = $(".toast");
  var toastTimer;
  window.toast = function (msg) {
    if (!toastEl) return;
    toastEl.querySelector("[data-toast-msg]").textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-visible"); }, 2600);
  };
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-toast]");
    if (!t || t.hasAttribute("data-copy")) return; // copy handler shows its own toast
    if (t.tagName === "A") e.preventDefault();
    window.toast(t.getAttribute("data-toast"));
  });

  /* ---- Copy to clipboard ------------------------------------------------ */
  document.addEventListener("click", function (e) {
    var c = e.target.closest("[data-copy]");
    if (!c) return;
    var text = c.getAttribute("data-copy");
    var ok = function () { window.toast(c.getAttribute("data-toast") || (window.I18N ? window.I18N.t("copied") : "Copied")); };
    var fail = function () { window.toast((window.I18N ? window.I18N.t("copyManual") : "Copy manually: ") + text); };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fail);
      else fail();
    } catch (err) { fail(); }
  });

  /* ---- Tilt — gentle 3D lean on pointer move (pointer devices only) ------ */
  if (!reduced && window.matchMedia("(hover: hover)").matches) {
    $$("[data-tilt]").forEach(function (card) {
      card.addEventListener("pointermove", function (ev) {
        var r = card.getBoundingClientRect();
        var px = (ev.clientX - r.left) / r.width - 0.5;
        var py = (ev.clientY - r.top) / r.height - 0.5;
        card.style.transform = "translateY(-4px) rotateX(" + (-py * 5).toFixed(2) + "deg) rotateY(" + (px * 5).toFixed(2) + "deg)";
      });
      card.addEventListener("pointerleave", function () { card.style.transform = ""; });
    });
  }

  /* ---- Count-up for stat values ----------------------------------------- */
  function runCountUps() {
    $$("[data-countup]").forEach(function (el) {
      if (el.dataset.done) return;
      // Only animate what's visible in the active view.
      if (el.closest("[data-page][hidden]")) return;
      el.dataset.done = "1";
      var target = parseFloat(el.getAttribute("data-countup"));
      var prefix = el.getAttribute("data-prefix") || "";
      var suffix = el.getAttribute("data-suffix") || "";
      var decimals = (el.getAttribute("data-decimals") | 0);
      var fmt = function (n) { return prefix + n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix; };
      if (reduced) { el.textContent = fmt(target); return; }
      var start = performance.now(), dur = 900;
      (function step(now) {
        var p = Math.min(1, (now - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(target * eased);
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = fmt(target);
      })(start);
    });
  }
  runCountUps();
})();
