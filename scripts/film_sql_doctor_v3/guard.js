// ⚠ DO NOT REMOVE — film 8 "The Doctor on Call" (prompts/FILM_IMMERSIVE_SOFTWARE.md FILM 8 SCRIPT): the GUARD. Every `says` of narr.js is resolved INDEPENDENTLY from the shoot's raw file (out/page.json: the rows and
//   § lines the page printed) and the seed of the pinned tree, never from narr.js's own arithmetic; plus v1/v2's checks N (every number the voice says is covered), T (no banned word), S (every claim has a
//   measured target), P (prior art quoted where it says), K (cards); and F: NOTHING PLANTED (the case is real missing data in the seed; the voice never says "planted"; the pinned tree is the merged commit,
//   clean). W: the journey's witness ran in the same tree and passed. FAILS the build on any miss. READ THE LOG.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process'), N = require('./narr.js'), OUT = path.join(__dirname, 'out');
const R = (f) => { try { return fs.readFileSync(path.join(OUT, f), 'utf8'); } catch (e) { return ''; } }, g = (t, re, i) => { const m = re.exec(t || ''); return m ? m[i || 1] : null; }, H = (p) => p.replace(/^~/, os.homedir());
const OOTB = process.env.OOTB || path.join(os.homedir(), '.cache', 'film_sql_doctor', 'ootb_v3'), PA = JSON.parse(fs.readFileSync(path.join(__dirname, 'priorart.json'), 'utf8')), MERGE = '7c1ff34d';
let fails = 0, oks = 0; const ok = (key, rule, cond, info) => { if (cond) oks++; else fails++; console.log('§FILM_GUARD ' + (cond ? 'OK  ' : 'FAIL') + ' ' + key + ' ' + rule + (cond ? '' : ' got=' + JSON.stringify(info).slice(0, 300))); };
const P = (() => { try { return JSON.parse(R('page.json')); } catch (e) { return {}; } })(), WIT = R('witness.log'), TEST = R('cmd_test.log');
let SHOOT = null; try { SHOOT = JSON.parse(R('stills/plan.json')); } catch (e) { /* S fails for dom targets */ }
const shotHas = (nm) => !!SHOOT && Object.keys(SHOOT.shots).some((k) => { const s = SHOOT.shots[k]; return s.verdict === 'PASS' && (s.boxed || []).indexOf(nm) >= 0 && s.rects && s.rects[nm]; });
let PLAN = null; try { PLAN = JSON.parse(R('cards/plan.json')); } catch (e) { /* K and S fail */ }
const lineHolds = (file, line, text) => { try { return fs.readFileSync(H(file), 'utf8').split('\n')[line - 1].indexOf(text) >= 0; } catch (e) { return false; } };
const seed = (q) => cp.spawnSync('sqlite3', [path.join(OOTB, 'erp', 'ad_seed.db'), q], { encoding: 'utf8' }).stdout.trim();
const rows = P.checkupRows || [], irows = P.inspectRows || [], tag = (re) => (P.checkupTags || []).find((t) => re.test(t)) || '';
const first = irows.find((r) => /^\[INSPECT\] NO ROW 1:/.test(r)) || '', args = g(first, / args \[([^\]]+)\]/);
const resolved = {
  // the product of the refused line = the seed's own name of the product the status line names (Value - Name), and the seed has NO price row for it on the Standard version (the real missing data)
  'refused.product': (() => { const nm = seed('SELECT name FROM m_product WHERE m_product_id=50008'); return (P.refused || {}).text && P.refused.text.indexOf('Product: ' + seed('SELECT value FROM m_product WHERE m_product_id=50008') + ' - ' + nm + ',') >= 0 ? nm : null; })(),
  'refused.status': (P.refused || {}).err === '1' && /^Error: Product is not on Price List -> /.test((P.refused || {}).text || '') ? 'Y' : 'N',
  'errors.count': (P.about && P.about.rows === 0) ? g(P.about.label, /^Errors \((\d+)\)$/) : 'rows ' + (P.about && P.about.rows),
  'lens.on': SHOOT && SHOOT.shots.lens_on && SHOOT.shots.lens_on.verdict === 'PASS' && /verdict=NOROW .* panel=Y/.test(P.inspect || '') ? 'Y' : 'N',
  'lens.again': (P.again || {}).err === '1' && (P.again || {}).text === (P.refused || {}).text ? 'Y' : 'N',
  // the kernel row the page printed, CROSS-CHECKED against the § line of the same run
  'checkup.ops': (() => { const a = g(rows.find((r) => /^\[KERNEL-LOG\] intact/.test(r)), /intact: (\d+) signed operations/), b = g(tag(/§DOCTOR-KERNEL-LOG ok=Y/), /len=(\d+)/); return a != null && a === b ? a : 'row ' + a + ' vs § ' + b; })(),
  'checkup.runtime': rows.some((r) => /^\[RUNTIME\] .*GridTable\.fireDataStatusEEvent: Error - Product is not on Price List.*\(C_OrderLine, not saved\)/i.test(r)) ? 'Y' : 'N',
  'inspect.n': (() => { const a = g(P.inspect, /statements=(\d+)/), b = g(irows.find((r) => /the lens recorded/.test(r)), /recorded (\d+) statements/); return a != null && a === b ? a : 'tag ' + a + ' vs row ' + b; })(),
  'inspect.norow': (() => { const a = g(P.inspect, /norow=(\d+)/), b = g(irows.find((r) => /the lens recorded/.test(r)), /; (\d+) reads? returned no row/); return a != null && a === b ? a : 'tag ' + a + ' vs row ' + b; })(),
  'inspect.first': (g(P.inspect, /first=#\d+ tables=([^ ]+)/) || '').split(',').indexOf('m_productprice') >= 0 && /^\[INSPECT\] NO ROW 1: #\d+ SELECT bomPriceStd\(/.test(first) && /INNER JOIN M_ProductPrice pp/i.test((P.panel || {}).first || '') ? 'm_productprice' : null,   // the row cuts the SQL at 160 chars: the lens panel holds the whole statement
  // the arguments: the product of the refusal and the price list the order carries, which the seed names Standard
  'inspect.args': args && args.replace(/\s/g, '') === '50008,101' && seed('SELECT name FROM m_pricelist WHERE m_pricelist_id=101') === 'Standard' ? '50008,101' : args,
  'panel.first': P.panel && P.panel.mode === 'inspect' && /rank 1/.test(P.panel.first || '') && (P.panel.first || '').indexOf('[50008,101]') >= 0 ? 'Y' : 'N',
  'fix.saved': P.priced === 1 && /§CRUD-PERSIST key=m_productprice .*op=CRUD_CREATE .*verifyChain=ok/.test(P.fixPersist || '') ? 'Y' : 'N',
  'test.pass': /^\$ node erp\/tests\/witness_checkup_inspect\.js$/m.test(TEST) && /§CMD_EXIT 0/.test(TEST) ? g(TEST, /§CHK VERDICT (PASS) judged=\d+ failed=0/) : null,
  'retry.record': (P.retry || {}).err !== '1' && P.saved >= 1 && /§CRUD-PERSIST key=c_orderline .*op=CRUD_CREATE/.test(P.retryPersist || '') ? (g((P.retry || {}).text, /Record (\d+ of \d+)/) || null) : null };
const NUMW = /\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|\d+)\b/gi;
const BAN = ['invariant', 'transaction', 'journal', 'hash chain', 'plugin', 'query', 'webassembly', 'round trip', 'free of', 'zero cost', 'no cost', 'licence fee', 'license fee', 'for free', ' ai ', 'artificial intelligence'];
let says = 0, targetsN = 0;
N.EN.forEach((b) => {
  (b.says || []).forEach(([key, val, words]) => { says++; const got = resolved[key]; ok('R:' + b.id + '/' + key, '"' + words + '" = ' + val + ' (raw rows say ' + got + ')', got != null && String(got) === String(val) && (b.text || '').indexOf(words) >= 0, { got, val }); });
  const txt = b.text || '', cov = []; (b.says || []).forEach(([, , w]) => { const i = txt.toLowerCase().indexOf(w.toLowerCase()); if (i >= 0) cov.push([i, i + w.length]); });
  const scan = txt.replace(/\b(which|each|any|every|no) one\b/gi, (x) => x.replace(/one$/i, '___'));
  let m, uncovered = []; NUMW.lastIndex = 0; while ((m = NUMW.exec(scan))) { if (!cov.some(([a, z]) => m.index >= a && m.index + m[0].length <= z)) uncovered.push(m[0] + '@' + m.index); }
  if (b.text) ok('N:' + b.id, 'every number the voice says is covered by a fact it says', uncovered.length === 0, uncovered);
  const hit = BAN.filter((w) => (' ' + txt.toLowerCase() + ' ').indexOf(w) >= 0); if (b.text) ok('T:' + b.id, 'no banned word (jargon, "free", "AI") in the voice', hit.length === 0, hit);
  (b.says || []).forEach(([key]) => ok('S:' + b.id + '/' + key, 'a highlighted target for the spoken fact', (b.targets || []).some((x) => x.key === key), {}));
  (b.targets || []).forEach((x) => { targetsN++; const names = x.target.split('+'); const okRect = !!x.rect && ['dom', 'card', 'terminal'].indexOf(x.kind) >= 0;
    const measured = x.kind === 'dom' ? names.every(shotHas) : x.kind === 'terminal' ? true /* measured by scenes.js (data-t; missing_rects=0) */ : (PLAN && names.every((nm) => Object.keys(PLAN.targets).some((k) => k === nm || k.indexOf(nm + ':') === 0)));
    ok('S:' + b.id + '/' + x.target, 'target "' + x.target + '" (' + x.kind + ') is MEASURED' + (x.kind === 'dom' ? ' + BOXED in a PASS shot (shoot_v3.js)' : ' in out/cards/plan.json'), okRect && measured, { kind: x.kind }); });
  if (b.text && !(b.targets || []).length) ok('S:' + b.id, 'a voiced beat has at least one highlighted target', false, {});
});
PA.items.forEach((i) => { const w = i.where; ok('P:' + i.name, 'the quoted text is where the row says (' + w.file.split('/').pop() + ':' + w.line + ')', lineHolds(w.file, w.line, w.text), { text: w.text }); });
if (!PLAN) ok('K', 'out/cards/plan.json exists (run cards.js)', false, {}); else Object.keys(PLAN.cards).forEach((id) => { const c = PLAN.cards[id]; ok('K:' + id, 'no overflow' + (c.bandMean != null ? ', the caption band is empty' : ''), c.overflow === 0 && (c.bandMean == null || c.bandEmpty), c); });
// F: NOTHING PLANTED
const all = N.EN.map((b) => b.text || '').join(' ').toLowerCase();
ok('F:not-planted-said', 'the voice never says a bug was planted (the case is real)', !/planted/.test(all), {});
ok('F:real-missing-data', 'the seed of the pinned tree has no price row for product 50008 on version 104 (the missing data is real)', seed('SELECT count(*) FROM m_productprice WHERE m_pricelist_version_id=104 AND m_product_id=50008') === '0' && P.unpriced === '0', { unpriced: P.unpriced });
const head = cp.spawnSync('git', ['-C', OOTB, 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).stdout.trim(), dirty = cp.spawnSync('git', ['-C', OOTB, 'status', '--short', '--', 'erp', 'devtools', 'sql'], { encoding: 'utf8' }).stdout.trim();
ok('F:tree', 'the pinned tree is the merged commit ' + MERGE + ' (bim-ootb #3723), with no local change', head === MERGE && dirty === '' && P.tree === MERGE, { head, dirty, shot: P.tree });
// W: the journey's own witness, run in the same tree
ok('W:checkup', 'W-CHECKUP + W-INSPECT-NOROW ran in the pinned tree and passed (out/witness.log)', /§CHK VERDICT PASS judged=\d+ failed=0/.test(WIT), {});
console.log('§FILM_GUARD VERDICT ' + (fails ? 'FAIL' : 'PASS') + ' ok=' + oks + ' fail=' + fails + ' says=' + says + ' targets=' + targetsN + ' beats=' + N.EN.length); process.exit(fails ? 1 : 0);
