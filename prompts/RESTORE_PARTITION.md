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
