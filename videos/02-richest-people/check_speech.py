# Transcribes the final mix in parallel to confirm the narration is intelligible under the music
import json,sys,soundfile as sf
from concurrent.futures import ProcessPoolExecutor
def run(j):
    import sherpa_onnx
    d="../../models/whisper-base.en";r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+"/base.en-encoder.int8.onnx",decoder=d+"/base.en-decoder.int8.onnx",tokens=d+"/base.en-tokens.txt",num_threads=1)
    a,sr=sf.read("build/mix.wav",dtype="float32");o=[]
    for s,e in j:
        st=r.create_stream();st.accept_waveform(sr,a[int((s-.15)*sr):int((e+.2)*sr)]);r.decode_stream(st);o.append((s,st.result.text.strip()))
    return o
if __name__=="__main__":
    g=[]
    for sc in json.load(open("cues.json"))["scenes"]:
        n=1
        for s,e,_ in sc["lines"]:
            if not n and e-g[-1][0]<26:g[-1][1]=e
            else:g.append([s,e])
            n=0
    with ProcessPoolExecutor(4) as p:
        for s,t in sorted(sum(p.map(run,[g[i::4] for i in range(4)]),[])):print(round(s),t)
