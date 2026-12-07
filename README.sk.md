# Curatitor

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 22. novembra 2026

**Stav:** stabilná · **Offline:** úplne

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Curatitor ukazuje, aké metadáta vaše súbory skrývajú (poloha GPS, model fotoaparátu, meno autora, editačný softvér, dátumy, komentáre, vložené miniatúry) a odstraňuje ich lokálne, v prehliadači. Čistenie prebieha na úrovni segmentov/blokov, kde je to možné bez opätovného kódovania: pixely JPEG, snímky MP3 alebo pakety MP4 zostávajú bajt po bajte rovnaké. Po každom vyčistení aplikácia znova otvorí výsledok a automaticky overí, že nezostalo žiadne odstrániteľné pole a že dáta obrázka/zvuku/videa sú nezmenené.

![screenshot](screenshot.en.png)

**Naživo:** https://chiuta.github.io/apps/Curatitor/

## Ako to používať

1. Pretiahnite súbory do oblasti alebo stlačte „Vybrať súbory“ (alebo „Načítať vzorku“, ak chcete skúšať so súbormi vygenerovanými na stránke).
2. Vyberte politiku: **Maximálna**, **Zachovať orientáciu a farbu** (predvolená) alebo **Vlastná**.
3. Otvorte „Podrobnosti“ pre panel Pred/Po: citlivé polia (GPS, autor, sériové čísla, cesty) sú zvýraznené; súradnice GPS sa zobrazujú ako desatinné stupne, s upozornením.
4. „Vyčistiť“ alebo „Vyčistiť všetko“, potom „Stiahnuť“ jednotlivo alebo „Stiahnuť ZIP so všetkými“.
5. „Iba skontrolovať“ ukáže obsah bez akejkoľvek zmeny. Správa JSON/CSV neobsahuje hodnoty ani názvy súborov, pokiaľ to výslovne nezaškrtnete.

Všetko funguje z klávesnice, v 8 jazykoch, so svetlou/tmavou témou a s ohľadom na `prefers-reduced-motion`.

## Čo NErobí (a obmedzenia)

- **Neanonymizuje obsah.** Tváre, šum senzora, vodoznaky, mená v texte a identifikátory v pixeloch zostávajú. Vyčistenie metadát neznamená anonymizáciu.
- **PDF:** neutralizuje sa na mieste, s rovnakou dĺžkou: slovník /Info sa vyprázdni a toky XMP sa nahradia minimálnym paketom (aj pre staré verzie v inkrementálnych aktualizáciách). Šifrované PDF alebo PDF s /Info v komprimovanom toku objektov (ObjStm) sa **odmietne** (dáta si možno stále prezrieť). Identifikátor /ID a autori anotácií (/T) zostávajú **predvolene**; dve nové voľby (2.2.0, zapnuté v profiloch *Maximálna* a *Žurnalistika* a vo *Vlastná*) vynulujú /ID na mieste a vyprázdnia reťazce /T anotácií (iba priame reťazce v nekomprimovaných objektoch; text anotácie zostáva). Súlad s PDF/A sa stráca.
- **MP4/MOV/M4A:** fragmentované MP4 (moof) sa odmieta, rovnako ako HEIF/HEIC/AVIF. Časované metadátové stopy sa iba označia, nevymažú; názvy handlerov a správy SEI vo video toku sa nemenia.
- **MP3:** kódovací reťazec Xing/LAME v prvom snímku zostáva.
- **Office/ODF:** komentáre a sledované zmeny v dokumente sa **vypisujú**; ich text zostáva. Predvolene zostávajú aj ich autori a dátumy; nová voľba (2.2.0, zapnutá v *Maximálna*, *Žurnalistika* a *Vlastná*) nahrádza autorov za `Author`, iniciály za `A`, dátumy pevnou hodnotou a ID používateľov za `anonymous` v komentároch, sledovaných zmenách a zoznamoch osôb (DOCX/XLSX/PPTX, ODT/ODS/ODP). Mená napísané priamo v texte sa nemenia. Archívy ZIP64, šifrované alebo poškodené sa odmietajú.
- **SVG:** kódovania iné ako UTF-8 a SVGZ (gzip) sa odmietajú.
- **GIF/WebP/PNG/JPEG:** pixely sa nikdy neotáčajú; „Zachovať orientáciu“ ponechá iba značku Orientation, v minimálnom Exif.
- Nerozpoznané formáty sa odmietnu s jasnou správou; pre odmietnutý súbor sa nikdy nevytvorí stiahnutie.

## Súkromie

Súbory neopúšťajú zariadenie: stránka nevykonáva žiadne sieťové požiadavky (`connect-src 'none'`). V prehliadači sa uchovávajú iba predvoľby (jazyk, téma, politika), pod prefixom `fff.curatitor.`; „Vymazať všetko“ ich odstráni. Nastavenia možno exportovať/importovať ako `.fff.json`. Worker vytvorený z blobu (`worker-src blob:`) sa používa iba pre veľké súbory, aby rozhranie zostalo plynulé.

## Formáty

| Formát | Čo sa číta / odstraňuje |
|---|---|
| JPEG | EXIF (GPS, fotoaparát, softvér, dátum, orientácia), XMP, IPTC/Photoshop, COM, ICC, MPF, miniatúra; APP1, APP13, COM, miniatúry, dáta za EOI sa odstraňujú; ICC a orientácia voliteľne |
| PNG | tEXt/zTXt/iTXt, eXIf, tIME; voliteľne pHYs a iCCP; kritické bloky a CRC zostávajú správne |
| WebP | EXIF, XMP, ICCP (voliteľne); príznaky VP8X a rozmery sa prepisujú správne |
| GIF | komentáre, aplikačné rozšírenia (NETSCAPE/ANIMEXTS sa zachovávajú), XMP |
| SVG | komentáre, `<metadata>`, atribúty `inkscape:`/`sodipodi:`, voliteľne `<title>`/`<desc>`, vložené rastrové obrázky |
| PDF | /Info a XMP |
| DOCX/XLSX/PPTX, ODT/ODS/ODP | core/app/custom, meta.xml, miniatúry, vložené obrázky |
| MP3 | ID3v1, ID3v2 (vrátane viacnásobných), APEv2, Lyrics3, 3DI |
| FLAC | VORBIS_COMMENT, PICTURE, PADDING a ďalšie bloky; STREAMINFO a SEEKTABLE sa zachovávajú |
| M4A/MP4/MOV | udta/meta/uuid/free, vynulované dátumy, posuny stco/co64 prepočítané |

## Technicky, stručne

- Jediný `index.html`, bez závislostí; jadro je funkcia, ktorá beží rovnako v hlavnom vlákne aj vo Worker.
- Každý formát má vlastný parser, napísaný od nuly (segmenty JPEG, bloky PNG/RIFF/GIF, ZIP s vlastným čítačom a zapisovačom, PDF s klasickým xref a xref stream, boxy MP4).
- Nezmenené súbory v ZIP sa kopírujú komprimované, bez opätovnej kompresie; zmenené časti sa komprimujú znova, s časom 1980-01-01.
- Prísna CSP: `default-src 'none'`, skript podľa hashu, bez eval, bez inline handlerov.
- Testy: `tests/test.mjs` (Playwright + nezávislé parsery v `tests/fixtures.mjs`; ffmpeg/qpdf/pikepdf/ImageMagick ako externí overovatelia). Spustenie: `node tests/test.mjs` (`SKIP_BIG=1` preskočí súbory 20–50 MB). 46 testov, všetky prechádzajú; veľké súbory (19–49 MB) sa spracujú za 0,4–1,4 s.

## Tretie strany

Žiadny kód tretích strán.

## Preklady

Rozhranie existuje v rumunčine, angličtine, francúzštine, taliančine, španielčine, portugalčine, maďarčine a nemčine. Preklady fr/it/es/pt/hu/de sú automatické a neoverili ich rodení hovoriaci.

## Licencia

MIT — pozri súbor `LICENSE` v koreni repozitára.

## História

- 1.0.0 — 2026-10-14: prvá verzia
- 1.0.1 — 2026-10-22: „Vymazať všetko“ používa potvrdzovacie okno na stránke namiesto window.confirm; zaškrtávacie polia a prepínače majú dotykové plochy aspoň 24 px; technický štítok (fff-info) teraz uvádza všetkých 8 jazykov rozhrania.
- 1.0.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.
- 1.0.3 — 2026-10-22: fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu v spoločnom rozhraní.
- 1.0.5 — 2026-10-23: záložná správa pri vypnutom JavaScripte (noscript).
- 2.1.0 — 2026-10-27: nový zbaliteľný panel „Podporované formáty a obmedzenia podľa formátu“ na hlavnej stránke (uvádza akceptované a odmietané formáty, dávkové použitie a čo zostáva v dokumentoch PDF a Office), preložený do 8 jazykov; riadky „Stav / Offline“ v README.
