#!/usr/bin/env node
// # ⚠ DO NOT REMOVE — SPEC (W-DICT-SAVE-PAGE): prompts/JASAD_ROADMAP.md, STATUS — G2b, B3 ("the real page"). Read the log after every run: the exit code is not evidence.
// ISSUE THIS PROVES OR DISPROVES: "the Modeller's saves go through the dictionary save" was proved statement by statement in node (W-DICT-SAVE) and by the
//   ORDER of the page's tags, never by a page that saves. A page whose engine is missing, or a file that kept its own SQL, would pass both.
// WHAT: serves a bim-ootb tree, opens the REAL modeller/modeller.html headless (software GL, no GPU), and in the page:
//   P1 the engine is on the page (window.DictSave with its verbs) and so is the op-log (window.KernelOps)
//   P2 two ops committed through KernelOps.commitOp are read back by plain SQL with the values given (the independent side: a SELECT, not the engine)
//   P3 those saves went THROUGH the engine: a counter put on DictSave.insert / update sees 2 inserts, and the seal's updates (one per op)
//   P4 the sealed chain verifies; RED: one row changed behind the log's back makes verifyChain say not ok, at that row
//   P5 the IFC-open worker holds the engine and SourceShape (asked inside the worker)
//   P6 (G2b B3b, bim-ootb #4293) THE WORKER OPENS A REAL IFC: the tree's own IFC/Duplex_ARC.ifc is posted to the IFC-open worker as the page posts a dropped file; a counter put on
//      the worker's DictSave.prepare names the tables whose statements came from the engine; the database the worker returns is opened in the page and counted by plain SQL.
//      Judged: the worker answers 'done', the rows it kept are in elements_meta, and the extractor's own tables (elements_meta, element_transforms, project_metadata …, 15 or more)
//      were prepared THROUGH the engine. On a tree before B3b only source_shape.js prepares through it (2 tables): P6 FAILS there, which is its red control.
//   INCONCLUSIVE when the page never got ready (nothing judged). Nothing is written outside the page's own memory.
// RUN (one at a time, never beside a bake or GPU work):
//   env -u DBUS_SESSION_BUS_ADDRESS node scripts/code_arch/dict_save_page_probe.js <bim-ootb root> [--chrome <path>] < /dev/null > logs/dict_save_page.log 2>&1
//   the same on the DEPLOYED site (after a merge): … dict_save_page_probe.js https://<host>/<site base>     (a visitor's load: nothing is written anywhere but the page's own memory)
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const LIVE = /^https?:\/\//.test(process.argv[2] || '') ? process.argv[2].replace(/\/+$/, '') : null;   // a deployed site instead of a tree: the same page, served by its own host (read-only: a visitor's load)
const ROOT = LIVE || path.resolve(process.argv[2] || ''), ci = process.argv.indexOf('--chrome');
const say = s => console.log(s);
if (!LIVE && !fs.existsSync(path.join(ROOT, 'modeller', 'modeller.html'))) { say('usage: dict_save_page_probe.js <bim-ootb root | https://… site base>'); process.exit(2); }
let puppeteer; try { puppeteer = require(path.join(__dirname, '..', '..', 'node_modules', 'puppeteer')); } catch (e) { try { puppeteer = require('puppeteer'); } catch (e2) { say('§DICT_SAVE_PAGE verdict=INCONCLUSIVE reason="puppeteer is not installed"'); process.exit(2); } }
const pw = path.join(os.homedir(), '.cache', 'ms-playwright');
const chrome = ci > 0 ? process.argv[ci + 1] : process.env.PUPPETEER_EXECUTABLE_PATH || (fs.existsSync(pw) ? fs.readdirSync(pw).filter(d => /^chromium-\d+$/.test(d)).sort().map(d => path.join(pw, d, 'chrome-linux64', 'chrome')).filter(fs.existsSync).pop() : undefined);
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.wasm': 'application/wasm', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png' };
const server = http.createServer((q, r) => { const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!p.startsWith(ROOT)) { r.writeHead(403); return r.end(); }
  fs.readFile(p, (e, b) => { if (e) { r.writeHead(404); return r.end('404'); } r.writeHead(200, { 'Content-Type': MIME[path.extname(p)] || 'application/octet-stream' }); r.end(b); }); });
let fail = 0, judged = 0; const res = {};
const check = (k, rule, ok, info) => { judged++; if (!ok) fail++; res[k] = ok ? 'Y' : 'N'; say('  ' + (ok ? 'PASS ' : 'FAIL ') + k + ' ' + rule + (info !== undefined ? '  [' + String(info).slice(0, 320) + ']' : '')); };

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r)); const port = server.address().port, BASE = LIVE || 'http://127.0.0.1:' + port;
  const br = await puppeteer.launch({ headless: 'new', executablePath: chrome, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const errors = []; let verdict = 'INCONCLUSIVE';
  try {
    const pg = await br.newPage();
    pg.on('pageerror', e => errors.push(String(e).slice(0, 200)));
    await pg.goto(BASE + '/modeller/modeller.html', { waitUntil: 'load', timeout: 120000 });
    const ready = await pg.waitForFunction('!!(window.KernelOps && window.initSqlJs)', { timeout: 60000 }).then(() => true, () => false);
    say('§DICT_SAVE_PAGE_START root=' + ROOT + ' head=' + (LIVE ? await pg.evaluate(() => fetch(new URL('../erp/version.json', location.href)).then(r => r.json()).then(j => j.sha + ' pr=' + j.pr, () => '?')) : fs.existsSync(path.join(ROOT, '.git')) ? require('child_process').execFileSync('git', ['-C', ROOT, 'rev-parse', '--short=9', 'HEAD'], { encoding: 'utf8' }).trim() : '?') + ' page_ready=' + (ready ? 'Y' : 'N') + ' chrome=' + (chrome ? path.basename(path.dirname(path.dirname(chrome))) : 'bundled'));
    if (!ready) { say('  the page never showed KernelOps and initSqlJs: nothing judged'); }
    else {
      const r = await pg.evaluate(async () => {
        const out = { engine: typeof window.DictSave === 'object' && !!window.DictSave, verbs: window.DictSave ? (window.DictSave.VERBS || []).join(',') : '' };
        if (!out.engine) return out;
        const SQL = await window.initSqlJs({ locateFile: f => new URL('../common/lib/' + f, location.href).href }), db = new SQL.Database();
        const n = { insert: 0, update: 0, other: 0 }, D = window.DictSave, real = {};
        ['insert', 'update', 'insertIgnore', 'replace', 'remove'].forEach(v => { real[v] = D[v]; D[v] = function (d, table) { if (d === db && String(table).toLowerCase() === 'kernel_ops') { if (v in n) n[v]++; else n.other++; } return real[v].apply(D, arguments); }; });
        try {
          window.KernelOps.ensureTable(db);
          window.KernelOps.commitOp(db, 'PROBE_A', { a: 1, s: 'x' }, null, 'guid-1', 'uuid-probe-1', '2026-01-01T00:00:00.000Z');
          window.KernelOps.commitOp(db, 'PROBE_B', { b: 2 }, ['guid-1'], 'guid-2', 'uuid-probe-2', '2026-01-01T00:00:01.000Z');
          out.afterCommit = { insert: n.insert, update: n.update };
          out.seal = await window.KernelOps.sealChain(db); out.afterSeal = { insert: n.insert, update: n.update, other: n.other };
          out.rows = db.exec('SELECT op_uuid, op_type, parameters, input_guids, output_guid, timestamp, prev_hash IS NOT NULL, op_hash IS NOT NULL FROM kernel_ops ORDER BY id')[0].values;
          out.verify = await window.KernelOps.verifyChain(db);
          db.run("UPDATE kernel_ops SET parameters = '{\"a\":999}' WHERE op_uuid = 'uuid-probe-1'");   // behind the log's back: plain SQL, not the engine
          out.verifyTampered = await window.KernelOps.verifyChain(db);
        } catch (e) { out.threw = String(e && e.stack || e).slice(0, 300); }
        Object.keys(real).forEach(v => { D[v] = real[v]; });
        return out;
      });
      check('P1', 'the engine and the op-log are on the real page (verbs: ' + r.verbs + ')', r.engine && /insert/.test(r.verbs) && /update/.test(r.verbs));
      if (r.threw) { judged++; fail++; say('  FAIL the page threw while saving: ' + r.threw); }
      else if (r.engine) {
        const want = JSON.stringify([['uuid-probe-1', 'PROBE_A', '{"a":1,"s":"x"}', null, 'guid-1', '2026-01-01T00:00:00.000Z', 1, 1], ['uuid-probe-2', 'PROBE_B', '{"b":2}', '["guid-1"]', 'guid-2', '2026-01-01T00:00:01.000Z', 1, 1]]);
        check('P2', 'two committed ops are read back by plain SQL with the values given, and sealed', JSON.stringify(r.rows) === want, JSON.stringify(r.rows));
        check('P3', 'the saves went through the engine: 2 inserts at commit, 2 updates at the seal (counted on DictSave itself)', r.afterCommit.insert === 2 && r.afterSeal.update - r.afterCommit.update === 2 && r.seal && r.seal.sealed === 2, JSON.stringify({ commit: r.afterCommit, seal: r.afterSeal, sealed: r.seal && r.seal.sealed }));
        check('P4', 'the sealed chain verifies; red: a row changed behind the log makes it fail at that row', r.verify && r.verify.ok === true && r.verify.len === 2 && r.verifyTampered && r.verifyTampered.ok === false, JSON.stringify({ ok: r.verify, tampered: r.verifyTampered }));
      }
      // P5: the worker, asked inside itself
      const wp = new Promise(resolve => { const t = setTimeout(() => resolve(null), 30000); pg.once('workercreated', w => { clearTimeout(t); resolve(w); }); });
      await pg.evaluate(() => { window.__probeWorker = new Worker(new URL('ifc_open_worker.js', location.href).href); });
      const w = await wp; let inW = null;
      if (w) { for (let i = 0; i < 40 && !(inW && inW.engine && inW.shape); i++) { await new Promise(r2 => setTimeout(r2, 500)); inW = await w.evaluate(() => ({ engine: typeof self.DictSave === 'object' && !!self.DictSave, shape: typeof self.SourceShape === 'object' && !!self.SourceShape })).catch(() => inW); } }
      check('P5', 'the IFC-open worker holds the engine and SourceShape (asked inside the worker)', !!inW && inW.engine && inW.shape, JSON.stringify(inW));
      // P6: the worker opens a real IFC; its saves are counted on the worker's own DictSave.prepare
      const IFC = 'IFC/Duplex_ARC.ifc';
      if (w && inW && inW.engine && (LIVE || fs.existsSync(path.join(ROOT, IFC)))) {
        await w.evaluate(() => { self.__prep = []; const real = self.DictSave.prepare; self.DictSave.prepare = function (db, verb, table) { self.__prep.push(verb + ':' + table); return real.apply(self.DictSave, arguments); }; });
        const x = await pg.evaluate(async url => {
          const got = await fetch(new URL(url, location.href)); if (!got.ok) return { type: 'no-file', message: 'HTTP ' + got.status };
          const buf = await got.arrayBuffer(), wk = window.__probeWorker;
          const msg = await new Promise(resolve => { const t = setTimeout(() => resolve({ type: 'timeout' }), 240000); wk.onmessage = e => { clearTimeout(t); resolve(e.data); }; wk.onerror = e => { clearTimeout(t); resolve({ type: 'error', message: 'worker error: ' + (e && e.message) }); }; wk.postMessage({ bytes: buf, name: 'Duplex_ARC' }, [buf]); });
          if (msg.type !== 'done') return { type: msg.type, message: msg.message || '', logs: (msg.logs || []).slice(-3) };
          const SQL = await window.initSqlJs({ locateFile: f => new URL('../common/lib/' + f, location.href).href }), db = new SQL.Database(msg.bytes), n = t => { try { return db.exec('SELECT count(*) FROM ' + t)[0].values[0][0]; } catch (e) { return -1; } };
          const out = { type: 'done', total: msg.total, kept: msg.kept, bytes: msg.bytes.length, rows: { elements_meta: n('elements_meta'), element_transforms: n('element_transforms'), element_instances: n('element_instances'), component_geometries: n('component_geometries'), project_metadata: n('project_metadata'), spatial_structure: n('spatial_structure'), element_pset_common: n('element_pset_common') } };
          db.close(); return out;
        }, '../' + IFC);
        const prep = await w.evaluate(() => self.__prep).catch(() => []), tables = [...new Set(prep.map(p => p.split(':')[1]))];
        res.prep = prep.length; res.tables = tables.length;
        check('P6', 'the worker opens ' + IFC + ': it answers done, the kept rows are in elements_meta, and the extractor\'s tables were prepared through the engine (15 or more)',
          x.type === 'done' && x.kept > 0 && x.rows.elements_meta === x.kept && x.rows.project_metadata > 0 && tables.length >= 15 && ['elements_meta', 'element_transforms', 'project_metadata'].every(t => tables.includes(t)),
          JSON.stringify({ answer: x, prepares_through_engine: prep.length, tables: tables.length }));
      } else say('  P6 not run: ' + (LIVE || fs.existsSync(path.join(ROOT, IFC)) ? 'the worker has no engine' : 'the tree has no ' + IFC));
      await pg.evaluate(() => { try { window.__probeWorker.terminate(); } catch (e) { /* gone */ } });
      verdict = fail ? 'FAIL' : 'PASS';
    }
  } finally { await br.close(); server.close(); }
  errors.slice(0, 5).forEach(e => say('  page error: ' + e));
  say('§DICT_SAVE_PAGE page_engine=' + (res.P1 || '-') + ' rows_read_back=' + (res.P2 || '-') + ' through_engine=' + (res.P3 || '-') + ' chain_and_red=' + (res.P4 || '-') + ' worker_engine=' + (res.P5 || '-') + ' worker_opens_ifc=' + (res.P6 || 'not_run') + ' worker_prepares=' + (res.prep == null ? '-' : res.prep) + ' worker_tables=' + (res.tables == null ? '-' : res.tables) + ' page_errors=' + errors.length + ' judged=' + judged + ' failed=' + fail + ' verdict=' + verdict);
  process.exit(verdict === 'PASS' ? 0 : verdict === 'FAIL' ? 1 : 2);
})().catch(e => { say('§DICT_SAVE_PAGE verdict=FAIL crashed=' + JSON.stringify(String(e && e.stack || e).slice(0, 300))); process.exit(1); });
