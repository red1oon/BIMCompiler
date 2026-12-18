# rvtmove moved (one copy)

`rvtmove` (the small .NET console that calls RvtIO's public `RvtWriter.Rewrite`) now lives with the instrument that ships it:
bim-ootb `tools/rvt-vault/rvtmove/` (`prompts/RVT_LANE.md` §RVT-ONE-APPLY, 2026-12-18). The instrument (`tools/rvt-vault`) plans
move / retype / delete and calls it; the release workflow publishes it beside RvtIO.Cli in `rvtio/`.

Lane build (RvtIO already built at the pin 14db78c), in bim-ootb `tools/rvt-vault/rvtmove`:

    RVTIO_BIN=~/.cache/rvt_bridge/src/RvtIO/src/RvtIO/bin/Release/net8.0 dotnet build -c Release -o ~/.cache/rvt_bridge/rvtmove-bin4

The research scripts here that still write by themselves (`w_rvt_move.py`, `w_rvt_move_learn.py` without `--tuples`) take its
`rvtmove.dll` from the folder `RVTMOVE_BIN` (default `~/.cache/rvt_bridge/rvtmove-bin`); the shipped kinds go through `rvt_shipped.py` (`RVTMOVE_EXE` = the apphost).
Credit: RvtIO (MIT, IOExtend / mahach666) does every byte of the container.
