#!/bin/bash
# assemble.sh frames_dir bg.png sound.wav out.mp4 : slow parallax background + rendered frames + sound
set -e
ffmpeg -v error -y -loop 1 -framerate 24 -i "$2" -framerate 24 -i "$1/%04d.png" -i "$3" -filter_complex \
"[0]gblur=2.2,scale=w='trunc(1080*(1.04+0.05*t/14)/2)*2':h=-2:eval=frame:flags=bicubic,crop=1080:1920:(iw-1080)/2+6*sin(t*0.5):(ih-1920)/2[b];\
[1]scale=1080:1920:flags=lanczos,unsharp=5:5:0.35[f];[b][f]overlay=shortest=1,vignette=PI/11,eq=contrast=1.04:brightness=0.02:saturation=1.08,format=yuv420p[v]" \
-map "[v]" -map 2:a -c:v libx264 -crf 17 -preset medium -c:a aac -b:a 192k -shortest -movflags +faststart "$4"
