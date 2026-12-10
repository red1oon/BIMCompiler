// ⚠ DO NOT REMOVE — Scope: prompts/FILM_SHOULDERS_OF_GIANTS.md §CAP (film 6 GPU captures C1–C5). Shared capture harness. Read cap_<id>.log after every run.
// Headless Chromium on the REAL GPU (ANGLE gl-egl, NVIDIA EGL vendor) — refuses to record on a software renderer unless CAP_GPU=sw.
// CDP screencast (JPEG q92, each frame time-stamped) → ffmpeg concat → 24 fps clip. Every console `§` line is kept with its time since navigation.
// Never beside a live red1 bake (VRAM): open() checks nvidia-smi for other compute apps and refuses (CAP_FORCE=1 overrides).
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), cp = require('child_process');
const W = 1344, H = 756;

async function open(id, outDir) {
  // frames go to a fresh per-run folder under CAP_TMP (default: outDir) — never reused, so no stale frame can enter a clip
  const FR = path.join(process.env.CAP_TMP || outDir, `${id}_frames_${Date.now()}`); fs.mkdirSync(FR, { recursive: true });
  const logf = fs.createWriteStream(path.join(outDir, `cap_${id}.log`));
  const log = s => { logf.write(s + '\n'); console.log(s); };
  const apps = cp.execSync('nvidia-smi --query-compute-apps=pid,process_name --format=csv,noheader || true').toString().trim();
  if (apps && !process.env.CAP_FORCE) { log(`§CAP_REFUSE gpu busy: ${apps.replace(/\n/g, ' | ')}`); process.exit(3); }
  const sw = process.env.CAP_GPU === 'sw';
  const b = await chromium.launch({ headless: true,
    env: Object.assign({}, process.env, sw ? {} : { __EGL_VENDOR_LIBRARY_FILENAMES: '/usr/share/glvnd/egl_vendor.d/10_nvidia.json' }),
    args: sw ? ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : ['--use-angle=gl-egl', '--ignore-gpu-blocklist', '--enable-gpu'] });
  const ctx = await b.newContext({ viewport: { width: W, height: H } });
  const page = await ctx.newPage();
  let t0 = Date.now(); const T = () => (Date.now() - t0) / 1000;
  const lines = [];   // [t, text]
  page.on('console', m => { const s = m.text(); if (s.includes('§')) { const t = T(); lines.push([t, s]); logf.write(`[${t.toFixed(2)}] ${s.slice(0, 400)}\n`); } });
  page.on('pageerror', e => log(`[${T().toFixed(2)}] §CAP_PAGEERROR ${e.message.slice(0, 300)}`));
  const cdp = await ctx.newCDPSession(page);
  const frames = [];  // [t, file]
  cdp.on('Page.screencastFrame', async f => {
    const t = T(), file = path.join(FR, String(frames.length).padStart(6, '0') + '.jpg');
    fs.writeFileSync(file, Buffer.from(f.data, 'base64')); frames.push([t, file]);
    try { await cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }); } catch (e) {}
  });
  const api = {
    page, ctx, log, lines, T,
    reset() { t0 = Date.now(); },
    async renderer() {
      const r = await page.evaluate(() => { const c = document.createElement('canvas').getContext('webgl2'); const d = c && c.getExtension('WEBGL_debug_renderer_info'); return d ? c.getParameter(d.UNMASKED_RENDERER_WEBGL) : 'none'; });
      log(`§CAP_GPU id=${id} renderer=${r}`);
      if (!sw && /swiftshader|llvmpipe|none/i.test(r)) { log('§CAP_REFUSE software renderer'); process.exit(4); }
      return r;
    },
    async rec() { await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: W, maxHeight: H, everyNthFrame: 1 }); log(`§CAP_REC start t=${T().toFixed(2)}`); },
    // first time a console line matching re arrives (or null after ms)
    async waitLine(re, ms = 120000, from = 0) {
      const end = Date.now() + ms;
      while (Date.now() < end) { const h = lines.find(([t, s], i) => i >= from && re.test(s)); if (h) return h; await page.waitForTimeout(100); }
      return null;
    },
    // stitch frames into <id>.mp4 at 24 fps; each frame lasts until the next (screencast sends frames only on change); last holds `tail` s
    async close(tail = 0.5) {
      try { await cdp.send('Page.stopScreencast'); } catch (e) {}
      await page.waitForTimeout(200); await b.close();
      if (!frames.length) { log(`§CAP_DONE id=${id} frames=0 VACUOUS`); logf.end(); return null; }
      const lst = path.join(FR, 'frames.txt');
      fs.writeFileSync(lst, frames.map(([t, f], i) => `file '${f}'\nduration ${((i + 1 < frames.length ? frames[i + 1][0] : t + tail) - t).toFixed(3)}`).join('\n') + `\nfile '${frames[frames.length - 1][1]}'\n`);
      const out = path.join(outDir, id + '.mp4');
      cp.execSync(`ffmpeg -y -loglevel error -f concat -safe 0 -i '${lst}' -vf "fps=24,scale=${W}:${H}:flags=lanczos,format=yuv420p" -c:v libx264 -crf 16 -preset slow '${out}'`);
      const dur = parseFloat(cp.execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 '${out}'`).toString());
      log(`§CAP_DONE id=${id} frames=${frames.length} span=${frames[0][0].toFixed(2)}..${frames[frames.length - 1][0].toFixed(2)}s clip=${out} dur=${dur.toFixed(2)}s`);
      logf.end(); return out;
    },
  };
  return api;
}
module.exports = { open, W, H };
