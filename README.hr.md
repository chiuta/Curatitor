# Curatitor

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Zadnje ažuriranje:** 22. studenoga 2026.

**Status:** stabilna · **Izvan mreže:** potpuno

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Curatitor pokazuje koje metapodatke vaše datoteke skrivaju (GPS lokacija, model kamere, ime autora, softver za uređivanje, datumi, komentari, ugrađene sličice) i uklanja ih lokalno, u pregledniku. Čišćenje se provodi na razini segmenata/blokova, gdje je moguće bez ponovnog kodiranja: pikseli JPEG-a, okviri MP3-a ili paketi MP4-a ostaju identični bajt po bajt. Nakon svakog čišćenja aplikacija ponovno otvara rezultat i automatski provjerava da nije ostalo nijedno polje koje se može ukloniti te da su podaci slike/zvuka/videa nepromijenjeni.

![screenshot](screenshot.en.png)

**Uživo:** https://chiuta.github.io/apps/Curatitor/

## Kako se koristi

1. Povucite datoteke na područje ili pritisnite „Odaberi datoteke” (ili „Učitaj primjer”, da isprobate s datotekama generiranima na stranici).
2. Odaberite politiku: **Maksimalna**, **Zadrži orijentaciju i boju** (zadano) ili **Prilagođena**.
3. Otvorite „Detalji” za ploču Prije/Poslije: osjetljiva polja (GPS, autor, serijski brojevi, putanje) istaknuta su; GPS koordinate prikazuju se kao decimalni stupnjevi, s upozorenjem.
4. „Očisti” ili „Očisti sve”, zatim „Preuzmi” pojedinačno ili „Preuzmi ZIP sa svima”.
5. „Samo pregledaj” prikazuje sadržaj bez ikakve izmjene. JSON/CSV izvješće ne sadrži vrijednosti ni nazive datoteka osim ako to izričito ne označite.

Sve radi s tipkovnice, na 8 jezika, sa svijetlom/tamnom temom i uz poštovanje `prefers-reduced-motion`.

## Što NE radi (i ograničenja)

- **Ne anonimizira sadržaj.** Lica, šum senzora, vodeni žigovi, imena u tekstu i identifikatori u pikselima ostaju. Čišćenje metapodataka ne znači anonimizaciju.
- **PDF:** neutralizira se na mjestu, iste duljine: rječnik /Info se prazni, a XMP tokovi zamjenjuju se minimalnim paketom (također za stare verzije u inkrementalnim ažuriranjima). Šifrirani PDF ili onaj s /Info u komprimiranom toku objekata (ObjStm) **se odbija** (podaci se i dalje mogu pregledati). Identifikator /ID i autori bilješki (/T) ostaju **prema zadanim postavkama**; dvije nove opcije (2.2.0, uključene u profilima *Maksimalna* i *Novinarstvo* te u *Prilagođena*) nuliraju /ID na mjestu i prazne /T nizove bilješki (samo izravni nizovi u nekomprimiranim objektima; tekst bilješke ostaje). Sukladnost s PDF/A se gubi.
- **MP4/MOV/M4A:** fragmentirani MP4 (moof) se odbija, kao i HEIF/HEIC/AVIF. Vremenski metapodatkovni zapisi samo se označavaju, ne brišu; nazivi rukovatelja i SEI poruke u video toku ne diraju se.
- **MP3:** niz za kodiranje Xing/LAME u prvom okviru ostaje.
- **Office/ODF:** komentari i praćene promjene u dokumentu **navode se**; njihov tekst ostaje. Prema zadanim postavkama ostaju i njihovi autori i datumi; nova opcija (2.2.0, uključena u *Maksimalna*, *Novinarstvo* i *Prilagođena*) zamjenjuje autore s `Author`, inicijale s `A`, datume fiksnom vrijednošću, a korisničke ID-ove s `anonymous` u komentarima, praćenim promjenama i popisima osoba (DOCX/XLSX/PPTX, ODT/ODS/ODP). Imena napisana u samom tekstu ne diraju se. ZIP64, šifrirane ili oštećene arhive se odbijaju.
- **SVG:** kodiranja koja nisu UTF-8 i SVGZ (gzip) se odbijaju.
- **GIF/WebP/PNG/JPEG:** pikseli se nikad ne rotiraju; „Zadrži orijentaciju” ostavlja samo oznaku Orientation, u minimalnom Exifu.
- Neprepoznati formati odbijaju se jasnom porukom; za odbijenu datoteku preuzimanje se nikad ne stvara.

## Privatnost

Datoteke ne napuštaju uređaj: stranica ne šalje nikakve mrežne zahtjeve (`connect-src 'none'`). U pregledniku se čuvaju samo postavke (jezik, tema, politika), pod prefiksom `fff.curatitor.`; „Obriši sve” ih uklanja. Postavke se mogu izvoziti/uvoziti kao `.fff.json`. Worker stvoren iz bloba (`worker-src blob:`) koristi se samo za velike datoteke, kako bi sučelje ostalo glatko.

## Formati

| Format | Što se čita / uklanja |
|---|---|
| JPEG | EXIF (GPS, kamera, softver, datum, orijentacija), XMP, IPTC/Photoshop, COM, ICC, MPF, sličica; APP1, APP13, COM, sličice, podaci nakon EOI uklanjaju se; ICC i orijentacija po izboru |
| PNG | tEXt/zTXt/iTXt, eXIf, tIME; po izboru pHYs i iCCP; kritični blokovi i CRC-ovi ostaju ispravni |
| WebP | EXIF, XMP, ICCP (po izboru); VP8X zastavice i dimenzije ispravno se prepisuju |
| GIF | komentari, proširenja aplikacija (NETSCAPE/ANIMEXTS se zadržavaju), XMP |
| SVG | komentari, `<metadata>`, atributi `inkscape:`/`sodipodi:`, po izboru `<title>`/`<desc>`, ugrađene rasterske slike |
| PDF | /Info i XMP |
| DOCX/XLSX/PPTX, ODT/ODS/ODP | core/app/custom, meta.xml, sličice, ugrađene slike |
| MP3 | ID3v1, ID3v2 (uključujući višestruke), APEv2, Lyrics3, 3DI |
| FLAC | VORBIS_COMMENT, PICTURE, PADDING i ostali blokovi; STREAMINFO i SEEKTABLE se zadržavaju |
| M4A/MP4/MOV | udta/meta/uuid/free, nulirani datumi, pomaci stco/co64 ponovno izračunati |

## Tehnički, ukratko

- Jedan `index.html`, bez ovisnosti; jezgra je funkcija koja se izvodi jednako u glavnoj niti i u Workeru.
- Svaki format ima vlastiti parser, napisan od nule (JPEG segmenti, PNG/RIFF/GIF blokovi, ZIP s vlastitim čitačem i pisačem, PDF s klasičnim xref i xref stream, MP4 kutije).
- Nepromijenjene datoteke u ZIP-u kopiraju se komprimirane, bez ponovne kompresije; izmijenjeni dijelovi ponovno se komprimiraju, s vremenom 1980-01-01.
- Stroga CSP: `default-src 'none'`, skripta po hashu, bez eval, bez inline rukovatelja.
- Testovi: `tests/test.mjs` (Playwright + neovisni parseri u `tests/fixtures.mjs`; ffmpeg/qpdf/pikepdf/ImageMagick kao vanjski provjeravatelji). Pokretanje: `node tests/test.mjs` (`SKIP_BIG=1` preskače datoteke od 20–50 MB). 46 testova, svi prolaze; velike datoteke (19–49 MB) obrađuju se za 0,4–1,4 s.

## Treće strane

Nema koda trećih strana.

## Prijevodi

Sučelje postoji na rumunjskom, engleskom, francuskom, talijanskom, španjolskom, portugalskom, mađarskom i njemačkom. Prijevodi fr/it/es/pt/hu/de su automatski i nisu ih provjerili izvorni govornici.

## Licenca

MIT — vidi datoteku `LICENSE` u korijenu repozitorija.

## Povijest

- 1.0.0 — 2026-10-14: prva verzija
- 1.0.1 — 2026-10-22: „Obriši sve” koristi dijalog za potvrdu na stranici umjesto window.confirm; potvrdni okviri i radio gumbi imaju površine za dodir od najmanje 24 px; tehnička oznaka (fff-info) sada navodi svih 8 jezika sučelja.
- 1.0.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.
- 1.0.3 — 2026-10-22: fff-kit 1.1.4: površine za dodir i minimalna veličina teksta u zajedničkom sučelju.
- 1.0.5 — 2026-10-23: rezervna poruka kad je JavaScript onemogućen (noscript).
- 2.1.0 — 2026-10-27: nova sklopiva ploča „Podržani formati i ograničenja po formatu” na glavnoj stranici (navodi prihvaćene i odbijene formate, skupnu uporabu i što ostaje u PDF-u i Office dokumentima), prevedena na 8 jezika; retci „Status / Izvan mreže” u README-u.
