#!/bin/bash
# strip.sh out.jpg shot from to : 12 frames of one shot in a row, to judge the motion
cd "$(dirname "$0")"; a=(); for i in $(seq 0 11); do a+=("s$2+$(python3 -c "print(round($3+($4-$3)*$i/11,3))")"); done; O=../../build/st_$1; rm -rf $O; node still.js $O 640 "${a[@]}" >/dev/null; ffmpeg -y -loglevel error -pattern_type glob -i "$O/*.jpg" -vf "scale=520:-1,tile=4x3:padding=3" -frames:v 1 ../../build/$1
