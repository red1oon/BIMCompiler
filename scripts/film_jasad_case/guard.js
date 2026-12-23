// ⚠ DO NOT REMOVE — FILM 11 guard: every `says` value of a beat is re-read HERE from the raw logs by the case's own resolvers and must equal what the voice holds; no digit and no number word in the voice that is not a `says` value; at most
// one spoken number per beat; (direction 3) every STORY beat names a REAL shot that the take's log holds, and an illustrated beat without one FAILS; the panel before = after; the tree clean after the take; the guide link 200 + anchor.
// Planted controls: a changed number must FAIL; an illustrated story beat with its real shot taken away must FAIL. READ out/guard.log. Exit 1 on any FAIL.
'use strict';
const P = require('./parse.js'), C = require('./cases/01_change_and_prove.js'), N = require('./narr.js');
const RAW = C.resolvers(), F = JSON.parse(P.rd('facts.json')), say = l => console.log(l);
const NUMW = /\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand)\b/gi;
const STORY = ['a1', 'a1b', 'a2', 'b1', 'b2', 'c1', 'c2', 'c3', 'd1', 'd2', 'd2b', 'd3', 'd4', 'd5', 'e1', 'e1b', 'e2'];
function judge(beats, out) {
  let bad = 0, n = 0;
  for (const b of beats) {
    for (const [key, val, words] of b.says || []) { n++; const got = RAW[key] ? String(RAW[key]()) : 'NO-RESOLVER', inText = b.text.toLowerCase().includes(words.toLowerCase()), ok = got === val && inText; if (!ok) bad++; out('§GUARD_FACT beat=' + b.id + ' key=' + key + ' voice=' + val + ' raw=' + got + ' words_in_text=' + (inText ? 'Y' : 'N') + ' ' + (ok ? 'OK' : 'FAIL')); }
    if (!b.text) continue;
    let rest = b.text; (b.says || []).forEach(s => { rest = rest.split(s[2]).join(' ').split(s[2].charAt(0).toUpperCase() + s[2].slice(1)).join(' '); });
    const stray = (rest.match(/\d+/g) || []).concat(rest.match(NUMW) || []); if (stray.length) { bad++; out('§GUARD_STRAY beat=' + b.id + ' numbers_not_backed=' + stray.join(',') + ' FAIL'); }
    const nums = (b.says || []).filter(s => /^\d+$/.test(s[1])).length; if (nums > 1) { bad++; out('§GUARD_ONE_NUMBER beat=' + b.id + ' spoken_numbers=' + nums + ' FAIL'); }
  }
  return { bad, n };
}
const cards = C.cards(F), shots = Object.assign({}, P.shots(), P.shots('drill'), P.bookShots());
function reals(cs, out) { let bad = 0, n = 0; for (const id of STORY) { const c = cs[id] || {}, r = c.real || [], missing = r.filter(x => !shots[x]), ok = r.length > 0 && !missing.length; n++; if (!ok) bad++; out('§GUARD_REAL beat=' + id + ' real_shot=' + (r.join(',') || 'NONE') + ' illustration=' + ((c.ill || []).join(',') || '-') + (missing.length ? ' not_in_the_log=' + missing.join(',') : '') + ' ' + (ok ? 'OK' : 'FAIL')); } return { bad, n }; }
const r = judge(N.beats, say), rr = reals(cards, say);
const checks = [['the touch panel rows and lit tiles before the move equal those after', RAW['panel.same']() === 'Y'], ['the tree is clean after the take and the sites file unchanged', F.clean === '' && P.cmd('status').body.length === 0], ['the silent witness run used the same diff as the take', F.sameDiff === true], ['c2 shows the tool\'s own row for the wrong column', RAW['advise.nocolumn']() === 'Y'], ['every command of the session is the one the log ran (no error in the shoot)', !/§FILM_ERROR/.test(P.rd('shots_vsc.log'))]];
checks.forEach(([nm, ok]) => say('§GUARD_CHECK ' + nm + ' ' + (ok ? 'OK' : 'FAIL'))); const cbad = checks.filter(x => !x[1]).length;
const guideOk = F.guide.http === 200 && F.guide.anchor === 'Y'; say('§GUARD_GUIDE url=' + F.guide.url + ' http=' + F.guide.http + ' anchor=' + F.guide.anchor + ' ' + (guideOk ? 'OK' : 'FAIL'));
const planted = JSON.parse(JSON.stringify(N.beats)), pb = planted.find(b => (b.says || []).some(s => /^\d+$/.test(s[1]))), ps = pb.says.find(x => /^\d+$/.test(x[1])); ps[1] = String(+ps[1] + 1); const red1 = judge(planted, () => {}).bad > 0; say('§GUARD_RED planted a changed number in ' + pb.id + ': judge ' + (red1 ? 'FAILED it (good)' : 'PASSED it'));
const planted2 = Object.assign({}, cards, { d3: Object.assign({}, cards.d3, { real: [] }) }), red2 = reals(planted2, () => {}).bad > 0; say('§GUARD_RED planted an illustrated story beat (d3) without its real shot: judge ' + (red2 ? 'FAILED it (good)' : 'PASSED it'));
const verdict = r.bad === 0 && rr.bad === 0 && cbad === 0 && guideOk && red1 && red2 && r.n >= 2 ? 'PASS' : 'FAIL';
say('§GUARD case=01 facts=' + r.n + ' bad=' + r.bad + ' story_beats=' + rr.n + ' without_a_real_shot=' + rr.bad + ' checks_bad=' + cbad + ' guide=' + (guideOk ? 'Y' : 'N') + ' red=' + (+red1 + +red2) + '/2 verdict=' + verdict);
process.exit(verdict === 'PASS' ? 0 : 1);
