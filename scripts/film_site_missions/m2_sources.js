// ⚠ DO NOT REMOVE — FILM-M2 last-card sources, shared by cards_m2.js (builds the card) and guard_cards_m2.js (checks it independently). A row whose words are not in the file it cites is LEFT OFF the card.
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process');
const REPO = path.resolve(__dirname, '..', '..'), IDEMP = os.homedir() + '/idempiere-dev-setup/idempiere/';
const gitShow = (repo, ref, file) => { const r = cp.spawnSync('git', ['-C', repo, 'show', ref + ':' + file], { encoding: 'utf8', maxBuffer: 1 << 28 }); return r.status === 0 ? r.stdout : null; };
const READ_DATE = new Date().toLocaleDateString('en-CA');   // the dated read: the build reads the file the day it builds
// prior art: only sources READ in this build, each with the exact words it was read at
const PRIOR = [
  { name: 'iDempiere WRequest.java (the Requests button)', file: IDEMP + 'org.adempiere.ui.zk/WEB-INF/src/org/adempiere/webui/WRequest.java', text: 'm_new = new Menuitem(Msg.getMsg(Env.getCtx(), "RequestNew"))',
    does: 'the button opens a small menu: a new request, then the active ones, then all of them, each with its count', took: 'More > Check Requests offers exactly those entries with the same counts (erp/ad_toolbar.js requestMenu)' },
  { name: 'iDempiere MRequest.newRequest', file: IDEMP + 'org.adempiere.base/src/org/compiere/model/MRequest.java', text: 'public static void newRequest(GridTab tab, int AD_Table_ID, int Record_ID, String Record_UU, int C_BPartner_ID)',
    does: 'a new request opens already tied to the record it was asked from', took: 'Create New Request opens linked to the project (the Project field is filled)' }];
function verifyPrior(items) { return items.map(it => { let t = null; try { t = fs.readFileSync(it.file, 'utf8'); } catch (e) { return { it, ok: false, why: 'file not readable: ' + it.file }; }
  const i = t.indexOf(it.text); if (i < 0) return { it, ok: false, why: 'cited words not in ' + path.basename(it.file) }; return { it, ok: true, line: t.slice(0, i).split('\n').length, read: READ_DATE }; }); }
// credentials: each row's `text` must be in MOBILE_PERF.md at origin/master (the build's own log of the verdict); the PR must be MERGED (state read from GitHub)
const CREDS = [
  { pr: 3511, witness: 'W-PHONE-AXE rules', verdict: 'fail=0 PASS', text: '`§W-PHONE-AXE group=rules checks=8 fail=0 inconclusive=1 verdict=PASS`' },
  { pr: 3513, witness: 'W-PHONE-AXE film+filmsound', verdict: 'fail=0 PASS', text: '`§W-PHONE-AXE group=film+filmsound checks=11 fail=0 inconclusive=1 verdict=PASS`' },
  { pr: 3514, witness: 'W-PHONE-AXE fourd', verdict: 'fail=0 PASS', text: '`§W-PHONE-AXE group=fourd checks=14 fail=0 inconclusive=1 verdict=PASS`' },
  { pr: 3526, witness: 'W-PHONE-AXE still', verdict: 'fail=0 PASS', text: '`§W-PHONE-AXE group=still checks=14 fail=0 inconclusive=1 verdict=PASS`' }];
const PLAIN_PRS = [{ pr: 3536, what: 'the Requests button (merged; its verdict line is not in this build\'s logs, so no verdict is claimed)' }];
function prStates(prs) { const o = {}; for (const n of prs) { const r = cp.spawnSync('gh', ['pr', 'view', String(n), '-R', 'red1oon/bim-ootb', '--json', 'state', '-q', '.state'], { encoding: 'utf8' }); o[n] = r.status === 0 ? r.stdout.trim() : 'UNKNOWN'; } return o; }
function verifyCreds(items, state) { const t = [gitShow(REPO, 'origin/master', 'prompts/MOBILE_PERF.md'), gitShow(REPO, 'origin/master', 'prompts/archive/MOBILE_PERF_history_to_2026-11-28.md')].filter(Boolean).join('\n');
  return items.map(c => { const i = t.indexOf(c.text); let ok = i >= 0, why = ok ? '' : 'words not in MOBILE_PERF.md at origin/master'; const st = state && state[c.pr]; if (ok && st !== 'MERGED') { ok = false; why = 'PR #' + c.pr + ' state=' + st; } return { c, ok, why, line: ok ? t.slice(0, i).split('\n').length : 0 }; }); }
const GUIDE = 'https://red1oon.github.io/BIMCompiler/BIMUserGuide/#site-missions';
const COVER = { kicker: 'SITE MISSIONS  ·  CH 0', title: 'From the Project Order to the site, and back', sub: 'The office issues the work. A person on site walks it with a phone. The office sees it in the model.' };
module.exports = { PRIOR, CREDS, PLAIN_PRS, verifyPrior, verifyCreds, prStates, gitShow, GUIDE, COVER, READ_DATE, REPO };
