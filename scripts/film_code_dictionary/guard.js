// ⚠ DO NOT REMOVE — film 9 (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 9): the guard. Every `says` value of narr.js is re-read HERE from the raw log it names (never from facts.json) and
// must equal what the voice holds; no digit and no number word in the voice that is not a `says` value; the window stills' §FILM_SHOT lines hold rows and the expected tabs; the guide
// link answered 200 with its anchor. Planted control: the same judge on a copy of the narration with one number changed must FAIL. READ out/guard.log. Exit 1 on any FAIL.
'use strict';
const fs = require('fs'), path = require('path'), OUT = path.join(__dirname, 'out'), N = require('./narr.js');
const rd = f => fs.readFileSync(path.join(OUT, f), 'utf8'), last = (txt, re) => { const m = txt.split('\n').filter(l => re.test(l)).pop(); return m || ''; };
const shots = {}; rd('shots.log').split('\n').forEach(l => { const m = /^§FILM_SHOT name=(\S+) (.*)$/.exec(l); if (m) shots[m[1]] = JSON.parse(m[2]); });
const vshots = {}; rd('shots_vsc.log').split('\n').forEach(l => { const m = /^§FILM_SHOT name=(\S+) (.*)$/.exec(l); if (m) vshots[m[1]] = JSON.parse(m[2]); });
const RAW = {
  'gen.files': () => (/files=(\d+)/.exec(last(rd('cmd_gen.log'), /^§CODE_DICT app=viewer\+modeller\+erp /)) || [])[1],
  'query.rows': () => (/^(\d+) row\(s\)/.exec(last(rd('cmd_query.log'), /^\d+ row\(s\)/)) || [])[1],
  'building.doors': () => { const l = rd('cmd_building.log').split('\n').filter(x => x && !/^[$§]/.test(x)); return l[l.length - 1]; },
  'contract.red': () => (/verdict=(\w+)/.exec(last(rd('cmd_contract_red.log'), /^§TABLE_CONTRACT app=viewer/)) || [])[1],
  'contract.red_names_line': () => /UNDECLARED writer: viewer\/zz_second_writer_demo\.js writes tasks\..*"question":"writes tasks"/.test(rd('cmd_contract_red.log')) && /verdict=PASS/.test(last(rd('cmd_contract_before.log'), /^§TABLE_CONTRACT app=viewer/)) ? 'Y' : 'N',
  'contract.green': () => (/verdict=(\w+)/.exec(last(rd('cmd_contract_green.log'), /^§TABLE_CONTRACT app=viewer/)) || [])[1],
  'stage.fields': () => (/§CODE_DICT_BUNDLE staged .*fields=(\d+)/.exec(rd('shots.log')) || [])[1],
  'vsc.hover': () => { const h = vshots.v_hover || {}; return h.dictionary_hover && h.writers > 0 && h.readers > 0 && h.links > 0 ? 'Y' : 'N'; },
  'vsc.places': () => String((vshots.v_refs || {}).places),
  'vsc.saved': () => { const a = vshots.v_savedlist || {}, b = vshots.v_saved || {}; return a.questions >= 6 && b.rows > 0 ? 'Y' : 'N'; },
  'shot.table.name': () => ((shots.s_table || { fields: [] }).fields.find(x => /^name=/.test(x)) || '').slice(5),
  'shot.access.rows': () => (shots.s_access && shots.s_access.rows > 0 && shots.s_access.cols.includes('FunctionName') && /CF TableAccess\*/.test(shots.s_access.tabs.join('|')) ? '>0' : '0'),
  'shot.module.tabs': () => String((shots.s_module || { tabs: [] }).tabs.length) + ((shots.s_module_tables || {}).rows > 0 && (shots.s_module_functions || {}).rows > 0 ? '' : ' (a tab is empty)')
};
const NUMW = /\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand)\b/gi;
const ALLOWED = /\b(one command|one record|one line|one row|one engine|each one|pick one|one on its line|first window|second window|second writer|the three apps|One command|First|Shift F twelve)\b/gi;   // counting words that are not measurements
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
const planted = JSON.parse(JSON.stringify(N.beats)); const pb = planted.find(b => b.id === 'b5'); pb.says[0][1] = String(+pb.says[0][1] + 1);
const pr = judge(planted, () => {}), red = pr.bad > 0; say('§GUARD_RED planted a changed number in b5: judge ' + (red ? 'FAILED it (good)' : 'PASSED it (the guard cannot fail)'));
const verdict = r.bad === 0 && guideOk && red && r.n >= 8 ? 'PASS' : 'FAIL';
say('§GUARD facts=' + r.n + ' bad=' + r.bad + ' guide=' + (guideOk ? 'Y' : 'N') + ' red=' + (red ? '1/1' : '0/1') + ' verdict=' + verdict);
process.exit(verdict === 'PASS' ? 0 : 1);
