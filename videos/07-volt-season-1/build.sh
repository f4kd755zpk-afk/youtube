#!/bin/bash
# Joins the five finished episodes (out/02-*.mp4 to out/06-*.mp4) into out/07-volt-season-1.mp4
set -e; cd "$(dirname "$0")"; B=../../build/07-volt-season-1; mkdir -p $B ../../out; : > $B/list.txt
PY=python3; [ -x ../../.venv/bin/python ] && PY=../../.venv/bin/python
part(){ F=$(node -p "Math.round(require('./parts.json').parts[$1].end*60)"); N=$(node -p "require('./parts.json').parts[$1].file")
 node cards.js $1 $B/c$1.mp4
 ffmpeg -y -loglevel error -i ../../out/$N.mp4 -frames:v $F -an -c:v libx264 -preset veryfast -crf 17 -threads 2 -pix_fmt yuv420p -video_track_timescale 15360 -colorspace bt709 -color_primaries bt709 -color_trc bt709 $B/e$1.mp4; }
export -f part; export B
for i in 0 1 2 3 4; do echo "file c$i.mp4" >> $B/list.txt; echo "file e$i.mp4" >> $B/list.txt; done
$PY audio.py $B/audio.wav
printf '%s\n' 0 1 2 3 4 | xargs -P 2 -I{} bash -ec 'part {}'
ffmpeg -y -loglevel error -f concat -safe 0 -i $B/list.txt -i $B/audio.wav -c:v copy -af volume=6dB,aresample=48000,alimiter=limit=0.7:level=false:attack=2:release=60 -c:a aac -b:a 256k -movflags +faststart -shortest ../../out/07-volt-season-1.mp4
