# Curatitor

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Poslední aktualizace:** 22. listopadu 2026

**Stav:** stabilní · **Offline:** plně

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Curatitor ukáže, jaká metadata vaše soubory skrývají (poloha GPS, model fotoaparátu, jméno autora, editační software, data, komentáře, vložené náhledy) a lokálně je odstraní, v prohlížeči. Čištění probíhá na úrovni segmentů/bloků, pokud možno bez překódování: pixely JPEG, snímky MP3 nebo pakety MP4 zůstávají bajt po bajtu totožné. Po každém vyčištění aplikace výsledek znovu otevře a automaticky ověří, že nezůstalo žádné odstranitelné pole a že data obrázku/zvuku/videa jsou nezměněná.

![screenshot](screenshot.en.png)

**Živě:** https://chiuta.github.io/apps/Curatitor/

## Jak to používat

1. Přetáhněte soubory do oblasti nebo stiskněte „Vybrat soubory“ (nebo „Načíst ukázku“, abyste si to vyzkoušeli se soubory vygenerovanými na stránce).
2. Zvolte politiku: **Maximální**, **Zachovat orientaci a barvu** (výchozí) nebo **Vlastní**.
3. Otevřete „Podrobnosti“ pro panel Před/Po: citlivá pole (GPS, autor, sériová čísla, cesty) jsou zvýrazněna; souřadnice GPS se zobrazují jako desetinné stupně, s upozorněním.
4. „Vyčistit“ nebo „Vyčistit vše“, poté „Stáhnout“ jednotlivě nebo „Stáhnout ZIP se všemi“.
5. „Pouze zkontrolovat“ ukáže obsah, aniž by cokoli změnilo. Report JSON/CSV neobsahuje hodnoty ani názvy souborů, pokud to výslovně nezaškrtnete.

Vše funguje z klávesnice, v 8 jazycích, se světlým/tmavým motivem a s ohledem na `prefers-reduced-motion`.

## Co NEdělá (a omezení)

- **Neanonymizuje obsah.** Obličeje, šum senzoru, vodoznaky, jména v textu a identifikátory v pixelech zůstávají. Vyčištění metadat neznamená anonymizaci.
- **PDF:** neutralizuje se na místě, se stejnou délkou: slovník /Info se vyprázdní a toky XMP se nahradí minimálním paketem (i pro staré verze v inkrementálních aktualizacích). Šifrované PDF nebo PDF s /Info v komprimovaném toku objektů (ObjStm) se **odmítne** (data lze stále zobrazit). Identifikátor /ID a autoři anotací (/T) zůstávají **ve výchozím nastavení**; dvě nové volby (2.2.0, zapnuté v profilech *Maximální* a *Žurnalistika* a ve *Vlastní*) vynulují /ID na místě a vyprázdní řetězce /T anotací (pouze přímé řetězce v nekomprimovaných objektech; text anotace zůstává). Shoda s PDF/A se ztrácí.
- **MP4/MOV/M4A:** fragmentované MP4 (moof) se odmítá, stejně jako HEIF/HEIC/AVIF. Časované stopy metadat se pouze označí, nesmažou; názvy handlerů a zprávy SEI ve video toku se nemění.
- **MP3:** kódovací řetězec Xing/LAME v prvním snímku zůstává.
- **Office/ODF:** komentáře a sledované změny v dokumentu se **vypisují**; jejich text zůstává. Ve výchozím nastavení zůstávají i jejich autoři a data; nová volba (2.2.0, zapnutá v *Maximální*, *Žurnalistika* a *Vlastní*) nahrazuje autory za `Author`, iniciály za `A`, data pevnou hodnotou a ID uživatelů za `anonymous` v komentářích, sledovaných změnách a seznamech osob (DOCX/XLSX/PPTX, ODT/ODS/ODP). Jména napsaná přímo v textu se nemění. Archivy ZIP64, šifrované nebo poškozené se odmítají.
- **SVG:** kódování jiná než UTF-8 a SVGZ (gzip) se odmítají.
- **GIF/WebP/PNG/JPEG:** pixely se nikdy neotáčejí; „Zachovat orientaci“ ponechá pouze značku Orientation, v minimálním Exif.
- Nerozpoznané formáty se odmítnou s jasnou zprávou; pro odmítnutý soubor se stažení nikdy nevytvoří.

## Soukromí

Soubory neopouštějí zařízení: stránka neprovádí žádné síťové požadavky (`connect-src 'none'`). V prohlížeči se uchovávají pouze předvolby (jazyk, motiv, politika), pod prefixem `fff.curatitor.`; „Smazat vše“ je odstraní. Nastavení lze exportovat/importovat jako `.fff.json`. Worker vytvořený z blobu (`worker-src blob:`) se používá jen pro velké soubory, aby rozhraní zůstalo plynulé.

## Formáty

| Formát | Co se čte / odstraňuje |
|---|---|
| JPEG | EXIF (GPS, fotoaparát, software, datum, orientace), XMP, IPTC/Photoshop, COM, ICC, MPF, náhled; APP1, APP13, COM, náhledy, data za EOI se odstraňují; ICC a orientace volitelně |
| PNG | tEXt/zTXt/iTXt, eXIf, tIME; volitelně pHYs a iCCP; kritické bloky a CRC zůstávají správné |
| WebP | EXIF, XMP, ICCP (volitelně); příznaky VP8X a rozměry se přepisují správně |
| GIF | komentáře, aplikační rozšíření (NETSCAPE/ANIMEXTS se zachovávají), XMP |
| SVG | komentáře, `<metadata>`, atributy `inkscape:`/`sodipodi:`, volitelně `<title>`/`<desc>`, vložené rastrové obrázky |
| PDF | /Info a XMP |
| DOCX/XLSX/PPTX, ODT/ODS/ODP | core/app/custom, meta.xml, náhledy, vložené obrázky |
| MP3 | ID3v1, ID3v2 (včetně vícenásobných), APEv2, Lyrics3, 3DI |
| FLAC | VORBIS_COMMENT, PICTURE, PADDING a další bloky; STREAMINFO a SEEKTABLE se zachovávají |
| M4A/MP4/MOV | udta/meta/uuid/free, vynulovaná data, offsety stco/co64 přepočítané |

## Technicky, stručně

- Jediný `index.html`, bez závislostí; jádro je funkce, která běží totožně v hlavním vlákně i ve Workeru.
- Každý formát má vlastní parser, napsaný od nuly (segmenty JPEG, bloky PNG/RIFF/GIF, ZIP s vlastním čtečem a zapisovačem, PDF s klasickým xref a xref stream, boxy MP4).
- Nezměněné soubory v ZIP se kopírují komprimované, bez opětovné komprese; změněné části se komprimují znovu, s časem 1980-01-01.
- Přísná CSP: `default-src 'none'`, skript podle hashe, bez eval, bez inline handlerů.
- Testy: `tests/test.mjs` (Playwright + nezávislé parsery v `tests/fixtures.mjs`; ffmpeg/qpdf/pikepdf/ImageMagick jako externí ověřovatelé). Spuštění: `node tests/test.mjs` (`SKIP_BIG=1` přeskočí soubory 20–50 MB). 46 testů, všechny projdou; velké soubory (19–49 MB) se zpracují za 0,4–1,4 s.

## Třetí strany

Žádný kód třetích stran.

## Překlady

Rozhraní existuje v rumunštině, angličtině, francouzštině, italštině, španělštině, portugalštině, maďarštině a němčině. Překlady fr/it/es/pt/hu/de jsou automatické a rodilí mluvčí je neověřovali.

## Licence

MIT — viz soubor `LICENSE` v kořeni repozitáře.

## Historie

- 1.0.0 — 2026-10-14: první verze
- 1.0.1 — 2026-10-22: „Smazat vše“ používá potvrzovací dialog na stránce místo window.confirm; zaškrtávací políčka a přepínače mají dotykové plochy alespoň 24 px; technický štítek (fff-info) nyní uvádí všech 8 jazyků rozhraní.
- 1.0.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 se 600 000 iteracemi, ochrana proti clickjackingu.
- 1.0.3 — 2026-10-22: fff-kit 1.1.4: dotykové plochy a minimální velikost textu ve sdíleném rozhraní.
- 1.0.5 — 2026-10-23: záložní zpráva při vypnutém JavaScriptu (noscript).
- 2.1.0 — 2026-10-27: nový sbalitelný panel „Podporované formáty a omezení podle formátu“ na hlavní stránce (uvádí přijímané a odmítané formáty, dávkové použití a co zůstává v PDF a dokumentech Office), přeložený do 8 jazyků; řádky „Stav / Offline“ v README.
