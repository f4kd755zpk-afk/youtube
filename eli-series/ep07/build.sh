#!/bin/bash
# Builds out/eli-ep07.mp4. Run ./setup.sh in the repo root first.
set -e
cd "$(dirname "$0")"; PY=../../.venv/bin/python; mkdir -p build ../../out
[ "$1" = video ] || { $PY ../ep02/tts.py; $PY ../ep02/audio.py; }
N=$(python3 -c "import json;print(int(json.load(open('cues.json'))['total']*30))"); q=$((N/4)); pids=(); : > build/parts.txt
for i in 0 1 2 3; do a=$((i*q)); b=$(((i+1)*q)); [ $i = 3 ] && b=$N; node ../ep02/render.js $a $b build/p$i.mp4 & pids+=($!); echo "file p$i.mp4" >> build/parts.txt; done
for p in "${pids[@]}"; do wait "$p"; done
ffmpeg -y -loglevel error -f concat -i build/parts.txt -i build/mix.wav -c:v copy -af loudnorm=I=-13:TP=-2:LRA=11,aresample=192000,alimiter=limit=0.68:attack=2:release=60:level=false -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart ../../out/eli-ep07.mp4
