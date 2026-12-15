#!/usr/bin/env node
// ⚠ DO NOT REMOVE — scope: §RVT-WASM-MEM (prompts/MODELLER_MASTER.md). Read the log after every run.
// Measures what ONE browser tab needs to read a .rvt with the reader's WebAssembly build: wasm linear memory per step
// (it never shrinks, so the last value is the high-water mark) and the renderer process's peak RSS sampled from /proc.
// Private files are served on 127.0.0.1 only and never leave the machine.
// usage: node wasm_mem.mjs PKG_DIR OUT_DIR file1.rvt[::native1.ifc] [file2.rvt[::native2.ifc] ...]
//   native.ifc = rvt-ifc's output for the same file: the entity-type histograms must be equal (§RVT_WASM_PARITY)
//   PKG_DIR = wasm-bindgen --target web output (rvt.js + rvt_bg.wasm); PW = path to playwright (default: bim-ootb/tests)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const [pkgDir, outDir, ...files] = process.argv.slice(2);
if (!pkgDir || !outDir || !files.length) { console.log('§RVT_WASM_MEM INCONCLUSIVE no files given'); process.exit(2); }
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PW || path.join(process.env.HOME, 'bim-ootb/tests/node_modules/playwright'));
fs.mkdirSync(outDir, { recursive: true });

const PAGE = `<!doctype html><meta charset=utf-8><script>
const w = new Worker('/worker.js', { type: 'module' });
window.__done = new Promise(res => { w.onmessage = e => { console.log(JSON.stringify(e.data)); if (e.data.end) res(e.data); }; });
</script>`;
const WORKER = `import init, * as rvt from '/pkg/rvt.js';
const t0 = performance.now(); let wasm;
const post = (o) => postMessage(Object.assign({ wasm_mb: wasm ? Math.round(wasm.memory.buffer.byteLength / 1048576) : 0,
  secs: +((performance.now() - t0) / 1000).toFixed(2) }, o));
try {
  wasm = await init('/pkg/rvt_bg.wasm'); post({ step: 'init' });
  const buf = new Uint8Array(await (await fetch('/file')).arrayBuffer()); post({ step: 'fetched', bytes: buf.length });
  const r = rvt.openRvtBytesWithDiagnosticsMode(buf, 'scaffold'); post({ step: 'open' });
  const ifc = rvt.modelToIfcStep(r.model); post({ step: 'ifc', ifc_bytes: ifc.length });
  const hist = {}; let products = 0;
  for (const m of ifc.matchAll(/^#\\d+\\s*=\\s*(IFC[A-Z0-9]+)\\(/gm)) { hist[m[1]] = (hist[m[1]] || 0) + 1; }
  post({ step: 'hist', hist });
  post({ step: 'done', end: true });
} catch (e) { post({ step: 'fail', error: String(e && e.message || e).slice(0, 400), end: true }); }`;

function rendererRss(rootPid) {
  // highest RSS among this browser's renderer processes (the page + its worker live in one renderer)
  let best = 0;
  for (const d of fs.readdirSync('/proc')) {
    if (!/^\d+$/.test(d)) continue;
    try {
      const st = fs.readFileSync(`/proc/${d}/status`, 'utf8');
      const ppid = +(/PPid:\s+(\d+)/.exec(st) || [])[1];
      const cmd = fs.readFileSync(`/proc/${d}/cmdline`, 'utf8');
      if (!cmd.includes('--type=renderer')) continue;
      // walk up to the browser root
      let p = ppid, hops = 0, ok = false;
      while (p > 1 && hops++ < 6) { if (p === rootPid) { ok = true; break; } p = +(/PPid:\s+(\d+)/.exec(fs.readFileSync(`/proc/${p}/status`, 'utf8')) || [])[1]; }
      if (!ok) continue;
      best = Math.max(best, +(/VmRSS:\s+(\d+)/.exec(st) || [0, 0])[1]);
    } catch { /* process ended */ }
  }
  return Math.round(best / 1024);
}

function histOf(text) { const h = {}; for (const m of text.matchAll(/^#\d+\s*=\s*(IFC[A-Z0-9]+)\(/gm)) h[m[1]] = (h[m[1]] || 0) + 1; return h; }

for (const arg of files) {
  const [f, nativeIfc] = arg.split('::');
  const size = fs.statSync(f).size;
  const server = http.createServer((q, s) => {
    const u = q.url.split('?')[0];
    if (u === '/') { s.writeHead(200, { 'content-type': 'text/html' }); return s.end(PAGE); }
    if (u === '/worker.js') { s.writeHead(200, { 'content-type': 'text/javascript' }); return s.end(WORKER); }
    if (u === '/file') { s.writeHead(200, { 'content-type': 'application/octet-stream', 'content-length': size }); return fs.createReadStream(f).pipe(s); }
    if (u.startsWith('/pkg/')) {
      const p = path.join(pkgDir, path.basename(u));
      if (!fs.existsSync(p)) { s.writeHead(404); return s.end(); }
      s.writeHead(200, { 'content-type': p.endsWith('.wasm') ? 'application/wasm' : 'text/javascript' });
      return fs.createReadStream(p).pipe(s);
    }
    s.writeHead(404); s.end();
  });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const port = server.address().port;
  // launchServer, not launch: only a BrowserServer exposes the browser's pid, which the RSS sampler needs
  const server2 = await chromium.launchServer({ headless: true, args: ['--disable-gpu'] });
  const rootPid = server2.process().pid;
  const browser = await chromium.connect(server2.wsEndpoint());
  let peak = 0;
  const timer = setInterval(() => { peak = Math.max(peak, rendererRss(rootPid)); }, 200);
  const page = await browser.newPage();
  const lines = [];
  page.on('console', m => { try { lines.push(JSON.parse(m.text())); } catch { /* not ours */ } });
  page.on('crash', () => lines.push({ step: 'fail', error: 'renderer crashed (out of memory?)', end: true }));
  const tag = `file_mb=${(size / 1048576).toFixed(0)}`;
  try {
    await page.goto(`http://127.0.0.1:${port}/`);
    await Promise.race([page.evaluate(() => window.__done), new Promise(r => setTimeout(r, 1800e3))]);
  } catch (e) { lines.push({ step: 'fail', error: String(e.message).slice(0, 300), end: true }); }
  clearInterval(timer); peak = Math.max(peak, rendererRss(rootPid));
  for (const l of lines) {
    if (l.step === 'fail') console.log(`§RVT_WASM_FAIL ${tag} wasm_mb=${l.wasm_mb ?? '?'} secs=${l.secs ?? '?'} error=${JSON.stringify(l.error)}`);
    else if (l.step !== 'hist') console.log(`§RVT_WASM_MEM ${tag} step=${l.step} wasm_mb=${l.wasm_mb} secs=${l.secs}${l.ifc_bytes ? ' ifc_bytes=' + l.ifc_bytes : ''}${l.products != null ? ' products=' + l.products : ''}`);
  }
  const last = lines[lines.length - 1] || {};
  const h = (lines.find(l => l.step === 'hist') || {}).hist;
  if (h && nativeIfc) {
    const n = histOf(fs.readFileSync(nativeIfc, 'utf8'));
    const keys = [...new Set([...Object.keys(h), ...Object.keys(n)])].filter(k => k !== 'IFCOWNERHISTORY');
    const diff = keys.filter(k => (h[k] || 0) !== (n[k] || 0)).map(k => `${k}:${h[k] || 0}vs${n[k] || 0}`);
    const tot = o => keys.reduce((a, k) => a + (o[k] || 0), 0);
    console.log(`§RVT_WASM_PARITY ${tag} entities_wasm=${tot(h)} entities_native=${tot(n)} types=${keys.length} differing=${diff.length}${diff.length ? ' [' + diff.slice(0, 12).join(' ') + ']' : ''} → ${diff.length ? 'DIFFERENT' : 'EQUAL'}`);
  } else console.log(`§RVT_WASM_PARITY ${tag} INCONCLUSIVE (${h ? 'no native IFC given' : 'no WASM output'})`);
  console.log(`§RVT_WASM_MEM ${tag} peak_rss_mb=${peak} result=${last.step === 'done' ? 'OK' : 'FAIL'} file=${path.basename(f)}`);
  fs.writeFileSync(path.join(outDir, path.basename(f) + '.wasm.json'), JSON.stringify({ size, peak_rss_mb: peak, lines }, null, 1));
  await browser.close(); await server2.close(); server.closeAllConnections(); server.close();
  if (!peak) console.log(`§RVT_WASM_MEM ${tag} RSS sampler found no renderer → peak_rss INCONCLUSIVE`);
}
process.exit(0);   // nothing else may keep the loop alive (keep-alive sockets)
