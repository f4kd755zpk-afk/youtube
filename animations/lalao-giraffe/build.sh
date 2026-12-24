#!/bin/bash
# Rebuilds the clip into out/. Needs python 3.13 and ffmpeg; about 1.5-2 hours on 4 CPU cores.
set -e
cd "$(dirname "$0")"; mkdir -p build/frames ../../out
[ -d build/venv ] || python3 -m venv build/venv
build/venv/bin/pip install -q bpy==5.3.1 numpy scipy scikit-image pillow soundfile
P=build/venv/bin/python; export NOTE=$PWD/build/note.png
$P note.py "$NOTE"; $P sound.py build/sound.wav; $P background.py "$PWD/build/bg.png" 1080 1920 40
$P lalao.py "$PWD/build/frames" 720 1280 12 0:336:1
bash assemble.sh build/frames build/bg.png build/sound.wav ../../out/lalao-baobab.mp4
