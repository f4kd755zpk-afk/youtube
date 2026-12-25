#!/bin/bash
# Builds out/volt-black-hole.mp4. Run ./setup.sh in the repo root first. "build.sh video" keeps the existing audio.
set -e
cd "$(dirname "$0")"; ROOT=../..; mkdir -p build $ROOT/out
[ "$1" = video ] || { $ROOT/.venv/bin/python tts.py; $ROOT/.venv/bin/python audio.py; }
for a in "low 8" "high 38"; do set -- $a; [ -f build/bh-$1.bin ] || $ROOT/.venv/bin/python raytrace.py $1 $2; done
N=$(node -p "Math.floor(require('./cues.json').total*30)"); K=$(nproc); pids=(); : > build/parts.txt
for ((i=0;i<K;i++)); do node render.js $((N*i/K)) $((N*(i+1)/K)) build/part$i.mp4 & pids+=($!); echo "file 'part$i.mp4'" >> build/parts.txt; done
for p in "${pids[@]}"; do wait "$p"; done
ffmpeg -y -loglevel error -f concat -safe 0 -i build/parts.txt -i build/mix.wav -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000,alimiter=limit=0.8:level=disabled" -c:a aac -b:a 192k -shortest -movflags +faststart $ROOT/out/volt-black-hole.mp4
