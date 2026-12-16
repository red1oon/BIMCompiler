#!/usr/bin/env python3
# ⚠ DO NOT REMOVE — film "Revit — The Long March" PART VIII "Redemption", TAKE C (chapter 3, beat 8): the REAL save-back request the Modeller's "Save back to Revit…"
# sends (MODELLER_MASTER §RVT-ROUNDTRIP-TOUR T-G5/T-G6: POST /v1/apply = 4-byte length + the change file + the .rvt bytes), posted from a terminal to the running
# local instrument for a file the Modeller cannot hold today (Jebel's cloud models). One Mark change; the per-op answer printed in plain words; the source's
# SHA-256 read before and after and printed only as "unchanged" / "CHANGED" (no hash, no path). Its § line goes to $SAVE_BACK_LOG (the take log), not to the terminal on screen.
# usage: python3 save_back.py <file.rvt> <new Mark>     (port 47800, the instrument's fixed port; Origin = a Viewer origin the instrument accepts)
import sys, os, json, struct, hashlib, urllib.request, urllib.error, time
f, mark = sys.argv[1], sys.argv[2]
b = open(f, 'rb').read(); s0 = hashlib.sha256(b).hexdigest()
d = {"format": "bimootb.rvtdelta", "version": 1, "source": {"sha256": s0, "reader": "rvt-rs 0.29.0 @ 4980cbe"}, "made": {"app": "film save_back.py"},
     "frame": {"fit": "median_shift", "refs": []}, "not_applied_here": [],
     "ops": [{"kind": "set_param", "target": {"element_id": 1, "global_id": "x" * 22, "category": None, "class": None}, "param": {"name": "ALL_MODEL_MARK", "id": -1001203},
              "value": {"kind": "text", "text": mark}, "expect": {"text": None}, "provenance": {"source": "rvt_saved_parameter", "user_action": "film"}}]}
print(f'sending {os.path.basename(f)} ({len(b) / 1e6:.0f} MB), 1 change: Mark = {mark}', flush=True)
j = json.dumps(d).encode(); t0 = time.time()
req = urllib.request.Request('http://127.0.0.1:47800/v1/apply', data=struct.pack('>I', len(j)) + j + b, method='POST', headers={'Content-Type': 'application/octet-stream', 'Origin': 'http://localhost:8000'})
try:
    with urllib.request.urlopen(req, timeout=1800) as r: code, raw = r.status, r.read()
except urllib.error.HTTPError as e: code, raw = e.code, e.read()
n = struct.unpack('>I', raw[:4])[0] if len(raw) >= 4 else 0
try: res = json.loads(raw[4:4 + n]); back = raw[4 + n:]
except Exception: res, back = {'raw': raw[:200].decode('latin1')}, b''
for o in res.get('ops', []):
    print(f'change {o.get("i", 0) + 1}: {o.get("status")}: {(o.get("reason") or "").split(" (RvtIO")[0]}', flush=True)
print(f'file back: {"none" if not back else f"{len(back) / 1e6:.0f} MB"}', flush=True)
s1 = hashlib.sha256(open(f, 'rb').read()).hexdigest()
print(f'your model: {"unchanged" if s0 == s1 else "CHANGED"}', flush=True)
ops = res.get('ops', [])
print(f'§SAVE_BACK code={code} ops={len(ops)} status={[o.get("status") for o in ops]} reason_head={[(o.get("reason") or "")[:70] for o in ops]} back_bytes={len(back)} source_unchanged={s0 == s1} secs={time.time() - t0:.1f}', file=open(os.environ.get('SAVE_BACK_LOG', os.devnull), 'a'), flush=True)
