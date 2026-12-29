#!/bin/bash
# big.sh out.jpg s14+1.7 ... : chosen frames, 2 columns
cd "$(dirname "$0")"; O=../../build/bg; rm -rf $O; mkdir -p $O; out=$1; shift; node still.js $O 960 "$@" >/dev/null; ffmpeg -y -loglevel error -pattern_type glob -i "$O/*.jpg" -vf "scale=800:-1,tile=2x$((($#+1)/2)):padding=4" -frames:v 1 ../../build/$out
