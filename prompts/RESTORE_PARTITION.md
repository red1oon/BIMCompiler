# ⚠ DO NOT REMOVE

**Scope:** Give Ubuntu a usable ext4 data partition mounted at `/data`. The owner chooses one of two routes; both are written here.
- **Route A — shrink C:** the owner shrinks Windows C: to free space on the Samsung disk (Disk 0); Ubuntu creates and mounts the partition there. *(Still the owner's preferred plan; the amount is the owner's decision.)*
- **Route B — USB stick:** Ubuntu formats the owner's 58.6 GB USB stick (device "Generic Flash Disk", labelled `UBUNTU 24_0`) and mounts it. The owner allowed this as an alternative.

Touch nothing outside the chosen route. Owner keyword to start this work from Ubuntu: **`restore partition`**, which is the README note pointing here.

**Read the log after every run.** Exit code is not evidence. Every command below writes to a log file; conclusions come from the log only.

**Hard rules**
- Never edit or delete any Windows partition (Disk 0: EFI, MSR, C:, Recovery) except the shrink the owner performs, or the Ubuntu root on the Micron disk (Disk 1).
- Create or format only in the unallocated space (Route A) or on the USB stick (Route B), and only after its gate in B1 passes. Confirm the target by the model and size in the log. If it does not match, stop and report.
- Do not touch `C:\Users\Uzeir\AppData\Local\wsl\...\ext4.vhdx` (WSL disk). It stays on both routes.
- Route B formatting erases the Ubuntu installer on the stick. That is accepted, because B1 checks that Ubuntu is already installed first.

---

## Phase A — Windows side (owner runs, Claude does not) — Route A only

Status: **not yet done.** `SHRINK_MB = 40960` (40 GB) is the recommended value, set 2026-12-29 by advice; it applies only after the Autodesk duplicate removal, which takes C: free space to about 118 GB. Leaving 40 GB shrink gives about 78 GB free on C:, above the ~70 GB (15% of 476 GB) floor. The owner may change it. Without the duplicate removal, C: has 101 GB free, so the shrink must drop to about 30 GB.

1. Open Disk Management → right-click C: → Shrink Volume → enter `SHRINK_MB` (owner's value).
2. Leave the new space **unallocated**. Do not create a volume in Windows.
3. Reboot into Ubuntu.

*Background:* Windows Disk Management can create the partition unformatted, but cannot make it ext4-usable. Ubuntu must format and mount it.

Route B needs no Windows step. Leave the USB stick plugged in when booting Ubuntu.

---

## Phase B — Ubuntu side ("restore partition")

Run from the Ubuntu desktop, in a terminal. Logs go to `~/restore_partition_logs/`.

**B0. Log the starting state**
```
mkdir -p ~/restore_partition_logs
LOG=~/restore_partition_logs/$(date +%Y%m%d-%H%M%S).log
{ lsblk -o NAME,SIZE,FSTYPE,LABEL,MOUNTPOINT,MODEL; sudo parted -l unit GB print free; } | tee "$LOG"
```
Identify the disks from the log by MODEL: Samsung `SAMSUNG MZVL2512HDJD-00BH1` (Route A), USB `Generic Flash Disk` (Route B). Use the device names the log shows, not names assumed here.

**B1. Check the gate.** The log must show (a) the Ubuntu root partition on the Micron disk mounted at `/`, i.e. Ubuntu is installed, and then either:
- Route A: one free-space block at the end of the Samsung disk of at least `SHRINK_MB`; or
- Route B: the USB stick present, ~58.6 GB.

If the gate fails, stop.

**B2. Create the partition**
- Route A: in that free block only (GParted or `parted`), filesystem ext4, label `DATA`.
- Route B: format the whole USB stick as one ext4 partition, label `DATA`.

Record the new device and UUID in the log.
Route B caveat: a USB stick is removable and flash memory is less durable than an SSD; its earlier health status was "Warning". Keep important data copied elsewhere.

**B3. Mount and make it permanent**
```
sudo mkdir -p /data
sudo mount /dev/<new-part> /data
UUID=$(sudo blkid -s UUID -o value /dev/<new-part>)
echo "UUID=$UUID /data ext4 defaults,nofail 0 2" | sudo tee -a /etc/fstab
sudo mount -a
```
`nofail` is required so Ubuntu still boots if the partition is missing or the stick is unplugged.

**B4. Verify (witness, not visual)**
```
{ df -h /data; findmnt /data; lsblk -o NAME,SIZE,FSTYPE,LABEL,MOUNTPOINT; touch /data/.write_test && rm /data/.write_test && echo WRITE_OK; } | tee -a "$LOG"
```
Pass = `WRITE_OK` in the log, the mount shows the expected size, and every other partition is unchanged (same sizes and types as B0).

**B5. Report** the log path and the three values: partition device, size, UUID. Nothing else.

---

## Failure handling
- If any step's log shows an unexpected device, size or partition type: stop, leave the disk as is, report the log line.
- Do not retry a failed write in a loop. Read the log, then decide.

## Log of runs
*(append dated entries here; do not put run status in MEMORY.md)*

### 2026-12-29 — RESUME HERE (state at end of session)

**Decided**
- Shrink C: by `SHRINK_MB = 40960` (40 GB), **only after** the Autodesk duplicate removal, and **only when the owner says so and no WSL run is live** (the other session asked for this).
- Keep the Revit 2025 and 2026 installs, `C:\RvtTwin` whole, and the WSL disk (`ext4.vhdx`, 23.9 GB, growing). Keep ≥ 78 GB free on C: after the shrink.
- Revit 2023 installer: **kept for now; owner's call.** The Revit lane names no use for it.
- AutoCAD 2024: not installed, so its installers are removable (none found as whole folders).

**Done**
- Installed Autodesk products checked (Add/Remove Programs). Revit 2023, 2025, 2026 are installed.
- Whole-folder duplicate plan: 4 folders, 5.97 GB, each file with an identical copy in a kept folder (SHA-256 for the plan).
- Peer session `Revit Windows switch, LFS limit` answered: keep 2025 + 2026, `C:\RvtTwin` whole, room for WSL to grow.
- Nothing has been deleted, shrunk, formatted or copied to the USB.

**In progress when this was written**
- Re-verification of the 4 duplicate folders (each file has an identical copy outside the list) was running in the background. **Its result is not known yet.** Re-run before deleting.

**Open**
- USB has 103 `.rvt` (5.11 GB), 17.56 GB free. It holds trip scratch and sample copies, and the only copies of 7 trip work files.
- PC has 238 project `.rvt` files not on the USB (10.21 GB, mostly OneDrive and `C:\RvtTwin\jebel`). Do not copy all of them.
- **Owner's rule:** export only the worthy project `.rvt` files to IFC for parity. Choose them (no samples, no trip scratch, no experiment outputs), then export.
- **Route B (format the USB) erases the USB's `.rvt` files and backups.** Do not format until the worthy files are off it.

**Next, in order**
1. Read the duplicate re-verification result. If every file has a copy outside the list, delete the 4 folders and re-check C: free space.
2. Choose the worthy project `.rvt` files; list them in a log; copy them to the USB or a durable folder.
3. Owner decides Revit 2023 installer and the shrink. Shrink only with the owner's go-ahead and no WSL run live.

### 2026-12-29 (later) — duplicate removal done; shrink size needs the owner
Logs (outside the repo): `C:\Users\Uzeir\restore_partition_logs\` (`verify_dups.log`, `delete_dups.log`, `rvt_all.tsv`).

**Done**
- Re-verification: `files_checked=1750 without_copy=0 verdict=PASS`.
- Deleted 3 of the 4 folders (Navisworks 2024 `(1)`, both Desktop Connector folders).
- **Kept** the Navisworks 2026 folder: 24 installed-product entries record it as `InstallSource` (repair/uninstall may need it). The earlier plan did not check this; do not delete it.
- C: free: 98.46 → 103.36 GiB.

**Correction**
- The "about 118 GB free after duplicate removal" above was wrong. So `SHRINK_MB = 40960` would leave about 63 GiB, under both floors (78 and ~70).
- At 103.36 GiB free: shrink ≤ 25600 MB leaves ≈ 78 GiB; ≤ 34000 MB leaves ≈ 70 GiB. Re-check free space on the day.

**Open (owner)**
- `SHRINK_MB`: recommended 25600.
- `.rvt` candidates: `rvt_all.tsv` lists 174 non-backup files, 8.49 GB (scanned the user profile, `C:\RvtTwin`, `C:\Dev`; not compared with the USB). Route A does not touch them, so no copy is needed before a shrink; copying matters only before Route B or for the IFC export.

### 2026-12-30 — Route B CLOSED; owner asked for 50 GB (Route A)
- **Do not format the USB stick.** It now carries Revit files for Ubuntu (43.7 GB used, reported by the Revit session). Route B is withdrawn. Eject it properly before rebooting.
- Owner wants 50 GB for Ubuntu: `SHRINK_MB = 51200`. The Revit session reported it is finished, so the shrink may proceed (the owner performs it).
- Measured today: C: free 81.51 GiB (was 102.72 on 2026-12-29), so 51200 MB leaves about 31 GiB. WSL was still running. `hiberfil.sys` 12.68 GiB, `pagefile.sys` 24 GiB, WSL disk 41.22 GiB.
- Keep `C:\RvtTwin`, the WSL distro `Ubuntu-24.04` and `C:\Users\Uzeir\.cache\rvt_windows`.

**Owner's decision 2026-12-30 (supersedes the 50 GB line above):** "Give Ubuntu less. Play safe." `SHRINK_MB = 30720` (30 GB). Leaves about 51 GiB free on C: at 81.51 GiB measured. Hibernation stays on. Phase B gate A: free block of at least 30720 MB.

### 2026-12-30 08:20 — shrink attempted (owner: "You do it for me"), nothing changed
- Log: `C:\Users\Uzeir\restore_partition_logs\shrink.log`: `STOP: Windows can only shrink 2591367168 bytes`, `verdict=FAIL`. Script: `shrink.ps1` beside it (elevated, guarded against shrinking twice).
- Blocker (Application event 259): `\pagefile.sys::$DATA`.
- Fix, awaiting the owner's go for a restart: (1) as admin, turn off automatic page file, remove it, `powercfg /h off`; (2) restart; (3) run `shrink.ps1`; (4) restore automatic page file and `powercfg /h on`; restart again.

### 2026-12-30 — owner approved the restart; resume with "continue shrink"
Scripts in `C:\Users\Uzeir\restore_partition_logs\`: `phase1.ps1` (page file + hibernation off, saves `settings_before.json`), then restart, then **`phase2.ps1`** elevated:
`Start-Process powershell -Verb RunAs -Wait -ArgumentList '-NoProfile','-ExecutionPolicy','Bypass','-File','C:\Users\Uzeir\restore_partition_logs\phase2.ps1'`
It runs `shrink.ps1` and restores the settings. Read `shrink.log` and `phase2.log`, then restart once more. Until `phase2.log` shows `restore_verdict=PASS`, the page file is off: keep heavy apps closed.

### 2026-12-30 08:27 — Phase A DONE: C: shrunk by 30 GB
- `shrink.log`: `shrunk_by=32212254720 unallocated=32212254720 free_on_C=94519963648`, `verdict=PASS`. EFI, Reserved and Recovery are unchanged in the log.
- `phase2.log`: `restored: auto=True hiberboot=0`, `restore_verdict=PASS`. The page file returns at the next Windows restart; Fast Startup stays off.
- The free 30 GB block sits **between C: and the Recovery partition**, not at the end of the disk as B1 says. Phase B: use that block (offset 478687526912, size 32212254720).
- Next: restart Windows once, eject the USB stick properly, boot Ubuntu, run Phase B (`restore partition`, Route A).

### 2026-12-30 08:37 (Ubuntu) — Phase B DONE (Route A); nothing left to do here
- Log: `~/restore_partition_logs/`, the file named in `LATEST` there; beside it the partition table before and after, and the old `fstab`.
- B1 `verdict=PASS`: Samsung model, Ubuntu root on the Micron disk, free block at offset 478687526912, size 32212254720, matched to the byte.
- Device `/dev/nvme1n1p5`, 30 GB, ext4, label `DATA`, UUID `a24217ca-d86c-4000-af12-5367f160942d`, mounted at `/data` from `fstab` with `nofail`.
- B4 `WRITE_OK`. The table before and after differs by the one new line (partition 5); `sgdisk -v`: no problems found.
- Not tested: a reboot (the mount was made by `mount -a` from the same `fstab` line).
- The USB stick was not formatted or changed. Its folder `rvt_luggage/windows_side_2026-12-29/` is copied to `/data/rvt_windows_side_2026-12-29/` (61 files, same bytes); everything else in the stick's `rvt_luggage/` was already in `~/rvt_luggage` (compared by path and size, not by hash).
