#!/bin/bash
# Renders the film in 4 parallel workers, 10 s parts. Finished parts are kept, so it can be re-run after a stop.
# Needs: apt install fluidsynth fluid-soundfont-gm (music).
# Sounds: vidIQ library WAVs in build/sfx (names used in story.js). Result: out/02-tall-vs-short-ky.mp4 (Kyrgyz captions) and -en.mp4 (English)
set -e; cd "$(dirname "$0")"; R=../../build/r; mkdir -p $R ../../out; FPS=24
N=$(node -e "require('./server').open(320,24,()=>{}).then(async s=>{console.log(await s.pg.evaluate(()=>Math.round(TOTAL*24)));await s.close()})")
part(){ a=$1; o=$2/p$(printf %05d $a); [ -f $o.en.mp4 ] && exit 0; b=$((a+240)); [ $b -gt $3 ] && b=$3; node render.js 1920 24 $a $b $o && echo part $a; }; export -f part
seq 0 240 $((N-1)) | xargs -P4 -I{} bash -c "part {} $R $N"
node still.js ../../build/st 320 cues > ../../build/cues.json
../../.venv/bin/python music.py ../../build && ../../.venv/bin/python audio.py ../../build
for l in ky en; do
  ls $R/p?????.$l.mp4 | sed "s#.*/#file '#;s/\$/'/" > $R/$l.txt
  ffmpeg -y -loglevel error -f concat -safe 0 -i $R/$l.txt -i ../../build/mix.wav -c:v copy -c:a aac -b:a 192k -movflags +faststart ../../out/02-tall-vs-short-$l.mp4
done
echo DONE
