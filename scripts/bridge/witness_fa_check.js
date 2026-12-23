// ⚠ DO NOT REMOVE — FIXED ASSETS CHECK (spec prompts/SQLiteIDEMPIERE.md §FA-CHECK). READ THE LOG after every run.
// Issue it proves or disproves: "the shipped ERP has asset data entry but no asset life cycle" had no denominator. This states it as X of N per kind:
//   N from LEGACY (the pilot's dictionary read-only through psql, the pilot's runtime jars, the legacy source), X from a RUN on the SHIPPED kernel (BRIDGE_OOTB).
// A measurement, not a gate: it exits 0 whenever it could judge; the counts are the finding. It prints INCONCLUSIVE (exit 2) when a control fails or a denominator is empty.
// No engine logic here and nothing is written to the pilot or to a shared file (the kernel is the in-memory twin of kernel_side.open).
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process');
const log = l => console.log(l);
if (!process.env.BRIDGE_WS_TIMEOUT_MS) process.env.BRIDGE_WS_TIMEOUT_MS = '120000';   // as M3 (§G6-o.1): this judges a rule, not the transport
const BREAK = process.env.FA_CHECK_BREAK || '';                                   // falsifier: 'blind' = every probe answers "absent" -> the controls must fail -> INCONCLUSIVE
const SRC = process.env.IDEMPIERE_SRC || path.join(os.homedir(), 'idempiere-dev-setup', 'idempiere');
const PILOT = process.env.PILOT_HOME || path.join(os.homedir(), 'idempiere-pilot', 'server');
const OOTB = process.env.BRIDGE_OOTB;
const TODAY = (() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; })();
const psql = sql => cp.execFileSync('docker', ['exec', '-i', 'postgres', 'psql', '-U', 'postgres', '-d', process.env.PILOT_DB || 'idempiere_pilot', '-At', '-F', '\t', '-v', 'ON_ERROR_STOP=1', '-c', 'set search_path=adempiere; ' + sql],
  { encoding: 'utf8', maxBuffer: 1 << 26 }).split('\n').filter(l => l && l !== 'SET').map(l => l.split('\t'));
const inconclusive = why => { log(`§FA_CHECK_VERDICT INCONCLUSIVE ${why}`); process.exit(2); };

(async () => {
  if (!OOTB || !fs.existsSync(path.join(OOTB, 'erp', 'ws_kernel.js'))) inconclusive('set BRIDGE_OOTB to a current bim-ootb checkout');
  // ================= LEGACY: the denominators =================
  // runtime classes of the pilot (every plugin jar, asset-related entries only)
  const jarClasses = new Set();
  for (const j of fs.readdirSync(path.join(PILOT, 'plugins')).filter(f => /\.jar$/.test(f))) {
    let out = ''; try { out = cp.execFileSync('unzip', ['-Z1', path.join(PILOT, 'plugins', j)], { encoding: 'utf8', maxBuffer: 1 << 27 }); } catch (e) { continue; }
    out.split('\n').forEach(e => { if (/\.class$/.test(e) && !/\$/.test(e) && /(\/FA\/|\/fa\/|Asset|Deprec|acct\/Doc_|process\/FactAcctReset)/.test(e)) jarClasses.add(e.replace(/\.class$/, '').replace(/\//g, '.')); });
  }
  log(`§FA_LEGACY_RUNTIME jar_classes_read=${jarClasses.size} from=${PILOT}/plugins`);
  // D documents
  const D = psql("select t.tablename, t.ad_table_id from ad_table t where t.isactive='Y' and t.tablename like 'A\\_%' and exists (select 1 from ad_column c where c.ad_table_id=t.ad_table_id and c.columnname='DocAction' and c.isactive='Y') order by 1")
    .map(r => ({ table: r[0], id: +r[1] }));
  // B books: DefaultDocumentFactory names the class "Doc_" + the table name after its first underscore, underscores removed (org.compiere.acct)
  const B = D.map(d => { const cls = 'org.compiere.acct.Doc_' + d.table.slice(d.table.indexOf('_') + 1).replace(/_/g, ''); return { table: d.table, cls, legacy: jarClasses.has(cls) }; });
  // M models: classes extending X_A_* / X_I_FixedAsset / X_I_FAJournal; counted when they carry a rule of their own
  const mdir = path.join(SRC, 'org.adempiere.base', 'src', 'org', 'compiere', 'model'), M = [], Mnorule = [];
  for (const f of fs.readdirSync(mdir).filter(f => /^M.*\.java$/.test(f))) {
    const s = fs.readFileSync(path.join(mdir, f), 'utf8'), x = /extends\s+X_((?:A_\w+)|I_FixedAsset|I_FAJournal)\b/.exec(s); if (!x) continue;
    const hooks = ['beforeSave', 'afterSave', 'beforeDelete', 'afterDelete'].filter(h => new RegExp('protected\\s+boolean\\s+' + h + '\\s*\\(').test(s));
    (hooks.length ? M : Mnorule).push({ cls: f.replace('.java', ''), table: x[1], hooks });
  }
  // V validator
  const vrow = psql("select name, modelvalidationclass, isactive from ad_modelvalidator where modelvalidationclass='org.idempiere.fa.model.ModelValidator'")[0];
  const V = [{ name: 'invoice line: asset fields + header flag', table: 'c_invoiceline', timing: /^(BEFORE_NEW|BEFORE_CHANGE)$/, cite: 'ModelValidator.java:103-106,145-209' },
    { name: 'sales invoice after complete: Asset Disposal', table: 'c_invoice', timing: /COMPLETE/, cite: 'ModelValidator.java:121-131' },
    { name: 'match invoice after new / processed: Asset Addition', table: 'm_matchinv', timing: /^(AFTER_NEW|AFTER_CHANGE)$/, cite: 'ModelValidator.java:85-101' }];
  // C callouts bound on asset columns
  const cb = psql("select t.tablename, c.columnname, c.callout from ad_column c join ad_table t using (ad_table_id) where c.isactive='Y' and t.isactive='Y' and c.callout is not null and t.tablename like 'A\\_%' order by 1,2");
  const Cset = new Map(); cb.forEach(r => r[2].split(';').map(s => s.trim()).filter(Boolean).forEach(m => { if (!Cset.has(m)) Cset.set(m, []); Cset.get(m).push(r[0] + '.' + r[1]); }));
  // P processes
  const P = psql("select p.ad_process_id, p.value, coalesce(p.classname,''), coalesce(p.procedurename,''), "
    + "coalesce((select string_agg(t.tablename||'.'||c.columnname, ',') from ad_column c join ad_table t using (ad_table_id) where c.ad_process_id=p.ad_process_id and c.isactive='Y'),''), "
    + "(select count(*) from ad_menu m where m.ad_process_id=p.ad_process_id and m.isactive='Y') "
    + "from ad_process p where p.isactive='Y' and p.ad_workflow_id is null and (p.classname like 'org.idempiere.fa.%' or p.classname like 'org.compiere.FA.%' "
    + "or exists (select 1 from ad_column c join ad_table t using (ad_table_id) where c.ad_process_id=p.ad_process_id and c.isactive='Y' and (t.tablename like 'A\\_%' or t.tablename in ('I_FixedAsset','I_Asset','I_FAJournal'))) "
    + "or (p.classname ~* 'asset' and exists (select 1 from ad_menu m where m.ad_process_id=p.ad_process_id and m.isactive='Y'))) order by 1")
    .map(r => ({ id: +r[0], value: r[1], cls: r[2], proc: r[3], buttons: r[4], menu: +r[5] }));
  // a row with no class but a ProcedureName runs a database procedure (ProcessUtil.startDatabaseProcedure): it lives only if the pilot's database has that procedure
  P.forEach(p => { p.procMissing = !p.cls && !!p.proc && +psql(`select count(*) from pg_proc where lower(proname)=lower('${p.proc.replace(/'/g, "''")}')`)[0][0] === 0;
    p.legacy = !p.cls ? (p.proc ? (p.procMissing ? 'dead' : 'runs') : 'empty') : jarClasses.has(p.cls) ? 'runs' : 'dead'; });
  const named = new Set(psql("select classname from ad_process where classname is not null").map(r => r[0]));
  const unreachable = [...jarClasses].filter(c => /^org\.idempiere\.fa\.process\./.test(c) && !named.has(c) && !/package-info|SvrProcess2/.test(c)).sort();
  log(`§FA_DENOMINATOR documents=${D.length} books=${B.filter(b => b.legacy).length} models_with_rule=${M.length} (no_rule=${Mnorule.length}) validator=${vrow && vrow[2] === 'Y' ? V.length : 0} callouts=${Cset.size} (bindings=${cb.length}) `
    + `processes=${P.length} (runs=${P.filter(p => p.legacy === 'runs').length} dead=${P.filter(p => p.legacy === 'dead').length} other=${P.filter(p => !/runs|dead/.test(p.legacy)).length}) unreachable_classes=${unreachable.length}`);
  log(`§FA_MODEL_NORULE ${Mnorule.map(m => m.cls).sort().join(',')}`);
  log(`§FA_UNREACHABLE legacy process classes in the jar that no AD_Process row names: ${unreachable.join(',') || 'none'}`);
  if (!D.length || !M.length || !Cset.size || !P.length || !vrow) inconclusive('a denominator is empty (pilot dictionary or source not readable)');

  // ================= TWIN: the shipped kernel =================
  const one = v => String(v == null ? '' : v).replace(/\s+/g, ' ').slice(0, 160);
  const KS = await require('./kernel_side').open({ ootb: OOTB, today: TODAY, log });
  const ERP = path.join(OOTB, 'erp'), ML = KS.ML, MP = require(path.join(ERP, 'model_post.js')), CO = require(path.join(ERP, 'ad_callout.js')), AP = require(path.join(ERP, 'ad_process.js')), MV = require(path.join(ERP, 'ad_modelval.js'));
  // the page's callout classes: the node kernel loads only the support modules (ws_kernel.js:53); the page loads every callouts/*.js it names. Without them the callout probe is blind (run 2: the control read ABSENT).
  const pageCallouts = (fs.readFileSync(path.join(ERP, 'idempiere.html'), 'utf8').match(/<script src="callouts\/[A-Za-z_0-9]+\.js/g) || []).map(m => m.replace('<script src="', '')); let coLoaded = 0, coFailed = [];
  pageCallouts.forEach(f => { try { require(path.join(ERP, f)); coLoaded++; } catch (e) { coFailed.push(f + ':' + one(e.message)); } });
  log(`§FA_TWIN ootb=${OOTB} sha=${KS.sha} page_callout_files=${pageCallouts.length} loaded=${coLoaded} failed=${coFailed.join(' | ') || 'none'}`);
  const blind = BREAK === 'blind';
  const desc = ML.describe(), apd = AP.describe ? AP.describe() : {};
  const portOf = cls => { if (blind || !cls) return false; if (AP.hasHandler && AP.hasHandler(cls)) return true; return Object.keys(apd).some(k => apd[k] && typeof apd[k] === 'object' && Object.prototype.hasOwnProperty.call(apd[k], cls)); };
  const probe = {
    doc: t => !blind && !!ML.docActionFor(t.toLowerCase(), KS.q),
    books: t => !blind && !!MP.hasDocClass(t.toLowerCase()),
    model: t => blind ? [] : (desc.models[t.toLowerCase()] || []),
    callout: m => !blind && !!CO.hasHandler(m),
    hooks: (t, re) => { if (blind) return []; const r = MV.REGISTRY || {}, k = Object.keys(r).find(x => x.toLowerCase() === t), out = []; if (k) for (const tm of Object.keys(r[k])) if (re.test(tm)) r[k][tm].forEach(h => out.push(tm + ':' + (h && h.name))); return out; }
  };
  const tally = {}; const item = (kind, name, legacy, twin, detail) => { (tally[kind] = tally[kind] || { n: 0, x: 0 }); tally[kind].n++; if (twin === 'works') tally[kind].x++; log(`§FA_ITEM kind=${kind} name=${name} legacy=${legacy} twin=${twin} detail=${one(detail)}`); };

  // controls first: the instrument must be able to say yes
  const ctl = { document: probe.doc('c_order'), books: probe.books('c_invoice'), model: probe.model('c_invoice').length > 0, callout: probe.callout('org.compiere.model.CalloutGLJournal.period'),
    process: portOf('org.compiere.process.FactAcctReset'), validator: probe.hooks('c_invoiceline', /./).length > 0 };
  const ctlOk = Object.values(ctl).every(Boolean);
  log(`§FA_CONTROL ${Object.entries(ctl).map(([k, v]) => k + '=' + (v ? 'works' : 'ABSENT')).join(' ')} => ${ctlOk ? 'PASS' : 'FAIL'}${blind ? ' (FA_CHECK_BREAK=blind)' : ''}`);

  // D: the class, and a Complete attempted on a saved row
  for (const d of D) {
    const t = d.table.toLowerCase(), has = probe.doc(d.table), mk = KS.make(t, {});
    const a = KS.commit(trx => { const rr = ML.processIt(trx, t, mk.ok && mk.id ? mk.id : -1, 'CO'); return { ok: !!rr.ok, error: rr.ok ? null : (rr.msg || rr.status) }; }, 'fa-check ' + t);
    item('document', d.table, 'has', has ? 'works' : 'absent', `row_saved=${mk.ok ? 'yes id=' + mk.id : 'no (' + one(mk.error) + ')'} complete=${a.ok ? 'ok' : 'refused: ' + one(a.error)}`);
  }
  // B
  for (const b of B) item('books', b.table, b.legacy ? 'has ' + b.cls : 'NOT IN JAR ' + b.cls, probe.books(b.table) ? 'works' : 'absent', `ModelPost.hasDocClass(${b.table.toLowerCase()})`);
  // M
  for (const m of M.sort((a, b) => a.cls < b.cls ? -1 : 1)) { const l = probe.model(m.table), keys = l.join(' '), got = m.hooks.filter(h => new RegExp('\\b' + h + '\\b').test(keys));
    item('model', m.cls, 'rules:' + m.hooks.join('+'), !l.length ? 'absent' : got.length === m.hooks.length ? 'works' : 'partial', `${m.table.toLowerCase()} twin_hooks=${keys || 'none'}`); }
  // V: the registry, then the invoice-line rule run
  const assetHook = /FixedAssets|org\.idempiere\.fa\b|\bfa[A-Z_.]/;
  for (const v of V) { const hs = probe.hooks(v.table, v.timing), mine = hs.filter(h => assetHook.test(h)); item('validator', v.name.replace(/ /g, '_'), 'has ' + v.cite, mine.length ? 'works' : 'absent', `${v.table} asset_hooks=${mine.join(',') || 'none'} (all hooks at that timing: ${hs.length})`); }
  { // the rule of V1 as a user meets it: a line of a product whose CATEGORY carries an asset group (MProduct.isCreateAsset :546-550, getA_Asset_Group_ID :536-540) gets A_CreateAsset=Y and the group.
    // Both sides get the SAME input: a DRAFT AR invoice with one line, pushed through the same descriptor (legacy through the frozen link, the twin through kernel_side.push). Legacy's line is read back read-only.
    const pr = psql("select p.m_product_id, pc.a_asset_group_id from m_product p join m_product_category pc using (m_product_category_id) join m_productprice pp on pp.m_product_id=p.m_product_id join m_pricelist_version v on v.m_pricelist_version_id=pp.m_pricelist_version_id "
      + "where p.ad_client_id=11 and p.isactive='Y' and pc.a_asset_group_id is not null and not (p.isstocked='Y' and p.producttype='I') and v.m_pricelist_id=101 order by 1 limit 1")[0];
    const C = require('./client_ctx').ctx;
    if (!pr) log('§FA_V1_RUN INCONCLUSIVE the pilot has no active non-stocked product on the sales price list in a category with an asset group');
    else if (!KS.q('SELECT m_product_id FROM m_product WHERE m_product_id=?', [+pr[0]])[0]) log(`§FA_V1_RUN INCONCLUSIVE product ${pr[0]} is not in the twin's data`);
    else {
      const DESC = { inv: { composite: 'SyncOrder',
        header: { serviceType: 'BridgeCreateInvoice', table: 'C_Invoice', fields: { AD_Org_ID: { path: 'org' }, C_DocTypeTarget_ID: { const: C.dt.arInvoice }, C_BPartner_ID: { path: 'bp' }, C_BPartner_Location_ID: { path: 'loc' },
          M_PriceList_ID: { const: C.pl.sales }, IsSOTrx: { const: 'Y' }, DateInvoiced: { path: 'date' }, DateAcct: { path: 'date' }, Description: { path: 'note' } } },
        lines: { serviceType: 'BridgeCreateInvoiceLine', table: 'C_InvoiceLine', parent: 'C_Invoice_ID', from: 'lines', lineNo: { col: 'Line', step: 10 },
          fields: { AD_Org_ID: { path: 'org' }, AD_Client_ID: { const: C.client }, M_Product_ID: { path: 'product' }, QtyEntered: { path: 'qty' }, QtyInvoiced: { path: 'qty' } } } } };
      const fmt = (l, h) => l ? `${l[0]}/${l[1] == null || l[1] === '' ? 'null' : l[1]}/${l[2]}|header=${h}` : 'no line';
      const legacyOff = blind || process.env.FA_CHECK_LEGACY === 'off';
      let L = null; const link = async () => { if (L) return L; const { cfgFromEnv } = require('./ad_client'), { createLink } = require('./legacy_link'); const cfg = cfgFromEnv(); cfg.login.OrgID = C.org; cfg.login.WarehouseID = C.wh;
        let bytes = null; L = await createLink({ cfg, persistence: { load: () => bytes, save: b => { bytes = Uint8Array.from(b); } }, descriptors: DESC }); return L; };
      // one case on both sides: the saved line's keys, or the refusal text. Legacy's refusal arrives wrapped by the WebService; its own sentence is what follows the last "Error: " / ": " prefix the transport adds (printed whole as well)
      const twinCase = (desc, payload) => { const r = KS.push(desc, payload, { orgId: C.org, warehouseId: C.wh });
        const tl = r.ok && r.id ? KS.q('SELECT a_createasset, a_asset_group_id, isfixedassetinvoice FROM c_invoiceline WHERE c_invoice_id=?', [r.id])[0] : null, th = r.ok && r.id ? (KS.q('SELECT isfixedassetinvoice f FROM c_invoice WHERE c_invoice_id=?', [r.id])[0] || {}).f : null;
        return r.ok ? { saved: true, keys: tl ? fmt([tl.a_createasset, tl.a_asset_group_id, tl.isfixedassetinvoice], th) : 'no line' } : { saved: false, why: one(r.error) }; };
      const legacyCase = async payload => { if (legacyOff) return { off: blind ? 'FA_CHECK_BREAK=blind' : 'FA_CHECK_LEGACY=off' };
        try { const lk = await link(), uid = lk.submit('inv', payload); await lk.drain(); const st = lk.store.get(uid);
          if (st.state !== 'CONFIRMED') return /AMBIGUOUS|§AD_NET/.test(st.error || '') ? { off: 'no answer: ' + one(st.error) } : { saved: false, why: one(st.error) };
          const id = lk.store.idmap(uid).find(x => x.tbl === 'C_Invoice').server_id;
          const ll = psql(`select a_createasset, coalesce(a_asset_group_id::text,''), isfixedassetinvoice from c_invoiceline where c_invoice_id=${+id}`)[0], lh = (psql(`select isfixedassetinvoice from c_invoice where c_invoice_id=${+id}`)[0] || [])[0];
          return { saved: true, keys: fmt(ll, lh), id };
        } catch (e) { return { off: 'not reached: ' + one(e && e.message) }; } };
      const show = x => x.off ? 'NOT RUN (' + x.off + ')' : x.saved ? x.keys + (x.id ? ` (C_Invoice ${x.id}, draft)` : '') : 'REFUSED: ' + x.why;
      const base = { org: C.org, bp: C.customer, loc: C.customerLoc, date: TODAY + ' 00:00:00', note: 'FA-CHECK V1' };
      // V1: accepted line
      { const payload = Object.assign({}, base, { lines: [{ product: +pr[0], qty: 1, org: C.org }] }), t = twinCase(DESC.inv, payload), l = await legacyCase(payload), bySource = `Y/${pr[1]}/Y|header=Y`;
        const want = l.off ? bySource : (l.saved ? l.keys : null), eq = t.saved && want != null && t.keys === want;
        log(`§FA_V1_RUN product=${pr[0]} keys=a_createasset/a_asset_group_id/isfixedassetinvoice|header legacy=${show(l)} rule_by_source=${bySource} twin=${show(t)} => ${eq ? 'EQUAL' : 'DIFFERENT'}${l.off ? ' (against the source rule; legacy not run)' : ''}`);
        if (!eq && tally.validator && tally.validator.x > 0) { tally.validator.x--; log('§FA_V1_RUN the registry names the hook but the rule does not give legacy\'s values: the validator count is lowered by one'); } }
      // V1B: the same line with quantity 0 -> line amount 0. The source reads as a refusal (ModelValidator.java:181-183) but that block sits under `m instanceof MInvoiceLine` (:173), false for the wrapper
      //   modelChange passes (SetGetUtil.wrap :665-689): legacy SAVES the line (first measured 2026-12-23, C_Invoice 1015780). Both sides are run; the oracle is legacy's answer, not the reading.
      let blockDead = null;
      { const payload = Object.assign({}, base, { note: 'FA-CHECK V1B', lines: [{ product: +pr[0], qty: 0, org: C.org }] }), t = twinCase(DESC.inv, payload), l = await legacyCase(payload);
        blockDead = l.off ? null : !!l.saved;
        const eq = !l.off && ((l.saved && t.saved && l.keys === t.keys) || (!l.saved && !t.saved));
        log(`§FA_V1B_RUN zero-amount line legacy=${show(l)} twin=${show(t)} => ${l.off ? 'INCONCLUSIVE (legacy not run)' : eq ? 'EQUAL' : 'DIFFERENT'}${blockDead ? ' (legacy saves it: the refusals of :173-190 do not run from the validator)' : ''}`);
        if (!l.off && !eq && tally.validator && tally.validator.x > 0) { tally.validator.x--; log('§FA_V1B_RUN the twin answers a zero-amount asset line differently from legacy: the validator count is lowered by one'); } }
      // kernel-only (no data for them on the pilot; the invoice-line WebService type does not carry A_CapvsExp): the two other checks of the SAME block, :176-178 and :186-189. What legacy does with the block
      //   is V1B's measured answer; these two say whether the twin treats the whole block the same way. Not a legacy match by themselves.
      { const expect = blockDead == null ? null : (blockDead ? 'saved' : 'refused');
        const dExp = JSON.parse(JSON.stringify(DESC.inv)); dExp.lines.fields.A_CapvsExp = { const: 'Exp' };
        const t = twinCase(dExp, Object.assign({}, base, { note: 'FA-CHECK V1C', lines: [{ product: +pr[0], qty: 1, org: C.org }] }));
        log(`§FA_V1C_KERNEL Expense line without an asset (:176-178, same block as V1B) twin=${show(t)} => ${expect == null ? 'INCONCLUSIVE (V1B has no legacy answer)' : (t.saved ? 'saved' : 'refused') === expect ? 'AS LEGACY TREATS THE BLOCK (' + expect + ')' : 'NOT AS LEGACY TREATS THE BLOCK (legacy: ' + expect + ')'}`);
        const st = KS.q("SELECT p.m_product_id id, p.name, p.m_product_category_id pc FROM m_product p JOIN m_productprice pp ON pp.m_product_id=p.m_product_id JOIN m_pricelist_version v ON v.m_pricelist_version_id=pp.m_pricelist_version_id WHERE p.ad_client_id=11 AND p.isactive='Y' AND p.isstocked='Y' AND p.producttype='I' AND v.m_pricelist_id=? ORDER BY p.m_product_id LIMIT 1", [C.pl.sales])[0];
        if (!st) log('§FA_V1D_KERNEL INCONCLUSIVE no stocked item on the sales price list in the twin');
        else { const was = KS.q('SELECT a_asset_group_id g FROM m_product_category WHERE m_product_category_id=?', [st.pc])[0].g;
          KS.k.db.run('UPDATE m_product_category SET a_asset_group_id=? WHERE m_product_category_id=?', [+pr[1], st.pc]);   // test state in the in-memory twin only: this category now carries an asset group
          const t2 = twinCase(DESC.inv, Object.assign({}, base, { note: 'FA-CHECK V1D', lines: [{ product: st.id, qty: 1, org: C.org }] }));
          KS.k.db.run('UPDATE m_product_category SET a_asset_group_id=? WHERE m_product_category_id=?', [was, st.pc]);
          log(`§FA_V1D_KERNEL stocked asset product ${st.id} (:186-189, same block as V1B) twin=${show(t2)} => ${expect == null ? 'INCONCLUSIVE (V1B has no legacy answer)' : (t2.saved ? 'saved' : 'refused') === expect ? 'AS LEGACY TREATS THE BLOCK (' + expect + ')' : 'NOT AS LEGACY TREATS THE BLOCK (legacy: ' + expect + ')'}`); } }
    }
  }
  // C: the method, and the twin's own binding of it
  let bindEq = 0; const kb = new Map(KS.q("SELECT lower(t.tablename)||'.'||lower(c.columnname) AS k, c.callout FROM ad_column c JOIN ad_table t ON t.ad_table_id=c.ad_table_id WHERE c.callout IS NOT NULL").map(r => [r.k, r.callout]));
  cb.forEach(r => { if (kb.get((r[0] + '.' + r[1]).toLowerCase()) === r[2]) bindEq++; });
  for (const [m, cols] of [...Cset].sort()) item('callout', m, 'bound_on=' + cols.length, probe.callout(m) ? 'works' : 'absent', cols.slice(0, 3).join(',') + (cols.length > 3 ? ',…' : ''));
  log(`§FA_CALLOUT_BINDINGS legacy=${cb.length} twin_dictionary_equal=${bindEq}`);
  // P: the port; a row with no port is run once so its answer is on the log
  let runsN = 0, runsX = 0, deadN = 0, deadEq = 0;
  for (const p of P) {
    const kr = KS.q('SELECT classname, isactive FROM ad_process WHERE ad_process_id=?', [p.id])[0], dict = kr ? ((kr.classname || '') === p.cls && kr.isactive === 'Y' ? 'equal' : `differs(${kr.classname}/${kr.isactive})`) : 'missing';
    const port = portOf(p.cls); let ans = 'port present, not run here';
    if (!port) { const r = KS.runProcess(p.id, {}); ans = one(r.error || r.summary || (r.ok ? 'ok' : JSON.stringify(r))); }
    let twin;
    if (p.legacy === 'runs') { runsN++; twin = port ? 'works' : 'absent'; if (port) runsX++; }
    else if (p.legacy === 'dead') { deadN++; const eq = !port && (p.procMissing ? /^Failed to create new process instance/.test(ans) : ans.indexOf('Failed to create new process instance for ' + p.cls) === 0); if (eq) deadEq++; twin = eq ? 'works' : 'differs'; }   // a missing procedure: both refuse; legacy's database error text is not compared
    else twin = port ? 'works' : 'absent';
    item('process', `${p.id}:${p.value.replace(/ /g, '_')}`, `${p.legacy}${p.cls ? ' ' + p.cls : ''}${p.proc ? ' procedure=' + p.proc + (p.procMissing ? '(not in the database)' : '') : ''}${p.menu ? ' menu' : ''}${p.buttons ? ' button=' + p.buttons : ''}`, twin, `dict=${dict} answer=${ans}`);
  }
  const c = k => `${(tally[k] || { x: 0 }).x}/${(tally[k] || { n: 0 }).n}`;
  const line = `documents=${c('document')} books=${c('books')} models=${c('model')} validator=${c('validator')} callouts=${c('callout')} processes=${c('process')} (legacy_runs=${runsN} twin_ported=${runsX}; legacy_dead=${deadN} twin_refuses_equal=${deadEq}) controls=${ctlOk ? 'PASS' : 'FAIL'}`;
  if (!ctlOk) inconclusive(`a control did not read "works", so no count is given (${line})`);
  log(`§FA_CHECK_VERDICT ${line}`);
  process.exit(0);
})().catch(e => { log('§FA_CHECK_VERDICT INCONCLUSIVE error ' + (e && e.stack || e)); process.exit(2); });
