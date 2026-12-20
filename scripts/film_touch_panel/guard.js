// ⚠ DO NOT REMOVE — film 10 (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 10; from film 9's guard.js): the guard. Every `says` value of narr.js is re-read HERE from the raw log it names (never from facts.json) and
// must equal what the voice holds; no digit and no number word in the voice that is not a `says` value; the real VS Code stills' §FILM_SHOT lines (the panel's own DOM) hold what the beats claim (writes only on onPointerUp, reads only on cascadeElements, nothing lit and a message on applyStrategy); the guide
// link answered 200 with its anchor. Planted control: the same judge on a copy of the narration with one number changed must FAIL. READ out/guard.log. Exit 1 on any FAIL.
'use strict';
const fs = require('fs'), path = require('path'), OUT = path.join(__dirname, 'out'), N = require('./narr.js');
const rd = f => fs.readFileSync(path.join(OUT, f), 'utf8'), last = (txt, re) => { const m = txt.split('\n').filter(l => re.test(l)).pop(); return m || ''; };
const vshots = {}; rd('shots_vsc.log').split('\n').forEach(l => { const m = /^§FILM_SHOT name=(\S+) (.*)$/.exec(l); if (m) vshots[m[1]] = JSON.parse(m[2]); });
const nrows = f => (/^(\d+) row\(s\)/.exec(last(rd(f), /^\d+ row\(s\)/)) || [])[1];
const RAW = {
  'outline.rows': () => nrows('cmd_outline.log'),
  'outline.writes_table': () => /\bW table element_transforms\b/.test(rd('cmd_outline_full.log')) ? 'Y' : 'N',
  'callsof.rows': () => nrows('cmd_callsof.log'),
  'callers.casc': () => nrows('cmd_callers_casc.log'),
  'callers.up_empty': () => nrows('cmd_callers_up.log') === '0' ? 'Y' : 'N',
  'wire.found': () => /^\d+:\s*canvas\.addEventListener\('pointerup', onPointerUp\)/m.test(rd('cmd_wire.log')) ? 'Y' : 'N',
  'model.tables': () => String(Object.keys(JSON.parse(rd('light_model.json')).tables).length),
  'model.classes': () => String(JSON.parse(rd('light_model.gen.json')).classes.length),
  'model.moves': () => (JSON.parse(rd('light_model.json')).tables.element_transforms || {}).effect === 'moves' ? 'Y' : 'N',
  'vsc.pick_same': () => String((vshots.o_pick || {}).rows) === nrows('cmd_outline.log') && (vshots.o_pick || {}).fn === 'onPointerUp' ? 'Y' : 'N',
  'vsc.palette': () => /Show what this function touches/.test((vshots.t_palette || {}).top_item || '') ? 'Y' : 'N',
  'panel.rows_same': () => String((vshots.t_up || {}).rows) === nrows('cmd_touches_up.log') && (vshots.t_up || {}).fn === 'onPointerUp' ? 'Y' : 'N',
  'panel.up.writes_only': () => { const u = vshots.t_up || {}; return u.litWrites > 0 && u.litReads === 0 && u.tableRows === 1 && /element_transforms W/.test((u.tableNames || []).join('|')) ? 'Y' : 'N'; },
  'panel.casc.tables': () => { const c = vshots.t_casc || {}; return c.fn === 'cascadeElements' && c.litReads > 0 && c.litWrites === 0 ? String(c.tableRows) : 'not reads-only'; },
  'panel.strat.steps': () => { const c = vshots.t_strat || {}; return c.fn === 'applyStrategy' && c.lit === 0 && /touches no table/.test(c.msg || '') ? String(c.steps) : 'something is lit or no message'; },
  'panel.up.off': () => { const u = vshots.t_up || {}, o = vshots.t_off || {}; return u.off === o.off && u.off + u.tableRows === u.rows ? String(u.off) : 'off + table rows != rows'; }
};
const NUMW = /\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand)\b/gi;
const ALLOWED = /\b(one step|one tile|one table|one command|This one|And one that|pick one|First|Second|Third)\b/gi;   // counting words that are not measurements
function judge(beats, sayLine) {
  let bad = 0, n = 0;
  for (const b of beats) {
    for (const [key, val, words] of b.says || []) { n++; const got = RAW[key] ? String(RAW[key]()) : 'NO-RESOLVER', ok = got === val && b.text.toLowerCase().includes(words.toLowerCase()); if (!ok) bad++; sayLine('§GUARD_FACT beat=' + b.id + ' key=' + key + ' voice=' + val + ' raw=' + got + ' words_in_text=' + (b.text.toLowerCase().includes(words.toLowerCase()) ? 'Y' : 'N') + ' ' + (ok ? 'OK' : 'FAIL')); }
    if (!b.text) continue;
    let rest = b.text; (b.says || []).forEach(s => { rest = rest.split(s[2]).join(' ').split(s[2].charAt(0).toUpperCase() + s[2].slice(1)).join(' '); }); rest = rest.replace(ALLOWED, ' ');
    const stray = (rest.match(/\d+/g) || []).concat(rest.match(NUMW) || []); if (stray.length) { bad++; sayLine('§GUARD_STRAY beat=' + b.id + ' numbers_not_backed=' + stray.join(',') + ' FAIL'); }
    const nums = (b.says || []).filter(s => /^\d+$/.test(s[1])).length; if (nums > 1) { bad++; sayLine('§GUARD_ONE_NUMBER beat=' + b.id + ' spoken_numbers=' + nums + ' FAIL (owner 2026-12-14: at most one per beat)'); }
  }
  return { bad, n };
}
const lines = [], say = l => { lines.push(l); console.log(l); };
const r = judge(N.beats, say);
const F = JSON.parse(rd('facts.json')), guideOk = F.guide.http === 200 && F.guide.anchor === 'Y'; say('§GUARD_GUIDE url=' + F.guide.url + ' http=' + F.guide.http + ' anchor=' + F.guide.anchor + ' ' + (guideOk ? 'OK' : 'FAIL'));
// planted control: one spoken number changed -> the judge must fail
const planted = JSON.parse(JSON.stringify(N.beats)); const pb = planted.find(b => b.id === 'c1'); pb.says[0][1] = String(+pb.says[0][1] + 1);
const pr = judge(planted, () => {}), red = pr.bad > 0; say('§GUARD_RED planted a changed number in c1: judge ' + (red ? 'FAILED it (good)' : 'PASSED it (the guard cannot fail)'));
const verdict = r.bad === 0 && guideOk && red && r.n >= 14 ? 'PASS' : 'FAIL';
say('§GUARD facts=' + r.n + ' bad=' + r.bad + ' guide=' + (guideOk ? 'Y' : 'N') + ' red=' + (red ? '1/1' : '0/1') + ' verdict=' + verdict);
process.exit(verdict === 'PASS' ? 0 : 1);
