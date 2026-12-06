/* Illustrative dot-matrix map of Europe (built with SVG, no external data).
   Highlights Rome (Italy), Prague (Czechia) and Budapest (Hungary). */
(function () {
  "use strict";
  var NS = "http" + "://www.w3.org/2000/svg"; // SVG XML namespace identifier, not a network request
  var W = 640, H = 600, LON0 = -11, LON1 = 30, LAT0 = 36, LAT1 = 62;
  function px(lon) { return (lon - LON0) / (LON1 - LON0) * W; }
  function py(lat) { return (LAT1 - lat) / (LAT1 - LAT0) * H; }
  function lon(x) { return LON0 + x / W * (LON1 - LON0); }
  function lat(y) { return LAT1 - y / H * (LAT1 - LAT0); }

  // very simplified land outlines [lon, lat]
  var LAND = [
    [[-9.5,37],[-9.5,43],[-1.8,43.4],[-1.2,46],[-4.5,48.4],[-1.5,48.7],[1.5,50.1],[2.5,51.1],[4,51.5],[4.8,53],[8.5,54],[8.6,56.8],[10.5,57.6],[10.5,55],[11,54],[14,54],[18,54.8],[21,55.2],[21,57],[24,57.2],[24,59.3],[28,59.5],[30,59.8],[30,46],[28.5,44],[28,41.5],[26,40.8],[23,40],[23.5,38],[22,36.5],[21,38.5],[19.5,40.5],[19.3,42],[16,43.5],[14,45],[13.5,45.7],[12.3,45.3],[12.5,44],[14,42.4],[16.2,41.9],[18.5,40.2],[17,40.2],[16.5,39],[16.5,38],[15.6,38],[15.9,40],[14,41],[12,42],[10.5,43.5],[8.8,44.4],[7.5,43.8],[6,43],[3.2,43.3],[3,42],[0.8,41],[-0.3,39.5],[0,38.7],[-1,37.6],[-2.2,36.7],[-5.4,36.1],[-6.3,36.8],[-7.4,37.2]],
    [[5.5,58.5],[5,62],[15,62],[19,60],[18,59],[16,56.5],[14,55.5],[12.5,56],[11.5,58.5],[8,58]],
    [[-5.5,50],[1.5,51],[1.7,52.8],[-0.5,54],[-2,56],[-2,58],[-5,58.5],[-6,56],[-3,54.5],[-4.5,53],[-5,51.7]],
    [[-10,52],[-6,52.2],[-6,55],[-8.5,55],[-10,53.5]],
    [[12.5,38],[15.6,38.2],[15.1,36.7],[12.5,37.6]],
    [[8.2,41],[9.7,41],[9.6,39],[8.5,39]]
  ];

  var CITIES = [
    { id: "rome", lon: 12.5, lat: 41.9, ci: 0, name: "city.rome", country: "country.italy", dx: 20, dy: 8, anchor: "start" },
    { id: "prague", lon: 14.4, lat: 50.1, ci: 1, name: "city.prague", country: "country.czechia", dx: -20, dy: -2, anchor: "end" },
    { id: "budapest", lon: 19.0, lat: 47.5, ci: 2, name: "city.budapest", country: "country.hungary", dx: 20, dy: 8, anchor: "start" }
  ];

  function inside(pt, poly) {
    var x = pt[0], y = pt[1], c = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
      if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c;
    }
    return c;
  }
  function isLand(lo, la) {
    for (var k = 0; k < LAND.length; k++) if (inside([lo, la], LAND[k])) return true;
    return false;
  }
  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var a in attrs) e.setAttribute(a, attrs[a]);
    if (parent) parent.appendChild(e);
    return e;
  }

  var host = document.getElementById("map");
  if (!host || !document.createElementNS) return;
  var svg = el("svg", { viewBox: "0 0 " + W + " " + H, preserveAspectRatio: "xMidYMid meet", focusable: "false", "aria-hidden": "true" }, host);
  var dots = el("g", {}, svg);
  var STEP = 7;
  for (var y = STEP / 2; y < H; y += STEP) {
    for (var x = STEP / 2; x < W; x += STEP) {
      if (!isLand(lon(x), lat(y))) continue;
      var cls = "dot", r = 2.1;
      for (var c = 0; c < CITIES.length; c++) {
        var dx = x - px(CITIES[c].lon), dy = y - py(CITIES[c].lat);
        if (Math.sqrt(dx * dx + dy * dy) < 40) { cls += " h" + CITIES[c].ci; r = 3; break; }
      }
      el("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: r, "class": cls }, dots);
    }
  }
  // route Rome -> Prague -> Budapest
  var a = CITIES[0], b = CITIES[1], d = CITIES[2];
  function curve(p, q, bend) {
    var x1 = px(p.lon), y1 = py(p.lat), x2 = px(q.lon), y2 = py(q.lat);
    var mx = (x1 + x2) / 2 + bend, my = (y1 + y2) / 2;
    return "M" + x1.toFixed(1) + " " + y1.toFixed(1) + " Q" + mx.toFixed(1) + " " + my.toFixed(1) + " " + x2.toFixed(1) + " " + y2.toFixed(1);
  }
  el("path", { d: curve(a, b, -70), "class": "route" }, svg);
  el("path", { d: curve(b, d, 28), "class": "route" }, svg);

  var labels = {};
  CITIES.forEach(function (c) {
    var g = el("g", { "class": "marker", "data-city": c.id }, svg);
    var cx = px(c.lon), cy = py(c.lat);
    el("circle", { cx: cx, cy: cy, r: 7, "class": "m-ring c" + c.ci }, g);
    el("circle", { cx: cx, cy: cy, r: 6, "class": "m-core c" + c.ci }, g);
    labels[c.id] = {
      city: el("text", { x: cx + c.dx, y: cy + c.dy - 4, "text-anchor": c.anchor, "class": "m-city" }, g),
      country: el("text", { x: cx + c.dx, y: cy + c.dy + 12, "text-anchor": c.anchor, "class": "m-country" }, g)
    };
  });

  // link the list of destinations with the markers
  var items = document.querySelectorAll("#dest-list li");
  Array.prototype.forEach.call(items, function (li) {
    var id = li.getAttribute("data-city");
    var m = svg.querySelector('.marker[data-city="' + id + '"]');
    function on() { li.classList.add("active"); if (m) m.classList.add("active"); }
    function off() { li.classList.remove("active"); if (m) m.classList.remove("active"); }
    li.addEventListener("mouseenter", on); li.addEventListener("mouseleave", off);
    li.setAttribute("tabindex", "0"); li.addEventListener("focus", on); li.addEventListener("blur", off);
  });

  window.EuropeMap = {
    setLang: function (dict) {
      CITIES.forEach(function (c) {
        labels[c.id].city.textContent = dict[c.name];
        labels[c.id].country.textContent = dict[c.country];
      });
    }
  };
})();
