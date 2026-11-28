// ⚠ DO NOT REMOVE — FILM-M2 guard for the cover + last card (cards_m2.js) and for the recording's evidence. READ <rec>/cards/guard.log; the exit code is not evidence.
// Issues it proves or disproves: O the cards do not overflow (measured by cards_m2.js, re-read here); T the cover carries the owner's words on a plain background; P every prior-art source on the card
// has a citation that REALLY exists (file + exact words + line), red control: made-up source / changed number / missing file must fail; CR every credential's words are in MOBILE_PERF.md at origin/master and the PR
// is MERGED, red control: made-up credential, wrong verdict, unmerged PR must fail; F the figures on the card re-derived from the raw logs by a DIFFERENT line than the one the card used (eager_MB, bytes,
// request saves, popup counts); N no private/internal name on the card or in any recorded screen (§M2_NAMESCAN hits = 0); E every beat in the film has its evidence line, every beat NOT in the film is listed;
// G the guide link answers HTTP 200 and its anchor is in the fetched page (§FILM_GUIDE). INCONCLUSIVE (never PASS) if the red controls could not fail.
// Run: node guard_cards_m2.js <rec dir>
'use strict';
const C = require('./common.js'), SRC = require('./m2_sources.js'), cp = require('child_process');
const REC = C.path.resolve(process.argv[2] || '.'), CD = C.path.join(REC, 'cards'), LOG = []; let bad = 0, judged = 0, redOk = 0, redN = 0;
const L = s => { LOG.push(s); console.log(s); }, must = (t, ok) => { judged++; if (!ok) bad++; L('§GUARD ' + (ok ? 'OK   ' : 'FAIL ') + t); }, red = (t, caught) => { redN++; if (caught) redOk++; L('§GUARD_RED ' + t + ' ' + (caught ? 'FAILS as required' : 'PASSED (guard blind!)')); };
const R = f => { try { return C.fs.readFileSync(f, 'utf8'); } catch (e) { return ''; } }, g = (t, re, i) => { const m = re.exec(t); return m ? m[i || 1] : null; };
const CL = R(C.path.join(CD, 'cards.log')), J = (() => { try { return JSON.parse(R(C.path.join(CD, 'last.json'))); } catch (e) { return null; } })(), EV = R(C.path.join(REC, 'evidence.log')), RL = R(C.path.join(REC, 'record.log')), RJ = JSON.parse(R(C.path.join(REC, 'rec.json')) || '{"beats":[]}');
must('O cards.log: both cards measured, none overflows (' + (g(CL, /(§CARDS_DONE .*)/) || 'missing').replace(/cover=\S+ last=\S+ /, '') + ')', /§CARDS_DONE .* too_tall=0 OK/.test(CL) && !/TOO-TALL/.test(CL));
const cv = g(CL, /(§CARD kind=cover .*)/) || '';
must('T cover: kicker, title and sub-line as decided, plain dark background, no picture behind it', cv.indexOf('kicker="' + SRC.COVER.kicker + '"') >= 0 && cv.indexOf('title="' + SRC.COVER.title + '"') >= 0 && cv.indexOf('sub="' + SRC.COVER.sub + '"') >= 0 && /background=rgb\(11, 15, 23\) images_behind=0/.test(cv));
const pr = SRC.verifyPrior(SRC.PRIOR);
pr.forEach(r => must('P prior art "' + r.it.name + '" read ' + SRC.READ_DATE + (r.ok ? ' at line ' + r.line : '') + (r.ok ? '' : ' — ' + r.why), r.ok));
must('P the card shows exactly the verified sources (' + pr.filter(r => r.ok).length + ' of ' + SRC.PRIOR.length + ')', !!J && pr.filter(r => r.ok).every(r => J.text.some(t => t.indexOf(r.it.name) === 0)));
{ const fake = { name: 'Imaginary Request Spec', file: SRC.PRIOR[0].file, text: 'the Imaginary Request Spec says every button must wobble', does: 'x', took: 'y' }; red('P made-up source', !SRC.verifyPrior([fake])[0].ok);
  const one = Object.assign({}, SRC.PRIOR[1], { text: SRC.PRIOR[1].text.replace('C_BPartner_ID', 'C_BPartner_IX') }); red('P a real source with one word changed', !SRC.verifyPrior([one])[0].ok);
  red('P a source citing a file that does not exist', !SRC.verifyPrior([Object.assign({}, SRC.PRIOR[0], { file: '/nonexistent/WRequest.java' })])[0].ok); }
const states = SRC.prStates([...SRC.CREDS.map(c => c.pr), ...SRC.PLAIN_PRS.map(c => c.pr)]), vc = SRC.verifyCreds(SRC.CREDS, states);
vc.forEach(v => must('CR #' + v.c.pr + ' ' + v.c.witness + ' <- MOBILE_PERF.md:' + v.line + ' (PR ' + states[v.c.pr] + ')' + (v.ok ? '' : ' — ' + v.why), v.ok));
SRC.PLAIN_PRS.forEach(p => must('CR #' + p.pr + ' is MERGED (state read from GitHub: ' + states[p.pr] + ')', states[p.pr] === 'MERGED'));
must('CR the card prints every verified witness (' + vc.filter(v => v.ok).length + ')', !!J && vc.filter(v => v.ok).every(v => J.text.some(t => t.indexOf(v.c.witness + ' ' + v.c.verdict + ' #' + v.c.pr) >= 0)));
{ red('CR made-up credential', !SRC.verifyCreds([{ pr: 9999, witness: 'W-IMAGINARY', verdict: 'x', text: '`§W-PHONE-AXE group=imaginary checks=99 fail=0 inconclusive=0 verdict=PASS`' }], { 9999: 'MERGED' })[0].ok);
  red('CR a real PR with the wrong verdict', !SRC.verifyCreds([Object.assign({}, SRC.CREDS[0], { text: SRC.CREDS[0].text.replace('checks=8', 'checks=9') })], states)[0].ok);
  red('CR a real verdict whose PR is not merged', !SRC.verifyCreds([SRC.CREDS[0]], Object.assign({}, states, { [SRC.CREDS[0].pr]: 'OPEN' }))[0].ok); }
// F: figures re-derived from other lines of the raw logs
{ const txt = J ? J.saw.join(' ') : '';
  const f = (name, want, has) => must('F ' + name + ' = ' + want + ' (raw log) and on the card', want != null && !!J && has(want, txt));
  const raw = /§BOOT_WEIGHT eager_bytes=(\d+) eager_MB=([\d.]+)/.exec(EV), inF = id => (RJ.beats.find(b => b.id === id) || {}).ok === true;
  if (inF('light')) {
    f('eager_MB re-computed from eager_bytes / 1048576 (§BOOT_WEIGHT)', raw ? (Number(raw[1]) / 1048576).toFixed(2) : null, (w, t) => t.indexOf('eager_MB=' + w) >= 0);
    f('phone page script bytes (§M2_BOOTCHK) equal to the tool\'s eager_bytes', g(EV, /§M2_BOOTCHK tool_eager_bytes=\d+ phone_page_script_bytes=(\d+)/), (w, t) => t.indexOf('really fetched <i>' + w + '</i>') >= 0 && raw && raw[1] === w);
  } else {   // the beat is not in the film: the card must make NO phone-weight claim (a claim never shown is invalid), and the disagreement that cut it must be in the log
    const bc = /§M2_BOOTCHK tool_eager_bytes=(\d+) phone_page_script_bytes=(\d+) .* page_other_scripts=(\d+) page_other_bytes=(\d+) .* equal=(\w+)/.exec(RL);
    const noClaim = ts => !ts.some(t => /eager_MB|megabyte/i.test(t));
    must('F beat light is not in the film, so the card makes no phone-weight claim (no "eager_MB" on the card)', !!J && noClaim(J.text));
    must('F the cut of beat light is justified by the log: ' + (bc ? 'tool eager_bytes=' + bc[1] + ' but the phone page ALSO fetched ' + bc[3] + ' other scripts (' + bc[4] + ' bytes) at boot, equal=' + bc[5] : 'no §M2_BOOTCHK line'), !!bc && bc[5] === 'false');
    red('F a card that still claimed eager_MB although the beat is cut must fail', !noClaim((J ? J.text : []).concat(['eager_MB=4.42'])));  }
  f('requests saved on screen (§CRUD-PERSIST r_request CRUD_CREATE lines)', String((EV.match(/beat=(save|b2) §CRUD-PERSIST key=r_request .* op=CRUD_CREATE/g) || []).length), (w, t) => t.indexOf('CRUD_CREATE</i> x' + w) >= 0);
  f('popup count after the first request (§TOOLBAR_REQUESTS … active=)', g(EV, /beat=b2 §TOOLBAR_REQUESTS popup .* active=(\d+) inactive=/), (w, t) => t.indexOf('<i>active=' + w + '</i>') >= 0); }
// N: names
{ const forb = /HHS|Federated|JELAPANG|PJAM|ARTEX/i, hits = (RL.match(/§M2_NAMESCAN HIT .*/g) || []); must('N recorded screens: §M2_NAMESCAN hits = ' + hits.length + (hits.length ? ' (' + hits[0] + ')' : '') + ' (visible text of every office frame scanned)', hits.length === 0);
  must('N the cards carry no private or internal name', !!J && !J.text.some(t => forb.test(t)) && !forb.test(CL));
  red('N a card line carrying the db prefix must fail the name check', forb.test('HHS_Office_Federated'));
  must('N the screens say "Office" (the Project of the first frames reads BIM: Office)', /project="BIM: Office/.test(EV)); }
// E: evidence
{ const inFilm = RJ.beats.filter(b => b.ok), out = RJ.beats.filter(b => !b.ok);
  inFilm.forEach(b => must('E beat ' + b.id + ' (scene ' + b.scene + ') is in the film and has its evidence line(s): ' + (EV.split('\n').filter(l => l.indexOf('beat=' + b.id + ' ') > 0 && l.indexOf(' MISSING ') < 0).length) + ' line(s)', EV.split('\n').some(l => l.indexOf('beat=' + b.id + ' ') > 0 && l.indexOf(' MISSING ') < 0) && !EV.split('\n').some(l => l.indexOf('beat=' + b.id + ' MISSING') >= 0)));
  out.forEach(b => L('§GUARD INFO beat ' + b.id + ' (scene ' + b.scene + ') is NOT in the film: ' + EV.split('\n').filter(l => l.indexOf('beat=' + b.id + ' MISSING') >= 0).map(l => l.replace(/^.*MISSING /, '')).join(' ; ')));
  must('E the card lists exactly the beats that are not in the film (' + out.map(b => b.id).join(',') + ')', !!J && out.every(b => (J.notIn || []).indexOf(b.id) >= 0) && (J.notIn || []).every(id => !inFilm.find(b => b.id === id)));
  must('E a beat with no evidence line is never in the film (ok beats with a MISSING line: 0)', inFilm.every(b => !EV.split('\n').some(l => l.indexOf('beat=' + b.id + ' MISSING') >= 0))); }
// G: guide link
{ cp.spawnSync('mkdir', ['-p', C.path.join(CD, 'prior')]); const page = SRC.GUIDE.split('#')[0], anch = SRC.GUIDE.split('#')[1], f = C.path.join(CD, 'prior', 'guide.html');
  const r = cp.spawnSync('curl', ['-sL', '-m', '60', '-A', 'film-prior-art-fetch', '-o', f, '-w', '%{http_code}', page], { encoding: 'utf8' }), http = r.stdout.trim(), an = R(f).indexOf('id="' + anch + '"') >= 0;
  const stale = /no button of its own|no arrival distance/.test(R(f).slice(R(f).indexOf('id="' + anch + '"'), R(f).indexOf('id="' + anch + '"') + 12000));
  const line = '§FILM_GUIDE url=' + SRC.GUIDE + ' http=' + http + ' anchor=' + (an ? 'Y' : 'N') + ' stale_text=' + (stale ? 'Y' : 'N'); L(line);
  must('G ' + line + '; the card carries the link', http === '200' && an && !stale && !!J && J.text.some(t => t.indexOf(SRC.GUIDE) >= 0)); }
const verdict = judged === 0 || redN < 6 || redOk < redN ? (bad ? 'FAIL' : 'INCONCLUSIVE') : bad ? 'FAIL' : 'PASS';
L('§GUARD_CARDS ' + verdict + ' judged=' + judged + ' fails=' + bad + ' red_controls_detected=' + redOk + '/' + redN); C.fs.writeFileSync(C.path.join(CD, 'guard.log'), LOG.join('\n') + '\n'); process.exit(verdict === 'PASS' ? 0 : 1);
