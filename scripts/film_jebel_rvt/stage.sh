#!/bin/bash
# ⚠ DO NOT REMOVE — film "Revit Reusability CH 0": stages the files the takes pick, under NEUTRAL paths (privacy by construction: the real chooser shows only these).
# Jebel .rvt (PJAM names MAY show): hard links in /tmp/RevitFiles/. The second project's file (PRIVATE team file, ~/bim-ootb/RVT/): ONE hard link named "Project model.rvt" in /tmp/RevitFiles2/.
# Nothing here prints a private name: counts only. Also copies the instrument + its writers beside a short name so the typed command is short (the binaries are the owner's built ones).
set -e
J=~/Projects/Jebel/"20260925_Issued for Construction - Rev.01 (IFC Submission)/3. Revit Models"
mkdir -p /tmp/RevitFiles /tmp/RevitFiles2 /tmp/RevitInstrument
ln -f "$J/1. Architecture/PJAM - A.rvt" "/tmp/RevitFiles/PJAM - A.rvt"; ln -f "$J/2. Structure/PJAM - S.rvt" "/tmp/RevitFiles/PJAM - S.rvt"; ln -f "$J/5. Mechanical/PJAM-PL.rvt" "/tmp/RevitFiles/PJAM-PL.rvt"
N=$(ls ~/bim-ootb/RVT/*.rvt | wc -l); [ "$N" = 1 ] || { echo "§STAGE FAIL expected exactly one .rvt in the team folder, found $N"; exit 1; }
ln -f ~/bim-ootb/RVT/*.rvt "/tmp/RevitFiles2/Project model.rvt"
I=/tmp/RevitInstrument; B=~/.cache/rvt_bridge   # a short neutral folder: the typed command shows ABSOLUTE tool paths (a relative one failed in the instrument's apply step: nonet_NONE, measured)
cp -f $B/vault-target-origin3/release/rvt-vault $I/rvt-vault; cp -f $B/work/rvtio_nonet.sh $I/rvtio_nonet.sh; chmod +x $I/rvt-vault $I/rvtio_nonet.sh
rm -rf $I/move $I/clone; cp -r $B/rvtmove-bin4 $I/move; cp -r $B/rvtclone-bin4 $I/clone
echo "§STAGE ok jebel_files=$(ls /tmp/RevitFiles | wc -l) second_project_files=$(ls /tmp/RevitFiles2 | wc -l) instrument=$(stat -c %s $I/rvt-vault) bytes"
