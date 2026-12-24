#!/bin/bash
# Builds the main video and the three Shorts into out/. Run ./setup.sh in the repo root first.
set -e
cd "$(dirname "$0")"; ROOT=../..; PY=$ROOT/.venv/bin/python; OUT=$ROOT/out
mkdir -p build "$OUT"
$PY tts.py; $PY audio.py; node thumb.js
N=$(python3 -c "import json;print(int(json.load(open('cues.json'))['total']*30))"); q=$((N/4)); pids=()
for i in 0 1 2 3; do a=$((i*q)); b=$(((i+1)*q)); if [ $i = 3 ]; then b=$N; fi; node render.js $a $b build/p$i.mp4 & pids+=($!); done
for p in "${pids[@]}"; do wait "$p"; done
printf "file p%d.mp4\n" 0 1 2 3 > build/parts.txt
ffmpeg -y -loglevel error -f concat -i build/parts.txt -i build/mix.wav -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart "$OUT/100k-in-america.mp4"
$PY stts.py
node shorts.js 1 "$OUT/short1-same-salary.mp4"
node shorts.js 2 "$OUT/short2-one-vs-four-homes.mp4"
node shorts.js 3 "$OUT/short3-same-lifestyle.mp4"
