// ⚠ DO NOT REMOVE — FILM "Site work" last-card sources (scene 8), shared by cards_sw.js (builds the card) and guard (checks it). House rule (FILM_NARRATION.md "THE LAST CARD OF EVERY FILM"):
// prior art = only sources READ in this build, each cited at its real line; credentials = only what a log proves at build time; guide link = live (HTTP 200 + anchor) or the row stays empty and the FINAL build refuses.
// A slot that is empty is LEFT OFF the card (§CARD_ROW_DROPPED) — never filled with a guess. No credential line for the relay leg (scene 7), by the script.
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process');
const REPO = path.resolve(__dirname, '..', '..'), IDEMP = os.homedir() + '/idempiere-dev-setup/idempiere/', OOTB = os.homedir() + '/bim-ootb';
const gitShow = (repo, ref, file) => { const r = cp.spawnSync('git', ['-C', repo, 'show', ref + ':' + file], { encoding: 'utf8', maxBuffer: 1 << 28 }); return r.status === 0 ? r.stdout : null; };
const READ_DATE = new Date().toLocaleDateString('en-CA');
// the script's "Learned from" line, as three sources; the cited words must be in the file the day the card is built
const PRIOR = [
  { name: 'iDempiere RequestEventHandler.java:186-192', file: IDEMP + 'org.adempiere.base/src/org/adempiere/base/event/RequestEventHandler.java', text: 'MRequestUpdate update = new MRequestUpdate(r);', lineMin: 186, lineMax: 192,
    does: 'a Request\'s changed fields become an Update row', took: 'the reply is an Update on the Request thread' },
  { name: 'iDempiere MRequest.java', file: IDEMP + 'org.adempiere.base/src/org/compiere/model/MRequest.java', text: 'public MUser getSalesRep()', does: 'the Request thread and its assignee (SalesRep_ID)', took: 'the Request is opened in the assignee\'s name' },
  { name: 'the project\'s own team data relay (common/comm/)', repo: OOTB, ref: 'origin/main', file: 'common/comm/comm_pipe.js', text: 'the whole relay contract: put / get / list', does: 'a relay that only stores and lists bytes; every reader verifies', took: 'the Teamwork lane carries the reply, no server in between' }];
function verifyPrior(items) { return items.map(it => { let t = null;
  if (it.repo) t = gitShow(it.repo, it.ref, it.file); else { try { t = fs.readFileSync(it.file, 'utf8'); } catch (e) { t = null; } }
  if (t == null) return { it, ok: false, why: 'file not readable: ' + it.file }; const i = t.indexOf(it.text); if (i < 0) return { it, ok: false, why: 'cited words not in ' + path.basename(it.file) };
  const line = t.slice(0, i).split('\n').length; if (it.lineMin && (line < it.lineMin || line > it.lineMax)) return { it, ok: false, why: 'cited at line ' + line + ' not in ' + it.lineMin + '-' + it.lineMax };
  return { it, ok: true, line, read: READ_DATE }; }); }
// credentials: read from the build's own logs, each PINNED to the merge commit of the PR it credits (a later PR rewrites the same log on main: WO-51 #3566 re-ran W-GO-THERE, W-CLASH-REPLY and
// W-CLASH-OPEN-REQUEST; read at main the #3545 line would be WO-51's run, verdict=FAIL for its 3 known room-name failures on that machine's Duplex copy). #3547: verdict lines of the PR body (gh).
// WO-51 #3566 (the way in from the entrance, the GPS line): W-CLASH-REPLY from its log at its merge commit (the GPS line, H3 with a geolocation); W-GO-THERE-ENTRANCE from its PR body (the witness wrote no log file).
const CREDS = [
  { slot: 'go-there', pr: 3545, label: 'W-GO-THERE', kind: 'log', repo: OOTB, ref: '17933c2e437c5ebb501c04926c54c30a3eb0b035', file: 'viewer/tests/witness_go_there.log', re: /^§W-GO-THERE (checks=\d+ fail=\d+ reds=\d+\/\d+ detected population=\w+ verdict=PASS)$/m },
  { slot: 'one-home', pr: 3547, label: 'W-REQUEST-ONE-HOME', kind: 'prbody', re: /^§W-REQUEST-ONE-HOME (checks=\d+ fail=\d+ red=\d+\/\d+) \(.*\) (verdict=PASS)$/m },
  { slot: 'ledger-core', pr: 3547, label: 'W-LEDGER-CORE', kind: 'prbody', re: /^§W-LEDGER-CORE (checks=\d+ fail=\d+ red=\d+\/\d+ verdict=PASS)\(part=all\)$/m },
  { slot: 'wo50', pr: 3557, label: 'W-CLASH-OPEN-REQUEST', kind: 'log', repo: OOTB, ref: 'd6dfe1d53833f4d487292eb7a4f950be177fc91c', file: 'viewer/tests/witness_clash_open_request.log', re: /^§W-CLASH-OPEN-REQUEST (checks=\d+ fail=\d+ reds=\d+\/\d+ detected population=\w+ verdict=PASS\(part=all\))$/m },
  { slot: 'wo51-entrance', pr: 3566, label: 'W-GO-THERE-ENTRANCE', kind: 'prbody', re: /§W-GO-THERE-ENTRANCE (checks=\d+ fail=0 building=Hospital population=\S+ verdict=PASS)/ },
  { slot: 'wo51-reply', pr: 3566, label: 'W-CLASH-REPLY', kind: 'log', repo: OOTB, ref: '7dad25ec397c5796ef455936b6644ced21c28f53', file: 'viewer/tests/witness_clash_reply.log', re: /^§W-CLASH-REPLY (checks=\d+ fail=\d+ reds=\d+\/\d+ detected population=\w+ verdict=PASS\(part=all\))$/m }];
function prInfo(n, repo) { const r = cp.spawnSync('gh', ['pr', 'view', String(n), '-R', repo || 'red1oon/bim-ootb', '--json', 'state,body,title'], { encoding: 'utf8' }); try { return JSON.parse(r.stdout); } catch (e) { return null; } }
function verifyCreds(items) { const cache = {}; return items.map(c => {
  if (c.kind === 'pending' || !c.pr) return { c, ok: false, empty: true, why: 'slot empty (its PR is not merged / its log does not exist yet)' };
  const pi = cache[c.pr] || (cache[c.pr] = prInfo(c.pr)); if (!pi) return { c, ok: false, why: 'PR #' + c.pr + ' not readable' }; if (pi.state !== 'MERGED') return { c, ok: false, why: 'PR #' + c.pr + ' state=' + pi.state };
  const src = c.kind === 'log' ? gitShow(c.repo, c.ref, c.file) : pi.body; if (src == null) return { c, ok: false, why: 'source not readable' };
  const m = c.re.exec(src); if (!m) return { c, ok: false, why: 'verdict line not found in ' + (c.kind === 'log' ? c.file : 'PR #' + c.pr + ' body') };
  const line = m[0].replace(/^§/, '§'); return { c, ok: true, verdict: m.slice(1).join(' ').replace(/\s+/g, ' '), line, title: pi.title }; }); }
const GUIDE = { url: 'https://red1oon.github.io/BIMCompiler/BIMUserGuide/#clash-open-request', anchor: 'clash-open-request', mustSay: ['nearest exterior door', 'The description box', 'GPS: unavailable'] };   // rc2: the section must describe what the film shows (WO-51 words, deployed 2026-11-29 with safe_gh_deploy.sh); cards_sw.js re-checks it live every build (§FILM_GUIDE)
const COVER = { kicker: 'SITE WORK  ·  CH 0', title: 'Mobile device can be assigned checklist from HQ' };
module.exports = { PRIOR, CREDS, verifyPrior, verifyCreds, gitShow, GUIDE, COVER, READ_DATE, REPO, OOTB };
