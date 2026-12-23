#!/usr/bin/env node
// # ⚠ DO NOT REMOVE — SCOPE: bim-compiler prompts/JASAD_ROADMAP.md letter Q, finding F1 (the review of 2026-12-23) and item R1.
// Read the § lines after every run; the exit code is not evidence. Reads only: it writes no file and no dictionary.
// ISSUE it measures: bim-ootb `common/` belongs to none of the Code Dictionary's three apps, so its SQL is in no CF_TableAccess row,
//   on no writers-contract line and in no ratchet. How much SQL is that?
// HOW: the dictionary's OWN reader (bim-ootb scripts/gen_code_dict.js `build`) pointed at 'common', judged against the union of the
//   three apps' reference schemas. Not independent of the generator (it IS the generator): it counts what R1 will bring in.
// Usage: node scripts/code_arch/common_sql_probe.js <bim-ootb root>     → §COMMON_SQL, one line per file, §COMMON_SQL_WRITES
const path = require('path'), root = process.argv[2];
const g = require(path.join(root, 'scripts/gen_code_dict.js'));
(async () => {
  const refs = [];
  for (const a of g.APPS) { try { const r = await g.build({ root, app: a, log: () => {} }); for (const f of r.refs) if (!refs.includes(f)) refs.push(f); } catch (e) { console.log('refs of ' + a + ': ' + e.message); } }
  const r = await g.build({ root, app: 'common', refs, log: () => {} });
  const by = {}, files = {};
  for (const a of r.access) { const k = a.mode + ' ' + a.certainty; by[k] = (by[k] || 0) + 1; (files[a.file] = files[a.file] || { R: 0, W: 0, DDL: 0, tables: new Set() })[a.mode === 'W' ? 'W' : a.mode === 'DDL' ? 'DDL' : 'R']++; files[a.file].tables.add(a.table); }
  console.log('§COMMON_SQL files_scanned=' + r.modules.length + ' files_with_sql=' + Object.keys(files).length + ' access_rows=' + r.access.length + ' by=' + JSON.stringify(by) + ' stats=' + JSON.stringify(r.stats));
  for (const f of Object.keys(files).sort()) console.log('  ' + f + ' R=' + files[f].R + ' W=' + files[f].W + ' DDL=' + files[f].DDL + ' tables=' + [...files[f].tables].sort().join(','));
  const w = r.access.filter(a => a.mode === 'W');
  console.log('§COMMON_SQL_WRITES rows=' + w.length + ' tables=' + new Set(w.map(a => a.table)).size);
  for (const a of w) console.log('  W ' + a.file + ':' + a.line + ' ' + a.table + ' ' + a.certainty + ' via=' + a.handle);
})().catch(e => { console.log('§COMMON_SQL ERROR ' + e.stack); process.exit(1); });
