#!/bin/bash
# bash build.sh <video folder> <output name>: narration, music, 4 parallel renders -> out/<name>.mp4. Run ./setup.sh first.
set -e
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; cd "$1"; PY=$ROOT/.venv/bin/python; mkdir -p build "$ROOT/out"
$PY "$ROOT/lib/neo/tts.py"; $PY audio.py & au=$!
N=$(python3 -c "import json;print(int(json.load(open('build/cues.json'))['total']*30))"); pids=()
for i in 0 1 2 3; do node film.js $((N*i/4)) $((N*(i+1)/4)) build/p$i.mp4 & pids+=($!); done
wait $au; for p in "${pids[@]}"; do wait "$p"; done
printf "file p%d.mp4\n" 0 1 2 3 > build/parts.txt
ffmpeg -y -loglevel error -f concat -i build/parts.txt -i build/mix.wav -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart "$ROOT/out/$2.mp4"
