#!/bin/bash
# ⚠ DO NOT REMOVE — FILM FACTORY: one lesson in; the test, the help page, the tip and the film out (prompts/FILM_FACTORY.md §3). READ each log. Films are never pushed, only lessons, scripts and logs.
#   OO=<bim-ootb tree> bash build.sh <lesson name> test            every step done and judged, about half a minute
#   OO=<bim-ootb tree> bash build.sh <lesson name> all <version>   voice, take, cut, closer, page, checks, and the folder to hand over
#   ... or one stage: voice | take | stills (one picture a step, for the page of a lesson with no film) | cut | page | film <version>
#   A lesson of the ERP: erp/02
#   CAPPED=1 when the whole build already runs inside one capped scope (a session's door): the stages then open none of their own, so the cap holds for all of them
set -e
E=$(cd "$(dirname "$0")" && pwd); F=$E/..; N=$1; LF=$(ls $F/lessons/$N*.json | head -1); P=; case $N in */*) P=$(dirname $N)_;; esac; W=~/.cache/film_factory/$P$(basename $LF .json); V=${3:-v1}; PY=~/.local/share/film_narration/venv/bin/python; Q="jobq systemd-run --user --scope -q -p MemoryMax=5G -p MemorySwapMax=0"; Q2="jobq -w 2 systemd-run --user --scope -q -p MemoryMax=5G -p MemorySwapMax=0"; [ -z "$CAPPED" ] || Q= Q2=; export OMP_NUM_THREADS=4 PYTHONDONTWRITEBYTECODE=1; mkdir -p $W
say() { grep -hE "$1" $2 | cut -c1-300 || true; }
tst() { $Q2 node $E/run.js $LF rehearse $W > $W/rehearse.log 2>&1 || true; say '§LESSON' $W/rehearse.log; }
voice() { $Q $PY $E/voice.py $LF $W > $W/voice.log 2>&1; say '§VOICE' $W/voice.log; }
take() { $Q2 node $E/run.js $LF take $W > $W/take.log 2>&1 || true; say '=FAIL|§LESSON ' $W/take.log; grep -q 'mode=take.*verdict=PASS' $W/take.log; }
stills() { $Q2 node $E/run.js $LF stills $W > $W/stills.log 2>&1 || true; say '=FAIL|§LESSON ' $W/stills.log; grep -q 'mode=stills.*verdict=PASS' $W/stills.log; }
cut_() { $Q python3 $E/cut.py $LF $W > $W/cut.log 2>&1; say '§CUT|§KEYS_V|Error' $W/cut.log; }
page() { python3 $E/page.py $LF $W; }
film() { T=$(python3 -c "import json;print(json.load(open('$LF'))['title'].replace(' ','_'))"); M=$(python3 -c "import json;print(json.load(open('$E/apps.json'))[json.load(open('$LF')).get('app','modeller')]['film'])"); O=~/Videos/_drafts/${M}_$(basename $LF | cut -c1-2)_${T}_EN_${V}; mkdir -p $O; [ -e $O/film.mp4 ] && { echo "§BUILD_FAIL $O/film.mp4 exists: give a new version"; exit 1; }
  if [ ! -e $W/closer.mp4 ] || [ $W/card_last.png -nt $W/closer.mp4 ]; then rm -f $W/closer*.mp4; $Q python3 $F/../film_closer/closer.py ~/.local/share/film_narration/closer $W/card_last.png $W/closer_silent.mp4 > $W/closer.log 2>&1; $Q python3 $F/../film_closer/tension.py $W/closer_silent.mp4 $W/closer.mp4 >> $W/closer.log 2>&1; fi; say 'VERDICT' $W/closer.log
  $Q ffmpeg -v error -y -i $W/body.mp4 -i $W/closer.mp4 -filter_complex "[0:v]setsar=1,fps=24[a];[1:v]scale=1920:1080,setsar=1,fps=24[b];[0:a]aformat=sample_rates=48000:channel_layouts=stereo[x];[1:a]aformat=sample_rates=48000:channel_layouts=stereo[y];[a][x][b][y]concat=n=2:v=1:a=1[v][s]" -map "[v]" -map "[s]" -threads 4 -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart $O/film.mp4
  $Q ffmpeg -v error -y -i $O/film.mp4 -vf scale=1280:-2 -threads 4 -c:v libx264 -crf 24 -c:a aac -b:a 128k -movflags +faststart $O/film_phone.mp4; cp -r $W/page $O/; cp $W/page/youtube.txt $O/
  $Q $PY $E/checks.py $LF $W $O/film.mp4 > $W/checks.log 2>&1 || true; say '_VERDICT|§FILM_CHECKS|Error' $W/checks.log; echo "§BUILD $O dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $O/film.mp4)"; }
case $2 in test) tst;; voice) voice;; take) take;; stills) stills;; cut) cut_;; page) page;; film) film;; all) voice; take; cut_; page; film;; *) echo "stage? test voice take stills cut page film all";; esac
