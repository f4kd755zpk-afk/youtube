#!/bin/bash
# Installs packages and downloads the voice models. Needs node 22+, python3 and ffmpeg.
set -e
cd "$(dirname "$0")"; mkdir -p models
npm ci
[ -d .venv ] || python3 -m venv .venv
.venv/bin/pip install -q -r requirements.txt
K=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -f models/$f ] || curl -fL -o models/$f $K/$f; done
if [ ! -d models/whisper-base.en ]; then
  curl -fL https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-base.en.tar.bz2 | tar xj -C models
  mv models/sherpa-onnx-whisper-base.en models/whisper-base.en
fi
