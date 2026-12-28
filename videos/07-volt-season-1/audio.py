# Joins the soundtracks of the finished episodes and adds a sting under every chapter card. audio.py OUT.wav
import json,subprocess,sys,os; here=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,os.path.join(here,'../volt'))
parts=json.load(open(os.path.join(here,'parts.json')))['parts']; os.environ['DUR']=str(sum(p['card']+p['end'] for p in parts)+.01)
from synth import *
from synth import mus as M
ep=np.zeros((N,2)); t=0
for i,p in enumerate(parts):
    d=p['card']; b=t+d-1.1
    for z in range(5): put(M,zap(.06),t+.05+z*.05,.1)
    put(M,boom(1.2),t+.06,.5)
    for j in range(i+1): put(M,pluck([57,60,64,69,72][j],.9,4),t+.1+j*.07,.13)
    put(M,sweep(300,900+150*i,.18),b,.12); put(M,beep(hz([69,72,76,81,84][i]),.25),b+.12,.16)
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',f"{here}/../../out/{p['file']}.mp4",'-t',str(p['end']),'-f','f32le','-ac','2','-ar',str(SR),'-'],capture_output=True,check=True).stdout
    x=np.frombuffer(raw,'<f4').reshape(-1,2).astype(float).copy(); a=int(.03*SR); r=int((.12 if i<4 else .01)*SR); x[:a]*=np.linspace(0,1,a)[:,None]; x[-r:]*=np.linspace(1,0,r)[:,None]
    log=subprocess.run(['ffmpeg','-hide_banner','-t',str(p['end']),'-i',f"{here}/../../out/{p['file']}.mp4",'-af','ebur128','-vn','-f','null','-'],capture_output=True,text=True).stderr
    I=float(log.rsplit('I:',1)[1].split('LUFS')[0]); x*=10**((-14-I)/20); print(p['file'],'from',round(t,2),'loudness',I)
    s=int((t+d)*SR); x=x[:N-s]; ep[s:s+len(x)]=x; t+=d+p['end']
mix=M*.8+ep; w=wave.open(sys.argv[1],'wb'); mix/=2
w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(mix,-1,1)*32767).astype('<i2').tobytes()); w.close()
