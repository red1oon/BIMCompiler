'use strict';
// ⚠ DO NOT REMOVE — RVT_LANE G8: opens a .rvt in the Viewer (?rvt=1, the Open door) and exports the opened building DB. Usage: OOTB_ROOT=<bim-ootb checkout> RVT=<file.rvt> TAG=<name> node rvt_open_export.js  (over 100 MB: start tools/rvt-vault first). Output under ~/.cache/rvt_bridge/runs/tour/.
const http=require('http'),fs=require('fs'),path=require('path'),os=require('os');
const { chromium } = require(os.homedir()+'/bim-ootb/tests/node_modules/playwright');
const ROOT=process.env.OOTB_ROOT||(os.homedir()+'/bim-ootb'), RVT=process.env.RVT||os.homedir()+'/.cache/rvt_bridge/public/magnetar/2024_Core_Interior.rvt',TAG=process.env.TAG||'core_interior';
const OUT=os.homedir()+'/.cache/rvt_bridge/runs/tour';
const MIME={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.wasm':'application/wasm','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.db':'application/octet-stream'};
(async()=>{
 const server=http.createServer((q,s)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u.endsWith('/'))u+='index.html';const f=path.join(ROOT,path.normalize(u));if(!f.startsWith(ROOT)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){s.writeHead(404);return s.end();}s.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(s);});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const PORT=server.address().port;
 const browser=await chromium.launch({headless:true,args:['--disable-gpu','--use-angle=swiftshader']});
 const ctx=await browser.newContext({serviceWorkers:'block'});
 await ctx.addInitScript(()=>{try{delete window.showOpenFilePicker}catch(e){}});
 await ctx.addInitScript(h=>{try{localStorage.setItem('bimootb_rvt_affirm_v1',JSON.stringify({v:1,textHash:h,at:'witness'}))}catch(e){}},require(ROOT+'/common/rvt_affirm.js').TEXT_HASH);   // §RVT-AFFIRM: this tool tests the open, not the box (as viewer/tests/witness_rvt_open.js does)
 const page=await ctx.newPage();const lines=[];
 page.on('console',m=>{const t=m.text();if(t.includes('§'))lines.push(t)});
 page.on('filechooser',fc=>fc.setFiles(RVT));
 await page.goto(`http://127.0.0.1:${PORT}/viewer/viewer.html?rvt=1`,{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>window.APP&&typeof window.APP.openModelDb==='function',null,{timeout:120e3});
 await page.evaluate(()=>{window.APP.openModelDb()});
 const t0=Date.now();let modal=false;
 while(Date.now()-t0<1500e3&&!lines.some(x=>/§RVT_OPEN_YELLOW_SHOWN|§RVT_OPEN_FAIL|§RVT_OPEN_REFUSE|§MULTI_FILE_ERROR/.test(x))){
  await new Promise(r=>setTimeout(r,500));
  if(!modal&&await page.locator('#merge-new-btn').isVisible().catch(()=>false)){modal=true;lines.push('§TOUR_MODAL answered=new');await page.locator('#merge-new-btn').click().catch(()=>{});}
 }
 await page.waitForFunction(()=>{try{return APP.db.exec('SELECT COUNT(*) FROM elements_meta')[0].values[0][0]>0}catch(e){return false}},null,{timeout:900e3}).catch(()=>{});
 await new Promise(r=>setTimeout(r,5000));
 const info=await page.evaluate(()=>{const o={url:location.href};try{o.db=APP.db.exec('SELECT upper(ifc_class),COUNT(*) FROM elements_meta GROUP BY 1')[0].values;o.tables=APP.db.exec("SELECT name FROM sqlite_master WHERE type='table'")[0].values.map(v=>v[0]);}catch(e){o.err=String(e)}return o});
 console.log(JSON.stringify(info).slice(0,3000));
 const b64=await page.evaluate(()=>{const b=APP.db.export();let s='';for(let i=0;i<b.length;i+=32768)s+=String.fromCharCode.apply(null,b.subarray(i,i+32768));return btoa(s)});
 fs.writeFileSync(OUT+'/'+TAG+'_viewer.db',Buffer.from(b64,'base64'));
 fs.writeFileSync(OUT+'/open_export.'+TAG+'.raw.log',lines.join('\n')+'\n'+JSON.stringify(info)+'\n');
 console.log(lines.filter(l=>/RVT_OPEN|OPEN_IFC|MULTI_IMPORT|OPEN_DB|TOUR/.test(l)).map(l=>l.slice(0,300)).join('\n'));
 console.log('db bytes',fs.statSync(OUT+'/'+TAG+'_viewer.db').size);
 await browser.close();server.close();process.exit(0);
})().catch(e=>{console.log('FAIL',e);process.exit(1)});
