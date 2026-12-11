// ⚠ DO NOT REMOVE — film "Financials ERP, fully web based" (prompts/FILM_FINANCIALS_BACK_FRONT.md; cloned from film_inside_record): the narration TSV in the film6 fit format (id, start, end, source, short, detail "F: … | M: …"). READ THE LOG.
// node tsv.js measure <workDir>        every beat cue 0..999, to measure the voice
// node tsv.js build <workDir> <film.log> <plan.json>   cues from the recorded picture's §FILM_CUE lines + the typing stills (the voice starts after the return key)
'use strict';
const fs = require('fs'), path = require('path'), N = require('./narr.js');
const [mode, a1, a2, a3] = process.argv.slice(2), work = path.resolve(a1); fs.mkdirSync(work, { recursive: true });
const cues = {}; let endT = null; const plan = mode === 'build' ? JSON.parse(fs.readFileSync(a3, 'utf8')) : {}, typingS = (id) => (plan[id] || []).reduce((s, x) => s + (x.frames || 0), 0) / 24;   // K2: the voice of a typed beat starts after its return key
if (mode === 'build') fs.readFileSync(a2, 'utf8').split('\n').forEach(l => { const m = /§FILM_CUE beat=(\S+) t=([\d.]+)/.exec(l); if (m) cues[m[1]] = +m[2]; const d = /§FILM_DONE dur=([\d.]+)/.exec(l); if (d) endT = +d[1]; });
const ix = N.beats.map(b => b.id), rows = N.beats.filter(b => b.text).map(b => { let s = 0, e = 999; if (mode === 'build') { s = cues[b.id] + typingS(b.id) + 0.3; const nx = ix[ix.indexOf(b.id) + 1]; e = nx ? cues[nx] : endT; }
  return [b.id, s.toFixed(2), e.toFixed(2), 'narr.js ' + b.id + ((b.says || []).length ? ' facts ' + b.says.map(x => x[0]).join(',') : ' (no figures)'), 'M: ' + b.text, 'M: ' + b.text].join('\t'); });
fs.writeFileSync(path.join(work, 'narration_en.tsv'), rows.join('\n') + '\n'); fs.writeFileSync(path.join(work, 'narration_cap.tsv'), N.beats.filter(b => b.text).map(b => b.id + '\t' + 'M: ' + (b.cap || b.text)).join('\n') + '\n');   // the caption text as written (ERP, SQLite, iDempiere); the TSV text above is the VOICE console.log('§TSV mode=' + mode + ' narrated=' + rows.length + ' beats=' + N.beats.length + (mode === 'build' ? ' film_s=' + endT : ''));
