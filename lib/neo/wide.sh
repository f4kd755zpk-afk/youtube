#!/bin/bash
# [NEO_LANG=ky] bash wide.sh <absolute video folder> <output name>: 16:9 version of an already built video, same voice and mix -> out/<name>.mp4
set -e
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; cd "$1"; export NEO_WIDE=1; B=build; [ "$NEO_LANG" = ky ] && B=build/ky; D=$B/wide; mkdir -p $D
N=$(python3 -c "import json;print(int(json.load(open('$B/cues.json'))['total']*30))"); pids=()
for i in 0 1 2 3; do node film.js $((N*i/4)) $((N*(i+1)/4)) $D/p$i.mp4 & pids+=($!); done
for p in "${pids[@]}"; do wait "$p"; done
printf "file p%d.mp4\n" 0 1 2 3 > $D/parts.txt
ffmpeg -y -loglevel error -f concat -i $D/parts.txt -i $B/mix.wav -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart "$ROOT/out/$2.mp4"
