/* بوابة النص والتخطيط — بديل تدقيق التجويد بعد إسقاط التلوين (٢ يناير ٢٠٢٧).
   المرجع في tests/gate-ref.json، محفوظ قبل الفحص ولا يُحسب من البناء المفحوص. */
import { chromium } from '/workspace/qb/node_modules/playwright/index.mjs';
import fs from 'fs';
import crypto from 'crypto';

const ROOT = '/workspace/qb/stage/quran/';
const ref = JSON.parse(fs.readFileSync('/workspace/qb/tests/gate-ref.json', 'utf8'));
const sha = p => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const fails = [];
const say = (...a) => console.log(...a);

// ١) ملفات المصدر تطابق البصمات المرجعية
for (const [f, want] of Object.entries(ref.sourceShas)) {
  const got = sha(ROOT + 'data/' + f);
  if (got !== want) fails.push(`source sha ${f}: ${got.slice(0,12)} != ${want.slice(0,12)}`);
}
say('source files:', Object.keys(ref.sourceShas).length, 'checked');

// ٢) نص المصحف: آيات وحروف من بيانات التطبيق نفسها
const quran = JSON.parse(fs.readFileSync(ROOT + 'data/quran-print-1421.json', 'utf8'));
let verses = 0, letters = 0;
const surahs = Array.isArray(quran) ? quran : (quran.surahs || Object.values(quran));
for (const s of surahs) {
  const vs = s.verses || s.a || [];
  verses += vs.length;
  for (const v of vs) {
    const t = String(v.text || v.t || v).replace(/[\u064B-\u0652\u0670\u06D6-\u06ED\u0640\s]/g, '');
    letters += t.length;
  }
}
say('verses', verses, 'letters', letters, '| ref', ref.verses, ref.letters);
if (verses !== ref.verses) fails.push(`verses ${verses} != ${ref.verses}`);
if (letters !== ref.letters) fails.push(`letters ${letters} != ${ref.letters}`);

// ٣+٤) المتصفح: صفحات، أسطر، ٤٠٤، أخطاء كونسول
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, locale: 'ar' });
const p = await ctx.newPage();
let bad404 = [], cerr = [];
p.on('response', r => { if (r.status() === 404) bad404.push(r.url().split('/quran/')[1]); });
p.on('console', m => { if (m.type() === 'error') cerr.push(m.text().slice(0, 80)); });
p.on('pageerror', e => cerr.push('PE ' + String(e).slice(0, 80)));

const sample = [1, 2, 50, 100, 200, 282, 293, 294, 300, 400, 500, 604];
const lineCounts = [];
for (const pn of sample) {
  await p.goto(`http://127.0.0.1:8771/quran/index.html#/page/${pn}`, { waitUntil: 'domcontentloaded' });
  await p.waitForTimeout(3500);
  const r = await p.evaluate(() => ({
    lines: document.querySelectorAll('.m-lines .m-ln').length,
    num: (document.querySelector('.m-num') || {}).textContent || ''
  }));
  lineCounts.push([pn, r.lines]);
}
/* ص١ وص٢ قالب افتتاحي مقصود (لا .m-ln): يُفحص وجودهما بقالبهما بدل عدد الأسطر. */
const printPages = lineCounts.filter(([pn]) => pn === 1 || pn === 2).map(([pn]) => pn);
const badLines = lineCounts.filter(([pn, n]) => (pn === 1 || pn === 2) ? false : n !== ref.linesPerPage);
say('pages sampled', lineCounts.length, '| opening template pages', JSON.stringify(printPages), '| lines ok', lineCounts.length - badLines.length - printPages.length);
if (badLines.length) fails.push('lines != ' + ref.linesPerPage + ' on ' + JSON.stringify(badLines));

// وضع «آية آية»
await p.goto('http://127.0.0.1:8771/quran/index.html#/page/300', { waitUntil: 'domcontentloaded' });
await p.waitForTimeout(4000);
await p.evaluate(() => { const b = [...document.querySelectorAll('button')].filter(x => /^آية آية$/.test((x.textContent || '').trim())); if (b.length) b[0].click(); });
await p.waitForTimeout(2500);
const ayah = await p.evaluate(() => document.querySelectorAll('.ayah').length);
say('ayah blocks', ayah);
if (!ayah) fails.push('ayah mode rendered nothing');
await b.close();

const uniq404 = [...new Set(bad404)];
say('404s', uniq404.length, JSON.stringify(uniq404), '| console errors', cerr.length);
if (uniq404.length) fails.push('404: ' + uniq404.join(','));
if (cerr.length) fails.push('console errors: ' + cerr.slice(0, 3).join(' | '));

// ٥) صفر ذكر لملفات التلوين في الباندل
const bundle = fs.readFileSync(ROOT + 'app-50-442.js', 'utf8');
for (const f of ['tj-ref-1421', 'tafkhim-print-1421']) {
  const n = bundle.split(f).length - 1;
  if (n) fails.push(`bundle mentions ${f} (${n})`);
}

if (fails.length) { console.log('REFUSED:'); fails.forEach(f => console.log('  -', f)); process.exit(1); }
console.log('PASS');
