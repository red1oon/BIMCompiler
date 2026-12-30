#!/usr/bin/env node
// ⚠ DO NOT REMOVE — Civil Works SEQUEL film recorder ("Civil Works Project - ERP setup"; spec prompts/FILM_CIVILWORKS_ERP_LIBERO.md §12 + §13). READ <out>/rec_seq.log after
//   every run: §SEQ_BEAT (time in the clip) and §SEQ_FACT lines are the evidence and the cut list; a beat whose fact is absent prints INCONCLUSIVE and is not voiced. Exit code is not evidence.
// DRY=1 (default): headless, no screencast - drives every window on the sequel film DB and prints the facts (STILLS=<dir> adds a 1920x1080 still per beat).
// DRY=0: ONE continuous cursor-led screencast (CDP, software GL, no GPU) -> <out>/seq.mp4. The owner gave the go for the recorder 2026-12-19.
// Data: the sequel DB built by seq_build.js (private: model quantities) at ~/Projects/SYSNOVA/CivilWorksSequel.db; it is served in place of the seed and loaded in the
//   browser's memory - the file is never written. Names: "Civil Works" only.
// Run: [FILM_DB=<db>] [ERP_REPO=<bim-ootb tree>] [DRY=0] [STILLS=<dir>] [MENU=1] node scripts/film_cw/sequel/rec_seq.js <outDir>
'use strict';
const path = require('path'), fs = require('fs'), http = require('http'), os = require('os'), { execFileSync } = require('child_process');
const HOME = os.homedir();
const { chromium } = require(process.env.PW || path.join(HOME, 'bim-ootb/tests/node_modules/playwright'));
const REPO = process.env.ERP_REPO || path.join(HOME, 'bim-ootb');
const FILM_DB = process.env.FILM_DB || path.join(HOME, 'Projects/SYSNOVA/CivilWorksSequel.db');
const DRY = process.env.DRY !== '0', MENU = process.env.MENU === '1';
const STILLS = process.env.STILLS ? path.resolve(process.env.STILLS) : null; if (STILLS) fs.mkdirSync(STILLS, { recursive: true });
const OUT = path.resolve(process.argv[2] || 'rec_seq_out'); fs.mkdirSync(OUT, { recursive: true });
const LOG = []; const say = (s) => { LOG.push(s); console.log(s); fs.writeFileSync(path.join(OUT, 'rec_seq.log'), LOG.join('\n') + '\n'); };
let judged = 0, inconclusive = 0;
const FACT = (beat, s) => { judged++; say('§SEQ_FACT ' + beat + ' ' + String(s).replace(/\s+/g, ' ').slice(0, 500)); };
const NO = (beat, why) => { inconclusive++; say('§SEQ_FACT ' + beat + ' INCONCLUSIVE ' + String(why).slice(0, 300)); };
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.db': 'application/octet-stream', '.png': 'image/png', '.jpg': 'image/jpeg', '.css': 'text/css', '.wasm': 'application/wasm', '.svg': 'image/svg+xml', '.sql': 'text/plain' };
const SEED = 'CivilWorksSequel.db';
const server = http.createServer((req, res) => {
  const p = decodeURIComponent(req.url.split('?')[0]);
  const fp = p === '/erp/' + SEED ? FILM_DB : path.join(REPO, p);
  fs.stat(fp, (e, st) => { if (/logo/i.test(p)) say('§SEQ_HTTP ' + p + ' -> ' + ((e || st.isDirectory()) ? 404 : 200));   // the logo the ERP page asks for (ZK_LOGO_*): 200 or 404, on the record
    if (e || st.isDirectory()) { res.writeHead(404); res.end('404 ' + p); return; } res.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream', 'Content-Length': st.size }); fs.createReadStream(fp).pipe(res); });
});
const CURSOR = `(() => { const go = () => { if (document.getElementById('__fc')) return;
  const c = document.createElement('div'); c.id = '__fc';
  c.style.cssText = 'position:fixed;left:-40px;top:-40px;width:26px;height:26px;margin:-3px 0 0 -3px;z-index:2147483647;pointer-events:none;' +
    'background:url("data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2226%22 height=%2226%22><path d=%22M3 2 L3 20 L8 15.5 L11.5 23 L14.3 21.8 L11 14.5 L18 14.5 Z%22 fill=%22white%22 stroke=%22black%22 stroke-width=%221.6%22/></svg>") no-repeat;';
  document.documentElement.appendChild(c);
  addEventListener('mousemove', (e) => { c.style.left = e.clientX + 'px'; c.style.top = e.clientY + 'px'; }, true); };
  if (document.documentElement) go(); else addEventListener('DOMContentLoaded', go); })();`;
function caster(ctx) {
  const frames = []; let T0 = null, cdp = null; const dir = path.join(OUT, 'seq_frames');
  if (!DRY) { fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true }); }
  return {
    async on(p) { if (DRY) { T0 = Date.now() / 1000; return; }
      if (cdp) await cdp.send('Page.stopScreencast').catch(() => {});
      cdp = await ctx.newCDPSession(p); const me = cdp;
      me.on('Page.screencastFrame', (f) => { if (me !== cdp) return; const fn = path.join(dir, String(frames.length).padStart(6, '0') + '.jpg');
        fs.writeFileSync(fn, Buffer.from(f.data, 'base64')); frames.push({ fn, ts: f.metadata.timestamp }); if (T0 === null) T0 = f.metadata.timestamp; me.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
      await me.send('Page.startScreencast', { format: 'jpeg', quality: 90, maxWidth: 1920, maxHeight: 1080, everyNthFrame: 1 }); },
    t() { return T0 === null ? 0 : Date.now() / 1000 - T0; },
    async stop() { if (DRY) return; if (cdp) await cdp.send('Page.stopScreencast').catch(() => {});
      const end = Date.now() / 1000, L = [];
      frames.forEach((f, i) => { const d = (i + 1 < frames.length ? frames[i + 1].ts : end) - f.ts; L.push(`file '${f.fn}'`, `duration ${Math.max(d, 0.001).toFixed(4)}`); });
      if (frames.length) L.push(`file '${frames[frames.length - 1].fn}'`);
      fs.writeFileSync(path.join(OUT, 'seq_frames.txt'), L.join('\n') + '\n');
      const mp4 = path.join(OUT, 'seq.mp4');
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(OUT, 'seq_frames.txt'), '-vf', 'fps=24,scale=1920:1080:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-crf', '17', mp4]);
      say('§SEQ_CLIP frames=' + frames.length + ' sec=' + (end - (T0 || end)).toFixed(2) + ' -> ' + mp4); }
  };
}
(async function main() {
  await new Promise((r) => server.listen(0, '127.0.0.1', r)); const base = 'http://127.0.0.1:' + server.address().port;
  say('§SEQ_START dry=' + DRY + ' db=' + path.basename(FILM_DB) + ' size=' + fs.statSync(FILM_DB).size + ' repo=' + REPO);
  const browser = await chromium.launch({ headless: true, args: ['--use-gl=swiftshader', '--disable-gpu'] });
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 810 }, deviceScaleFactor: 4 / 3 }); await ctx.addInitScript(CURSOR);
  const page = await ctx.newPage(); const PL = []; page.on('console', (m) => PL.push(m.text())); page.on('pageerror', (e) => PL.push('PAGEERR ' + e));
  const cast = caster(ctx);
  const hold = (ms) => page.waitForTimeout(DRY ? Math.min(ms, 400) : ms);
  const beat = (id, note) => say('§SEQ_BEAT id=' + id + ' t=' + cast.t().toFixed(2) + (note ? ' ' + note : ''));
  const last = (n, re) => PL.slice(n).filter((l) => re.test(l)).pop() || '';
  async function glideTo(sel) { const loc = page.locator(sel).first(); await loc.scrollIntoViewIfNeeded().catch(() => {}); const b = await loc.boundingBox(); if (!b) throw new Error('no box for ' + sel); await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: DRY ? 2 : 24 }); return b; }
  async function hclick(sel) { await glideTo(sel); await hold(220); await page.mouse.down(); await page.waitForTimeout(70); await page.mouse.up(); await hold(380); }
  async function shot(name) { if (STILLS) await page.screenshot({ path: path.join(STILLS, name + '.png') }); }
  const sql = (s) => page.evaluate((x) => window.__crud.withModelTrx((f) => f(x)), s);
  const status = () => page.$eval('#idmp-status', (e) => e.innerText).catch(() => '');
  async function loginAs(client, user) {
    await hclick("#idmp-login-clients .idmp-login-user:has(.nm:text-is('" + client + "'))"); await page.waitForSelector('#idmp-login-step1:visible');
    await hclick("#idmp-login-users .idmp-login-user:has(.nm:text-is('" + user + "'))"); await page.waitForSelector('#idmp-login-step2:visible'); await hclick('#idmp-login-ok');
    await page.waitForFunction(() => document.querySelector('#idmp-tree') && document.querySelector('#idmp-tree').children.length > 0, null, { timeout: 30000 }); await hold(800);
  }
  const toLogin = async () => { await page.evaluate(() => window.PluginRelease && window.PluginRelease.close()); await page.click('#idmp-switch-btn'); await page.waitForSelector('#idmp-login-clients .idmp-login-user', { timeout: 15000 }); await page.waitForTimeout(600); };
  async function openMenu(id) {   // open each closed folder on the way, then the leaf (data-menu-id)
    const chain = await page.evaluate((i) => { const leaf = document.querySelector('#idmp-tree .idmp-row.leaf[data-menu-id="' + i + '"]'); if (!leaf) return null; const out = []; let n = leaf.parentElement.parentElement;
      while (n && n.id !== 'idmp-tree') { if (n.classList.contains('idmp-node')) out.unshift(n.querySelector(':scope > .idmp-row').getAttribute('data-menu-id')); n = n.parentElement; } return out; }, id);
    if (!chain) return false;
    for (const f of chain) { const open = await page.evaluate((i) => { const r = document.querySelector('#idmp-tree .idmp-row[data-menu-id="' + i + '"]'); return r && r.parentElement.classList.contains('open'); }, f); if (!open) await hclick('#idmp-tree .idmp-row[data-menu-id="' + f + '"]'); }
    await page.locator('#idmp-tree .idmp-row.leaf[data-menu-id="' + id + '"]').scrollIntoViewIfNeeded(); await hclick('#idmp-tree .idmp-row.leaf[data-menu-id="' + id + '"]');
    await page.waitForSelector('#idmp-toolbar [data-tb="new"]', { timeout: 20000 }); await hold(1200); return true;
  }
  try {
    await page.goto(base + '/erp/idempiere.html?seed=' + SEED, { waitUntil: 'networkidle', timeout: 120000 });
    await page.waitForFunction(() => document.querySelector('#idmp-login-clients') && document.querySelector('#idmp-login-clients').children.length > 0, null, { timeout: 90000 });
    say('§SEQ_LOADED clients=' + JSON.stringify(await page.$$eval('#idmp-login-clients .idmp-login-user .nm', (e) => e.map((x) => x.textContent.trim()))));
    // off camera: System installs + starts Libero (Plugins & Releases), as film 1 b8 did
    await loginAs('System', 'System');
    await page.evaluate(() => window.PluginRelease.open()); await page.waitForSelector('#pr-osgi table.oc-t', { timeout: 10000 });
    await page.click('#pr-osgi [data-oc-installtoggle]'); await page.waitForSelector('#pr-osgi [data-oc-url]');
    const nI = PL.length; await page.fill('#pr-osgi [data-oc-url]', 'plugins/libero_manufacturing.mjs'); await page.click('#pr-osgi [data-oc-doinstall]');
    for (let i = 0; i < 80 && !last(nI, /§PLUGIN-START/); i++) await page.waitForTimeout(250);
    say('§SEQ_OFFCAMERA libero ' + (last(nI, /§PLUGIN-START|§PLUGIN-INSTALL/) || 'no §PLUGIN-START line').slice(0, 200));
    await toLogin(); await cast.on(page); await loginAs('Civil Works', 'cwadmin');
    if (MENU) { const m = await page.$$eval('#idmp-tree .idmp-row', (e) => e.map((x) => x.getAttribute('data-menu-id') + ':' + (x.classList.contains('leaf') ? '' : '+') + x.querySelector('.nm').textContent.trim()));
      say('§SEQ_MENU n=' + m.length + ' ' + m.filter((x) => /Plan|Workflow|Manufactur|Resource|Price|Bill of|Product|Project|Order|Receipt|Collector|Cost/.test(x)).join(' ; ')); }
    if (!MENU) await require(process.env.BEATS_FILE || './rec_seq_beats.js')({ page, PL, FACT, NO, say, hold, beat, hclick, glideTo, shot, sql, status, openMenu, last, cast, ctx, loginAs, toLogin, STILLS, DRY });   // cast/ctx/loginAs/toLogin: the plan film's beats follow a second page (rec_plan4d_beats.js)
  } catch (e) { say('§SEQ_ERR ' + (e && e.stack || e).toString().slice(0, 600)); }
  finally {
    await cast.stop().catch((e) => say('§SEQ_ERR stitch ' + e.message));
    say('§SEQ_PAGEERRORS n=' + PL.filter((l) => /^PAGEERR/.test(l)).length + ' ' + PL.filter((l) => /^PAGEERR/.test(l)).slice(0, 3).join(' | ').slice(0, 400));
    say('§SEQ_VERDICT ' + (judged === 0 ? 'INCONCLUSIVE' : inconclusive ? 'PARTIAL' : 'COMPLETE') + ' facts=' + judged + ' inconclusive=' + inconclusive + ' dry=' + DRY);
    await browser.close(); server.close();
  }
})();
