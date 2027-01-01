#!/usr/bin/env node
// Copyright (c) 2025-2026 Redhuan D. Oon
// SPDX-License-Identifier: MIT
// ⚠ DO NOT REMOVE — W-PACK-DAYSHEET (bim-compiler prompts/datacentre_cabling.md §B7.12). READ THE LOG: each verdict is a §W_PACK_DAYSHEET line; the exit code is not the evidence.
// THE ISSUE: "the Work Order Day Sheet stands in the browser ERP only: a real iDempiere has no such menu item or report, and its Request does not show Start Plan".
// Proves on COPIES it makes and takes away itself (two databases of its own name, one copy of the plugin's test server); no existing database or server folder is written:
//   pack   — 2Pack_13.1.3 holds each row of bim-ootb's erp/ad_work_sheet_overlay.js, by table and UU, and no other.
//   pilot  — a copy of the pilot's database as it stands: before, nothing of it is there and the report is refused; the pack taken in alone, by legacy's own RUN_ApplyPackInFromFolder.sh (the way the pilot itself gets it);
//            then every row equals, column by column, the row our browser ERP boots; every role may run it; taken in again it changes nothing; the report of legacy's own ReportEngine = our generic report, cell by cell, on the same orders and Requests.
//   clean  — a site with nothing (copy of pilot_snap): the plugin's four packs come in at the start of the server; the same rows stand there.
// Red controls inside: one value of our side changed, the day left out on our side. The whole run red: DAYPACK_BREAK=nopack (the pack is not taken in, a site of today).
// Usage: node witness_pack_daysheet.js <work folder, made here and emptied at the end> <a bim-ootb tree of origin/main>      (postgres container up, nothing on :8098; NODE_PATH with sql.js)
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), J = JSON.stringify, W = path.resolve(process.argv[2] || ''), OOTB = path.resolve(process.argv[3] || ''), HERE = path.resolve(__dirname, '..'), REPO = path.resolve(HERE, '../..');
if (!process.argv[3] || fs.existsSync(W) || !fs.existsSync(path.join(OOTB, 'erp/ad_work_sheet_overlay.js'))) { console.error('usage: witness_pack_daysheet.js <a folder that does not exist yet> <a bim-ootb tree>'); process.exit(2); }
const ad = require(path.join(REPO, 'scripts/bridge/ad_client.js')), TOOL = require('./bimootb_daysheet_packout_poc.js'), BREAK = process.env.DAYPACK_BREAK || '', SRC = path.join(os.homedir(), 'idempiere-bimplugin/server'), SRV = path.join(W, 'server'), BASE = 'http://localhost:8098';
const DBS = { pilot: 'cab_day_pilot', clean: 'cab_day_clean' }, NEWV = TOOL.VERSION, VERS = ['13.1.0', '13.1.1', '13.1.2', NEWV], ZIP = v => path.join(HERE, 'META-INF/2Pack_' + v + '.zip'), made = [], AUDIT = ['created', 'createdby', 'updated', 'updatedby'];
let judged = 0, fails = 0, done = false; const say = s => process.stdout.write(s + '\n'), LOGS = []; console.log = console.warn = (...a) => { LOGS.push(a.join(' ')); };   // our ERP's own log; its line on the overlay is printed below
const ck = (id, ok, d) => { judged++; if (!ok) fails++; say(`§W_PACK_DAYSHEET ${ok ? 'PASS' : 'FAIL'} ${id} ${d}`); };
const sh = (c, a, o) => cp.execFileSync(c, a, Object.assign({ encoding: 'utf8', maxBuffer: 1 << 28 }, o)), pg = (db, sql) => sh('docker', ['exec', '-i', 'postgres', 'psql', '-U', 'postgres', '-d', db, '-qtA', '-v', 'ON_ERROR_STOP=1'], { input: (db === 'postgres' ? '' : 'set search_path=adempiere;\n') + sql }).trim(), rowsOf = (db, sql) => JSON.parse(pg(db, `select coalesce(json_agg(z),'[]') from (${sql}) z`));
const sleep = ms => new Promise(r => setTimeout(r, ms)), up = () => / [^ ]*:8098 /.test(sh('ss', ['-ltn']));
const P = TOOL.parts(path.join(OOTB, 'erp/ad_work_sheet_overlay.js')), TABLES = Object.keys(TOOL.count(P)), CUSTOM = ['ad_userdef_win', 'ad_userdef_tab', 'ad_userdef_field'], uuOf = t => t + '_uu', inUU = t => P.rows.filter(r => r.table === t).map(r => "'" + r.uu + "'").join();

// ── the copies and the server ──
function install(vers) {   // the tab bundle as build_bundle_poc.sh makes it (META-INF only, no Java), with the packs of these versions; none = no bundle
  const BI = path.join(SRV, 'configuration/org.eclipse.equinox.simpleconfigurator/bundles.info'), lines = fs.readFileSync(BI, 'utf8').split('\n').filter(l => l && !/^org\.idempiere\.bimootb/.test(l));
  if (vers.length) {
    const stamp = new Date().toISOString().replace(/\D/g, '').slice(0, 14), n = 'org.idempiere.bimootb_13.1.0.' + stamp, d = path.join(SRV, 'plugins', n, 'META-INF'); fs.mkdirSync(d, { recursive: true });
    fs.writeFileSync(path.join(d, 'MANIFEST.MF'), fs.readFileSync(path.join(HERE, 'META-INF/MANIFEST.MF'), 'utf8').replace('13.1.0.qualifier', '13.1.0.' + stamp)); vers.forEach(v => fs.copyFileSync(ZIP(v), path.join(d, '2Pack_' + v + '.zip'))); lines.push('org.idempiere.bimootb,13.1.0.' + stamp + ',plugins/' + n + '/,4,true');
  }
  fs.writeFileSync(BI, lines.join('\n') + '\n');
}
const useDb = db => ['idempiere.properties', 'idempiereEnv.properties', 'utils/myEnvironment.sh'].forEach(f => { const p = path.join(SRV, f); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replaceAll(SRC, SRV).replace(/idempiere_bimplugin|cab_day_\w+/g, db)); });
const ENV = Object.assign({}, process.env, { TELNET_PORT: '12698' }); delete ENV.IDEMPIERE_HOME;   // legacy's scripts go to $IDEMPIERE_HOME when it is set
let child = null;
async function start() { if (up()) throw new Error(':8098 is taken'); const log = fs.openSync(path.join(W, 'server.log'), 'a'); child = cp.spawn('sh', ['./idempiere-server.sh'], { cwd: SRV, detached: true, stdio: ['ignore', log, log], env: ENV }); const t = Date.now();
  for (let i = 0; i < 200; i++) { await sleep(3000); if (sh('sh', ['-c', `curl -s -o /dev/null -m 20 -w '%{http_code}' ${BASE}/webui/ || true`]).trim() === '200') { await sleep(10000); return Math.round((Date.now() - t) / 1000); } } throw new Error(':8098 did not answer'); }
async function stop() { if (!child) return; try { process.kill(-child.pid, 'SIGTERM'); } catch (e) { /* gone */ } child = null; for (let i = 0; i < 120 && up(); i++) await sleep(1000); if (up()) throw new Error(':8098 still listens'); await sleep(3000); }
function applyFolder(stamp) {   // legacy's own way for one pack and no plugin; a file name is taken in once, so a second time needs another name
  const d = path.join(W, 'packs_' + stamp); fs.mkdirSync(d); fs.copyFileSync(ZIP(NEWV), path.join(d, stamp + '_SYSTEM_bimootb-' + NEWV + '.zip'));
  const r = cp.spawnSync('bash', [path.join(SRV, 'utils/RUN_ApplyPackInFromFolder.sh'), d], { encoding: 'utf8', env: ENV, maxBuffer: 1 << 28 }), out = (r.stdout || '') + (r.stderr || ''); fs.appendFileSync(path.join(W, 'server.log'), out);
  return (/Apply PackIn from Folder - .*/.exec(out) || [''])[0] + ' | ' + ((/Process=PackInFolder[\s\S]*?Logs=[\s\S]*?(?=\n\s*\n|\nDone|$)/.exec(out) || ['no answer'])[0]).replace(/\s*\n\s*/g, ' · ').slice(0, 400);
}
const pkgs = db => pg(db, "select coalesce(string_agg(name||' '||coalesce(pk_version,'')||':'||pk_status, ', ' order by ad_package_imp_id),'none') from ad_package_imp where name like '%bimootb%'");
const counts = db => Object.fromEntries(pg(db, "select table_name||'='||(xpath('/row/c/text()', query_to_xml(format('select count(*) as c from adempiere.%I', table_name), false, true, '')))[1]::text from information_schema.tables where table_schema='adempiere' and table_type='BASE TABLE'").split('\n').map(l => l.split('=')));
const grown = (a, b) => Object.keys(b).filter(t => a[t] !== b[t]).sort().map(t => t + ' ' + a[t] + '→' + b[t]);

// ── the rows, on both sides ──
const there = db => { const o = {}; TABLES.forEach(t => { o[t] = Number(pg(db, `select count(*) from ${t} where ${uuOf(t)}::text in (${inUU(t)})`)); }); CUSTOM.forEach(t => { o[t] = Number(pg(db, `select count(*) from ${t} where ${t}_id > 990100000 and ${t}_id = 990100000 + ad_client_id`)); });
  o.view = Number(pg(db, "select count(*) from information_schema.views where table_schema='adempiere' and table_name='rv_worksheet'")); o.menu = Number(pg(db, "select count(*) from ad_menu where name='Work Order Day Sheet'")); o.window232 = Number(pg(db, 'select count(*) from ad_userdef_win where ad_window_id=232')); return o; };
const legacyRows = db => { const o = {}; TABLES.forEach(t => rowsOf(db, `select * from ${t} where ${uuOf(t)}::text in (${inUU(t)})`).forEach(r => { o[t + ' ' + r[uuOf(t)]] = r; })); CUSTOM.forEach(t => rowsOf(db, `select * from ${t} where ${t}_id = 990100011`).forEach(r => { o[t + ' ' + r[uuOf(t)]] = r; })); return o; };
const val = v => v == null || v === '' ? null : typeof v === 'number' ? v : /^-?\d+(\.\d+)?$/.test(String(v)) ? Number(v) : String(v);
function differ(ours, theirs) { const out = []; let cells = 0; Object.keys(ours).forEach(k => { const a = ours[k], b = theirs[k]; if (!b) { out.push(k + ' is not there'); return; }
  Object.keys(a).filter(c => !AUDIT.includes(c)).forEach(c => { cells++; if (!(c in b)) { if (val(a[c]) != null) out.push(k + ' ' + c + ': no such column there, ours ' + J(a[c])); } else if (val(a[c]) !== val(b[c])) out.push(k + ' ' + c + ': ours ' + J(a[c]) + ' there ' + J(b[c])); }); }); return { out, cells }; }
const brief = d => { const by = {}; d.out.forEach(x => { const k = x.replace(/ [0-9a-f-]{36}/, ''); by[k] = (by[k] || 0) + 1; }); return J(by).slice(0, 1500); };

// ── the same orders and Requests on both sides: two contractors, two days ──
const D1 = '2027-02-01', V1 = 114, V2 = 121, req = (n, line, bp, day, who) => `insert into r_request (r_request_id,ad_client_id,ad_org_id,createdby,updatedby,documentno,r_requesttype_id,priority,duetype,summary,salesrep_id,confidentialtypeentry,ad_table_id,record_id,c_bpartner_id,datestartplan,ad_user_id) values (${990200 + n},11,11,100,100,'DAYPACK${n}',101,'5','7','witness',100,'C',260,${line},${bp},'${day}',${who});`;
const FIXTURE = `update c_orderline set description='tag '||line where c_order_id in (104,106,200002); update c_orderline set qtydelivered=5 where c_orderline_id=106; update c_orderline set qtydelivered=0 where c_orderline_id in (107,109); update c_order set c_project_id=100 where c_order_id=200002;` +
  req(1, 105, V1, D1, 103) + req(2, 106, V1, D1 + ' 13:30:00', 'null') + req(3, 108, V1, D1, 101) + req(4, 200003, V1, D1, 103) + req(5, 200003, V1, D1 + ' 08:00:00', 102) + req(6, 110, V1, '2027-02-02', 103) + req(7, 121, V2, D1, 103) + req(8, 122, V2, D1, 103);
const SHARED = { c_order: "select * from c_order where issotrx='N'", c_orderline: "select l.* from c_orderline l join c_order o using(c_order_id) where o.issotrx='N'", r_request: 'select * from r_request', ad_user: 'select * from ad_user', c_bpartner: 'select * from c_bpartner', c_project: 'select * from c_project', m_product: 'select * from m_product', c_uom: 'select * from c_uom' };

const cfg = { base: BASE, login: { user: 'GardenAdmin', pass: 'GardenAdmin', lang: 'en_US', ClientID: 11, RoleID: 102, OrgID: 11, WarehouseID: 103, stage: 0 } };
async function legacyReport(bp, day) {   // as scripts/bridge/report_bridge.js asks: legacy's ReportEngine answers an HTML table
  const r = await fetch(BASE + '/ADInterface/services/rest/model_adservice/run_process', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, signal: AbortSignal.timeout(120000), body: J({ ModelRunProcessRequest: { ModelRunProcess: { serviceType: 'Bridge_Report', '@AD_Process_ID': TOOL.ID, '@AD_Menu_ID': 0, '@AD_Record_ID': 0,
    ParamValues: { field: [{ '@column': 'C_BPartner_ID', val: String(bp) }, { '@column': 'DateStartPlan', val: day }] } }, ADLoginRequest: cfg.login } }) }), t = await r.text(); let R; try { R = JSON.parse(t).RunProcessResponse; } catch (e) { R = null; }
  if (!R || R['@IsError'] || !R.Data) return { error: (R && (R.Error || R.Summary)) || t.slice(0, 200) }; const h = Buffer.from(R.Data, 'hex').toString('utf8'), un = s => s.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').trim();
  const trs = h.split(/<tr[\s>]/).slice(1).map(x => ({ th: (x.match(/<th[\s\S]*?<\/th>/g) || []).map(un), td: (x.match(/<td[\s\S]*?<\/td>/g) || []).map(un) })), at = trs.findIndex(x => x.th.length); return { heads: at < 0 ? [] : trs[at].th, rows: trs.slice(at + 1).filter(x => x.td.length).map(x => x.td) };
}
const cell = v => { const s = String(v == null ? '' : v).replace(/\s+/g, ' ').trim(), n = s.replace(/,/g, ''); return /^-?\d*\.?\d+$/.test(n) ? String(Number(n)) : s; }, table = r => J(r.rows.map(x => x.map(cell)));

// ── our side: the headless browser ERP of origin/main ──
async function ourErp() {
  process.env.SQLJS = process.env.SQLJS || require.resolve('sql.js'); const E = f => require(path.join(OOTB, 'erp', f)); E('ad_work_sheet_overlay.js'); globalThis.AdPrintFormat = E('ad_printformat.js');
  const RO = (() => { const before = globalThis.__report, m = E('report_overlay.js'); return (m && (m.foldTab ? m : m.CORE || m.core)) || (globalThis.__report || before).core; })(), AR = E('ad_report.js'), AP = E('ad_process.js');
  const k = await E('ws_kernel.js').load(), db = k.db, q = (s, p) => k.q(s, p || []); say('  ' + LOGS.filter(l => /§WORK_SHEET_OVERLAY view/.test(l)).pop());
  const rows = {}; TABLES.forEach(t => q(`select * from ${t} where ${uuOf(t)} in (${inUU(t)})`).forEach(r => { rows[t + ' ' + r[uuOf(t)]] = r; })); CUSTOM.forEach(t => q(`select * from ${t} where ${t}_id = 990100011`).forEach(r => { rows[t + ' ' + r[uuOf(t)]] = r; }));
  const take = src => Object.keys(SHARED).forEach(t => { const R = rowsOf(src, SHARED[t]), cols = q(`pragma table_info(${t})`).map(c => c.name.toLowerCase()).filter(c => R.length && c in R[0]); db.run('DELETE FROM ' + t); const st = db.prepare(`INSERT INTO ${t} (${cols.join()}) VALUES (${cols.map(() => '?').join()})`); R.forEach(r => st.run(cols.map(c => typeof r[c] === 'string' ? r[c].replace(/^(\d{4}-\d\d-\d\d)T(\d\d:\d\d:\d\d)(\.\d+)?$/, '$1 $2') : r[c]))); st.free(); });
  const S = { clientId: 11, orgId: 11, userId: 100, roleId: 102, warehouseId: 103, actor: 'witness:pack-daysheet' }, shim = { prepare: s => ({ all: (...a) => q(s, [].concat(...a)), get: (...a) => q(s, [].concat(...a))[0] }) };
  const sheet = async (bp, day, broken) => {   // as erp/tests/witness_work_sheet.js runs it
    const host = { rows: s => q(s), strict: s => q(broken ? broken(s) : s), clientId: 11, std: { now: '2027-01-01 10:00:00', user: 100, client: 11, org: 11 }, msg: (v, en) => en || v, stamp: () => '20270101100000', config: () => '', access: () => 'rv_worksheet.ad_client_id IN (0,11)', ensureView: n => q("SELECT 1 AS x FROM sqlite_master WHERE type='view' AND lower(name)=?", [String(n).toLowerCase()]).length > 0, show: (f, v) => String(v), commitIds: ops => Promise.resolve(k.commit(S, ops, null).map(i => -Math.abs(Number(i)))) };
    const proc = AP.readProcess(shim, TOOL.ID), params = { C_BPartner_ID: bp, DateStartPlan: day }, r = await AR.run(host, proc, AP.paramsToParas(proc, params, { C_BPartner_ID: String(bp), DateStartPlan: day }), {}); if (!r.ok) return { error: r.message };
    const f = RO.foldTab(r.table, r.rows, (s, p) => q(s, p), null, { formatId: r.formatId, sorted: true, show: (x, y) => String(y) }); return { heads: f.manifest.heads, rows: f.manifest.texts() };
  };
  return { rows, take, sheet };
}

(async () => {
  // ── the pack, read as rows ──
  const xml = sh('unzip', ['-p', ZIP(NEWV), '*/dict/PackOut.xml']), inPack = [...xml.matchAll(/<(\w+) type="table">/g)].map(m => { const t = m[1]; return t.toLowerCase() + ' ' + new RegExp('<' + t + '_UU>([0-9a-f-]{36})<').exec(xml.slice(m.index))[1]; }), want = P.rows.filter(r => r.table !== 'ad_treenodemm').map(r => r.table + ' ' + r.uu), sqls = [...xml.matchAll(/<statement><!\[CDATA\[([\s\S]*?)\]\]>/g)].map(m => m[1]), L = TOOL.lines(P).filter(l => l[0] === 'SQM').map(l => l[3]);
  say(`§PACK_DAYSHEET_ROWS ${NEWV} rows=${inPack.length} statements=${sqls.length} by table ${J(inPack.reduce((a, k) => { const t = k.split(' ')[0]; a[t] = (a[t] || 0) + 1; return a; }, {}))} sha256=${sh('sha256sum', [ZIP(NEWV)]).slice(0, 64)}`);
  ck('pack.rows', J(inPack.slice().sort()) === J(want.slice().sort()), `the ${want.length} rows of the overlay but the menu's tree node, by table and UU, and no other: missing ${J(want.filter(x => !inPack.includes(x)))} extra ${J(inPack.filter(x => !want.includes(x)))}`);
  ck('pack.statements', J(sqls) === J(L), `its ${sqls.length} statements = the view's text, the tree node's UU and the three customizations, as the overlay gives them`);
  const O = await ourErp(), nOurs = Object.keys(O.rows).length; ck('ours.rows', nOurs === P.rows.length + CUSTOM.length, `our browser ERP boots ${nOurs} rows to compare with (${P.rows.length} and ${CUSTOM.length} of GardenWorld)`);
  const same = (id, db) => { const T = legacyRows(db), d = differ(O.rows, T); ck(id, !d.out.length, `${Object.keys(T).length} of ${nOurs} rows there with our UU, ${d.cells} values compared, ${d.out.length} differ ${brief(d)}`); return T; };
  const roles = (id, db) => { const n = pg(db, `select (select count(*) from ad_role where ismanual='N')||'/'||(select count(*) from ad_process_access a join ad_role r using(ad_role_id) where a.ad_process_id=${TOOL.ID} and r.ismanual='N' and a.isactive='Y')`).split('/'); ck(id, n[0] === n[1] && n[0] !== '0', `roles that are not manual ${n[0]}, with access to the report ${n[1]}`); };

  // ── the copies ──
  if (up()) throw new Error(':8098 is taken: not started'); fs.mkdirSync(W, { recursive: true }); sh('rsync', ['-a', '--exclude=/log/', '--exclude=/plugins/org.idempiere.bimootb*', SRC + '/', SRV + '/']); fs.mkdirSync(path.join(SRV, 'log'), { recursive: true }); install([]);
  for (const k of Object.keys(DBS)) { if (pg('postgres', `select count(*) from pg_database where datname='${DBS[k]}'`) !== '0') throw new Error(DBS[k] + ' exists already: not mine'); pg('postgres', `create database ${DBS[k]}` + (k === 'clean' ? ' template pilot_snap' : '')); made.push(DBS[k]); }
  { const f = '/tmp/' + DBS.pilot + '.dump', r = cp.spawnSync('docker', ['exec', 'postgres', 'sh', '-c', `pg_dump -U postgres -Fc -Z1 --exclude-schema='snap_*' idempiere_pilot > ${f} && pg_restore -U postgres -d ${DBS.pilot} -j3 ${f}; x=$?; rm -f ${f}; exit $x`], { encoding: 'utf8' }); say('§PACK_DAYSHEET_COPY pilot read by pg_dump, restored: exit=' + r.status + ' ' + (r.stderr || '').slice(0, 300)); }
  { const db = DBS.pilot, b = there(db), zero = Object.values(b).every(n => n === 0); say('§PACK_DAYSHEET_STATE pilot, as found: pkgs=' + pkgs(db) + ' ' + J(b)); ck('pilot.before', zero, 'before: no row, no view, no menu item, no customization of the Request window');
    useDb(db); say('§PACK_DAYSHEET_START as found, up after ' + await start() + ' s'); const r0 = await legacyReport(V1, D1); await stop(); ck('pilot.refused', !!r0.error, 'before: the report asked for is refused: ' + String(r0.error || J(r0)).replace(/\s+/g, ' ').slice(0, 160));
    const c0 = counts(db); say('§PACK_DAYSHEET_PACKIN ' + (BREAK === 'nopack' ? 'LEFT OUT (DAYPACK_BREAK)' : applyFolder('202701010001'))); const c1 = counts(db); say('§PACK_DAYSHEET_STATE pilot, after: pkgs=' + pkgs(db) + ' ' + J(there(db))); say('§PACK_DAYSHEET_TABLES rows changed by the pack: ' + J(grown(c0, c1)));
    const T1 = same('pilot.rows', db); roles('pilot.roles', db); { const n = pg(db, 'select (select count(*) from ad_client where ad_client_id>0)||\'/\'||(select count(*) from ad_userdef_field f join ad_userdef_tab t using(ad_userdef_tab_id) join ad_userdef_win w using(ad_userdef_win_id) where w.ad_window_id=232 and t.ad_tab_id=402 and f.ad_field_id=201897 and f.isdisplayed=\'Y\' and w.ad_client_id=f.ad_client_id)').split('/'); ck('pilot.start_plan', n[0] === n[1], `clients ${n[0]}, with Start Plan shown on the Request ${n[1]}`); }
    { const bad = JSON.parse(J(O.rows)), k = Object.keys(bad).find(x => /^ad_printformatitem /.test(x)); bad[k].printname += ' x'; const d = differ(bad, T1).out.filter(x => x.startsWith(k + ' printname')); ck('control.value', d.length === 1, 'RED CONTROL one heading of our side changed is named: ' + J(d)); }
    if (BREAK !== 'nopack') { const again = applyFolder('202701010002'), c2 = counts(db), g = grown(c1, c2).filter(x => !/^(ad_package_imp|ad_pinstance|ad_session|ad_changelog)/.test(x)); ck('pilot.again', J(legacyRows(db)) === J(T1) && !g.length && /Error=false/.test(again), 'taken in a second time: no row changed, its date included, no table grew ' + J(g) + ' | ' + again); } else ck('pilot.again', false, 'the pack was left out');
    pg(db, fs.readFileSync(path.join(REPO, 'scripts/bridge/pilot/ws_reports.sql'), 'utf8')); pg(db, FIXTURE); O.take(db); say('§PACK_DAYSHEET_START with the pack, up after ' + await start() + ' s');
    for (const [id, bp, n] of [['report.contractor1', V1, 4], ['report.contractor2', V2, 2]]) { const l = await legacyReport(bp, D1), o = await O.sheet(bp, D1); say('§PACK_DAYSHEET_REPORT ' + id + ' legacy ' + J(l)); say('§PACK_DAYSHEET_REPORT ' + id + ' ours   ' + J(o)); ck(id, !l.error && !o.error && l.rows.length === n && J(l.heads) === J(o.heads) && table(l) === table(o), `contractor ${bp}, ${D1}: legacy ${l.error || l.rows.length + ' rows'}, ours ${o.error || o.rows.length + ' rows'}, ${(o.heads || []).length} headings`);
      if (bp === V1) { const x = await O.sheet(bp, D1, s => s.replace(/\(substr\([^)]*datestartplan[^)]*\)='[^']*'\)/i, '(1=1)')); ck('control.day', !l.error && table(x) !== table(l) && x.rows.length === 5, `RED CONTROL the day left out on our side: ${(x.rows || []).length} rows, not legacy's ${l.error ? 'answer' : l.rows.length}`); } }
    await stop(); }
  { const db = DBS.clean, b = there(db); say('§PACK_DAYSHEET_STATE clean, as found: pkgs=' + pkgs(db) + ' ' + J(b)); ck('clean.before', Object.values(b).every(n => n === 0), 'before: nothing of it'); useDb(db); const V = BREAK === 'nopack' ? VERS.slice(0, 3) : VERS; install(V); say('§PACK_DAYSHEET_START plugin with ' + V.join(', ') + ', up after ' + await start() + ' s');
    for (let i = 0; i < 80 && !pkgs(db).includes(V[V.length - 1] + ':'); i++) await sleep(3000); await sleep(4000); const p = pkgs(db); ck('clean.applied', VERS.every(v => p.includes(v + ':Completed successfully')), p); same('clean.rows', db); roles('clean.roles', db); await stop(); }
  done = true;
})().catch(e => { fails++; say('§W_PACK_DAYSHEET ERROR ' + e.stack); }).finally(async () => {
  await stop().catch(e => { fails++; say('§W_PACK_DAYSHEET stop failed ' + e.message); });
  if (fs.existsSync(path.join(W, 'server.log'))) fs.copyFileSync(path.join(W, 'server.log'), W + '_server.log');
  for (const d of made) { pg('postgres', `select pg_terminate_backend(pid) from pg_stat_activity where datname='${d}'`); pg('postgres', `drop database ${d}`); } if (made.length || fs.existsSync(SRV)) fs.rmSync(W, { recursive: true, force: true });
  say(`§W_PACK_DAYSHEET_CLEAN databases left=${pg('postgres', "select count(*) from pg_database where datname like 'cab_day_%'")} work folder=${fs.existsSync(W) ? 'there' : 'gone'} :8098=${up() ? 'LISTENING' : 'free'} load=${os.loadavg()[0].toFixed(1)}`);
  const v = fails ? 'FAIL' : !done || judged < 17 ? 'INCONCLUSIVE' : 'PASS'; say(`§W_PACK_DAYSHEET_VERDICT verdict=${v} judged=${judged} fails=${fails}${BREAK ? ' BREAK=' + BREAK : ''}`); process.exit(v === 'PASS' ? 0 : 1);
});
