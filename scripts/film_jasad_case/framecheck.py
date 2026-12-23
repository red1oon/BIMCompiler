# ⚠ DO NOT REMOVE — JASAD tutorial series: the numeric picture check of an encoded episode (the owner's eyes are not the test instrument). Samples the film at 2 frames per second, scaled to 96x54 grey, and counts
# (a) BLANK samples (pixel standard deviation < 3: an empty or single-colour picture), (b) CHANGED samples (mean absolute difference from the previous sample > 0.5 grey levels), (c) the longest run of identical samples in seconds.
# It can say FAIL (any blank) and INCONCLUSIVE (fewer than 10 samples). Usage: python framecheck.py <film.mp4>. READ THE LOG.
import subprocess, sys
import numpy as np
f = sys.argv[1]; W, H = 96, 54
raw = subprocess.run(['ffmpeg', '-threads', '2', '-v', 'error', '-i', f, '-vf', 'fps=2,scale=%d:%d,format=gray' % (W, H), '-f', 'rawvideo', '-'], capture_output=True).stdout
a = np.frombuffer(raw, dtype=np.uint8); n = len(a) // (W * H)
if n < 10: print('§FRAMES INCONCLUSIVE samples=%d' % n); sys.exit(2)
a = a[:n * W * H].reshape(n, W * H).astype(np.float64)
blank = int(sum(1 for x in a if x.std() < 3)); d = np.abs(np.diff(a, axis=0)).mean(axis=1); changed = int((d > 0.5).sum())
run = best = 0
for v in d:
    run = run + 1 if v <= 0.5 else 0; best = max(best, run)
print('§FRAMES samples=%d blank=%d changed=%d of %d longest_still_s=%.1f verdict=%s' % (n, blank, changed, n - 1, (best + 1) / 2, 'FAIL' if blank else 'PASS')); sys.exit(1 if blank else 0)
