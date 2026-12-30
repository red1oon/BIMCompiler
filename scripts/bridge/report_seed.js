// ⚠ DO NOT REMOVE — scope: build a copy of bim-ootb's erp/ad_seed.db whose BUSINESS tables hold the pilot's rows, so a report printed on both sides reads the same data (report_bridge.js). READ THE LOG: §REPORT_SEED.
// The dictionary (AD_*, but the users) stays ours: that is what is being judged. usage: OOTB=<bim-ootb tree> node report_seed.js <out.db>
'use strict';
const cp = require('child_process'), fs = require('fs'), path = require('path'), OOTB = process.env.OOTB || process.env.HOME + '/bim-ootb', out = process.argv[2];
const pg = sql => { const r = cp.spawnSync('docker', ['exec', '-i', 'postgres', 'psql', '-U', 'postgres', '-d', 'idempiere_pilot', '-tA', '-c', 'set search_path=adempiere;' + sql], { encoding: 'utf8', maxBuffer: 1 << 29 }); if (r.status) throw new Error(r.stderr.slice(0, 300)); return r.stdout.replace(/^SET\n/, '').trim(); };
(async () => {
  const t0 = Date.now(), SQL = await require(path.join(OOTB, 'node_modules', 'sql.js'))(), db = new SQL.Database(fs.readFileSync(path.join(OOTB, 'erp', 'ad_seed.db')));
  const cols = {}; pg("select table_name||'|'||column_name||'|'||data_type from information_schema.columns c join pg_class k on k.relname=c.table_name and k.relkind='r' and k.relnamespace='adempiere'::regnamespace where table_schema='adempiere' and (table_name='ad_user' or table_name !~ '^(ad_|t_|i_|ws_|pa_|exp_|imp_)') order by table_name, ordinal_position").split('\n').forEach(l => { const [t, c, y] = l.split('|'); (cols[t] = cols[t] || []).push([c, y]); });
  const count = {}; pg(Object.keys(cols).map(t => "select '" + t + "|'||count(*) from " + t).join(' union all ')).split('\n').forEach(l => { const [t, n] = l.split('|'); count[t] = +n; });   // one question for every table's size
  let tabs = 0, rows = 0; db.run('BEGIN');
  for (const t of Object.keys(cols)) {
    const n = count[t]; if (!n) continue; const C = cols[t], cnt = Math.ceil(n / 15000);
    db.run('DROP TABLE IF EXISTS ' + t); db.run('CREATE TABLE ' + t + ' (' + C.map(([c, y]) => '"' + c + '" ' + (/numeric|int|double/.test(y) ? 'NUMERIC' : 'TEXT')).join(',') + ')');
    const st = db.prepare('INSERT INTO ' + t + ' VALUES (' + C.map(() => '?').join(',') + ')'), sel = C.map(([c, y]) => /timestamp/.test(y) ? "to_char(\"" + c + "\",'YYYY-MM-DD HH24:MI:SS')" : /^date/.test(y) ? "to_char(\"" + c + "\",'YYYY-MM-DD 00:00:00')" : /numeric|int|double/.test(y) ? '"' + c + '"' : '"' + c + '"::text'), arr = [0, 90, 180].filter(k => k < sel.length).map(k => 'jsonb_build_array(' + sel.slice(k, k + 90).join(',') + ')').join('||');   // a function takes 100 arguments at most
    for (let i = 0; i < cnt; i++) JSON.parse(pg('select coalesce(jsonb_agg(' + arr + '),\'[]\') from (select * from ' + t + ' order by ctid limit 15000 offset ' + i * 15000 + ') z')).forEach(r => { st.run(r); rows++; });
    st.free(); tabs++;
  }
  db.run('CREATE TABLE zz_seed_count (t TEXT, n INTEGER)'); db.exec("SELECT name FROM sqlite_master WHERE type='table' AND lower(name)=name AND name NOT LIKE 'ad\\_%' ESCAPE '\\' AND name NOT LIKE 'zz%'")[0].values.forEach(([t]) => db.run('INSERT INTO zz_seed_count SELECT ?, COALESCE(MAX(rowid),0) FROM ' + t, [t]));   // what the page's patch lays on top is taken away again
  db.run('COMMIT'); fs.writeFileSync(out, Buffer.from(db.export())); console.log('§REPORT_SEED tables=' + tabs + ' rows=' + rows + ' bytes=' + fs.statSync(out).size + ' ms=' + (Date.now() - t0) + ' -> ' + out);
})().catch(e => { console.log('§REPORT_SEED ERROR ' + e.stack); process.exit(1); });
