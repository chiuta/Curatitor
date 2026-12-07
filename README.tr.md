# Curatitor

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 22.11.2026

**Durum:** kararlı · **Çevrimdışı:** tam

Arayüz dilleri: **Rumence, İngilizce, Fransızca, İtalyanca, İspanyolca, Portekizce (PT), Almanca, Macarca**

Curatitor, dosyalarınızın hangi meta verileri gizlediğini (GPS konumu, kamera modeli, yazar adı, düzenleme yazılımı, tarihler, yorumlar, gömülü küçük resimler) gösterir ve bunları yerel olarak, tarayıcıda kaldırır. Temizleme, mümkün olduğunda yeniden kodlama yapılmadan, segment/blok düzeyinde yapılır: bir JPEG’in pikselleri, bir MP3’ün kareleri veya bir MP4’ün paketleri bayt bayt aynı kalır. Her temizlemeden sonra uygulama sonucu yeniden açar ve kaldırılabilir hiçbir alanın kalmadığını ve görüntü/ses/video verilerinin değişmediğini otomatik olarak doğrular.

![ekran görüntüsü](screenshot.en.png)

**Canlı:** https://chiuta.github.io/apps/Curatitor/

## Nasıl kullanılır

1. Dosyaları alana sürükleyin veya "Dosya seç"e (ya da sayfada üretilen dosyalarla denemek için "Örnek yükle"ye) basın.
2. İlkeyi seçin: **Maksimum**, **Yönü ve rengi koru** (varsayılan) veya **Özel**.
3. Önce/Sonra paneli için "Ayrıntılar"ı açın: hassas alanlar (GPS, yazar, seri numaraları, yollar) vurgulanır; GPS koordinatları bir uyarıyla birlikte ondalık derece olarak gösterilir.
4. "Temizle" veya "Tümünü temizle", ardından tek tek "İndir" veya "Hepsini ZIP olarak indir".
5. "Yalnızca incele" hiçbir şeyi değiştirmeden içeriği gösterir. JSON/CSV raporu, siz açıkça işaretlemedikçe hiçbir değer veya dosya adı içermez.

Her şey klavyeden, 8 dilde, açık/koyu temayla ve `prefers-reduced-motion` ayarına saygı gösterilerek çalışır.

## Ne YAPMAZ (ve sınırlar)

- **İçeriği anonimleştirmez.** Yüzler, sensör gürültüsü, filigranlar, metindeki adlar ve piksellerdeki tanımlayıcılar kalır. Meta verileri temizlemek anonimleştirme anlamına gelmez.
- **PDF:** yerinde, aynı uzunlukta etkisiz hale getirilir: /Info sözlüğü boşaltılır ve XMP akışları en az düzeyde bir paketle değiştirilir (artımlı güncellemelerdeki eski sürümler için de). Şifrelenmiş bir PDF veya /Info’su sıkıştırılmış bir nesne akışında (ObjStm) olan bir PDF **reddedilir** (veriler yine de görüntülenebilir). /ID tanımlayıcısı ve ek açıklama yazarları (/T) **varsayılan olarak** kalır; iki yeni seçenek (2.2.0, *Maximum* ve *Journalism* profillerinde ve *Custom* içinde açık) /ID’yi yerinde sıfırlar ve ek açıklamaların /T dizelerini boşaltır (yalnızca sıkıştırılmamış nesnelerdeki doğrudan dizeler; ek açıklamanın metni kalır). PDF/A uyumluluğu kaybolur.
- **MP4/MOV/M4A:** parçalı MP4 (moof) reddedilir, HEIF/HEIC/AVIF de öyle. Zamanlı meta veri izleri yalnızca işaretlenir, silinmez; işleyici (handler) adlarına ve video akışındaki SEI iletilerine dokunulmaz.
- **MP3:** ilk karedeki Xing/LAME kodlama dizesi kalır.
- **Office/ODF:** belgedeki yorumlar ve değişiklik izlemeleri **listelenir**; metinleri kalır. Varsayılan olarak yazarları ve tarihleri de kalır; yeni bir seçenek (2.2.0, *Maximum*, *Journalism* ve *Custom* içinde açık) yorumlarda, değişiklik izlemelerinde ve kişi listelerinde (DOCX/XLSX/PPTX, ODT/ODS/ODP) yazarları `Author`, baş harfleri `A`, tarihleri sabit bir değer ve kullanıcı kimliklerini `anonymous` ile değiştirir. Metnin içine yazılmış adlara dokunulmaz. ZIP64, şifrelenmiş veya bozuk arşivler reddedilir.
- **SVG:** UTF-8 olmayan kodlamalar ve SVGZ (gzip) reddedilir.
- **GIF/WebP/PNG/JPEG:** pikseller asla döndürülmez; "Yönü koru" yalnızca Orientation etiketini, en az düzeyde bir Exif içinde bırakır.
- Tanınmayan biçimler açık bir iletiyle reddedilir; reddedilen bir dosya için asla indirme üretilmez.

## Gizlilik

Dosyalar cihazdan çıkmaz: sayfa hiçbir ağ isteği yapmaz (`connect-src 'none'`). Tarayıcıda yalnızca tercihler (dil, tema, ilke) `fff.curatitor.` önekiyle saklanır; "Tümünü temizle" bunları kaldırır. Ayarlar `.fff.json` olarak dışa/içe aktarılabilir. Bir blob’dan oluşturulan Worker (`worker-src blob:`) yalnızca büyük dosyalar için kullanılır, böylece arayüz akıcı kalır.

## Biçimler

| Biçim | Ne okunur / kaldırılır |
|---|---|
| JPEG | EXIF (GPS, kamera, yazılım, tarih, yön), XMP, IPTC/Photoshop, COM, ICC, MPF, küçük resim; APP1, APP13, COM, küçük resimler, EOI’den sonraki veriler kaldırılır; ICC ve yön isteğe bağlı |
| PNG | tEXt/zTXt/iTXt, eXIf, tIME; isteğe bağlı olarak pHYs ve iCCP; kritik öbekler ve CRC’ler doğru kalır |
| WebP | EXIF, XMP, ICCP (isteğe bağlı); VP8X bayrakları ve boyutlar doğru biçimde yeniden yazılır |
| GIF | yorumlar, uygulama uzantıları (NETSCAPE/ANIMEXTS korunur), XMP |
| SVG | yorumlar, `<metadata>`, `inkscape:`/`sodipodi:` öznitelikleri, isteğe bağlı olarak `<title>`/`<desc>`, gömülü raster görüntüler |
| PDF | /Info ve XMP |
| DOCX/XLSX/PPTX, ODT/ODS/ODP | core/app/custom, meta.xml, küçük resimler, gömülü görüntüler |
| MP3 | ID3v1, ID3v2 (birden fazla olanlar dahil), APEv2, Lyrics3, 3DI |
| FLAC | VORBIS_COMMENT, PICTURE, PADDING ve diğer bloklar; STREAMINFO ve SEEKTABLE korunur |
| M4A/MP4/MOV | udta/meta/uuid/free, sıfırlanmış tarihler, yeniden hesaplanan stco/co64 ofsetleri |

## Teknik olarak, kısaca

- Tek bir `index.html`, bağımlılık yok; motor, ana iş parçacığında ve Worker’da aynı şekilde çalışan bir işlevdir.
- Her biçimin sıfırdan yazılmış kendi ayrıştırıcısı vardır (JPEG segmentleri, PNG/RIFF/GIF öbekleri, kendi okuyucusu ve yazıcısı olan ZIP, klasik xref ve xref akışlı PDF, MP4 kutuları).
- ZIP içindeki değiştirilmemiş dosyalar yeniden sıkıştırılmadan, sıkıştırılmış olarak kopyalanır; değiştirilen kısımlar 1980-01-01 zamanıyla yeniden sıkıştırılır.
- Sıkı CSP: `default-src 'none'`, betik karma (hash) ile, eval yok, satır içi işleyici yok.
- Testler: `tests/test.mjs` (Playwright + `tests/fixtures.mjs` içindeki bağımsız ayrıştırıcılar; dış doğrulayıcı olarak ffmpeg/qpdf/pikepdf/ImageMagick). Çalıştırma: `node tests/test.mjs` (`SKIP_BIG=1` 20–50 MB’lık dosyaları atlar). 46 test, hepsi geçer; büyük dosyalar (19–49 MB) 0,4–1,4 sn’de işlenir.

## Üçüncü taraflar

Üçüncü taraf kodu yok.

## Çeviriler

Arayüz Rumence, İngilizce, Fransızca, İtalyanca, İspanyolca, Portekizce, Macarca ve Almanca olarak mevcuttur. fr/it/es/pt/hu/de çevirileri otomatiktir ve anadili konuşanlar tarafından doğrulanmamıştır.

## Lisans

MIT — deponun kök dizinindeki `LICENSE` dosyasına bakın.

## Geçmiş

- 1.0.0 — 2026-10-14: ilk sürüm
- 1.0.1 — 2026-10-22: "Her şeyi sil", window.confirm yerine sayfa içi onay iletişim kutusunu kullanır; onay kutuları ve radyo düğmelerinin dokunma hedefleri en az 24 px’tir; teknik etiket (fff-info) artık 8 arayüz dilinin tümünü listeler.
- 1.0.2 — 2026-10-22: fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, tıklama gasbına (clickjacking) karşı koruma.
- 1.0.3 — 2026-10-22: fff-kit 1.1.4: ortak arayüzde dokunma hedefleri ve en küçük metin boyutu.
- 1.0.5 — 2026-10-23: JavaScript devre dışı olduğunda yedek ileti (noscript).
- 2.1.0 — 2026-10-27: ana sayfada yeni, daraltılabilir "Desteklenen biçimler ve biçim başına sınırlar" paneli (kabul edilen ve reddedilen biçimleri, toplu kullanımı ve PDF ile Office belgelerinde nelerin kaldığını listeler), 8 dile çevrildi; README’de "Durum / Çevrimdışı" satırları.
