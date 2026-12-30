import json,numpy as np,soundfile as sf
from numpy import pi
SR=48000;D=json.load(open('cues.json'));n=int(D['total']*SR);R=np.random.default_rng(3)
v,sr=sf.read('build/voice.wav');v=np.interp(np.arange(n)/SR,np.arange(len(v))/sr,v)
# original synthesized music: soft pads + plucks, 84 bpm
m=np.zeros(n+SR*8);beat=60/84;bar=beat*4
ch=[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]];hz=lambda k:440*2**((k-69)/12)
def pad(c):
    L=int((bar+1.2)*SR);t=np.arange(L)/SR;e=np.minimum(1,t/1.0)*np.minimum(1,(L/SR-t)/1.2)
    return e*sum(np.sin(2*pi*hz(k)*d*t)+.25*np.sin(4*pi*hz(k)*d*t) for k in c for d in(.998,1.002))/len(c)/2
def pluck(k):
    t=np.arange(int(1.1*SR))/SR;return (np.sin(2*pi*hz(k)*t)+.4*np.sin(4*pi*hz(k)*t)*np.exp(-t*6))*np.exp(-t*4.5)*np.minimum(1,t/.004)
def kick():
    t=np.arange(int(.3*SR))/SR;return np.sin(2*pi*(48*t+28*(1-np.exp(-t*28))/28))*np.exp(-t*14)
P=[pad(c) for c in ch];K=kick();pat=[0,2,1,3,2,1,3,2]
def add(b,t,x,g):
    i=int(t*SR)
    if 0<=i<len(b): x=x[:len(b)-i];b[i:i+len(x)]+=g*x
b=0
while b*bar<D['total']:
    c=ch[b%4];add(m,b*bar,P[b%4],.55)
    for i,q in enumerate(pat): add(m,b*bar+i*beat/2,pluck(c[q]+12),.16 if (b//8)%2 else .10)
    if b>=2:
        for q in(0,2): add(m,(b*bar)+q*beat,K,.35)
    b+=1
m=m[:n];t=np.arange(n)/SR
S={s['id']:s for s in D['scenes']}
# music drops out for the punchlines: (scene, line, seconds before it)
g=np.ones(n)
for s,i in [('hook',5),('will',0),('ball',7),('palaces',10),('railroad',8),('gloria',0)]:
    x,y=S[s]['lines'][i][:2];g[(t>x-.35)&(t<y+.25)]=.0
k=int(.15*SR);g=np.convolve(g,np.ones(k)/k,'same');g*=np.minimum(1,t/1.5)*np.minimum(1,(D['total']-t)/3)
# duck under speech
env=np.convolve(abs(v)>.02,np.ones(int(.35*SR))/int(.35*SR),'same') if 0 else np.interp(t,*zip(*sum([[(a-.25,0),(a,1),(b_,1),(b_+.35,0)] for s in D['scenes'] for a,b_,_ in s['lines']],[])))
fx=np.zeros(n)
def whoosh():
    L=int(.55*SR);x=np.arange(L)/SR;w=np.convolve(R.standard_normal(L),np.ones(24)/24,'same');return w*np.sin(pi*x/.55)**2
def popx(f): x=np.arange(int(.13*SR))/SR;return np.sin(2*pi*(f*x+f*1.5*x*x))*np.exp(-x*32)*np.minimum(1,x/.002)
def ding():x=np.arange(int(.7*SR))/SR;return sum(np.sin(2*pi*f*x) for f in(1318,1976))*np.exp(-x*8)/2*np.minimum(1,x/.003)
def boom():x=np.arange(int(1.3*SR))/SR;return np.sin(2*pi*(42*x+5*(1-np.exp(-x*8))))*np.exp(-x*3)
def thud():x=np.arange(int(.35*SR))/SR;return np.sin(2*pi*(70*x+50*(1-np.exp(-x*30))/30))*np.exp(-x*13)+.25*R.standard_normal(len(x))*np.exp(-x*60)
def chug():
    L=int(1.6*SR);x=np.arange(L)/SR;w=np.convolve(R.standard_normal(L),np.ones(12)/12,'same');return w*np.maximum(0,np.sin(2*pi*x*3.2))**2*np.sin(pi*x/1.6)
for s in D['scenes'][1:]: add(fx,s['start']-.25,whoosh(),.55)
# events.js lists when every shot starts and when every stamp and label appears on screen
EV=json.load(open('build/events.json'));last=-9
for e in sorted(EV,key=lambda e:e['t']):
    if e['k']=='stamp': add(fx,e['t']+.12,thud(),.55);last=e['t']
    elif e['k']=='shot': add(fx,e['t']-.1,whoosh(),.16)
    elif e['t']-last>.18: add(fx,e['t'],popx(420),.2);last=e['t']
A=lambda s,i:S[s]['lines'][i][0]
for s,i,d in [('hook',4,1.8),('peak',1,1.6),('double',3,.1),('ball',8,2.6),('reggie',11,1.5),('gloria',6,2.6),('answer',7,1.0),('answer',9,.8)]: add(fx,A(s,i)+d,ding(),.13)
for s,i,d in [('boat',10,.2),('palaces',9,.4),('railroad',0,.2),('answer',2,.2),('end',0,.2)]: add(fx,A(s,i)+d,chug(),.35)
for s,i,d in [('peak',0,0),('bills',10,.6),('reggie',8,0),('railroad',8,0)]: add(fx,A(s,i)+d,boom(),.28)
rms=lambda x:np.sqrt(np.mean(x**2));vr=rms(v[abs(v)>.02])
m*=vr*10**(-15/20)/rms(m[SR*20:]);m*=g*(1-.5*env)
sf.write('build/mix.wav',np.clip((v+m+fx*.45)*.7,-1,1),SR)
def ts(x):h=int(x*1000);return f"{h//3600000:02}:{h//60000%60:02}:{h//1000%60:02},{h%1000:03}"
subs=[(a,b_,l) for s in D['scenes'] for a,b_,l in s['lines']]
open('subtitles.srt','w').write('\n'.join(f"{i+1}\n{ts(a)} --> {ts(b_+.2)}\n{l}\n" for i,(a,b_,l) in enumerate(subs)))
