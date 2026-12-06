/* "Favourite moments": country filter and accessible lightbox (keyboard + swipe).
   No dependencies, no inline styles. */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement;
  var grid = doc.getElementById("mom-grid");
  if (!grid) return;

  function dict() { return (window.I18N && window.I18N[root.getAttribute("lang")]) || (window.I18N && window.I18N.en) || {}; }
  function t(key) { var d = dict(); return d[key] != null ? d[key] : key; }
  function all(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }

  /* ---------- country filter ---------- */
  var items = all(".mom-item", grid);
  var pills = all(".mom-filters .pill");
  function applyFilter(name) {
    items.forEach(function (li) { li.hidden = !(name === "all" || li.getAttribute("data-country") === name); });
    pills.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-filter") === name ? "true" : "false"); });
  }
  pills.forEach(function (b) { b.addEventListener("click", function () { applyFilter(b.getAttribute("data-filter")); }); });

  /* ---------- lightbox ---------- */
  var lb = doc.getElementById("lightbox"), lbImg = null, lbFig = lb.querySelector(".lb-fig"); // the <img> is created only while the lightbox is open (no empty src / alt in the static page)
  var lbPlace = doc.getElementById("lb-place"), lbTitle = doc.getElementById("lb-title");
  var lbText = doc.getElementById("lb-text"), lbCount = doc.getElementById("lb-count");
  var btnClose = doc.getElementById("lb-close"), btnPrev = doc.getElementById("lb-prev"), btnNext = doc.getElementById("lb-next");
  var current = -1, opener = null;

  function visible() { return items.filter(function (li) { return !li.hidden; }); }
  function render() {
    var list = visible(); if (current < 0 || current >= list.length) return;
    var li = list[current], img = li.querySelector("img"), spans = li.querySelectorAll(".mom-text span");
    if (!lbImg) { lbImg = doc.createElement("img"); lbImg.id = "lb-img"; lbFig.insertBefore(lbImg, lbFig.firstChild); }
    lbImg.src = img.getAttribute("src");
    lbImg.alt = img.getAttribute("alt") || "";
    lbPlace.textContent = spans[0].textContent;
    lbTitle.textContent = spans[1].textContent;
    lbText.textContent = spans[2].textContent;
    lbCount.textContent = (current + 1) + " / " + list.length;
    btnPrev.disabled = list.length < 2; btnNext.disabled = list.length < 2;
  }
  function openAt(li) {
    var list = visible(); current = list.indexOf(li); if (current < 0) return;
    opener = doc.activeElement; render();
    lb.hidden = false; root.classList.add("lb-open"); btnClose.focus();
  }
  function closeLb() {
    if (lb.hidden) return;
    lb.hidden = true; root.classList.remove("lb-open"); if (lbImg) { lbFig.removeChild(lbImg); lbImg = null; } current = -1;
    if (opener && opener.focus) opener.focus();
  }
  function step(d) { var n = visible().length; if (n < 2) return; current = (current + d + n) % n; render(); }

  all(".mom-card", grid).forEach(function (btn) {
    btn.addEventListener("click", function () { openAt(btn.closest(".mom-item")); });
  });
  btnClose.addEventListener("click", closeLb);
  btnPrev.addEventListener("click", function () { step(-1); });
  btnNext.addEventListener("click", function () { step(1); });
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb-inner")) closeLb(); });
  doc.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") { closeLb(); e.stopPropagation(); }
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "Tab") { // keep focus inside the dialog
      var f = [btnClose, btnPrev, btnNext].filter(function (b) { return !b.disabled; });
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
      else if (f.indexOf(doc.activeElement) < 0) { e.preventDefault(); first.focus(); }
    }
  });
  var sx = null;
  lb.addEventListener("pointerdown", function (e) { sx = e.clientX; });
  lb.addEventListener("pointerup", function (e) {
    if (sx === null) return; var dx = e.clientX - sx; sx = null;
    if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1);
  });

  /* keep dynamic text in the chosen language */
  doc.addEventListener("langchange", function () { if (!lb.hidden) render(); });

  /* small API used by travelmap.js */
  window.MomentsGallery = {
    open: function (cityId) {
      applyFilter("all");
      var li = grid.querySelector('.mom-item[data-city="' + cityId + '"]');
      if (li) openAt(li);
    }
  };
})();
