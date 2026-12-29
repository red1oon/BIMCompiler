# ⚠ DO NOT REMOVE

**Scope:** Give Ubuntu a usable ext4 data partition mounted at `/data`, using the owner's 58.6 GB USB stick (the one labelled `UBUNTU 24_0`, device "Generic Flash Disk"). This route was chosen by the owner **instead of shrinking Windows C:**, so no Windows partition changes. Touch nothing else. Owner keyword to start this work from Ubuntu: **`restore partition`**.

**Read the log after every run.** Exit code is not evidence. Every command below writes to a log file; conclusions come from the log only.

**Hard rules**
- Never edit or delete any Windows partition (Disk 0: EFI, MSR, C:, Recovery) or the Ubuntu root on the Micron disk (Disk 1).
- Format only the USB stick, and only after the gate in B1 passes. Confirm the target by model `Generic Flash Disk` and size ~58.6 GB in the log. If it does not match, stop and report.
- Do not touch `C:\Users\Uzeir\AppData\Local\wsl\...\ext4.vhdx` (WSL disk). It stays.
- **Formatting the USB erases the Ubuntu installer on it.** That is accepted, because the installer is only needed to install Ubuntu, and B1 checks that Ubuntu is already installed first.

---

## Phase A — Windows side: none

The shrink of C: is **dropped** (owner, 2026-12-29). Nothing to do in Windows. Leave the USB stick plugged in when booting Ubuntu.

*Background, for the record:* if the shrink route were ever used, Windows Disk Management could create the partition unformatted, but could not make it ext4-usable. Ubuntu would still have to format and mount it.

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

**B1. Check the gate.** The log must show (a) the Ubuntu root partition on the Micron disk mounted at `/`, i.e. Ubuntu is installed, and (b) the USB stick present as `Generic Flash Disk`, ~58.6 GB. If either fails, stop.

**B2. Format the USB stick** as one ext4 partition, label `DATA`. Use the whole stick, nothing else. Record the new device and UUID in the log.
Caveat for the record: a USB stick is removable and flash memory is less durable than an SSD; its earlier health status was "Warning". Keep important data copied elsewhere.

**B3. Mount and make it permanent**
```
sudo mkdir -p /data
sudo mount /dev/<new-part> /data
UUID=$(sudo blkid -s UUID -o value /dev/<new-part>)
echo "UUID=$UUID /data ext4 defaults,nofail 0 2" | sudo tee -a /etc/fstab
sudo mount -a
```
`nofail` is required so Ubuntu still boots when the stick is unplugged.

**B4. Verify (witness, not visual)**
```
{ df -h /data; findmnt /data; lsblk -o NAME,SIZE,FSTYPE,LABEL,MOUNTPOINT; touch /data/.write_test && rm /data/.write_test && echo WRITE_OK; } | tee -a "$LOG"
```
Pass = `WRITE_OK` in the log, the mount shows the expected size, and the Micron and Samsung partitions are unchanged (same sizes and types as B0).

**B5. Report** the log path and the three values: partition device, size, UUID. Nothing else.

---

## Failure handling
- If any step's log shows an unexpected device, size or partition type: stop, leave the disk as is, report the log line.
- Do not retry a failed write in a loop. Read the log, then decide.

## Log of runs
*(append dated entries here; do not put run status in MEMORY.md)*
