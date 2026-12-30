#!/bin/bash
# Builds the full video into out/. Run ./setup.sh in the repo root first.
set -e
cd "$(dirname "$0")"; PY=../../.venv/bin/python; OUT=../../out; mkdir -p build "$OUT"
$PY ../lib/tts.py > build/tts.log; $PY ../lib/audio.py
N=$(python3 -c "import json;print(int(json.load(open('cues.json'))['total']*30))"); q=$((N/4)); pids=()
for i in 0 1 2 3; do a=$((i*q)); b=$(((i+1)*q)); if [ $i = 3 ]; then b=$N; fi; node ../lib/render.js $a $b build/p$i.mp4 & pids+=($!); done
for p in "${pids[@]}"; do wait "$p"; done
printf "file p%d.mp4\n" 0 1 2 3 > build/parts.txt
ffmpeg -y -loglevel error -f concat -i build/parts.txt -i build/mix.wav -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart "$OUT/crime-receipt-02-fake-money.mp4"
