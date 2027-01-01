#!/usr/bin/env node
// ⚠ DO NOT REMOVE — W-COMMITMENT-PARITY (prompts/SQLiteIDEMPIERE.md §G5-SPEC, G5 + G7). READ THE LOG after every run: the §COMMIT lines are the evidence, the exit code is not.
// THE ISSUE: with commitment accounting on, does the twin book what legacy books for an order, a requisition, a shipment and a matched invoice? Legacy = the pilot's own documents re-posted by the REAL
//   DocManager through the oracle bundle (op `postdoc`, scripts/pilot/oracle) with each C_AcctSchema.CommitmentType forced INSIDE a transaction that is rolled back: no stored row changes (§COMMIT_PILOT_UNTOUCHED).
//   The twin = BRIDGE_OOTB erp/model_post.js on the kernel, fed the SAME master, document, cost and posted rows (posting is judged, not the drift of two databases), its Trx dropped.
// Judged per document and type: every Fact_Acct column in COLS of every commitment / reservation line (PostingType E, R), as a multiset, and the order of the facts; and that the Actual lines are those of type N on both sides.
//   An Actual-line difference that exists already under N is no finding of this arm: it is counted apart (§COMMIT_ACTUAL), never hidden.
// INCONCLUSIVE, never PASS and never a finding: the oracle is down, out of time, or an older bundle (no commitmentType echo); a table x type that should book and judged no line.
// COMMIT_BREAK (must turn the run FAIL): off = the twin keeps type N · min | intrx | norelease = erp/model_post.js falsifiers. Every run also carries its own one-cent control (§COMMIT_NEG).
// COMMIT_N = newest documents per kind (default 8) · COMMIT_ALL=1 = the whole posted population. Env: BRIDGE_OOTB.
'use strict';
const http = require('http'), path = require('path'), { execFileSync } = require('child_process');
const OOTB = process.env.BRIDGE_OOTB, BREAK = process.env.COMMIT_BREAK || '', N = Number(process.env.COMMIT_N || 8), ALL = process.env.COMMIT_ALL === '1';
const log = s => console.log(s), CL = 11, TYPES = ['N', 'C', 'B', 'A', 'S', 'O'];
if (!OOTB) { log('§COMMIT_VERDICT INCONCLUSIVE set BRIDGE_OOTB'); process.exit(3); }
class Unjudged extends Error {}
const oracle0 = body => new Promise((res, rej) => {
  const d = JSON.stringify(Object.assign({ ctx: { client: CL, org: 11, role: 102, user: 101 } }, body));
  const rq = http.request({ host: '127.0.0.1', port: 8097, method: 'POST', headers: { 'Content-Length': Buffer.byteLength(d) } }, r => { let b = ''; r.on('data', c => { b += c; }); r.on('end', () => { try { res(JSON.parse(b)); } catch (e) { rej(new Unjudged('answer not JSON: ' + b.slice(0, 120))); } }); });
  rq.setTimeout(120000, () => rq.destroy(new Unjudged('no answer in 120 s'))); rq.on('error', e => rej(e instanceof Unjudged ? e : new Unjudged(String(e.message)))); rq.end(d); });
// legacy's answers are kept in ~/.cache/bim_bridge/commitment_tape.json (COMMIT_RECORD=<file>); COMMIT_REPLAY=<file> judges the twin against those answers without posting on the pilot again (falsifiers, twin work): said on the verdict line, a missing answer is unjudged
const fs = require('fs'), REP = process.env.COMMIT_REPLAY || '', REC = REP ? '' : process.env.COMMIT_RECORD || path.join(require('os').homedir(), '.cache/bim_bridge/commitment_tape.json'), tape = REP ? JSON.parse(fs.readFileSync(REP, 'utf8')) : {};
const oracle = async body => { const id = JSON.stringify(body); if (REP) { if (!tape[id]) throw new Unjudged('not on the tape'); return tape[id]; } const a = await oracle0(body); if (REC) tape[id] = a; return a; };
const pg = sql => JSON.parse(execFileSync('docker', ['exec', '-i', 'postgres', 'psql', '-v', 'ON_ERROR_STOP=1', '-U', 'postgres', '-d', 'idempiere_pilot', '-tAq'], { input: `SET search_path=adempiere;\nSELECT coalesce(json_agg(t),'[]') FROM (${sql}) t;\n`, encoding: 'utf8', maxBuffer: 1 << 29 }).replace(/^SET\n/, '').trim());
const COLS = ['c_acctschema_id', 'postingtype', 'account_id', 'c_currency_id', 'amtsourcedr', 'amtsourcecr', 'amtacctdr', 'amtacctcr', 'qty', 'm_product_id', 'c_uom_id', 'line_id', 'ad_org_id', 'ad_orgtrx_id', 'c_bpartner_id', 'datetrx', 'dateacct', 'c_period_id', 'gl_category_id', 'description',
  'c_tax_id', 'm_warehouse_id', 'm_locator_id', 'c_locfrom_id', 'c_locto_id', 'c_charge_id', 'c_project_id', 'c_projectphase_id', 'c_projecttask_id', 'c_campaign_id', 'c_activity_id', 'a_asset_id', 'c_costcenter_id', 'c_department_id', 'm_attributesetinstance_id', 'user1_id', 'user2_id', 'c_salesregion_id'];
const MONEY = new Set(['amtsourcedr', 'amtsourcecr', 'amtacctdr', 'amtacctcr', 'qty']);
const norm = (c, v) => MONEY.has(c) ? (v == null ? 'NULL' : String(Number(v))) : /^date/.test(c) ? String(v == null ? '' : v).slice(0, 10) : v == null || v === '' || String(v) === '0' ? '-' : String(v);
const key = f => COLS.map(c => c + '=' + norm(c, f[c])).join(' ');
const short = k => k.split(' ').filter(x => !/=-$/.test(x)).join(' ').replace(/c_acctschema_id/, 'as').replace(/amt(source|acct)/g, '$1');

(async () => {
  const S0 = () => JSON.stringify(pg(`SELECT c_acctschema_id, commitmenttype, updated FROM c_acctschema ORDER BY 1`)) + ' fact_acct=' + pg('SELECT count(*) AS n FROM fact_acct')[0].n;
  if (!REP) { const probe = await oracle({ op: 'postdoc', table: 'C_Order', ids: pg(`SELECT max(c_order_id) AS id FROM c_order WHERE ad_client_id=${CL} AND posted='Y'`).map(r => r.id), commitmentType: 'N' });
  if (!probe.ok || !probe.docs[0].commitmentType) throw new Unjudged('the oracle bundle has no commitmentType (install scripts/pilot/oracle of this branch): ' + (probe.error || '')); }
  const before = S0(), t0 = Date.now(), real = console.log;
  const K = await require('./kernel_side').open({ ootb: OOTB, today: new Date().toISOString().slice(0, 10) }), k = K.k, q = K.q, P = require(path.join(OOTB, 'erp', 'model_post.js'));
  log(`§COMMIT_ENGINE side=kernel tree=${OOTB} sha=${K.sha} break=${BREAK || 'none'} n=${ALL ? 'all' : N}`);

  // ---- population: the newest N per kind plus every document of a shape the newest do not have (foreign currency, requisition behind it, voided / closed, negative quantity), then declared variants
  const lim = ALL ? '' : `LIMIT ${N}`, ids = sql => pg(sql).map(r => Number(r.id)), uniq = a => [...new Set(a)];
  const ord = (w, l) => ids(`SELECT o.c_order_id AS id FROM c_order o JOIN c_doctype d ON d.c_doctype_id=o.c_doctype_id WHERE o.ad_client_id=${CL} AND o.posted='Y' AND ${w} ORDER BY 1 DESC ${l === undefined ? lim : l}`);
  let po = uniq(ord("d.docbasetype='POO'").concat(ord("d.docbasetype='POO' AND (SELECT count(*) FROM c_orderline l WHERE l.c_order_id=o.c_order_id)>1", 'LIMIT 6')));
  let so = uniq(ord("d.docbasetype='SOO'").concat(ord("d.docbasetype='SOO' AND o.c_currency_id<>100", ''), ord("d.docbasetype='SOO' AND EXISTS (SELECT 1 FROM c_orderline l JOIN m_requisitionline r ON r.c_orderline_id=l.c_orderline_id WHERE l.c_order_id=o.c_order_id)", ''),
    ord("d.docbasetype='SOO' AND o.docstatus='CL'", 'LIMIT 2'), ord("d.docbasetype='SOO' AND o.docstatus='VO'", 'LIMIT 2'), ord("d.docbasetype='SOO' AND EXISTS (SELECT 1 FROM c_orderline l WHERE l.c_order_id=o.c_order_id AND l.qtyordered<0)", 'LIMIT 2')));
  let io = uniq(ids(`SELECT m_inout_id AS id FROM m_inout WHERE ad_client_id=${CL} AND posted='Y' AND issotrx='Y' AND movementtype='C-' ORDER BY 1 DESC ${lim}`).concat(ids(`SELECT DISTINCT io.m_inout_id AS id FROM m_inout io JOIN m_inoutline l ON l.m_inout_id=io.m_inout_id JOIN c_orderline ol ON ol.c_orderline_id=l.c_orderline_id WHERE io.ad_client_id=${CL} AND io.posted='Y' AND io.issotrx='Y' AND (ol.c_currency_id<>100 OR ol.qtyordered<>l.movementqty) ORDER BY 1 DESC ${ALL ? '' : 'LIMIT 4'}`),
    ids(`SELECT m_inout_id AS id FROM m_inout WHERE ad_client_id=${CL} AND posted='Y' AND issotrx='Y' AND movementtype='C-' AND docstatus='RE' ORDER BY 1 DESC LIMIT 2`)));
  let mi = uniq(ids(`SELECT m_matchinv_id AS id FROM m_matchinv WHERE ad_client_id=${CL} AND posted='Y' ORDER BY 1 DESC ${lim}`).concat(ids(`SELECT m.m_matchinv_id AS id FROM m_matchinv m JOIN c_invoiceline il ON il.c_invoiceline_id=m.c_invoiceline_id WHERE m.ad_client_id=${CL} AND m.posted='Y' AND il.c_orderline_id IS NULL ORDER BY 1 DESC LIMIT 4`)));
  let rq = uniq(ids(`SELECT m_requisition_id AS id FROM m_requisition WHERE ad_client_id=${CL} AND posted='Y' AND docstatus IN ('CO','CL','VO') ORDER BY 1 DESC ${lim}`));
  const lineOf = id => pg(`SELECT c_orderline_id AS id FROM c_orderline WHERE c_order_id=${id} AND qtyordered>0 ORDER BY line`).map(r => r.id);
  let poV = ord("d.docbasetype='POO' AND o.docstatus='CO' AND (SELECT count(*) FROM c_orderline l WHERE l.c_order_id=o.c_order_id AND l.qtyordered>0)>1", 'LIMIT 1')[0], soV = ord("d.docbasetype='SOO' AND o.docstatus='CO' AND EXISTS (SELECT 1 FROM c_orderline l WHERE l.c_order_id=o.c_order_id AND l.qtyordered>1)", 'LIMIT 1')[0];
  if (REP) {   // the documents legacy answered for, not today's newest
    const asked = Object.keys(tape).map(x => JSON.parse(x)).filter(b => b.op === 'postdoc' && b.facts), on = (t, sets) => uniq(asked.filter(b => b.table === t && !!b.sets === sets).map(b => b.ids[0])), isPO = i => pg(`SELECT 1 AS x FROM c_order o JOIN c_doctype d ON d.c_doctype_id=o.c_doctype_id WHERE o.c_order_id=${i} AND d.docbasetype='POO'`).length > 0;
    const O = on('C_Order', false), V = uniq(asked.filter(b => (b.sets || []).some(x => x.values.PriceCost)).map(b => b.ids[0]));
    po = O.filter(isPO); so = O.filter(i => !isPO(i)); io = on('M_InOut', false); mi = on('M_MatchInv', false); rq = on('M_Requisition', false); poV = V.find(isPO); soV = V.find(i => !isPO(i));
  }
  const lp = lineOf(poV), ls = lineOf(soV), H = (id, v) => ({ table: 'C_Order', id, values: v }), L = (id, v) => ({ table: 'C_OrderLine', id, values: v });
  const reqO = pg(`SELECT DISTINCT l.c_order_id AS id FROM c_orderline l JOIN m_requisitionline r ON r.c_orderline_id=l.c_orderline_id JOIN c_order o ON o.c_order_id=l.c_order_id WHERE o.ad_client_id=${CL} AND o.posted='Y'`).map(r => r.id)[0];
  const work = [];
  const plain = (kind, table, list) => list.forEach(id => work.push({ kind, table, id, name: 'stored' }));
  plain('PO', 'C_Order', po); plain('SO', 'C_Order', so); plain('SHIP', 'M_InOut', io); plain('MATCHINV', 'M_MatchInv', mi); plain('REQ', 'M_Requisition', rq);
  if (reqO) work.push({ kind: 'PO', table: 'C_Order', id: reqO, name: 'fulfils-requisitions', sets: [H(reqO, { C_DocType_ID: 126, IsSOTrx: 'N' })], needs: 'R' });
  if (reqO) work.push({ kind: 'PO', table: 'C_Order', id: reqO, name: 'fulfils-requisitions-IsSOTrx-Y', sets: [H(reqO, { C_DocType_ID: 126 })], needs: 'R' });
  for (const [kind, id, l] of [['PO', poV, lp], ['SO', soV, ls]]) { if (!id || !l.length) continue;
    const v = (name, sets) => work.push({ kind, table: 'C_Order', id, name, sets });
    v('tax-included', [H(id, { IsTaxIncluded: 'Y' })].concat(l.map(x => L(x, { C_Tax_ID: 105 })))); v('tax-included-summary-tax', [H(id, { IsTaxIncluded: 'Y' }), L(l[0], { C_Tax_ID: 108 })]);
    v('price-cost', [L(l[0], { PriceCost: '3.333' })]); v('currency-eur', [H(id, { C_Currency_ID: 102 })].concat(l.map(x => L(x, { C_Currency_ID: 102 })))); v('rounding', l.map((x, i) => L(x, { LineNetAmt: ['1.01', '2.03', '3.03'][i % 3] })));
    v('line-of-another-org', [L(l[0], { AD_Org_ID: 12 })]); v('charge-line', [L(l[0], { M_Product_ID: null, C_Charge_ID: 100 })]); v('no-product-no-charge', [L(l[0], { M_Product_ID: null })]); v('described', [H(id, { Description: 'g5 header' }), L(l[0], { Description: 'g5 line' })]); }

  // ---- the twin gets legacy's rows: masters and accounting setup whole, documents of the population with what they point at
  const list = a => (a.length ? a.join(',') : '0'), loaded = {};
  const load = (t, where) => { const have = q(`PRAGMA table_info(${t})`).map(c => c.name.toLowerCase()); if (!have.length) return; const rows = pg(`SELECT * FROM ${t} WHERE ${where}`), use = Object.keys(rows[0] || {}).filter(c => have.includes(c));
    k.db.run(`DELETE FROM ${t} WHERE ${where}`); if (use.length) { const st = k.db.prepare(`INSERT INTO ${t} (${use.join(',')}) VALUES (${use.map(() => '?').join(',')})`); rows.forEach(r => st.run(use.map(c => (typeof r[c] === 'boolean' ? (r[c] ? 'Y' : 'N') : r[c])))); st.free(); } loaded[t] = rows.length; };
  console.log = () => {};
  ['c_acctschema', 'c_acctschema_gl', 'c_acctschema_default', 'c_acctschema_element', 'c_validcombination', 'c_elementvalue', 'm_product', 'm_product_acct', 'm_product_category', 'm_product_category_acct', 'm_product_po', 'c_bpartner', 'c_bpartner_location', 'c_bp_group', 'c_bp_group_acct', 'c_bp_customer_acct', 'c_bp_vendor_acct',
    'c_charge', 'c_charge_acct', 'c_tax', 'c_doctype', 'gl_category', 'ad_clientinfo', 'ad_orginfo', 'm_warehouse', 'm_locator', 'c_year', 'c_period', 'm_costelement', 'm_cost', 'm_costdetail'].forEach(t => load(t, `ad_client_id=${CL}`));
  ['c_tax', 'm_product_category', 'm_product_category_acct'].forEach(t => k.db.run(`DELETE FROM ${t} WHERE ad_client_id NOT IN (0,${CL})`));   // the seed's demo tenants (12, 13) hang their taxes under tenant 11's summary tax and their categories on schema 101: rows the pilot does not hold, read by queries legacy too runs without a tenant filter
  load('m_costhistory', `ad_client_id=${CL}`); load('c_conversion_rate', 'ad_client_id IN (0,11)');
  const inI = `m_inout_id IN (${list(io)})`, mil = `SELECT c_invoiceline_id FROM m_matchinv WHERE m_matchinv_id IN (${list(mi)})`, mrl = `SELECT m_inoutline_id FROM m_matchinv WHERE m_matchinv_id IN (${list(mi)})`;
  const orders = uniq(po.concat(so, [poV, soV, reqO].filter(Boolean), ids(`SELECT DISTINCT ol.c_order_id AS id FROM c_orderline ol WHERE ol.c_orderline_id IN (SELECT c_orderline_id FROM m_inoutline WHERE ${inI} UNION SELECT c_orderline_id FROM c_invoiceline WHERE c_invoiceline_id IN (${mil}) UNION SELECT c_orderline_id FROM m_matchpo WHERE c_invoiceline_id IN (${mil}) UNION SELECT c_orderline_id FROM m_inoutline WHERE m_inoutline_id IN (${mrl}))`)));
  const recs = uniq(io.concat(ids(`SELECT DISTINCT m_inout_id AS id FROM m_inoutline WHERE m_inoutline_id IN (${mrl})`))), invs = ids(`SELECT DISTINCT c_invoice_id AS id FROM c_invoiceline WHERE c_invoiceline_id IN (${mil})`);
  const revs = ids(`SELECT reversal_id AS id FROM m_inout WHERE m_inout_id IN (${list(io)}) AND reversal_id>0`), allIo = uniq(recs.concat(revs));
  ['c_order', 'c_orderline', 'c_ordertax'].forEach(t => load(t, `c_order_id IN (${list(orders)})`)); load('m_requisitionline', `m_requisition_id IN (${list(rq)}) OR c_orderline_id IS NOT NULL`); load('m_requisition', `m_requisition_id IN (${list(rq)})`);
  ['m_inout', 'm_inoutline'].forEach(t => load(t, `m_inout_id IN (${list(allIo)})`)); load('m_inoutlinema', `m_inoutline_id IN (SELECT m_inoutline_id FROM m_inoutline WHERE m_inout_id IN (${list(allIo)}))`);
  ['c_invoice', 'c_invoiceline', 'c_invoicetax'].forEach(t => load(t, `c_invoice_id IN (${list(invs)})`)); load('m_matchinv', `m_matchinv_id IN (${list(mi)}) OR c_invoiceline_id IN (SELECT c_invoiceline_id FROM c_invoiceline WHERE c_invoice_id IN (${list(invs)}))`);
  load('m_matchpo', `c_orderline_id IN (SELECT c_orderline_id FROM c_orderline WHERE c_order_id IN (${list(orders)}))`); load('fact_acct', `(ad_table_id=319 AND record_id IN (${list(allIo)})) OR (ad_table_id=318 AND record_id IN (${list(invs)}))`);
  console.log = real; log('§COMMIT_SYNC rows from the pilot ' + JSON.stringify(loaded));

  const setType = ct => k.db.run('UPDATE c_acctschema SET commitmenttype=? WHERE ad_client_id=?', [BREAK === 'off' ? 'N' : ct, CL]);
  function twin(w, ct) {
    const t = w.table.toLowerCase(); k.db.run('SAVEPOINT g5'); setType(ct);
    try {
      (w.sets || []).forEach(s => { const c = Object.keys(s.values); k.db.run(`UPDATE ${s.table.toLowerCase()} SET ${c.map(x => x.toLowerCase() + '=?').join(',')} WHERE ${s.table.toLowerCase()}_id=?`, c.map(x => s.values[x]).concat([s.id])); });
      const trx = new K.ML.Trx(k.q, k.env(K.S)), doc = trx.get(t, w.id); if (!doc) return { status: 'ABSENT', rows: [] };
      let why = ''; console.log = () => {}; try { P.post(trx, t, doc, { repost: true }); } catch (e) { return { status: 'EXC ' + e.message, rows: [] }; } finally { console.log = real; }
      why = trx.log.filter(l => /posted=[^Y]|UNPORTED/.test(l)).join(' | ').slice(0, 260);
      return { status: String((trx.get(t, w.id) || {}).posted), why, rows: trx.groupOps().filter(o => o && o.table === 'fact_acct' && o.op_type === 'CRUD_CREATE' && String(o.fields.record_id) === String(w.id) && Number(o.fields.ad_table_id) === Number(q('SELECT ad_table_id AS i FROM ad_table WHERE lower(tablename)=?', [t])[0].i)).map(o => o.fields) };   // this document's own rows, as Oracle.java reads them (AD_Table_ID + Record_ID): a posting may post later documents again (DocManager.startBackDateProcess)
    } finally { k.db.run('ROLLBACK TO g5'); k.db.run('RELEASE g5'); }
  }
  async function legacy(w, ct) {
    const r = await oracle({ op: 'postdoc', table: w.table, ids: [w.id], facts: true, allCols: true, commitmentType: ct, sets: w.sets }); if (!r.ok) throw new Error(`oracle ${w.table} ${w.id}: ${r.error}`);
    const d = r.docs[0]; if (Object.values(d.commitmentType || {}).some(x => x !== ct)) throw new Unjudged('the schemas did not carry type ' + ct);
    return { status: d.error != null ? 'E' : d.posted, why: d.error, rows: d.factRows || [] };
  }
  const isC = f => f.postingtype !== 'A', of = (r, f) => r.rows.filter(f).map(key).sort(), seq = r => r.rows.reduce((a, f) => { const x = f.c_acctschema_id + f.postingtype; if (a[a.length - 1] !== x) a.push(x); return a; }, []).join(',');
  const stat = {}, diffs = [], act = { judged: 0, equal: 0, moved: 0, list: [] }; let unjudged = 0, neg = null; const pre = [];
  const equalC = (l, t) => l.status === t.status && JSON.stringify(of(l, isC)) === JSON.stringify(of(t, isC));
  for (const w of work) {
    const base = {};
    for (const ct of TYPES) {
      const s = stat[w.kind + '/' + ct] = stat[w.kind + '/' + ct] || { judged: 0, equal: 0, lines: 0, inc: 0 };
      let l; try { l = await legacy(w, ct); } catch (e) { if (!(e instanceof Unjudged)) throw e; s.inc++; unjudged++; log(`§COMMIT_UNJUDGED ${w.table} ${w.id} ${w.name} type=${ct} ${e.message}`); continue; }
      const t = twin(w, ct), nC = l.rows.filter(isC).length;
      if (ct === 'N') { base.l = l; base.t = t; }
      if (base.l && base.l.status !== base.t.status) { if (ct === 'N') { pre.push(`${w.table} ${w.id}`); log(`§COMMIT_PREEXISTING ${w.table} ${w.id} ${w.name} differs with accounting type N already: legacy=${l.status} twin=${t.status} ${t.why}`); } continue; }   // open, but not this arm's: no commitment can be judged on a document that does not post
      const okC = equalC(l, t), okSeq = !okC || !nC || BREAK || JSON.stringify(of(l, f => !isC(f)).length) !== JSON.stringify(of(t, f => !isC(f)).length) || seq(l) === seq(t);
      s.judged++; s.lines += nC; if (okC && okSeq) s.equal++;
      else { diffs.push(`${w.kind}/${ct}:${w.id}:${w.name}`); if (diffs.length <= 20) { const a = of(l, isC), b = of(t, isC); log(`§COMMIT_DIFF ${w.table} ${w.id} ${w.name} type=${ct} legacy=${l.status}/${a.length} twin=${t.status}/${b.length} order_of_facts=${okSeq ? 'same' : seq(l) + ' vs ' + seq(t)}${l.why ? ' legacy_why=' + String(l.why).slice(0, 160) : ''}${t.why ? ' twin_why=' + t.why : ''}`);
        a.filter(x => !b.includes(x)).slice(0, 4).forEach(x => log('    legacy only: ' + short(x))); b.filter(x => !a.includes(x)).slice(0, 4).forEach(x => log('    twin only:   ' + short(x))); } }
      if (nC && okC && !neg) { const m = { status: t.status, rows: t.rows.map(f => Object.assign({}, f)) }, x = m.rows.find(isC); x.amtacctdr = Number(x.amtacctdr) + 0.01; neg = { id: w.table + ' ' + w.id + ' ' + ct, caught: !equalC(l, m) }; }
      // the Actual books: unmoved by the type (balancing lines may carry the order's currency, §G5 addendum 3), and equal to legacy's as far as they are under N
      if (base.l && /SHIP|MATCHINV/.test(w.kind)) { const A = r => of({ rows: r.rows.map(f => Object.assign({}, f, { c_currency_id: null })) }, f => !isC(f)); act.judged++; if (JSON.stringify(A(l)) === JSON.stringify(A(t))) act.equal++; else if (ct === 'N') act.list.push(w.kind + ' ' + w.id);
        if (JSON.stringify(A(t)) !== JSON.stringify(A(base.t)) || JSON.stringify(A(l)) !== JSON.stringify(A(base.l))) { act.moved++; log(`§COMMIT_ACTUAL_MOVED ${w.table} ${w.id} type=${ct} legacy_moved=${JSON.stringify(A(l)) !== JSON.stringify(A(base.l))} twin_moved=${JSON.stringify(A(t)) !== JSON.stringify(A(base.t))}`); } }
    }
  }
  // ---- a sale whose shipment is made while the order completes (POS order): the release is read outside that transaction, so there is none (Doc_Order.java:655). Twin: the kernel's composite.
  const day = pg("SELECT to_char(now(),'YYYY-MM-DD') AS d")[0].d, f = { AD_Org_ID: 11, IsSOTrx: 'Y', C_DocTypeTarget_ID: 135, C_DocType_ID: 135, C_BPartner_ID: 112, C_BPartner_Location_ID: 108, Bill_BPartner_ID: 112, Bill_Location_ID: 108, M_Warehouse_ID: 103, M_PriceList_ID: 101, C_Currency_ID: 100, C_PaymentTerm_ID: 105, SalesRep_ID: 101, PaymentRule: 'P', DeliveryRule: 'A', InvoiceRule: 'I', DocStatus: 'DR', DocAction: 'CO', DateOrdered: day, DateAcct: day, DatePromised: day };
  const E = rows => rows.filter(isC).map(x => [x.c_acctschema_id, x.postingtype, x.account_id, Number(x.amtsourcedr), Number(x.amtsourcecr), Number(x.amtacctdr), Number(x.amtacctcr), Number(x.qty), norm('m', x.m_product_id)].join(':')).sort();
  let intrx = 'INCONCLUSIVE', intrxWhy = '';
  try {
    const r = await oracle({ op: 'makedoc', header: { table: 'C_Order', fields: f }, lines: [{ table: 'C_OrderLine', parentColumn: 'C_Order_ID', fields: { M_Product_ID: 137, QtyEntered: 2, QtyOrdered: 2, C_Tax_ID: 104 } }], actions: ['CO'], commitmentType: 'S', facts: true, allCols: true,
      post: [{ table: 'C_Order', idSql: 'SELECT C_Order_ID FROM C_Order WHERE C_Order_ID=?' }, { table: 'M_InOut', idSql: 'SELECT M_InOut_ID FROM M_InOut WHERE C_Order_ID=?' }] });
    const d = r.doc || {}, lp2 = d.post || []; if (d.exception || lp2.length !== 2 || !(lp2[1].id > 0)) intrxWhy = 'legacy fixture: ' + (d.exception || JSON.stringify(d.steps || r).slice(0, 200));
    else {
      setType('S'); const one = o => ({ const: o }), H1 = {}; Object.keys(f).forEach(c => { H1[c] = one(/^Date/.test(c) ? f[c] + ' 00:00:00' : f[c]); });
      console.log = () => {}; let p; try { p = K.push({ header: { table: 'C_Order', fields: H1 }, lines: { table: 'C_OrderLine', parent: 'C_Order_ID', from: 'lines', lineNo: { col: 'Line', step: 10 }, fields: { M_Product_ID: one(137), QtyEntered: one(2), QtyOrdered: one(2), C_Tax_ID: one(104) } }, docAction: { action: 'CO' } }, { lines: [{}] }, null, { composite: true }); } finally { console.log = real; }
      const io2 = p.ok ? q('SELECT m_inout_id AS id, posted FROM m_inout WHERE c_order_id=?', [p.id])[0] : null, fa = (t, id) => E(q('SELECT * FROM fact_acct WHERE ad_table_id=? AND record_id=?', [t, id]));
      if (!io2) intrxWhy = 'twin fixture: ' + (p.error || 'no shipment');
      else { const a = E(lp2[0].factRows || []), b = fa(259, p.id), c = E(lp2[1].factRows || []), e = fa(319, io2.id), same = JSON.stringify(a) === JSON.stringify(b) && JSON.stringify(c) === JSON.stringify(e) && a.length > 0;
        intrx = same ? 'PASS' : 'FAIL'; intrxWhy = `order lines legacy=${a.length} twin=${b.length}, shipment release lines legacy=${c.length} twin=${e.length} (shipment posted legacy=${lp2[1].posted} twin=${io2.posted})` + (same ? '' : ' ' + a.join(' ') + ' | ' + b.join(' ') + ' || ' + c.join(' ') + ' | ' + e.join(' ')); }
    }
  } catch (e) { if (!(e instanceof Unjudged)) throw e; intrxWhy = e.message; }
  log(`§COMMIT_SAME_TRX ${intrx} type=S ${intrxWhy}`);

  // ---- verdict
  const BOOKS = { PO: 'CBAO', SO: 'SAO', SHIP: 'SAO', MATCHINV: 'CBAO', REQ: 'BA' }; let vac = 0, wrong = 0; const pop = {};
  for (const kind of Object.keys(BOOKS)) for (const ct of TYPES) { const s = stat[kind + '/' + ct] || { judged: 0, equal: 0, lines: 0, inc: 0 }, must = BOOKS[kind].includes(ct), v = s.equal !== s.judged ? 'FAIL' : !s.judged || s.inc || (must && !s.lines) ? 'INCONCLUSIVE' : 'PASS';
    if (v === 'INCONCLUSIVE') vac++; if (!must && s.lines) wrong++; log(`§COMMIT kind=${kind} type=${ct} ${v} equal=${s.equal} of ${s.judged} legacy_commitment_lines=${s.lines}`); }
  const T = { C_Order: ['PO', 'SO'], M_InOut: ['SHIP'], M_MatchInv: ['MATCHINV'], M_Requisition: ['REQ'] };
  for (const t of Object.keys(T)) { const ws = work.filter(w => w.table === t && w.name === 'stored'), bad = new Set(diffs.map(d => d.split(':')[1])); pop[t] = pg(`SELECT count(*) AS n FROM ${t} WHERE ad_client_id=${CL} AND posted='Y'`)[0].n;
    if (!unjudged && ws.length) log(`${t === 'M_InOut' || t === 'M_MatchInv' ? '§COMMIT_POSTDIFF' : '§POSTDIFF'} table=${t} judged=${ws.length} equal=${ws.filter(w => !bad.has(String(w.id))).length} population=${pop[t]} (every CommitmentType)`); }
  log(`§COMMIT_ACTUAL judged=${act.judged} equal_to_legacy=${act.equal} moved_by_type=${act.moved}${act.list.length ? ' different_already_under_N=' + act.list.slice(0, 20).join(',') : ''}`);
  log(`§COMMIT_NEG one cent on a twin line of ${neg ? neg.id : 'nothing'} ⇒ ${neg ? (neg.caught ? 'PASS caught' : 'FAIL not caught') : 'INCONCLUSIVE'}`);
  const after = S0(), untouched = before === after; log(`§COMMIT_PILOT_UNTOUCHED ${untouched ? 'PASS' : 'CHANGED'} before=${before} after=${after}`);
  const schemaSame = before.split(' fact_acct=')[0] === after.split(' fact_acct=')[0];
  const judged = Object.values(stat).reduce((a, s) => a + s.judged, 0), equal = Object.values(stat).reduce((a, s) => a + s.equal, 0), fail = diffs.length || wrong || act.moved || intrx === 'FAIL' || (neg && !neg.caught) || !schemaSame;
  log(`§COMMIT_VERDICT ${fail ? 'FAIL' : vac || unjudged || !neg || intrx !== 'PASS' ? 'INCONCLUSIVE' : 'PASS'} equal=${equal} of ${judged} documents x types, variants=${work.filter(w => w.sets).length}, inconclusive=${vac + unjudged}, open_already_under_N=${pre.length}, same_trx=${intrx}, break=${BREAK || 'none'}, legacy=${REP ? 'replayed from ' + path.basename(REP) : 'live'}, ms=${Date.now() - t0}`);
  if (REC) fs.mkdirSync(path.dirname(REC), { recursive: true }), fs.writeFileSync(REC, JSON.stringify(tape));
  process.exit(fail ? 1 : vac || unjudged || intrx !== 'PASS' ? 3 : 0);
})().catch(e => { const u = e instanceof Unjudged; console.log(`§COMMIT_VERDICT ${u ? 'INCONCLUSIVE' : 'FAIL exception'} ${u ? e.message : e.stack}`); process.exit(u ? 3 : 2); });
