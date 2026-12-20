// ⚠ DO NOT REMOVE — JASAD tutorial series (prompts/FILM_IMMERSIVE_SOFTWARE.md "# JASAD TUTORIAL SERIES"; from scripts/film_touch_panel/guard.js): the guard of episode EP. Every `says` value of the episode's beats is re-read HERE from the raw log it
// names (never from facts.json) by the episode's own resolvers and must equal what the voice holds; no digit and no number word in the voice that is not a `says` value; at most one spoken number per beat; the guide link answered 200 with its
// anchor. Planted control: the same judge on a copy of the narration with one number changed must FAIL. READ out/epNN/guard.log. Exit 1 on any FAIL.
'use strict';
const fs = require('fs'), path = require('path'), Cm = require('./common.js'), ep = Cm.ep, N = require('./narr.js');
const rd = f => Cm.rd(f), last = (txt, re) => txt.split('\n').filter(l => re.test(l)).pop() || '';
const vshots = {}; (() => { try { return Cm.rd('shots_vsc.log'); } catch (e) { return ''; } })().split('\n').forEach(l => { const m = /^§FILM_SHOT name=(\S+) (.*)$/.exec(l); if (m) vshots[m[1]] = JSON.parse(m[2]); });
const nrows = f => (/^(\d+) row\(s\)/.exec(last(rd(f), /^\d+ row\(s\)/)) || [])[1];
const RAW = ep.resolvers({ rd, last, nrows, vshots, shared: () => Cm.readJson('shared.json', Cm.SHARED) });
const NUMW = /\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand)\b/gi;
const ALLOWED = /\b(F12|one function|one step|one tile|one table|one command|one place|one line|This one|And one that|pick one|First|Second|Third|One dot|one dot|One command|One row|One place|Nothing is run)\b/gi;   // counting words that are not measurements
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
const say = l => console.log(l);
const r = judge(N.beats, say);
const F = Cm.readJson('facts.json'), guideOk = F.guide.http === 200 && F.guide.anchor === 'Y'; say('§GUARD_GUIDE url=' + F.guide.url + ' http=' + F.guide.http + ' anchor=' + F.guide.anchor + ' ' + (guideOk ? 'OK' : 'FAIL'));
const extra = ep.checks ? ep.checks({ vshots, rd, nrows, F }) : []; extra.forEach(x => say('§GUARD_CHECK ' + x.name + ' ' + (x.ok ? 'OK' : 'FAIL') + ' ' + (x.why || ''))); const extraBad = extra.filter(x => !x.ok).length;
// planted control: one spoken number changed -> the judge must fail
const planted = JSON.parse(JSON.stringify(N.beats)); const pb = planted.find(b => (b.says || []).some(s => /^\d+$/.test(s[1]))); let red = false;
if (pb) { const s = pb.says.find(x => /^\d+$/.test(x[1])); s[1] = String(+s[1] + 1); red = judge(planted, () => {}).bad > 0; say('§GUARD_RED planted a changed number in ' + pb.id + ': judge ' + (red ? 'FAILED it (good)' : 'PASSED it (the guard cannot fail)')); } else say('§GUARD_RED no numeric says in this episode: planted a changed word instead'), red = (() => { const p2 = JSON.parse(JSON.stringify(N.beats)); const b2 = p2.find(b => (b.says || []).length); b2.says[0][1] = 'ZZ'; return judge(p2, () => {}).bad > 0; })();
const verdict = r.bad === 0 && extraBad === 0 && guideOk && red && r.n >= 2 ? 'PASS' : 'FAIL';
say('§GUARD ep=' + Cm.EPN + ' facts=' + r.n + ' bad=' + r.bad + ' checks_bad=' + extraBad + ' guide=' + (guideOk ? 'Y' : 'N') + ' red=' + (red ? '1/1' : '0/1') + ' verdict=' + verdict);
process.exit(verdict === 'PASS' ? 0 : 1);
