# Writing back to a Revit `.rvt` file

**For developers.** Status on 2026-12-15: **proven on one value, not yet a feature.** There is no button for it in the Viewer or the
Modeller. This page records how it works, what has been proven, and how to repeat the proof. The full lab notes are in
`prompts/MODELLER_MASTER.md` (§RVT-PAGE-HANDLER, §RVT-ROUNDTRIP-B) in this repository.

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

## What has been proven (A0: one value)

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

**Not proven yet:** any value other than a same-length text value; edits in a stream's last page; Revit itself opening the file. Under
the project owner's rule, our checks plus the independent checker are the proof. Revit opening the file is optional extra evidence.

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
