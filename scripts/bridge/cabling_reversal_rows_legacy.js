// ⚠ DO NOT REMOVE — W-CABLING-REVERSAL-ROWS (prompts/datacentre_cabling.md §A0, steps S1 to S8 without the refused S4). READ THE LOG. PILOT ONLY (:8088). Snapshot before, restore after.
// ISSUE: "our ERP refuses to reverse a vendor receipt that is matched to an order; the port has no judge". This records what the REAL iDempiere holds, full rows, after every step; it ports nothing.
// Cases: A service, not stocked (126) · B stocked item (142): order, receipt 40, invoice 40, receipt 60, that receipt reversed, invoice reversed, first receipt reversed · A2, B2: order, receipt 40, no invoice at all, receipt reversed.
// Out: one JSON (argv[2]): {meta, steps:[{case, step, what, docs, tables:{<table>: full rows}}]}. Numbers stand as PostgreSQL writes them. Tables of the product (m_cost, m_storage*) hold all its rows; the others only rows of these documents.
// A step is recorded when every document of it is posted. VERDICT is INCONCLUSIVE when a status, a posting or a quantity is not the one of §A0: then the file is no judge.
'use strict';
const { execFileSync } = require('child_process'), fs = require('fs'), ad = require('./ad_client'), cfg = ad.cfgFromEnv(), J = JSON.stringify, OUT = process.argv[2];
if (!/^http:\/\/(localhost|127\.0\.0\.1):8088$/.test(cfg.base) || !OUT) { console.error('§RVR pilot only; usage: node cabling_reversal_rows_legacy.js <out.json>'); process.exit(2); }
const raw = sql => execFileSync('docker', ['exec', '-i', 'postgres', 'psql', '-U', 'postgres', '-d', 'idempiere_pilot', '-qtA', '-v', 'ON_ERROR_STOP=1', '-c', 'set search_path=adempiere;' + sql], { encoding: 'utf8', maxBuffer: 1 << 28 }).trim();
const agg = (sql, by) => raw(`select coalesce(jsonb_agg(to_jsonb(x) order by ${by}),'[]') from (${sql}) x`), rows = (sql, by) => JSON.parse(agg(sql, by || '1'));
const d = new Date(), DAY = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} 00:00:00`;
const ORG = 11, WH = 103, LOC = 101, VENDOR = 113, VLOC = 117, PLPO = 102;
let ok = 0, bad = 0; const chk = (n, g, w) => { const y = J(g) === J(w); y ? ok++ : bad++; console.log(`§RVR_CHECK ${y ? 'OK  ' : 'DIFF'} ${n} got=${J(g)} expected=${J(w)}`); };
const create = async (type, t, v) => Number((await ad.call(cfg, 'create_data', { ModelCRUD: { serviceType: type, TableName: t, RecordID: 0, Action: 'Create', DataRow: { field: Object.entries(v).map(([k, x]) => ({ '@column': k, val: String(x) })) } } })).StandardResponse['@RecordID']);
const steps = [], accounts = {};
async function run(name, prod, price, full) {
  const since = JSON.parse(raw("select json_build_object('cd',(select max(m_costdetail_id) from m_costdetail),'tr',(select max(m_transaction_id) from m_transaction))")), tag = 'CABLE_RVR_' + name + '_' + Date.now().toString(36);
  let po = 0, ol = 0; const inl = () => `(select m_inout_id from m_inout where c_order_id=${po})`, ivl = () => `(select c_invoice_id from c_invoice where c_order_id=${po})`, mpo = () => `(select m_matchpo_id from m_matchpo where c_orderline_id=${ol})`;
  const mi = () => `(select m_matchinv_id from m_matchinv where m_inoutline_id in (select m_inoutline_id from m_inoutline where m_inout_id in ${inl()}))`;
  const sets = () => ({
    c_order: `select * from c_order where c_order_id=${po}`, c_orderline: `select * from c_orderline where c_order_id=${po}`,
    m_inout: `select * from m_inout where m_inout_id in ${inl()}`, m_inoutline: `select * from m_inoutline where m_inout_id in ${inl()}`, m_inoutlinema: `select * from m_inoutlinema where m_inoutline_id in (select m_inoutline_id from m_inoutline where m_inout_id in ${inl()})`,
    c_invoice: `select * from c_invoice where c_invoice_id in ${ivl()}`, c_invoiceline: `select * from c_invoiceline where c_invoice_id in ${ivl()}`,
    m_matchpo: `select * from m_matchpo where c_orderline_id=${ol}`, m_matchinv: `select * from m_matchinv where m_matchinv_id in ${mi()}`,
    m_costdetail: `select * from m_costdetail where m_product_id=${prod} and m_costdetail_id>${since.cd}`, m_costhistory: `select h.* from m_costhistory h join m_costdetail c using(m_costdetail_id) where c.m_product_id=${prod} and h.m_costdetail_id>${since.cd}`,
    m_cost: `select * from m_cost where m_product_id=${prod}`, m_storagereservation: `select * from m_storagereservation where m_product_id=${prod}`, m_storageonhand: `select * from m_storageonhand where m_product_id=${prod}`,
    m_transaction: `select * from m_transaction where m_product_id=${prod} and m_transaction_id>${since.tr}`,
    fact_acct: `select f.* from fact_acct f join ad_table t using(ad_table_id) where (t.tablename='C_Order' and f.record_id=${po}) or (t.tablename='M_InOut' and f.record_id in ${inl()}) or (t.tablename='C_Invoice' and f.record_id in ${ivl()}) or (t.tablename='M_MatchPO' and f.record_id in ${mpo()}) or (t.tablename='M_MatchInv' and f.record_id in ${mi()})` });
  const BY = { m_inoutlinema: 'x.m_inoutline_id', m_cost: 'x.c_acctschema_id, x.m_costelement_id, x.ad_org_id', m_storagereservation: 'x.m_warehouse_id, x.issotrx, x.m_attributesetinstance_id', m_storageonhand: 'x.m_locator_id, x.datematerialpolicy, x.m_attributesetinstance_id' };
  const docs = () => po ? rows(`select 'c_order' t, c_order_id id, docstatus s, posted p from c_order where c_order_id=${po} union all select 'm_inout', m_inout_id, docstatus, posted from m_inout where m_inout_id in ${inl()} union all select 'c_invoice', c_invoice_id, docstatus, posted from c_invoice where c_invoice_id in ${ivl()} union all select 'm_matchpo', m_matchpo_id, '', posted from m_matchpo where c_orderline_id=${ol} union all select 'm_matchinv', m_matchinv_id, '', posted from m_matchinv where m_matchinv_id in ${mi()}`, 'x.t, x.id') : [];
  const rec = async (step, what, want, status) => {
    let D; for (let i = 0; i < 90; i++) { D = docs(); if (D.every(x => x.p !== 'N')) break; await new Promise(r => setTimeout(r, 2000)); }
    const S = sets(), t = {}, n = {}; for (const k of Object.keys(S)) { t[k] = agg(S[k], BY[k] || `x.${k}_id`); n[k] = JSON.parse(t[k]).length; }
    steps.push(`{"case":${J(name)},"step":${J(step)},"what":${J(what)},"product":${prod},"docs":${J(D)},"tables":{\n${Object.keys(t).map(k => `  ${J(k)}:${t[k]}`).join(',\n')}}}`);
    const F = JSON.parse(t.fact_acct); F.forEach(f => { accounts[f.account_id] = 1; });
    console.log(`§RVR_STEP ${name} ${step} ${what} docs=${D.map(x => x.t + ':' + x.id + x.s + '/' + x.p).join(' ')} rows=${Object.entries(n).map(x => x.join(':')).join(' ')}`);
    if (!want) return;
    const l = JSON.parse(t.c_orderline)[0]; chk(`${name} ${step} ordered/reserved/delivered/invoiced`, [l.qtyordered, l.qtyreserved, l.qtydelivered, l.qtyinvoiced].join('/'), want);
    chk(`${name} ${step} statuses`, D.filter(x => x.s).map(x => x.t + ':' + x.s).join(' '), status); chk(`${name} ${step} every document posted`, D.filter(x => x.p !== 'Y').map(x => x.t + x.id + '=' + x.p), []);
    const un = {}; F.forEach(f => { const k = f.c_acctschema_id + '/' + f.ad_table_id + '/' + f.record_id; un[k] = Math.round(((un[k] || 0) + f.amtacctdr - f.amtacctcr) * 100) / 100; }); chk(`${name} ${step} each document's facts are balanced`, Object.entries(un).filter(x => x[1]), []);
  };
  const act = async (T, id, a) => { const r = await ad.docAction(cfg, 'Pilot_setDocAction_' + T, T, id, a).catch(e => ({ ok: false, error: e.message })); console.log(`§RVR_DOC ${name} ${T} ${id} ${a} ok=${r.ok} error=${String(r.error || '').slice(0, 260)}`); if (!r.ok) throw new Error(`${name} ${T} ${a} refused`); };
  await rec('S0', 'before anything');
  const prj = await create('BridgeCreateCProject', 'C_Project', { Value: tag, Name: tag, C_Currency_ID: 100, ProjectLineLevel: 'P', ProjInvoiceRule: '-', IsCommitment: 'N' }), ph = await create('BridgeCreateCProjectPhase', 'C_ProjectPhase', { C_Project_ID: prj, SeqNo: 10, Name: 'Pulling' });
  po = await create('Pilot_createData_C_Order', 'C_Order', { AD_Org_ID: ORG, IsSOTrx: 'N', C_DocTypeTarget_ID: 126, M_Warehouse_ID: WH, C_BPartner_ID: VENDOR, C_BPartner_Location_ID: VLOC, M_PriceList_ID: PLPO, SalesRep_ID: 101, C_Project_ID: prj, DateOrdered: DAY, DateAcct: DAY, DatePromised: DAY });
  ol = await create('Pilot_createData_C_OrderLine', 'C_OrderLine', { AD_Org_ID: ORG, C_Order_ID: po, Line: 10, M_Product_ID: prod, QtyEntered: 100, QtyOrdered: 100, PriceEntered: price, PriceActual: price, C_Project_ID: prj, C_ProjectPhase_ID: ph, Description: 'run 1' });
  const receipt = async q => { const id = await create('Pilot_createData_M_InOut', 'M_InOut', { AD_Org_ID: ORG, C_DocType_ID: 122, MovementType: 'V+', IsSOTrx: 'N', C_Order_ID: po, C_BPartner_ID: VENDOR, C_BPartner_Location_ID: VLOC, M_Warehouse_ID: WH, C_Project_ID: prj, MovementDate: DAY, DateAcct: DAY });
    const line = await create('Pilot_createData_M_InOutLine', 'M_InOutLine', { AD_Org_ID: ORG, M_InOut_ID: id, Line: 10, C_OrderLine_ID: ol, M_Product_ID: prod, M_Locator_ID: LOC, QtyEntered: q, MovementQty: q, C_Project_ID: prj, C_ProjectPhase_ID: ph }); await act('M_InOut', id, 'CO'); return { id, line }; };
  const invoice = async (q, iol) => { const id = await create('Pilot_createData_C_Invoice', 'C_Invoice', { AD_Org_ID: ORG, C_DocTypeTarget_ID: 123, IsSOTrx: 'N', C_Order_ID: po, C_BPartner_ID: VENDOR, C_BPartner_Location_ID: VLOC, M_PriceList_ID: PLPO, SalesRep_ID: 101, C_Project_ID: prj, DateInvoiced: DAY, DateAcct: DAY });
    await create('Pilot_createData_C_InvoiceLine', 'C_InvoiceLine', { AD_Org_ID: ORG, C_Invoice_ID: id, Line: 10, C_OrderLine_ID: ol, M_InOutLine_ID: iol, M_Product_ID: prod, QtyEntered: q, QtyInvoiced: q, PriceEntered: price, PriceActual: price, C_Project_ID: prj, C_ProjectPhase_ID: ph }); await act('C_Invoice', id, 'CO'); return { id }; };
  const O = 'c_order:CO';
  await act('C_Order', po, 'CO'); await rec('S1', 'order completed, 100 at ' + price, '100/100/0/0', O);
  const a = await receipt(40); await rec('S2', 'receipt of 40', '100/60/40/0', O + ' m_inout:CO');
  if (!full) { await act('M_InOut', a.id, 'RC'); await rec('S3r', 'that receipt reversed (RC), never invoiced', '100/100/0/0', O + ' m_inout:RE m_inout:RE'); }
  else {
    const i = await invoice(40, a.line); await rec('S3', 'invoice of the 40', '100/60/40/40', 'c_invoice:CO ' + O + ' m_inout:CO');
    const b = await receipt(60); await rec('S5', 'receipt of the other 60', '100/0/100/40', 'c_invoice:CO ' + O + ' m_inout:CO m_inout:CO');
    await act('M_InOut', b.id, 'RC'); await rec('S6', 'the receipt of 60 reversed (RC)', '100/60/40/40', 'c_invoice:CO ' + O + ' m_inout:CO m_inout:RE m_inout:RE');
    await act('C_Invoice', i.id, 'RC'); await rec('S7', 'the invoice reversed (RC)', '100/60/40/0', 'c_invoice:RE c_invoice:RE ' + O + ' m_inout:CO m_inout:RE m_inout:RE');
    await act('M_InOut', a.id, 'RC'); await rec('S8', 'the receipt of 40 reversed (RC)', '100/100/0/0', 'c_invoice:RE c_invoice:RE ' + O + ' m_inout:RE m_inout:RE m_inout:RE m_inout:RE');
  }
  const net = raw(`select coalesce(string_agg(x.a||'='||x.n,', ' order by x.a),'none') from (select f.c_acctschema_id||' '||e.value||' '||e.name a, sum(f.amtacctdr-f.amtacctcr) n from (${sets().fact_acct}) f join c_elementvalue e on e.c_elementvalue_id=f.account_id group by 1 having sum(f.amtacctdr-f.amtacctcr)<>0) x`); console.log(`§RVR_FACT ${name} accounts that do not return to 0 at the end: ${net}`);
}
(async () => {
  let err = null; const ITEM = 142;
  try { const p = rows(`select m_product_id, producttype, isstocked from m_product where m_product_id in (126,${ITEM})`, 'x.m_product_id'); chk('the two products are what the cases need', p.map(x => x.producttype + x.isstocked), ['SN', 'IY']);
    await run('A_service', 126, 10, true); await run('A2_service_not_invoiced', 126, 10, false); await run('B_item', ITEM, 4, true); await run('B2_item_not_invoiced', ITEM, 4, false); } catch (e) { err = e; }
  const v = err || bad || !ok ? 'INCONCLUSIVE' : 'PASS', P = `(126,${ITEM})`;
  const meta = { verdict: v, error: err && err.message, checks_ok: ok, checks_diff: bad, recorded: new Date().toISOString(), server: 'iDempiere 13, pilot, client 11 GardenWorld (demo data)', script: 'scripts/bridge/cabling_reversal_rows_legacy.js' };
  const acc = Object.keys(accounts).length ? agg(`select c_elementvalue_id, value, name, accounttype from c_elementvalue where c_elementvalue_id in (${Object.keys(accounts)})`, 'x.c_elementvalue_id') : '[]';
  fs.writeFileSync(OUT, `{"meta":${J(meta)},\n"accounts":${acc},\n"ad_tables":${agg("select ad_table_id, tablename from ad_table where tablename in ('C_Order','M_InOut','C_Invoice','M_MatchPO','M_MatchInv')", 'x.ad_table_id')},\n"products":${agg('select * from m_product where m_product_id in ' + P, 'x.m_product_id')},\n"m_product_acct":${agg('select * from m_product_acct where m_product_id in ' + P, 'x.m_product_id, x.c_acctschema_id')},\n"c_acctschema":${agg('select * from c_acctschema where ad_client_id=11', 'x.c_acctschema_id')},\n"steps":[\n${steps.join(',\n')}\n]}\n`);
  JSON.parse(fs.readFileSync(OUT, 'utf8'));
  console.log(`§RVR_RESULT ${v} ok=${ok} diff=${bad} steps=${steps.length} file=${OUT} bytes=${fs.statSync(OUT).size}${err ? ' stopped: ' + err.stack : ''}`);
})();
