/* MIKI VISUAL — Élő tipográfia, külső könyvtár nélkül.
   A betűk saját koordinátát és sebességet kapnak; a rugó visszahúzza őket.
   Az animáció csak addig fut, amíg a betűk mozognak. */
(() => {
  "use strict";
  const stage = document.querySelector(".header");
  const wordmark = stage?.querySelector(".kinetic-wordmark");
  if (!stage || !wordmark) return;

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  // Szerkeszthető fizikai értékek — a kisebb csillapítás nagyobbra engedi a pattogást.
  const STIFFNESS = 0.145;
  const DAMPING = 0.76;
  const states = [...wordmark.querySelectorAll(".kinetic-cell")].map(cell => ({
    cell, glyph: cell.querySelector(".kinetic-glyph"),
    x: 0, y: 0, rotation: 0, scale: 0,
    vx: 0, vy: 0, vr: 0, vs: 0,
    tx: 0, ty: 0, tr: 0, ts: 0
  }));
  let raf = 0;
  let lastTime = 0;
  let activeTouch = null;
  let touchStart = 0;
  let hasDragged = false;
  let suppressClickUntil = 0;
  let previousPointer = null;
  let lastPulse = -Infinity;

  function startAnimation() {
    if (!raf && !reduceMotion.matches) {
      lastTime = 0;
      raf = requestAnimationFrame(animate);
    }
  }

  function animate(now) {
    // Korlátozott időlépés: akkor is stabil, ha a böngésző kihagy egy képkockát.
    const delta = lastTime ? Math.min(1.7, (now - lastTime) / 16.667) : 1;
    lastTime = now;
    let moving = false;
    for (const letter of states) {
      for (const [pos, vel, target] of [
        ["x", "vx", "tx"], ["y", "vy", "ty"],
        ["rotation", "vr", "tr"], ["scale", "vs", "ts"]
      ]) {
        letter[vel] = (letter[vel] + (letter[target] - letter[pos]) * STIFFNESS * delta) * Math.pow(DAMPING, delta);
        letter[pos] += letter[vel] * delta;
        if (Math.abs(letter[vel]) < 0.025 && Math.abs(letter[pos] - letter[target]) < 0.025) {
          letter[pos] = letter[target];
          letter[vel] = 0;
        } else {
          moving = true;
        }
      }
      letter.glyph.style.transform = "translate3d(" + letter.x.toFixed(2) + "px," +
        letter.y.toFixed(2) + "px,0) rotate(" + letter.rotation.toFixed(2) +
        "deg) scale(" + (1 + letter.scale).toFixed(3) + ")";
    }
    raf = moving && !reduceMotion.matches ? requestAnimationFrame(animate) : 0;
  }

  function pull(x, y, speed, direction) {
    const font = parseFloat(getComputedStyle(wordmark).fontSize);
    const amp = Math.min(9, Math.max(4, font * 0.32));
    const radius = Math.max(24, font * 1.65);
    for (const letter of states) {
      const r = letter.cell.getBoundingClientRect();
      const dx = r.left + r.width / 2 - x;
      const dy = r.top + r.height / 2 - y;
      const weight = Math.max(0, 1 - Math.hypot(dx, dy * 0.47) / radius);
      const influence = weight * weight;
      const sign = dx < 0 ? -1 : 1;
      letter.tx = (sign * 0.42 + direction * 0.28) * amp * influence;
      letter.ty = -amp * influence * (0.9 + speed * 0.42);
      letter.tr = (sign * 8 + direction * 7) * influence;
      letter.ts = (0.055 + speed * 0.035) * influence;
    }
    startAnimation();
  }

  function release() {
    previousPointer = null;
    for (const letter of states) letter.tx = letter.ty = letter.tr = letter.ts = 0;
    startAnimation();
  }

  // Koppintáskor egy rövid, erősebb hullám indul a kiválasztott betű felől.
  function pulse(x, y) {
    if (reduceMotion.matches) return;
    const font = parseFloat(getComputedStyle(wordmark).fontSize);
    const amp = Math.min(8, Math.max(4, font * 0.29));
    const radius = Math.max(35, font * 2.1);
    lastPulse = performance.now();
    for (const letter of states) {
      const r = letter.cell.getBoundingClientRect();
      const distance = r.left + r.width / 2 - x;
      const w = Math.max(0.13, 1 - Math.abs(distance) / radius);
      letter.vx += Math.sign(distance || 1) * amp * w * 0.27;
      letter.vy -= amp * w * 0.66;
      letter.vr += Math.sign(distance || 1) * 4.1 * w;
      letter.vs += 0.037 * w;
    }
    startAnimation();
  }

  wordmark.addEventListener("pointermove", event => {
    if (reduceMotion.matches || (event.pointerType !== "mouse" && activeTouch !== event.pointerId)) return;
    if (activeTouch !== null && Math.abs(event.clientX - touchStart) > 7) hasDragged = true;
    const now = performance.now();
    const dx = previousPointer ? event.clientX - previousPointer.x : 0;
    const dt = previousPointer ? Math.max(12, now - previousPointer.time) : 17;
    const speed = Math.min(1.5, Math.abs(dx) / dt);
    previousPointer = { x: event.clientX, time: now };
    pull(event.clientX, event.clientY, speed, Math.sign(dx));
  }, { passive: true });

  wordmark.addEventListener("pointerdown", event => {
    if (reduceMotion.matches || event.button !== 0 || !event.isPrimary) return;
    if (event.pointerType !== "mouse") {
      activeTouch = event.pointerId;
      touchStart = event.clientX;
      hasDragged = false;
      wordmark.setPointerCapture?.(event.pointerId);
    }
    pulse(event.clientX, event.clientY);
  }, { passive: true });

  function endPointer(event) {
    if (event.pointerType === "mouse" || activeTouch === event.pointerId) {
      if (activeTouch !== null && hasDragged) suppressClickUntil = performance.now() + 450;
      activeTouch = null;
      release();
    }
  }
  wordmark.addEventListener("pointerup", endPointer, { passive: true });
  wordmark.addEventListener("pointercancel", endPointer, { passive: true });
  wordmark.addEventListener("lostpointercapture", endPointer, { passive: true });
  wordmark.addEventListener("pointerleave", event => {
    if (activeTouch === null) release();
  }, { passive: true });

  // A húzás játszik a betűkkel, a normál koppintás a főoldalra visz.
  wordmark.addEventListener("click", event => {
    if (event.detail !== 0 && performance.now() < suppressClickUntil) { event.preventDefault(); return; }
    if (event.detail !== 0 || performance.now() - lastPulse < 120 || reduceMotion.matches) return;
    const bounds = wordmark.getBoundingClientRect();
    pulse(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
    release();
  });
  wordmark.addEventListener("blur", release);
  document.addEventListener("visibilitychange", () => { if (document.hidden) release(); });
  function syncMotionPreference() {
    if (reduceMotion.matches) {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      activeTouch = null;
      previousPointer = null;
        for (const letter of states) {
        letter.x = letter.y = letter.rotation = letter.scale = 0;
        letter.vx = letter.vy = letter.vr = letter.vs = 0;
        letter.tx = letter.ty = letter.tr = letter.ts = 0;
        letter.glyph.style.removeProperty("transform");
      }
    }
  }
  reduceMotion.addEventListener("change", syncMotionPreference);
  syncMotionPreference();
})();
