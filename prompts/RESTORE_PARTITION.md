# ⚠ DO NOT REMOVE

**Scope:** Claim the unallocated space on the Samsung disk (Disk 0) that the owner frees by shrinking Windows C:, turn it into a usable ext4 data partition mounted in Ubuntu, and touch nothing else. Owner keyword to start this work from Ubuntu: **`restore partition`**.

**Read the log after every run.** Exit code is not evidence. Every command below writes to a log file; conclusions come from the log only.

**Hard rules**
- Never edit or delete the Windows partitions (Disk 0 partitions 1–4: EFI, MSR, C:, Recovery) or any partition on Disk 1 (Micron, Ubuntu root). Only create in unallocated space.
- Never format anything that Ubuntu does not show as the new partition. Never click "Format" in a Windows prompt for this disk.
- Do not touch `C:\Users\Uzeir\AppData\Local\wsl\...\ext4.vhdx` (WSL disk). It stays.
- Before any write, confirm the target by model name `SAMSUNG MZVL2512HDJD-00BH1` and by the free-space size in the log. If either does not match, stop and report.

---

## Phase A — Windows side (owner runs, Claude does not)

Status: **not yet done.** The shrink amount is the owner's decision; this file does not invent one.

1. Open Disk Management → right-click C: → Shrink Volume → enter `SHRINK_MB` (owner's value).
2. Leave the new space **unallocated**. Do not create a volume in Windows.
3. Reboot into Ubuntu.

Phase A is done when the Ubuntu log shows unallocated space on the Samsung disk of at least `SHRINK_MB`.

*Note:* Windows Disk Management can create a simple volume with "Do not format" selected, but it cannot make it usable (no ext4). So creation and formatting are done from Ubuntu in Phase B.

---

## Phase B — Ubuntu side ("restore partition")

Run from the Ubuntu desktop, in a terminal. Logs go to `~/restore_partition_logs/`.

**B0. Log the starting state**
```
mkdir -p ~/restore_partition_logs
LOG=~/restore_partition_logs/$(date +%Y%m%d-%H%M%S).log
{ lsblk -o NAME,SIZE,FSTYPE,LABEL,MOUNTPOINT,MODEL; sudo parted -s /dev/nvme0n1 unit GB print free; } | tee "$LOG"
```
(Confirm the Samsung device name in the log: it is the disk whose MODEL is `SAMSUNG MZVL2512HDJD-00BH1`. The name may not be `nvme0n1`; use the one from the log.)

**B1. Check the gate.** The log must show, on the Samsung disk, one free-space block at the end of the disk of at least `SHRINK_MB`. If not, stop: Phase A is not done.

**B2. Create the partition** in that free block only (GParted or `parted`), filesystem ext4, label `DATA`. Record the new partition number in the log.

**B3. Mount and make it permanent**
```
sudo mkdir -p /data
sudo mount /dev/<new-part> /data
UUID=$(sudo blkid -s UUID -o value /dev/<new-part>)
echo "UUID=$UUID /data ext4 defaults,nofail 0 2" | sudo tee -a /etc/fstab
sudo mount -a
```
`nofail` is required so Ubuntu still boots if the disk is ever missing.

**B4. Verify (witness, not visual)**
```
{ df -h /data; findmnt /data; lsblk -o NAME,SIZE,FSTYPE,LABEL,MOUNTPOINT; touch /data/.write_test && rm /data/.write_test && echo WRITE_OK; } | tee -a "$LOG"
```
Pass = `WRITE_OK` in the log, the mount shows the expected size, and the Windows partitions are unchanged (same sizes and types as B0).

**B5. Report** the log path and the three values: partition device, size, UUID. Nothing else.

---

## Failure handling
- If any step's log shows an unexpected device, size or partition type: stop, leave the disk as is, report the log line.
- Do not retry a failed write in a loop. Read the log, then decide.

## Log of runs
*(append dated entries here; do not put run status in MEMORY.md)*
