#!/usr/bin/env node
// Copyright (c) 2025-2026 Redhuan D. Oon
// SPDX-License-Identifier: MIT
// ⚠ DO NOT REMOVE — W-PACK-HEADER (bim-compiler prompts/datacentre_cabling.md §B7.5; way of proof: prompts/BIM_OOTB_LEGACY_IDEMPIERE_INTEGRATION.md §8.10 item 5). READ THE LOG.
// THE ISSUE: "a site's plugin does not list the three header columns, the project's Note and the two update types: the push makes a project Generate PO refuses, and a changed length is not changed there".
// Proves on COPIES it makes and takes away itself (two databases of its own name, one copy of the plugin's test server); no existing database or server folder is written:
//   pack    — 2Pack_13.1.2 holds exactly what pilot/ws_bimootb_project_note.sql and ws_bimootb_project_header.sql add (the Note output is in 13.1.0), and nothing 13.1.0 / 13.1.1 hold.
//   upgrade — a site on 13.1.0 (copy of idempiere_bimplugin): with the packs of today 13.1.1 comes in and the columns are REFUSED (the control); with the new bundle 13.1.2 alone comes in and the same calls are taken.
//   clean   — a site with nothing (copy of pilot_snap): all three packs come in, the same rows stand there.
// Usage: node witness_pack_header.js <work folder, made here and emptied at the end>       (postgres container up, nothing on :8098)
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), J = JSON.stringify, W = path.resolve(process.argv[2] || ''), HERE = path.resolve(__dirname, '..'), REPO = path.resolve(HERE, '../..');
if (!process.argv[2] || fs.existsSync(W)) { console.error('usage: witness_pack_header.js <a folder that does not exist yet>'); process.exit(2); }
const ad = require(path.join(REPO, 'scripts/bridge/ad_client.js')), SRC = path.join(os.homedir(), 'idempiere-bimplugin/server'), SRV = path.join(W, 'server'), BASE = 'http://localhost:8098', DBS = { upgrade: 'cab_pack_upgrade', clean: 'cab_pack_clean' }, FROM = { upgrade: 'idempiere_bimplugin', clean: 'pilot_snap' };
const made = [], WANT = ['BIMOOTB_Create_C_Project < C_PaymentTerm_ID', 'BIMOOTB_Create_C_Project < M_Warehouse_ID', 'BIMOOTB_Create_C_Project < Note', 'BIMOOTB_Create_C_Project < SalesRep_ID', 'BIMOOTB_Update_C_Project < Note', 'BIMOOTB_Update_C_ProjectLine < Description', 'BIMOOTB_Update_C_ProjectLine < PlannedPrice', 'BIMOOTB_Update_C_ProjectLine < PlannedQty'];
let judged = 0, fails = 0; const say = s => console.log(s), ck = (id, ok, d) => { judged++; if (!ok) fails++; say(`§W_PACK_HEADER ${ok ? 'PASS' : 'FAIL'} ${id} ${d}`); };
const sh = (c, a, o) => cp.execFileSync(c, a, Object.assign({ encoding: 'utf8', maxBuffer: 1 << 28 }, o)), pg = (db, sql) => sh('docker', ['exec', '-i', 'postgres', 'psql', '-U', 'postgres', '-d', db, '-qtA', '-v', 'ON_ERROR_STOP=1'], { input: (db === 'postgres' ? '' : 'set search_path=adempiere;\n') + sql }).trim();
const sleep = ms => new Promise(r => setTimeout(r, ms)), up = () => / [^ ]*:8098 /.test(sh('ss', ['-ltn'])), NEWV = '13.1.2', VERS = ['13.1.0', '13.1.1', NEWV];

// ── the packs as rows: table + UU ──
function packRows(v) {
  const xml = sh('unzip', ['-p', path.join(HERE, 'META-INF/2Pack_' + v + '.zip'), '*/dict/PackOut.xml']), out = {};
  for (const m of xml.matchAll(/<(\w+) type="table">/g)) { const t = m[1], body = xml.slice(m.index), uu = new RegExp('<' + t + '_UU>([0-9a-f-]{36})<').exec(body); out[t + ' ' + uu[1]] = body.slice(0, body.indexOf('</' + t + '>')); }
  return out;
}
const SQLS = ['ws_bimootb_project_note.sql', 'ws_bimootb_project_header.sql'].map(f => fs.readFileSync(path.join(REPO, 'scripts/bridge/pilot', f), 'utf8').replace(/^--.*$/gm, '')).join('\n'), SQLUU = [...new Set(SQLS.match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g))];

// what stands in a database, by name: the inputs of the three types, their parameters, who may call them
const state = db => Object.fromEntries(Object.entries(JSON.parse(pg(db, `select json_build_object(
  'inputs', (select coalesce(json_agg(t.value||' < '||c.columnname||' '||f.ws_webservicefieldinput_uu),'[]') from ws_webservicefieldinput f join ws_webservicetype t using(ws_webservicetype_id) join ad_column c using(ad_column_id) where t.value in ('BIMOOTB_Create_C_Project','BIMOOTB_Update_C_Project','BIMOOTB_Update_C_ProjectLine')),
  'paras', (select coalesce(json_agg(t.value||' '||p.parametername||'='||p.parametertype||':'||coalesce(p.constantvalue,'')),'[]') from ws_webservice_para p join ws_webservicetype t using(ws_webservicetype_id) where t.value in ('BIMOOTB_Update_C_Project','BIMOOTB_Update_C_ProjectLine')),
  'access', (select coalesce(json_agg(t.value||' > '||r.name),'[]') from ws_webservicetypeaccess a join ws_webservicetype t using(ws_webservicetype_id) join ad_role r using(ad_role_id) where t.value in ('BIMOOTB_Update_C_Project','BIMOOTB_Update_C_ProjectLine')),
  'types', (select count(*) from ws_webservicetype where value like 'BIMOOTB_%'), 'noteOut', (select count(*) from ws_webservicefieldoutput where ws_webservicefieldoutput_uu='88539d03-f1fc-4982-b374-e1bf5a384987'))`))).map(([k, v]) => [k, Array.isArray(v) ? v.sort() : v]));
const pkgs = db => pg(db, "select coalesce(string_agg(pk_version||':'||pk_status, ', ' order by ad_package_imp_id),'none') from ad_package_imp where name='org.idempiere.bimootb'");
const BI = path.join(SRV, 'configuration/org.eclipse.equinox.simpleconfigurator/bundles.info');
function install(vers) {   // the tab bundle as build_bundle_poc.sh makes it (META-INF only, no Java), with the packs of these versions
  fs.readdirSync(path.join(SRV, 'plugins')).filter(n => /^org\.idempiere\.bimootb(\.viewer)?_/.test(n)).forEach(n => fs.rmSync(path.join(SRV, 'plugins', n), { recursive: true }));
  const stamp = new Date().toISOString().replace(/\D/g, '').slice(0, 14), n = 'org.idempiere.bimootb_13.1.0.' + stamp, d = path.join(SRV, 'plugins', n, 'META-INF'); fs.mkdirSync(d, { recursive: true });
  fs.writeFileSync(path.join(d, 'MANIFEST.MF'), fs.readFileSync(path.join(HERE, 'META-INF/MANIFEST.MF'), 'utf8').replace('13.1.0.qualifier', '13.1.0.' + stamp)); vers.forEach(v => fs.copyFileSync(path.join(HERE, 'META-INF/2Pack_' + v + '.zip'), path.join(d, '2Pack_' + v + '.zip')));
  fs.writeFileSync(BI, fs.readFileSync(BI, 'utf8').split('\n').filter(l => l && !/^org\.idempiere\.bimootb/.test(l)).concat('org.idempiere.bimootb,13.1.0.' + stamp + ',plugins/' + n + '/,4,true').join('\n') + '\n'); return n;
}
const useDb = db => ['idempiere.properties', 'idempiereEnv.properties', 'utils/myEnvironment.sh'].forEach(f => { const p = path.join(SRV, f); fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replaceAll(SRC, SRV).replace(/idempiere_bimplugin|cab_pack_\w+/g, db)); });
let child = null;
async function start() { if (up()) throw new Error(':8098 is taken'); const log = fs.openSync(path.join(W, 'server.log'), 'a'); child = cp.spawn('sh', ['./idempiere-server.sh'], { cwd: SRV, detached: true, stdio: ['ignore', log, log], env: Object.assign({}, process.env, { TELNET_PORT: '12698' }) }); const t = Date.now();
  for (let i = 0; i < 200; i++) { await sleep(3000); if (sh('sh', ['-c', `curl -s -o /dev/null -m 20 -w '%{http_code}' ${BASE}/webui/ || true`]).trim() === '200') { await sleep(10000); return Math.round((Date.now() - t) / 1000); } } throw new Error(':8098 did not answer'); }
async function stop() { if (!child) return; try { process.kill(-child.pid, 'SIGTERM'); } catch (e) { /* gone */ } child = null; for (let i = 0; i < 120 && up(); i++) await sleep(1000); if (up()) throw new Error(':8098 still listens'); await sleep(3000); }
const waitPack = async (db, v) => { for (let i = 0; i < 80; i++) { if (pkgs(db).includes(v + ':')) break; await sleep(3000); } await sleep(4000); return pkgs(db); };

const cfg = { base: BASE, login: { user: 'GardenAdmin', pass: 'GardenAdmin', lang: 'en_US', ClientID: 11, RoleID: 102, OrgID: 11, WarehouseID: 103, stage: 0 } };
const crud = (m, type, t, id, v) => ad.call(cfg, m, { ModelCRUD: { serviceType: type, TableName: t, RecordID: id, Action: id ? 'Update' : 'Create', DataRow: { field: Object.entries(v).map(([k, x]) => ({ '@column': k, val: String(x) })) } } }).then(r => ({ id: Number(r.StandardResponse['@RecordID']) }), e => ({ err: e.message }));
// the same calls before and after the pack: a project with the login's own three fields and a Note; a line changed; the Note changed
async function calls(db, tag) {
  const B = { Value: tag, Name: tag, C_Currency_ID: 100, ProjectLineLevel: 'P', ProjInvoiceRule: '-', IsCommitment: 'N' }, r = {};
  r.header = await crud('create_data', 'BIMOOTB_Create_C_Project', 'C_Project', 0, Object.assign({}, B, { SalesRep_ID: '@#SalesRep_ID', M_Warehouse_ID: '@#M_Warehouse_ID', C_PaymentTerm_ID: '@#C_PaymentTerm_ID' }));
  r.note = await crud('create_data', 'BIMOOTB_Create_C_Project', 'C_Project', 0, Object.assign({}, B, { Value: tag + '_N', Name: tag + '_N', Note: 'g1' }));
  const p = r.header.id ? r.header : await crud('create_data', 'BIMOOTB_Create_C_Project', 'C_Project', 0, B), h = await crud('create_data', 'BIMOOTB_Create_C_ProjectPhase', 'C_ProjectPhase', 0, { C_Project_ID: p.id, SeqNo: 10, Name: 'Pulling' });
  const l = await crud('create_data', 'BIMOOTB_Create_C_ProjectLine', 'C_ProjectLine', 0, { C_Project_ID: p.id, C_ProjectPhase_ID: h.id, Line: 10, M_Product_ID: 126, PlannedQty: 40, PlannedPrice: 4, Description: 'run 1' }); if (!p.id || !l.id) throw new Error('the fixture was refused: ' + J([p, h, l]));
  r.line = await crud('update_data', 'BIMOOTB_Update_C_ProjectLine', 'C_ProjectLine', l.id, { PlannedQty: 55, PlannedPrice: 5, Description: 'run 1 b' }); r.noteUpd = await crud('update_data', 'BIMOOTB_Update_C_Project', 'C_Project', p.id, { Note: 'g1 g2' });
  r.there = pg(db, `select coalesce(p.salesrep_id,0)||'/'||coalesce(p.m_warehouse_id,0)||'/'||coalesce(p.c_paymentterm_id,0)||' note='||coalesce(p.note,'')||' line='||l.plannedqty::float8||' at '||l.plannedprice::float8||' '||l.description||' note at birth='||coalesce((select note from c_project where value='${tag}_N'),'') from c_project p join c_projectline l on l.c_project_id=p.c_project_id where p.c_project_id=${p.id}`);
  say('§PACK_HEADER_CALLS ' + tag + ' ' + J(r)); return r;
}

(async () => {
  // ── the pack, read as rows ──
  const R = {}; VERS.forEach(v => { R[v] = packRows(v); }); const N = Object.keys(R[NEWV]), old = new Set([...Object.keys(R['13.1.0']), ...Object.keys(R['13.1.1'])]);
  say(`§PACK_HEADER_ROWS 13.1.0=${Object.keys(R['13.1.0']).length} 13.1.1=${Object.keys(R['13.1.1']).length} ${NEWV}=${N.length} sha256=${sh('sha256sum', [path.join(HERE, 'META-INF/2Pack_' + NEWV + '.zip')]).slice(0, 64)}`);
  const f = (b, k) => (new RegExp('<' + k + '(?: [^>]*)?>([^<]*)<').exec(b) || [])[1] || ''; N.forEach(k => { const b = R[NEWV][k]; say(`§PACK_HEADER_ROW ${old.has(k) ? 'ALSO IN AN OLDER PACK' : 'new'} ${k} ${['Value', 'ParameterName', 'ParameterType', 'ConstantValue'].map(x => f(b, x)).filter(Boolean).join(' ')}${/^WS_WebServiceFieldInput /.test(k) ? 'AD_Column_ID=' + f(b, 'AD_Column_ID') : ''}`); });
  ck('pack.new', N.length > 0 && !N.some(k => old.has(k)), `none of its ${N.length} rows stands in 13.1.0 or 13.1.1`);
  const inNew = new Set(N.map(k => k.split(' ')[1])), missing = SQLUU.filter(u => !inNew.has(u)), extra = N.filter(k => !SQLUU.includes(k.split(' ')[1]));
  ck('pack.complete', J(missing) === J(['88539d03-f1fc-4982-b374-e1bf5a384987']) && [...old].some(k => k.endsWith(missing[0])), `of the ${SQLUU.length} rows the two scripts name, missing: ${J(missing)} (the Note output, which 13.1.0 holds)`);
  ck('pack.nothing_else', extra.length === 2 && extra.every(k => /^WS_WebServiceTypeAccess /.test(k) && f(R[NEWV][k], 'AD_Role_ID') === '9a6c71e7-62f6-414b-9ec4-4ebf38f074b6'), `rows the scripts do not name: ${J(extra)} = the two role accesses (their UU is made by the script), both to the role of 13.1.0`);

  // ── the copies ──
  if (up()) throw new Error(':8098 is taken: not started'); fs.mkdirSync(W, { recursive: true }); sh('cp', ['-r', '--reflink=auto', SRC, SRV]); fs.rmSync(path.join(SRV, 'log'), { recursive: true, force: true }); fs.mkdirSync(path.join(SRV, 'log'));
  for (const k of Object.keys(DBS)) { if (pg('postgres', `select count(*) from pg_database where datname='${DBS[k]}'`) !== '0') throw new Error(DBS[k] + ' exists already: not mine'); pg('postgres', `create database ${DBS[k]} template ${FROM[k]}`); made.push(DBS[k]); }
  { const db = DBS.upgrade, s0 = state(db); say('§PACK_HEADER_STATE upgrade, as found: pkgs=' + pkgs(db) + ' ' + J(s0));
    useDb(db); say('§PACK_HEADER_INSTALL today ' + install(['13.1.0', '13.1.1']) + ' up after ' + await start() + ' s'); const p1 = await waitPack(db, '13.1.1'), s1 = state(db); say('§PACK_HEADER_STATE upgrade, packs of today: pkgs=' + p1 + ' ' + J(s1));
    const has = pg(db, "select count(*) from ad_role_included i join ad_role r on r.ad_role_id=i.included_role_id where i.ad_role_id=102 and r.name='BIM OOTB Push'"); say('§PACK_HEADER role 102 includes "BIM OOTB Push": ' + has);
    const b = await calls(db, 'PACKH_BEFORE'), no = x => !!x.err;
    ck('control.refused', /SalesRep_ID not allowed|M_Warehouse_ID not allowed|C_PaymentTerm_ID not allowed/.test(b.header.err || '') && /Note not allowed/.test(b.note.err || '') && no(b.line) && no(b.noteUpd) && b.there === '0/0/0 note= line=40 at 4 run 1 note at birth=', 'with the packs of today the four calls are refused and nothing is changed: ' + b.there);
    await stop(); say('§PACK_HEADER_INSTALL new ' + install(VERS) + ' up after ' + await start() + ' s'); const p2 = await waitPack(db, NEWV), s2 = state(db); say('§PACK_HEADER_STATE upgrade, new bundle: pkgs=' + p2 + ' ' + J(s2));
    ck('upgrade.applied', p2 === p1 + `, ${NEWV}:Completed successfully`, `one pack more and no other again: ${p1} -> ${p2}`);
    const add = s2.inputs.filter(x => !s1.inputs.includes(x)), gone = s1.inputs.filter(x => !s2.inputs.includes(x));
    ck('upgrade.columns', J(add.map(x => x.replace(/ \S{36}$/, ''))) === J(WANT) && !gone.length && add.every(x => SQLUU.includes(x.slice(-36))), 'columns listed now and not before: ' + J(add));
    ck('upgrade.types', s2.types === s1.types + 2 && s2.paras.length === 6 && J(s2.access) === J(['BIMOOTB_Update_C_Project > BIM OOTB Push', 'BIMOOTB_Update_C_ProjectLine > BIM OOTB Push']), `types ${s1.types} -> ${s2.types}, parameters ${J(s2.paras)}, access ${J(s2.access)}`);
    const a = await calls(db, 'PACKH_AFTER'), def = pg(db, "select c_paymentterm_id from c_paymentterm where ad_client_id=11 and isdefault='Y' and isactive='Y' order by 1 limit 1"), usr = pg(db, "select ad_user_id from ad_user where ad_client_id=11 and name='GardenAdmin'");
    ck('upgrade.taken', !a.header.err && !a.note.err && !a.line.err && !a.noteUpd.err && a.there === `${usr}/103/${def} note=g1 g2 line=55 at 5 run 1 b note at birth=g1`, 'the same calls are taken, by value: ' + a.there); await stop(); var UP = s2; }
  { const db = DBS.clean, s0 = state(db); say('§PACK_HEADER_STATE clean, as found: pkgs=' + pkgs(db) + ' ' + J(s0)); ck('clean.empty', s0.types === 0 && !s0.inputs.length, 'before: no BIMOOTB type');
    useDb(db); say('§PACK_HEADER_INSTALL new ' + install(VERS) + ' up after ' + await start() + ' s'); const p = await waitPack(db, NEWV), s = state(db); say('§PACK_HEADER_STATE clean, new bundle: pkgs=' + p + ' ' + J(s));
    ck('clean.applied', p === '0.0.0:Completed successfully, ' + VERS.map(v => v + ':Completed successfully').join(', '), p); ck('clean.same', J(s) === J(UP), 'the same inputs, parameters, accesses and types as on the upgraded site'); await stop(); }
})().catch(e => { fails++; say('§W_PACK_HEADER ERROR ' + e.stack); }).finally(async () => {
  await stop().catch(e => { fails++; say('§W_PACK_HEADER stop failed ' + e.message); });
  if (fs.existsSync(path.join(W, 'server.log'))) fs.copyFileSync(path.join(W, 'server.log'), W + '_server.log');
  for (const d of made) { pg('postgres', `select pg_terminate_backend(pid) from pg_stat_activity where datname='${d}'`); pg('postgres', `drop database ${d}`); } if (made.length || fs.existsSync(SRV)) fs.rmSync(W, { recursive: true, force: true });
  say(`§W_PACK_HEADER_CLEAN databases left=${pg('postgres', "select count(*) from pg_database where datname like 'cab_pack_%'")} work folder=${fs.existsSync(W) ? 'there' : 'gone'} :8098=${up() ? 'LISTENING' : 'free'}`);
  say(`§W_PACK_HEADER_VERDICT ${fails ? 'FAIL' : judged < 11 ? 'INCONCLUSIVE' : 'PASS'} judged=${judged} fails=${fails}`); process.exit(fails || judged < 11 ? 1 : 0);
});
