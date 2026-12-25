// §COVERAGE (user 2026-10-10: no "covered all" claim without a denominator) — reads a run_all log, prints ONE line:
//   models with scenarios N1 of dictionary doc tables N2 (tables carrying DocAction, from the SQLite seed dictionary = legacy's, §49) · cycles covered K of M · windows identical X of N.
// The scenario-prefix → document-table map below is DATA: which tables a scenario family drives on BOTH sides (read from the witnesses' descriptors). A prefix not in the map is reported, never guessed.
'use strict';
const fs = require('fs'), path = require('path');
const Database = require('better-sqlite3');
const log = fs.readFileSync(process.argv[2], 'utf8').split('\n');
const extra = process.argv.slice(3).map(f => fs.readFileSync(f, 'utf8').split('\n')).flat();   // §G6-p.4: logs of the bim-ootb re-post witnesses (their §POSTDIFF lines)
const DRIVES = {   // scenario id prefix → document tables it completes on both sides (witness_m3_gap.js / witness_fa_gap.js / cycle_o2c.js descriptors)
  S: ['C_Order', 'M_InOut', 'C_Invoice'], F: ['C_Order', 'M_InOut', 'C_Invoice'] /* the F9 back-date family: PO + receipt steps, then POS sales (witness_m3_gap.js:1331) */, T1: ['C_Order', 'M_InOut', 'C_Invoice'], MV: ['M_Movement'], PAY: ['C_Payment', 'C_AllocationHdr'], INV: ['C_Invoice'], PI: ['M_Inventory'],
  FA: ['A_Asset_Addition', 'A_Depreciation_Entry'], REQ: ['M_Requisition'], CASH: ['C_Cash', 'C_Invoice', 'C_AllocationHdr'], O2C: ['C_Order', 'M_InOut', 'C_Invoice', 'C_Payment', 'C_AllocationHdr'], P2P: ['C_Order', 'M_InOut', 'C_Invoice', 'C_Payment', 'C_AllocationHdr'],
  RMA0: ['C_Order', 'M_InOut', 'C_Invoice'], RMA: ['M_RMA', 'M_InOut'],   // the return cycle (cycle_rma.js): RMA, Customer Return, Vendor Return
  SD16: ['M_RMA', 'M_InOut', 'C_Invoice', 'C_AllocationHdr'],   // §SD16 customer return (shop-day step SD-16, SHOPDAY=1 runs): RMA, return receipt, AR credit memo, allocation
  GLJ: ['GL_Journal'], BS: ['C_BankStatement'], PJI: ['C_ProjectIssue'], DDO: ['DD_Order'], FAD: ['A_Asset_Addition', 'A_Asset_Disposed'], FAR: ['A_Asset_Addition', 'A_Depreciation_Entry', 'A_Asset_Reval'], FAT: ['A_Asset_Addition', 'A_Asset_Transfer'] };   // §69-§72, §74, §75, §77
const CYCLES = ['O2C', 'P2P'];   // cycles DEFINED in the spec (§64, §65)
const seed = new Database(path.join(__dirname, '..', '..', 'build', 'erp', 'ad_seed_fullwidth.db'), { readonly: true });
const docTables = seed.prepare("SELECT DISTINCT t.tablename n FROM ad_column c JOIN ad_table t ON t.ad_table_id=c.ad_table_id WHERE c.columnname='DocAction' AND t.isview='N' AND t.isactive='Y' ORDER BY 1").all().map(r => r.n);
const scn = log.map(l => /^§SCN (\S+) (\S+)/.exec(l)).filter(Boolean).map(m => ({ id: m[1], verdict: m[2] })).filter(s => !s.id.startsWith('NEG-'));
const prefixOf = id => Object.keys(DRIVES).sort((a, b) => b.length - a.length).find(p => id.startsWith(p) && /[0-9-]/.test(id.charAt(p.length)));
const tables = {}, unmapped = [];
for (const s of scn) { const p = prefixOf(s.id); if (!p) { unmapped.push(s.id); continue; } for (const t of DRIVES[p]) { tables[t] = tables[t] || { n: 0, match: 0 }; tables[t].n++; if (s.verdict === 'MATCH') tables[t].match++; } }
const withScn = docTables.filter(t => tables[t]), allMatch = withScn.filter(t => tables[t].match === tables[t].n);
const cyc = CYCLES.map(c => { const st = scn.filter(s => s.id.startsWith(c)); return { c, steps: st.length, ok: st.length > 0 && st.every(s => s.verdict === 'MATCH') }; });
const lfs = log.map(l => /^§LF_WINDOWS_AS_SHOWN pass=(\d+) of N=(\d+)/.exec(l)).filter(Boolean)[0];   // the windows as a user is shown them (legacy's AD_Field_V filter), witness_lf_parity.js
const lf = log.map(l => /^§LF_WINDOWS pass=(\d+) of N=(\d+)/.exec(l)).filter(Boolean)[0], lfp = log.map(l => /^§LF_PATCHED .*pass=(\d+) of N=(\d+)/.exec(l)).filter(Boolean)[0];
console.log(`§COVERAGE models_with_scenarios=${withScn.length} of dictionary_doc_tables=${docTables.length} [${withScn.join(',')}] all_scenarios_MATCH=${allMatch.length} of ${withScn.length}` +
  ` · cycles_covered=${cyc.filter(x => x.ok).length} of ${CYCLES.length} [${cyc.map(x => `${x.c}:${x.steps ? (x.ok ? 'MATCH ' : 'GAP ') + x.steps + ' steps' : 'not run'}`).join(',')}]` +
  ` · windows_as_shown=${lfs ? lfs[1] + ' of ' + lfs[2] : 'not run'} · windows_identical=${lf ? lf[1] + ' of ' + lf[2] : 'not run'}${lfp ? ' (' + lfp[1] + ' of ' + lfp[2] + ' after the generated dict patches, scratch only)' : ''}` +
  `${unmapped.length ? ' · UNMAPPED scenarios (not counted): ' + unmapped.join(',') : ''}`);
console.log(`§COVERAGE_NOT_COVERED ${docTables.filter(t => !tables[t]).join(',')}`);

// §G6-p.4 (prompts/SQLiteIDEMPIERE.md): the same claim over the dictionary's real documents and over legacy's own list of accountable tables.
const cols = seed.prepare("SELECT t.tablename n, t.entitytype e, MAX(c.columnname='DocAction') da, MAX(c.columnname='DocStatus') ds, MAX(c.columnname='Posted') po FROM ad_table t JOIN ad_column c ON c.ad_table_id=t.ad_table_id WHERE t.isview='N' AND t.isactive='Y' GROUP BY t.ad_table_id ORDER BY 1").all();
const byEntity = list => { const m = {}; list.forEach(r => { m[r.e] = (m[r.e] || 0) + 1; }); return Object.keys(m).sort().map(k => `${k}=${m[k]}`).join(' '); };
const docs = cols.filter(r => r.da && r.ds), posted = cols.filter(r => r.po);   // a document carries DocAction AND DocStatus; a table with Posted is what legacy's DocManager posts (DocManager.java:94)
const meta = {}; log.forEach(l => { const m = /^§SCN_META (\S+) (\{.*\})/.exec(l); if (m) try { meta[m[1]] = JSON.parse(m[2]); } catch (e) { /* a cut line is not evidence */ } });
const verdictOf = {}; scn.forEach(x => { verdictOf[x.id] = x.verdict; });
const detail = log.map(l => /^§SCN_DETAIL (\S+) legacy=(\{.*?\}) sqlite=\{/.exec(l)).filter(Boolean).map(m => { try { return { id: m[1], legacy: JSON.parse(m[2]) }; } catch (e) { return null; } }).filter(Boolean);
// which table a books key of a scenario row speaks for: DATA read from the witnesses, a key outside it is printed as UNMAPPED
const KEYTABLE = { postings_shipment: 'M_InOut', books_receipt_after: 'M_InOut' /* witness_m3_gap.js:964, :1334 facts(319) */, postings_payment: 'C_Payment', postings_alloc: 'C_AllocationHdr' /* :517 books(335) / books(735) */,
  books_alloc: 'C_AllocationHdr', books_cash: 'C_Cash' /* :754 */, books_matchinv: 'M_MatchInv' /* cycle_p2p.js:154 */,
  books_add: 'A_Asset_Addition', books_dep: 'A_Depreciation_Entry', books_rev: 'A_Asset_Reval', books_tr: 'A_Asset_Transfer', books_dis: 'A_Asset_Disposed' /* witness_fa_gap.js:152, :168, :181, :111, :120 (one key per schema) */ };
// scenario families whose SQLite side is still the FORK engine (witness_fa_gap.js:13-14 requires scripts/erp_engine.js + doc_poster.js), not the engine users run: counted apart, never in an X
const FORK = ['FA', 'FAD', 'FAR', 'FAT'];
const onFork = id => FORK.includes(prefixOf(id));
const STEP = { SO: 'C_Order', PO: 'C_Order', SHIP: 'M_InOut', RCPT: 'M_InOut', RETURN: 'M_InOut', INV: 'C_Invoice', PAY: 'C_Payment' };   // the last token of a cycle step id (cycle_o2c.js, cycle_p2p.js)
const booksTable = (id, key) => {
  const k = key.replace(/_euro$/, '').replace(/^(books_(?:add|dep|rev|tr|dis))_\d+$/, '$1'), mt = meta[id] && meta[id].table, step = STEP[(/-([A-Z]+)\d*$/.exec(id) || [])[1]];
  if (KEYTABLE[k]) return KEYTABLE[k];
  if (k === 'postings') return !mt || mt === 'C_Order' ? 'C_Invoice' : mt;   // the order corpus reads the books of the order's invoice (witness_m3_gap.js:964 facts(318)); a single-document arm reads its own table
  if (k === 'books') return step || mt || null;
  if (k === 'posted') return mt || null;
  return null;
};
const books = {}, unmappedKeys = {}, forkBooks = {};
for (const d of detail) {
  if (d.id.startsWith('NEG-') || verdictOf[d.id] !== 'MATCH') continue;
  const sink = onFork(d.id) ? forkBooks : books;
  for (const key of Object.keys(d.legacy)) {
    if (!/^(books|postings|posted)/.test(key)) continue;
    const t = booksTable(d.id, key); if (!t) { unmappedKeys[d.id + ':' + key] = 1; continue; }
    const v = String(d.legacy[key]), cls = /\d+:DR/.test(v) ? 'rows' : v === 'none' ? 'none' : /^REFUSED/.test(v) ? 'refused' : /^[YNE]$/.test(v) ? 'flag' + v : 'other';
    sink[t] = sink[t] || {}; (sink[t][cls] = sink[t][cls] || new Set()).add(d.id);   // counted in scenario rows, not in keys
  }
}
const pd = {}; extra.concat(log).forEach(l => { const m = /^§POSTDIFF table=(\S+) judged=(\d+) equal=(\d+) population=(\d+)/.exec(l); if (m) pd[m[1]] = { judged: Number(m[2]), equal: Number(m[3]), population: Number(m[4]) }; });
const pn = posted.map(r => r.n), withRows = pn.filter(t => books[t] && books[t].rows), noRows = pn.filter(t => books[t] && !books[t].rows), pdOk = pn.filter(t => pd[t] && pd[t].judged > 0 && pd[t].equal === pd[t].judged), pdBad = pn.filter(t => pd[t] && pd[t].equal !== pd[t].judged);
const either = pn.filter(t => (withRows.includes(t) || pdOk.includes(t)) && !pdBad.includes(t)), forkOnly = pn.filter(t => forkBooks[t] && !books[t] && !pd[t]), never = pn.filter(t => !books[t] && !pd[t] && !forkBooks[t]);
const completed = {}; detail.forEach(d => { if (d.id.startsWith('NEG-') || onFork(d.id) || verdictOf[d.id] !== 'MATCH' || d.legacy.outcome !== 'COMPLETED') return; const p = prefixOf(d.id); (p ? DRIVES[p] : []).forEach(t => { completed[t] = (completed[t] || 0) + 1; }); });
const forkTables = new Set(FORK.flatMap(p => DRIVES[p] || [])), kernelScn = {}; scn.forEach(x => { if (onFork(x.id)) return; const p = prefixOf(x.id); (p ? DRIVES[p] : []).forEach(t => { kernelScn[t] = kernelScn[t] || { n: 0, match: 0 }; kernelScn[t].n++; if (x.verdict === 'MATCH') kernelScn[t].match++; }); });
const dn = docs.map(r => r.n), done = dn.filter(t => completed[t] && kernelScn[t] && kernelScn[t].match === kernelScn[t].n), forkDocs = dn.filter(t => forkTables.has(t) && !done.includes(t));
console.log(`§COVERAGE_DOCS completes_equal_on_both=${done.length} of document_tables=${dn.length} (DocAction and DocStatus; EntityType ${byEntity(docs)}) [${done.join(',')}] · fork_engine_only=[${forkDocs.join(',')}] · not_covered=[${dn.filter(t => !done.includes(t) && !forkDocs.includes(t)).join(',')}]`);
console.log(`§COVERAGE_BOOKS books_equal_by_scenario=${withRows.length} of posted_tables=${pn.length} (DocManager.java:94; EntityType ${byEntity(posted)}) [${withRows.map(t => `${t}:${books[t].rows.size} rows`).join(',')}]` +
  ` · legacy_books_nothing_twin_equal=[${noRows.map(t => `${t}:${Object.keys(books[t]).map(c => c + '=' + books[t][c].size).join('/')}`).join(',')}]` +
  `${Object.keys(unmappedKeys).length ? ' · UNMAPPED books keys (not counted): ' + Object.keys(unmappedKeys).join(',') : ''}`);
console.log(`§COVERAGE_POSTDIFF reposted_equal=${pdOk.length} of posted_tables=${pn.length} [${pn.filter(t => pd[t]).map(t => `${t}:${pd[t].equal}/${pd[t].judged} of ${pd[t].population}`).join(',') || 'no re-post log given'}]${pdBad.length ? ' · DIFFERENT: ' + pdBad.join(',') : ''}`);
console.log(`§COVERAGE_BOOKS_TOTAL judged_against_legacy_books=${either.length} of posted_tables=${pn.length} [${either.join(',')}] · fork_engine_only=[${forkOnly.join(',')}] · never_judged=[${never.join(',')}] · judged_no_books=[${noRows.filter(t => !either.includes(t)).join(',')}]`);
