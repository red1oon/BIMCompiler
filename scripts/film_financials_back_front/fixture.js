#!/usr/bin/env node
// ⚠ DO NOT REMOVE — film "Financials ERP, fully web based" (prompts/FILM_FINANCIALS_BACK_FRONT.md §4): the FRONT's data. The same fixture recipe witness_kanban_field.js uses (two Drafted Sales Orders made by the door,
// erp/ad_seed.db + the door's op-log, served as ?seed=), plus one Completed sales invoice (door `complete`) and one Requisition (door `new`, two lines' worth: one line). The door cannot complete a Requisition (its engine list lacks
// model_requisition.js), so reqcomplete.js completes it with the engine path witness_reqpost.js itself uses. Temp op-log/journal/snapshot dir; the owner's ~/.cache files are never touched.
// Usage: OOTB=<bim-ootb worktree> node fixture.js <outDir>      prints one JSON line (§FIXTURE …) and writes <outDir>/fx_final.db.   READ the line; an exit code is not evidence.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), { spawnSync } = require('child_process');
const OOTB = process.env.OOTB, OUT = path.resolve(process.argv[2]); fs.mkdirSync(OUT, { recursive: true });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ffbf_fix_')), env = Object.assign({}, process.env, { BIM_OBJECT_OPLOG: path.join(tmp, 'ops.jsonl'), BIM_DOOR_JOURNAL: path.join(tmp, 'j.jsonl'), ERP_SNAPSHOT_DIR: path.join(tmp, 'snap'), CUDA_VISIBLE_DEVICES: '' });
fs.writeFileSync(env.BIM_OBJECT_OPLOG, '');
const cli = (argv, extra) => { const r = spawnSync(process.execPath, [path.join(OOTB, 'common/door/erp_cli.js')].concat(argv), { env: Object.assign({}, env, extra || {}), encoding: 'utf8' }); let j = null; try { j = JSON.parse(r.stdout); } catch (e) { /* refused */ } return { j, code: r.status, err: r.stderr }; };
const must = (r, what) => { if (!r.j || r.j.refused) { console.error('§FIXTURE_FAIL ' + what + ' ' + (r.j && r.j.reason || r.err.slice(-200))); process.exit(1); } return r.j; };
const ord = ['new', '--kind', 'Order', '--where', 'issotrx=Y', '--where', 'C_DocTypeTarget_ID=132', '--where', 'C_BPartner_ID=112', '--where', 'SalesRep_ID=101'];
const A = must(cli(ord), 'order A'), B = must(cli(ord), 'order B');
must(cli(['new', '--kind', 'C_OrderLine', '--where', 'order=' + A.number, '--where', 'm_product_id=137', '--where', 'qtyentered=2']), 'order A line');
const I = must(cli(['new', '--kind', 'Invoice', '--where', 'issotrx=Y', '--where', 'C_DocTypeTarget_ID=116', '--where', 'C_BPartner_ID=112', '--where', 'SalesRep_ID=101']), 'invoice');
must(cli(['new', '--kind', 'C_InvoiceLine', '--where', 'invoice=' + I.number, '--where', 'm_product_id=137', '--where', 'qtyentered=2']), 'invoice line');
const CI = must(cli(['complete', '--kind', 'Invoice', '--id', I.id]), 'invoice complete');
const DAY = new Date().toLocaleDateString('en-CA');   // the local day, as the door stamps it
const RW = ['--where', 'datedoc=' + DAY, '--where', 'daterequired=' + DAY, '--where', 'ad_user_id=100', '--where', 'm_pricelist_id=101', '--where', 'm_warehouse_id=103', '--where', 'c_doctype_id=127', '--where', 'priorityrule=5', '--where', 'documentno=FILM-REQ-1', '--where', 'description=Financials film'];
const R = must(cli(['new', '--kind', 'M_Requisition'].concat(RW)), 'requisition');
must(cli(['new', '--kind', 'M_RequisitionLine', '--where', 'm_requisition_id=' + R.id, '--where', 'line=10', '--where', 'm_product_id=128', '--where', 'qty=2', '--where', 'priceactual=10.505']), 'requisition line');
cli(['sum', '--kind', 'Order', '--column', 'GrandTotal'], { ERP_OPIMAGE: 'on', ERP_OPIMAGE_MIN: '1' });   // writes the op-log image (seed + patch + ops)
const img = fs.existsSync(env.ERP_SNAPSHOT_DIR) ? fs.readdirSync(env.ERP_SNAPSHOT_DIR).filter(f => /^opimg-.*\.db$/.test(f)).map(f => path.join(env.ERP_SNAPSHOT_DIR, f))[0] : null;
if (!img) { console.error('§FIXTURE_FAIL no op-log image'); process.exit(1); }
const fin = path.join(OUT, 'fx_final.db'), rc = spawnSync(process.execPath, [path.join(__dirname, 'reqcomplete.js'), img, fin, String(R.id)], { env: Object.assign({}, process.env, { OOTB }), encoding: 'utf8' });
let rcj = null; try { rcj = JSON.parse((rc.stdout || '').split('\n').filter(l => l[0] === '{').pop()); } catch (e) { /* below */ }
if (!rcj || !rcj.ok || !rcj.row || rcj.row.s !== 'CO' || rcj.row.p !== 'Y') { console.error('§FIXTURE_FAIL requisition not completed+posted: ' + (rc.stdout || '') + (rc.stderr || '').slice(-300)); process.exit(1); }
console.log('§FIXTURE ' + JSON.stringify({ img: path.basename(img), imgPath: img, final: fin, orderA: A.id, orderANo: A.number, orderB: B.id, orderBNo: B.number, invoice: I.id, invoiceNo: I.number, invoiceStatus: CI.document && CI.document.docStatus, invoiceMay: CI.summary && (/it may do: (.*)$/m.exec(CI.summary) || [])[1], req: R.id, reqNo: 'FILM-REQ-1', reqStatus: rcj.row.s, reqPosted: rcj.row.p, reqPostLog: rcj.post, day: DAY }));
