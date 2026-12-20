#!/usr/bin/env node
// SPDX-License-Identifier: MIT
//
// # ⚠ DO NOT REMOVE — SCOPE: bim-compiler prompts/JASAD_ROADMAP.md H6 "VS Code steps". Read the log (out/vsc/shots_vsc.log) after every run: an exit code is not evidence.
// ISSUE: the book's editor steps need pictures of the REAL VS Code, not drawings.
// WHAT:  runs shoot_vsc.sh (the real editor on a private virtual display :91, a throwaway profile, the add-on loaded from the checkout; vsc_suite.js performs each step's `vsc` action and asks for a still),
//        then crops each full-window still to the step's `crop` [x, y, w, h] and scales it to at most 804 px wide: docs/img/jasad_course/<id>.png (8-bit palette when Pillow is there; under 150 KB).
//        One run at a time, under nice/ionice. It reads the rows of exercises.json: every exercise with needs "vscode".
// RUN:   node scripts/jasad_course/vsc_shots.js --root <bim-ootb checkout> [--dict <file>] [--crop-only]      --crop-only: crop the stills of the last run again (to set a `crop`)
'use strict';
const fs = require('fs'), path = require('path'), cp = require('child_process'), os = require('os');
const HERE = __dirname, REPO = path.join(HERE, '..', '..'), OUT = path.join(HERE, 'out', 'vsc'), IMG = path.join(REPO, 'docs', 'img', 'jasad_course'), JSONF = path.join(HERE, 'exercises.json');
const gen = require('./gen_course.js');
const argv = process.argv.slice(2), opt = n => { const i = argv.indexOf(n); return i >= 0 ? argv[i + 1] : null; }, say = s => process.stdout.write(s + '\n');
(async () => {
  const root = gen.findRoot(opt('--root')); if (!root) { say('§JASAD_VSC_SHOTS INCONCLUSIVE no bim-ootb checkout'); process.exit(2); }
  const J = JSON.parse(fs.readFileSync(JSONF, 'utf8')), rows = J.exercises.filter(e => e.needs === 'vscode');
  let dict = opt('--dict'), tmp = null;
  if (!argv.includes('--crop-only')) {
    if (!dict) { tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'jasad-vsc-')); dict = path.join(tmp, 'code_facts.db'); const g = require(path.join(root, 'scripts', 'gen_code_dict.js')); await g.writeDb(await g.buildAll({ root }), dict); }
    fs.mkdirSync(OUT, { recursive: true });
    const r = cp.spawnSync('bash', [path.join(HERE, 'shoot_vsc.sh')], { encoding: 'utf8', env: Object.assign({}, process.env, { OOTB: root, DICT: dict, JSON: JSONF, OUTDIR: OUT }), maxBuffer: 1 << 26 });
    say((r.stdout || '').trim().split('\n').pop());
  }
  fs.mkdirSync(IMG, { recursive: true });
  let made = 0, bad = [], bytes = 0;
  const share = [];   // per picture: how it was cropped
  const CROP_PY = [
    'import sys, json',
    'from PIL import Image, ImageChops, ImageDraw',
    'cur = Image.open(sys.argv[1]).convert("RGB"); W, H = cur.size; TOP = 38; fb = json.loads(sys.argv[4]); how = "fixed"; box = fb',
    'if sys.argv[3] and sys.argv[5] == "auto":',
    '    prev = Image.open(sys.argv[3]).convert("RGB")',
    '    d = ImageChops.difference(cur, prev).convert("L").point(lambda v: 255 if v > 48 else 0)',
    '    for r in json.loads(sys.argv[6]): ImageDraw.Draw(d).rectangle((r[0], r[1], r[0] + r[2], r[1] + r[3]), fill=0)',
    '    d = d.crop((0, TOP, W, H)); bb = d.getbbox()',
    '    if bb:',
    '        x0, y0, x1, y1 = bb[0] - 24, bb[1] + TOP - 24, bb[2] + 24, bb[3] + TOP + 24',
    '        w, h = x1 - x0, y1 - y0',
    '        if w < 600: x0 -= (600 - w) // 2; x1 = x0 + 600',
    '        mh = max(120, -(-120 * w // 804)) if w > 804 else 120   # at least 120 px high in the picture as shown',
    '        if h < mh: y0 -= (mh - h) // 2; y1 = y0 + mh',
    '        y0 = max(TOP, y0); y1 = min(H, max(y1, y0 + mh))',
    '        x0 = max(0, min(x0, W - 600)); x1 = min(W, max(x1, x0 + 600))',
    '        if (x1 - x0) * (y1 - y0) <= 0.4 * W * (H - TOP): box = [x0, y0, x1 - x0, y1 - y0]; how = "changed"',
    'x, y, w, h = box',
    'im = cur.crop((x, y, x + w, y + h))',
    'if w > 804: im = im.resize((804, round(h * 804 / w)), Image.LANCZOS)',
    'im = im.quantize(colors=128, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE); im.save(sys.argv[2], optimize=True)',
    'print(how, x, y, w, h)'].join('\n');
  // the crop: the bounding box of what changed against the step before (pixel difference, the title bar left out) plus a 24 px margin, at least 600 x 120 px; when most of the window changed (a file opened, a scroll)
  // or nothing did, the step's own `crop`. `ignore`: regions [x, y, w, h] left out of the difference (the Explorer's own highlight moves when the editor takes focus).
  for (const e of rows) e.steps.forEach((st, i) => {
    const id = gen.sid(e, i), still = path.join(OUT, 'stills', id + '.png'), prev = i > 0 ? path.join(OUT, 'stills', gen.sid(e, i - 1) + '.png') : '', v = st.vsc || {}, fb = v.crop || [0, 38, 1100, 420];
    if (!fs.existsSync(still)) { bad.push(id + ': no still'); return; }
    const png = path.join(IMG, id + '.png');
    const r = cp.spawnSync('python3', ['-I', '-c', CROP_PY, still, png, prev && fs.existsSync(prev) ? prev : '', JSON.stringify(fb), v.auto === false ? 'fixed' : 'auto', JSON.stringify(v.ignore || [])], { encoding: 'utf8' });
    if (r.status !== 0) { bad.push(id + ': crop failed ' + (r.stderr || '').slice(0, 160)); return; }
    share.push(id + ' ' + r.stdout.trim());
    const size = fs.statSync(png).size; bytes += size; if (size > 150 * 1024) bad.push(id + ': ' + size + ' bytes (over 150 KB)'); made++;
  });
  share.forEach(x => say('§JASAD_VSC_CROP ' + x));
  bad.forEach(b => say('§JASAD_VSC_FAIL ' + b));
  const log = path.join(OUT, 'shots_vsc.log'), L = fs.existsSync(log) ? fs.readFileSync(log, 'utf8') : '', err = (L.match(/FILM_ERROR/g) || []).length;
  say('§JASAD_VSC_SHOTS steps=' + rows.reduce((a, e) => a + e.steps.length, 0) + ' pictures=' + made + ' failed=' + bad.length + ' editor_errors=' + err + ' bytes=' + bytes + ' verdict=' + (bad.length || err ? 'FAIL' : made ? 'PASS' : 'INCONCLUSIVE'));
  if (tmp) fs.rmSync(tmp, { recursive: true, force: true });
  process.exit(bad.length || err ? 1 : 0);
})().catch(e => { say('§JASAD_VSC_SHOTS error ' + (e && e.stack || e)); process.exit(1); });
