/* MIKI VISUAL | egyedi nyitóképek, galéria, navigáció és ajánlatkérés. */
"use strict";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const photoByPath = new Map(PHOTOS.map(photo => [photo.src, photo]));

// 1. Mobilmenü és görgetési jelzés
const menuToggle = $("#menu-toggle");
const mainNav = $("#main-nav");
function toggleMenu(open) {
  mainNav.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}
menuToggle.addEventListener("click", () => toggleMenu(!mainNav.classList.contains("open")));
$$("a", mainNav).forEach(link => link.addEventListener("click", () => toggleMenu(false)));
window.matchMedia("(min-width: 761px)").addEventListener("change", event => {
  if (event.matches) toggleMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && mainNav.classList.contains("open")) {
    toggleMenu(false);
    menuToggle.focus();
  }
});
const progress = $(".scroll-progress");
let scrollFrame = 0;
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
  progress.style.transform = "scaleX(" + ratio + ")";
  scrollFrame = 0;
}
window.addEventListener("scroll", () => {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateProgress);
}, { passive: true });
window.addEventListener("resize", updateProgress);
updateProgress();

// 2. Beúszó, rövid animációk — a tartalom JS nélkül is olvasható.
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06 });
  $$(".reveal").forEach(element => revealObserver.observe(element));
  document.documentElement.classList.add("js");

  const navLinks = $$(".main-nav a");
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const link = navLinks.find(item => item.hash === "#" + entry.target.id);
      if (link) link.classList.toggle("active", entry.isIntersecting);
    });
  }, { rootMargin: "-20% 0px -55% 0px" });
  navLinks.forEach(link => {
    const section = document.querySelector(link.hash);
    if (section) sectionObserver.observe(section);
  });
}

// 3. Nyitókép-váltás: a kép csak sikeres betöltés után cserélődik.
const heroSlides = [
  { src: "images/autok/porsche-alkonyat.jpg", caption: "Automotive photography", position: "center" },
  { src: "images/fashion/DSC02422.jpg", caption: "Fashion & portrait", position: "center 40%" },
  { src: "images/koncert/11-gitaros-es-dobos-hatalmas-tuz-a-hatt.jpg", caption: "Live & stage", position: "center" },
  { src: "images/termekek/gyuru.jpg", caption: "Product photography", position: "center" }
];
const heroButtons = $$("[data-hero]");
let activeHero = $("#hero-image-current");
let inactiveHero = $("#hero-image-next");
let slideRequest = 0;
let activeSlide = 0;

async function showHeroSlide(index) {
  if (index === activeSlide && activeHero.classList.contains("active")) {
    slideRequest++;
    return;
  }
  const request = ++slideRequest;
  const slide = heroSlides[index];
  const photo = photoByPath.get(slide.src);
  if (!photo) return;

  // Az új képet először külön töltjük, így egy gyors kattintássorozat sem
  // eredményezhet üres vagy hibás képet.
  const preloader = new Image();
  preloader.src = photo.src;
  try {
    await preloader.decode();
  } catch {
    return;
  }
  if (request !== slideRequest) return;
  inactiveHero.src = photo.src;
  inactiveHero.alt = photo.alt;
  inactiveHero.style.objectPosition = slide.position;
  inactiveHero.removeAttribute("aria-hidden");
  inactiveHero.classList.add("active");
  activeHero.classList.remove("active");
  activeHero.setAttribute("aria-hidden", "true");
  [activeHero, inactiveHero] = [inactiveHero, activeHero];
  activeSlide = index;
  heroButtons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
  $("#hero-caption").textContent = slide.caption;
}
heroButtons.forEach((button, index) => {
  button.addEventListener("click", () => showHeroSlide(index));
});

// 4. Teljes portfólió és képnéző
const categories = [
  { id:"all", name:"Összes fotó", title:"Portfólió." },
  { id:"auto", name:"Autók", title:"Automotive." },
  { id:"motorsport", name:"Motorsport", title:"Motorsport." },
  { id:"fashion", name:"Fashion & portré", title:"Fashion & Portrait." },
  { id:"live", name:"Koncert", title:"Live & Stage." },
  { id:"product", name:"Termékek", title:"Objects & Details." }
];
const portfolioPhotos = PHOTOS.filter(photo => photo.category !== "other");
const gallery = $("#gallery-dialog");
const browser = $("#gallery-browser");
const lightbox = $("#lightbox");
const grid = $("#gallery-grid");
const filters = $("#gallery-filters");
const previousPhoto = $("#previous-photo");
const nextPhoto = $("#next-photo");
let currentCategory = "all";
let visiblePhotos = [];
let currentPhoto = 0;
let gridScroll = 0;
let lastThumb = null;
let galleryTrigger = null;

function photosFor(category) {
  if (category === "all") return portfolioPhotos;
  return portfolioPhotos.filter(photo => photo.category === category);
}

$$("[data-count]").forEach(label => {
  label.textContent = photosFor(label.dataset.count).length + " kép";
});

categories.forEach(category => {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.category = category.id;
  button.textContent = category.name;
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => renderGallery(category.id));
  filters.append(button);
});

function renderGallery(categoryId) {
  const category = categories.find(item => item.id === categoryId) || categories[0];
  currentCategory = category.id;
  visiblePhotos = photosFor(currentCategory);
  $("#archive-title").textContent = category.title;
  $("#archive-count").textContent = visiblePhotos.length + " fotó";
  $$("button", filters).forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.category === currentCategory));
  });

  // Csak az adott kategória képei kerülnek a galériába; a képek eredeti
  // arányai és alt-leírásai az egyszerű photos.js listából érkeznek.
  const fragment = document.createDocumentFragment();
  visiblePhotos.forEach((photo, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "gallery-thumb";
    button.setAttribute("aria-label", photo.alt + " — nagyítás");
    const image = document.createElement("img");
    image.src = photo.src;
    image.alt = photo.alt;
    // A méret megadása gyorsabb elrendezést tesz lehetővé, de nem kötelező.
    if (photo.width && photo.height) {
      image.width = photo.width;
      image.height = photo.height;
    }
    image.loading = visiblePhotos.length <= 25 || index < 5 || Math.abs(index - Math.floor(visiblePhotos.length / 3)) < 3 || Math.abs(index - Math.floor(2 * visiblePhotos.length / 3)) < 3 ? "eager" : "lazy";
    image.decoding = "async";
    button.append(image);
    button.addEventListener("click", () => {
      lastThumb = button;
      openPhoto(index);
    });
    fragment.append(button);
  });
  grid.replaceChildren(fragment);
  browser.hidden = false;
  lightbox.hidden = true;
  gallery.scrollTop = 0;
}

function openGallery(category, trigger) {
  galleryTrigger = trigger;
  toggleMenu(false);
  renderGallery(category);
  if (!gallery.open) gallery.showModal();
  document.body.classList.add("dialog-open");
  $("#close-gallery").focus();
}

$$("[data-gallery]").forEach(button => {
  button.addEventListener("click", () => openGallery(button.dataset.gallery, button));
});

function openPhoto(index) {
  gridScroll = gallery.scrollTop;
  browser.hidden = true;
  lightbox.hidden = false;
  gallery.scrollTop = 0;
  showPhoto(index);
  $("#back-gallery").focus();
}

function showPhoto(index) {
  if (index < 0 || index >= visiblePhotos.length) return;
  currentPhoto = index;
  const photo = visiblePhotos[index];
  const image = $("#lightbox-image");
  image.src = photo.src;
  image.alt = photo.alt;
  $("#lightbox-counter").textContent = (index + 1) + " / " + visiblePhotos.length;
  $("#lightbox-caption").textContent = photo.alt;
  previousPhoto.disabled = index === 0;
  nextPhoto.disabled = index === visiblePhotos.length - 1;
  // A következő fotót előkészítjük, a galéria nyitásakor nem töltünk mindent egyszerre.
  if (visiblePhotos[index + 1]) {
    const preload = new Image();
    preload.src = visiblePhotos[index + 1].src;
  }
}

function returnToGrid() {
  lightbox.hidden = true;
  browser.hidden = false;
  gallery.scrollTop = gridScroll;
  if (lastThumb) lastThumb.focus({ preventScroll: true });
}
previousPhoto.addEventListener("click", () => showPhoto(currentPhoto - 1));
nextPhoto.addEventListener("click", () => showPhoto(currentPhoto + 1));
$("#back-gallery").addEventListener("click", returnToGrid);
$("#close-gallery").addEventListener("click", () => gallery.close());
gallery.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  if (galleryTrigger) galleryTrigger.focus({ preventScroll: true });
});
gallery.addEventListener("keydown", event => {
  if (lightbox.hidden) return;
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    showPhoto(currentPhoto - 1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    showPhoto(currentPhoto + 1);
  } else if (event.key === "Escape") {
    event.preventDefault();
    returnToGrid();
  }
});
// Mobilon egy vízszintes gesztussal is lapozható a nagyított kép.
let touchStart = null;
const lightboxWrap = $(".lightbox-image-wrap");
lightboxWrap.addEventListener("touchstart", event => {
  touchStart = event.changedTouches[0].clientX;
}, { passive: true });
lightboxWrap.addEventListener("touchend", event => {
  if (touchStart === null) return;
  const difference = event.changedTouches[0].clientX - touchStart;
  if (Math.abs(difference) > 65) showPhoto(currentPhoto + (difference < 0 ? 1 : -1));
  touchStart = null;
}, { passive: true });

// 5. Ajánlatkérés: a kiválasztott szolgáltatás bekerül az űrlapba.
const typeSelect = $("#service-type");
$$("[data-service]").forEach(button => {
  button.addEventListener("click", () => {
    typeSelect.value = button.dataset.service;
    $("#kapcsolat").scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
    $("#name").focus({ preventScroll: true });
  });
});

const contactForm = $("#contact-form");
const formStatus = $("#form-status");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = $("#name").value.trim();
  const contact = $("#contact-info").value.trim();
  const message = $("#message").value.trim();
  const type = typeSelect.value;
  formStatus.hidden = false;

  if (!name || !contact || message.length > 1000) {
    formStatus.textContent = "Kérlek, töltsd ki a neved és az elérhetőséged; az üzenet legfeljebb 1000 karakter lehet.";
    formStatus.classList.add("error");
    return;
  }
  const subject = type + " — " + name;
  const body = [
    "Név: " + name,
    "Elérhetőség: " + contact,
    "Fotózás: " + type, "", "Üzenet:", message
  ].join("\n");
  formStatus.classList.remove("error");
  formStatus.textContent = "A levél előkészítve. Küldd el a megnyíló levelezőprogramból.";
  window.location.href = "mailto:mmikivisual@gmail.com?subject=" +
    encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
});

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