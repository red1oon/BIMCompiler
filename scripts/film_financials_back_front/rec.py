#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Financials ERP, fully web based: a glimpse of the back and the front" (prompts/FILM_FINANCIALS_BACK_FRONT.md): the REAL recording of the BACK (the upper strip).
# A real bash in a real pty (102 columns = what the strip holds at its ONE 30 px font, so the terminal wraps long lines itself; 60 rows = the screen the strip scrolls through), started in a scratch folder H whose
# `erp` is the bim-ootb worktree's own erp/ (a symlink) and whose `evidence` is this film's committed evidence folder, so the typed lines are exactly the spec's lines. The lines of script.json are typed one key at a time
# and RUN for real (the witnesses, sqlite3, ls, grep); after EVERY key the screen of a terminal emulator (pyte) is kept. Nothing is typed by hand into the picture: the screens are what the shell drew.
# CPU only: no GPU is asked for (CUDA hidden; the witnesses' own headless Chromium draws in software). The legacy server is NOT contacted: no line here reaches it.
# Usage: OOTB=<bim-ootb worktree at origin/main> python rec.py <out dir>      READ out/rec/rec.log; an exit code is not evidence.
import os, sys, pty, time, json, select, struct, fcntl, termios, signal, tempfile
import pyte
OUT = os.path.abspath(sys.argv[1]); os.makedirs(OUT, exist_ok=True)
OOTB = os.environ['OOTB']; ROWS, COLS = int(os.environ.get('ROWS', 60)), int(os.environ.get('COLS', 102))
HERE = os.path.dirname(os.path.abspath(__file__)); STEPS = json.load(open(os.path.join(HERE, 'script.json')))
H = tempfile.mkdtemp(prefix='ffbf_home_'); os.symlink(os.path.join(OOTB, 'erp'), os.path.join(H, 'erp')); os.symlink(os.path.join(HERE, 'evidence'), os.path.join(H, 'evidence'))
rc = os.path.join(H, 'rc'); open(rc, 'w').write("PS1='$ '\nexport HISTFILE=/dev/null\n")
inp = os.path.join(H, 'inputrc'); open(inp, 'w').write('set enable-bracketed-paste off\n')
env = {'PATH': os.environ['PATH'], 'HOME': os.path.expanduser('~'), 'HISTFILE': '/dev/null', 'TERM': 'xterm-256color', 'INPUTRC': inp, 'LANG': 'C.UTF-8', 'COLUMNS': str(COLS), 'LINES': str(ROWS), 'CUDA_VISIBLE_DEVICES': '', 'LIBGL_ALWAYS_SOFTWARE': '1'}
def snapdir(d):
    try: return {f: [os.path.getsize(os.path.join(d, f)), os.path.getmtime(os.path.join(d, f))] for f in os.listdir(d)}
    except Exception: return {}
OBJDIR = os.path.expanduser('~/.cache/bim_object'); OBJ0 = snapdir(OBJDIR)   # isolation: the witnesses use temp op-logs; the owner's door data must be unchanged
pid, fd = pty.fork()
if pid == 0:
    fcntl.ioctl(0, termios.TIOCSWINSZ, struct.pack('HHHH', ROWS, COLS, 0, 0)); os.chdir(H); os.execvpe('bash', ['bash', '--noprofile', '--rcfile', rc, '-i'], env)
fcntl.ioctl(fd, termios.TIOCSWINSZ, struct.pack('HHHH', ROWS, COLS, 0, 0))
screen = pyte.Screen(COLS, ROWS); stream = pyte.ByteStream(screen); log = open(os.path.join(OUT, 'rec.log'), 'w')
def L(m): print(m); log.write(m + '\n'); log.flush()
def pump(t):
    n = 0
    while True:
        r, _, _ = select.select([fd], [], [], t)
        if not r: return n
        try: d = os.read(fd, 65536)
        except OSError: return n
        if not d: return n
        stream.feed(d); n += len(d)
def text(): return [l.rstrip() for l in screen.display]
T0 = time.time()
def snap(kind, step, what=''):
    rows = []
    for y in range(ROWS):
        runs = []; line = screen.buffer[y]
        for x in range(COLS):
            c = line[x]; a = (c.fg, c.bg, c.bold, c.reverse)
            if runs and runs[-1][1] == a: runs[-1][0] += c.data
            else: runs.append([c.data, a])
        rows.append([[r[0], list(r[1])] for r in runs])
    return {'kind': kind, 'step': step, 'what': what, 'rows': rows, 'cx': screen.cursor.x, 'cy': screen.cursor.y, 'hidden': screen.cursor.hidden, 'text': text(), 't': round(time.time() - T0, 3)}
def settle(expect, quiet, maxs):   # until the cursor line ends with `expect` and nothing has arrived for `quiet` seconds
    t = time.time(); last = time.time()
    while time.time() - t < maxs:
        if pump(0.1): last = time.time()
        cur = text()[screen.cursor.y]
        if cur.rstrip().endswith(expect.rstrip()) and time.time() - last >= quiet: return True
    return False
KEY = {'CtrlL': b'\x0c'}
pump(1.0); settle('$', 0.3, 15); frames = [snap('s', 'start', 'the bash prompt')]; L('§REC start cwd=%s cursor=(%d,%d) line=%r' % (H, screen.cursor.x, screen.cursor.y, text()[screen.cursor.y]))
for st in STEPS:
    sid = st['id']; t0 = time.time(); L('§REC step %s begin' % sid)
    for it in st['do']:
        if 'line' in it:   # typed character by character, then Return
            for ch in it['line']:
                os.write(fd, ch.encode()); pump(0.04); frames.append(snap('k', sid, ch))
            os.write(fd, b'\r'); pump(0.15); frames.append(snap('r', sid, 'Return'))
        elif 'key' in it:
            os.write(fd, KEY[it['key']]); pump(0.25)
        elif 'wait' in it:   # the answer: settled when the cursor line ends with the prompt again
            ok = settle(it['wait'], it.get('quiet', 0.6), it.get('max', 240))
            if it['wait'].strip() == '$' and any(f['step'] == sid and f['kind'] == 'r' for f in frames): frames.append(snap('a', sid, 'answer' + ('' if ok else ' TIMEOUT')))
            L('§REC step %s wait for %r -> %s after %.1f s' % (sid, it['wait'], 'ok' if ok else 'TIMEOUT', time.time() - t0))
            if not ok: L('§REC_FAIL timeout in step ' + sid); json.dump({'rows': ROWS, 'cols': COLS, 'frames': frames}, open(os.path.join(OUT, 'frames.json'), 'w')); sys.exit(1)
    L('§REC step %s done: %.1f s, frames so far %d' % (sid, time.time() - t0, len(frames)))
try: os.kill(pid, signal.SIGHUP)
except Exception: pass
json.dump({'rows': ROWS, 'cols': COLS, 'frames': frames, 'home': H, 'objBefore': OBJ0, 'objAfter': snapdir(OBJDIR)}, open(os.path.join(OUT, 'frames.json'), 'w'))
L('§REC_DONE frames=%d keys=%d returns=%d answers=%d' % (len(frames), sum(f['kind'] == 'k' for f in frames), sum(f['kind'] == 'r' for f in frames), sum(f['kind'] == 'a' for f in frames)))
