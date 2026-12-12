/* Scroll-reveal + sticky-nav shadow — shared by the landing and the app.
   Entrance motion is a progressive enhancement: if IntersectionObserver is
   missing, or the user prefers reduced motion, everything is simply shown. */
(function () {
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

  function show(el) { el.classList.add("is-visible"); }

  if (reduced || !("IntersectionObserver" in window)) {
    items.forEach(show);
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { show(entry.target); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
    items.forEach(function (el) { io.observe(el); });

    // Safety net: reveal anything already in view on the next frame, so a
    // visible view can never get stuck half-faded if the initial observer
    // callback misses it (fonts/layout settling, restored scroll, etc.).
    requestAnimationFrame(function () {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      items.forEach(function (el) {
        if (el.classList.contains("is-visible") || el.closest("[hidden]")) return;
        var r = el.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh) { show(el); io.unobserve(el); }
      });
    });
  }

  // Hairline under the sticky site nav once the page scrolls.
  var nav = document.querySelector(".site-nav");
  if (nav) {
    var onScroll = function () { nav.classList.toggle("is-scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }
})();
