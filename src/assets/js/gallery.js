/* "Favourite moments": country filter, accessible lightbox (keyboard + swipe)
   and the "Guess the city" mini-game. No dependencies, no inline styles. */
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
  var lb = doc.getElementById("lightbox"), lbImg = doc.getElementById("lb-img");
  var lbPlace = doc.getElementById("lb-place"), lbTitle = doc.getElementById("lb-title");
  var lbText = doc.getElementById("lb-text"), lbCount = doc.getElementById("lb-count");
  var btnClose = doc.getElementById("lb-close"), btnPrev = doc.getElementById("lb-prev"), btnNext = doc.getElementById("lb-next");
  var current = -1, opener = null;

  function visible() { return items.filter(function (li) { return !li.hidden; }); }
  function render() {
    var list = visible(); if (current < 0 || current >= list.length) return;
    var li = list[current], img = li.querySelector("img"), spans = li.querySelectorAll(".mom-text span");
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
    lb.hidden = true; root.classList.remove("lb-open"); lbImg.removeAttribute("src"); current = -1;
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

  /* ---------- guess-the-city game ---------- */
  var game = doc.getElementById("geo-game");
  var gImg = doc.getElementById("game-img"), gRound = doc.getElementById("game-round"), gScore = doc.getElementById("game-score");
  var gOpts = doc.getElementById("game-options"), gFb = doc.getElementById("game-feedback"), gNext = doc.getElementById("game-next");
  var photos = items.map(function (li, i) {
    return { id: li.getAttribute("data-city"), src: li.querySelector("img").getAttribute("src"), n: i + 1 };
  });
  var order = [], round = 0, score = 0, answered = false, finished = false;

  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function cityName(p) { return t("mom." + p.n + ".place"); }
  function start() { order = shuffle(photos.slice()); round = 0; score = 0; finished = false; show(); }
  function show() {
    answered = false; finished = false;
    var p = order[round];
    gImg.src = p.src; gImg.hidden = false;
    gFb.textContent = ""; gFb.className = "game-feedback"; gNext.hidden = true;
    gOpts.textContent = "";
    shuffle(photos.slice()).forEach(function (q) {
      var b = doc.createElement("button"); b.type = "button"; b.className = "opt"; b.textContent = cityName(q); b.setAttribute("data-id", q.id);
      b.addEventListener("click", function () { pick(b, q); });
      gOpts.appendChild(b);
    });
    labels();
  }
  function labels() {
    if (finished) { gRound.textContent = ""; gScore.textContent = ""; return; }
    gRound.textContent = t("game.round") + " " + (round + 1) + " / " + order.length;
    gScore.textContent = t("game.score") + ": " + score;
  }
  function pick(btn, q) {
    if (answered) return; answered = true;
    var p = order[round], ok = q.id === p.id;
    if (ok) score++;
    all(".opt", gOpts).forEach(function (b) {
      b.disabled = true;
      if (b.getAttribute("data-id") === p.id) b.classList.add("right");
      else if (b === btn) b.classList.add("wrong");
    });
    gFb.className = "game-feedback " + (ok ? "ok" : "bad");
    gFb.textContent = ok ? t("game.ok") : t("game.bad") + " " + cityName(p);
    gNext.textContent = round === order.length - 1 ? t("game.finish") : t("game.next");
    gNext.hidden = false; gNext.focus(); labels();
  }
  function result() {
    finished = true; gImg.hidden = true; gOpts.textContent = ""; gNext.hidden = true;
    gFb.className = "game-feedback ok";
    gFb.textContent = t("game.result") + " " + score + " / " + order.length;
    var b = doc.createElement("button"); b.type = "button"; b.className = "btn ghost"; b.textContent = t("game.again");
    b.addEventListener("click", start); gOpts.appendChild(b); b.focus(); labels();
  }
  gNext.addEventListener("click", function () { if (round === order.length - 1) result(); else { round++; show(); } });

  /* keep dynamic text in the chosen language */
  doc.addEventListener("langchange", function () {
    if (!lb.hidden) render();
    if (finished) {
      gFb.textContent = t("game.result") + " " + score + " / " + order.length;
      var again = gOpts.querySelector("button"); if (again) again.textContent = t("game.again");
    } else if (order.length) {
      var p = order[round];
      all(".opt", gOpts).forEach(function (b) {
        var q = photos.filter(function (x) { return x.id === b.getAttribute("data-id"); })[0]; b.textContent = cityName(q);
      });
      if (answered) {
        var ok = gFb.classList.contains("ok");
        gFb.textContent = ok ? t("game.ok") : t("game.bad") + " " + cityName(p);
        gNext.textContent = round === order.length - 1 ? t("game.finish") : t("game.next");
      }
      labels();
    }
  });
  start();
})();
