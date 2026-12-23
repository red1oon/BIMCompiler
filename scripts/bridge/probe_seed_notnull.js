// ⚠ DO NOT REMOVE — probe for gap G11 (prompts/SQLiteIDEMPIERE.md §G11-FINDING). Read its three § lines; it is a measure, not a witness (it has no verdict).
// THE ISSUE it measures: the shipped seed holds NULL in columns legacy declares NOT NULL (bim-ootb erp/ad_ddl_notnull.js = legacy's information_schema, * = the column has a physical DEFAULT).
//   Legacy can never hold such a row; a status line, a posting or a report that reads one sees NULL where legacy sees the default.
// Run: NODE_PATH=$HOME/bim-ootb/node_modules node scripts/bridge/probe_seed_notnull.js <bim-ootb worktree>/erp
const fs=require('fs'),path=require('path');const ERP=process.argv[2];
const initSqlJs=require('sql.js');
(async()=>{const SQL=await initSqlJs();const db=new SQL.Database(new Uint8Array(fs.readFileSync(path.join(ERP,'ad_seed.db'))));
fs.readFileSync(path.join(ERP,'patches/ad_seed.db.sql'),'utf8').split(/;\s*\n/).forEach(st=>{st=st.replace(/^\s*--[^\n]*\n?/gm,'').trim();if(!st)return;try{db.run(st);}catch(e){}});
global.window={};require(path.join(ERP,'ad_ddl_notnull.js'));const L=global.window.AD_DDL_NOTNULL;
const M=L&&(L.columns||L.map||L)||null; if(!M){console.log('no list export',Object.keys(global.window));return;}
const q=s=>{const r=db.exec(s);return r.length?r[0].values:[];};
const tabs=new Set(q("SELECT lower(name) FROM sqlite_master WHERE type='table'").map(r=>r[0]));
let nn=0,cells=0,cols=0,withDef=0,cellsDef=0;const byClient={},byTable={};
for(const t of Object.keys(M)){ if(!tabs.has(t))continue; const have=new Set(q(`PRAGMA table_info("${t}")`).map(r=>String(r[1]).toLowerCase()));
  const list=String(typeof M[t]==='string'?M[t]:M[t].join(',')).split(',');
  for(let c of list){const d=c.endsWith('*');c=c.replace('*','');if(!have.has(c))continue;nn++;
    const n=q(`SELECT COUNT(*) FROM "${t}" WHERE "${c}" IS NULL`)[0][0]; if(!n)continue; cols++;cells+=n;if(d){withDef++;cellsDef+=n;}
    byTable[t]=(byTable[t]||0)+n;
    if(have.has('ad_client_id'))q(`SELECT ad_client_id,COUNT(*) FROM "${t}" WHERE "${c}" IS NULL GROUP BY 1`).forEach(r=>{byClient[r[0]]=(byClient[r[0]]||0)+r[1];});}}
console.log(`§SEED_NOTNULL not_null_columns_in_seed=${nn} clean=${nn-cols} with_null=${cols} null_cells=${cells} of_which_column_has_default: columns=${withDef} cells=${cellsDef}`);
console.log('§SEED_NOTNULL by_client='+JSON.stringify(byClient));
console.log('§SEED_NOTNULL top_tables='+JSON.stringify(Object.entries(byTable).sort((a,b)=>b[1]-a[1]).slice(0,14)));
})();
