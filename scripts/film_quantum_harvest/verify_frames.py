# ⚠ DO NOT REMOVE — film "Post Quantum Security? Checked!": the numeric frame check on the FINISHED file. For the middle of every beat that has a lower frame (out/record.log §FILM_CUE times) one frame is pulled from the mp4 and the lower frame
# (y 344..850) is measured: pixel standard deviation (a blank or flat frame is ~0) and the share of pixels that differ from the film's background. Also ffprobe: duration and streams. A frame that is blank prints BLANK; no judged beat prints INCONCLUSIVE.
# Usage: python3 verify_frames.py <out dir> <film.mp4>. READ THE LOG.
import json, re, subprocess, sys, os
od, mp4 = sys.argv[1:3]
rec = open(os.path.join(od, 'record.log')).read(); cues = [(m[0], float(m[1])) for m in re.findall(r'§FILM_CUE beat=(\S+) t=([\d.]+)', rec)]; film = float(re.search(r'§FILM_DONE dur=([\d.]+)', rec).group(1))
pr = json.loads(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type,codec_name,width,height,r_frame_rate,duration', '-show_entries', 'format=duration', '-of', 'json', mp4], capture_output=True, text=True).stdout)
print('§FFPROBE format_duration=%s streams=%s' % (pr['format']['duration'], ' | '.join('%s %s %sx%s %s' % (s['codec_type'], s['codec_name'], s.get('width', '-'), s.get('height', '-'), s.get('r_frame_rate', '-')) for s in pr['streams'])))
# the control: a flat frame of the page background must be called BLANK by the same measurement (a real capture, light or dark, is far above this)
BLANK_SD, BLANK_NB = 0.05, 0.10
subprocess.run(['convert', '-size', '1920x506', 'xc:#0b1220', os.path.join(od, 'work', 'flat.png')])
fsd = float(subprocess.run(['convert', os.path.join(od, 'work', 'flat.png'), '-colorspace', 'Gray', '-format', '%[fx:standard_deviation]', 'info:'], capture_output=True, text=True).stdout)
print('§FRAME_CONTROL a flat background frame: stddev=%.3f -> %s' % (fsd, 'BLANK (caught)' if fsd <= BLANK_SD else 'NOT CAUGHT')); 
if fsd > BLANK_SD: print('§FRAME_VERDICT FAIL control not caught'); sys.exit(1)
FULL = {'cover', 'invite', 'last'}; bad = 0; n = 0; tmp = os.path.join(od, 'work', 'vf.png')
for i, (b, t) in enumerate(cues):
    if b in FULL: continue
    end = cues[i + 1][1] if i + 1 < len(cues) else film; mid = (t + end) / 2
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', '%.3f' % mid, '-i', mp4, '-frames:v', '1', tmp])
    sd = float(subprocess.run(['convert', tmp, '-crop', '1920x506+0+344', '+repage', '-colorspace', 'Gray', '-format', '%[fx:standard_deviation]', 'info:'], capture_output=True, text=True).stdout)
    # share of the lower frame that is not the dark page background (#0b1220)
    nb = float(subprocess.run(['convert', tmp, '-crop', '1920x506+0+344', '+repage', '-fuzz', '4%', '-fill', 'black', '-opaque', '#0b1220', '-colorspace', 'Gray', '-threshold', '3%', '-format', '%[fx:mean]', 'info:'], capture_output=True, text=True).stdout)
    ok = sd > BLANK_SD and nb > BLANK_NB; n += 1; bad += 0 if ok else 1
    print('§FRAME %s beat=%s t=%.2f lower-frame stddev=%.3f non-background=%.1f%% %s' % ('OK   ' if ok else 'BLANK', b, mid, sd, nb * 100, '' if ok else '<- not a real page capture'))
print('§FRAME_VERDICT ' + ('INCONCLUSIVE no beat judged' if not n else ('PASS' if not bad else 'FAIL')) + ' beats=%d blank=%d' % (n, bad)); sys.exit(2 if not n else (1 if bad else 0))
