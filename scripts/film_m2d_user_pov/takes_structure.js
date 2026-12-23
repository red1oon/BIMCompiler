// ⚠ DO NOT REMOVE — film M2D user POV: the takes on the Structure model (private; the names-only copy made by mk_db.py). Each take opens the page afresh and can be re-shot alone.
// usage: node takes_structure.js <S1|S2|S3|S4|S5|S6|S7> ...   READ each take's take.log and the §TAKE lines.
'use strict';
const L = require('./lib.js'), DB = process.env.SDB || process.env.HOME + '/.cache/film_m2d/Structure.db';
const start = n => L.open(n, { db: DB, url: '/buildings/Structure.db' });
const closer = n => L.open(n, { db: DB, url: '/buildings/Structure.db', vw: 800, vh: 380, dsf: 2.4 });
const hold = async (K, n) => { for (let i = 0; i < n; i++) await K.shot(); };
const cap = K => K.waitLog(/§PLAN_OUTLINE_DRAWN/, 300000);   // the plan with its outlines below the cut: they follow the first drawing by some seconds (that wait is cut)
const near = async K => { for (let i = 0; i < 10; i++) { await K.pg.mouse.wheel(0, -120); await K.settle(); } await K.pg.waitForTimeout(1200); };   // before the first frame: the user has come closer to the model
const plan = async K => { K.from(); await K.pg.keyboard.press('2'); await K.waitLog(/§PANEL_FOCUS id=grid/, 120000); await K.pg.waitForTimeout(700); await K.pg.keyboard.press('g'); await K.waitLog(/§LISTNAV_TYPEAHEAD buf="g" matches/, 60000); await K.pg.waitForTimeout(700); await K.pg.keyboard.press('Enter'); await cap(K); await K.pg.waitForTimeout(900); };
const fold = K => K.pg.evaluate(() => { const b = document.querySelector('#grid-overlay-panel b').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; });
// slide the picture until the bay between axes a and b, `at` of the way along, is in the middle: a long stroke, then a short one measured after the first has come to rest (the page's own glide)
const bring = async (K, a, b, at, first) => { for (const [k, n] of first ? [[0.72, 34], [0.8, 16]] : [[0.8, 14]]) { const c = await K.wing(a, b, at), w = K.T.vw, h = K.T.vh, dx = w / 2 - c[0], dy = h / 2 - c[1]; if (Math.hypot(dx, dy) < 12) return; const q = [Math.min(w - 90, Math.max(290, w / 2 - dx / 2)), Math.min(h - 90, Math.max(60, h / 2 - dy / 2))]; await K.glide(q[0], q[1], 10); await K.drag(dx * k, dy * k, n, 'right'); await hold(K, 9); } };
const TAKES = {
  // 3D only: turn the model
  async S1() { const K = await start('S1'); await near(K); K.mark('orbit'); await K.drag(-330, -40, 130); await K.glide(760, 420, 14); await K.drag(250, 60, 110); await hold(K, 10); await K.done(); },
  // key 2: the author's grid under the building
  async S2() { const K = await start('S2'); await near(K); await hold(K, 14); K.from(); await K.key('2', '2'); await K.waitLog(/§LISTNAV_WIRE panel=grid/, 60000); await K.pg.waitForTimeout(500); K.mark('grid'); await hold(K, 14); await K.drag(-240, 70, 150); await hold(K, 6); await K.done(); },
  // type g, return: the ground floor plan
  async S3() { const K = await start('S3'); await near(K); await K.pg.keyboard.press('2'); await K.pg.waitForTimeout(1500); await hold(K, 12); K.from(); await K.key('g', 'G'); await K.pg.waitForTimeout(150); await hold(K, 16); await K.key('Enter', 'return', 'return'); await cap(K); await K.pg.waitForTimeout(700); K.mark('plan'); await hold(K, 26);
    const p = await fold(K); await K.glide(p[0], p[1], 18); await K.click('fold the list'); await K.pg.waitForTimeout(400); await hold(K, 3); K.mark('clean'); await K.glide(690, 330, 18); await K.wheel(-150, 70); await hold(K, 6); await K.done(); },
  // the distance between two axes: the list's own row, clicked; the page lights the pair (the figure on the drawing itself stays too small to film: it is a fixed share of the window)
  async S4() { const K = await L.open('S4', { db: DB, url: '/buildings/Structure.db', vw: 1000, vh: 475, dsf: 1.92 }); await plan(K); await hold(K, 14); const row = '#grid-overlay-panel .grid-row[data-label][data-row="cc"]';
    await K.pg.evaluate(() => { const r = Array.from(document.querySelectorAll('#grid-overlay-panel .grid-row')).find(e => /^C1.C2/.test(e.textContent.trim())); r.setAttribute('data-row', 'cc'); });
    const b = await K.pg.evaluate(() => { const r = document.getElementById('grid-panel-body').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height * 0.8]; }); await K.glide(b[0], b[1], 14); K.ev('wheel', 'down the list');
    for (let i = 0; i < 60; i++) { const v = await K.pg.evaluate(q => { const r = document.querySelector(q).getBoundingClientRect(), p = document.getElementById('grid-panel-body').getBoundingClientRect(); return r.bottom - p.bottom + 26; }, row); if (v <= 0) break; await K.pg.mouse.wheel(0, Math.min(24, v)); await K.pg.waitForTimeout(60); await K.shot(); }
    const p = await K.pg.evaluate(q => { const r = document.querySelector(q).getBoundingClientRect(); return [r.x + r.width * 0.55, r.y + r.height / 2]; }, row); await K.glide(p[0], p[1], 10); K.mark('row'); console.log('§TAKE_ROW ' + await K.pg.evaluate(q => document.querySelector(q).textContent, row)); await hold(K, 4);
    K.from(); await K.click('C1–C2'); await K.shot(); await K.shot(); await K.pg.waitForTimeout(200); for (let i = 0; i < 24; i++) await K.shot(); K.mark('lit'); await hold(K, 12); await K.done(); },
  // the hall's corner: what is cut is solid, the beams say their size
  async S5() { const K = await closer('S5'); await plan(K); const p = await fold(K); await K.pg.mouse.click(p[0], p[1]); await K.pg.waitForTimeout(500); await hold(K, 6);
    await bring(K, 'B3', 'B4', 0.3, true); await K.wheel(-1700, 46); await bring(K, 'B3', 'B4', 0.3); await K.wheel(-1300, 40); K.mark('close'); await hold(K, 6); await K.drag(-40, -190, 80, 'right'); await hold(K, 8); await K.done(); },
  // the other plans, by the keyboard
  async S6() { const K = await start('S6'); await plan(K); await hold(K, 10);
    const go = async (keys, m) => { for (const k of keys) { await K.key(k, k === 'ArrowUp' ? '↑' : '↓'); await K.pg.waitForTimeout(80); await hold(K, 5); } K.from(); await K.key('Enter', 'return', 'return'); await cap(K); await K.pg.waitForTimeout(700); K.mark(m); await hold(K, 52); };
    await go(['ArrowUp'], 'basement'); await go(['ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowDown'], 'level1'); await go(['ArrowDown'], 'roof'); await K.done(); },
  // from the side: the front elevation, its levels named with their heights
  async S8() { const K = await start('S8'); await plan(K); await hold(K, 8); const p = await K.at('#grid-overlay-panel .grid-view-btn[data-view="c:front"]'); await K.glide(p[0], p[1], 14); K.from(); await K.click('Front'); await K.waitLog(/§PLAN_CAPTION view=c:front/, 120000); await K.pg.waitForTimeout(900); K.mark('front'); await hold(K, 40); await K.done(); },
  // the clean opening view for the ALTERNATE cut (the author's linework beside ours); prints where two model points fall on the picture
  async S7() { const K = await start('S7'); await plan(K); const p = await fold(K); await K.pg.mouse.click(p[0], p[1]); await K.pg.waitForTimeout(500); K.mark('plan'); await hold(K, 3); K.T.map = { p0: await K.px(0, 0, 1.2), p1: await K.px(10, 10, 1.2) }; console.log('§TAKE_MAP ' + JSON.stringify(K.T.map)); await K.done(); }
};
(async () => { for (const t of process.argv.slice(2)) await TAKES[t](); })().catch(e => { console.error('§TAKE_FAIL ' + (e && e.stack || e)); process.exit(1); });
