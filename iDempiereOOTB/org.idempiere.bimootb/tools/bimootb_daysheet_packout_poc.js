#!/usr/bin/env node
// Copyright (c) 2025-2026 Redhuan D. Oon
// SPDX-License-Identifier: MIT
// ⚠ DO NOT REMOVE — bim-compiler prompts/datacentre_cabling.md §B7.12. POC, A THROWAWAY COPY ONLY: what iDempiere's own Pack Out (AD_Process 50004) needs to build META-INF/2Pack_13.1.3.zip.
// Prints SQL for PostgreSQL: the rows of the Work Order Day Sheet, then the Pack Out definition (AD_Package_Exp 13.1.3). READ THE LOG (§DAYSHEET_PACKOUT, on stderr).
// The rows are not written here: bim-ootb's erp/ad_work_sheet_overlay.js runs on a recorder in place of a database, and its statements are taken with their values. A change there is a new pack from here.
// Usage: node bimootb_daysheet_packout_poc.js <ad_work_sheet_overlay.js of bim-ootb's origin/main> > rows.sql ; then, on the copy: psql -v ON_ERROR_STOP=1 < rows.sql ; then run_process BIMOOTB_RunProcess_PackOut, record = the printed id
'use strict';
const path = require('path'), CLIENT = 777777, VERSION = '13.1.3', ID = 990101, UU = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;   // CLIENT: a stand-in, to see which values of a customization hang on the client

// what the overlay would run on an empty ERP with one client -> [{ sql, p }]
function record(file) {
  const out = [], log = console.log; console.log = m => process.stderr.write('  ' + m + '\n');
  try {
    require(path.resolve(file)).ensure({ run: (sql, p) => { out.push({ sql, p: p || [] }); }, exec: sql => /FROM ad_client /.test(sql) ? [{ values: [[CLIENT]] }] : /^SELECT COUNT/.test(sql) ? [{ values: [[0]] }] : [] });
  } finally { console.log = log; }
  return out;
}
const lit = v => v == null ? 'NULL' : typeof v === 'number' ? String(v) : "'" + String(v).replace(/'/g, "''") + "'";
function bind(s, how) { let i = 0; const t = s.sql.replace(/\?/g, () => (how || lit)(s.p[i++])); if (i !== s.p.length) throw new Error(i + ' marks for ' + s.p.length + ' values: ' + s.sql.slice(0, 80)); return t; }
const tableOf = s => (/^INSERT INTO (\w+)/.exec(s.sql) || [])[1];

// -> { view, rows: [{ table, id, uu, sql }], custom: [{ table, sql }] }
function parts(file) {
  const all = record(file), ins = all.filter(tableOf), view = all.find(s => /^CREATE VIEW rv_worksheet /.test(s.sql)), P = { view: view && view.sql, rows: [], custom: [] };
  const byClient = v => v === CLIENT ? 'c.ad_client_id' : typeof v === 'number' && v > 1e6 && (v - CLIENT) % 1e5 === 0 ? '(' + (v - CLIENT) + ' + c.ad_client_id)' : UU.test(v) && Number(v.slice(-12)) === CLIENT ? "('" + v.slice(0, -12) + "' || lpad(c.ad_client_id::text, 12, '0'))::uuid" : lit(v);
  ins.forEach(s => {
    const t = tableOf(s);
    if (/^ad_userdef_/.test(t)) {   // one a client: the values that hang on the client become its expressions; the window only where the client has none, its tab and field only under the window made here
      const m = /^(INSERT INTO \w+ \([^)]*\)) VALUES \((.*)\)$/.exec(bind(s, byClient)), key = byClient(s.p[0]);
      P.custom.push({ table: t, sql: m[1] + ' SELECT ' + m[2] + ' FROM ad_client c WHERE c.ad_client_id > 0 AND ' + (t === 'ad_userdef_win' ? 'NOT EXISTS (SELECT 1 FROM ad_userdef_win w WHERE w.ad_client_id = c.ad_client_id AND w.ad_window_id = 232)'
        : 'EXISTS (SELECT 1 FROM ad_userdef_win w WHERE w.ad_userdef_win_id = ' + key + ' AND w.ad_client_id = c.ad_client_id) AND NOT EXISTS (SELECT 1 FROM ' + t + ' x WHERE x.' + t + '_id = ' + key + ')') });
    } else if (t !== 'ad_process_access') P.rows.push({ table: t, id: s.p[0], uu: s.p[1], stamp: s.p[2], sql: bind(s) });
  });
  P.custom.forEach(c => { if (c.sql.includes(String(CLIENT).slice(1))) throw new Error('a value that hangs on the client was not seen: ' + c.sql); });
  if (!P.view || P.custom.length !== 3 || !P.rows.length) throw new Error('the overlay is not as expected: view=' + !!P.view + ' rows=' + P.rows.length + ' customizations=' + P.custom.length);
  return P;
}

// the pack's lines in their order: [type, AD_Menu_ID, DB type, statement]
function lines(P) {
  const node = P.rows.find(r => r.table === 'ad_treenodemm');
  return [['SQM', null, 'Postgres', 'DROP VIEW IF EXISTS rv_worksheet'], ['SQM', null, 'Postgres', P.view], ['M', ID, null, null],
    // MenuElementHandler makes the node itself, with a UU of its own; the tree as it takes it (getDefaultMenuTreeId)
    ['SQM', null, 'Postgres', "UPDATE ad_treenodemm SET ad_treenodemm_uu = '" + node.uu + "' WHERE node_id = " + node.id + " AND ad_tree_id = (SELECT ad_tree_id FROM ad_tree WHERE treetype = 'MM' AND ad_client_id = 0 ORDER BY isdefault DESC, ad_tree_id LIMIT 1)"]
  ].concat(P.custom.map(c => ['SQM', null, 'Postgres', c.sql]));
}
function sqlText(P) {
  const q = s => s == null ? 'NULL' : '$q$' + s + '$q$', L = lines(P), seq = t => "nextidfunc((SELECT ad_sequence_id FROM ad_sequence WHERE name='" + t + "' AND istableid='Y')::int,'N'::varchar)";
  return ['SET search_path=adempiere;', 'BEGIN;', P.view + ';'].concat(P.rows.map(r => r.sql + ';'), [
    'DO $do$', 'DECLARE pid int; n int;', 'BEGIN',
    "  SELECT count(*) INTO n FROM ad_package_exp WHERE ad_client_id=0 AND name='org.idempiere.bimootb' AND pk_version='" + VERSION + "'; IF n > 0 THEN RAISE EXCEPTION 'the definition is there already'; END IF;",
    // Date From = the rows' own date: without it legacy takes the stock paper of the print format along (PrintFormatElementHandler.create), with the margins of the copy the pack is made on
    '  pid := ' + seq('AD_Package_Exp') + ';',
    '  INSERT INTO ad_package_exp(ad_package_exp_id,ad_client_id,ad_org_id,isactive,created,createdby,updated,updatedby,datefrom,name,pk_version,description,instructions,isexportdictionaryentity,isincludeorganizationid,processing,ad_package_exp_uu)',
    "  VALUES (pid,0,0,'Y',now(),100,now(),100," + lit(P.rows[0].stamp) + ",'org.idempiere.bimootb','" + VERSION + "','BIM OOTB: the report Work Order Day Sheet (Project Management), and Start Plan shown on the Request','Restart, or Cache Reset, after it is taken in.','N','N','N',gen_random_uuid());"],
  L.map((l, i) => '  INSERT INTO ad_package_exp_detail(ad_package_exp_detail_id,ad_package_exp_id,ad_client_id,ad_org_id,isactive,created,createdby,updated,updatedby,line,type,ad_menu_id,dbtype,sqlstatement,processing,ad_package_exp_detail_uu)\n' +
    '  VALUES (' + seq('AD_Package_Exp_Detail') + ",pid,0,0,'Y',now(),100,now(),100," + (i + 1) * 10 + ",'" + l[0] + "'," + (l[1] || 'NULL') + ',' + lit(l[2]) + ',' + q(l[3]) + ",'N',gen_random_uuid());"),
  ["  RAISE NOTICE '§DAYSHEET_PACKOUT_SETUP AD_Package_Exp_ID=%', pid;", 'END $do$;', 'COMMIT;']).join('\n') + '\n';
}
const count = P => P.rows.reduce((a, r) => { a[r.table] = (a[r.table] || 0) + 1; return a; }, {});
module.exports = { parts, lines, sqlText, count, VERSION, ID };
if (require.main === module) {
  if (!process.argv[2]) { console.error('usage: bimootb_daysheet_packout_poc.js <bim-ootb erp/ad_work_sheet_overlay.js>'); process.exit(2); }
  const P = parts(process.argv[2]), n = count(P); process.stdout.write(sqlText(P));
  process.stderr.write('§DAYSHEET_PACKOUT rows=' + P.rows.length + ' ' + JSON.stringify(n) + ' customizations a client=' + P.custom.length + ' pack lines=' + lines(P).length + ' view characters=' + P.view.length + '\n');
}
