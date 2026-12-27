# Jurnal de modificări — Curatitor

## 2.4.2 — 2026-12-27

- „Dosar oficial” curăță și imaginile încorporate (GPS, autor); inspecția le listează mereu
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.4.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.4.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.
- fff-kit 1.8.3 (sursa din hub, reinjectată): modulul bundle — copiile de siguranță salvate sub un slug cu majuscule (18–23 decembrie 2026) sunt recunoscute și aduse la slugul curent, fără suprascriere; modulul history — istoricul (instantaneele) salvat sub un slug cu majuscule (18–23 decembrie 2026) e copiat în baza curentă, fără suprascriere.
- Data afișată lângă versiune (în pagină / în copia de siguranță) rămăsese la o lansare veche: aliniată cu `last-updated`.
- Teste: scriptul JSON-LD (`application/ld+json`) nu se execută, deci nu mai cere hash CSP în verificarea independentă.

## 2.3.5 — 2026-12-13

- **Reparat (aplicația nu pornea):** hash-ul scriptului principal lipsea din Content-Security-Policy după relicențiere, așa că browserul bloca tot codul aplicației; hash-urile au fost recalculate
- **Confidențialitate, PDF:** metadatele imaginilor JPEG încorporate direct (flux `/DCTDecode`: EXIF cu GPS, XMP, IPTC, comentarii, alte segmente APPn, octeții de după EOI) rămâneau în fișierul „curățat” și nici nu erau listate; acum sunt listate și golite pe loc, cu aceeași lungime (datele de imagine, JFIF, profilul ICC și APP14 Adobe rămân neatinse). Imaginile încorporate cu filtre înlănțuite rămân neatinse (limită declarată în interfață)
- test nou, fără browser: `tests/pdf-images.test.mjs`

## 2.3.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.3.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.3.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.3.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.3.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.2.7 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.2.0 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.2.0 — 2026-10-27 (anterior: 2.1.0)
- NOU, opțional (3 opțiuni în „Setări avansate”/Personalizat; active în profilurile Maxim și Jurnalism, oprite în Păstrează, Publicare și Dosar oficial, deci comportamentul implicit NU se schimbă):
  - PDF: **neutralizarea /ID** (zerouri, aceeași lungime) în toate trailerele; **golirea autorului anotărilor (/T)** (șiruri directe din obiecte necomprimate; textul anotării rămâne).
  - Office/ODF: **anonimizarea autorilor și a datelor** din comentarii, modificări urmărite și liste de persoane (DOCX: `w:author`, `w:initials`, `w:date`, `w15:userId`; XLSX: `<author>`, comentarii în fir; PPTX: autori de comentarii; ODF: `dc:creator`, `dc:date`, inițiale). Textul comentariilor și al modificărilor rămâne.
- Rândurile de autor din panoul „Înainte/După” includ acum și autorii din comentarii/persoane, nu doar din revizii. Avertismentele pe fișier și textele „Limite” țin cont de opțiuni (8 limbi; traducerile noi sunt automate, neverificate de vorbitori nativi).
- Teste noi: `tests/authors.test.mjs` (PDF cu /ID și anotări; DOCX/XLSX/ODT; profiluri; neschimbat la politica implicită; XML rămas bine format, verificat cu Python). Existente: `tests/test.mjs` 35/37 și `tests/risk.mjs` 9/10 — singurele eșecuri sunt de mediu (axe-core și fff-kit lipsesc din sandbox).
- Rămâne nefăcut: ștergerea textului comentariilor/modificărilor (schimbare de conținut), /T indirect sau în fluxuri comprimate (ObjStm), numele scrise în text.

## 2.1.0 — 2026-10-27 (anterior: 2.0.0)
- Panou nou pliabil „Formate acceptate și limite pe format” pe pagina principală, tradus în cele 8 limbi: lista clară a formatelor acceptate și a celor refuzate, procesarea în lot (mai multe fișiere sau un dosar, „Curăță tot”, „Descarcă ZIP cu toate”), verificarea automată după curățare, și avertismente explicite despre ce RĂMÂNE în PDF (/ID, anotări și autorii lor, fișiere atașate, text) și în DOCX/XLSX/PPTX/ODF (comentariile și modificările urmărite sunt doar listate, nu șterse).
- Procesarea în lot, verificarea după curățare și lipsa re-codării existau deja; documentate acum mai vizibil.
- „Stare: stabil” și „Offline: complet” în toate cele 8 README.
- Teste (`tests/test.mjs`, SKIP_BIG=1): 35 din 37 trec; 2 eșuează doar din cauza mediului (cale către fff-kit și axe-core indisponibile în acest sandbox), nu din cauza modificării.

## 2.0.0 — 2026-10-26
- Versiune anterioară.
