// ⚠ DO NOT REMOVE — film Part IV probe (build-time finding, not a take): at 1920×1080, does the §S10 cost ledger (#s10-ledger, fixed left 252 / bottom 92) cover the
// dimension fields after the first edit on an opened building, and does collapsing the Outliner (#ol-collapse, a user's own click) clear them? Read the log.
'use strict';
const path = require('path'); const C = require('./take_common');
(async () => { const S = await C.serve(process.env.OO), base = 'http://127.0.0.1:' + S.port, br = await C.launch({}), R = await C.rig(br, base, process.argv[2], 'P'), pg = R.pg, K = C.kit(R);
  await C.openResident(R, base, 'Duplex', Date.now());
  const probe = async (tag) => { const r = await pg.evaluate(() => { const L = document.getElementById('s10-ledger'), lr = L && L.style.display !== 'none' ? L.getBoundingClientRect() : null, out = {};
      for (const id of ['dim-param', 'dim-wall-t', 'dim-wall-h', 'dim-level', 'dim-level-set', 'dim-slab-t', 'dim-type']) { const e = document.getElementById(id); if (!e || !e.offsetParent) { out[id] = 'hidden'; continue; } const b = e.getBoundingClientRect(), h = document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2); out[id] = [Math.round(b.x), Math.round(b.y), Math.round(b.width), h === e ? 'free' : (h ? h.id || h.tagName : 'null')]; }
      return { ledger: lr && [Math.round(lr.x), Math.round(lr.y), Math.round(lr.width), Math.round(lr.height)], fields: out }; }); console.log('§PROBE ' + tag + ' ' + JSON.stringify(r)); };
  const f = await pg.evaluate(() => { const o = window.Bonsai.oplog._geomOps().find(x => x.op_type === 'GEOM_INSERT' && x.parameters && x.parameters.ifc_class === 'IfcFurnishingElement'); return o && o.id; });
  await K.select(f); await probe('before-edit selected');
  await K.toolOn('wall'); await probe('before-edit wall-tool'); await K.toolOff();
  await K.select(f); const e = await K.typed('probe', '#dim-param', 'w=1.2', /^§PARAM commit |^§PARAM-REFUSE /); console.log('§PROBE edit ' + (e.line || '(none)').slice(0, 120)); await R.hold(1500); await probe('after-edit selected');
  await K.toolOn('wall'); await probe('after-edit wall-tool'); await K.toolOff();
  await pg.click('#ol-collapse'); await R.hold(600); await K.select(f); await probe('collapsed selected'); await K.toolOn('wall'); await probe('collapsed wall-tool');
  await br.close(); await S.close(); process.exit(0); })().catch(e => { console.log('§PROBE crash ' + e); process.exit(1); });
