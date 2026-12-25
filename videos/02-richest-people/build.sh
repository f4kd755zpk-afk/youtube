#!/bin/bash
# Builds the video into out/. Run ./setup.sh in the repo root first. "build.sh video" keeps the existing audio.
set -e
cd "$(dirname "$0")"; ROOT=../..; mkdir -p build $ROOT/out
[ "$1" = video ] || { $ROOT/.venv/bin/python tts.py; $ROOT/.venv/bin/python audio.py; }
node thumb.js
N=$(python3 -c "import json;print(int(json.load(open('cues.json'))['total']*30))"); pids=(); : > build/parts.txt
for i in 0 1 2 3; do node render.js $((N*i/4)) $((N*(i+1)/4)) build/p$i.mp4 & pids+=($!); echo "file p$i.mp4" >> build/parts.txt; done
for p in "${pids[@]}"; do wait "$p"; done
ffmpeg -y -loglevel error -f concat -i build/parts.txt -i build/mix.wav -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,alimiter=limit=0.8:level=disabled -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart $ROOT/out/volt-richest-people.mp4
