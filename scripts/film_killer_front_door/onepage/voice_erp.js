// ⚠ DO NOT REMOVE — build check (a) of the ERP pronunciation rule (owner 2026-11-29: "pronounce ERP clearly"). READ THE LOG.
// text mode (after the TSVs are built): every voice row whose ON-SCREEN text contains "ERP" was handed to the voice in the spelled form (voice.js) and holds no bare ERP; a planted row with a bare ERP must be rejected (control).
// ass mode (after the fit): the subtitles still read "ERP" exactly as written (never the spelled form), and the fitter did not SKIP or shorten a row that says ERP (a SKIP would silently drop the acronym).
// Prints §VOICE_ERP rows=<n> spelled=<n> ok=<bool>; zero rows prints INCONCLUSIVE, never PASS.   usage: node voice_erp.js text|ass <outdir>
'use strict';
const fs = require('fs'), path = require('path'), V = require('./voice.js'), [mode, OD] = process.argv.slice(2), W = path.join(OD, 'work');
const rd = (f) => fs.readFileSync(f, 'utf8').split('\n').filter(Boolean), CAP = {}; rd(path.join(W, 'narration_en_cap.tsv')).forEach(l => { const [i, t] = l.split('\t'); CAP[i] = t; });
const rows = Object.keys(CAP).filter(i => V.count(CAP[i]) > 0);
if (mode === 'text') {
  const VOICE = {}; rd(path.join(W, 'narration_en.tsv')).forEach(l => { const c = l.split('\t'); VOICE[c[0]] = c[5]; }); let spelled = 0;
  rows.forEach(i => { const n = V.count(CAP[i]), sp = (VOICE[i].match(/E\. R\. P\./g) || []).length, bare = V.count(VOICE[i]), ok = sp === n && bare === 0; spelled += ok ? 1 : 0; console.log('§VOICE_ERP_ROW row=' + i + ' erp_on_screen=' + n + ' spelled_in_voice=' + sp + ' bare_in_voice=' + bare + ' voice="' + VOICE[i].replace(/^.*?: /, '').slice(0, 70) + '" ok=' + ok); });
  const planted = 'M: ERP is now a utility.', ctl = V.count(planted) > 0 && (V.voiceOf(planted).match(/E\. R\. P\./g) || []).length === 1 && V.count(planted) === 1 && V.count(V.voiceOf(planted)) === 0, ctl2 = !(V.count(planted) === 0);   // control: the rule turns a planted bare row into a spelled one, and a bare row would be seen as bare
  console.log('§VOICE_ERP_CONTROL a planted bare "ERP" row is detected as bare (' + V.count(planted) + ') and the rule spells it (' + V.voiceOf(planted) + '): ' + (ctl && ctl2));
  const ok = rows.length > 0 && spelled === rows.length && ctl; console.log('§VOICE_ERP rows=' + rows.length + ' spelled=' + spelled + ' ok=' + ok + (rows.length ? '' : ' INCONCLUSIVE: no voice row says ERP'));
  process.exit(rows.length === 0 ? 2 : ok ? 0 : 1);
} else {
  const ass = fs.readFileSync(path.join(W, 'fit', (process.env.FTAG || 'en') + '.ass'), 'utf8'), fit = fs.readFileSync(path.join(OD, 'fit.log'), 'utf8'); let good = 0;
  rows.forEach(i => { const lines = ass.split('\n').filter(l => l.indexOf(',' + i + '#') > 0), capTxt = lines.map(l => l.replace(/^(?:[^,]*,){9}/, '')).join(' | '), shown = (capTxt.match(/(?<![A-Za-z])ERP(?![A-Za-z])/g) || []).length, spelledShown = (capTxt.match(/E\. R\. P\./g) || []).length, pick = (new RegExp('§NARR_FIT ' + i + ' .*-> (\\S+)').exec(fit) || [])[1], ok = shown === V.count(CAP[i]) && spelledShown === 0 && /^DETAIL/.test(pick || '');
    good += ok ? 1 : 0; console.log('§VOICE_ERP_ASS row=' + i + ' subtitle_ERP=' + shown + ' subtitle_spelled=' + spelledShown + ' fit=' + pick + ' ok=' + ok); });
  const ok = rows.length > 0 && good === rows.length; console.log('§VOICE_ERP_ASS_VERDICT rows=' + rows.length + ' ok=' + ok + (rows.length ? '' : ' INCONCLUSIVE')); process.exit(rows.length === 0 ? 2 : ok ? 0 : 1);
}
