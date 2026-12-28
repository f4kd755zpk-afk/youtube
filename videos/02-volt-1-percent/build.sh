#!/bin/bash
# ./build.sh          -> out/02-volt-1-percent.mp4 (1920x1080)
# ./build.sh short    -> out/02-volt-1-percent-short.mp4 (1080x1920, starts 0.9 s in)
# Needs node, ffmpeg and python3 with numpy.
set -e
cd "$(dirname "$0")"; NAME=02-volt-1-percent; FROM=0; F=3420
if [ "$1" = short ]; then NAME=$NAME-short; FROM=54; export VERT=1; fi
B=../../build/$NAME; mkdir -p "$B" ../../out; : > "$B/list.txt"
PY=python3; [ -x ../../.venv/bin/python ] && PY=../../.venv/bin/python
$PY audio.py "$B/audio.wav" & pids=($!)
N=4; L=$((F-FROM))
for i in $(seq 0 $((N-1))); do node render.js $((FROM+L*i/N)) $((FROM+L*(i+1)/N)) "$B/p$i.mp4" & pids+=($!); echo "file p$i.mp4" >> "$B/list.txt"; done
for p in "${pids[@]}"; do wait $p; done
SS=$(awk "BEGIN{print $FROM/60}")
ffmpeg -y -loglevel error -f concat -safe 0 -i "$B/list.txt" -ss $SS -i "$B/audio.wav" -c:v copy -af loudnorm=I=-14:TP=-2.5:LRA=11 -ar 48000 -c:a aac -b:a 256k -movflags +faststart -shortest ../../out/$NAME.mp4
