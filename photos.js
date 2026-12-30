/*
  MIKI VISUAL – KÉPEK SZERKESZTÉSE

  1. Másold az új fotót a kategóriájának megfelelő images almappába.
  2. Keresd meg a kategória listáját itt.
  3. Adj hozzá egy új sort, például: ["uj-kep.jpg", "Rövid képleírás"],
  4. Mentsd el (Ctrl+S / Cmd+S), és frissítsd az oldalt.

  Egy sor egy kép; a sorrend itt határozza meg a galéria sorrendjét.
  A harmadik és negyedik szám (szélesség, magasság pixelben) opcionális.
  A fájlnevek kis- és nagybetűi pontosan egyezzenek a mappában levő fájllal.
  A képek elérési útját és kategóriáját a fájl alján levő kód automatikusan állítja össze.
*/

// AUTÓK — images/autok/
const AUTOK = [
  ["08-bmw-kormany-piros-m2-gombbal-karbon.jpg", "BMW kormány piros M2 gombbal, karbon részlettel", 1993, 1577],
  ["lamborghini-sarga.webp", "Sárga Lamborghini Superleggera sötét kiállítótérben", 1536, 1024],
  ["03-piros-lexus-work-elolrol.jpg", "Piros Lexus WORK elölről", 2172, 1448],
  ["recaro-ules-narancs-reszlet.webp", "Narancsszínű RECARO ülésrészlet kontrasztos fényben", 1536, 1024],
  ["06-feher-porsche-carrera-rsr-oldalrol-k.jpg", "Fehér Porsche Carrera RSR oldalról, kiállításon, INDECENT emelvényen, csillárfények tükröződésével", 2171, 1447],
  ["taxi-marseille.webp", "Marseille TAXI tetőtábla színes lámpákkal", 1536, 1162],
  ["porsche-alkonyat.jpg", "Szürke Porsche, alkonyat, őszi háttér, fényszórók", 2172, 1448],
  ["bmw-kek-tukrozodesben.webp", "Klasszikus BMW kék üvegtükröződésben", 1536, 1024],
  ["02-fekete-bmw-rs-event.jpg", "Fekete BMW RS-Event", 2172, 1448],
  ["klasszikus-muszerfal.webp", "Klasszikus analóg műszerfal narancssárga mutatókkal", 1536, 1024],
  ["racepoint-piros-autok.webp", "Piros sportautók sora egy RacePoint autós kiállításon", 1151, 1536],
  ["10-ferrari-kerek-fekete-felnivel-piros.jpg", "Ferrari kerék fekete felnivel, piros féknyereggel, Michelin gumival, előtérben fehér GT-R lámpa", 2172, 1448],
  ["porsche-muszerfali-ora.webp", "Piros részletekkel megvilágított műszerfali óra", 1536, 1024],
  ["07-narancs-klasszikus-porsche-belso.jpg", "Narancs klasszikus Porsche belső", 2172, 1448],
  ["09-feher-vw-golf-rr480-kek-felnikkel-ki.jpg", "Fehér VW Golf RR480 kék felnikkel, kiállításon", 2172, 1448],
  ["12-rolls-royce-spirit-of-ecstasy-kozeli.jpg", "Rolls-Royce Spirit of Ecstasy közeli, króm hűtőrács, tükröződő emberek", 2172, 1448],
  ["05-feher-porsche-carrera-rsr-oldalrol-s.jpg", "Fehér Porsche Carrera RSR oldalról, sötét csarnokban", 2171, 1447],
  ["04-porsche-carrera-s-muszerfal-kozeli.jpg", "Porsche Carrera S műszerfal, közeli", 2048, 1536],
  ["13-piros-ferrari-f40-elso-kerek-kozeli.jpg", "Piros Ferrari F40, első kerék közeli, sárga Ferrari embléma", 2172, 1448],
];

// MOTORSPORT — images/drift/
const MOTORSPORT = [
  ["01-feher-piros-zold-drift-mercedes-fust.jpg", "Fehér-piros-zöld drift Mercedes, füst, közönség, Markom Racing", 2002, 1570],
  ["02-feher-tesla-drift-szines-grafika-pal.jpg", "Fehér Tesla drift, színes grafika, pálya, gumik", 2048, 1536],
  ["03-feher-tesla-drift-fust-piros-hordok.jpg", "Fehér Tesla drift, füst, piros hordók", 2048, 1536],
  ["04-feher-piros-zold-drift-mercedes-fust.jpg", "Fehér-piros-zöld drift Mercedes, füst, ENEOS / ADBL molinók", 2915, 1077],
  ["05-piros-bmw-drift-nagy-fust-palya.jpg", "Piros BMW drift, nagy füst, pálya", 2048, 1536],
  ["06-feher-piros-zold-drift-mercedes-fust.jpg", "Fehér-piros-zöld drift Mercedes, füst, piros bóják", 2332, 1348],
  ["07-fekete-bmw-oly-001-fust-palya-kozons.jpg", "Fekete BMW OLY-001, füst, pálya, közönség", 2246, 1400],
];

// FASHION ÉS PORTRÉ — images/fashion/
const FASHION = [
  ["01-lany-feher-kabatban-fekete-nyaku-ruh.jpg", "Lány fehér kabátban, fekete nyakú ruhában, világos fal előtt", 1179, 1502],
  ["02-lany-barna-szormes-kabatban-fekete-c.jpg", "Lány barna szőrmés kabátban, fekete csizmában, lépcsőn ül, mellette barna táska", 1179, 1534],
  ["03-lany-fekete-bordzsekiben-kezek-a-hal.jpg", "Lány fekete bőrdzsekiben, kezek a halántékánál, fehér mintás fal előtt", 1179, 1514],
  ["04-lany-szurke-crop-puloverben-es-feket.jpg", "Lány szürke crop pulóverben és fekete nadrágban, bárszéken ül, keze a fején, szürke háttér előtt", 1398, 2248],
  ["05-lany-csikos-ingben-napszemuvegben-ke.jpg", "Lány csíkos ingben, napszemüvegben, kezét az állához támasztja — fekete-fehér portré", 1179, 1563],
  ["06-szoke-lany-portre-aranyfenyben-profi.jpg", "Szőke lány portré aranyfényben, profilból, fenyőágak előtt", 1179, 1558],
  ["07-lany-fekete-ruhaban-magassarkuban-sz.jpg", "Lány fekete ruhában, magassarkúban, szürke Porsche motorházánál, őszi Budapest", 1179, 853],
  ["porsche-dunapart.jpg", "Fekete-fehér fotó: Porsche és elegáns nő a budapesti Duna-parton", 1107, 842],
  ["08-lany-feher-nyaku-topban-kek-tenger-h.jpg", "Lány fehér nyakú topban, kék tenger háttér, kéz a hajában", 1465, 2145],
  ["09-lany-napszemuvegben-kezek-az-arcan-n.jpg", "Lány napszemüvegben, kezek az arcán, napsütésben", 1458, 2156],
  ["10-lany-szurke-crop-puloverben-es-feket.jpg", "Lány szürke crop pulóverben és fekete nadrágban, kezei a nadrágján, szürke háttér előtt", 1448, 2172],
  ["11-lany-feher-szettben-telefonnal-padon.jpg", "Lány fehér szettben, telefonnal, padon ül, színes házak előtt", 1496, 2100],
  ["12-lany-fekete-ruhaban-szurke-porsche-m.jpg", "Lány fekete ruhában, szürke Porsche mellett, felülről, kő korlát között", 1179, 1548],
  ["13-lany-feher-topban-napszemuveg-a-feje.jpg", "Lány fehér topban, napszemüveg a fején, szürke-kék fal előtt", 1536, 2048],
  ["14-lany-foldon-ulve-farmerben-es-feher.jpg", "Lány földön ülve, farmerben és fehér topban, kéz a fején, szürke háttér előtt", 1447, 2171],
  ["15-lany-fekete-garboruhaban-es-fekete-c.jpg", "Lány fekete garbóruhában és fekete csizmában, fehér széken ül, szürke háttér előtt", 1448, 2172],
  ["16-lany-feher-topban-es-feher-nadragban.jpg", "Lány fehér topban és fehér nadrágban, napszemüveg a fején, szürke-kék fal előtt", 1536, 2048],
  ["17-lany-feher-szettben-napszemuvegben-l.jpg", "Lány fehér szettben, napszemüvegben, lépcsőn lefelé sétál", 1512, 2079],
  ["18-lany-feher-topban-telefonnal-a-kezeb.jpg", "Lány fehér topban, telefonnal a kezében, napsütésben, rózsaszín épület előtt", 1536, 2048],
  ["19-lany-fekete-csipkes-ruhaban-porsche.jpg", "Lány fekete csipkés ruhában, Porsche ülésében, arany napfény, kéz a kormányon", 1179, 1548],
  ["DSC02422.jpg", "Nő barna kabátban, fekete felsőben, városi kőfal előtt — fashion portré", 1616, 1080],
  ["naplemente-zebra.jpeg", "Nő barna kabátban, naplementében, budapesti zebrán", 1280, 1920],
  ["barna-kabat-varosi-editorial.jpeg", "Nő barna kabátban és fekete csizmában, zebra és klasszikus épület előtt", 1179, 1834],
  ["budapesti-portre.jpeg", "Barna hajú nő portréja, budapesti kupola elmosódott hátterével", 1080, 1616],
];

// KONCERTEK — images/koncert/
const KONCERT = [
  ["01-enekes-mikrofonnal-csukott-szemmel-f.jpg", "Énekes mikrofonnal, csukott szemmel, fekete ruhában", 1536, 2048],
  ["02-ket-enekes-tuz-a-hatterben-egyik-sap.jpg", "Két énekes, tűz a háttérben, egyik sapkás", 1617, 1943],
  ["03-dobos-felemelt-karokkal-piros-fenybe.jpg", "Dobos felemelt karokkal, piros fényben, közönség kezek", 2048, 1536],
  ["04-maszkos-enekes-polo-nelkul-vilagos-h.jpg", "Maszkos énekes póló nélkül, világos háttér, ellenfény", 1536, 2048],
  ["05-enekes-oldalrol-mikrofonnal-tetovala.jpg", "Énekes oldalról, mikrofonnal, tetoválással, fekete háttér előtt", 2047, 1535],
  ["06-enekes-fekete-trikoban-csillagos-hat.jpg", "Énekes fekete trikóban, csillagos háttér előtt", 1617, 1943],
  ["07-dobos-kitart-karokkal-dobfelszereles.jpg", "Dobos kitárt karokkal, dobfelszerelés mögött, sötétben", 2048, 1536],
  ["08-harom-enekes-sapkas-kozepen-kozonseg.jpg", "Három énekes, sapkás középen, közönség kéz az előtérben", 1617, 1943],
  ["09-dobos-sziluettje-fustben-reflektor-f.jpg", "Dobos sziluettje füstben, reflektor fényében", 2048, 1536],
  ["10-maszkos-enekes-kek-fustben-szarvas-a.jpg", "Maszkos énekes kék füstben, szarvas agancsos mikrofonállvány mellett", 1536, 2048],
  ["11-gitaros-es-dobos-hatalmas-tuz-a-hatt.jpg", "Gitáros és dobos, hatalmas tűz a háttérben", 2048, 1536],
  ["12-maszkos-enekes-feher-trikoban-sotet.jpg", "Maszkos énekes fehér trikóban, sötét háttér előtt", 1536, 2048],
  ["13-dobos-felallva-uto-a-magasban-konfet.jpg", "Dobos felállva, ütő a magasban, konfetti és füst", 2048, 1536],
  ["14-ket-enekes-egyik-napszemuveges-sapka.jpg", "Két énekes, egyik napszemüveges sapkás, másik maszkos, mutat", 1536, 2048],
  ["15-dobos-szembol-roland-dob-mogott-piro.jpg", "Dobos szemből, Roland dob mögött, piros fényekben", 2048, 1536],
  ["16-maszkos-enekes-kozeli-kek-eg-hatterr.jpg", "Maszkos énekes közeli, kék ég háttérrel", 1536, 2048],
  ["17-dobos-oldalrol-piros-fenyben-roland.jpg", "Dobos oldalról, piros fényben, Roland dob mögött", 2048, 1536],
];

// TERMÉKFOTÓK — images/termekek/
const TERMEKEK = [
  ["01-lego-bmw-motorsport-kozeli-felulneze.jpg", "LEGO BMW Motorsport közeli, felülnézetből, M Motorsport felirat, mozgásos háttér", 1024, 1536],
  ["02-lego-ferrari-figura-kozeli-piros-sis.jpg", "LEGO Ferrari figura közeli, piros sisak, vízcseppek, piros Ferrari autó mellette", 2048, 1536],
  ["03-lego-verseny-piros-auto-es-bmw-motor.jpg", "LEGO verseny, piros autó és BMW Motorsport", 1024, 682],
  ["04-vans-cipo-belulrol-vans-talpbetettel.jpg", "Vans cipő belülről, VANS talpbetéttel", 2048, 1536],
  ["05-vans-cipo-ferden-foldon-fuvel.jpg", "Vans cipő ferdén, földön, fűvel", 1536, 2048],
  ["06-vans-cipo-oldalrol-nagy-vans-felirat.jpg", "Vans cipő oldalról, nagy VANS felirattal", 1155, 1517],
  ["07-o-neal-sisak-zold-hatter-elott-telje.jpg", "O'NEAL sisak zöld háttér előtt, teljes egészében látható", 2048, 1536],
  ["08-o-neal-sisak-enjoy-the-ride-kozeli.jpg", "O'NEAL sisak ENJOY THE RIDE közeli", 2048, 1536],
  ["09-ray-ban-napszemuveg-lila-hatteren-ko.jpg", "Ray-Ban napszemüveg lila háttéren, közeli", 1536, 2048],
  ["10-kezben-porsche-kulcs-driving-the-wor.jpg", "Kézben Porsche kulcs, DRIVING THE WORLD kulcstartóval, piros körömmel és órával", 1179, 1472],
  ["gyuru.jpg", "Gyémántköves eljegyzési gyűrű meleg, irányított fényben, látványos árnyékokkal", 1179, 864],
];

// EGYÉB — images/egyeb/ (ezek nem jelennek meg a galériában)
const EGYEB = [
  ["fotozas-felszereles.jpg", "Flatlay: fényképezőgép, napszemüveg, telefon és laptop", 1179, 881],
  ["miki-porsche.jpg", "Miki a szürke Porsche mellett, felkapcsolt fényszórók, alkonyat, őszi háttér", 2247, 1399],
  ["racepoint-instagram.jpg", "MacBook képernyőn a RacePoint_Official Instagram profil — Automotive Site, Founder @m_miki_visual", 1024, 685],
  ["miki-portre.jpg", "Miki fekete-fehér portréja, fényképezőgéppel a kezében", 1179, 1774],
];

// Technikai rész – csak akkor módosítsd, ha új kategóriát hozol létre.
function photoGroup(category, folder, photos) {
  return photos.map(([filename, alt, width, height]) => ({
    category,
    src: `images/${folder}/${filename}`,
    alt,
    width,
    height,
  }));
}

// A galéria a fenti listákat összefűzve olvassa be.
const PHOTOS = [
  ...photoGroup("auto", "autok", AUTOK),
  ...photoGroup("motorsport", "drift", MOTORSPORT),
  ...photoGroup("fashion", "fashion", FASHION),
  ...photoGroup("live", "koncert", KONCERT),
  ...photoGroup("product", "termekek", TERMEKEK),
  ...photoGroup("other", "egyeb", EGYEB),
];
