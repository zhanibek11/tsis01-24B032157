/* Live background: connected particles on a canvas.
   - adapts particle count to screen size
   - reacts to the pointer
   - pauses when the tab is hidden
   - draws one static frame when prefers-reduced-motion is on */
(function () {
  "use strict";
  var canvas = document.getElementById("bg-canvas");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  var W = 0, H = 0, parts = [], raf = 0, running = false;
  var pointer = { x: -9999, y: -9999 };
  var colors = ["139,108,255", "34,211,238", "244,114,182"];
  var linkDist = 130;

  function readTheme() {
    var light = document.documentElement.getAttribute("data-theme") === "light";
    colors = light ? ["91,61,245", "8,145,178", "219,39,119"] : ["139,108,255", "34,211,238", "244,114,182"];
  }

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.floor(W * dpr); canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.max(28, Math.min(95, Math.round((W * H) / 16000)));
    parts = [];
    for (var i = 0; i < n; i++) {
      parts.push({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
        r: Math.random() * 1.6 + .8, c: colors[i % 3]
      });
    }
    if (reduce.matches) draw();
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    var i, j, p, q, dx, dy, d;
    for (i = 0; i < parts.length; i++) {
      p = parts[i];
      for (j = i + 1; j < parts.length; j++) {
        q = parts[j]; dx = p.x - q.x; dy = p.y - q.y; d = dx * dx + dy * dy;
        if (d < linkDist * linkDist) {
          ctx.strokeStyle = "rgba(" + p.c + "," + (0.22 * (1 - Math.sqrt(d) / linkDist)).toFixed(3) + ")";
          ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
      dx = p.x - pointer.x; dy = p.y - pointer.y; d = Math.sqrt(dx * dx + dy * dy);
      if (d < 160) {
        ctx.strokeStyle = "rgba(" + p.c + "," + (0.5 * (1 - d / 160)).toFixed(3) + ")";
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke();
      }
      ctx.fillStyle = "rgba(" + p.c + ",.85)";
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill();
    }
  }

  function step() {
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      p.x += p.vx; p.y += p.vy;
      if (p.x < -10) p.x = W + 10; else if (p.x > W + 10) p.x = -10;
      if (p.y < -10) p.y = H + 10; else if (p.y > H + 10) p.y = -10;
      var dx = p.x - pointer.x, dy = p.y - pointer.y, d = dx * dx + dy * dy;
      if (d < 14400 && d > 1) { var f = (1 - Math.sqrt(d) / 120) * .6; p.x += dx / Math.sqrt(d) * f; p.y += dy / Math.sqrt(d) * f; }
    }
    draw();
    raf = requestAnimationFrame(step);
  }

  function start() { if (!running && !reduce.matches && !document.hidden) { running = true; raf = requestAnimationFrame(step); } }
  function stop() { running = false; cancelAnimationFrame(raf); }

  window.addEventListener("resize", function () { resize(); });
  window.addEventListener("pointermove", function (e) { pointer.x = e.clientX; pointer.y = e.clientY; }, { passive: true });
  window.addEventListener("pointerleave", function () { pointer.x = pointer.y = -9999; });
  document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
  document.addEventListener("themechange", function () { readTheme(); parts.forEach(function (p, i) { p.c = colors[i % 3]; }); if (reduce.matches) draw(); });
  if (reduce.addEventListener) reduce.addEventListener("change", function () { stop(); resize(); start(); });

  readTheme(); resize(); start();
})();
