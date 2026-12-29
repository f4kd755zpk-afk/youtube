#!/bin/bash
# Builds the three human-body Shorts into out/. Run ./setup.sh in the repo root first. "build.sh video" keeps the existing audio.
set -e
cd "$(dirname "$0")"; ROOT=../..; mkdir -p build $ROOT/out; pids=()
for i in mites half yellow; do ( [ "$1" = video ] || $ROOT/.venv/bin/python audio.py $i; node render.js $i $ROOT/out/short-body-$i.mp4 ) & pids+=($!); done
for p in "${pids[@]}"; do wait "$p"; done
