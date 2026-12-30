/* SZERKESZTÉS — fotópárok, csúszka, megjelenítési mód és mobilmenü. */
(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const root = "images/szerkesztes/";
  const list = $("#pair-list");
  const stage = $("#compare-stage");
  const range = $("#compare-range");
  const canvas = $(".compare-canvas");
  const side = $("#compare-side");
  const controls = $("#compare-controls");
  let selected = 0;
  let request = 0;
  let mode = "slider";

  function setSplit(value) {
    value = Math.max(0, Math.min(100, Math.round(Number(value))));
    stage.style.setProperty("--split", value + "%");
    range.value = value;
    range.setAttribute("aria-valuetext", value + "% eredeti, " + (100 - value) + "% szerkesztett");
    $(".compare-label-before").hidden = value < 22;
    $(".compare-label-after").hidden = value > 70;
    $$("[data-split]").forEach(button => button.setAttribute("aria-pressed", String(Number(button.dataset.split) === value)));
  }
  function setMode(next) {
    mode = next;
    stage.hidden = mode !== "slider";
    controls.hidden = mode !== "slider";
    side.hidden = mode !== "side";
    $$(".compare-modes button").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.mode === mode)));
    $("#compare-note").textContent = mode === "side"
      ? "Mindkét fotó teljes képkivágásban látható."
      : "A csúszkás nézetben a képkivágások illesztve vannak.";
  }
  async function selectPair(index, animate = true) {
    index = (index + SZERKESZTES_KEPEK.length) % SZERKESZTES_KEPEK.length;
    const pair = SZERKESZTES_KEPEK[index];
    const currentRequest = ++request;
    // A két állapot egyszerre cserélődik, csak sikeres betöltés után.
    try {
      await Promise.all([pair.before, pair.after].map(file => {
        const image = new Image(); image.src = root + file; return image.decode();
      }));
    } catch {
      if (currentRequest === request) $("#compare-note").textContent = "A fotó betöltése nem sikerült. Próbáld újra.";
      return;
    }
    if (currentRequest !== request) return;
    selected = index;
    $("#pair-title").textContent = pair.title;
    $("#pair-category").textContent = pair.category;
    $("#pair-description").textContent = pair.description;
    $("#pair-counter").textContent = (index + 1) + " / " + SZERKESZTES_KEPEK.length;
    stage.style.setProperty("--ratio", pair.ratio);
    const crop = pair.crop || {};
    stage.classList.toggle("has-crop", Number.isFinite(crop.width));
    stage.style.setProperty("--before-width", (crop.width ?? 100) + "%");
    stage.style.setProperty("--before-left", (crop.left ?? 0) + "%");
    stage.style.setProperty("--before-top", (crop.top ?? 0) + "%");
    stage.style.setProperty("--before-position", crop.position || "center");
    for (const [id, file, label] of [
      ["#before-photo", pair.before, "Eredeti"], ["#after-photo", pair.after, "Szerkesztett"],
      ["#side-before", pair.before, "Eredeti"], ["#side-after", pair.after, "Szerkesztett"]
    ]) {
      $(id).src = root + file; $(id).alt = pair.title + " — " + label;
    }
    $$(".szerkesztes-pair").forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
    // A kiválasztott bélyegkép telefonon is maradjon a vízszintes sávban.
    const button = list.children[index];
    if (list.scrollWidth > list.clientWidth) {
      const offset = button.offsetLeft - list.offsetLeft;
      if (offset < list.scrollLeft || offset + button.offsetWidth > list.scrollLeft + list.clientWidth)
        list.scrollLeft = Math.max(0, offset - 6);
    }
    setSplit(50);
    setMode(mode);
    if (animate) {
      canvas.classList.remove("is-changing");
      void canvas.offsetWidth;
      canvas.classList.add("is-changing");
    }
  }

  $("#pair-total").textContent = SZERKESZTES_KEPEK.length + " pár";
  SZERKESZTES_KEPEK.forEach((pair, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "szerkesztes-pair";
    button.setAttribute("aria-pressed", String(i === 0));
    const img = document.createElement("img");
    img.src = root + pair.after; img.alt = ""; img.loading = "lazy";
    const text = document.createElement("span");
    const title = document.createElement("strong"); title.textContent = pair.title;
    const category = document.createElement("small"); category.textContent = pair.category;
    text.append(title, category); button.append(img, text);
    button.addEventListener("click", () => selectPair(i));
    list.append(button);
  });
  range.addEventListener("input", () => setSplit(range.value));
  $$("[data-split]").forEach(button => button.addEventListener("click", () => setSplit(button.dataset.split)));
  $$("[data-mode]").forEach(button => button.addEventListener("click", () => setMode(button.dataset.mode)));
  $("#pair-prev").addEventListener("click", () => selectPair(selected - 1));
  $("#pair-next").addEventListener("click", () => selectPair(selected + 1));

  // Egér és érintés: a függőleges görgetés továbbra is szabad.
  let drag = null;
  function splitFromPointer(event) {
    const bounds = stage.getBoundingClientRect();
    setSplit((event.clientX - bounds.left) / bounds.width * 100);
  }
  stage.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, horizontal: event.pointerType === "mouse" };
    stage.setPointerCapture?.(event.pointerId);
    if (drag.horizontal) { stage.classList.add("is-dragging"); splitFromPointer(event); }
  });
  stage.addEventListener("pointermove", event => {
    if (drag?.id !== event.pointerId) return;
    const dx = Math.abs(event.clientX - drag.x), dy = Math.abs(event.clientY - drag.y);
    if (!drag.horizontal && dx > 5 && dx > dy) drag.horizontal = true;
    if (drag.horizontal) { stage.classList.add("is-dragging"); splitFromPointer(event); }
  });
  stage.addEventListener("pointerup", event => {
    if (drag?.id === event.pointerId) {
      if (!drag.horizontal && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 7) splitFromPointer(event);
      drag = null; stage.classList.remove("is-dragging");
    }
  });
  for (const event of ["pointercancel", "lostpointercapture"]) stage.addEventListener(event, () => {
    drag = null; stage.classList.remove("is-dragging");
  });
  selectPair(0, false);

  // A főoldallal egyező, animált és billentyűzettel is használható menü.
  const header = $("#header"), nav = $("#main-nav"), toggle = $("#menu-toggle");
  const mobile = matchMedia("(max-width: 760px)");
  function displayMenu(open) {
    open = mobile.matches && open;
    nav.classList.toggle("open", open);
    header.classList.toggle("menu-open", open);
    nav.inert = mobile.matches && !open;
    toggle.setAttribute("aria-expanded", String(open));
  }
  displayMenu(false);
  toggle.addEventListener("click", () => displayMenu(!nav.classList.contains("open")));
  $(".menu-scrim").addEventListener("click", () => displayMenu(false));
  $$("#main-nav a").forEach(link => link.addEventListener("click", () => displayMenu(false)));
  mobile.addEventListener("change", () => displayMenu(false));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) { displayMenu(false); toggle.focus(); }
  });
  function progress() {
    const max = document.documentElement.scrollHeight - innerHeight;
    $(".scroll-progress").style.transform = "scaleX(" + (max > 0 ? Math.max(0, Math.min(1, scrollY / max)) : 0) + ")";
  }
  addEventListener("scroll", progress, { passive: true });
  addEventListener("resize", progress);
  progress();
})();
// innenttol az f12 tiltas és a devtools képek mentése ellen
// 1. Jobb klikk és kép húzásának (drag & drop) letiltása
document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
});

document.addEventListener('dragstart', function (e) {
    if (e.target.nodeName === 'IMG') {
        e.preventDefault();
    }
});

// 2. Fejlesztői eszközök billentyűparancsainak blokkolása (Windows és Mac)
document.addEventListener('keydown', function (e) {
    // F12
    if (e.key === 'F12' || e.keyCode === 123) {
        e.preventDefault();
        return false;
    }

    // Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C (Windows/Linux)
    if (e.ctrlKey && e.shiftKey && ['I', 'J', 'C', 'i', 'j', 'c'].includes(e.key)) {
        e.preventDefault();
        return false;
    }

    // Cmd+Option+I, Cmd+Option+J, Cmd+Option+C (macOS)
    if (e.metaKey && e.altKey && ['I', 'J', 'C', 'i', 'j', 'c'].includes(e.key)) {
        e.preventDefault();
        return false;
    }

    // Ctrl+U / Cmd+U (Oldal forráskódja) és Ctrl+S / Cmd+S (Oldal mentése)
    if ((e.ctrlKey || e.metaKey) && ['U', 'S', 'u', 's'].includes(e.key)) {
        e.preventDefault();
        return false;
    }
});

// 3. "Debugger" csapda: ha mégis megnyitják a DevTools-t, megállítja a futást
setInterval(function () {
    const start = performance.now();
    debugger;
    const end = performance.now();
    
    // Ha a debugger megakasztotta a futást (több mint 100ms telt el), a DevTools nyitva van
    if (end - start > 100) {
        document.body.innerHTML = "<h1 style='text-align:center; margin-top:50px;'>A fejlesztői eszközök használata nem engedélyezett.</h1>";
    }
}, 1000);

//nincsen képernyőkép 
(function () {
    const WATERMARK_TEXT = 'mikivisual.hu';
    let overlay = null;

    function createOverlay() {
        const el = document.createElement('div');
        el.id = 'capture-watermark-overlay';
        el.style.cssText = [
            'position: fixed',
            'inset: 0',
            'z-index: 2147483647',
            'background: #111111',
            'display: none',
            'overflow: hidden',
            'pointer-events: none',
            'user-select: none'
        ].join(';');

        const label = document.createElement('div');
        label.id = 'capture-watermark-label';
        label.textContent = WATERMARK_TEXT;
        label.style.cssText = [
            'position: absolute',
            'color: #ffffff',
            'font-family: system-ui, -apple-system, sans-serif',
            'font-weight: 800',
            'line-height: 1',
            'white-space: nowrap',
            'transform-origin: center center'
        ].join(';');

        el.appendChild(label);
        document.body.appendChild(el);
        return { el, label };
    }

    function randomBetween(min, max) {
        return Math.random() * (max - min) + min;
    }

    function placeRandomlyNoClip() {
        if (!overlay) overlay = createOverlay();
        const { el, label } = overlay;

        el.style.display = 'block';

        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const angleDeg = randomBetween(-60, 60);
        const angleRad = (angleDeg * Math.PI) / 180;

        // Mérővászon a szöveg arányához
        const measureCtx = document.createElement('canvas').getContext('2d');
        const baseSize = 100;
        measureCtx.font = `800 ${baseSize}px system-ui, -apple-system, sans-serif`;
        const textWidth = measureCtx.measureText(WATERMARK_TEXT).width;
        const textHeight = baseSize;

        // Forgatott befoglaló doboz (AABB) mérete egységnyi skálán
        const cos = Math.abs(Math.cos(angleRad));
        const sin = Math.abs(Math.sin(angleRad));
        const boxW = textWidth * cos + textHeight * sin;
        const boxH = textWidth * sin + textHeight * cos;

        // Legnagyobb skála, ami még belefér a képernyőbe (kis margóval)
        const safeW = vw * 0.92;
        const safeH = vh * 0.92;
        const scale = Math.max(0.1, Math.min(safeW / boxW, safeH / boxH));

        const finalFontSize = baseSize * scale;
        const finalBoxW = boxW * scale;
        const finalBoxH = boxH * scale;

        // Véletlen középpont úgy, hogy a forgatott doboz ne lógjon ki
        const minX = finalBoxW / 2 + vw * 0.04;
        const maxX = Math.max(minX, vw - finalBoxW / 2 - vw * 0.04);
        const minY = finalBoxH / 2 + vh * 0.04;
        const maxY = Math.max(minY, vh - finalBoxH / 2 - vh * 0.04);

        const cx = randomBetween(minX, maxX);
        const cy = randomBetween(minY, maxY);

        label.style.fontSize = `${finalFontSize}px`;
        label.style.left = `${cx}px`;
        label.style.top = `${cy}px`;
        label.style.transform = `translate(-50%, -50%) rotate(${angleDeg.toFixed(2)}deg)`;
    }

    function showOverlay() {
        placeRandomlyNoClip();
    }

    function hideOverlay() {
        if (overlay) {
            overlay.el.style.display = 'none';
        }
    }

    // Fókuszvesztés / ablakváltás (közelítés a képernyőmentő menükhöz)
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) showOverlay();
        else hideOverlay();
    });

    window.addEventListener('blur', showOverlay);
    window.addEventListener('focus', hideOverlay);

    // Kézi teszteléshez a konzolból: window.triggerWatermarkTest()
    window.triggerWatermarkTest = () => {
        showOverlay();
        setTimeout(hideOverlay, 2500);
    };
})();
