# MIKI VISUAL — szerkesztési útmutató

A weboldal hagyományos HTML-, CSS- és JavaScript-fájlokból áll. Nincs szükség
Node.js-re, npm-re, keretrendszerre, internetes betűtípusra vagy buildelésre.

## 1. Megnyitás Visual Studio Code-ban

1. Csomagold ki a letöltött ZIP-et.
2. VS Code-ban válaszd a **File → Open Folder** menüpontot, és nyisd meg a
   MIKI_VISUAL mappát.
3. Az index.html fájlt dupla kattintással megnyithatod a böngészőben.
   A VS Code Live Server bővítménye is használható, ha már telepítetted.
4. Módosítás után mentsd el a fájlt (Windows: Ctrl+S, Mac: Cmd+S), majd frissítsd a böngészőt.

A tárhelyhez szinkronizált forrásban a weboldal a dist mappában található.
A letölthető ZIP-ben az index.html és a többi webes fájl közvetlenül a projekt gyökerében van.

## 2. Mappák és fájlok

```
MIKI_VISUAL/
├── index.html       # Szövegek, főoldal, bemutatkozás, szolgáltatások, kapcsolatok
├── style.css        # Színek, betűméretek, elrendezés, mobilnézet
├── photos.js        # Galériaképek listája, kategóriánként
├── script.js        # Galéria, lapozás, menü, animációk, ajánlatkérés
├── favicon.svg      # Böngészőfül ikonja
├── fonts/           # Helyben tárolt betűtípusok és engedélyeik
└── images/
    ├── autok/       # AUTOK
    ├── drift/       # MOTORSPORT
    ├── fashion/     # FASHION
    ├── koncert/     # KONCERT
    ├── termekek/    # TERMEKEK
    └── egyeb/       # EGYEB – bemutatkozás, illusztrációk
```

## 3. Új fotó hozzáadása – például autófotó

- Másold be a képet az images/autok mappába. Legyen a fájlneve például uj-porsche.jpg.
- Nyisd meg a photos.js fájlt, keresd meg a **const AUTOK** listát.
- A lista egyik meglévő sora után illeszd be ezt (a lezáró ]; előtti sorba):

```js
  ["uj-porsche.jpg", "Porsche naplementében"],
```

Ennyi! Mentés és frissítés után megjelenik az autók galériájában. A képszámláló
automatikusan frissül. Nem kell azonosítót, HTML-kódot vagy pontos képméretet megadni.
Ha tudod az eredeti képméretet, opcionálisan megadhatod, például:

```js
  ["uj-porsche.jpg", "Porsche naplementében", 1920, 1080],
```

A képleírás a nagyított fotó alatt is látható, és segíti a képernyőolvasót.
A fájlnév egyezzen meg a tényleges fájlnévvel (a kis- és nagybetű is számít).
Használj lehetőleg rövid fájlnevet, ékezet és szóköz nélkül.

**Sorrend:** az adott lista sorainak sorrendje a galéria sorrendje.
**Törlés:** töröld a fotó sorát a listából. Csak akkor töröld a fájlt is, ha nincs
már rá hivatkozás az index.html-ben vagy a script.js nyitóképei között.
**Áthelyezés:** mozgasd a fájlt az új kategória mappájába, a sorát pedig az új
kategória listájába; ha a kép külön kiemelt helyen is szerepel, ott is cseréld a hivatkozást.

Az oldal statikus, ezért a mappába másolás önmagában nem elég: a photos.js
megfelelő sorát is hozzá kell adni. Az EGYEB lista nem része a portfóliógalériának.

## 4. Szövegek és kiemelt képek

- Bemutatkozás, mottó, szolgáltatások, email, Instagram: index.html.
- Galériakategóriák borítóképei: index.html, keresd meg a megfelelő project-tile részt.
  Az img elem src értékét cseréld ki a kép útvonalára (például images/autok/uj-porsche.jpg),
  a képleírását és – ha megadtad – a width és height értékét is igazítsd az új fotóhoz.
- Nyitóoldal első képe: index.html, hero-image-current, valamint a head részben a kép
  preload hivatkozása. A többi lapozható nyitókép: script.js, heroSlides lista.
  A listában szereplő képnek a photos.js-ben is szerepelnie kell. Első kép cseréjekor
  az első heroSlides elem src értékét is módosítsd.
- Arculat: style.css, a :root részben található színváltozók. A reszponzív dizájn
  és a képfedések lejjebb, külön kommentelt részekben vannak. A telefonos nézet
  saját, részletes blokkja a "Telefon: önálló, képközpontú" komment alatt található;
  az ottani módosítások nem változtatják meg az asztali elrendezést.

## 5. Közzététel és ajánlatkérés

A letöltött mappa önálló, helyi példány. A saját gépeden végzett módosítások nem
frissítik automatikusan a jelenlegi online oldalt; a módosított fájlokat az általad
használt tárhelyre külön fel kell tölteni. A weboldal helyben is működik.

A kapcsolatfelvételi űrlap nem tárol adatokat és nem küld e-mailt szerverről;
a Gmail webes felületén készít elő egy kitöltött e-mail-tervezetet. A küldést a látogató hagyja jóvá.

A portfólióban a képek nagyított nézetben eredeti arányban jelennek meg. A kiemelt
borítóképek a CSS segítségével a dizájnhoz igazodnak; az eredeti fotófájlok nem változnak.

## Megjelenés és animációk

- `experience.css`: a világos és sötét színpaletta, a mobilmenü,
  a gombok, képek és galéria animációi. A fájl tetején található
  színváltozókkal könnyű az arculatot módosítani.
- `theme.js`: egygombos témaváltás; a választást a böngésző megjegyzi.
  Első megnyitáskor sötét a téma. A nagyméretű képes főblokkok megőrzik filmszerű megjelenésüket,
  de telefonon a világos nyitóoldal szöveges része is világosra vált.
- A rendszer „csökkentett mozgás” beállítása esetén az animációk szinte teljesen kikapcsolnak.
- A csomagolt VS Code-projektben a `` mappa tartalma közvetlenül
  a projekt gyökerében található; a fájlnevek és az `images/` mappák azonosak.

## Motion élmény

- `motion.css`: a hullámzó cím- és galériabelépések, ruganyos menü és gombok,
  finom egérkövető perspektíva, valamint a kisebb autós borító.
- `motion.js`: automatikus nyitókép-váltás. A `SLIDE_DURATION` értéke ezredmásodpercben
  adja meg a váltás idejét (5500 = 5,5 másodperc). A négy nyitókép listáját a
  `script.js` fájlban, a `heroSlides` résznél lehet szerkeszteni.
- A meglévő kategóriagombok és a mobilos ujjmozdulat a kézi lapozást is biztosítják.
  Az automatikus váltás újraindul a kézi választás után; inaktív lapon és
  a rendszer csökkentett mozgás beállítása esetén nem fut.

## Élő MIKI VISUAL felirat

A fejléc bal oldalán található MIKI.VISUAL logó betűi külön-külön rugóként
mozognak az egér és a mobilos érintés hatására. A húzás nem navigál el,
a normál kattintás a főoldalra visz. A kinetic.css a megjelenés, a kinetic.js
a rugóerő és a csillapítás beállításait tartalmazza.

## SZERKESZTÉS – fotók utómunkája

A külön szerkesztes.html oldal a menüből és a főoldal nyitóképéről nyitható meg.
Az images/szerkesztes/ mappában kilenc eredeti és szerkesztett fotópár található.
A szerkesztes-kepek.js listájában lehet új párt megadni: cím, kategória, két
fájlnév, a szerkesztett kép szélesség/magasság aránya, rövid leírás.
A crop beállítások csak a csúszka nézetének illesztésére szolgálnak,
a teljes képek az Egymás mellett módban láthatók. A szerkesztes.js kezeli
a működést, a szerkesztes.css az oldal és a főoldali hivatkozás megjelenését.

A Hold eredeti és szerkesztett képe (moon-before.webp és moon-after.webp) a
kilencedik képpárt alkotja.
