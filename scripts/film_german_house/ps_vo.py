# ⚠ DO NOT REMOVE — POSTSCRIPT v2 voice-over (prompts/FILM_GERMAN_HOUSE.md §PS v2 VO). Owner 2026-12-12: "can u voice over some narrative summing up what is shown,
# without redoing the film?" -> the picture is COPIED (no re-encode); a voice track is mixed onto v2's own audio. Each line sits inside its segment (times from
# ps_train.log §TRAIN_SLOT + ps_splice.log); numbers from ps_figures.json. Checks: every line fits its window, none overlaps the next. Read the §VO lines.
# usage: PY ps_vo.py <work dir> <v2.mp4> <out.mp4>   (PY = the narration venv: kokoro + soundfile)
import sys, os, re, json, subprocess
W, V2, OUT = sys.argv[1:4]; F = json.load(open(os.path.join(W, 'ps_figures.json'))); VD = os.path.join(W, 'ps_vo'); os.makedirs(VD, exist_ok=True)
slots = {int(m.group(1)): (float(m.group(2)), float(m.group(3))) for m in re.finditer(r'§TRAIN_SLOT (\d+) play=([\d.]+)-([\d.]+)', open(os.path.join(W, 'logs', 'ps_train.log')).read())}
sp = open(os.path.join(W, 'logs', 'ps_splice.log')).read(); OPEN = float(re.search(r'§SPLICE open \S+ dur=([\d.]+)s', sp).group(1)); REST0 = float(re.search(r'§SPLICE rest ([\d.]+)s-end', sp).group(1))
TK = [OPEN + 5.0 * k for k in range(5)]   # the four 5.00 s takes
off = TK[4] - REST0                        # v1 time -> v2 time for the spliced rest
win = lambda card: (slots[card][0] + off, slots[card][1] + off)
ONES = 'zero one two three four five six seven eight nine ten eleven twelve'.split()
b77 = F['ambience-bungalows-77-v2']['blocking']
LINES = [  # (window start, window end, speaker, text)
 (TK[0], TK[1], 'F', f'{ONES[F["convert"]].capitalize()} of the eight convert. Here they are in the Viewer.'),
 (TK[1], TK[2], 'M', 'Measure is on: volume, floor and height, from the model.'),
 (TK[2], TK[3], 'F', 'Outside first, then in at eye height, by day or by night.'),
 (TK[3], TK[4], 'M', 'Each house was built from its catalogue plan alone.'),
 (*win(6), 'M', 'Two are blocked at the gate. Each blocking row zooms to the marking that stops it.'),
 (*win(7), 'F', f'Ambience 77 V2: {ONES[b77] if b77 < 13 else b77} rows, openings the walls cannot host.'),
 (*win(8), 'M', 'The last two stop at the reader: no overall size to read.'),
 (*win(9), 'F', f'{ONES[F["convert"]].capitalize()} of eight, and each one tells you why.'),
]
cues = {'cards': [{'say': [f'{s}: {t}'], 'pron': {'V2': 'V two', 'Ambience': 'Ambiance'}} for (_, _, s, t) in LINES]}
json.dump(cues, open(os.path.join(VD, 'cues.json'), 'w'))
r = subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'voice.py'), os.path.join(VD, 'cues.json'), VD], capture_output=True, text=True); print(r.stdout.strip().split('\n')[-1])
VI = json.load(open(os.path.join(VD, 'voice_index.json')))
ok, starts = True, []
for i, (a, b, s, t) in enumerate(LINES):
    d = VI[str(i)]['dur']; st = a + 0.3; end = st + d; fits = end <= b - 0.2; ok &= fits; starts.append(st)
    print(f'§VO line={i} {s} start={st:.2f} dur={d:.2f} end={end:.2f} window={a:.2f}-{b:.2f} {"FITS" if fits else "OVERRUNS"} | {t}')
overlap = any(starts[i] + VI[str(i)]['dur'] > starts[i + 1] for i in range(len(LINES) - 1)); print(f'§VO_OVERLAP {"none" if not overlap else "YES"}')
if not ok or overlap: print('§VO_VERDICT FAIL (a line does not fit its segment)'); sys.exit(1)
# mix: v2's own audio + each line at -16 LUFS, delayed to its start; the picture copied as is; NO subtitle track (owner 2026-12-12: "u need not add any more caption or wordings")
inp = ['-i', V2] + sum([['-i', VI[str(i)]['wav']] for i in range(len(LINES))], [])
fc = ''.join(f'[{i + 1}:a]loudnorm=I=-16:TP=-2:LRA=7,aresample=48000,adelay={int(starts[i] * 1000)}:all=1[v{i}];' for i in range(len(LINES)))
fc += '[0:a]aresample=48000[o];[o]' + ''.join(f'[v{i}]' for i in range(len(LINES))) + f'amix=inputs={len(LINES) + 1}:normalize=0:duration=first,alimiter=limit=0.9:level=disabled[a]'
srt = os.path.join(VD, 'vo.srt'); ts = lambda x: f'{int(x // 3600):02d}:{int(x % 3600 // 60):02d}:{int(x % 60):02d},{int(x * 1000 % 1000):03d}'
open(srt, 'w').write(''.join(f'{i + 1}\n{ts(starts[i])} --> {ts(starts[i] + VI[str(i)]["dur"] + 0.2)}\n{LINES[i][3]}\n\n' for i in range(len(LINES))))
r = subprocess.run(['ffmpeg', '-v', 'error', '-y'] + inp + ['-filter_complex', fc, '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', OUT], capture_output=True, text=True)   # no subtitle track (owner: no more captions or wording), capture_output=True, text=True)
if r.returncode: print('§VO_MIX FAIL ' + r.stderr[-500:]); sys.exit(1)
print(f'§VO_DONE {OUT} lines={len(LINES)} (picture copied, voice mixed, no subtitles)')
