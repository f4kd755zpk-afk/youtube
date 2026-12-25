# Transcribes the final mix (voice + music + effects) line by line, 4 processes.
import sys,json,sherpa_onnx,soundfile as sf
from concurrent.futures import ProcessPoolExecutor
def run(k):
    d="../../models/whisper-base.en";r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+"/base.en-encoder.int8.onnx",decoder=d+"/base.en-decoder.int8.onnx",tokens=d+"/base.en-tokens.txt",num_threads=1)
    a,sr=sf.read("build/mix.wav",dtype="float32");L=[l for s in json.load(open("cues.json"))["scenes"] for l in s["lines"]];o=[]
    for i in range(k,len(L),4):
        s=r.create_stream();s.accept_waveform(sr,a[int((L[i][0]-.2)*sr):int((L[i][1]+.25)*sr)]);r.decode_stream(s);o.append((i,s.result.text))
    return o
if __name__=="__main__":
    with ProcessPoolExecutor(4) as p:[print(i,t) for i,t in sorted(sum(p.map(run,range(4)),[]))]
