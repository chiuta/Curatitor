// Teste Curatitor: raportul înainte/după (HTML) — autonom, fără scripturi, cu mențiunea „nu dovedește autenticitatea”.
// Fișierele sunt SINTETICE (exemplul încorporat și un JPEG generat în pagină). Rulare: node tests/report-html.test.mjs
import { createRequire } from 'module';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const { chromium } = require('playwright');
const HERE = path.dirname(fileURLToPath(import.meta.url));
const APP = 'https://curatitor.test/index.html';
const APP_FILE = path.resolve(HERE, '../index.html');
const W = fs.mkdtempSync(path.join(os.tmpdir(), 'curatitor-rep-'));
let fail = 0; const ok = (n, c, x) => { console.log((c ? '  ok   ' : '  FAIL ') + n + (c ? '' : '  ' + (x || ''))); if (!c) fail++; };
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox'] });
const netReqs = [];
async function mkCtx(opts = {}) {
  const ctx = await browser.newContext(Object.assign({ viewport: { width: 1280, height: 800 }, acceptDownloads: true, locale: 'ro-RO', serviceWorkers: 'block' }, opts));
  await ctx.route(/^https?:/, (r) => { const u = r.request().url(); if (u.startsWith('https://curatitor.test/index.html')) return r.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: fs.readFileSync(APP_FILE) });
    // fișiere auxiliare PWA (manifest, icoane) servite de pe disc din directorul aplicației: nu sunt cereri externe
    const m = /^https:\/\/curatitor\.test\/(manifest\.webmanifest|icon-192\.png|icon-512\.png|icon-maskable-512\.png)$/.exec(u);
    if (m) return r.fulfill({ status: 200, contentType: m[1].endsWith('png') ? 'image/png' : 'application/manifest+json', body: fs.readFileSync(path.resolve(HERE, '..', m[1])) });
    netReqs.push(u); r.abort(); });
  await ctx.addInitScript(() => { window.__csp = []; document.addEventListener('securitypolicyviolation', (e) => window.__csp.push(e.violatedDirective + ' ' + e.blockedURI)); });
  return ctx;
}
const ctx = await mkCtx();
const util = await ctx.newPage(); await util.goto('about:blank');
const pageErrors = [];

async function openApp(lang) {
  const p = await ctx.newPage(); p.on('pageerror', (e) => pageErrors.push(e.message));
  await p.goto(APP); await p.evaluate(() => { try { localStorage.clear(); } catch (e) {} }); await p.reload(); await p.waitForSelector('#list', { state: 'attached' });
  if (lang) await p.selectOption('#lang', lang); return p;
}
async function settled(p) { await p.waitForFunction(() => { const s = window.__curatitor.state(); return s.length > 0 && s.every((f) => f.state !== 'work'); }, null, { timeout: 120000 }); await p.waitForTimeout(60); }
const htmlReport = async (p, withNames) => { if (withNames) await p.check('#repValues'); else await p.uncheck('#repValues'); const [d] = await Promise.all([p.waitForEvent('download'), p.click('#repHtml')]); const f = path.join(W, 'rep-' + Math.random().toString(36).slice(2) + '.html'); await d.saveAs(f); return { name: d.suggestedFilename(), html: fs.readFileSync(f, 'utf8') }; };

console.log('Curatitor — teste raport HTML');
const p = await openApp();
await p.click('#sampleBtn'); await settled(p); await p.click('#cleanAll'); await p.waitForTimeout(30); await settled(p);
let r = await htmlReport(p, false);
ok('descărcare „curatitor-raport.html”, doctype, charset, lang', r.name === 'curatitor-raport.html' && /^<!doctype html>\n<html lang="ro">/.test(r.html) && /<meta charset="utf-8">/.test(r.html));
ok('CSP propriu: default-src \'none\', fără script-src', /Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'"/.test(r.html) && !/script-src/.test(r.html));
ok('mențiunea „NU dovedește autenticitatea” de două ori (sus și jos)', (r.html.match(/NU dovedește autenticitatea/g) || []).length === 2);
ok('implicit fără numele fișierelor reale (file-1…)', /file-1/.test(r.html));
const p2 = await ctx.newPage(); await p2.setContent(r.html, { waitUntil: 'load' });
const probe = await p2.evaluate(() => ({ active: document.querySelectorAll('script,img,iframe,object,embed,link,form,[onerror],[onclick]').length, notices: document.querySelectorAll('.notice').length, rows: document.querySelectorAll('tbody tr').length }));
ok('niciun element activ; 2 mențiuni; cel puțin un rând de fișier', probe.active === 0 && probe.notices === 2 && probe.rows >= 1, JSON.stringify(probe));
await p2.close();
// nume ostil, cu bifa „include valori/nume”
const evilName = '<img src=x onerror=alert(1)>.jpg';
await p.click('#clearBtn').catch(() => {}); await p.waitForTimeout(100);
const jpg = await p.evaluate(async () => { const c = document.createElement('canvas'); c.width = 32; c.height = 24; c.getContext('2d').fillRect(0, 0, 32, 24); const b = await new Promise((res) => c.toBlob(res, 'image/jpeg', 0.9)); return Array.from(new Uint8Array(await b.arrayBuffer())); });
await p.setInputFiles('#fileInput', { name: evilName, mimeType: 'image/jpeg', buffer: Buffer.from(jpg) }); await settled(p); await p.click('#cleanAll'); await p.waitForTimeout(30); await settled(p);
r = await htmlReport(p, true);
ok('nume ostil de fișier: scăpat ca text (niciun <img> activ)', !r.html.includes('<img src=x') && r.html.includes('&lt;img src=x onerror=alert(1)&gt;.jpg'), r.html.slice(r.html.indexOf('<tbody>'), r.html.indexOf('<tbody>') + 200));
const p3 = await ctx.newPage(); await p3.setContent(r.html, { waitUntil: 'load' }); ok('nume ostil: 0 elemente active în pagina raportului', (await p3.evaluate(() => document.querySelectorAll('img,script,[onerror]').length)) === 0); await p3.close();
// 8 limbi
const seen = new Set(); let good = true;
for (const lang of ['ro', 'en', 'fr', 'it', 'es', 'pt', 'hu', 'de']) {
  await p.selectOption('#lang', lang); const rr = await htmlReport(p, false); const m = /<p class="notice" role="note"[^>]*>([^<]+)<\/p>/.exec(rr.html); const lh = /<html lang="(\w+)"/.exec(rr.html);
  if (!m || m[1].length < 80 || seen.has(m[1]) || !lh || lh[1] !== lang) { good = false; console.log('   limba ' + lang + ': ' + JSON.stringify([m && m[1].slice(0, 50), lh && lh[1]])); } seen.add(m && m[1]);
}
ok('8 limbi: mențiune distinctă și lang corect', good && seen.size === 8);
ok('0 erori de pagină, 0 cereri de rețea', pageErrors.length === 0 && netReqs.length === 0, JSON.stringify([pageErrors, netReqs]));
await browser.close();
console.log(fail ? '\n' + fail + ' EȘECURI' : '\nToate testele au trecut.'); process.exit(fail ? 1 : 0);
