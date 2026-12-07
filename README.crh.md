# Curatitor

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Soñki yañartma:** 2026-noyabr-22

**Vaziyet:** sabit · **Oflayn:** tam

Arayüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Curatitor dosyalarıñız ne metadata (üstveri) yaşırğanını köstere (GPS yeri, kamera modeli, müellif ismi, tahrir programı, tarihlar, şerhler, işlenmiş kiçik resimler) ve onı yerinde, brauzerde sile. Temizlik segment/blok seviyesinde, mümkün olğan yerde qayta kodlamadan yapıla: JPEG-nıñ pikselleri, MP3-niñ kadrları yaki MP4-niñ paketleri bayt-bayt aynı qala. Er temizlikten soñ ilova netice faylını qayta açıp, silinebilir saha qalmağanını ve resim/ses/video malümatınıñ deñişmegenini avtomatik tekşere.

![screenshot](screenshot.en.png)

**Canlı:** https://chiuta.github.io/apps/Curatitor/

## Nasıl qullanılır

1. Dosyalarnı saha üzerine sürükleñiz yaki "Dosyalarnı saylañ" tüymesine basıñız (yaki sayfada yaratılğan dosyalarnen denemek içün "Nümüneni yükle").
2. Siyasetni saylañız: **Azamiy**, **Yönelişni ve rengni sakla** (ögbaşqa) yaki **Şahsiy**.
3. "Tafsilât" bölüginde Evel/Soñ panelini açıñız: hassas saalar (GPS, müellif, seriya numaraları, yollar) ayrıca köstirile; GPS koordinatları onluq dereceler olaraq, ihtar ile birlikte köstirile.
4. "Temizle" yaki "Er şeyni temizle", soñra ayrı-ayrı "Yükle" yaki "Er şeyni ZIP olaraq yükle".
5. "Tek tekşer" bir şeyni deñiştirmeden mazmunnı köstere. JSON/CSV esabatında, siz açıqça işaretlemegen sürece, ne değerler, ne de dosya isimleri olmay.

Er şey klaviaturadan, 8 tilde, açıq/qaranğı tema ile ve `prefers-reduced-motion` ayarına hörmet etip işley.

## Ne YAPMAYDIR (ve cheklemeler)

- **Mazmunnı anonimleştirmey.** Yüzler, sensor gürültüsi, suv işaretleri, metindeki isimler ve piksellerdeki kimlik belgileri qala. Metadata temizlemek anonimleştirme demek degil.
- **PDF:** yerinde, aynı uzunlıqta etkisizleştirile: /Info lugatı boşaltıla, XMP axımları ise asgariy paket ile deñiştirile (artırmalı yañartmalardaki eski sürümlerde de). Şifrelengen PDF yaki /Info-su sıqıştırılğan obyekt axımında (ObjStm) olğan PDF **ret etile** (malümat yine de körülebilir). /ID tanıtıcısı ve şerh müellifleri (/T) **ögbaşqa olaraq** qala; eki yañı ayar (2.2.0; *Azamiy* ve *Jurnalistika* profillerinde ve *Şahsiy*-de açıq) /ID-ni yerinde sıfırlay ve şerhlerniñ /T satırlarını boşata (yalıñız sıqıştırılmağan obyektlerdeki toğrudan-toğru satırlar; şerhniñ metini qala). PDF/A uyumlılığı yoq ola.
- **MP4/MOV/M4A:** parçalanğan MP4 (moof) ret etile, HEIF/HEIC/AVIF de. Vaqıtlı metadata yolları yalıñız işaretlene, silinmey; işleyici isimleri ve video axımındaki SEI haberleri deñiştirilmey.
- **MP3:** ilk kadrdaki Xing/LAME kodlama satırı qala.
- **Office/ODF:** hüjjettegi şerhler ve tüzetmeler **sanalıp köstirile**; olarnıñ metini qala. Ögbaşqa olaraq olarnıñ müellifleri ve tarihları da qala; yañı ayar (2.2.0; *Azamiy*, *Jurnalistika* ve *Şahsiy*-de açıq) şerhlerde, tüzetmelerde ve adamlar tizimlerinde müelliflerni `Author` ile, baş arifleri `A` ile, tarihlarnı sabit bir değer ile ve qullanıcı kimliklerini `anonymous` ile deñiştire (DOCX/XLSX/PPTX, ODT/ODS/ODP). Metinniñ öz içinde yazılğan isimlerge tokunılmay. ZIP64, şifrelengen yaki bozuq arhivler ret etile.
- **SVG:** UTF-8 olmağan kodlamalar ve SVGZ (gzip) ret etile.
- **GIF/WebP/PNG/JPEG:** pikseller asla aylandırılmay; "Yönelişni sakla" yalıñız Orientation etiketini asgariy Exif içinde qaldıra.
- Tanılmağan formatlar añlaşıqlı bir haber ile ret etile; ret etilgen dosya içün hiç vaqıt yüklemek içün netice yaratılmay.

## Mahremlik

Dosyalar cihazdan çıqmay: sayfa hiç bir ağ talabını yapmay (`connect-src 'none'`). Yalıñız ayarlar (til, tema, siyaset) brauzerde `fff.curatitor.` ögsözü altında saqlana; "Er şeyni sil" olarnı çıqara. Ayarlar `.fff.json` olaraq ihraç/idhal etilebile. Blobdan yaratılğan Worker (`worker-src blob:`) yalıñız büyük dosyalar içün qullanıla, arayüz aqıcı qalsın dep.

## Formatlar

| Format | Ne oqula / siline |
|---|---|
| JPEG | EXIF (GPS, kamera, program, tarih, yöneliş), XMP, IPTC/Photoshop, COM, ICC, MPF, kiçik resim; APP1, APP13, COM, kiçik resimler, EOI-den soñraki malümat siline; ICC ve yöneliş ihtiyariy |
| PNG | tEXt/zTXt/iTXt, eXIf, tIME; ihtiyariy olaraq pHYs ve iCCP; kritik parçalar ve CRC-ler toğru qala |
| WebP | EXIF, XMP, ICCP (ihtiyariy); VP8X bayraqları ve ölçüler toğru qayta yazıla |
| GIF | şerhler, ilova uzatmaları (NETSCAPE/ANIMEXTS saqlana), XMP |
| SVG | şerhler, `<metadata>`, `inkscape:`/`sodipodi:` attributları, ihtiyariy olaraq `<title>`/`<desc>`, içine yerleştirilgen raster resimler |
| PDF | /Info ve XMP |
| DOCX/XLSX/PPTX, ODT/ODS/ODP | core/app/custom, meta.xml, kiçik resimler, içine yerleştirilgen resimler |
| MP3 | ID3v1, ID3v2 (bir neçesi de), APEv2, Lyrics3, 3DI |
| FLAC | VORBIS_COMMENT, PICTURE, PADDING ve diger blokler; STREAMINFO ve SEEKTABLE saqlana |
| M4A/MP4/MOV | udta/meta/uuid/free, sıfırlanğan tarihlar, stco/co64 ofsetleri qayta esaplana |

## Tekniken, qısqa

- Bir tek `index.html`, bağlılıqsız; motor ana ögüzde de, Worker-de de aynı işley olğan bir funksiya.
- Er formatnıñ öz parseri bar, bütünley noldan yazılğan (JPEG segmentleri, PNG/RIFF/GIF parçaları, öz oqucı ve yazıcısı olğan ZIP, klassik xref ve xref stream-li PDF, MP4 qutuları).
- ZIP-teki deñişmegen dosyalar qayta sıqıştırmadan, sıqıştırılğan alda köçürile; deñiştirilgen qısımlar qayta sıqıştırıla, vaqıt 1980-01-01.
- Qatiy CSP: `default-src 'none'`, skript hash boyunca, eval yoq, inline işleyiciler yoq.
- Testler: `tests/test.mjs` (Playwright + `tests/fixtures.mjs` içindeki bağımsız parserler; haricî tekşerüvciler olaraq ffmpeg/qpdf/pikepdf/ImageMagick). Çalıştırmaq: `node tests/test.mjs` (`SKIP_BIG=1` 20–50 MB dosyalarnı atlay). 46 test, ebepsi keçe; büyük dosyalar (19–49 MB) 0,4–1,4 s içinde işlene.

## Üçünci taraflar

Üçünci taraf kodu yoq.

## Tercimeler

Arayüz romen, ingliz, fransuz, italyan, ispan, portugal, macar ve alman tillerinde bar. fr/it/es/pt/hu/de tercimeleri avtomatik olıp, ana tili olğanlar tarafından tekşerilmegen.

## Lisenziya

MIT — depo kökündeki `LICENSE` dosyasına baqıñız.

## Tarih

- 1.0.0 — 2026-10-14: ilk sürüm
- 1.0.1 — 2026-10-22: "Er şeyni sil" window.confirm yerine sayfa içindeki tasdıq penceresini qullana; işaret qutuları ve radyo tüymeleri eñ az 24 px büyüklikte tokunuv sahasına saip; texnik etiket (fff-info) endi 8 arayüz tilini de saya.
- 1.0.2 — 2026-10-22: fff-kit 1.1.2: 600 000 iterasiyalı PBKDF2, clickjacking-ge qarşı qorçalav.
- 1.0.3 — 2026-10-22: fff-kit 1.1.4: ortaq arayüzde tokunuv sahaları ve eñ az metin büyüklikleri.
- 1.0.5 — 2026-10-23: JavaScript ayrılğanda ihtar haberi (noscript).
- 2.1.0 — 2026-10-27: añ sayfada yañı yıyılğan panel "Desteklengen formatlar ve er format içün cheklemeler" (qabul etilgen ve ret etilgen formatlarnı, toplu qullanuvnı ve PDF ile Office hüjjetlerinde ne qalğanını sanay), 8 tilge tercime etilgen; README-de "Vaziyet / Oflayn" satırları.
