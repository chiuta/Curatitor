# Curatitor

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis · **Sine retiaculo:** omnino

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Curatitor tibi ostendit quae metadata tabellae tuae celent (locum GPS, exemplar camerae, nomen auctoris, programma ad emendandum, dies, commentarios, imagines parvas insitas) eaque localiter, in navigatro, removet. Purgatio fit in gradu segmentorum/frustorum, sine recodificatione ubi fieri potest: pixels JPEG, tabulae MP3 vel fasciculi MP4 byte per byte eadem manent. Post singulas purgationes applicatio eventum iterum aperit et sponte verificat nullum agrum removendum remansisse neque data imaginis/soni/videonis mutata esse.

![screenshot](screenshot.en.png)

**In vivo:** https://chiuta.github.io/apps/Curatitor/

## Quo modo adhibeatur

1. Tabellas in aream trahe vel preme "Elige tabellas" (vel "Exemplum onera", ut cum tabellis in pagina generatis experiaris).
2. Elige rationem: **Maxima**, **Servare positum et colorem** (praedefinita) vel **Propria**.
3. Aperi "Singula" pro tabula Ante/Post: agri sensibiles (GPS, auctor, numeri seriales, viae) illustrantur; coordinatae GPS ut gradus decimales monitu addito ostenduntur.
4. "Purga" vel "Purga omnia", deinde "Deonera" singulatim vel "Deonera ZIP cum omnibus".
5. "Inspice tantum" contentum ostendit nihil mutans. Relatio JSON/CSV nec valores nec nomina tabellarum continet, nisi id expresse notaveris.

Omnia ex tabulis clavium operantur, in 8 linguis, cum themate claro/obscuro et cum observatione `prefers-reduced-motion`.

## Quid NON faciat (et limites)

- **Contentum non anonymizat.** Facies, strepitus sensorii, aquae signa, nomina in textu et identificatores in pixelis manent. Metadata purgare non est anonymizare.
- **PDF:** in loco neutralizatur, eadem longitudine: lexicon /Info evacuatur, et fluxus XMP minimo fasciculo substituuntur (etiam pro versionibus veteribus in renovationibus incrementalibus). PDF cryptatum vel cum /Info in fluxu obiectorum compresso (ObjStm) **recusatur** (data tamen inspici possunt). Identificator /ID et auctores adnotationum (/T) **ex praedefinito** manent; duae optiones novae (2.2.0, in rationibus *Maxima* et *Diurnarii* et in *Propria* activae) /ID in loco ad nihilum redigunt et catenas /T adnotationum evacuant (tantum catenas directas in obiectis non compressis; textus adnotationis manet). Conformitas PDF/A amittitur.
- **MP4/MOV/M4A:** MP4 fragmentatum (moof) recusatur, item HEIF/HEIC/AVIF. Semitae metadatorum temporatae tantum notantur, non delentur; nomina tractatorum (handler) et nuntii SEI in fluxu videonis non tanguntur.
- **MP3:** catena codificationis Xing/LAME in prima tabula manet.
- **Office/ODF:** commentarii et mutationes subsecutae in documento **enumerantur**; textus eorum manet. Ex praedefinito auctores quoque et dies eorum manent; optio nova (2.2.0, in *Maxima*, *Diurnarii* et *Propria* activa) auctores per `Author`, litteras initiales per `A`, dies per valorem fixum et identificatores usorum per `anonymous` substituit in commentariis, mutationibus subsecutis et indicibus personarum (DOCX/XLSX/PPTX, ODT/ODS/ODP). Nomina in ipso textu scripta non tanguntur. Archiva ZIP64, cryptata vel corrupta recusantur.
- **SVG:** codificationes non-UTF-8 et SVGZ (gzip) recusantur.
- **GIF/WebP/PNG/JPEG:** pixels numquam rotantur; "Servare positum" tantum notam Orientation relinquit, in Exif minimo.
- Formae ignotae nuntio claro recusantur; deoneratio numquam pro tabella recusata efficitur.

## Secretum

Tabellae ab instrumento non exeunt: pagina nullas petitiones retiaculi facit (`connect-src 'none'`). Tantum optiones (lingua, thema, ratio) in navigatro servantur, sub praefixo `fff.curatitor.`; "Dele omnia" eas removet. Configurationes ut `.fff.json` exportari/importari possunt. Worker ex blob creatus (`worker-src blob:`) tantum pro tabellis magnis adhibetur, ut interfacies fluida maneat.

## Formae

| Forma | Quid legitur / removetur |
|---|---|
| JPEG | EXIF (GPS, camera, programma, dies, positus), XMP, IPTC/Photoshop, COM, ICC, MPF, imago parva; APP1, APP13, COM, imagines parvae, data post EOI removentur; ICC et positus ad libitum |
| PNG | tEXt/zTXt/iTXt, eXIf, tIME; ad libitum pHYs et iCCP; frusta critica (chunks) et CRC recta manent |
| WebP | EXIF, XMP, ICCP (ad libitum); vexilla VP8X et dimensiones recte rescribuntur |
| GIF | commentarii, extensiones applicationis (NETSCAPE/ANIMEXTS servantur), XMP |
| SVG | commentarii, `<metadata>`, attributa `inkscape:`/`sodipodi:`, ad libitum `<title>`/`<desc>`, imagines rasterae insitae |
| PDF | /Info et XMP |
| DOCX/XLSX/PPTX, ODT/ODS/ODP | core/app/custom, meta.xml, imagines parvae, imagines insitae |
| MP3 | ID3v1, ID3v2 (etiam multiplices), APEv2, Lyrics3, 3DI |
| FLAC | VORBIS_COMMENT, PICTURE, PADDING et alia frusta; STREAMINFO et SEEKTABLE servantur |
| M4A/MP4/MOV | udta/meta/uuid/free, dies ad nihilum redacti, offsets stco/co64 denuo computati |

## Technica, breviter

- Unum `index.html`, sine dependentiis; machina est functio quae eodem modo in filo principali et in Worker exsequitur.
- Quaeque forma suum analyticum habet, a principio scriptum (segmenta JPEG, frusta PNG/RIFF/GIF, ZIP cum proprio lectore et scriptore, PDF cum xref classico et xref stream, capsae MP4).
- Tabellae non mutatae in ZIP compressae transcribuntur, sine recompressione; partes mutatae recomprimuntur, cum tempore 1980-01-01.
- CSP severum: `default-src 'none'`, scriptum per hash, sine eval, sine tractatoribus inline.
- Probationes: `tests/test.mjs` (Playwright + analytici independentes in `tests/fixtures.mjs`; ffmpeg/qpdf/pikepdf/ImageMagick ut verificatores externi). Exsecutio: `node tests/test.mjs` (`SKIP_BIG=1` tabellas 20–50 MB praetermittit). 46 probationes, omnes transeunt; tabellae magnae (19–49 MB) in 0,4–1,4 s tractantur.

## Tertiae partes

Nullus codex tertiarum partium.

## Translationes

Interfacies exstat Romanice, Anglice, Gallice, Italice, Hispanice, Lusitanice, Hungarice et Germanice. Translationes fr/it/es/pt/hu/de automaticae sunt nec a loquentibus nativis verificatae.

## Licentia

MIT — vide tabellam `LICENSE` in radice repositorii.

## Historia

- 1.0.0 — 2026-10-14: prima versio
- 1.0.1 — 2026-10-22: "Dele omnia" dialogo confirmationis intra paginam utitur pro window.confirm; capsae electionis et pulsatores radio areas tactus saltem 24 px habent; titulus technicus (fff-info) nunc omnes 8 linguas interfaciei enumerat.
- 1.0.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking.
- 1.0.3 — 2026-10-22: fff-kit 1.1.4: areae tactus et magnitudo textus minima in interfacie communi.
- 1.0.5 — 2026-10-23: nuntius subsidiarius cum JavaScript inactivum est (noscript).
- 2.1.0 — 2026-10-27: tabula nova plicabilis "Formae adiuvatae et limites per formam" in pagina principali (formas acceptas et recusatas, usum acervatim et quid in documentis PDF et Office maneat enumerat), in 8 linguas translata; lineae "Status / Sine retiaculo" in README.
