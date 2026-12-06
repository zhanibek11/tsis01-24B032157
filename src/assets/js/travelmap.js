/* Interactive travel map: dot-matrix map of the USA and of Turkey + Russia.
   Cities with a photo are focusable pins; selecting one shows the photo and
   caption (read from the gallery markup, so they follow the chosen language). */
(function () {
  "use strict";
  var NS = "http://www.w3.org/2000/svg", doc = document, root = doc.documentElement;
  var host = doc.getElementById("tm-map");
  if (!host || !doc.createElementNS) return;

  /* simplified outlines, [lon, lat] */
  var USA = [[-124.7,48.4],[-122.8,49],[-95.2,49],[-95.2,49.4],[-94.6,48.7],[-89.6,48],[-84.4,46.5],[-83.5,45.3],[-82.4,43],[-83.1,42],[-82.7,41.5],[-79,42.7],[-79,43.3],[-76.3,43.6],[-75,45],[-71.5,45],[-70.3,46.4],[-69.2,47.45],[-67.8,47.07],[-67.8,45.7],[-67,44.8],[-68.5,44.3],[-70.2,43.6],[-70.7,43],[-70.8,42.6],[-71,42.3],[-70,41.8],[-70.6,41.5],[-71.4,41.4],[-72.9,41.2],[-73.7,40.9],[-74,40.5],[-74.1,39.8],[-74.9,38.9],[-75.1,38.4],[-75.9,37.1],[-75.5,35.3],[-76.5,34.7],[-77.9,33.9],[-79,33.3],[-80.9,32],[-81.3,30.7],[-81.4,30],[-80.5,28.5],[-80,26.7],[-80.1,25.8],[-80.4,25.2],[-81.1,25.2],[-81.8,26.1],[-82.7,27.5],[-82.8,28.9],[-83.8,29.8],[-84.3,30],[-85.4,29.7],[-86.5,30.4],[-88,30.3],[-89.4,30.2],[-89.2,29.3],[-90.5,29],[-91.8,29.5],[-93.8,29.7],[-94.8,29.3],[-96.5,28.3],[-97.2,27.5],[-97.4,26],[-99.1,26.4],[-99.5,27.5],[-100.7,29.1],[-102.4,29.8],[-103.1,29],[-104.5,29.6],[-105,30.7],[-106.5,31.8],[-108.2,31.8],[-108.2,31.3],[-111.1,31.3],[-114.8,32.5],[-117.1,32.5],[-117.3,33.1],[-118.4,33.7],[-118.5,34],[-119.2,34.1],[-120.5,34.5],[-120.7,35.2],[-121.9,36.6],[-122.5,37.5],[-122.5,37.8],[-123,38],[-123.8,39.4],[-124.4,40.4],[-124.1,41.8],[-124.5,42.8],[-124.1,44],[-123.9,46.2],[-124.1,46.9]];
  var EU_W = [[-10,36],[-9,43.5],[-1.5,46],[-4.5,48.5],[2,51],[8,54],[8.5,57],[10.5,57.5],[10.5,55],[12,54.2],[14.2,54.2],[18.5,54.6],[21,55.2],[21.2,56.7],[22,57.6],[23.6,57],[24.2,57.9],[23.6,58.9],[26,59.6],[30,59.9],[30,46],[28.5,44],[28,41.5],[26,40.8],[24,40.7],[23.7,40.3],[22.9,40.6],[22.6,40],[23.4,38.3],[24,37.7],[22.9,36.4],[21.7,36.8],[21.2,38.2],[20.3,39.5],[19.4,40.4],[19.5,41.8],[18.5,42.4],[17,43.1],[15.5,44],[14.5,45],[13.7,45.6],[12.3,45.3],[12.5,44.2],[13.6,43.6],[14.5,42.3],[16.2,41.9],[18.5,40.2],[17.1,39],[16.5,38],[15.7,38.5],[15.9,40],[14.5,40.8],[12.5,41.5],[10.5,43],[8.8,44.4],[6,43.1],[3.2,43.2],[3,42],[0.5,40.5],[-0.3,38.7],[-1.8,36.8],[-5.4,36]];
  var EU_E = [[21,62],[52,62],[52,35],[36,35],[36,36.2],[35,36.7],[34,36.2],[32.5,36.1],[30.5,36.3],[29,36.6],[28.2,36.8],[27.2,37.1],[26.8,38.3],[26.4,39.4],[26.2,40],[27.6,40.4],[29,40.4],[29.1,41.2],[31,41.2],[33,42],[35.1,42],[36.5,41.3],[38,41],[40,41],[41.6,41.5],[41.7,42.6],[40,43.5],[39.2,44.2],[37.5,44.7],[36.5,45.3],[35.4,45.1],[34,44.4],[33.5,44.6],[32.5,45.4],[33.6,46.1],[32,46.4],[30.7,46.5],[29.7,45.3],[30,46],[30,59.9],[29,60.2],[27.5,60.4],[25,60.1],[22.5,59.9],[21.5,60.7]];
  var CASPIAN = [[47.2,46],[50,46.3],[52,46],[52,37],[49,37.3],[49.5,40],[48,42],[47.3,43.5],[47,45]];

  var REGIONS = {
    usa: { lon0: -126, lon1: -66, lat0: 24, lat1: 50, W: 480, H: 262, step: 6, land: [USA], water: [],
      cities: [
        { id: "sf", lon: -122.42, lat: 37.77, dx: 10, dy: 17, a: "start", photo: true },
        { id: "reno", lon: -119.81, lat: 39.53, dx: 11, dy: -8, a: "start" },
        { id: "la", lon: -118.24, lat: 34.05, dx: 12, dy: 15, a: "start", photo: true },
        { id: "chicago", lon: -87.63, lat: 41.88, dx: -12, dy: -9, a: "end", photo: true },
        { id: "nyc", lon: -74.0, lat: 40.71, dx: -12, dy: 22, a: "end", photo: true },
        { id: "miami", lon: -80.19, lat: 25.76, dx: -12, dy: 4, a: "end", photo: true }] },
    eu: { lon0: 14, lon1: 50, lat0: 36, lat1: 61, W: 420, H: 440, step: 6, land: [EU_W, EU_E], water: [CASPIAN],
      cities: [
        { id: "spb", lon: 30.34, lat: 59.93, dx: 12, dy: 4, a: "start" },
        { id: "moscow", lon: 37.62, lat: 55.75, dx: 12, dy: 4, a: "start" },
        { id: "istanbul", lon: 28.98, lat: 41.01, dx: -12, dy: 22, a: "end", photo: true }] }
  };

  function dict() { return (window.I18N && window.I18N[root.getAttribute("lang")]) || (window.I18N && window.I18N.en) || {}; }
  function t(k) { var d = dict(); return d[k] != null ? d[k] : k; }
  function el(name, attrs, parent) { var e = doc.createElementNS(NS, name); for (var a in attrs) e.setAttribute(a, attrs[a]); if (parent) parent.appendChild(e); return e; }
  function inside(lon, lat, poly) {
    var c = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
      if (((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi)) c = !c;
    }
    return c;
  }
  function isLand(R, lon, lat) {
    var ok = false;
    for (var i = 0; i < R.land.length; i++) if (inside(lon, lat, R.land[i])) { ok = true; break; }
    if (!ok) return false;
    for (var k = 0; k < R.water.length; k++) if (inside(lon, lat, R.water[k])) return false;
    return true;
  }

  var tabs = Array.prototype.slice.call(doc.querySelectorAll(".tm-tabs .pill"));
  var panel = { img: doc.getElementById("tm-img"), place: doc.getElementById("tm-place"), title: doc.getElementById("tm-title"), text: doc.getElementById("tm-text"), open: doc.getElementById("tm-open") };
  var region = "usa", selected = null, labelEls = [];

  function item(id) { return doc.querySelector('.mom-item[data-city="' + id + '"]'); }
  function fillPanel() {
    var li = item(selected); if (!li) return;
    var img = li.querySelector("img"), sp = li.querySelectorAll(".mom-text span");
    panel.img.src = img.getAttribute("src"); panel.img.alt = img.getAttribute("alt") || "";
    panel.place.textContent = sp[0].textContent; panel.title.textContent = sp[1].textContent; panel.text.textContent = sp[2].textContent;
  }
  function select(id, svg) {
    selected = id;
    Array.prototype.forEach.call((svg || host).querySelectorAll(".tm-pin"), function (g) {
      var on = g.getAttribute("data-city") === id; g.classList.toggle("sel", on); g.setAttribute("aria-pressed", on ? "true" : "false");
    });
    fillPanel();
  }

  function draw(name) {
    region = name; var R = REGIONS[name]; labelEls = [];
    host.textContent = "";
    var svg = el("svg", { viewBox: "0 0 " + R.W + " " + R.H, preserveAspectRatio: "xMidYMid meet", focusable: "false" }, host);
    function px(lon) { return (lon - R.lon0) / (R.lon1 - R.lon0) * R.W; }
    function py(lat) { return (R.lat1 - lat) / (R.lat1 - R.lat0) * R.H; }
    function lon(x) { return R.lon0 + x / R.W * (R.lon1 - R.lon0); }
    function lat(y) { return R.lat1 - y / R.H * (R.lat1 - R.lat0); }
    var g = el("g", { "aria-hidden": "true" }, svg);
    for (var y = R.step / 2; y < R.H; y += R.step) for (var x = R.step / 2; x < R.W; x += R.step)
      if (isLand(R, lon(x), lat(y))) el("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: 1.9, "class": "tm-land" }, g);
    R.cities.forEach(function (c) {
      var cx = px(c.lon), cy = py(c.lat);
      var grp = el("g", { "class": c.photo ? "tm-pin" : "tm-dot", "data-city": c.id }, svg);
      if (c.photo) { grp.setAttribute("tabindex", "0"); grp.setAttribute("role", "button"); grp.setAttribute("aria-pressed", "false"); }
      else grp.setAttribute("aria-hidden", "true");
      if (c.photo) { el("circle", { cx: cx, cy: cy, r: 13, "class": "tm-halo" }, grp); el("circle", { cx: cx, cy: cy, r: 13, "class": "tm-hit" }, grp); }
      el("circle", { cx: cx, cy: cy, r: c.photo ? 6 : 3.5, "class": "tm-core" }, grp);
      var tx = el("text", { x: cx + c.dx, y: cy + c.dy, "text-anchor": c.a, "class": "tm-label" }, grp);
      labelEls.push({ node: tx, id: c.id });
      if (c.photo) {
        grp.addEventListener("click", function () { select(c.id, svg); });
        grp.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(c.id, svg); } });
      }
    });
    labels();
    var first = R.cities.filter(function (c) { return c.photo; })[0];
    select(first.id, svg);
  }
  function labels() {
    labelEls.forEach(function (l) { l.node.textContent = t("city." + l.id); });
    var pins = host.querySelectorAll(".tm-pin");
    Array.prototype.forEach.call(pins, function (p) { p.setAttribute("aria-label", t("city." + p.getAttribute("data-city"))); });
  }

  tabs.forEach(function (b) {
    b.addEventListener("click", function () {
      tabs.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      draw(b.getAttribute("data-region"));
    });
  });
  panel.open.addEventListener("click", function () { if (window.MomentsGallery && selected) window.MomentsGallery.open(selected); });
  doc.addEventListener("langchange", function () { labels(); if (selected) fillPanel(); });
  draw("usa");
})();
