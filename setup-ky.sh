#!/bin/bash
# Kyrgyz voice (Meta MMS-TTS kir, CC-BY-NC 4.0: non-commercial) and a speech recogniser to check it. Run after ./setup.sh.
# Needs access to dl.fbaipublicfiles.com. Use: NEO_LANG=ky bash lib/neo/build.sh <absolute video folder> <name>
set -e
cd "$(dirname "$0")/models"
[ -d ky-venv ] || python3 -m venv ky-venv
ky-venv/bin/pip install -q torch numpy scipy soundfile sherpa_onnx
mkdir -p mms-kir vits
[ -f mms-kir/kir/G_100000.pth ] || curl -fsSL https://dl.fbaipublicfiles.com/mms/tts/kir.tar.gz | tar xz -C mms-kir
for f in LICENSE models.py modules.py attentions.py commons.py transforms.py; do [ -f vits/$f ] || curl -fsSo vits/$f https://raw.githubusercontent.com/jaywalnut310/vits/main/$f; done
A=sherpa-onnx-omnilingual-asr-1600-languages-300M-ctc-int8-2025-11-12
[ -d $A ] || curl -fsSL https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/$A.tar.bz2 | tar xj
