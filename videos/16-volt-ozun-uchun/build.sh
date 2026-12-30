#!/bin/bash
# bash build.sh <source clip> : draws the animation (30 fps, 1080x1920) over the clip's own speech -> out/volt-ozun-uchun.mp4
set -e
SRC=$(realpath "$1"); cd "$(dirname "$0")"; B=../../build/16; mkdir -p $B ../../out
PY=${PY:-../../.venv/bin/python}; export DUR=$(node -p "require('./draw').DUR") CUTS=$(node -p "JSON.stringify(require('./draw').S.map(s=>s.t0))")
ffmpeg -y -v error -i "$SRC" -vn -t 41.8 -ar 48000 -ac 2 -af afade=t=out:st=41.0:d=0.75,loudnorm=I=-15:TP=-2:LRA=11,aresample=48000 $B/speech.wav; $PY audio.py $B/speech.wav $B/mix.wav
F=$(node -p "Math.round($DUR*30)"); p=(); : > $B/l.txt
for i in 0 1 2 3; do node render.js $((F*i/4)) $((F*(i+1)/4)) $B/p$i.mp4 & p+=($!); echo "file p$i.mp4" >> $B/l.txt; done; for q in "${p[@]}"; do wait $q; done
ffmpeg -y -v error -f concat -safe 0 -i $B/l.txt -i $B/mix.wav -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000 -c:a aac -b:a 192k -movflags +faststart -shortest ../../out/volt-ozun-uchun.mp4
