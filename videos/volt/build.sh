#!/bin/bash
# Run from an episode folder: ../volt/build.sh NAME [short]  -> out/NAME.mp4 or out/NAME-short.mp4
set -e
NAME=$1; [ "$2" = short ] && { NAME=$NAME-short; export VERT=1; }
B=../../build/$NAME; mkdir -p "$B" ../../out; : > "$B/list.txt"
PY=python3; [ -x ../../.venv/bin/python ] && PY=../../.venv/bin/python
export DUR=$(node -p "require('./draw.js').DUR") GOT=$(node -p "JSON.stringify(require('./draw.js').got||[])")
F=$(node -p "Math.round($DUR*60)"); N=4
$PY audio.py "$B/audio.wav" & pids=($!)
for i in $(seq 0 $((N-1))); do node ../volt/render.js $((F*i/N)) $((F*(i+1)/N)) "$B/p$i.mp4" & pids+=($!); echo "file p$i.mp4" >> "$B/list.txt"; done
for p in "${pids[@]}"; do wait $p; done
ffmpeg -y -loglevel error -f concat -safe 0 -i "$B/list.txt" -i "$B/audio.wav" -c:v copy -af loudnorm=I=-14:TP=-2.5:LRA=11,aresample=192000,alimiter=limit=0.63:level=false:attack=2:release=60,aresample=48000 -ar 48000 -c:a aac -b:a 256k -movflags +faststart -shortest ../../out/$NAME.mp4
