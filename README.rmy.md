# Curatitor

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.3.3 · **Palutno nevkerdipe:** 22.11.2026

**Stari:** stabilo · **Offline:** sa

Chhiba le interfaceske: **Rumunitiko, Englezitiko, Francuzitiko, Italianitiko, Spanyolitiko, Portugalitiko (PT), Nemcitiko, Ungritiko**

Curatitor sikavel tuke save metadatenca garuvel(e) ple fajlurja (than GPS, modelo le kamerako, anav le autoreskero, programa le editimaske, data, komentarja, cine imagine ando fajl) thaj mekhel len avri pe than, ando browseri. O curimos kerdol pe nivelo le segmentengo/blokurjengo, kaj ashti bi te kerel pale encoding: le pixelja le JPEG-eskere, le frame-urja le MP3-eskere vaj le paketurja le MP4-eskere ron bayte-pe-bayte sar sas. Palal sakone curimos, e aplikatsiya putrel pale o rezultato thaj korkoro kontrolil kaj ni ro khanchi so ashti te mekhel avri thaj kaj le datenca le imagineskere/audioskere/videoskere si bi paruvdimos.

![screenshot (sikavipe le ekraneskoro)](screenshot.en.png)

**Dzivdo:** https://chiuta.github.io/apps/Curatitor/

## Sar te xasnaldzhol

1. Ushte le fajlurja pe zona vaj dab "Alege le fajlurja" (vaj "Ladzh jekh sample", te probines le fajlurjenca kerde pe e pagina).
2. Alos e politika: **Maximum**, **Mukh orientatsiya thaj kolor** (implicito) vaj **Personalizime**.
3. Putr "Detalja" vaj dikh o panelo Angle/Palal: le dukhale chhibe (GPS, autor, seriake numere, drumurja) si sikade; le koordinate GPS si sikade sar decimale grade, jekha avertismentosa.
4. "Cura" vaj "Cura sa", palal adava "Descarca" jekhe-jekhe vaj "Descarca ZIP le sa-ienca".
5. "Numa inspektsiya" sikavel so si andre bi te paruvel khanchi. O raporto JSON/CSV na ankalel ni valori ni anava le fajlurjengere, te na markines tu adava dikhle.

Sa kerdol katar tastatura, ande 8 chhiba, jekha ujalo/kalo tema thaj respektuindoj `prefers-reduced-motion`.

## So NA kerel (thaj le limite)

- **Na kerel anonimo o content.** Muya, zgomoto le senzoreskoro, vodyane semne, anava ande tekst thaj identifikatorja ande pixelja ron. Te cures le metadatenca na kerel anonimizare.
- **PDF:** neutralizime pe than, la ejka lungimasa: o dictsionaro /Info si cino thaj le XMP stream-urja si pharuvde jekha minimalo paketosa (vi pale purane versie ande incrementale updates). Jekh PDF kriptuime vaj jekh le /Info andre ande jekh stream kompresuime le obiektengo (ObjStm) si **refuzuime** (le datenca ashti dikhen pale). O identifikatori /ID thaj le autorja le anotatsiengre (/T) ron **implicit**; duj nevi optsii (2.2.0, chalade ande profilurja *Maximum* thaj *Journalism* thaj ande *Custom*) kerena zero le /ID pe than thaj ladzhal le stringurja /T le anotatsiengre (numa le direkte stringurja ande obiektura na kompresuime; o tekst le anotatsiyako ro). E konformitate PDF/A xasol.
- **MP4/MOV/M4A:** MP4 fragmentuime (moof) si refuzuime, sar vi HEIF/HEIC/AVIF. Le tracks le metadatengere le timposa si numa markuime, na ladzhade; le anava le handlerurjengre thaj le mesajurja SEI ande video stream na si pipale.
- **MP3:** o string le encodingosko Xing/LAME ando angluno frame ro.
- **Office/ODF:** le komentarja thaj le paruvdimata sledime ando dokumento si **listuime**; lengo tekst ro. Implicit lengre autorja thaj datumurja vi ron; jekh nevi optsiya (2.2.0, chalado ande *Maximum*, *Journalism* thaj *Custom*) phares le autorjen le `Author`, le inicialurja le `A`, le datumurja jekha fiksa valorosa thaj le ID le userurjengere le `anonymous` ande komentarja, ande sledime paruvdimata thaj ande listurja le manushengre (DOCX/XLSX/PPTX, ODT/ODS/ODP). Le anava ramome ando tekst korkoro na si pipale. Le arhive ZIP64, kriptuime vaj xasarde si refuzuime.
- **SVG:** le encodingurja kaj naj UTF-8 thaj SVGZ (gzip) si refuzuime.
- **GIF/WebP/PNG/JPEG:** le pixelja chi si rotime ni kana; "Mukh orientatsiya" mukhel numa o tag Orientation, ande jekh minimalo Exif.
- Le formate kaj na si pachivale si refuzuime jekha chisto mesajosa; jekh descarcare chi kerdol ni kana jekha refuzuime fajlosa.

## Privatnost

Le fajlurja na ankalen katar o aparato: e pagina chi kerel nisavo rejeako rodipe (`connect-src 'none'`). Numa le preferintse (chhib, tema, politika) si garade ando browseri, tele o prefikso `fff.curatitor.`; "Clear all" ladzhal len. Le setarimata ashti eksportin/importin sar `.fff.json`. Jekh Worker kerdo katar blob (`worker-src blob:`) xasnaldzhol numa pala bare fajlurja, te ro e interfaca chikhli.

## Formate

| Formato | So si cito / ladzhado |
|---|---|
| JPEG | EXIF (GPS, kamera, programa, data, orientatsiya), XMP, IPTC/Photoshop, COM, ICC, MPF, cini imagine; APP1, APP13, COM, cine imagine, datenca palal EOI si ladzhade; ICC thaj orientatsiya opsional |
| PNG | tEXt/zTXt/iTXt, eXIf, tIME; opsional pHYs thaj iCCP; le kritike blokurja thaj le CRC ron korekte |
| WebP | EXIF, XMP, ICCP (opsional); le flagurja VP8X thaj le dimensiuni si ramode pale korekt |
| GIF | komentarja, extensii le aplikatsiengre (NETSCAPE/ANIMEXTS si garade), XMP |
| SVG | komentarja, `<metadata>`, atributurja `inkscape:`/`sodipodi:`, opsional `<title>`/`<desc>`, rasterurja imagine andre |
| PDF | /Info thaj XMP |
| DOCX/XLSX/PPTX, ODT/ODS/ODP | core/app/custom, meta.xml, cine imagine, imagine andre |
| MP3 | ID3v1, ID3v2 (vi buteder), APEv2, Lyrics3, 3DI |
| FLAC | VORBIS_COMMENT, PICTURE, PADDING thaj aver blokurja; STREAMINFO thaj SEEKTABLE si garade |
| M4A/MP4/MOV | udta/meta/uuid/free, data zerime, ofseturja stco/co64 kalkulime pale |

## Tekhniko, ande cini

- Jekh `index.html`, bi dependentsi; o motoro si jekh funktsiya so chalel jekh-jekhe ando thread o bari thaj ando Worker.
- Sako formato si les piro parser, ramo katar o zero (segmentura JPEG, blokurja PNG/RIFF/GIF, ZIP piro cititori thaj ramomnasko, PDF klasiko xref thaj xref stream, boxurja MP4).
- Le fajlurja na paruvde ando ZIP si kopirime kompresuime, bi pale kompresia; le paruvde chasti si kompresuime pale, le timposa 1980-01-01.
- Strikta CSP: `default-src 'none'`, script pala hash, bi eval, bi handlerurja inline.
- Testurja: `tests/test.mjs` (Playwright + independente parserurja ande `tests/fixtures.mjs`; ffmpeg/qpdf/pikepdf/ImageMagick sar eksterne verifikatorja). Chal: `node tests/test.mjs` (`SKIP_BIG=1` trubal le fajlurja katar 20-50 MB). 46 testurja, sa si korekte; le bare fajlurja (19-49 MB) si procesime ande 0,4-1,4 s.

## Tertsii

Nisavo kodo katar aver.

## Traduceri

E interfaca si ande Rumunitiko, Englezitiko, Francuzitiko, Italianitiko, Spanyolitiko, Portugalitiko, Ungritiko thaj Nemcitiko. Le traduceri fr/it/es/pt/hu/de si automatike thaj chi si verifikuime katar manusha so vorbin e chhib sar dej-chhib.

## Licentsa

MIT — dikh o fajl `LICENSE` ando radacina le repozitoriosko.

## Istoria

- 1.0.0 — 2026-10-14: angluni versiya
- 1.0.1 — 2026-10-22: "Ladzh sa" xasnaldzhol o dialogo le konfirmaciyako andre ande pagina ando than le window.confirm; le checkbox-urja thaj le radio buttons si le zonurja le atingeriske sar kam 24 px; e tekhniki etikheta (fff-info) akana listuil sa le 8 chhiba le interfaceske.
- 1.0.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 le 600.000 iteratsienca, protektsiya anti-clickjacking.
- 1.0.3 — 2026-10-22: fff-kit 1.1.4: zonurja le atingeriske thaj minimalo tekst ando partashi interfaca.
- 1.0.5 — 2026-10-23: mesaj fallback kana o JavaScript si chindo (noscript).
- 2.1.0 — 2026-10-27: nevo panelo so ashti phandel "Suportuime formate thaj limite pe formato" pe e kreshni pagina (listuil le primime thaj le refuzuime formate, o grupno xasnaiben, thaj so ro ande PDF thaj ande dokumente Office), traduime ande 8 chhiba; rindurja "Stari / Offline" ando README.
