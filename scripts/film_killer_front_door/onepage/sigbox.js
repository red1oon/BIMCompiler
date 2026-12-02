// ⚠ DO NOT REMOVE — FILM 8 rc2 (owner: "the insert image signature should be more higher in the frame to be wholly visible"): the PIXEL half of the "wholly visible" proof, shared by film8.js (the saved still PNG) and check_sigbox.js (a frame of the finished mp4).
// The page draws a placed picture's overlay (.pic-sel: a 2 px border of #1769e0 and four corner handles with the same border colour). Given the box that the LIVE page reported (css px, handles included), this reads the pixels of the image: it finds the pixels of that blue inside a search window around the
// box and returns their extents. The box is WHOLLY VISIBLE when (a) the box plus the margin lies inside the image, (b) the blue extents are found, are all four sides of the box (within a tolerance) and lie inside the image with the margin. A box that is cut by the image edge would show blue extents that
// stop at the edge, or a missing side. READ the §SIGBOX lines; a verdict that judged nothing prints INCONCLUSIVE.
'use strict';
const cp = require('child_process');
const BLUE0 = [23, 105, 224];
// img: file; clip: the css rectangle the picture must sit in (the page column below the header); scale: image px per css px (still 2.0, frame 1.28); offX/offY: where css (0,0) sits in the image (still 0,0; frame 0,312); W,H: image size; box css {x0,y0,x1,y1}; tol: allowed gap (image px) between the reported box side and the blue extent; ctol: colour distance.
exports.measure = function (img, W, H, box, scale, offX, offY, tol, ctol, margin, clip, color) {
  const BLUE = color || BLUE0;
  const wx0 = Math.max(0, Math.floor(offX + (box.x0 - 30) * scale)), wy0 = Math.max(0, Math.floor(offY + (box.y0 - 30) * scale)), wx1 = Math.min(W, Math.ceil(offX + (box.x1 + 30) * scale)), wy1 = Math.min(H, Math.ceil(offY + (box.y1 + 30) * scale));
  const w = wx1 - wx0, h = wy1 - wy0, r = cp.spawnSync('convert', [img, '-crop', w + 'x' + h + '+' + wx0 + '+' + wy0, '+repage', '-depth', '8', 'rgb:-'], { maxBuffer: 1 << 28 });
  if (r.status !== 0 || r.stdout.length < w * h * 3) return { found: false, ok: false, why: 'read failed' };
  const b = r.stdout; let minx = 1e9, maxx = -1, miny = 1e9, maxy = -1, n = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const o = (y * w + x) * 3, d = Math.hypot(b[o] - BLUE[0], b[o + 1] - BLUE[1], b[o + 2] - BLUE[2]); if (d < ctol) { n++; if (x < minx) minx = x; if (x > maxx) maxx = x; if (y < miny) miny = y; if (y > maxy) maxy = y; } }
  if (!n) return { found: false, ok: false, why: 'no pixel of the overlay blue in the window', win: [wx0, wy0, wx1, wy1] };
  const ext = { x0: wx0 + minx, x1: wx0 + maxx + 1, y0: wy0 + miny, y1: wy0 + maxy + 1 }, want = { x0: offX + box.x0 * scale, x1: offX + box.x1 * scale, y0: offY + box.y0 * scale, y1: offY + box.y1 * scale };
  const gap = { x0: Math.abs(ext.x0 - want.x0), x1: Math.abs(ext.x1 - want.x1), y0: Math.abs(ext.y0 - want.y0), y1: Math.abs(ext.y1 - want.y1) }, mg = margin * scale;
  const sides = gap.x0 <= tol && gap.x1 <= tol && gap.y0 <= tol && gap.y1 <= tol;
  const lim = { x0: offX + (clip.x0 + margin) * scale, y0: offY + (clip.y0 + margin) * scale, x1: offX + (clip.x1 - margin) * scale, y1: offY + (clip.y1 - margin) * scale }, inside = ext.x0 >= lim.x0 && ext.y0 >= lim.y0 && ext.x1 <= lim.x1 && ext.y1 <= lim.y1 && ext.x1 <= W && ext.y1 <= H;
  return { found: true, pixels: n, ext, want: { x0: +want.x0.toFixed(1), x1: +want.x1.toFixed(1), y0: +want.y0.toFixed(1), y1: +want.y1.toFixed(1) }, gap: { x0: +gap.x0.toFixed(1), x1: +gap.x1.toFixed(1), y0: +gap.y0.toFixed(1), y1: +gap.y1.toFixed(1) }, sides, inside, limit_px: { x0: Math.round(lim.x0), y0: Math.round(lim.y0), x1: Math.round(lim.x1), y1: Math.round(lim.y1) }, margin_px: +mg.toFixed(1), ok: sides && inside };
};

// the number of pixels of a colour within a radius (css px, scale 2) of a point of the still: "the pointer is visible in the picture"
exports.count = function (img, W, H, cx, cy, r, color, ctol) {
  const x0 = Math.max(0, Math.floor((cx - r) * 2)), y0 = Math.max(0, Math.floor((cy - r) * 2)), x1 = Math.min(W, Math.ceil((cx + r) * 2)), y1 = Math.min(H, Math.ceil((cy + r) * 2)), w = x1 - x0, h = y1 - y0; if (w <= 0 || h <= 0) return 0;
  const q = cp.spawnSync('convert', [img, '-crop', w + 'x' + h + '+' + x0 + '+' + y0, '+repage', '-depth', '8', 'rgb:-'], { maxBuffer: 1 << 26 }); if (q.status !== 0) return 0; let n = 0; for (let i = 0; i + 2 < q.stdout.length; i += 3) if (Math.hypot(q.stdout[i] - color[0], q.stdout[i + 1] - color[1], q.stdout[i + 2] - color[2]) < ctol) n++; return n;
};
