// Curatitor — metadatele imaginilor JPEG încorporate într-un PDF (flux /DCTDecode): EXIF cu GPS, XMP, comentarii, octeți după EOI.
// Înainte rămâneau în fișierul „curățat” fără să fie măcar listate. Test fără browser: motorul din index.html rulează în Node (vm).
// Rulează: node tests/pdf-images.test.mjs
import fs from 'node:fs'; import vm from 'node:vm'; import path from 'node:path'; import {fileURLToPath} from 'node:url';
const here = path.dirname(fileURLToPath(import.meta.url));
const html = fs.readFileSync(path.join(here, '../index.html'), 'utf8');
const a = html.indexOf('function curatitorWorkerRx'), b = html.indexOf('function CURATITOR_ENGINE'), c = html.indexOf('\nconst LANGS = ', b);
if (a < 0 || b < 0 || c < 0) { console.log('FAIL: motorul nu a fost găsit în index.html'); process.exit(1); }
vm.runInThisContext(html.slice(a, b) + '\nvar $fffRx=curatitorWorkerRx;\n' + html.slice(b, c) + '\n;globalThis.__API=CURATITOR_ENGINE();');
const API = globalThis.__API;
let pass = 0, fail = 0; const ok = (cond, m, i) => { if (cond) { pass++; console.log('  ok   ' + m); } else { fail++; console.log('FAIL:', m, i === undefined ? '' : JSON.stringify(i)); } };
const enc = (s) => Buffer.from(s, 'latin1');
const seg = (m, d) => Buffer.concat([Buffer.from([0xFF, m, (d.length + 2) >> 8, (d.length + 2) & 255]), d]);
const BASE = Buffer.from('/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABsSFBcUERsXFhceHBsgKEIrKCUlKFE6PTBCYFVlZF9VXVtqeJmBanGQc1tdhbWGkJ6jq62rZ4C8ybqmx5moq6T/wAALCAAIAAgBAREA/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/9oACAEBAAA/ACv/2Q==', 'base64');
// TIFF minimal (MM): IFD0 cu Artist + indicator către IFD GPS cu GPSLatitudeRef
function tiff() {
  const art = enc('MK_ARTIST\0'); const ifd0 = 8, n0 = 2, artOff = ifd0 + 2 + 12 * n0 + 4, gpsOff = artOff + art.length;
  const o = Buffer.alloc(gpsOff + 2 + 12 + 4); o.write('MM\0*', 0, 'latin1'); o.writeUInt32BE(8, 4); let p = 8;
  o.writeUInt16BE(n0, p); p += 2;
  o.writeUInt16BE(0x013B, p); o.writeUInt16BE(2, p + 2); o.writeUInt32BE(art.length, p + 4); o.writeUInt32BE(artOff, p + 8); p += 12;
  o.writeUInt16BE(0x8825, p); o.writeUInt16BE(4, p + 2); o.writeUInt32BE(1, p + 4); o.writeUInt32BE(gpsOff, p + 8); p += 12;
  o.writeUInt32BE(0, p); art.copy(o, artOff);
  p = gpsOff; o.writeUInt16BE(1, p); p += 2; o.writeUInt16BE(1, p); o.writeUInt16BE(2, p + 2); o.writeUInt32BE(2, p + 4); o.write('N\0', p + 8, 'latin1');
  return o;
}
const JPG = Buffer.concat([BASE.subarray(0, 2), seg(0xE1, Buffer.concat([enc('Exif\0\0'), tiff()])), seg(0xE1, enc('http://ns.adobe.com/xap/1.0/\0<x:xmpmeta>MK_XMP</x:xmpmeta>')), seg(0xED, enc('Photoshop 3.0\0MK_IPTC')), seg(0xFE, enc('MK_COMMENT')), seg(0xE2, Buffer.concat([enc('ICC_PROFILE\0\x01\x01'), Buffer.alloc(128), enc('KEEP_ICC')])), BASE.subarray(2), enc('MK_AFTER_EOI')]);
function pdf(img, filter) {
  const objs = [[1, '<< /Type /Catalog /Pages 2 0 R >>'], [2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>'], [3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 8 8] /Contents 4 0 R /Resources << /XObject << /Im0 5 0 R >> >> >>'], [4, '<< /Length 26 >>\nstream\nq 8 0 0 8 0 0 cm /Im0 Do Q\nendstream'], [5, null]];
  const parts = [enc('%PDF-1.7\n')]; const offs = {}; let len = parts[0].length;
  for (const [n, body] of objs) { offs[n] = len; const d = body === null ? Buffer.concat([enc('5 0 obj\n<< /Type /XObject /Subtype /Image /Width 8 /Height 8 /ColorSpace /DeviceGray /BitsPerComponent 8 /Filter ' + filter + ' /Length ' + img.length + ' >>\nstream\n'), img, enc('\nendstream\nendobj\n')]) : enc(n + ' 0 obj\n' + body + '\nendobj\n'); parts.push(d); len += d.length; }
  let x = 'xref\n0 6\n0000000000 65535 f \n'; for (let i = 1; i <= 5; i++) x += String(offs[i]).padStart(10, '0') + ' 00000 n \n';
  parts.push(enc(x + 'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + len + '\n%%EOF\n'));
  return new Uint8Array(Buffer.concat(parts));
}
const marks = (u8) => [...new Set(Buffer.from(u8).toString('latin1').match(/MK_[A-Z_]+/g) || [])].sort();
for (const [prof, filter] of [['max', '/DCTDecode'], ['keep', '/DCTDecode'], ['official', '[/DCTDecode]']]) {
  const src = pdf(JPG, filter);
  const r = await API.processFile(src, 'foto.pdf', API.PROFILES[prof], 'clean');
  const listed = r.before.entries.filter(e => e.pdfimg);
  ok(listed.some(e => /Artist/.test(e.k) && e.v === 'MK_ARTIST') && listed.some(e => e.c === 'gps') && listed.some(e => e.k === 'XMP') && listed.some(e => e.k === 'Comment') && listed.some(e => e.k === 'After EOI') && listed.every(e => e.rm), prof + ': metadatele imaginii sunt listate și marcate pentru eliminare', listed.map(e => e.g + '/' + e.k));
  ok(r.ok === true && r.out.length === src.length, prof + ': verificările trec, aceeași lungime', r.checks);
  ok(marks(r.out).length === 0, prof + ': nimic din EXIF/GPS/XMP/IPTC/comentariu/coadă nu rămâne în PDF', marks(r.out));
  ok(Buffer.from(r.out).includes(enc('KEEP_ICC')), prof + ': profilul ICC al imaginii rămâne');
  // imaginea rămâne un JPEG valid, cu aceleași date de imagine (segmentele critice neatinse)
  const i0 = Buffer.from(r.out).indexOf(enc('stream\n\xFF\xD8')) + 7; const img = r.out.subarray(i0, i0 + JPG.length);
  const j = await API.processFile(new Uint8Array(img), 'x.jpg', API.PROFILES.keep, 'inspect');
  ok(j.fmt === 'jpeg' && !j.refuse && !j.before.entries.some(e => ['exif', 'gps', 'xmp', 'iptc', 'ps'].includes(e.c)), prof + ': imaginea din PDF se citește ca JPEG, fără metadate', j.refuse);
  ok(Buffer.from(img).includes(BASE.subarray(2, BASE.length - 2)), prof + ': datele de imagine sunt identice octet cu octet');
  const again = await API.processFile(r.out, 'foto.pdf', API.PROFILES[prof], 'clean');
  ok(again.before.entries.filter(e => e.pdfimg).length === 0 && Buffer.from(again.out).equals(Buffer.from(r.out)), prof + ': a doua trecere nu mai găsește nimic (idempotent)');
}
{ // un filtru înlănțuit nu este atins (limită declarată în interfață), iar fișierul rămâne valid
  const src = pdf(JPG, '[/ASCII85Decode /DCTDecode]'); const r = await API.processFile(src, 'f.pdf', API.PROFILES.max, 'clean');
  ok(r.ok === true && Buffer.from(r.out).equals(Buffer.from(src)), 'imaginile cu filtre înlănțuite rămân neatinse');
}
{ // un flux /DCTDecode care nu e JPEG valid nu oprește curățarea
  const src = pdf(Buffer.from('nu este jpeg MK_X'), '/DCTDecode'); const r = await API.processFile(src, 'f.pdf', API.PROFILES.max, 'clean');
  ok(r.ok === true, 'flux DCT invalid: fără eroare', r.checks || r.refuse);
}
console.log('\n' + pass + ' reușite, ' + fail + ' eșuate'); process.exit(fail ? 1 : 0);
