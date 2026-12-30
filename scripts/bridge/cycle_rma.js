// ⚠ DO NOT REMOVE — THE RETURN CYCLE (M_RMA + its Customer Return / Vendor Return, prompts/SQLiteIDEMPIERE.md THE LIST item 4): legacy first, then the SHIPPED kernel, compared after every step.
// Loaded by witness_m3_gap.js (injected context, like cycle_p2p.js). Run alone: M3_ONLY=RMA. READ THE LOG: §RMA_STEP lines carry the ids and document numbers left on the pilot; §SCN / §GAP lines are the product.
// ONE reader for both sides (`side.rows(table, where)`: a WebService read on legacy, SQL on the kernel), so a key can not be formatted differently on one of them. Needs pilot/ws_model_rma.sql.
'use strict';
const fs = require('fs'), os = require('os'), path = require('path');
module.exports = function makeRMA(X) {
  const C = require('./client_ctx').ctx, { docAction } = require('./ad_client');
  const { cfg, query, createLink, kernel: KS, KR, legacyFactsOf, SCHEMA, SCHEMA2, TODAY, cents, lc, log } = X;
  const PRODUCT = C.prod.rake, DAY = TODAY + ' 00:00:00', num = v => String(Number(v || 0)), yn = v => (v === true || v === 'Y' ? 'Y' : 'N'), day = v => String(v || '').slice(0, 10);
  // the client's own return document types and RMA type (GardenWorld: 131 -> 149, 150 -> 151; type 100)
  const FLOW = { C: { so: 'Y', rmaDt: 131, ioDt: 149, bp: C.customer, loc: C.customerLoc, move: 'C+' }, V: { so: 'N', rmaDt: 150, ioDt: 151, bp: C.vendor, loc: C.vendorLoc, move: 'V-' } }, RMATYPE = 100;
  const cst = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, { const: v }])), pth = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, { path: v }]));
  const DESC = {};
  for (const [k, F] of Object.entries(FLOW)) {
    DESC['rma' + k] = { composite: 'SyncOrder',
      header: { serviceType: 'Bridge_createData_M_RMA', table: 'M_RMA', fields: { ...cst({ AD_Org_ID: C.org, C_DocType_ID: F.rmaDt, IsSOTrx: F.so, M_RMAType_ID: RMATYPE, SalesRep_ID: C.user }), ...pth({ InOut_ID: 'ship', Name: 'name' }) } },
      lines: { serviceType: 'Bridge_createData_M_RMALine', table: 'M_RMALine', parent: 'M_RMA_ID', from: 'lines', lineNo: { col: 'Line', step: 10 }, fields: { ...cst({ AD_Org_ID: C.org }), ...pth({ M_InOutLine_ID: 'iol', Qty: 'qty' }) } },
      docAction: { serviceType: 'Bridge_setDocAction_M_RMA', table: 'M_RMA', action: 'CO' } };
    const ret = one => ({ composite: 'SyncOrder',
      header: { serviceType: 'Pilot_createData_M_InOut', table: 'M_InOut', fields: { ...cst({ AD_Org_ID: C.org, C_DocType_ID: F.ioDt, MovementType: F.move, IsSOTrx: F.so, C_BPartner_ID: F.bp, C_BPartner_Location_ID: F.loc, M_Warehouse_ID: C.wh }), ...pth({ M_RMA_ID: 'rma', MovementDate: 'date', DateAcct: 'date' }) } },
      lines: { serviceType: 'Pilot_createData_M_InOutLine', table: 'M_InOutLine', parent: 'M_InOut_ID', from: 'lines', lineNo: { col: 'Line', step: 10 },
        fields: { ...cst({ AD_Org_ID: C.org, M_Locator_ID: C.locator }), ...pth({ M_RMALine_ID: 'rl', M_Product_ID: 'product', MovementQty: 'qty', QtyEntered: 'qty' }) } },
      docAction: { serviceType: 'Pilot_setDocAction_M_InOut', table: 'M_InOut', action: 'CO', ...(one ? {} : { separateCall: true }) } });   // the window saves, then completes (§D7); `one` = both in ONE transaction, as the generate process
    DESC['ret' + k] = ret(false); DESC['ret' + k + '1'] = ret(true);
  }

  // ================= the two sides =================
  const READ = { m_rma: 'QueryMRMA', m_rmaline: 'QueryMRMALine', m_rmatax: 'QueryMRMATax', m_inout: 'QueryMInOut', m_inoutline: 'QueryMInOutLine', m_inoutlinema: 'QueryMInOutLineMA', m_inoutconfirm: 'QueryMInOutConfirm', m_storageonhand: 'QueryStorage', m_cost: 'QueryMCost' };
  const SRVLOG = process.env.PILOT_SERVER_LOG || path.join(os.homedir(), 'idempiere-pilot', 'server.log');
  let link = null;
  const legacy = { name: 'legacy', st: {},
    rows: async (t, w) => (await query(cfg, READ[t], w)).map(lc),
    push: async (n, p) => {
      if (!link) { let bytes = null; link = await createLink({ cfg, persistence: { load: () => bytes, save: b => { bytes = Uint8Array.from(b); } }, descriptors: DESC }); }
      let off = 0; try { off = fs.statSync(SRVLOG).size; } catch (e) { /* no log: the reason stays unknown */ }
      const u = link.submit(n, p); await link.drain(); const s = link.store.get(u);
      if (s.state === 'CONFIRMED') return { ok: true, id: link.store.idmap(u)[0].server_id };
      if (/not allowed|No permission|Unknown web service/i.test(s.error || '')) throw new Error('§WS_CONFIG ' + s.error);
      await new Promise(r => setTimeout(r, 1200)); let key = '';                                                       // the WebService answers "Cannot save record"; the AD_Message key is in the server's log
      let grown = 0; try { const b = fs.readFileSync(SRVLOG).subarray(off).toString(), m = [...b.matchAll(/saveError: ([^\n[]+?) - /g)]; grown = b.length; key = m.length ? m[m.length - 1][1].trim() : ''; } catch (e) { /* said below */ }
      // a refused save always writes to that log: when it did not grow, the pilot writes elsewhere and the reason is unknown, which is no gap of ours (2026-12-30: two runs reported one)
      if (!grown) throw new Error(`§PILOT_LOG ${SRVLOG} did not grow on a refused save: start the pilot with its output in that file (start.sh), or set PILOT_SERVER_LOG`);
      return { ok: false, error: `${s.error}${key ? ' [' + key + ']' : ''}` }; },
    act: async (type, t, id, a) => docAction(cfg, type, t, id, a),
    posted: async id => { for (let i = 0; i < 10; i++) { const h = (await legacy.rows('m_inout', `M_InOut_ID=${id}`))[0]; if (h.docstatus !== 'CO' || ['Y', 'E'].includes(h.posted) || h.posted === true) return; await new Promise(r => setTimeout(r, 1500)); } },
    books: async (id, h) => (h.posted === 'E' ? ['REFUSED:Posted=E', 'REFUSED:Posted=E'] : [await legacyFactsOf(319, id, SCHEMA), await legacyFactsOf(319, id, SCHEMA2)]) };
  const kern = { name: 'kernel', st: {},
    rows: async (t, w) => KS.q(`SELECT * FROM ${t} WHERE ${w}`),
    push: async (n, p) => KS.push(DESC[n], p, null, { composite: true }),
    act: async (type, t, id, a) => KS.act(t.toLowerCase(), id, a),
    posted: async () => {}, books: async id => KR.books(319, id) };

  // ================= one reader for both =================
  const onHand = async s => { const by = {}; for (const r of await s.rows('m_storageonhand', `M_Product_ID=${PRODUCT} AND M_Locator_ID=${C.locator}`)) { const k = day(r.datematerialpolicy); by[k] = (by[k] || 0) + Number(r.qtyonhand || 0); } return by; };
  const moved = (a, b) => [...new Set(Object.keys(a).concat(Object.keys(b)))].sort().map(k => [k, (b[k] || 0) - (a[k] || 0)]).filter(x => x[1]).map(x => x.join(':')).join('|') || 'none';
  const total = o => Object.values(o).reduce((a, v) => a + v, 0);
  const costs = async s => (await s.rows('m_cost', `M_Product_ID=${PRODUCT} AND C_AcctSchema_ID IN (${SCHEMA},${SCHEMA2}) AND AD_Org_ID=0 AND M_AttributeSetInstance_ID=0`))   // every cost element of both schemas
    .filter(c => Number(c.currentqty) || Number(c.currentcostprice)).map(c => `${c.c_acctschema_id}/${c.m_costelement_id}:${num(c.currentcostprice)}@${num(c.currentqty)}/${num(c.cumulatedqty)}/${num(c.cumulatedamt)}`).sort().join('|') || 'none';
  const rej = r => ({ outcome: 'REJECTED', reason: String(r.error || '').slice(0, 200), reason_code: (/AmtReturned>Shipped|InOutLineAlreadyEntered|NoLines/.exec(r.error || '') || ['other'])[0] });
  const note = (s, f, what, id, doc) => log(`§RMA_STEP ${s.name} ${f.row} ${what}=${id} documentno=${doc}`);

  // f = { row, flow, key, qty, src } : an RMA of `qty` against the first line of the in-out `src`
  async function rma(s, f) {
    const src = s.st[f.src], h0 = await onHand(s), c0 = await costs(s);
    const r = await s.push('rma' + f.flow, { ship: src.io, name: 'M3 ' + f.row, lines: [{ iol: src.line, qty: f.qty === 'over' ? src.qty + 1 : f.qty }] });
    if (!r.ok) return rej(r);
    const h = (await s.rows('m_rma', `M_RMA_ID=${r.id}`))[0], ls = await s.rows('m_rmaline', `M_RMA_ID=${r.id}`), tx = await s.rows('m_rmatax', `M_RMA_ID=${r.id}`), h1 = await onHand(s);
    s.st[f.key] = { rma: r.id, rl: ls[0].m_rmaline_id }; note(s, f, 'M_RMA', r.id, h.documentno);
    return { outcome: 'COMPLETED', docstatus: h.docstatus, processed: yn(h.processed), docaction: h.docaction, approved: yn(h.isapproved), partner: String(h.c_bpartner_id), currency: String(h.c_currency_id), amt: cents(h.amt),
      lines: ls.map(l => `${l.line}:${l.m_product_id}:${num(l.qty)}:${cents(l.amt)}:${cents(l.linenetamt)}:${l.c_tax_id}:${num(l.qtydelivered)}:${yn(l.processed)}`).sort().join('|'),
      taxes: tx.map(t => `${t.c_tax_id}:${cents(t.taxbaseamt)}:${cents(t.taxamt)}`).sort().join('|') || 'none', storage: moved(h0, h1), cost_moved: String((await costs(s)) !== c0) };
  }
  // the return in-out of that RMA, completed the way a user has to: when the document type asks for a confirmation, Complete stops at In Progress, the confirmation is completed, then Complete again
  async function ret(s, f) {
    const R = s.st[f.key], h0 = await onHand(s), qty = f.qty + (s === kern ? (f.mut || 0) : 0);
    const r = await s.push('ret' + f.flow + (f.one ? '1' : ''), { rma: R.rma, date: DAY, lines: [{ rl: R.rl, product: PRODUCT, qty }] });
    if (!r.ok) return rej(r);
    const head = async () => (await s.rows('m_inout', `M_InOut_ID=${r.id}`))[0], conf = async () => s.rows('m_inoutconfirm', `M_InOut_ID=${r.id}`);
    const walk = [(await head()).docstatus]; let cs = await conf();
    if (walk[0] === 'IP' && cs.length) {
      walk.push('confirm ' + cs.map(c => `${c.confirmtype}:${c.docstatus}`).sort().join(','));
      for (const c of cs) { const a = await s.act('BridgeDocActionInOutConfirm', 'M_InOutConfirm', c.m_inoutconfirm_id, 'CO'); if (!a.ok) return rej(a); }
      cs = await conf(); walk.push('confirmed ' + cs.map(c => `${c.confirmtype}:${c.docstatus}`).sort().join(','), (await head()).docstatus);
      const a = await s.act('Pilot_setDocAction_M_InOut', 'M_InOut', r.id, 'CO'); if (!a.ok) return rej(a);
      walk.push((await head()).docstatus);
    }
    await s.posted(r.id); const h = await head(), ls = await s.rows('m_inoutline', `M_InOut_ID=${r.id}`), ma = await s.rows('m_inoutlinema', `M_InOutLine_ID IN (${ls.map(l => l.m_inoutline_id).join(',')})`);
    const h1 = await onHand(s), rl = (await s.rows('m_rmaline', `M_RMALine_ID=${R.rl}`))[0], [b1, b2] = h.docstatus === 'CO' ? await s.books(r.id, h) : ['not complete', 'not complete'];
    note(s, f, 'M_InOut', r.id, h.documentno); for (const c of cs) note(s, f, 'M_InOutConfirm', c.m_inoutconfirm_id, c.documentno);
    return { outcome: 'COMPLETED', docstatus: h.docstatus, walk: walk.join(' > '), processed: yn(h.processed), posted: String(h.posted), movementtype: h.movementtype, doctype: String(h.c_doctype_id), salesrep: String(h.salesrep_id),
      lines: ls.map(l => `${l.line}:${l.m_product_id}:${num(l.movementqty)}:${num(l.confirmedqty)}:${num(l.targetqty)}`).sort().join('|'), line_ma: ma.map(m => `${Number(m.m_attributesetinstance_id || 0)}:${num(m.movementqty)}:${day(m.datematerialpolicy)}`).sort().join('|') || 'none',
      stock_delta: String(total(h1) - total(h0)), storage: moved(h0, h1), rma_delivered: num(rl.qtydelivered), cost: await costs(s), books: b1, books_euro: b2 };
  }
  // the source in-outs, handed over by the setup rows: { io, line, qty }
  async function source(s, key, ioWhere) { const io = (await s.rows('m_inout', ioWhere)).find(x => x.docstatus === 'CO'), l = io && (await s.rows('m_inoutline', `M_InOut_ID=${io.m_inout_id}`))[0]; if (l) { s.st[key] = { io: io.m_inout_id, line: l.m_inoutline_id, qty: Number(l.movementqty) }; log(`§RMA_STEP ${s.name} source ${key} M_InOut=${io.m_inout_id} documentno=${io.documentno}`); } return !!l; }

  const KRMA = ['outcome', 'docstatus', 'processed', 'docaction', 'approved', 'partner', 'currency', 'amt', 'lines', 'taxes', 'storage', 'cost_moved'];
  const KRET = ['outcome', 'docstatus', 'walk', 'processed', 'posted', 'movementtype', 'doctype', 'salesrep', 'lines', 'line_ma', 'stock_delta', 'storage', 'rma_delivered', 'cost', 'books', 'books_euro'];
  const STEPS = [
    { id: 'RMA1-customer-rma', fn: rma, keys: KRMA, facts: { flow: 'C', src: 'shipment', key: 'c', qty: 2 } },
    { id: 'RMA2-customer-RETURN', fn: ret, keys: KRET, facts: { flow: 'C', key: 'c', qty: 2 } },
    { id: 'RMA3-vendor-rma', fn: rma, keys: KRMA, facts: { flow: 'V', src: 'receipt', key: 'v', qty: 2 } },
    { id: 'RMA4-vendor-RETURN', fn: ret, keys: KRET, facts: { flow: 'V', key: 'v', qty: 2 } },
    { id: 'RMA4b-second-vendor-rma', fn: rma, keys: KRMA, facts: { flow: 'V', src: 'receipt', key: 'v1', qty: 1 } },
    { id: 'RMA4c-vendor-one-trx-RETURN', fn: ret, keys: KRET, facts: { flow: 'V', key: 'v1', qty: 1, one: true } },
    { id: 'RMA5-REJ-more-than-shipped', fn: rma, keys: ['outcome', 'reason_code'], facts: { flow: 'C', src: 'shipment', key: 'x', qty: 'over' } } ];
  const scenario = st => { const f = { ...st.facts, row: st.id }; return { id: st.id, facts: f, legacy: x => st.fn(legacy, x), local: x => st.fn(kern, x) }; };
  // the control: legacy's OWN answer of RMA4 (no second document on the pilot) against another kernel return on the same RMA line; only the keys that do not depend on the running cost
  const CONTROL = ['outcome', 'docstatus', 'lines', 'stock_delta', 'books', 'books_euro'];
  const control = (id, answer, mut) => ({ id, facts: { flow: 'V', key: 'v', qty: 2, mut, row: id }, legacy: async () => answer, local: x => ret(kern, x) });
  return { STEPS, scenario, CONTROL, control, source: async (key, whereL, whereK) => (await source(legacy, key, whereL)) && (await source(kern, key, whereK)) };
};
