// ⚠ DO NOT REMOVE — film "Financials ERP, fully web based" (prompts/FILM_FINANCIALS_BACK_FRONT.md §4), called by fixture.js: completes the door-made requisition on the fixture image with the SAME engine path witness_reqpost.js uses (ws_kernel + ML.processIt + model_requisition + model_post), then exports the db. READ fixture.js's §FIXTURE line.
// film fixture: complete the door-made requisition on the fixture image with the SAME engine path witness_reqpost.js uses (ws_kernel + ML.processIt), export the db
const fs=require('fs'),path=require('path');
const OOTB=process.env.OOTB,ERP=path.join(OOTB,'erp');
if(!global.window)global.window={};if(!global.crypto||!global.crypto.subtle)global.crypto=require('crypto').webcrypto;
const SQLJS_DIR=process.env.SQLJS_DIR||'/home/red1/bim-ootb/tests/node_modules/sql.js';process.env.SQLJS=process.env.SQLJS||SQLJS_DIR;
const initSqlJs=require(SQLJS_DIR);const _log=console.log;
(async()=>{console.log=()=>{};
const SQL=await initSqlJs({locateFile:f=>path.join(SQLJS_DIR,'dist',f)});
const db=new SQL.Database(new Uint8Array(fs.readFileSync(process.argv[2])));
const K=require(path.join(ERP,'ws_kernel.js')),k=K.build(db),ML=k.ML;require(path.join(ERP,'model_requisition.js'));require(path.join(ERP,'model_post.js'));
const S={clientId:11,orgId:11,userId:100,roleId:102,warehouseId:103,actor:'film:reqpost'};
const id=+process.argv[4];
const trx=new ML.Trx(k.q,k.env(S));const x=ML.processIt(trx,'m_requisition',id,'CO');const ops=trx.groupOps();if(ops.length)k.commit(S,ops,{ws:'film'});
const r=k.q('SELECT docstatus AS s, posted AS p, documentno AS n FROM m_requisition WHERE m_requisition_id=?',[id])[0];
const log2=(trx.log||[]).filter(l=>/§MODEL-POST/.test(l));
console.log=_log;console.log(JSON.stringify({ok:x.ok,msg:x.msg,row:r,post:log2}));
fs.writeFileSync(process.argv[3],Buffer.from(db.export()));})().catch(e=>{console.error(e);process.exit(1)});
