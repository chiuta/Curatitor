# Curatitor

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 22 listopada 2026

**Status:** stabilna · **Offline:** pełny

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Curatitor pokazuje, jakie metadane ukrywają Twoje pliki (lokalizacja GPS, model aparatu, nazwisko autora, oprogramowanie do edycji, daty, komentarze, osadzone miniatury) i usuwa je lokalnie, w przeglądarce. Czyszczenie odbywa się na poziomie segmentów/bloków, tam gdzie to możliwe bez ponownego kodowania: piksele JPEG, ramki MP3 czy pakiety MP4 pozostają identyczne bajt po bajcie. Po każdym czyszczeniu aplikacja ponownie otwiera wynik i automatycznie sprawdza, czy nie pozostało żadne pole możliwe do usunięcia oraz czy dane obrazu/dźwięku/wideo nie uległy zmianie.

![screenshot](screenshot.en.png)

**Na żywo:** https://chiuta.github.io/apps/Curatitor/

## Jak używać

1. Przeciągnij pliki na obszar lub naciśnij „Wybierz pliki” (albo „Wczytaj próbkę”, aby wypróbować na plikach wygenerowanych na stronie).
2. Wybierz politykę: **Maksymalna**, **Zachowaj orientację i kolor** (domyślna) lub **Własna**.
3. Otwórz „Szczegóły”, aby zobaczyć panel Przed/Po: pola wrażliwe (GPS, autor, numery seryjne, ścieżki) są wyróżnione; współrzędne GPS są pokazywane jako stopnie dziesiętne, z ostrzeżeniem.
4. „Wyczyść” lub „Wyczyść wszystko”, następnie „Pobierz” pojedynczo albo „Pobierz ZIP ze wszystkimi”.
5. „Tylko sprawdź” pokazuje zawartość, niczego nie zmieniając. Raport JSON/CSV nie zawiera wartości ani nazw plików, chyba że wyraźnie to zaznaczysz.

Wszystko działa z klawiatury, w 8 językach, z jasnym/ciemnym motywem i z poszanowaniem `prefers-reduced-motion`.

## Czego NIE robi (i ograniczenia)

- **Nie anonimizuje zawartości.** Twarze, szum matrycy, znaki wodne, nazwiska w tekście i identyfikatory w pikselach pozostają. Wyczyszczenie metadanych nie oznacza anonimizacji.
- **PDF:** neutralizowany w miejscu, z zachowaniem tej samej długości: słownik /Info zostaje opróżniony, a strumienie XMP zastąpione minimalnym pakietem (także dla starych wersji w aktualizacjach przyrostowych). Zaszyfrowany PDF lub taki z /Info w skompresowanym strumieniu obiektów (ObjStm) jest **odrzucany** (dane nadal można obejrzeć). Identyfikator /ID i autorzy adnotacji (/T) pozostają **domyślnie**; dwie nowe opcje (2.2.0, włączone w profilach *Maksymalna* i *Dziennikarstwo* oraz w *Własna*) zerują /ID w miejscu i opróżniają ciągi /T adnotacji (tylko bezpośrednie ciągi w nieskompresowanych obiektach; tekst adnotacji pozostaje). Zgodność z PDF/A zostaje utracona.
- **MP4/MOV/M4A:** pofragmentowany MP4 (moof) jest odrzucany, podobnie jak HEIF/HEIC/AVIF. Ścieżki metadanych czasowych są tylko oznaczane, nie usuwane; nazwy handlerów i komunikaty SEI w strumieniu wideo nie są ruszane.
- **MP3:** ciąg kodowania Xing/LAME w pierwszej ramce pozostaje.
- **Office/ODF:** komentarze i śledzone zmiany w dokumencie są **wyszczególniane**; ich tekst pozostaje. Domyślnie pozostają też ich autorzy i daty; nowa opcja (2.2.0, włączona w *Maksymalna*, *Dziennikarstwo* i *Własna*) zastępuje autorów wartością `Author`, inicjały wartością `A`, daty stałą wartością, a identyfikatory użytkowników wartością `anonymous` w komentarzach, śledzonych zmianach i listach osób (DOCX/XLSX/PPTX, ODT/ODS/ODP). Nazwiska wpisane w samym tekście nie są ruszane. Archiwa ZIP64, zaszyfrowane lub uszkodzone są odrzucane.
- **SVG:** kodowania inne niż UTF-8 oraz SVGZ (gzip) są odrzucane.
- **GIF/WebP/PNG/JPEG:** piksele nigdy nie są obracane; „Zachowaj orientację” pozostawia tylko znacznik Orientation, w minimalnym Exif.
- Nierozpoznane formaty są odrzucane z czytelnym komunikatem; dla odrzuconego pliku nigdy nie powstaje pobranie.

## Prywatność

Pliki nie opuszczają urządzenia: strona nie wykonuje żadnych żądań sieciowych (`connect-src 'none'`). W przeglądarce przechowywane są tylko preferencje (język, motyw, polityka), pod prefiksem `fff.curatitor.`; „Wyczyść wszystko” je usuwa. Ustawienia można eksportować/importować jako `.fff.json`. Worker utworzony z blobu (`worker-src blob:`) jest używany tylko dla dużych plików, aby interfejs pozostał płynny.

## Formaty

| Format | Co jest odczytywane / usuwane |
|---|---|
| JPEG | EXIF (GPS, aparat, oprogramowanie, data, orientacja), XMP, IPTC/Photoshop, COM, ICC, MPF, miniatura; APP1, APP13, COM, miniatury, dane po EOI są usuwane; ICC i orientacja opcjonalnie |
| PNG | tEXt/zTXt/iTXt, eXIf, tIME; opcjonalnie pHYs i iCCP; bloki krytyczne i CRC pozostają poprawne |
| WebP | EXIF, XMP, ICCP (opcjonalnie); flagi VP8X i wymiary są poprawnie przepisywane |
| GIF | komentarze, rozszerzenia aplikacji (NETSCAPE/ANIMEXTS są zachowywane), XMP |
| SVG | komentarze, `<metadata>`, atrybuty `inkscape:`/`sodipodi:`, opcjonalnie `<title>`/`<desc>`, osadzone obrazy rastrowe |
| PDF | /Info i XMP |
| DOCX/XLSX/PPTX, ODT/ODS/ODP | core/app/custom, meta.xml, miniatury, osadzone obrazy |
| MP3 | ID3v1, ID3v2 (w tym wielokrotne), APEv2, Lyrics3, 3DI |
| FLAC | VORBIS_COMMENT, PICTURE, PADDING i inne bloki; STREAMINFO i SEEKTABLE są zachowywane |
| M4A/MP4/MOV | udta/meta/uuid/free, wyzerowane daty, przeliczone ponownie offsety stco/co64 |

## Technicznie, w skrócie

- Jeden `index.html`, bez zależności; silnik to funkcja działająca identycznie w głównym wątku i w Workerze.
- Każdy format ma własny parser, napisany od zera (segmenty JPEG, bloki PNG/RIFF/GIF, ZIP z własnym czytnikiem i zapisem, PDF z klasycznym xref i xref stream, boksy MP4).
- Niezmienione pliki w ZIP są kopiowane w postaci skompresowanej, bez ponownej kompresji; zmodyfikowane części są kompresowane ponownie, z czasem 1980-01-01.
- Ścisła CSP: `default-src 'none'`, skrypt według hasha, bez eval, bez inline handlerów.
- Testy: `tests/test.mjs` (Playwright + niezależne parsery w `tests/fixtures.mjs`; ffmpeg/qpdf/pikepdf/ImageMagick jako zewnętrzni weryfikatorzy). Uruchomienie: `node tests/test.mjs` (`SKIP_BIG=1` pomija pliki 20–50 MB). 46 testów, wszystkie przechodzą; duże pliki (19–49 MB) są przetwarzane w 0,4–1,4 s.

## Strony trzecie

Brak kodu stron trzecich.

## Tłumaczenia

Interfejs istnieje w językach: rumuńskim, angielskim, francuskim, włoskim, hiszpańskim, portugalskim, węgierskim i niemieckim. Tłumaczenia fr/it/es/pt/hu/de są automatyczne i nie zostały zweryfikowane przez native speakerów.

## Licencja

MIT — zob. plik `LICENSE` w katalogu głównym repozytorium.

## Historia

- 1.0.0 — 2026-10-14: pierwsza wersja
- 1.0.1 — 2026-10-22: „Usuń wszystko” używa okna potwierdzenia na stronie zamiast window.confirm; pola wyboru i przyciski opcji mają obszary dotyku co najmniej 24 px; etykieta techniczna (fff-info) wymienia teraz wszystkie 8 języków interfejsu.
- 1.0.2 — 2026-10-22: fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.
- 1.0.3 — 2026-10-22: fff-kit 1.1.4: obszary dotyku i minimalny rozmiar tekstu we wspólnym interfejsie.
- 1.0.5 — 2026-10-23: komunikat zastępczy przy wyłączonym JavaScript (noscript).
- 2.1.0 — 2026-10-27: nowy zwijany panel „Obsługiwane formaty i ograniczenia dla poszczególnych formatów” na stronie głównej (wymienia formaty akceptowane i odrzucane, użycie wsadowe oraz to, co pozostaje w PDF i dokumentach Office), przetłumaczony na 8 języków; wiersze „Status / Offline” w README.
