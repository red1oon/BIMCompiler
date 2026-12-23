// ⚠ DO NOT REMOVE — FILM 11, the course book tour (prompts/FILM_IMMERSIVE_SOFTWARE.md "# FILM 11" Direction 2): stills of the REAL course book page (live when it answers 200, else refused: no stand-in) and of page 1 of the
// real PDF, headless Chromium in software, no session bus. Every box comes from the page's own DOM layout; the red box inside a step's picture is found from the picture's own red pixels. Writes out/book/*.png and
// out/book.log (§BOOK_SHOT name=… {facts}, §BOOK_BOXES name=… {rects}). Usage: env -u DBUS_SESSION_BUS_ADDRESS node bookshot.js. READ out/book.log.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), https = require('https');
const puppeteer = require(process.env.PUPPETEER_PATH || path.join(os.homedir(), 'bim-compiler', 'node_modules', 'puppeteer'));
const OUT = path.join(__dirname, 'out'), BOOK = path.join(OUT, 'book'), URL_ = 'https://red1oon.github.io/BIMCompiler/JASADCourse/', PDF = 'https://red1oon.github.io/BIMCompiler/JASADCourse.pdf';
fs.mkdirSync(BOOK, { recursive: true }); const LOG = path.join(OUT, 'book.log'); fs.writeFileSync(LOG, '');
const say = l => { console.log(l); fs.appendFileSync(LOG, l + '\n'); };
const get = url => new Promise((res, rej) => https.get(url, r => { const c = []; r.on('data', x => c.push(x)); r.on('end', () => res({ http: r.statusCode, body: Buffer.concat(c) })); }).on('error', rej));
(async () => {
  const br = await puppeteer.launch({ headless: true, executablePath: process.env.CHROME_BIN || '/usr/bin/google-chrome', args: ['--no-sandbox', '--disable-gpu'] }), pg = await br.newPage();
  await pg.setViewport({ width: 1536, height: 640, deviceScaleFactor: 1.25 });   // the still is 1920x800, the film's stage
  const resp = await pg.goto(URL_, { waitUntil: 'networkidle0', timeout: 90000 }); say('§BOOK_PAGE url=' + URL_ + ' http=' + resp.status() + ' source=live'); if (resp.status() !== 200) throw new Error('the live book did not answer 200');
  const facts = await pg.evaluate(() => ({ title: document.title, exercises: [...document.querySelectorAll('h3[id^="ex-"]')].length, units: [...document.querySelectorAll('h2[id^="u"]')].filter(h => /^u\d+$/.test(h.id)).map(h => h.textContent.replace('¶', '').trim()), revision: (/Revision\s*\n?\s*(20\d\d-\d\d-\d\d \(\w\))/.exec(document.body.innerText) || [])[1] || '' }));
  say('§BOOK_FACTS ' + JSON.stringify(facts));
  const rect = (sel, idx) => pg.evaluate((sel, idx) => { const e = document.querySelectorAll(sel)[idx || 0]; if (!e) return null; const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(v => Math.round(v * 1.25)); }, sel, idx || 0);
  const textRect = (scope, re) => pg.evaluate((scope, re) => { const rx = new RegExp(re); for (const e of document.querySelectorAll(scope)) if (rx.test(e.textContent)) { const r = e.getBoundingClientRect(); if (r.width) return [r.left, r.top, r.right, r.bottom].map(v => Math.round(v * 1.25)); } return null; }, scope, re);
  const to = async (sel, off) => { await pg.evaluate((sel, off) => { const e = document.querySelector(sel); window.scrollTo(0, e.getBoundingClientRect().top + window.scrollY - off); }, sel, off == null ? 70 : off); await new Promise(r => setTimeout(r, 900)); };
  const shot = async (name, f, boxes) => { await pg.screenshot({ path: path.join(BOOK, name + '.png') }); say('§BOOK_SHOT name=' + name + ' ' + JSON.stringify(f)); say('§BOOK_BOXES name=' + name + ' ' + JSON.stringify(boxes)); const miss = Object.entries(boxes).filter(([, b]) => !b).map(([k]) => k); if (miss.length) say('§BOOK_BOX_MISSING name=' + name + ' ' + miss.join(',')); };
  // f1: the cover and the Contents
  await shot('cover', { title: facts.title }, { doc: await rect('.uat-cover') });
  await to('#contents', 70);
  const unitLink = async n => textRect('.uat-toc > ul > li > a', '^Unit ' + n + '\\.');
  await shot('contents', { units: facts.units, exercises: facts.exercises }, { u1: await unitLink(1) });
  for (const n of [2, 3]) { await pg.evaluate(n => { const a = [...document.querySelectorAll('.uat-toc > ul > li > a')].find(x => x.textContent.startsWith('Unit ' + n + '.')); window.scrollTo(0, a.getBoundingClientRect().top + window.scrollY - 180); }, n); await new Promise(r => setTimeout(r, 900)); await shot('contents' + n, { unit: n }, { u: await unitLink(n) }); }
  // f2: exercise 3.2, the step that makes the contract go red
  await to('#ex-3-2', 70);
  await shot('ex_head', { heading: await pg.evaluate(() => document.querySelector('#ex-3-2').textContent.replace('¶', '').trim()) }, { head: await rect('#ex-3-2') });
  await pg.evaluate(() => { let e = document.querySelector('#ex-3-2'); while (e && !(e.querySelector && (e.matches('table.lab-steps') || e.querySelector('table.lab-steps')))) e = e.nextElementSibling; const t = e.matches('table.lab-steps') ? e : e.querySelector('table.lab-steps'); t.id = 'film-steps'; [...t.querySelectorAll('tr')][4].id = 'film-step'; });
  await to('#film-step', 90);
  const redIn = await pg.evaluate(async () => { const img = document.querySelector('#film-step img'); await img.decode(); const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight; const g = c.getContext('2d'); g.drawImage(img, 0, 0); const d = g.getImageData(0, 0, c.width, c.height).data; let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1, n = 0; for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) { const i = (y * c.width + x) * 4; if (d[i] > 170 && d[i + 1] < 60 && d[i + 2] < 60) { n++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
    const r = img.getBoundingClientRect(), s = Math.min(r.width / c.width, r.height / c.height); return { n, box: n ? [(r.left + x0 * s) * 1.25, (r.top + y0 * s) * 1.25, (r.left + x1 * s) * 1.25, (r.top + y1 * s) * 1.25].map(Math.round) : null }; });
  await shot('ex_step', { step: await pg.evaluate(() => document.querySelector('#film-step .lab-n').textContent.trim()), red_pixels: redIn.n }, { tick: await rect('#film-step .lab-box'), stepbox: await rect('#film-step td.lab-step'), typed: await rect('#film-step pre.lab-type'), see: await rect('#film-step .lab-see'), pic: await rect('#film-step td.lab-pic img'), red: redIn.box, note: await rect('#film-step .lab-note') });
  // f4: the progress sheet and the answer key
  await to('#progress', 70);
  await shot('sheet', { rows: await pg.evaluate(() => document.querySelectorAll('.uat-sheet table tbody tr').length) }, { sheet: await rect('.uat-sheet table') });
  await to('#appx-a', 70);
  await shot('answers', { heading: await pg.evaluate(() => document.querySelector('#appx-a').textContent.replace('¶', '').trim()) }, { head: await rect('#appx-a') });
  await br.close();
  const pdf = await get(PDF); const pf = path.join(BOOK, 'book.pdf'); fs.writeFileSync(pf, pdf.body);
  cp.execFileSync('pdftoppm', ['-png', '-r', '110', '-f', '1', '-l', '1', '-singlefile', pf, path.join(BOOK, 'pdf_p1')]);
  const pages = +((/Pages:\s+(\d+)/.exec(cp.execFileSync('pdfinfo', [pf], { encoding: 'utf8' })) || [])[1]);
  say('§BOOK_PDF url=' + PDF + ' http=' + pdf.http + ' bytes=' + pdf.body.length + ' pages=' + pages);
  fs.unlinkSync(pf);
  say('§BOOK_DONE');
})().catch(e => { say('§BOOK_FAIL ' + (e && e.stack || e)); process.exit(1); });
