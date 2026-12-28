#!/bin/bash
# Builds the three black hole Shorts into out/. Run ./setup.sh in the repo root first. "build.sh video" keeps the existing audio.
set -e
cd "$(dirname "$0")"; ROOT=../..; mkdir -p build $ROOT/out; pids=()
H=../../videos/04-black-hole; for a in "low 8" "high 38"; do set -- "$1" $a; [ -f $H/build/bh-$2.bin ] || (mkdir -p $H/build; cd $H; $ROOT/.venv/bin/python raytrace.py $2 $3); done
for i in minute noodle marble; do ( [ "$1" = video ] || $ROOT/.venv/bin/python audio.py $i; node render.js $i $ROOT/out/short-hole-$i.mp4 ) & pids+=($!); done
for p in "${pids[@]}"; do wait "$p"; done
