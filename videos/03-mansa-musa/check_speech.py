import json,sherpa_onnx,soundfile as sf
import sys
d="../../models/whisper-base.en"
r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+"/base.en-encoder.int8.onnx",decoder=d+"/base.en-decoder.int8.onnx",tokens=d+"/base.en-tokens.txt",num_threads=3)
a,sr=sf.read(sys.argv[1],dtype="float32")
L=[l for s in json.load(open("cues.json"))["scenes"] for l in s["lines"]];g=[]
for s,e,t in L:
    if g and e-g[-1][0]<26: g[-1][1]=e
    else: g.append([s,e])
for s,e in g:
    st=r.create_stream();st.accept_waveform(sr,a[int((s-.2)*sr):int((e+.3)*sr)]);r.decode_stream(st);print(round(s),st.result.text)
