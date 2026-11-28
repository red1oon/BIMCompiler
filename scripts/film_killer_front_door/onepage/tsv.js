// ⚠ DO NOT REMOVE — film "PDF and Excel are killer apps" PART 1 (from scripts/film_cli_in_action/tsv.js, unchanged): the narration TSV in the film6 fit format (id, start, end, source, short, detail "F: … | M: …"). READ THE LOG.
// node tsv.js measure <workDir>        every beat cue 0..999, to measure the voice
// node tsv.js build <workDir> <film.log> <plan.json>   cues from the recorded picture's §FILM_CUE lines + the typing stills (the voice starts after the return key)
'use strict';
const fs = require('fs'), path = require('path'), N = require('./narr.js'); const V = require('./voice.js');   // the VOICE text spells the acronym (voice.js); the caption TSV keeps the written text
const [mode, a1, a2, a3] = process.argv.slice(2), work = path.resolve(a1); fs.mkdirSync(work, { recursive: true });
const cues = {}; let endT = null; const plan = mode === 'build' ? JSON.parse(fs.readFileSync(a3, 'utf8')) : {}, typingS = (id) => (plan[id] || []).reduce((s, x) => s + (x.frames || 0), 0) / 24;   // K2: the voice of a typed beat starts after its return key
if (mode === 'build') fs.readFileSync(a2, 'utf8').split('\n').forEach(l => { const m = /§FILM_CUE beat=(\S+) t=([\d.]+)/.exec(l); if (m) cues[m[1]] = +m[2]; const d = /§FILM_DONE dur=([\d.]+)/.exec(l); if (d) endT = +d[1]; });
const ix = N.beats.map(b => b.id), rows = N.beats.filter(b => b.text).map(b => { let s = 0, e = 999; if (mode === 'build') { s = cues[b.id] + typingS(b.id) + 0.3; const nx = ix[ix.indexOf(b.id) + 1]; e = nx ? cues[nx] : endT; }
  return [b.id, s.toFixed(2), e.toFixed(2), 'narr.js ' + b.id + ((b.says || []).length ? ' facts ' + b.says.map(x => x[0]).join(',') : ' (no figures)'), V.voiceOf(b.text), V.voiceOf(b.text)].join('\t'); });
fs.writeFileSync(path.join(work, 'narration_en.tsv'), rows.join('\n') + '\n'); fs.writeFileSync(path.join(work, 'narration_en_cap.tsv'), N.beats.filter(b => b.text).map(b => b.id + '\t' + b.text).join('\n') + '\n'); console.log('§TSV mode=' + mode + ' narrated=' + rows.length + ' beats=' + N.beats.length + (mode === 'build' ? ' film_s=' + endT : ''));
