/* MIKI VISUAL | Interaktív mozgás.
   Függőségmentes, a meglévő galériát és nyitókép-lapozót használja. */
(() => {
  "use strict";
  const motionOff = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
  const hero = document.querySelector(".hero");
  // 1. Automatikus nyitókép-váltás: 5,5 másodpercenként, külön gomb nélkül.
  // A kézi lapozás újraindítja a számlálót. Rejtett lapon és
  // a csökkentett mozgást kérő rendszereken nem fut az automatikus váltás.
  const SLIDE_DURATION = 5500;
  let playTimer = null;
  let heroVisible = true;

  function scheduleSlide() {
    clearTimeout(playTimer);
    playTimer = null;
    if (document.hidden || !heroVisible || motionOff.matches) return;
    playTimer = setTimeout(async () => {
      await showHeroSlide((activeSlide + 1) % heroSlides.length);
      scheduleSlide();
    }, SLIDE_DURATION);
  }

  heroButtons.forEach(button => button.addEventListener("click", scheduleSlide));
  heroVisual.addEventListener("touchend", scheduleSlide, { passive: true });
  document.addEventListener("visibilitychange", scheduleSlide);
  motionOff.addEventListener("change", scheduleSlide);
  if ("IntersectionObserver" in window) {
    const heroObserver = new IntersectionObserver(entries => {
      heroVisible = entries[0].isIntersecting;
      scheduleSlide();
    });
    heroObserver.observe(hero);
  }
  scheduleSlide();

  // 2. A gombok visszajelzése: puha, rövid rugózás; az űrlap működését nem érinti.
  const springControls = ".button, .theme-toggle, .menu-toggle, .hero-tabs button, .gallery-filters button, .lightbox-controls button, .close-gallery";
  const springAnimations = new WeakMap();
  document.addEventListener("click", event => {
    if (motionOff.matches) return;
    const target = event.target.closest(springControls);
    if (!target || target.disabled || !target.animate) return;
    springAnimations.get(target)?.cancel();
    const animation = target.animate([
      {scale:"1"}, {scale:".967",offset:.27}, {scale:"1.022",offset:.67}, {scale:"1"}
    ],{duration:420,easing:"cubic-bezier(.2,.8,.2,1)"});
    springAnimations.set(target,animation);
    // Fénygyűrű csak a ténylegesen kattintott, pozicionált gombokon.
    if (target.matches(".button")) {
      const bounds = target.getBoundingClientRect();
      const ring = document.createElement("span");
      ring.className = "motion-ripple";
      ring.setAttribute("aria-hidden", "true");
      ring.style.left = (event.detail ? event.clientX - bounds.left : bounds.width/2) + "px";
      ring.style.top = (event.detail ? event.clientY - bounds.top : bounds.height/2) + "px";
      ring.addEventListener("animationend", () => ring.remove(), {once:true});
      target.append(ring);
      setTimeout(() => ring.remove(), 750);
    }
  });

  // 3. A borítók apró perspektívamozgása. Sem állandó animációs ciklus,
  //    sem a görgetés elfogása nem szükséges hozzá.
  document.querySelectorAll(".project-tile").forEach(tile => {
    const photo = tile.querySelector(".project-photo");
    let raf = 0, point = null;
    const reset = () => {
      point = null;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      photo.style.removeProperty("--tilt-x");
      photo.style.removeProperty("--tilt-y");
    };
    tile.addEventListener("pointermove", event => {
      if (!mouse.matches || motionOff.matches || event.pointerType !== "mouse") return;
      point = {x:event.clientX,y:event.clientY};
      if (!raf) raf = requestAnimationFrame(() => {
        raf = 0;
        if (!point) return;
        const r = photo.getBoundingClientRect();
        const x = Math.max(-1,Math.min(1, (point.x-r.left)/r.width*2-1));
        const y = Math.max(-1,Math.min(1, (point.y-r.top)/r.height*2-1));
        photo.style.setProperty("--tilt-x", (-y*2.15) + "deg");
        photo.style.setProperty("--tilt-y", (x*2.15) + "deg");
      });
    },{passive:true});
    tile.addEventListener("pointerleave", reset);
    tile.addEventListener("blur", reset);
  });

  let heroRaf = 0;
  let heroPoint = null;
  hero.addEventListener("pointermove", event => {
    if (!mouse.matches || motionOff.matches || event.pointerType !== "mouse") return;
    heroPoint = {x:event.clientX,y:event.clientY};
    if (!heroRaf) heroRaf = requestAnimationFrame(() => {
      heroRaf = 0;
      if (!heroPoint) return;
      const r=hero.getBoundingClientRect();
      heroVisual.style.setProperty("--hero-x", ((heroPoint.x-r.left)/r.width-.5)*8 + "px");
      heroVisual.style.setProperty("--hero-y", ((heroPoint.y-r.top)/r.height-.5)*6 + "px");
    });
  },{passive:true});
  hero.addEventListener("pointerleave", () => {
    heroPoint = null;
    if (heroRaf) cancelAnimationFrame(heroRaf);
    heroRaf = 0;
    heroVisual.style.removeProperty("--hero-x");
    heroVisual.style.removeProperty("--hero-y");
  });
})();
