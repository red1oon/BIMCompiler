#!/usr/bin/env node
// ⚠ DO NOT REMOVE — Implementing bim-ootb prompts/mfg/LIBERO_MRP_SPEC.md §Legacy baseline case GW1 — Witness: W-LIBERO-MRP (legacy oracle half)
//   THE ISSUE it proves/disproves: what does legacy iDempiere 13 + Libero "Calculate Material Plan" (53016) write for a known demand — measured BEFORE the twin port exists,
//   so the port is judged against legacy rows, not against a reading of the Java. MRP commits mid-run (MRP.java commitEx) and the oracle `process` op commits too, so a
//   rolled-back trx is impossible: this script = snapshot.sh take -> fixture by psql -> oracle process -> oracle sql reads -> reply saved -> snapshot.sh restore of THAT dump.
//   READ THE LOG after every run: §MRPCASE-* lines. INCONCLUSIVE when the run wrote nothing (a 0 judged nothing).
// Usage: node mrp_case.js <req.json> [--out=<reply.json>] [--keep] (--keep = do not restore; only for debugging, says so in the log)
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), cp = require('child_process');
const args = process.argv.slice(2), REQF = args.find((a) => !a.startsWith('--')), KEEP = args.includes('--keep');
const OUT = (args.find((a) => a.startsWith('--out=')) || '').slice(6) || REQF.replace(/_req\.json$/, '_legacy.json');
const REQ = JSON.parse(fs.readFileSync(REQF, 'utf8'));
const SNAP = path.join(__dirname, '../../../bridge/pilot/snapshot.sh');
const say = (s) => console.log(s);
function oracle(req) { return new Promise((res, rej) => { const body = Buffer.from(JSON.stringify(req)); const r = http.request({ host: '127.0.0.1', port: 8097, method: 'POST', timeout: 600000, headers: { 'Content-Type': 'application/json', 'Content-Length': body.length } }, (rs) => { let d = ''; rs.on('data', (c) => { d += c; }); rs.on('end', () => { try { res(JSON.parse(d)); } catch (e) { rej(new Error('oracle reply not JSON: ' + d.slice(0, 300))); } }); }); r.on('error', rej); r.end(body); }); }
const sql = async (q) => { const r = await oracle({ op: 'sql', sql: q }); if (!r.ok) throw new Error('sql: ' + JSON.stringify(r).slice(0, 300)); return r.rows; };
const ymd = (d) => d.toISOString().slice(0, 10);
async function waitPilot() { for (let i = 0; i < 90; i++) { try { await sql('SELECT 1 AS x'); return true; } catch (e) { await new Promise((r) => setTimeout(r, 5000)); } } return false; }
(async function main() {
  const today = new Date(), D = new Date(today.getTime() + (REQ.promiseDays || 0) * 86400000);
  const off = (b, n) => ymd(new Date(b.getTime() + Number(n || 0) * 86400000)) + ' 00:00:00';   // {D+n} / {TODAY-n}: a day offset from the promise day / the run day
  const sub = (s) => s.replace(/\{TODAY([+-]\d+)?\}/g, (m, n) => off(today, n)).replace(/\{D([+-]\d+)?\}/g, (m, n) => off(D, n));
  const take = cp.execFileSync('sh', [SNAP, 'take'], { encoding: 'utf8' }); say(take.trim());
  const dump = (take.match(/§SNAPSHOT take (\S+)/) || [])[1]; if (!dump || !/verify OK/.test(take)) { say('§MRPCASE-VERDICT INCONCLUSIVE snapshot failed - nothing run'); process.exit(2); }
  let reply = { req: path.basename(REQF), today: ymd(today), promised: ymd(D), dump };
  try {
    for (const s of REQ.fixtureSql || []) { const q = sub(s); cp.execFileSync('docker', ['exec', '-i', 'postgres', 'psql', '-U', 'postgres', '-d', 'idempiere_pilot', '-v', 'ON_ERROR_STOP=1', '-c', 'SET search_path=adempiere; ' + q], { encoding: 'utf8' }); say('§MRPCASE-FIXTURE ' + q.slice(0, 160)); }
    const t0 = Date.now(), pr = await oracle(Object.assign({ op: 'process', ctx: Object.assign({ date: ymd(today) }, REQ.ctx) }, REQ.process));
    reply.process = pr; say('§MRPCASE-PROCESS ok=' + pr.ok + ' ms=' + (Date.now() - t0) + ' summary=' + JSON.stringify(pr.summary || pr.error || pr).slice(0, 400));
    reply.rows = {}; for (const [k, q] of Object.entries(REQ.queries || {})) { reply.rows[k] = await sql(q); say('§MRPCASE-ROWS ' + k + ' n=' + reply.rows[k].length); }
    (reply.rows.ad_note || []).forEach((n) => say('§MRPCASE-NOTE ' + n.code + ' rec=' + n.record_id + ' ref=' + n.reference + ' | ' + n.textmsg));
    (reply.rows.pp_order || []).forEach((o) => say('§MRPCASE-MO ' + o.documentno + ' ' + o.docstatus + ' prod=' + o.m_product_id + ' qty=' + o.qtyordered + ' start=' + o.datestartschedule + ' finish=' + o.datefinishschedule + ' promised=' + o.datepromised));
    (reply.rows.m_requisition || []).forEach((r) => say('§MRPCASE-REQ ' + r.documentno + ' ' + r.docstatus + ' required=' + r.daterequired + ' prod=' + r.m_product_id + ' qty=' + r.qty + ' price=' + r.priceactual));
    (reply.rows.pp_mrp || []).forEach((m) => say('§MRPCASE-MRP ' + m.pp_mrp_id + ' ' + m.ordertype + '/' + m.typemrp + '/' + m.docstatus + ' prod=' + m.m_product_id + ' qty=' + m.qty + ' avail=' + m.isavailable + ' promised=' + m.datepromised + ' mo=' + (m.pp_order_id || '') + ' req=' + (m.m_requisition_id || '')));
    (reply.rows.pp_mrp_new || []).forEach((m) => say('§MRPCASE-MRPNEW ' + m.pp_mrp_id + ' org=' + m.ad_org_id + ' ' + m.ordertype + '/' + m.typemrp + '/' + m.docstatus + ' prod=' + m.m_product_id + ' wh=' + m.m_warehouse_id + ' qty=' + m.qty + ' avail=' + m.isavailable + ' active=' + m.isactive + ' promised=' + m.datepromised + ' start=' + m.datestartschedule + ' mo=' + (m.pp_order_id || '') + ' bl=' + (m.pp_order_bomline_id || '')));
    (reply.rows.ad_note_any || []).forEach((n) => say('§MRPCASE-NOTEANY org=' + n.ad_org_id + ' ' + n.code + ' rec=' + n.record_id + ' | ' + String(n.textmsg).replace(/\s+/g, ' ').slice(0, 160)));
    // REQ.then = further processes on the SAME pilot state (CRP after MRP; LIBERO_MRP_SPEC §CRP legacy case GWC): each step's reply + reads are kept under reply.steps[name]
    reply.steps = {};
    for (const st of REQ.then || []) {
      const t1 = Date.now(), r = st.process ? await oracle(Object.assign({ op: 'process', ctx: Object.assign({ date: ymd(today) }, REQ.ctx) }, st.process)) : { ok: true, summary: 'read only' }, rows = {};
      say('§MRPCASE-STEP ' + st.name + ' ok=' + r.ok + ' ms=' + (Date.now() - t1) + ' summary=' + JSON.stringify(r.summary || r.error || r).slice(0, 400));
      for (const [k, q] of Object.entries(REQ.stepQueries || {})) { rows[k] = await sql(q); say('§MRPCASE-STEPROWS ' + st.name + ' ' + k + ' n=' + rows[k].length); }
      (rows.m_requisition || []).forEach((q) => say('§MRPCASE-STEP-REQ ' + st.name + ' ' + q.documentno + ' ' + q.docstatus + ' required=' + q.daterequired + ' prod=' + q.m_product_id + ' qty=' + q.qty + ' price=' + q.priceactual));
      (rows.ad_note || []).forEach((n) => say('§MRPCASE-STEP-NOTE ' + st.name + ' ' + n.code + ' rec=' + n.record_id + ' ref=' + n.reference + ' | ' + String(n.textmsg).replace(/\s+/g, ' ').slice(-70)));
      (rows.pp_order || []).forEach((o) => say('§MRPCASE-STEP-MO ' + st.name + ' ' + o.documentno + ' prod=' + o.m_product_id + ' start=' + o.datestartschedule + ' finish=' + o.datefinishschedule));
      (rows.pp_order_node || []).forEach((n) => say('§MRPCASE-STEP-NODE ' + st.name + ' mo=' + n.documentno + ' node=' + n.value + ' res=' + n.s_resource_id + ' qtyreq=' + n.qtyrequiered + ' start=' + n.datestartschedule + ' finish=' + n.datefinishschedule));
      (rows.s_resourceassignment || []).forEach((a) => say('§MRPCASE-STEP-ASSIGN ' + st.name + ' res=' + a.s_resource_id + ' "' + a.name + '" ' + a.assigndatefrom + ' .. ' + a.assigndateto + ' qty=' + a.qty + ' | ' + a.description));
      reply.steps[st.name] = { process: r, rows };
    }
    fs.writeFileSync(OUT, JSON.stringify(reply, null, 1)); say('§MRPCASE-SAVED ' + OUT);
    const written = (reply.rows.pp_order || []).length + (reply.rows.m_requisition || []).length + (reply.rows.ad_note || []).length;
    say('§MRPCASE-VERDICT ' + (pr.ok && written > 0 ? 'MEASURED' : 'INCONCLUSIVE') + ' mo=' + (reply.rows.pp_order || []).length + ' req=' + (reply.rows.m_requisition || []).length + ' notes=' + (reply.rows.ad_note || []).length + ' mrp=' + (reply.rows.pp_mrp || []).length);
  } catch (e) { say('§MRPCASE-ERROR ' + (e && e.stack || e)); reply.error = String(e && e.message || e); fs.writeFileSync(OUT, JSON.stringify(reply, null, 1)); }
  finally {
    if (KEEP) say('§MRPCASE-RESTORE SKIPPED (--keep): the pilot holds the case rows; restore with: sh ' + SNAP + ' restore ' + dump);
    else { const r = cp.spawnSync('sh', [SNAP, 'restore', dump], { encoding: 'utf8' }); say((r.stdout || '').trim() + ' rc=' + r.status); say('§MRPCASE-RESTORE pilot back up=' + await waitPilot()); try { say('§MRPCASE-RESTORE check fixture rows left=' + (await sql('SELECT count(*) AS n FROM pp_mrp WHERE pp_mrp_id=9900001'))[0].n); } catch (e) { say('§MRPCASE-RESTORE check failed ' + e.message); } }
  }
})();
