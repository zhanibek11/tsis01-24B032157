/* Extras: (1) contact helpers, (2) engine simulator for the "My first car" section.
   No dependencies. The engine sound is synthesised with the Web Audio API. */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement;
  function dict() { return (window.I18N && window.I18N[root.getAttribute("lang")]) || (window.I18N && window.I18N.en) || {}; }
  function t(k) { var d = dict(); return d[k] != null ? d[k] : k; }

  /* ---------- 1. contact: copy the address (works even without a mail client) ---------- */
  var copyBtn = doc.getElementById("mail-copy"), status = doc.getElementById("mail-status");
  var ADDRESS = "janibekk042@gmail.com";
  function say(key) { if (status) { status.setAttribute("data-key", key); status.textContent = t(key); } }
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      function fallback() {
        try {
          var ta = doc.createElement("textarea"); ta.value = ADDRESS; ta.setAttribute("readonly", "");
          ta.style.position = "fixed"; ta.style.opacity = "0"; doc.body.appendChild(ta); ta.select();
          var ok = doc.execCommand("copy"); doc.body.removeChild(ta); say(ok ? "con.copied" : "con.copyfail");
        } catch (e) { say("con.copyfail"); }
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(ADDRESS).then(function () { say("con.copied"); }, fallback);
      } else { fallback(); }
    });
    doc.addEventListener("langchange", function () { var k = status && status.getAttribute("data-key"); if (k) status.textContent = t(k); });
  }

  /* ---------- 2. engine simulator ---------- */
  var section = doc.getElementById("car"), btn = doc.getElementById("engine-btn"), revBtn = doc.getElementById("rev-btn");
  var stateEl = doc.getElementById("engine-state"), needle = doc.getElementById("needle");
  if (!section || !btn || !needle) return;

  var AC = window.AudioContext || window.webkitAudioContext;
  var ctx = null, master, noiseSrc, noiseFilter, pulseGain, lfo, osc1, osc2, toneFilter;
  var mode = "off";           // off | crank | run
  var rpm = 0, target = 0, raf = 0, timers = [], t0 = 0, autoStop = 0;
  var stateKey = "car.state.off";

  function setState(key) { stateKey = key; stateEl.textContent = t(key); }
  doc.addEventListener("langchange", function () {
    stateEl.textContent = t(stateKey);
    btn.textContent = t(mode === "off" ? "car.start" : "car.stop");
  });
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function clearTimers() { timers.forEach(clearTimeout); timers = []; }

  function buildAudio() {
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    var buf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), data = buf.getChannelData(0);
    for (var i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    noiseSrc = ctx.createBufferSource(); noiseSrc.buffer = buf; noiseSrc.loop = true;
    noiseFilter = ctx.createBiquadFilter(); noiseFilter.type = "lowpass"; noiseFilter.frequency.value = 300;
    pulseGain = ctx.createGain(); pulseGain.gain.value = 0.5;
    lfo = ctx.createOscillator(); lfo.type = "sawtooth"; lfo.frequency.value = 10;
    var depth = ctx.createGain(); depth.gain.value = 0.5; lfo.connect(depth); depth.connect(pulseGain.gain);
    var noiseLevel = ctx.createGain(); noiseLevel.gain.value = 1.1;
    noiseSrc.connect(noiseFilter); noiseFilter.connect(pulseGain); pulseGain.connect(noiseLevel); noiseLevel.connect(master);
    toneFilter = ctx.createBiquadFilter(); toneFilter.type = "lowpass"; toneFilter.frequency.value = 500;
    var toneGain = ctx.createGain(); toneGain.gain.value = 0.35;
    osc1 = ctx.createOscillator(); osc1.type = "sawtooth"; osc2 = ctx.createOscillator(); osc2.type = "square";
    osc1.connect(toneFilter); osc2.connect(toneFilter); toneFilter.connect(toneGain); toneGain.connect(master);
    noiseSrc.start(); lfo.start(); osc1.start(); osc2.start();
    applyRpm(0);
  }
  function applyRpm(r) {
    if (!ctx) return;
    var fire = Math.max(r, 1) / 60 * 4;                 // V8: four firing pulses per crankshaft turn
    var now = ctx.currentTime;
    lfo.frequency.setTargetAtTime(fire, now, 0.03);
    osc1.frequency.setTargetAtTime(fire, now, 0.03);
    osc2.frequency.setTargetAtTime(fire * 0.5, now, 0.03);
    noiseFilter.frequency.setTargetAtTime(200 + r * 0.45, now, 0.05);
    toneFilter.frequency.setTargetAtTime(350 + r * 0.6, now, 0.05);
  }
  function loop(ts) {
    if (!t0) t0 = ts;
    var wobble = mode === "crank" ? Math.sin(ts / 38) * 14 : mode === "run" ? Math.sin(ts / 120) * 14 + Math.sin(ts / 53) * 8 : 0;
    rpm += (target - rpm) * 0.09;
    var shown = Math.max(0, rpm + wobble);
    needle.style.transform = "rotate(" + (-120 + Math.min(shown, 8000) / 8000 * 240).toFixed(1) + "deg)";
    applyRpm(shown);
    if (mode !== "off" || rpm > 20) raf = requestAnimationFrame(loop);
    else { needle.style.transform = "rotate(-120deg)"; raf = 0; }
  }
  function ensureLoop() { if (!raf) raf = requestAnimationFrame(loop); }

  function start() {
    if (!AC) { setState("car.state.run"); return; }
    if (!ctx) buildAudio();
    if (ctx.state === "suspended") ctx.resume();
    clearTimers(); mode = "crank"; rpm = 0; target = 230;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(0.5, ctx.currentTime, 0.05);
    section.classList.add("car-on"); btn.textContent = t("car.stop"); btn.setAttribute("aria-pressed", "true");
    setState("car.state.crank"); ensureLoop();
    later(function () {                                  // engine catches
      mode = "run"; rpm = 1500; target = 800; setState("car.state.run"); revBtn.disabled = false;
    }, 1500);
    autoStop = setTimeout(stop, 45000);
  }
  function rev() {
    if (mode !== "run") return;
    section.classList.add("car-rev"); target = 4600;
    later(function () { target = 800; }, 700);
    later(function () { section.classList.remove("car-rev"); }, 1700);
  }
  function stop() {
    clearTimeout(autoStop); clearTimers(); mode = "off"; target = 0;
    section.classList.remove("car-on", "car-rev"); revBtn.disabled = true;
    btn.textContent = t("car.start"); btn.setAttribute("aria-pressed", "false"); setState("car.state.off");
    if (ctx) { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setTargetAtTime(0, ctx.currentTime, 0.12); }
    ensureLoop();
  }
  btn.addEventListener("click", function () { mode === "off" ? start() : stop(); });
  revBtn.addEventListener("click", rev);
  doc.addEventListener("visibilitychange", function () { if (doc.hidden && mode !== "off") stop(); });
})();
