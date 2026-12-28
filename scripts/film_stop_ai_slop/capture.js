// ⚠ DO NOT REMOVE — trailer "Stopping AI Slop with MCP": the real session the film shows. Spec: bim-compiler prompts/FILM_STOP_AI_SLOP.md. READ the § lines after every run.
// ONE connector (bim-ootb modeller/tools/bim_mcp.js), spoken to in JSON-RPC as an AI app does; no model is called. Its own record of changes, so nothing of the machine's is touched.
// usage: OO=<bim-ootb checkout> node capture.js <work dir>   -> session.json (tools, every call and its exact reply) + erp_page.png (the real ERP page opened on the answer's link)
const fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process');
const OO = process.env.OO || path.join(os.homedir(), 'bim-ootb'), W = process.argv[2], tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'slop-'));
const env = Object.assign({}, process.env, { BIM_OBJECT_OPLOG: path.join(tmp, 'ops.jsonl'), BIM_DOOR_JOURNAL: path.join(tmp, 'journal.jsonl'), ERP_SNAPSHOT_DIR: path.join(tmp, 'snap') });
const p = cp.spawn(process.execPath, [path.join(OO, 'modeller', 'tools', 'bim_mcp.js')], { stdio: ['pipe', 'pipe', 'pipe'], env });
let buf = '', n = 0, err = ''; const w = {}, log = []; p.stderr.on('data', d => { err += d; });
p.stdout.on('data', d => { buf += d; let i; while ((i = buf.indexOf('\n')) >= 0) { const m = JSON.parse(buf.slice(0, i)); buf = buf.slice(i + 1); if (w[m.id]) w[m.id](m); } });
const rpc = (method, params) => new Promise((ok, no) => { const id = ++n, t = setTimeout(() => no(new Error('no answer to ' + method + ' ' + err.slice(-500))), 280000); w[id] = m => { clearTimeout(t); ok(m); }; p.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n'); });
const call = async (name, args) => { const r = (await rpc('tools/call', { name, arguments: args })).result, text = r.content.map(c => c.text).join('\n'); log.push({ name, args, isError: r.isError, text }); console.log('§CALL ' + name + ' ' + JSON.stringify(args) + ' err=' + r.isError + '\n§REPLY ' + text.slice(0, 700)); return text; };
const pause = (ms) => new Promise(r => setTimeout(r, ms));
const done = (code) => { try { cp.spawnSync(process.execPath, [path.join(OO, 'common', 'door', 'door.js'), 'erp.view stop=Y'], { env }); } catch (e) { /* gone */ } p.kill(); process.exit(code); };
(async () => {
  const init = (await rpc('initialize', { protocolVersion: '2025-06-18' })).result, tools = (await rpc('tools/list', {})).result.tools;
  console.log('§TOOLS ' + tools.map(t => t.name).join(' '));
  const o = JSON.parse(await call('erp_draft', { kind: 'Order', issotrx: 'Y', C_BPartner_ID: 'C&W Construction', M_Warehouse_ID: 'HQ Warehouse' }));
  await call('erp_view', {});
  const l = JSON.parse(await call('erp_draft', { kind: 'C_OrderLine', order: String(o.number), M_Product_ID: 'Patio Table', QtyEntered: '3' }));
  await call('erp_draft', { kind: 'Order', issotrx: 'Y', C_BPartner_ID: 'C&W Construction', GrandTotal: '120', DocStatus: 'CO', Posted: 'Y' });
  await call('erp_prepare', { kind: 'Order', id: String(o.id) });
  await call('bim_lines', { building: 'HospitalGarage' });
  await call('bim_try_shift', { building: 'HospitalGarage', line: 'gx6', move: 1.824 });
  fs.writeFileSync(path.join(W, 'session.json'), JSON.stringify({ instructions: init.instructions, tools, log }, null, 1));
  // the real page on the answer's link (signed in for the picture: &login=101)
  const puppeteer = require('puppeteer'), br = await puppeteer.launch({ headless: 'new', executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--disable-gpu'] });
  const pg = await br.newPage(), seen = []; await pg.setViewport({ width: 1600, height: 900, deviceScaleFactor: 1.2 }); pg.on('console', m => { if (/§IDEMPIERE-DEEPLINK/.test(m.text())) seen.push(m.text()); });
  await pg.goto(l.link + '&login=101', { timeout: 120000 });
  for (let i = 0; i < 180; i++) { if (seen.length) break; await pause(500); }
  await pause(2500); await pg.screenshot({ path: path.join(W, 'erp_page.png') });
  const shown = await pg.evaluate((no) => Array.from(document.querySelectorAll('input,textarea')).some(e => e.value === no) || document.body.innerText.indexOf(no) >= 0, String(o.number));
  console.log('§PAGE link=' + l.link + ' log=' + JSON.stringify(seen) + ' shows_documentno=' + shown + ' number=' + o.number); await br.close();
  done(seen.length && shown ? 0 : 1);
})().catch(e => { console.log('§ERR ' + e.stack); done(1); });
