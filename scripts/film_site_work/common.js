// ⚠ DO NOT REMOVE — FILM "Site work: clash -> Request -> Go there -> Reply" (bim-compiler prompts/FILM_M2_SITE_MISSIONS.md, REVISION 2026-11-29 (b) THE CLASH STORY).
// Shared constants + helpers for serve.js, sweep_clash.js, record_sw.js, cards_sw.js, build_sw.js. READ THE LOG of each run, never the exit code. Headless, CPU only, one browser run at a time.
'use strict';
const os = require('os'), path = require('path'), fs = require('fs'), cp = require('child_process');
const NM = os.homedir() + '/bim-ootb/tests/node_modules/';
const WORK = process.env.SW_WORK || path.join(os.homedir(), '.cache', 'film_site_work');
const APP = process.env.SW_APP || '/tmp/wt-film-site-work-ootb';                       // a clean bim-ootb checkout at origin/main (never edited)
const BLD = os.homedir() + '/bim-ootb/viewer/buildings';                                 // the building files (LFS is off: the worktree holds stubs; these are the real bytes)
const PORT = 18491, OCI_PORT = 18492, OCI_HOST = 'objectstorage.ap-kulai-2.oraclecloud.com';
const CHROME_ARGS = ['--disable-gpu', '--host-resolver-rules=MAP ' + OCI_HOST + ' 127.0.0.1:' + OCI_PORT];   // CPU only; the landing card's OCI host answers from this machine (serve.js)
const CERT_DIR = path.join(WORK, 'cert');
const PANE = { w: 1400, h: 880 }, PHONE = { w: 456, h: 933 };
const UA = 'Mozilla/5.0 (Linux; Android 11; moto g power (2022)) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Mobile Safari/537.36';
const PHONE_CTX = { viewport: { width: PHONE.w, height: PHONE.h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, userAgent: UA };
const DESK_CTX = { viewport: { width: PANE.w, height: PANE.h } };
const OCI = 'https://objectstorage.ap-kulai-2.oraclecloud.com/n/ax3cp6tzwuy2/b/bim-ootb/o/';   // index.html _prodBase: what the landing page's building card opens
// the landing page's building card -> the local file behind it (the OCI object is not fetched; the bytes served are the local building file, md5 logged by the recorder)
const LOCAL_OF = { 'Clinic.db': 'Clinic_extracted.db', 'Clinic_extracted.db': 'Clinic_extracted.db', 'Hospital_extracted.db': 'Hospital_extracted.db' };
// another browser run is live = a chrome-headless-shell process, or a node process of a witness_*.js; shell wrappers (bash -c, runreg.sh queue scripts) that merely carry the word are not runs
const live = () => { try { return cp.execSync("pgrep -fa 'chrome-headless-shell|witness_' | grep -v pgrep | grep -vE 'bash -c|/bin/bash|runreg\\.sh|shell-snapshots'", { encoding: 'utf8', shell: '/bin/bash' }).trim(); } catch (e) { return ''; } };
// SW_WAIT_MIN (default 180): after that many minutes of other runs, the recorder goes ahead BESIDE them and says so (§BROWSER_SHARED) - another lane may run witnesses back to back for hours
const waitFree = async (say) => { const max = Number(process.env.SW_WAIT_MIN || 180); for (let i = 0; i < max; i++) { const l = live(); if (!l) return true; say && say('§BROWSER_BUSY waiting 60 s: ' + l.split('\n')[0].slice(0, 120)); await new Promise(r => setTimeout(r, 60000)); }
  const l = live(); if (l && max < 180) { say && say('§BROWSER_SHARED proceeding beside ' + l.split('\n').length + ' other run(s) after ' + max + ' min: ' + l.split('\n')[0].slice(0, 120)); return true; } return !l; };
const readyViewer = async (page, tmo) => { for (let i = 0; i < (tmo || 300); i++) { await page.waitForTimeout(1000);
  if (await page.evaluate(() => !!(window.APP && APP.guidMap && Object.keys(APP.guidMap).length && APP.streaming === false && window._mainPillActions && window._mainPillActions.length && APP.sheets && APP.lazy)).catch(() => false)) { await page.waitForTimeout(1500); return true; } } return false; };
const gitHead = d => cp.execSync('git -C ' + d + ' rev-parse HEAD').toString().trim();
module.exports = { OCI_PORT, OCI_HOST, CHROME_ARGS, CERT_DIR, NM, WORK, APP, BLD, PORT, PANE, PHONE, UA, PHONE_CTX, DESK_CTX, OCI, LOCAL_OF, live, waitFree, readyViewer, gitHead, fs, path, os, cp };
