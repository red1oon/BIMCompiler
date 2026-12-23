// ⚠ DO NOT REMOVE — FILM 11: renders the case's stills (1920x1080 PNG, headless Chrome on the CPU, --disable-gpu, no session bus) into out/cards/, writes out/cards/plan.json; prints §CARD / §CARDS_DONE / §BOXCHECK. A drawing whose
// line lost an end (data-miss), or that runs past its stage, or a box on the real screen with nothing under it, FAILS. READ out/cards.log.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os'), cp = require('child_process');
const puppeteer = require(process.env.PUPPETEER_PATH || path.join(os.homedir(), 'bim-compiler', 'node_modules', 'puppeteer'));
const K = require('./kit.js'), P = require('./parse.js'), C = require('./cases/01_change_and_prove.js'), NR = require('./narr.js');
const out = path.resolve(process.argv[2] || path.join(P.OUT, 'cards')); fs.mkdirSync(out, { recursive: true });
const F = JSON.parse(P.rd('facts.json')), cards = C.cards(F);
(async () => {
  const br = await puppeteer.launch({ headless: true, executablePath: process.env.CHROME_BIN || '/usr/bin/google-chrome', args: ['--no-sandbox', '--disable-gpu', '--allow-file-access-from-files', '--window-size=1920,1080'] }), pg = await br.newPage(); await pg.setViewport({ width: 1920, height: 1080 });
  const tmp = path.join(out, 'page.html'), planOut = {}, made = new Map(); let n = 0, bad = 0, keys = 0, rets = 0, lines = 0, miss = 0;
  for (const b of NR.beats) { const c = cards[b.id]; if (!c) throw new Error('no cards for beat ' + b.id); planOut[b.id] = []; let worst = 0;
    const nl = (b.lines || []).length; if (c.stages.length !== nl) throw new Error(b.id + ': ' + nl + ' lines but ' + c.stages.length + ' pictures');
    c.stages.forEach((st, i) => { if (st.tag !== b.lines[i][2]) throw new Error(b.id + ' line ' + i + ': the script says ' + b.lines[i][2] + ', the picture is ' + st.tag); });
    const entries = c.fixed.map(x => Object.assign({}, x)).concat(c.stages.map((st, i) => ({ html: st.html, line: i, tag: st.tag })));
    for (const s of entries) { let name = made.get(s.html);
      if (!name) { name = b.id + '_' + String(n).padStart(4, '0') + '.png'; fs.writeFileSync(tmp, s.html); await pg.goto('file://' + tmp, { waitUntil: 'load' });
        const m = await pg.evaluate(() => { let over = 0; const st = document.querySelector('.stage'); if (st) { const lim = st.getBoundingClientRect(); st.querySelectorAll('.box,.t,.leg,.zoom,.zl').forEach(e => { const r = e.getBoundingClientRect(); over = Math.max(over, r.bottom - lim.bottom, r.right - 1920, -r.left); }); }
          document.querySelectorAll('.box').forEach(e => { over = Math.max(over, e.scrollWidth - e.clientWidth - 2, e.scrollHeight - e.clientHeight - 2); });
          document.querySelectorAll('.lc, .ch, body > div:not(.hd):not(.stage):not(.bar)').forEach(e => { const r = e.getBoundingClientRect(); over = Math.max(over, r.bottom - 1080); });
          return { loaded: [...document.images].every(i => i.complete && i.naturalWidth > 0), over, lines: +(document.body.getAttribute('data-lines') || 0), miss: +(document.body.getAttribute('data-miss') || 0) }; });
        if (!m.loaded) throw new Error('a picture of ' + b.id + ' did not load'); if (m.over > 1) console.log('§OVER ' + name + ' px=' + Math.round(m.over)); worst = Math.max(worst, m.over); lines += m.lines; miss += m.miss; await pg.screenshot({ path: path.join(out, name) }); made.set(s.html, name); n++; }
      const e = { file: name }; if (s.frames != null) e.frames = s.frames; if (s.key) { e.key = s.key; s.key === 'k' ? keys++ : rets++; } if (s.line != null) { e.line = s.line; e.tag = s.tag; } planOut[b.id].push(e); }
    if (worst > 1) bad++; console.log('§CARD beat=' + b.id + ' entries=' + entries.length + ' lines=' + nl + ' real=' + (c.real || []).join(',') + ' ill=' + (c.ill || []).join(',') + ' overflow_px=' + Math.max(0, Math.round(worst)) + (worst > 1 ? ' TOO-TALL' : '')); }
  await br.close(); fs.unlinkSync(tmp); fs.writeFileSync(path.join(out, 'plan.json'), JSON.stringify(planOut, null, 1));
  // BOXCHECK: every mark on a real screen has something under it; the writing tile is orange. LABELCHECK: no label covers text (independent of the kit's own reading). QUOTECHECK: text drawn as quoted stands in its source.
  const list = path.join(out, 'boxes.json'); const planted = K.used.find(u => u.box[2] - u.box[0] > 200);
  fs.writeFileSync(list, JSON.stringify({ used: K.used, labels: K.labels, planted: { file: planted.file, rect: planted.box }, chips: ['panel_before', 'panel_after'].map(s => ({ file: K.stillPath(s), box: P.boxes()[s].chip })) }));
  const py = cp.spawnSync('python3', ['-c', "import json,sys\nfrom PIL import Image,ImageStat\nd=json.load(open(sys.argv[1]));c={}\nim=lambda f:c.setdefault(f,Image.open(f).convert('L'))\ndef ink(f,r):\n  h=im(f).crop(tuple(r)).histogram();n=sum(h);m=h.index(max(h));return sum(v for i,v in enumerate(h) if abs(i-m)>28)/max(n,1)\nbad=[u for u in d['used'] if not (u['box'][2]>u['box'][0] and u['box'][3]>u['box'][1] and u['box'][1]<im(u['file']).size[1])]\nblank=bad+[u for u in d['used'] if u not in bad and max(ImageStat.Stat(im(u['file']).crop(tuple(u['box']))).stddev)<5]\ncov=[l for l in d['labels'] if ink(l['file'],l['rect'])>=0.004]\nchips=[]\nfor k in d['chips']:\n  rgb=Image.open(k['file']).convert('RGB').crop(tuple(k['box']))\n  chips.append(sum(1 for p in rgb.getdata() if p[0]>150 and p[0]-p[2]>80))\nprint(json.dumps({'n':len(d['used']),'nblank':len(blank),'blank':blank[:3],'labels':len(d['labels']),'covering':[l['text'] for l in cov],'planted':ink(d['planted']['file'],d['planted']['rect']),'chips':chips}))", list], { encoding: 'utf8' });
  fs.unlinkSync(list); const r = JSON.parse(py.stdout || '{}'), ok = r.n > 0 && r.nblank === 0 && r.chips.every(x => x > 40), lok = r.labels > 0 && r.covering.length === 0 && r.planted >= 0.004;
  console.log('§BOXCHECK marks_on_real_screens=' + r.n + ' with_nothing_under_them=' + r.nblank + ' orange_pixels_on_the_writes_tile=' + (r.chips || []).join(',') + ' ' + (ok ? 'OK' : 'FAIL ' + JSON.stringify(r.blank)) + (py.stderr ? ' ' + py.stderr : ''));
  console.log('§LABELCHECK labels_on_real_screens=' + r.labels + ' covering_text=' + (r.covering || []).length + ' planted_label_on_text_reads=' + (+r.planted).toFixed(4) + ' (' + (r.planted >= 0.004 ? 'FAILED it, good' : 'PASSED it: the check cannot fail') + ') red=' + (r.planted >= 0.004 ? '1/1' : '0/1') + ' ' + (lok ? 'OK' : 'FAIL ' + JSON.stringify(r.covering)));
  const qbad = K.quotes.filter(q => !q.text || !q.source.includes(q.text)), t1 = (P.shots().typed1 || {}).line || '', qred = !t1.includes('name: name') && !!t1;   // planted: "name: name" drawn over a crop that says nam
  const qok = K.quotes.length > 0 && !qbad.length && qred;
  console.log('§QUOTECHECK quoted_texts=' + K.quotes.length + ' not_in_their_source=' + qbad.length + ' planted_name_over_nam=' + (qred ? 'FAILED it (good)' : 'PASSED it') + ' red=' + (qred ? '1/1' : '0/1') + ' ' + (qok ? 'OK' : 'FAIL ' + JSON.stringify(qbad.slice(0, 3).map(q => q.text))));
  console.log('§CARDS_DONE beats=' + Object.keys(planOut).length + ' stills=' + n + ' too_tall=' + bad + ' key_cues=' + keys + ' return_cues=' + rets + ' lines_drawn=' + lines + ' line_ends_missing=' + miss + ' boxcheck=' + (ok ? 'OK' : 'FAIL') + ' labelcheck=' + (lok ? 'OK' : 'FAIL') + ' quotecheck=' + (qok ? 'OK' : 'FAIL'));
  if (!ok || !lok || !qok || bad || miss) process.exit(1);
})().catch(e => { console.error('§CARDS_FAIL ' + (e && e.stack || e)); process.exit(1); });
