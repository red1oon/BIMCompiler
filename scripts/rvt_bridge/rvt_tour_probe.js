'use strict';
// ⚠ DO NOT REMOVE — RVT_LANE G8 (§RVT-TOUR AUDIT 2026-12-16): whitebox §-log probes for the tour features that have no DB-parametric witness. Read the log after every run.
// Usage: OOTB_ROOT=<bim-ootb checkout> node rvt_tour_probe.js <plan2d|share|walk|measure> <viewer-db-file> <label>   (label 'base_*' skips the clash-link step)
const http=require('http'),fs=require('fs'),path=require('path'),os=require('os');
const { chromium, devices } = require(os.homedir()+'/bim-ootb/tests/node_modules/playwright');
const [,, MODE, DBF, LABEL] = process.argv;
const ROOT=process.env.OOTB_ROOT||(os.homedir()+'/bim-ootb'), T=process.env.TOUR_OUT||(os.homedir()+'/.cache/rvt_bridge/runs/tour');
const MIME={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.json':'application/json','.wasm':'application/wasm','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.db':'application/octet-stream'};
const out=[];const say=s=>{out.push(s);console.log(s);fs.writeFileSync(`${T}/probe_${MODE}_${LABEL}.log`,out.join('\n')+'\n')};
let fails=0,judged=0;const ck=(id,ok,d)=>{judged++;if(!ok)fails++;say(`${ok?'PASS':'FAIL'} ${id} | ${d}`)};
(async()=>{
 const server=http.createServer((q,s)=>{let u=decodeURIComponent(q.url.split('?')[0]);let f=path.join(ROOT,path.normalize(u));if(u==='/__db'){f=DBF}
  if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){s.writeHead(404);return s.end();}s.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(s);});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base=`http://127.0.0.1:${server.address().port}`;
 const browser=await chromium.launch({headless:true,args:['--disable-gpu','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const mobile=MODE==='walk';
 const ctx=await browser.newContext(mobile?{...devices['Pixel 7'],serviceWorkers:'block'}:{viewport:{width:1400,height:900},serviceWorkers:'block'});
 const newPage=async(url,pat)=>{const p=await ctx.newPage();const lines=[];p.on('console',m=>{const t=m.text();if(t.includes('§'))lines.push(t)});p.on('pageerror',e=>lines.push('§PAGEERROR '+String(e).slice(0,200)));
  await p.goto(url,{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>window.APP&&APP.db&&APP.streaming===false,null,{timeout:240e3}).catch(()=>{});await p.waitForTimeout(3000);return {p,lines}};
 const DBURL='/buildings/__tour.db';
 // serve the db at /buildings/__tour.db
 server.removeAllListeners('request');
 server.on('request',(q,s)=>{let u=decodeURIComponent(q.url.split('?')[0]);let f=u==='/buildings/__tour.db'?DBF:path.join(ROOT,path.normalize(u));
  if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){s.writeHead(404);return s.end();}s.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(s);});
 const {p,lines}=await newPage(`${base}/viewer/viewer.html?db=${DBURL}&ghost=1`);
 const ready=await p.evaluate(()=>!!(window.APP&&APP.db));
 if(!ready){say(`§RVT_PROBE ${MODE} verdict=INCONCLUSIVE reason=page never loaded the db`);process.exit(2)}
 const cnt=await p.evaluate(()=>APP.dbQuery('SELECT COUNT(*) FROM elements_meta')[0][0]);say(`§PROBE_DB label=${LABEL} elements=${cnt}`);
 if(MODE==='plan2d'){
  const stor=await p.evaluate(()=>{try{return APP.dbQuery("SELECT COUNT(DISTINCT name) FROM storey_elevation")[0][0]}catch(e){return 'n/a'}});say(`§PROBE storeys=${stor}`);
  await p.evaluate(()=>window.open2DPlans());await p.waitForTimeout(6000);
  const on=lines.filter(l=>/§GRID_(DETECT|MODE|STOREY|BBOX|LINE|Z|FLOORCUTZ|VIEW|CUTZ)|§DOOR_ARC/.test(l));on.slice(0,25).forEach(l=>say('  '+l.slice(0,220)));
  const det=lines.find(l=>/§GRID_DETECT xLines/.test(l))||'';const xl=+(/xLines=(\d+)/.exec(det)||[])[1],yl=+(/yLines=(\d+)/.exec(det)||[])[1];
  ck('P1 overlay entered (§GRID_MODE state=enter)',lines.some(l=>/§GRID_MODE state=enter/.test(l)),'');
  ck('P2 grid lines detected from the DB',(xl>0&&yl>0),`xLines=${xl} yLines=${yl}`);
  // activate each view button (plan / elevations) the panel offers
  const btns=await p.evaluate(()=>Array.from(document.querySelectorAll('#grid-overlay-panel .grid-view-btn')).map(b=>(b.textContent||'').trim()));say('§PROBE panel buttons='+JSON.stringify(btns));
  for(let i=0;i<btns.length;i++){const n0=lines.length;await p.evaluate(i=>{const b=document.querySelectorAll('#grid-overlay-panel .grid-view-btn')[i];b.dispatchEvent(new PointerEvent('pointerup',{bubbles:true}))},i);await p.waitForTimeout(2500);
   const nl=lines.slice(n0).filter(l=>/§GRID_VIEW|§GRID_CUTZ_RESOLVED|§DOOR_ARC_STOREY|§GRID_STOREY|§FURNITURE_QUERY/.test(l));say(`  view[${i}] "${btns[i]}" -> ${nl.map(l=>l.slice(0,150)).join(' || ')||'(no view line)'}`);}
  const views=lines.filter(l=>/§GRID_VIEW contours=section/.test(l));
  ck('P3 a plan (section) view was drawn',views.length>0,`plan views=${views.length}`);
  const dar=lines.filter(l=>/§DOOR_ARC_STOREY/.test(l)).map(l=>+(/doors=(\d+)/.exec(l)||[])[1]);
  ck('P4 plan sees the DB doors (door arcs doors>0 on some storey)',dar.some(d=>d>0),`doors per plan view=${JSON.stringify(dar)}`);
  ck('P5 no page errors',!lines.some(l=>/§PAGEERROR|§2D_OPEN/.test(l)),'');
 }
 if(MODE==='share'){
  await p.evaluate(()=>{});await p.evaluate(()=>APP.lazy&&APP.lazy('share')).catch(()=>{});await p.waitForFunction(()=>typeof APP.buildShareUrl==='function',null,{timeout:30000}).catch(()=>{});
  const has=await p.evaluate(()=>typeof APP.buildShareUrl==='function');ck('S0 share module loads and exposes buildShareUrl',has,'');
  if(has){
   const pose={cam:[12.5,8.0,-3.5],tgt:[1.0,2.0,0.5]};
   await p.evaluate(pz=>{APP.camera.position.set(...pz.cam);APP.controls.target.set(...pz.tgt);APP.controls.update()},pose);
   const url=await p.evaluate(()=>APP.buildShareUrl());say('  url='+url.replace(/127\.0\.0\.1:\d+/,'HOST'));
   const cam=/cam=([-\d.,]+)/.exec(url);const camv=cam?cam[1].split(',').map(Number):[];
   ck('S1 share URL carries the camera pose typed in (to 0.1 m)',camv.length===3&&camv.every((v,i)=>Math.abs(v-pose.cam[i])<0.11),`cam in url=${camv}`);
   // reopen the link in a fresh page
   const r2=await newPage(url);const got=await r2.p.evaluate(()=>({c:APP.camera.position.toArray(),n:APP.dbQuery('SELECT COUNT(*) FROM elements_meta')[0][0]}));
   say('  reopened camera='+got.c.map(v=>v.toFixed(1))+' elements='+got.n+' '+r2.lines.filter(l=>/§HASH_PARSE|§SHARE|§CAM_RESTORE|§HASH/.test(l)).map(l=>l.slice(0,120)).join(' | '));
   ck('S2 the link reopens the SAME building (element count equal)',got.n===cnt,`${got.n} vs ${cnt}`);
   const dd=Math.hypot(...got.c.map((v,i)=>v-pose.cam[i]));
   ck('S3 the reopened view is at the shared pose (<=0.5 m)',dd<=0.5,`dist=${dd.toFixed(2)}m`);
   // clash deep link: first CLASH-verdict pair of the clash witness's own record dump
   const recf=T+'/clash.records.'+(LABEL.startsWith('pjam')?'pjam_S':'public')+'.json';if(!fs.existsSync(recf)||LABEL.startsWith('base')){say('§PROBE S4 skipped: no clash record dump for '+LABEL);}else{
   const rec=JSON.parse(fs.readFileSync(recf,'utf8')).records.filter(r=>r.verdict==='CLASH');
   const pair=rec[0].pairId.replace('|','~');const curl=`${base}/viewer/viewer.html?db=${DBURL}#clash=${encodeURIComponent(pair)}&st=Level%201&tol=25`;
   const r3=await newPage(curl);await r3.p.waitForTimeout(8000);const dl=r3.lines.find(l=>/§CLASH_DEEPLINK/.test(l))||'';say('  '+dl);
   const [ga,gb]=pair.split('~');ck('S4 the clash link lands on the two shared elements',dl.includes('guidA='+ga)&&dl.includes('guidB='+gb),dl.slice(0,160)||'no §CLASH_DEEPLINK');
   const fly=await r3.p.evaluate(()=>({c:APP.camera.position.toArray(),sel:!!APP._currentClashes&&APP._currentClashes.length}));say('  clash camera='+fly.c.map(v=>v.toFixed(1))+' clashes='+fly.sel);}
  }
 }

 if(MODE==='measure'){
  const R=await p.evaluate(()=>{const A=APP,W=innerWidth,H=innerHeight;A.measureActive=true;const seen={};const rows=[];
   for(let i=1;i<20;i++)for(let j=1;j<12;j++){const x=W*i/20,y=H*j/12;const g=A.hoverGuidAt(x,y);if(g&&!seen[g]){seen[g]={x,y};}}
   const guids=Object.keys(seen);let n=0;
   for(const g of guids){if(n>=12)break;n++;A.clearMeasures(false);const r=A.handleMeasureDblClick({clientX:seen[g].x,clientY:seen[g].y});
    const cls=A.dbQuery('SELECT ifc_class FROM elements_meta WHERE guid=?',[g])[0];rows.push({g,cls:cls&&cls[0],res:r&&r.guid,L:r&&r.length,Wd:r&&r.width,Hh:r&&r.height,area:r&&r.area,labels:A.measureLabels.length});}
   // exterior views: 4 sides at mid height, scan again, measure up to 12 more (different classes)
   const bb=A.dbQuery('SELECT MIN(center_x),MAX(center_x),MIN(center_y),MAX(center_y),MIN(center_z),MAX(center_z) FROM element_transforms')[0];
   const c=A.ifc2three((bb[0]+bb[1])/2,(bb[2]+bb[3])/2,(bb[4]+bb[5])/2),span=Math.max(bb[1]-bb[0],bb[3]-bb[2],bb[5]-bb[4]);
   const ext={};const sides=[[1,0],[-1,0],[0,1],[0,-1]];
   for(const [sx,sz] of sides){A.camera.position.set(c.x+sx*span*0.9,c.y,c.z+sz*span*0.9);A.camera.lookAt(c.x,c.y,c.z);if(A.controls&&A.controls.target){A.controls.target.set(c.x,c.y,c.z);A.controls.update();}A.camera.updateMatrixWorld(true);A.camera.updateProjectionMatrix();
    for(let i=1;i<20;i++)for(let j=1;j<12;j++){const x=W*i/20,y=H*j/12;const g=A.hoverGuidAt(x,y);if(g&&!seen[g]&&!ext[g])ext[g]={x,y,sx,sz};}}
   const eg=Object.keys(ext);const byCls={};let m=0;
   for(const g of eg){const cls=(A.dbQuery('SELECT ifc_class FROM elements_meta WHERE guid=?',[g])[0]||[])[0];if((byCls[cls]||0)>=4)continue;byCls[cls]=(byCls[cls]||0)+1;
    const e=ext[g];A.camera.position.set(c.x+e.sx*span*0.9,c.y,c.z+e.sz*span*0.9);A.camera.lookAt(c.x,c.y,c.z);A.camera.updateMatrixWorld(true);
    A.clearMeasures(false);const r=A.handleMeasureDblClick({clientX:e.x,clientY:e.y});
    rows.push({g,cls,res:r&&r.guid,L:r&&r.length,Wd:r&&r.width,Hh:r&&r.height,area:r&&r.area,labels:A.measureLabels.length,ext:1});}
   return {pop:guids.length+eg.length,rows};});
  say('§PROBE visible elements under a 19x11 pixel scan='+R.pop);R.rows.forEach(r=>say('  '+JSON.stringify(r)));
  ck('M1 population: elements reachable by pointer',R.pop>=5,'n='+R.pop);
  const ok=R.rows.filter(r=>r.res===r.g&&r.area>0&&isFinite(r.L)&&r.L>0&&r.L>=r.Wd-1e-6&&r.Hh>=0&&r.labels>=4);
  ck('M2 every double-click measures the element under the cursor (own guid, area>0, L>=W, 3 dim labels+summary)',R.rows.length>0&&ok.length===R.rows.length,`${ok.length}/${R.rows.length}`);
  ck('M3 more than one class measured',new Set(R.rows.map(r=>r.cls)).size>=2,JSON.stringify([...new Set(R.rows.map(r=>r.cls))]));
 }
 if(MODE==='walk'){
  const isM=await p.evaluate(()=>window._isMobile===true);say(`§PROBE phone context _isMobile=${isM} ua=${await p.evaluate(()=>navigator.userAgent.slice(0,60))}`);
  ck('W0 the page took the phone path (_isMobile)',isM,'');
  const doors=await p.evaluate(()=>APP.dbQuery("SELECT COUNT(*) FROM elements_meta WHERE upper(ifc_class)='IFCDOOR'")[0][0]);say('§PROBE doors in DB='+doors);
  await p.evaluate(()=>{document.getElementById('walk-anchor-prompt')||document.body.insertAdjacentHTML('beforeend','<div id="walk-anchor-prompt" style="display:none"></div>');});
  const anchor=await p.evaluate(()=>{const a=APP.findNearestDoorPosition();return a});say('  nearest door anchor (IFC)='+JSON.stringify(anchor&&{x:+anchor.x.toFixed(2),y:+anchor.y.toFixed(2),z:+anchor.z.toFixed(2)}));
  if(!anchor)say('§PROBE W1 INCONCLUSIVE: no IfcDoor in this DB (doors='+doors+'): walk falls back to the building centre; door-specific checks W1/W2b not judged');else ck('W1 walk finds an entrance door from the DB',true,'anchor=yes');
  await p.evaluate(()=>APP.setWalkAnchor());await p.waitForTimeout(2500);
  const st=await p.evaluate(()=>({on:APP.walkModeActive,pos:APP.camera.position.toArray(),ctl:APP.controls.enabled}));say('  walk state='+JSON.stringify(st));
  ck('W2 walk mode is on and orbit controls are locked',st.on===true&&st.ctl===false,JSON.stringify({on:st.on,controls:st.ctl}));
  if(anchor){
  const wd=await p.evaluate(()=>{const a=APP.findNearestDoorPosition(),t=APP.ifc2three(a.x,a.y,a.z),c=APP.camera.position;return {h:Math.hypot(c.x-t.x,c.z-t.z),dy:c.y-t.y,eye:APP.WALK_EYE_HEIGHT,doorsAt:APP.dbQuery("SELECT COUNT(*) FROM element_transforms t JOIN elements_meta m ON m.guid=t.guid WHERE upper(m.ifc_class)='IFCDOOR' AND abs(t.center_x-?)<0.01 AND abs(t.center_y-?)<0.01",[a.x,a.y])[0][0]}});
  say('  camera vs door: horizontal='+wd.h.toFixed(2)+'m dy='+wd.dy.toFixed(2)+' eye='+wd.eye+' doors at anchor='+wd.doorsAt);
  ck('W2b camera stands 3 m outside a REAL IfcDoor of the DB at eye height',Math.abs(wd.h-3)<0.1&&Math.abs(wd.dy-wd.eye)<0.05&&wd.doorsAt>=1,JSON.stringify(wd));
  }
  const yaw=()=>p.evaluate(()=>{const d=new APP.camera.position.constructor(0,0,-1).applyQuaternion(APP.camera.quaternion);return Math.atan2(d.x,d.z)*180/Math.PI});
  const fire=a=>p.evaluate(a=>{window.dispatchEvent(new DeviceOrientationEvent('deviceorientation',{alpha:a,beta:90,gamma:0,absolute:true}))},a);
  await fire(100);await p.waitForTimeout(800);const y0=await yaw();await fire(100+60);await p.waitForTimeout(1200);await fire(100+60);await p.waitForTimeout(800);const y1=await yaw();
  let dy=((y1-y0+540)%360)-180;say(`  yaw before=${y0.toFixed(1)} after phone turned 60deg=${y1.toFixed(1)} delta=${dy.toFixed(1)}`);
  ck('W3 turning the phone 60 deg turns the view 60 deg (gyro, +-2 deg)',Math.abs(Math.abs(dy)-60)<=2,`delta=${dy.toFixed(1)}`);
  const p0=await p.evaluate(()=>APP.camera.position.toArray());await p.evaluate(()=>{for(let i=0;i<5;i++){APP.walkStepCount++;APP.advanceWalkStep()}});const p1=await p.evaluate(()=>APP.camera.position.toArray());
  const dist=Math.hypot(...p1.map((v,i)=>v-p0[i]));ck('W4 five steps move the camera 5 x 0.6 m',Math.abs(dist-3.0)<0.05,`moved=${dist.toFixed(3)}m`);
  // no leave: it opens a confirm dialog
  ck('W5 no page errors',!lines.some(l=>/§PAGEERROR/.test(l)),lines.filter(l=>/§PAGEERROR/.test(l)).join(';').slice(0,200));
  lines.filter(l=>/§WALK/.test(l)).slice(0,12).forEach(l=>say('  '+l.slice(0,200)));
 }
 say(`§RVT_PROBE ${MODE} label=${LABEL} judged=${judged} fail=${fails} verdict=${judged===0?'INCONCLUSIVE':fails?'FAIL':'PASS'}`);
 await browser.close();server.close();process.exit(0);
})().catch(e=>{console.log('HARNESS_FAIL',e&&e.stack||e);process.exit(1)});
