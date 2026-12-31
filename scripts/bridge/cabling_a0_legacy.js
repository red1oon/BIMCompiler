// ⚠ DO NOT REMOVE — W-CABLING-A0 (prompts/datacentre_cabling.md §A0). READ THE LOG: the § lines are the product, not the exit code.
// ISSUE: on a project's purchase order, what do QtyDelivered, CommittedAmt, InvoicedAmt become when a SERVICE line is received in part, invoiced, and both are taken back? Legacy only (the oracle).
// PILOT ONLY (:8088, db idempiere_pilot): writes through the WebServices, reads by SQL. Generate PO itself is measured by the parity lane (§PROJ-PROCS-LEGACY SP1) and is not run here.
'use strict';
const { execFileSync } = require('child_process');
const ad = require('./ad_client');
const cfg = ad.cfgFromEnv();
if (!/^http:\/\/(localhost|127\.0\.0\.1):8088$/.test(cfg.base)) { console.error('§A0 refuses ' + cfg.base + ' (pilot only)'); process.exit(2); }
const pg = sql => execFileSync('docker', ['exec', '-i', 'postgres', 'psql', '-U', 'postgres', '-d', 'idempiere_pilot', '-tAF', '|', '-v', 'ON_ERROR_STOP=1', '-c', 'set search_path=adempiere;' + sql], { encoding: 'utf8' }).trim().split('\n').filter(l => l && l !== 'SET').map(l => l.split('|'));
const d = new Date(), DAY = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')} 00:00:00`;
const ORG = 11, WH = 103, LOC = 101, SVC = 126, VENDOR = 113, VLOC = 117, PLPO = 102, PLSO = 101, QTY = 100, PRICE = 10;
let ok = 0, bad = 0, unjudged = 0;
const chk = (name, got, want) => { const y = String(got) === String(want); y ? ok++ : bad++; console.log(`§A0_CHECK ${y ? 'OK  ' : 'DIFF'} ${name} got=${got} expected=${want}`); };
const none = (name, why) => { unjudged++; console.log(`§A0_CHECK INCONCLUSIVE ${name} ${why}`); };
async function create(type, tableName, vals) {
  const j = await ad.call(cfg, 'create_data', { ModelCRUD: { serviceType: type, TableName: tableName, RecordID: 0, Action: 'Create', DataRow: { field: Object.entries(vals).map(([k, v]) => ({ '@column': k, val: String(v) })) } } });
  return Number(j.StandardResponse['@RecordID']);
}
const act = (type, t, id, a) => ad.docAction(cfg, type, t, id, a).catch(e => ({ ok: false, error: e.message }));
const posted = async (t, id) => { let p; for (let i = 0; i < 20; i++) { p = pg(`select posted from ${t} where ${t}_id=${id}`)[0][0]; if (p !== 'N') break; await new Promise(r => setTimeout(r, 1500)); } return p; };
const n = v => String(Number(v));
(async () => {
  const p0 = pg(`select name, producttype, isstocked, ispurchased from m_product where m_product_id=${SVC}`)[0], sc = pg("select value from ad_sysconfig where name='VALIDATE_MATCHING_TO_ORDERED_QTY' and isactive='Y'").map(r => r[0]).join(',');
  console.log(`§A0_INPUT product=${SVC} ${p0.join('/')} VALIDATE_MATCHING_TO_ORDERED_QTY=${sc} day=${DAY.slice(0, 10)}`);
  if (p0[1] !== 'S' || p0[2] !== 'N') throw new Error('not a service line: the run would prove nothing');
  const tag = 'CABLE_A0_' + Date.now().toString(36);
  const prj = await create('BridgeCreateCProject', 'C_Project', { Value: tag, Name: tag, C_Currency_ID: 100, ProjectLineLevel: 'P', ProjInvoiceRule: '-', IsCommitment: 'N' });
  const ph = await create('BridgeCreateCProjectPhase', 'C_ProjectPhase', { C_Project_ID: prj, SeqNo: 10, Name: 'Pulling' });
  const pl = await create('BridgeCreateCProjectLine', 'C_ProjectLine', { C_Project_ID: prj, C_ProjectPhase_ID: ph, Line: 10, M_Product_ID: SVC, PlannedQty: QTY, PlannedPrice: PRICE, Description: 'run 1' });
  const po = await create('Pilot_createData_C_Order', 'C_Order', { AD_Org_ID: ORG, IsSOTrx: 'N', C_DocTypeTarget_ID: 126, M_Warehouse_ID: WH, C_BPartner_ID: VENDOR, C_BPartner_Location_ID: VLOC, M_PriceList_ID: PLPO, SalesRep_ID: 101, C_Project_ID: prj, DateOrdered: DAY, DateAcct: DAY, DatePromised: DAY });
  const ol = await create('Pilot_createData_C_OrderLine', 'C_OrderLine', { AD_Org_ID: ORG, C_Order_ID: po, Line: 10, M_Product_ID: SVC, QtyEntered: QTY, QtyOrdered: QTY, PriceEntered: PRICE, PriceActual: PRICE, C_Project_ID: prj, C_ProjectPhase_ID: ph, Description: 'run 1' });
  console.log(`§A0_IDS project=${prj} phase=${ph} projectline=${pl} order=${po} orderline=${ol}`);
  const qty = () => pg(`select qtyordered, qtyreserved, qtydelivered, qtyinvoiced from c_orderline where c_orderline_id=${ol}`)[0].map(n).join('/');
  const head = () => pg(`select plannedamt, committedamt, committedqty, invoicedamt, invoicedqty, projectbalanceamt from c_project where c_project_id=${prj}`)[0].map(n);
  const phase = () => pg(`select plannedamt, committedamt from c_projectphase where c_projectphase_id=${ph}`)[0].map(n);
  const line = () => pg(`select committedamt, invoicedamt, invoicedqty from c_projectline where c_projectline_id=${pl}`)[0].map(n);
  const facts = () => pg(`select t.tablename||':'||f.record_id||' '||ev.value||' '||ev.name, f.amtacctdr, f.amtacctcr, coalesce(f.c_project_id=${prj},false), coalesce(f.c_projectphase_id::text,'-') from fact_acct f join ad_table t using(ad_table_id) join c_elementvalue ev on ev.c_elementvalue_id=f.account_id where f.c_acctschema_id=101 and (f.c_project_id=${prj} or (t.tablename='C_Order' and f.record_id=${po})) order by f.fact_acct_id`);
  const fold = () => pg(`select (select coalesce(sum(l.linenetamt),0) from c_orderline l join c_order o using(c_order_id) where o.c_project_id=${prj} and o.issotrx='N' and o.docstatus in('CO','CL')), (select coalesce(sum(l.qtydelivered*l.priceactual),0) from c_orderline l join c_order o using(c_order_id) where o.c_project_id=${prj} and o.issotrx='N' and o.docstatus in('CO','CL')), (select coalesce(sum(l.linenetamt),0) from c_invoiceline l join c_invoice i using(c_invoice_id) where i.c_project_id=${prj} and i.issotrx='N' and i.docstatus in('CO','CL','RE'))`)[0].map(n).join('/');
  const state = (step, want, f) => {
    const q = qty(), h = head(), p = phase(), l = line();
    console.log(`§A0_STATE ${step} line(ord/res/del/inv)=${q} project(planned/committed/committedqty/invoiced/invoicedqty/balance)=${h.join('/')} phase(planned/committed)=${p.join('/')} projectline(committed/invoiced/invoicedqty)=${l.join('/')} from_documents(ordered/received/invoiced)=${fold()}`);
    chk(step + ' quantities', q, want);
    if (f) { chk(step + ' project+phase+line CommittedAmt', [h[1], p[1], l[0]].join('/'), '0/0/0'); chk(step + ' project+line InvoicedAmt', [h[3], l[1]].join('/'), '0/0'); }
  };
  const doc = async (kind, q, extra) => {
    const io = kind === 'rcpt';
    const id = io ? await create('Pilot_createData_M_InOut', 'M_InOut', { AD_Org_ID: ORG, C_DocType_ID: 122, MovementType: 'V+', IsSOTrx: 'N', C_Order_ID: po, C_BPartner_ID: VENDOR, C_BPartner_Location_ID: VLOC, M_Warehouse_ID: WH, C_Project_ID: prj, MovementDate: DAY, DateAcct: DAY })
      : await create('Pilot_createData_C_Invoice', 'C_Invoice', { AD_Org_ID: ORG, C_DocTypeTarget_ID: 123, IsSOTrx: 'N', C_Order_ID: po, C_BPartner_ID: VENDOR, C_BPartner_Location_ID: VLOC, M_PriceList_ID: PLPO, SalesRep_ID: 101, C_Project_ID: prj, DateInvoiced: DAY, DateAcct: DAY });
    const lid = io ? await create('Pilot_createData_M_InOutLine', 'M_InOutLine', { AD_Org_ID: ORG, M_InOut_ID: id, Line: 10, C_OrderLine_ID: ol, M_Product_ID: SVC, M_Locator_ID: LOC, QtyEntered: q, MovementQty: q, C_Project_ID: prj, C_ProjectPhase_ID: ph })
      : await create('Pilot_createData_C_InvoiceLine', 'C_InvoiceLine', { AD_Org_ID: ORG, C_Invoice_ID: id, Line: 10, C_OrderLine_ID: ol, M_InOutLine_ID: extra, M_Product_ID: SVC, QtyEntered: q, QtyInvoiced: q, PriceEntered: PRICE, PriceActual: PRICE, C_Project_ID: prj, C_ProjectPhase_ID: ph });
    const T = io ? 'M_InOut' : 'C_Invoice', r = await act('Pilot_setDocAction_' + T, T, id, 'CO');
    const st = pg(`select docstatus from ${T} where ${T}_id=${id}`)[0][0], ps = r.ok ? await posted(T, id) : '-';
    console.log(`§A0_DOC ${kind} qty=${q} id=${id} line=${lid} ok=${r.ok} status=${st} posted=${ps} error=${String(r.error || '').slice(0, 260)}`);
    return { id, lid, ok: r.ok, st };
  };
  const back = async (T, id) => { const r = await act('Pilot_setDocAction_' + T, T, id, 'RC'); await new Promise(s => setTimeout(s, 3000)); console.log(`§A0_DOC reverse ${T} ${id} ok=${r.ok} status=${pg(`select docstatus from ${T} where ${T}_id=${id}`)[0][0]} error=${String(r.error || '').slice(0, 260)}`); return r.ok; };

  const c = await act('Pilot_setDocAction_C_Order', 'C_Order', po, 'CO');
  console.log(`§A0_DOC order ok=${c.ok} status=${pg(`select docstatus from c_order where c_order_id=${po}`)[0][0]} error=${c.error || ''}`);
  if (!c.ok) throw new Error('the order did not complete: nothing to judge');
  state('S1', '100/100/0/0', true);
  const r1 = await doc('rcpt', 40); state('S2', '100/60/40/0', true);
  const i1 = await doc('inv', 40, r1.lid); state('S3', '100/60/40/40', true);
  const r2 = await doc('rcpt', 70); chk('S4 receipt of 70 with 60 left is refused', !r2.ok, true); state('S4', '100/60/40/40', true);
  const r3 = await doc('rcpt', 60); state('S5', '100/0/100/40', true);
  await back('M_InOut', r3.id); state('S6', '100/60/40/40', true);
  await back('C_Invoice', i1.id); state('S7', '100/60/40/0', true);
  await back('M_InOut', r1.id); state('S8', '100/100/0/0', true);
  chk('stock rows moved by the service receipts', pg(`select count(*) from m_transaction where m_inoutline_id in (${r1.lid},${r3.lid})`)[0][0], 0);
  for (const f of facts()) console.log(`§A0_FACT ${f[0]} dr=${n(f[1])} cr=${n(f[2])} project=${f[3]} phase=${f[4]}`);
  // S9 control: InvoicedAmt CAN move
  try {
    const si = await create('Pilot_createData_C_Invoice', 'C_Invoice', { AD_Org_ID: ORG, C_DocTypeTarget_ID: 116, IsSOTrx: 'Y', C_BPartner_ID: 117, C_BPartner_Location_ID: 112, M_PriceList_ID: PLSO, SalesRep_ID: 101, C_Project_ID: prj, DateInvoiced: DAY, DateAcct: DAY });
    await create('Pilot_createData_C_InvoiceLine', 'C_InvoiceLine', { AD_Org_ID: ORG, C_Invoice_ID: si, Line: 10, M_Product_ID: SVC, QtyEntered: 1, QtyInvoiced: 1, PriceEntered: PRICE, PriceActual: PRICE });
    const s = await act('Pilot_setDocAction_C_Invoice', 'C_Invoice', si, 'CO'), g = pg(`select grandtotal, docstatus from c_invoice where c_invoice_id=${si}`)[0];
    console.log(`§A0_DOC sales invoice id=${si} ok=${s.ok} status=${g[1]} grandtotal=${g[0]} error=${s.error || ''}`);
    if (!s.ok || Number(g[0]) === 0) none('S9 control', 'no sales invoice completed, so the 0 of InvoicedAmt is not proven here (parity SG1 measured 0 -> 667.5)');
    else chk('S9 control: a SALES invoice moves C_Project.InvoicedAmt', head()[3], n(g[0]));
  } catch (e) { none('S9 control', e.message); }
  console.log(`§A0_RESULT ${bad ? 'DIFF' : unjudged ? 'INCONCLUSIVE' : ok ? 'PASS' : 'INCONCLUSIVE'} ok=${ok} diff=${bad} inconclusive=${unjudged}`);
})().catch(e => { console.log(`§A0_RESULT INCONCLUSIVE stopped: ${e.message} (ok=${ok} diff=${bad})`); process.exit(1); });
