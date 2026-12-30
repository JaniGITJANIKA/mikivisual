/* SZERKESZTÉS — Fotópárok.
   Új pár: másold mindkét fotót az images/szerkesztes/ mappába,
   majd adj hozzá egy új objektumot a listához.
   A ratio a szerkesztett kép szélessége / magassága.
   A crop csak a csúszkás megjelenítés illesztését befolyásolja. */
const SZERKESZTES_KEPEK = [
  {
    title: "Aranyfényű portré", category: "Portré",
    before: "portrait-before.webp", after: "portrait-after.jpeg",
    ratio: 1179 / 1558, crop: { width: 103.86, left: 0, top: -3.07 },
    description: "Meleg, aranyló fények és mélyebb árnyékok."
  },
  {
    title: "Városi fények", category: "Város",
    before: "city-before.webp", after: "city-after.webp",
    ratio: 1080 / 1536, crop: { width: 100.05, left: -.02, top: -.02 },
    description: "Meleg homlokzat, türkiz égbolt és erőteljesebb színvilág."
  },
  {
    title: "Aszfalt és fény", category: "Termékfotó",
    before: "helmet-before.webp", after: "helmet-after.webp",
    ratio: 1536 / 1264,
    description: "A világos, sárgás tónusokból mélyebb, narancsos árnyalatok."
  },
  {
    title: "LEGO BMW Motorsport", category: "Autók",
    before: "bmw-model-before.webp", after: "bmw-model-after.webp",
    ratio: 1024 / 1536, crop: { width: 114.1, left: -4.3, top: -1 },
    description: "Egy álló modellautó képe, mozgásérzettel és elmosódó háttérrel."
  },
  {
    title: "Fény és ékszer", category: "Termékfotó",
    before: "ring-before.webp", after: "ring-after.jpeg",
    ratio: 1179 / 864, crop: { width: 100, left: 0, top: -.79 },
    description: "Meleg tónusok, sötétebb környezet és a csillanások hangsúlya."
  },
  {
    title: "Belvárosi portré", category: "Portré",
    before: "city-portrait-before.jpeg", after: "city-portrait-after.jpeg",
    ratio: 1616 / 1080,
    description: "Sötétebb, filmes tónusok és melegebb bőrszínek."
  },
  {
    title: "Portré napfényben", category: "Portré",
    before: "sun-portrait-before.webp", after: "sun-portrait-after.webp",
    ratio: 1152 / 1536,
    description: "Tisztább színek, hangsúlyosabb kontraszt és világosabb tónusok."
  },
  {
    title: "Vízparti portré", category: "Portré",
    before: "water-portrait-before.webp", after: "water-portrait-after.webp",
    ratio: 1164 / 1536, crop: { width: 104.4, left: -4.1, top: 0 },
    description: "Erősebb kontraszt, természetesebb részletek és mélyebb kék háttér."
  },
  {
    title: "Hold", category: "Természet",
    before: "moon-before.webp", after: "moon-after.webp",
    ratio: 1152 / 1536,
    description: "Melegebb tónusok, mélyebb égbolt és hangsúlyosabb felszíni részletek."
  }
];
