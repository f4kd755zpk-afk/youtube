import sys,subprocess
if len(sys.argv)<2:
    P=[subprocess.Popen([sys.executable,__file__,f],stdout=subprocess.PIPE,text=True) for f in("minute","noodle","marble")];[print(p.communicate()[0]) for p in P];sys.exit(max(p.returncode for p in P))
import sherpa_onnx,soundfile as sf,json
d="../../models/whisper-base.en";r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+"/base.en-encoder.int8.onnx",decoder=d+"/base.en-decoder.int8.onnx",tokens=d+"/base.en-tokens.txt",num_threads=1)
id=sys.argv[1];a,sr=sf.read(f"build/{id}.wav",dtype="float32");L=json.load(open(f"build/{id}.json"))["lines"]
for i in range(0,len(L),4):
    s=r.create_stream();s.accept_waveform(sr,a[max(0,int((L[i]["s"]-.1)*sr)):int((L[min(i+3,len(L)-1)]["e"]+.15)*sr)]);r.decode_stream(s);print(id,s.result.text)
