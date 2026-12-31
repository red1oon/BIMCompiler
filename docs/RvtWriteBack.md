# Writing back to a Revit `.rvt` file

**For developers.** This page records what can be written back into a `.rvt`, how it works, and how to repeat the proof. In the Modeller it is **Export ▸ Save back to Revit (trial)…** ([Modeller guide](ModellerGuide.md)).

## What can be saved back today (1 January 2027)
Always into a **copy**; the file you opened is never changed. An edit is written only if this table allows it; every other edit is listed on screen as not written, with the reason.

| Edit | Element | Files saved by Revit |
|---|---|---|
| Mark | door | 2024, 2025, 2026 |
| Mark | wall | 2024, 2026 |
| Mark | window | 2024, 2026 |
| Comments | door | 2024, 2026 |
| Comments | wall | 2024, 2025, 2026 |
| Comments | window | 2024, 2025, 2026 |
| Move | column | 2024 |
| Move | straight duct | 2025, 2026 |
| Move | straight pipe | 2025, 2026 |
| Move | wall | 2024 |
| Length | straight duct | 2025, 2026 |
| Length | straight pipe | 2025, 2026 |
| Change of type | door | 2024 |
| Delete | column | 2024 |
| Place a new one (by the walk) | sanitary fixture | 2025 |

- **Proven** here means: written into public sample files, then read back by two independent readers with every other element unchanged. **Revit itself has opened** a file with a new window Mark (2024); the public test of 17 December also covers wall and column moves, a door's change of type and a deleted element ([Modeller guide](ModellerGuide.md)). The other rows have not been opened in Revit yet.
- **A pipe or duct moves alone:** its fittings stay, and the page says so. Close the joints in Revit. One that carries insulation is not written: the insulation would stay behind, and the page names it.
- **Not written yet:** a wall's height and offsets, levels, grids, a door's or window's move on its own, fittings, equipment, and anything drawn new in the Modeller.
- **Use local instrument 0.5.5 or newer** for the length of a pipe or duct, 0.5.4 for the rest ([downloads](https://github.com/red1oon/bim-ootb/releases)). Many moved parts are written in one go: ten pipes do not take ten times as long.

*The table is taken from `modeller/rvt_write_capability.json` in bim-ootb, the same file the program obeys.*

## The goal

A user opens a `.rvt` in our tools, edits it, and hands back a `.rvt` that Revit users can keep working in. There are two routes:

- **Route B, through Revit.** The Modeller writes a *change file* (`<model>.rvtdelta.json`). A small Revit add-in applies it, and Revit
  writes the file itself. The change-file writer is built (`modeller/rvt_delta.js`, witness `W-RVTDELTA-MAKE`). The add-in is not.
- **Route A, by our own code.** We write the changed bytes into the `.rvt` directly, with no Revit anywhere. This page is about Route A.

## What a `.rvt` asks of a writer

A `.rvt` is a compound file (the same container as old `.doc` files). The model data sits in streams, mostly `Partitions/<n>`. Three
layers of checks protect it, and an edit must keep all three right:

| Layer | What it is | Who measured it |
|---|---|---|
| **Page seals** | Each stream is stored in pages of 65,249 bytes: 64,896 bytes of data and 353 check bytes. The check bytes are a Hamming code: the page is read as 255 interleaved lanes, each with 11 check bits. The last, shorter page uses its own smaller code. | RvtIO (MIT) published the layout. Our port reproduces Revit's check bytes on **9,662 of 9,662** full pages and all **423 of 423** paged streams of 8 Revit 2025 files. |
| **Compressed members** | The data is a chain of gzip members, each about 128 KB unpacked, with its own CRC-32 and size. | Ours: with the page seals removed, all 6,537 members of one partition check out. |
| **Record checksums** | Each element's record carries an Adler-32 of its body. | RvtIO's reader. Our first attempt missed this. RvtIO's checker caught it. |

## How it began (A0: one value, 15 December 2026)

In a **copy** of a real model, one 6-character text value of one material was changed by one letter. Then:

1. The value **and** its record's Adler-32 were changed together.
2. The compressed member was rebuilt to **exactly** its old length. Revit's compressor is not standard zlib, so our encoder pads with one
   stored block of the exact size needed (still a standard DEFLATE stream).
3. Only the two pages that member touches were resealed. Everything else in the file is byte for byte the original.

**Checks, all passing:**

- **Ours (`W-RVT-A0`, 5 of 5).** Every paged stream verifies. Only the edited stream differs. Unpacked, exactly 4 bytes differ, all inside the
  planned value and its checksum. All 6,537 member CRCs are right. The reader's element list differs only in that element, and shows the
  new value.
- **A deliberate failure.** The same edit with the old, stale seals is rejected at page 69. So "it opens back" is a real test here,
  not a circular one.
- **Independent (RvtIO `save-as --check`).** It accepts the copy on all three layers: page seals, framing and record checksums.


## How to repeat it

The scripts are in `scripts/rvt_bridge/`. Logs and edited copies go outside the repository (`~/.cache/rvt_bridge/runs/`). Never
commit a private model or its output.

```
python3 scripts/rvt_bridge/w_rvt_pages_verify.py MODEL.rvt [...]     # page seals: every paged stream, plus the bit-flip tests
python3 scripts/rvt_bridge/w_rvt_page_codec.py STREAM.raw 0 --rvt MODEL.rvt [...]   # the encoder against Revit's own pages
# A0 (run inside the cache folder that holds the stream dump): a0/a0_members.py, a0/a0_edit2.py, then
python3 scripts/rvt_bridge/w_rvt_a0_verify.py ORIG.rvt EDITED.rvt EDIT.json <rvt-rs>/target/release/rvt-elements
rvtio save-as EDITED.rvt --check                                     # the independent check (RvtIO, built from source)
```

`scripts/rvt_bridge/rvt_pages.py` is the one place that seals and checks pages. It is a port of RvtIO's `PageCodec.cs`, and keeps
RvtIO's MIT notice.

## Credits

- **RvtIO** (MIT, mahach666): the page-code layout, the record framing, the independent checker. RvtIO can already write verified
  parameter edits itself (`rvtio set-parameter`). **Decided 2026-12-16: RvtIO is the write engine for parameter hand-back** (we do not fork it);
  our page code and checks stay as the independent second judge. It edits parameters and wall offsets on local, non-workshared Revit
  2020–2027 files; it refuses cloud and workshared models, and it does not move or delete elements.
- **reviter**: the documentation that pointed us to the page code.
- **rvt-rs** (Apache-2.0): the clean-room reader our Viewer trial uses, and the element dump used in the checks.

## Related

- [BIM Viewer Guide: Open a Revit .rvt file (trial)](BIMUserGuide.md#open-a-revit-rvt-file-trial)
- [Developer Guide](DeveloperGuide.md)
