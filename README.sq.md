# Curatitor

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** i qëndrueshëm · **Jashtë linje:** plotësisht

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Curatitor ju tregon çfarë metadatash fshehin skedarët tuaj (vendndodhja GPS, modeli i kamerës, emri i autorit, softueri i redaktimit, datat, komentet, miniaturat e ngulitura) dhe i heq ato lokalisht, në shfletues. Pastrimi bëhet në nivel segmentesh/blloqesh, pa rikodim aty ku është e mundur: pikselët e një JPEG-u, kuadrot e një MP3-je ose paketat e një MP4-je mbeten byte për byte identike. Pas çdo pastrimi, aplikacioni e rihap rezultatin dhe verifikon automatikisht që nuk ka mbetur asnjë fushë e heqshme dhe që të dhënat e imazhit/audios/videos nuk kanë ndryshuar.

![screenshot](screenshot.en.png)

**Drejtpërdrejt:** https://chiuta.github.io/apps/Curatitor/

## Si përdoret

1. Tërhiqini skedarët mbi zonën ose shtypni "Zgjidh skedarë" (ose "Ngarko shembull", për të provuar me skedarë të krijuar në faqe).
2. Zgjidhni politikën: **Maksimale**, **Ruaj orientimin dhe ngjyrën** (parazgjedhja) ose **E personalizuar**.
3. Hapni "Detaje" për panelin Para/Pas: fushat e ndjeshme (GPS, autori, numrat serialë, shtigjet) theksohen; koordinatat GPS shfaqen si gradë dhjetore, me një paralajmërim.
4. "Pastro" ose "Pastro të gjitha", pastaj "Shkarko" individualisht ose "Shkarko ZIP me të gjitha".
5. "Vetëm inspekto" shfaq përmbajtjen pa ndryshuar asgjë. Raporti JSON/CSV nuk përmban vlera ose emra skedarësh, përveç nëse e shënoni qartë këtë.

Gjithçka funksionon nga tastiera, në 8 gjuhë, me temë të çelët/të errët dhe me respektim të `prefers-reduced-motion`.

## Çfarë NUK bën (dhe kufizimet)

- **Nuk anonimizon përmbajtjen.** Fytyrat, zhurma e sensorit, filigranët, emrat në tekst dhe identifikuesit në pikselë mbeten. Pastrimi i metadatave nuk do të thotë anonimizim.
- **PDF:** neutralizohet në vend, me të njëjtën gjatësi: fjalori /Info zbrazet, dhe rrjedhat XMP zëvendësohen me një paketë minimale (edhe për versionet e vjetra në përditësimet shtesë). Një PDF i enkriptuar ose me /Info në një rrjedhë objektesh të ngjeshur (ObjStm) **refuzohet** (të dhënat mund të shihen prapë). Identifikuesi /ID dhe autorët e shënimeve (/T) mbeten **si parazgjedhje**; dy opsione të reja (2.2.0, të aktivizuara në profilet *Maksimale* dhe *Gazetari* dhe në *E personalizuar*) e zerojnë /ID-në në vend dhe i boshatisin vargjet /T të shënimeve (vetëm vargjet e drejtpërdrejta në objekte të pangjeshura; teksti i shënimit mbetet). Përputhshmëria me PDF/A humbet.
- **MP4/MOV/M4A:** MP4 i fragmentuar (moof) refuzohet, si edhe HEIF/HEIC/AVIF. Pistat e metadatave të kohëzuara vetëm sinjalizohen, nuk fshihen; emrat e përpunuesve (handler) dhe mesazhet SEI në rrjedhën e videos nuk preken.
- **MP3:** vargu i kodimit Xing/LAME në kuadrin e parë mbetet.
- **Office/ODF:** komentet dhe ndryshimet e gjurmuara në dokument **listohen**; teksti i tyre mbetet. Si parazgjedhje, autorët dhe datat e tyre mbeten gjithashtu; një opsion i ri (2.2.0, i aktivizuar në *Maksimale*, *Gazetari* dhe *E personalizuar*) i zëvendëson autorët me `Author`, inicialet me `A`, datat me një vlerë fikse dhe ID-të e përdoruesve me `anonymous` në komente, ndryshime të gjurmuara dhe lista personash (DOCX/XLSX/PPTX, ODT/ODS/ODP). Emrat e shkruar në vetë tekstin nuk preken. Arkivat ZIP64, të enkriptuara ose të dëmtuara refuzohen.
- **SVG:** kodimet jo-UTF-8 dhe SVGZ (gzip) refuzohen.
- **GIF/WebP/PNG/JPEG:** pikselët nuk rrotullohen kurrë; "Ruaj orientimin" lë vetëm etiketën Orientation, në një Exif minimal.
- Formatet e panjohura refuzohen me një mesazh të qartë; nuk prodhohet kurrë shkarkim për një skedar të refuzuar.

## Privatësia

Skedarët nuk largohen nga pajisja: faqja nuk bën asnjë kërkesë rrjeti (`connect-src 'none'`). Në shfletues ruhen vetëm preferencat (gjuha, tema, politika), nën parashtesën `fff.curatitor.`; "Pastro gjithçka" i heq ato. Cilësimet mund të eksportohen/importohen si `.fff.json`. Një Worker i krijuar nga një blob (`worker-src blob:`) përdoret vetëm për skedarë të mëdhenj, që ndërfaqja të mbetet e rrjedhshme.

## Formatet

| Formati | Çfarë lexohet / hiqet |
|---|---|
| JPEG | EXIF (GPS, kamera, softueri, data, orientimi), XMP, IPTC/Photoshop, COM, ICC, MPF, miniatura; hiqen APP1, APP13, COM, miniaturat, të dhënat pas EOI; ICC dhe orientimi opsionalë |
| PNG | tEXt/zTXt/iTXt, eXIf, tIME; opsionalisht pHYs dhe iCCP; copat kritike (chunks) dhe CRC-të mbeten të sakta |
| WebP | EXIF, XMP, ICCP (opsional); flamujt VP8X dhe dimensionet rishkruhen saktë |
| GIF | komente, zgjerime aplikacioni (NETSCAPE/ANIMEXTS ruhen), XMP |
| SVG | komente, `<metadata>`, atributet `inkscape:`/`sodipodi:`, opsionalisht `<title>`/`<desc>`, imazhe rastër të ngulitura |
| PDF | /Info dhe XMP |
| DOCX/XLSX/PPTX, ODT/ODS/ODP | core/app/custom, meta.xml, miniatura, imazhe të ngulitura |
| MP3 | ID3v1, ID3v2 (përfshirë të shumëfishtat), APEv2, Lyrics3, 3DI |
| FLAC | VORBIS_COMMENT, PICTURE, PADDING dhe blloqe të tjera; STREAMINFO dhe SEEKTABLE ruhen |
| M4A/MP4/MOV | udta/meta/uuid/free, data të zeruara, zhvendosjet stco/co64 të rillogaritura |

## Teknike, shkurtimisht

- Një `index.html` i vetëm, pa varësi; motori është një funksion që ekzekutohet identikisht në fillin kryesor dhe në Worker.
- Çdo format ka parserin e vet, të shkruar nga e para (segmentet JPEG, copat PNG/RIFF/GIF, ZIP me lexues dhe shkrues të vet, PDF me xref klasik dhe xref stream, kutitë MP4).
- Skedarët e pamodifikuar në një ZIP kopjohen të ngjeshur, pa ringjeshje; pjesët e modifikuara ringjeshen, me orën 1980-01-01.
- CSP i rreptë: `default-src 'none'`, skript sipas hash-it, pa eval, pa trajtues inline.
- Testet: `tests/test.mjs` (Playwright + parsera të pavarur në `tests/fixtures.mjs`; ffmpeg/qpdf/pikepdf/ImageMagick si verifikues të jashtëm). Ekzekutimi: `node tests/test.mjs` (`SKIP_BIG=1` kapërcen skedarët 20–50 MB). 46 teste, të gjitha kalojnë; skedarët e mëdhenj (19–49 MB) përpunohen në 0,4–1,4 s.

## Palë të treta

Asnjë kod i palëve të treta.

## Përkthimet

Ndërfaqja ekziston në rumanisht, anglisht, frëngjisht, italisht, spanjisht, portugalisht, hungarisht dhe gjermanisht. Përkthimet fr/it/es/pt/hu/de janë automatike dhe nuk janë verifikuar nga folës amtarë.

## Licenca

MIT — shihni skedarin `LICENSE` në rrënjën e depozitës.

## Historiku

- 1.0.0 — 2026-10-14: versioni i parë
- 1.0.1 — 2026-10-22: "Fshi gjithçka" përdor dialogun e konfirmimit brenda faqes në vend të window.confirm; kutitë e zgjedhjes dhe butonat radio kanë zona prekjeje prej të paktën 24 px; etiketa teknike (fff-info) tani rendit të 8 gjuhët e ndërfaqes.
- 1.0.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking.
- 1.0.3 — 2026-10-22: fff-kit 1.1.4: zona prekjeje dhe madhësi minimale teksti në ndërfaqen e përbashkët.
- 1.0.5 — 2026-10-23: mesazh zëvendësues kur JavaScript është i çaktivizuar (noscript).
- 2.1.0 — 2026-10-27: panel i ri i palosshëm "Formatet e mbështetura dhe kufizimet sipas formatit" në faqen kryesore (rendit formatet e pranuara dhe të refuzuara, përdorimin në seri, dhe çfarë mbetet në dokumentet PDF dhe Office), i përkthyer në 8 gjuhë; rreshtat "Statusi / Jashtë linje" në README.
