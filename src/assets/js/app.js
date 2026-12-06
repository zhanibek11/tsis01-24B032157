/* Navigation, language switching, theme, reveal animations. No dependencies. */
(function () {
  "use strict";
  var root = document.documentElement;
  var LANGS = ["kk", "ru", "en"];
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.classList.add("js");

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------- language ---------- */
  function setLanguage(lang, persist) {
    if (LANGS.indexOf(lang) < 0 || !window.I18N) lang = "en";
    var dict = window.I18N[lang];
    root.setAttribute("lang", lang);
    document.title = dict["meta.title"];
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", dict["meta.desc"]);
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (n) {
      var k = n.getAttribute("data-i18n"); if (dict[k] != null) n.textContent = dict[k];
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-alt]"), function (n) {
      var k = n.getAttribute("data-i18n-alt"); if (dict[k] != null) n.setAttribute("alt", dict[k]);
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-aria]"), function (n) {
      var k = n.getAttribute("data-i18n-aria"); if (dict[k] != null) n.setAttribute("aria-label", dict[k]);
    });
    var list = document.getElementById("course-list");
    if (list && dict.courses) {
      list.textContent = "";
      dict.courses.forEach(function (c) { var li = document.createElement("li"); li.textContent = c; list.appendChild(li); });
    }
    Array.prototype.forEach.call(document.querySelectorAll(".lang-btn"), function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });
    if (window.EuropeMap) window.EuropeMap.setLang(dict);
    if (persist !== false) store("lang", lang);
    document.dispatchEvent(new Event("langchange")); // lets gallery.js refresh dynamic text
  }
  Array.prototype.forEach.call(document.querySelectorAll(".lang-btn"), function (b) {
    b.addEventListener("click", function () { setLanguage(b.getAttribute("data-lang")); });
  });
  var saved = store("lang");
  var initial = LANGS.indexOf(saved) >= 0 ? saved : null;
  if (!initial) {
    var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    initial = LANGS.indexOf(nav) >= 0 ? nav : "en";
  }
  setLanguage(initial, false);

  /* ---------- theme ---------- */
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", t === "light" ? "#f4f6fd" : "#070b16");
    document.dispatchEvent(new Event("themechange"));
  }
  var st = store("theme");
  if (st === "light" || st === "dark") setTheme(st);
  else if (window.matchMedia("(prefers-color-scheme: light)").matches) setTheme("light");
  document.getElementById("theme-toggle").addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    setTheme(next); store("theme", next);
  });

  /* ---------- mobile menu ---------- */
  var menuBtn = document.getElementById("menu-toggle"), navEl = document.getElementById("site-nav");
  function closeMenu() { navEl.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  menuBtn.addEventListener("click", function () {
    var open = navEl.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  navEl.addEventListener("click", function (e) { if (e.target.tagName === "A") closeMenu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
  document.addEventListener("click", function (e) { if (!e.target.closest(".site-header")) closeMenu(); });

  /* ---------- reveal on scroll, active link, progress ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  reveals.forEach(function (n, i) { n.style.setProperty("--d", ((i % 4) * 0.08).toFixed(2) + "s"); });
  function showAll() { reveals.forEach(function (n) { n.classList.add("in"); }); }
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach(function (n) { io.observe(n); });
    setTimeout(showAll, 4000); // safety net
  } else { showAll(); }

  var links = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
  if ("IntersectionObserver" in window) {
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Array.prototype.forEach.call(document.querySelectorAll("main section[id]"), function (s) { so.observe(s); });
  }
  var bar = document.getElementById("progress-bar"), ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = "scaleX(" + (h > 0 ? Math.min(1, window.scrollY / h) : 0).toFixed(3) + ")";
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- counters ---------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-count]"), function (n) {
    var target = parseInt(n.getAttribute("data-count"), 10);
    if (reduce || !("IntersectionObserver" in window)) { n.textContent = target; return; }
    var o = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; o.disconnect();
      var t0 = performance.now();
      (function tick(t) {
        var p = Math.min(1, (t - t0) / 1100);
        n.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    });
    o.observe(n);
  });

  /* ---------- photo tilt ---------- */
  var tilt = document.getElementById("tilt");
  if (tilt && !reduce && window.matchMedia("(hover: hover)").matches) {
    var img = tilt.querySelector("img");
    tilt.addEventListener("pointermove", function (e) {
      var r = tilt.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      img.style.transform = "rotateY(" + (x * 10).toFixed(2) + "deg) rotateX(" + (-y * 10).toFixed(2) + "deg)";
    });
    tilt.addEventListener("pointerleave", function () { img.style.transform = ""; });
  }

  /* ---------- inspiration: moving spotlight on the film frame ---------- */
  var spot = document.getElementById("spot");
  if (spot && !reduce) {
    var shot = spot.querySelector(".shot");
    spot.addEventListener("pointermove", function (e) {
      var r = shot.getBoundingClientRect();
      shot.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
      shot.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
    });
    spot.addEventListener("pointerleave", function () { shot.style.setProperty("--mx", "50%"); shot.style.setProperty("--my", "38%"); });
  }
})();
