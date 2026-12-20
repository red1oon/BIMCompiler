// SPDX-License-Identifier: MIT
//
// # ⚠ DO NOT REMOVE — SCOPE: bim-compiler prompts/JASAD_ROADMAP.md H6 "The pictures: real, one per step, made by a script" (terminal steps). Read the log after every run.
// ISSUE: a course book needs a picture of every step, and a picture drawn by hand is not evidence of what the tool printed.
// WHAT:  for every terminal step, the REAL output saved by gen_course.js (scripts/jasad_course/out/shots/<id>.txt: the typed line, then what the command printed) is drawn as a terminal window by a
//        headless page: dark ground, mono, the prompt line, at most 14 lines around the line that matters, "… N more lines" in grey when cut, a red box on the `mark` text (found by TEXT SEARCH in
//        the saved output: a mark that is not found, or sits in the part cut off at the window's width, makes the shot FAIL; it is never drawn somewhere else). It is a faithful rendering of saved
//        output. A picture is drawn again only when its saved text, its mark or this drawing's version changed. PNGs go to docs/img/jasad_course/<id>.png (each under 150 KB).
// VS Code steps are drawn by vsc_shots.js (the real editor); this file does not touch them.
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process'), crypto = require('crypto');
const HERE = __dirname, SHOTS = path.join(HERE, 'out', 'shots'), IMG = path.join(HERE, '..', '..', 'docs', 'img', 'jasad_course'), INDEX = path.join(SHOTS, 'index.json');
// Geometry, chosen so that the type is readable ON PAPER: a picture is FONT px type, CHAR px per character (0.6 em, mono), PAD px of margin each side, COLS characters wide. It prints at the width of the picture cell
// (about 111 mm of the 186 mm text width), so a letter is FONT x cell_mm / width_px mm high: at COLS 70 that is about 7.1 pt (the witness computes it for every picture: terminal_type_pt_min).
const VERSION = 'terminal-v2', FONT = 15, CHAR = 9, PAD = 32, COLS = 70, WIDTH = COLS * CHAR + PAD + 2, CONTEXT = 5, MAXBYTES = 150 * 1024;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The part of the saved text to draw. -> { prompt, lines:[{t, mark:[a,b]|null, grey}], markFound, markCut } */
function layout(text, mark, wrap, last) {
  const all = text.replace(/\n$/, '').split('\n'), prompt = all[0].replace(/^\$ /, '');
  let out = all.slice(1);
  if (wrap) out = out.flatMap(l => { const r = []; for (let k = 0; k < Math.max(1, l.length); k += COLS) r.push(l.slice(k, k + COLS)); return r; });
  let mi = -1, mAt = -1;
  if (mark) { for (let i = last ? out.length - 1 : 0; last ? i >= 0 : i < out.length; i += last ? -1 : 1) { const k = out[i].indexOf(mark); if (k >= 0) { mi = i; mAt = k; break; } } }   // the first line that holds it, or the LAST when the step says `last`
  const inPrompt = mark && mi < 0 && prompt.indexOf(mark) >= 0;
  const found = !mark || mi >= 0 || inPrompt, cut = mi >= 0 && mAt + mark.length > COLS;
  let start = 0, end = out.length;
  const SPAN = 2 * CONTEXT + 1;
  if (out.length > SPAN) { start = mi >= 0 ? Math.min(Math.max(mi - CONTEXT, 0), out.length - SPAN) : 0; end = start + SPAN; }
  const lines = [];
  if (start > 0) lines.push({ t: '… ' + start + ' more line' + (start === 1 ? '' : 's') + ' above', grey: true });
  for (let i = start; i < end; i++) { let t = out[i], m = null; if (i === mi && !cut) m = [mAt, mAt + mark.length];
    if (t.length > COLS) t = t.slice(0, COLS - 1) + '…'; lines.push({ t, mark: m }); }
  if (end < out.length) lines.push({ t: '… ' + (out.length - end) + ' more line' + (out.length - end === 1 ? '' : 's') + ' below', grey: true });
  if (!out.length && prompt) lines.push({ t: '(no output)', grey: true });
  return { prompt, lines, found, cut, promptMark: inPrompt ? [prompt.indexOf(mark), prompt.indexOf(mark) + mark.length] : null };
}
function html(L) {
  const line = (t, m) => m ? esc(t.slice(0, m[0])) + '<span class="mk">' + esc(t.slice(m[0], m[1])) + '</span>' + esc(t.slice(m[1])) : esc(t);
  const body = L.lines.map(l => '<div class="l' + (l.grey ? ' g' : '') + '">' + (l.grey ? esc(l.t) : line(l.t, l.mark)) + '</div>').join('');
  return '<!doctype html><html><head><meta charset="utf-8"><style>' +
    '*{box-sizing:border-box;margin:0;padding:0} body{background:#fff;width:' + WIDTH + 'px} #win{width:' + WIDTH + 'px;background:#161616;border:1px solid #525252;font-family:"DejaVu Sans Mono",monospace;font-size:' + FONT + 'px;line-height:19px;color:#e0e0e0}' +
    '.bar{height:26px;background:#262626;border-bottom:1px solid #393939;color:#a8a8a8;font-size:12px;line-height:26px;padding:0 12px;font-family:"DejaVu Sans",sans-serif;position:relative}' +
    '.bar i{display:inline-block;width:10px;height:10px;border-radius:5px;background:#525252;margin-right:6px;vertical-align:-1px} .bar b{position:absolute;left:0;right:0;text-align:center;font-weight:400}' +
    '.in{padding:10px 16px 14px;white-space:pre} .p{color:#fff;white-space:pre-wrap;word-break:break-all} .p:before{content:"$ ";color:#42be65} .l{white-space:pre;color:#d0d0d0} .g{color:#8d8d8d}' +
    '.mk{outline:2px solid #da1e28;outline-offset:1px;background:rgba(218,30,40,.18);color:#fff}' +
    '</style></head><body><div id="win"><div class="bar"><i></i><i></i><i></i><b>Terminal</b></div><div class="in"><div class="p">' + line(L.prompt, L.promptMark) + '</div>' + body + '</div></div></body></html>';
}
function puppeteer() { try { return require('puppeteer'); } catch (e) { return require(path.join(process.env.HOME || '', 'bim-compiler', 'node_modules', 'puppeteer')); } }
/** 8-bit palette (smaller files) when Pillow is there; the PNG is left as drawn otherwise. */
function squeeze(file) {
  const r = cp.spawnSync('python3', ['-I', '-c', 'import sys\ntry:\n from PIL import Image\nexcept Exception:\n sys.exit(0)\nim=Image.open(sys.argv[1]).convert("RGB").quantize(colors=64,method=Image.Quantize.MEDIANCUT,dither=Image.Dither.NONE)\nim.save(sys.argv[1],optimize=True)', file]);
  return r.status === 0;
}
const markOf = (st, tokens, ref) => st.mark ? tokens(st.mark, ref || st) : '';
const sha = s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 16);

/** Draw every terminal step's picture that is missing or changed. -> { line, failed, drawn, kept, bad:[…] } */
async function makeAll(J, k) {
  fs.mkdirSync(IMG, { recursive: true });
  let idx = {}; try { idx = JSON.parse(fs.readFileSync(INDEX, 'utf8')); } catch (e) { /* first run */ }
  const todo = [], bad = []; let kept = 0, total = 0;
  for (const ex of J.exercises) {
    if (ex.needs === 'vscode' || ex.needs === 'hand' && !ex.steps.some(s => s.type)) continue;
    ex.steps.forEach((st, i) => {
      const id = k.sid(ex, i), f = path.join(SHOTS, id + '.txt'); total++;
      if (!fs.existsSync(f)) { bad.push(id + ': no saved output'); return; }
      const text = fs.readFileSync(f, 'utf8'), mark = markOf(st, k.tokens, k.refOf(ex, i)), key = sha(VERSION + '\n' + text + '\n' + mark + '\n' + !!st.wrap + !!st.last), png = path.join(IMG, id + '.png'), L = layout(text, mark, st.wrap, st.last);
      if (!L.found) { bad.push(id + ': mark "' + mark + '" not found in the saved output'); return; }
      if (L.cut) { bad.push(id + ': mark "' + mark + '" sits beyond column ' + COLS + ' (cut off)'); return; }
      if (idx[id] === key && fs.existsSync(png)) { kept++; return; }
      todo.push({ id, L, key, png });
    });
  }
  let drawn = 0;
  if (todo.length) {
    const br = await puppeteer().launch({ headless: 'new', args: ['--no-sandbox'] });
    try {
      const pg = await br.newPage(); await pg.setViewport({ width: WIDTH, height: 600, deviceScaleFactor: 1 });
      for (const t of todo) {
        await pg.setContent(html(t.L), { waitUntil: 'load' }); const el = await pg.$('#win'); await el.screenshot({ path: t.png });
        squeeze(t.png); const size = fs.statSync(t.png).size;
        if (size > MAXBYTES) { bad.push(t.id + ': ' + size + ' bytes (over ' + MAXBYTES + ')'); continue; }
        idx[t.id] = t.key; drawn++;
      }
    } finally { await br.close(); }
  }
  fs.writeFileSync(INDEX, JSON.stringify(idx, null, 1) + '\n');
  bad.forEach(b => process.stdout.write('§JASAD_SHOT_FAIL ' + b + '\n'));
  let bytes = 0; try { for (const f of fs.readdirSync(IMG)) bytes += fs.statSync(path.join(IMG, f)).size; } catch (e) { /* none */ }
  return { line: '§JASAD_SHOTS terminal_steps=' + total + ' drawn=' + drawn + ' kept=' + kept + ' failed=' + bad.length + ' folder_bytes=' + bytes, failed: bad.length, drawn, kept, bad };
}
module.exports = { makeAll, layout, html, COLS, FONT, CHAR, PAD, WIDTH, CONTEXT, VERSION };
