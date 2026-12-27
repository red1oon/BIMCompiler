// ⚠ DO NOT REMOVE — film "Modeller, first steps" (prompts/FILM_GUIDE_SCRIPTS.md §1): the one take, on the LIVE Modeller and the LIVE ERP, then the live guide page. Every step prints §TAKE_STEP with what the
// app itself reports and PASS / FAIL; the film's numbers are written to facts.json from those reports. Read the log after every run; the exit code is not evidence.
const fs = require('fs');
const { launch, rig, sleep, LIVE, helpers, VW, VH } = require('./lib');
const OUT = process.argv[2], GUIDE = 'https://red1oon.github.io/BIMCompiler/ModellerFirstSteps/', WALL = 82;   // #82 = the long low (foundation) wall the guide's Part 1 picks
(async () => {
  const br = await launch(); const R = await rig(br, LIVE, OUT, 'main'); let pg = R.pg; const F = {}, hand = [], rects = {}; let fail = 0;
  const ok = (name, pass, d) => { if (!pass) fail++; console.log('§TAKE_STEP ' + name + ' ' + d + ' => ' + (pass ? 'PASS' : 'FAIL')); };
  const H = (kind, label) => hand.push({ t: Date.now() / 1000, kind, label });   // exactly what the hand did, at the moment it did it: the film's top strip draws from this list only
  const rect = (p, sel) => p.evaluate(s => { const e = document.querySelector(s); if (!e) return null; const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; }, sel);
  const stat = () => pg.evaluate(() => document.getElementById('stat').textContent);
  const ops = () => pg.evaluate(() => ({ len: window.Bonsai.oplog._geomOps().length, last: window.Bonsai.oplog._geomOps().slice(-1)[0] }));
  const pick = f => pg.evaluate(f => window.__e2e.clickPointFor(f, p => document.elementFromPoint(p[0], p[1]) === window.A.renderer.domElement), f);
  const centre = () => pg.evaluate(f => window.__e2e.centre(f), WALL);
  const click = async (x, y, ms, label) => { await R.glide(x, y, ms || 700); await R.hold(120); H('click', label || 'click'); await R.press(); };
  const clickSel = async (sel, ms) => { const r = await rect(pg, sel); await click(r[0] + r[2] / 2, r[1] + r[3] / 2, ms); };
  const textOf = sel => pg.evaluate(s => { const e = document.querySelector(s); return e && e.style.display !== 'none' ? e.textContent : null; }, sel);
  const waitFor = async (fn, ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await fn()) return true; await R.hold(200); } return false; };

  await pg.goto(LIVE + '/modeller/modeller.html', { waitUntil: 'load', timeout: 180000 });
  await pg.waitForFunction('window.__sceneReady===true && !!window.Bonsai', { timeout: 180000 }); await sleep(5000);   // the locale toast fades
  await pg.mouse.move(800, 420); R.cur = [800, 420];
  await R.startRec(); await R.mark('empty'); await R.hold(5500);
  await R.mark('open'); await clickSel('#b-open', 1100); await R.hold(1300); await R.mark('panel');
  await clickSel('#m-open-panel .mo-row[data-key="Duplex"]', 800); await R.mark('loading');
  await pg.waitForFunction(() => window.Bonsai.group().children.filter(o => o.isMesh).length >= 196, { timeout: 120000, polling: 200 }); await R.hold(6000); await R.mark('loaded'); await R.hold(1200);
  const meshes = await pg.evaluate(() => window.Bonsai.group().children.filter(o => o.isMesh && o.userData.featureId != null).length); ok('open', meshes >= 196, 'elements=' + meshes + ' outliner="' + await pg.evaluate(() => (document.body.innerText.match(/\d+ features/) || [''])[0]) + '"'); F.elements = meshes;
  await R.mark('fit'); await clickSel('#b-fit', 800); await R.hold(2500); await R.mark('fitted');
  await helpers(pg);

  let pt = await pick(WALL); await R.mark('select'); await click(pt[0], pt[1], 1100); await R.hold(2200); await R.mark('selected');
  const sel = await pg.evaluate(() => [...window.Bonsai._selSet]); ok('select', sel.length === 1 && sel[0] === WALL, 'selected=' + JSON.stringify(sel) + ' stat="' + await stat() + '"');
  await R.mark('move_on'); await clickSel('#b-move', 900); await R.hold(1500); await R.mark('gizmo');
  const giz = () => pg.evaluate(() => { const g = window.A.scene.getObjectByName('MoveGizmo'), h = {}; g.traverse(o => { if (o.userData && o.userData.moveAxis && o.geometry) { const k = o.userData.moveAxis; if (!h[k]) h[k] = o.getWorldPosition(new window.THREE.Vector3()).toArray(); } }); return { c: g.getWorldPosition(new window.THREE.Vector3()).toArray(), h }; });
  const proj = p => pg.evaluate(p => window.__e2e.proj(p[0], p[1], p[2]), p);
  const drag = async (from, dir, dist, ms) => { const a = await proj(from), b = await proj([0, 1, 2].map(k => from[k] + dir[k] * dist)); await R.glide(a[0], a[1], 800); await R.hold(200); H('drag', 'press and drag'); await pg.mouse.down(); await R.hold(120); await R.glide(b[0], b[1], ms || 1500); await R.hold(500); await pg.mouse.up(); H('drag', 'let go'); };
  const c0 = await centre(), n0 = (await ops()).len; let G = await giz();
  await R.mark('drag'); await drag(G.h.x, [1, 0, 0], 1.5); await waitFor(async () => (await ops()).len > n0 && Math.abs((await centre())[0] - c0[0]) > 0.5, 20000); await R.hold(1800); await R.mark('moved');
  const mv = (await ops()).last, st1 = await stat(); F.move_dx = mv.parameters.dx; ok('move', mv.op_type === 'GEOM_MOVE' && Math.abs(mv.parameters.dx - 1.5) < 0.1, 'op=' + mv.op_type + ' dx=' + mv.parameters.dx + ' stat="' + st1 + '"');
  await R.mark('undo'); await R.hold(600); H('key', 'Ctrl+Z'); await R.chord('z'); await waitFor(async () => Math.abs((await centre())[0] - c0[0]) < 1e-3, 20000); await R.hold(3200); await R.mark('undone');
  const c1 = await centre(), res = Math.hypot(...c1.map((v, i) => v - c0[i])); ok('undo', res < 1e-3, 'residual_m=' + res.toExponential(2) + ' stat="' + await stat() + '"');
  R.keys.push({ t: Date.now() / 1000, k: 'r', take: 'main' }); H('key', 'Esc'); await pg.keyboard.press('Escape'); await R.hold(900);
  await R.mark('save'); const s0 = R.slog.length; await clickSel('#b-save', 1100); await waitFor(async () => /Saved/.test(await stat()), 60000); rects.stat = await rect(pg, '#stat'); await R.hold(3600); await R.mark('saved');
  const gate = R.slog.slice(s0).find(l => /^§SAVE_GATE/.test(l)), snap = R.slog.slice(s0).find(l => /^§SAVE_SNAPSHOT/.test(l)); F.save_stat = await stat();
  ok('save', /red=0 orange=0/.test(gate || '') && +((snap || '').match(/bytes=(\d+)/) || [])[1] > 0, '"' + gate + '" "' + snap + '" stat="' + F.save_stat + '"');

  await R.mark('move2'); await clickSel('#b-move', 900); await R.hold(1500); G = await giz();
  const od = G.h.scaleY.map((v, i) => v - G.c[i]), L = Math.hypot(...od); await R.mark('stretch'); await drag(G.h.scaleY, od.map(v => v / L), 0.25 * 17.383, 1800);
  await waitFor(async () => (await ops()).last.op_type === 'GEOM_SCALE', 20000); await R.hold(2600); await R.mark('stretched');
  const sc = (await ops()).last; ok('stretch', sc.op_type === 'GEOM_SCALE' && Math.abs(sc.parameters.fy - 1.25) < 1e-6, 'op=' + sc.op_type + ' fy=' + sc.parameters.fy + ' stat="' + await stat() + '"');
  R.keys.push({ t: Date.now() / 1000, k: 'r', take: 'main' }); H('key', 'Esc'); await pg.keyboard.press('Escape'); await R.hold(900);
  pt = await pick(WALL); await R.mark('hover'); await R.glide(pt[0], pt[1], 1100); await waitFor(async () => !!(await textOf('#s8-delta-label')), 30000); await R.hold(600);
  rects.label = await rect(pg, '#s8-delta-label'); await R.mark('hover_on'); const lab = await textOf('#s8-delta-label'); await R.hold(8000); await R.mark('hover_end');
  const m = (lab || '').match(/M2 ([\d.]+)→([\d.]+) · material \+(\d+) .*rate (\d+)\/M2/) || []; F.hover = lab; F.area0 = +m[1]; F.area1 = +m[2]; F.material = +m[3]; F.rate = +m[4];
  ok('hover', !!m[0] && F.material === Math.round(F.area1 * F.rate) - Math.round(F.area0 * F.rate), 'label="' + lab + '" recomputed=' + (Math.round(F.area1 * F.rate) - Math.round(F.area0 * F.rate)));

  const eb = await rect(pg, '#s9-erp-btn') ; if (!eb || !eb[2]) await click(pt[0], pt[1], 400);
  await R.mark('erp'); await clickSel('#s9-erp-btn', 1100); await R.mark('erp_wait'); await pg.waitForFunction(() => document.getElementById('s9-state'), { timeout: 180000 }); await R.hold(400); rects.panel0 = await rect(pg, '#s9-panel'); await R.mark('panel_up'); await R.hold(3000);
  const p0 = await textOf('#s9-panel'); ok('panel', /Not generated yet/.test(p0), '"' + p0 + '"');
  await R.mark('gen'); await clickSel('#s9-generate', 900); await R.mark('gen_wait'); await pg.waitForFunction(() => document.getElementById('s9-open'), { timeout: 120000 }); await R.hold(400); rects.panel1 = await rect(pg, '#s9-panel'); await R.mark('generated'); await R.hold(4200);
  const p1 = await textOf('#s9-panel'); F.panel = p1; F.planned = +((p1.match(/planned USD ([\d,.]+)/) || [])[1] || '0').replace(/,/g, ''); F.project = +(p1.match(/\(#(\d+)\)/) || [])[1];
  const store = await pg.evaluate(async () => { const st = await window.ProjOrderState.openStore(window.SQL, () => Promise.reject(new Error('no seed'))); const r = st.db.exec('SELECT PlannedQty,PlannedPrice,PlannedAmt,C_ProjectPhase_ID FROM C_ProjectLine WHERE C_Project_ID=990001'); return r.length ? r[0].values : []; });
  ok('generate', F.project === 990001 && store.length === 1 && Math.abs(F.planned - store[0][0] * store[0][1]) < 0.01, 'project=' + F.project + ' planned=' + F.planned + ' store_lines=' + JSON.stringify(store) + ' panel="' + p1 + '"');

  const mainPg = pg, created = new Promise(res => br.once('targetcreated', res)); await R.mark('openerp'); await clickSel('#s9-open', 900);
  const tg = await Promise.race([created, sleep(20000).then(() => null)]); const ep = tg && await tg.page(); if (!ep) { ok('erp_tab', false, 'no tab'); } else {
    await R.stopRec(); await ep.setViewport({ width: VW, height: VH, deviceScaleFactor: 1 }); await ep.bringToFront();
    const elog = []; ep.on('console', x => { if (/^§/.test(x.text())) elog.push(x.text()); }); ep.on('pageerror', e => R.errs.push('ERP ' + String(e).slice(0, 200)));
    const M = ep.mouse, mv0 = M.move.bind(M), dn = M.down.bind(M), up = M.up.bind(M); let at = [R.cur[0], R.cur[1]]; const lg = k => R.mouse.push([Date.now() / 1000, at[0], at[1], k]);
    M.move = (x, y, o) => { at = [x, y]; lg('m'); return mv0(x, y, o); }; M.down = o => { lg('d'); return dn(o); }; M.up = o => { lg('u'); return up(o); };
    pg = ep; R.pg = ep; R.cdp = null;
    const eclick = async (t) => { const h = await ep.evaluateHandle(t => [...document.querySelectorAll('button,div,li,a,span')].filter(e => e.offsetParent !== null && (e.textContent.trim() === t || (t.length > 3 && e.textContent.trim().slice(1) === t))).pop(), t); const r = await h.asElement().evaluate(e => { const q = e.getBoundingClientRect(); return [q.x + q.width / 2, q.y + q.height / 2]; }); await click(r[0], r[1], 900); };
    await ep.waitForFunction(() => /SELECT A USER/i.test(document.body.innerText), { timeout: 180000, polling: 300 }); await R.startRec(); await R.mark('login'); await R.hold(2200);
    await eclick('GardenAdmin'); await ep.waitForFunction(() => /Select Role/.test(document.body.innerText), { timeout: 60000, polling: 300 }); await R.mark('role'); await R.hold(1500);
    await eclick('OK'); await R.mark('rec_wait'); await waitFor(async () => elog.some(l => /§IDEMPIERE-DEEPLINK record=990001 landed/.test(l)), 120000); await R.hold(1200); await R.mark('record'); await R.hold(6000); await R.mark('record_end');
    const name = await ep.evaluate(() => [...document.querySelectorAll('input')].map(i => i.value).filter(v => /^BIM:/.test(v))[0] || null); F.record = name;
    ok('erp_record', !!name && elog.some(l => /§IDEMPIERE-DEEPLINK record=990001 landed/.test(l)), 'name="' + name + '" line="' + elog.find(l => /DETAILPANE window/.test(l)) + '"');
    await R.stopRec();
  }
  const gp = await br.newPage(); await gp.setViewport({ width: VW, height: VH, deviceScaleFactor: 1 }); await gp.bringToFront();
  const resp = await gp.goto(GUIDE, { waitUntil: 'networkidle2', timeout: 120000 }); pg = gp; R.pg = gp; R.cdp = null;
  await sleep(1500); await R.startRec(); await R.mark('guide'); await R.hold(2600); await gp.evaluate(() => { const h = [...document.querySelectorAll('h3')].find(e => /Step 7/.test(e.textContent)); window.scrollTo({ top: h.getBoundingClientRect().top + scrollY - 80, behavior: 'smooth' }); }); await R.hold(3600); await R.mark('guide_end'); await R.stopRec();
  F.guide_http = resp.status(); ok('guide', resp.status() === 200 && /Modeller — First Steps/.test(await gp.title() + await gp.evaluate(() => document.body.innerText.slice(0, 400))), '§FILM_GUIDE url=' + GUIDE + ' http=' + resp.status());
  ok('page_errors', R.errs.length === 0, JSON.stringify(R.errs.slice(0, 5)));
  console.log('§TAKE_OUTSIDE ' + JSON.stringify(R.outside)); console.log('§TAKE_FAILED_REQ ' + JSON.stringify(R.failed.slice(0, 10)));
  R.save({ hand, rects, facts: F }); fs.writeFileSync(OUT + '/facts.json', JSON.stringify(F, null, 1));
  console.log('§TAKE_VERDICT ' + (fail ? 'FAIL ' + fail : 'PASS'));
  await br.close();
})().catch(e => { console.log('§TAKE_FAIL ' + e.stack); process.exit(1); });
