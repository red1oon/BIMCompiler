// ⚠ DO NOT REMOVE — film "Revit — The Long March" PART III (prompts/FILM_REVIT_LONG_MARCH.md PART III STORYBOARD v1, beats 7 + 14b): the census line on
// the progress card ("Duplex: N of M door designs, … accepted; round fittings refused") MEASURED here, never quoted from the spec. The rule is the shipped
// bim-ootb modeller/family_flex.js analyse(); the population = Duplex_extracted.db, one design per class + name (the first two ':' parts), as
// SPEC_PARAMETRIC_FAMILY §0 "Measured census" (all3 = all three axes pass, any = some, none = no axis). Read the log; the exit code is not evidence.
// usage: OO=<bim-ootb worktree> node census.js > logs/census.log
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const OO = process.env.OO; const FF = require(path.join(OO, 'modeller', 'family_flex.js'));
const DB = [path.join(OO, 'buildings', 'Duplex_extracted.db'), path.join(os.homedir(), 'bim-ootb', 'buildings', 'Duplex_extracted.db')].find(p => fs.existsSync(p));
const initSqlJs = require(path.join(os.homedir(), 'bim-compiler', 'node_modules', 'sql.js'));
const CLS = ['IfcDoor', 'IfcWindow', 'IfcFurnishingElement', 'IfcFlowFitting', 'IfcFlowController'];
(async () => {
  const SQL = await initSqlJs(), db = new SQL.Database(fs.readFileSync(DB));
  console.log('§FILM_CENSUS db=' + DB + ' rule=' + path.join(OO, 'modeller', 'family_flex.js'));
  const r = db.exec(`select m.ifc_class, m.element_name, g.vertices, g.faces from elements_meta m join element_instances i using(guid)
    join component_geometries g on g.geometry_hash = i.geometry_hash where m.ifc_class in (${CLS.map(c => "'" + c + "'").join(',')}) order by m.element_name`)[0];
  const seen = new Map();
  for (const [cls, name, vb, fb] of (r ? r.values : [])) {
    const key = cls + '|' + String(name).split(':').slice(0, 2).join(':'); if (seen.has(key)) continue;
    const v = new Float32Array(vb.buffer.slice(vb.byteOffset, vb.byteOffset + vb.byteLength)), f = new Uint32Array(fb.buffer.slice(fb.byteOffset, fb.byteOffset + fb.byteLength));
    const A = FF.analyse(v, f), ax = ['w', 'h', 'd'].map(k => !!A.axes[k].ok);
    seen.set(key, { cls, name: String(name).split(':').slice(0, 2).join(':'), all3: ax.every(Boolean), any: ax.some(Boolean), why: ['w', 'h', 'd'].map(k => k + ':' + (A.axes[k].ok ? 'ok' : A.axes[k].reason)).join(' ') });
  }
  const out = {};
  for (const c of CLS) {
    const L = [...seen.values()].filter(d => d.cls === c);
    out[c] = { designs: L.length, all3: L.filter(d => d.all3).length, some: L.filter(d => !d.all3 && d.any).length, none: L.filter(d => !d.any).length };
    for (const d of L) console.log('§FILM_CENSUS_DESIGN ' + c + ' "' + d.name + '" all3=' + d.all3 + ' ' + d.why);
  }
  console.log('§FILM_CENSUS ' + JSON.stringify(out));
})().catch(e => { console.log('§FILM_CENSUS crash ' + (e.stack || e)); process.exit(1); });
