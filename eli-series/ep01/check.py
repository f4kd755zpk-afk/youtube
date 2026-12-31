import json,sherpa_onnx,soundfile as sf
from concurrent.futures import ThreadPoolExecutor
d="../../models/whisper-base.en/base.en-"
r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+"encoder.int8.onnx",decoder=d+"decoder.int8.onnx",tokens=d+"tokens.txt",num_threads=1)
a,sr=sf.read(__import__('sys').argv[1] if len(__import__('sys').argv)>1 else 'build/voice.wav',dtype="float32")
def f(c):
    s=r.create_stream();s.accept_waveform(sr,a[int(max(0,c["a"]-.15)*sr):int((c["b"]+.15)*sr)]);r.decode_stream(s);return c["who"]+": "+c["text"]+"  =>  "+s.result.text
for x in ThreadPoolExecutor(4).map(f,json.load(open("cues.json"))["lines"]):print(x)
