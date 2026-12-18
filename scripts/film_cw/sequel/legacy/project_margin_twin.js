// Implementing bim-compiler prompts/FILM_CIVILWORKS_ERP_LIBERO.md §12.5 (c) — twin side of the C_ProjectLine margin case; legacy side = curl -X POST :8097 --data-binary @project_margin_req.json (oracle op makedoc, rolled back). Compare the §PJ-TWIN rows with the legacy rows.
'use strict';
const fs = require('fs'), path = require('path'), ERP = '/home/red1/bim-ootb/erp', SQLJS = '/home/red1/bim-ootb/tests/node_modules/sql.js';
process.env.SQLJS = SQLJS; global.window = {}; if (!global.crypto || !global.crypto.subtle) global.crypto = require('crypto').webcrypto;
const _log = console.log; const KL = []; console.log = (...a) => KL.push(a.join(' '));
(async () => {
  const SQL = await require(SQLJS)({ locateFile: (f) => path.join(SQLJS, 'dist', f) });
  const db = new SQL.Database(new Uint8Array(fs.readFileSync(path.join(ERP, 'ad_seed.db'))));
  fs.readFileSync(path.join(ERP, 'patches/ad_seed.db.sql'), 'utf8').split(/;\s*\n/).forEach((st) => { st = st.replace(/^\s*--[^\n]*\n?/gm, '').trim(); if (st) try { db.run(st); } catch (e) {} });
  const K = require(path.join(ERP, 'ws_kernel.js')), k = K.build(db), ML = k.ML;
  const S = { clientId: 11, orgId: 11, userId: 100, roleId: 102, warehouseId: 103, actor: 'probe:pj' };
  const r = k.inTrx(S, { ws: 'pj' }, (trx) => {
    const h = ML.newRecord(trx, 'c_project', { ad_client_id: 11, ad_org_id: 11, value: 'CPMARGIN', name: 'CP margin probe', c_currency_id: 100, m_pricelist_version_id: 103, projectcategory: 'N' }).saveEx();
    [[10, 3, 40.86], [20, 2.5, 36.123456]].forEach(([ln, q, p]) => ML.newRecord(trx, 'c_projectline', { ad_client_id: 11, ad_org_id: 11, c_project_id: h.id(), line: ln, m_product_id: 123, plannedqty: q, plannedprice: p }).saveEx());
    return { ok: true };
  });
  const pj = k.one("SELECT c_project_id id FROM c_project WHERE value='CPMARGIN'");
  _log('§PJ-TWIN ok=' + r.ok + ' ' + (r.error || ''));
  _log('§PJ-TWIN lines ' + JSON.stringify(k.q('SELECT line, plannedqty, plannedprice, plannedamt, plannedmarginamt FROM c_projectline WHERE c_project_id=? ORDER BY line', [pj && pj.id])));
  _log('§PJ-TWIN header ' + JSON.stringify(k.q('SELECT plannedamt, plannedqty, plannedmarginamt FROM c_project WHERE c_project_id=?', [pj && pj.id])));
  r.log.filter((l) => /UNPORTED|§MODEL-ERR/.test(l)).forEach((l) => _log('  ' + l));
})().catch((e) => { _log('§PJ-TWIN FAIL ' + e.stack); KL.slice(-10).forEach((l) => _log('  ' + l)); });
