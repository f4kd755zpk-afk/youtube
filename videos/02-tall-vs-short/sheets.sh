#!/bin/bash
# sheets.sh: 3 frames of every shot as contact sheets (build/sh/sheet_*.jpg). Optional args: shot numbers.
cd "$(dirname "$0")"; O=../../build/sh; rm -rf $O; mkdir -p $O
L=${@:-$(seq 0 67)}; A=(); for i in $L; do A+=("s$i+D.2" "s$i+D.5" "s$i+D.85"); done
n=${#A[@]}; for k in 0 1 2 3; do a=(); for ((j=k*3;j<n;j+=12)); do a+=("${A[@]:j:3}"); done; [ ${#a[@]} -gt 0 ] && node still.js $O/p$k 480 "${a[@]}" >/dev/null & done; wait
mkdir $O/all; for f in $O/p*/*.jpg; do b=$(basename $f); s=${b#*_s}; mv $f $O/all/$(printf %03d ${s%%+*})_${s#*+}; done
ffmpeg -y -loglevel error -pattern_type glob -i "$O/all/*.jpg" -vf "scale=426:-1,tile=6x6:padding=3" $O/sheet_%02d.jpg; ls $O/*.jpg
