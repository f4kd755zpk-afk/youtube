#!/bin/bash
# Builds the three Shorts into out/. Run ./setup.sh in the repo root first. "build.sh video" keeps the existing audio.
set -e
cd "$(dirname "$0")"; ROOT=../..; mkdir -p build $ROOT/out; pids=()
for i in dragon titanic bag; do ( [ "$1" = video ] || $ROOT/.venv/bin/python audio.py $i; node render.js $i $ROOT/out/short-ocean-$i.mp4 ) & pids+=($!); done
for p in "${pids[@]}"; do wait "$p"; done
