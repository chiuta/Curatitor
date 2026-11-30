# Curatitor

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Lasta ĝisdatigo:** 2026-11-22

**Stato:** stabila · **Senkonekte:** tute

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Curatitor montras al vi, kiujn metadatenojn viaj dosieroj kaŝas (GPS-loko, kameramodelo, nomo de aŭtoro, redakta programo, datoj, komentoj, enigitaj bildetoj) kaj forigas ilin loke, en la retumilo. La purigado okazas sur la nivelo de segmentoj/blokoj, sen rekodigo, kiam eblas: la bilderoj de JPEG, la kadroj de MP3 aŭ la pakaĵoj de MP4 restas bajto post bajto identaj. Post ĉiu purigado la aplikaĵo remalfermas la rezulton kaj aŭtomate kontrolas, ke neniu forigebla kampo restas kaj ke la bilda/sona/video-a datenaro ne ŝanĝiĝis.

![screenshot](screenshot.en.png)

**Rekte:** https://chiuta.github.io/apps/Curatitor/

## Kiel uzi

1. Trenu la dosierojn sur la areon aŭ premu „Elekti dosierojn" (aŭ „Ŝargi ekzemplon", por provi per dosieroj kreitaj en la paĝo).
2. Elektu la politikon: **Maksimuma**, **Konservi orientiĝon kaj koloron** (implicita) aŭ **Propra**.
3. Malfermu „Detaloj" por la panelo Antaŭ/Post: la sentemaj kampoj (GPS, aŭtoro, serinumeroj, vojoj) estas reliefigitaj; GPS-koordinatoj estas montrataj kiel decimalaj gradoj, kun averto.
4. „Purigi" aŭ „Purigi ĉion", poste „Elŝuti" individue aŭ „Elŝuti ZIP kun ĉiuj".
5. „Nur inspekti" montras la enhavon sen ŝanĝi ion ajn. La raporto JSON/CSV enhavas nek valorojn nek dosiernomojn, krom se vi eksplicite ĝin marku.

Ĉio funkcias per klavaro, en 8 lingvoj, kun hela/malhela temo kaj respekto al `prefers-reduced-motion`.

## Kion ĝi NE faras (kaj limoj)

- **Ĝi ne anonimigas la enhavon.** Vizaĝoj, sensila brueto, akvomarkoj, nomoj en teksto kaj identigiloj en bilderoj restas. Purigi metadatenojn ne signifas anonimigi.
- **PDF:** neŭtraligita surloke, kun sama longo: la vortaro /Info estas malplenigita, kaj la fluoj XMP estas anstataŭitaj per minimuma pakaĵo (ankaŭ por malnovaj versioj en pliiĝaj ĝisdatigoj). Ĉifrita PDF aŭ PDF kun /Info en densigita objektofluo (ObjStm) estas **rifuzata** (la datenoj tamen povas esti rigardataj). La identigilo /ID kaj la aŭtoroj de rimarkoj (/T) restas **implicite**; du novaj opcioj (2.2.0, ŝaltitaj en la profiloj *Maksimuma* kaj *Ĵurnalismo* kaj en *Propra*) nuligas la /ID surloke kaj malplenigas la ĉenojn /T de rimarkoj (nur rektaj ĉenoj en nedensigitaj objektoj; la teksto de la rimarko restas). La konformeco al PDF/A perdiĝas.
- **MP4/MOV/M4A:** fragmentita MP4 (moof) estas rifuzata, same kiel HEIF/HEIC/AVIF. Tempigitaj metadatenaj postesignoj estas nur signalataj, ne forigataj; manipulilnomoj kaj mesaĝoj SEI en la video-fluo ne estas tuŝataj.
- **MP3:** la kodiga ĉeno Xing/LAME en la unua kadro restas.
- **Office/ODF:** la komentoj kaj spuritaj ŝanĝoj en la dokumento estas **listigataj**; ilia teksto restas. Implicite ankaŭ iliaj aŭtoroj kaj datoj restas; nova opcio (2.2.0, ŝaltita en *Maksimuma*, *Ĵurnalismo* kaj *Propra*) anstataŭas la aŭtorojn per `Author`, la inicialojn per `A`, la datojn per fiksita valoro kaj la uzantidentigilojn per `anonymous` en komentoj, spuritaj ŝanĝoj kaj listoj de personoj (DOCX/XLSX/PPTX, ODT/ODS/ODP). Nomoj skribitaj en la teksto mem ne estas tuŝataj. ZIP64, ĉifritaj aŭ difektitaj arkivoj estas rifuzataj.
- **SVG:** ne-UTF-8-aj kodoj kaj SVGZ (gzip) estas rifuzataj.
- **GIF/WebP/PNG/JPEG:** bilderoj neniam estas rotaciataj; „Konservi orientiĝon" lasas nur la etikedon Orientation, en minimuma Exif.
- Nerekonitaj formatoj estas rifuzataj per klara mesaĝo; elŝuto neniam estas produktata por rifuzita dosiero.

## Privateco

Dosieroj ne forlasas la aparaton: la paĝo faras neniun retan peton (`connect-src 'none'`). Nur la preferoj (lingvo, temo, politiko) estas konservataj en la retumilo, sub la prefikso `fff.curatitor.`; „Forviŝi ĉion" forigas ilin. La agordoj povas esti eksportataj/importataj kiel `.fff.json`. Worker kreita el blob (`worker-src blob:`) estas uzata nur por grandaj dosieroj, por ke la interfaco restu glata.

## Formatoj

| Formato | Kio estas legata / forigata |
|---|---|
| JPEG | EXIF (GPS, fotilo, programo, dato, orientiĝo), XMP, IPTC/Photoshop, COM, ICC, MPF, bildeto; APP1, APP13, COM, bildetoj, datenoj post EOI estas forigataj; ICC kaj orientiĝo laŭvolaj |
| PNG | tEXt/zTXt/iTXt, eXIf, tIME; laŭvole pHYs kaj iCCP; kritikaj pecoj (chunks) kaj CRC restas ĝustaj |
| WebP | EXIF, XMP, ICCP (laŭvola); la flagoj VP8X kaj la dimensioj estas reskribataj ĝuste |
| GIF | komentoj, aplikaĵaj etendoj (NETSCAPE/ANIMEXTS estas konservataj), XMP |
| SVG | komentoj, `<metadata>`, atributoj `inkscape:`/`sodipodi:`, laŭvole `<title>`/`<desc>`, enigitaj rastrumaj bildoj |
| PDF | /Info kaj XMP |
| DOCX/XLSX/PPTX, ODT/ODS/ODP | core/app/custom, meta.xml, bildetoj, enigitaj bildoj |
| MP3 | ID3v1, ID3v2 (inkluzive de multoblaj), APEv2, Lyrics3, 3DI |
| FLAC | VORBIS_COMMENT, PICTURE, PADDING kaj aliaj blokoj; STREAMINFO kaj SEEKTABLE estas konservataj |
| M4A/MP4/MOV | udta/meta/uuid/free, nuligitaj datoj, rekalkulitaj deŝovoj stco/co64 |

## Teknike, mallonge

- Unu sola `index.html`, sen dependecoj; la motoro estas funkcio, kiu rulas idente en la ĉefa fadeno kaj en la Worker.
- Ĉiu formato havas propran analizilon, skribitan de nulo (JPEG-segmentoj, PNG/RIFF/GIF-pecoj, ZIP kun propra legilo kaj skribilo, PDF kun klasika xref kaj xref stream, MP4-skatoloj).
- Neŝanĝitaj dosieroj en ZIP estas kopiataj densigitaj, sen redensigo; ŝanĝitaj partoj estas redensigataj, kun horo 1980-01-01.
- Strikta CSP: `default-src 'none'`, skripto laŭ haketo, sen eval, sen enliniaj manipuliloj.
- Testoj: `tests/test.mjs` (Playwright + sendependaj analiziloj en `tests/fixtures.mjs`; ffmpeg/qpdf/pikepdf/ImageMagick kiel eksteraj kontrolantoj). Ruli: `node tests/test.mjs` (`SKIP_BIG=1` preterlasas la dosierojn de 20–50 MB). 46 testoj, ĉiuj sukcesas; la grandaj dosieroj (19–49 MB) estas prilaborataj en 0,4–1,4 s.

## Triaj partioj

Neniu kodo de triaj partioj.

## Tradukoj

La interfaco ekzistas en la rumana, angla, franca, itala, hispana, portugala, hungara kaj germana. La tradukoj fr/it/es/pt/hu/de estas maŝinaj kaj ne estis kontrolitaj de denaskaj parolantoj.

## Licenco

MIT — vidu la dosieron `LICENSE` en la radiko de la deponejo.

## Historio

- 1.0.0 — 2026-10-14: unua versio
- 1.0.1 — 2026-10-22: „Forigi ĉion" uzas la konfirman dialogon ene de la paĝo anstataŭ window.confirm; markobutonoj kaj radiobutonoj havas tuŝareojn de almenaŭ 24 px; la teknika etikedo (fff-info) nun listigas ĉiujn 8 interfacajn lingvojn.
- 1.0.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 kun 600 000 ripetoj, protekto kontraŭ clickjacking.
- 1.0.3 — 2026-10-22: fff-kit 1.1.4: tuŝareoj kaj minimuma teksta grando en la komuna interfaco.
- 1.0.5 — 2026-10-23: rezerva mesaĝo kiam JavaScript estas malŝaltita (noscript).
- 2.1.0 — 2026-10-27: nova faldebla panelo „Subtenataj formatoj kaj limoj laŭ formato" en la ĉefa paĝo (listigas la akceptatajn kaj rifuzatajn formatojn, la grupan uzon kaj kio restas en PDF- kaj Office-dokumentoj), tradukita en 8 lingvojn; la linioj „Stato / Senkonekte" en la README.
