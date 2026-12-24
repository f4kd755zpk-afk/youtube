#!/bin/bash
# Renders the episode to out/02-volt-1-percent.mp4. Needs node, ffmpeg and python3 with numpy.
set -e
cd "$(dirname "$0")"; B=../../build/02; mkdir -p $B ../../out; : > $B/list.txt
PY=python3; [ -x ../../.venv/bin/python ] && PY=../../.venv/bin/python
$PY audio.py $B/audio.wav
F=3420; N=4; pids=()
for i in $(seq 0 $((N-1))); do node render.js $((F*i/N)) $((F*(i+1)/N)) $B/p$i.mp4 & pids+=($!); echo "file p$i.mp4" >> $B/list.txt; done
for p in "${pids[@]}"; do wait $p; done
ffmpeg -y -loglevel error -f concat -safe 0 -i $B/list.txt -i $B/audio.wav -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 256k -movflags +faststart -shortest ../../out/02-volt-1-percent.mp4
