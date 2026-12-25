# Transcribes voice.wav and mix.wav in parallel to confirm the narration is intelligible
import sys,subprocess
if len(sys.argv)<2:
    P=[subprocess.Popen([sys.executable,__file__,f],stdout=subprocess.PIPE,text=True) for f in("voice","mix")]
    [print(p.communicate()[0]) for p in P];sys.exit(max(p.returncode for p in P))
import sherpa_onnx,soundfile as sf
d="../../models/whisper-base.en"
r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+"/base.en-encoder.int8.onnx",decoder=d+"/base.en-decoder.int8.onnx",tokens=d+"/base.en-tokens.txt",num_threads=2)
a,sr=sf.read(f"build/{sys.argv[1]}.wav",dtype="float32")
for i in range(0,len(a),sr*17):
    s=r.create_stream();s.accept_waveform(sr,a[i:i+sr*17]);r.decode_stream(s);print(sys.argv[1],s.result.text)
