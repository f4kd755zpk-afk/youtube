# Original music and sound effects, all synthesised. Writes build/mix.wav and subtitles.srt
import json,numpy as np,soundfile as sf
from numpy import pi,sin,exp
SR=48000;D=json.load(open('cues.json'));n=int(D['total']*SR);R=np.random.default_rng(5);Q={l['id']:l for l in D['lines']}
A=lambda i:Q[i]['a'];B=lambda i:Q[i]['b']
v,sr=sf.read('build/voice.wav');v=np.interp(np.arange(n)/SR,np.arange(len(v))/sr,v);v[np.arange(n)/SR>D['total']-1.2]=0
T=lambda d:np.arange(int(d*SR))/SR;hz=lambda k:440*2**((k-69)/12)
def add(b,t,x,g):
    i=int(t*SR)
    if 0<=i<len(b):x=x[:len(b)-i];b[i:i+len(x)]+=g*x
def lp(x,k):
    p=np.pad(x,(k//2+1,k));c=np.cumsum(p);return ((c[k:]-c[:-k])/k)[:len(x)]
noise=lambda d:R.standard_normal(int(d*SR))
pizz=lambda k:(lambda t:(sin(2*pi*hz(k)*t)+.5*sin(4*pi*hz(k)*t)*exp(-t*14)+.2*sin(6*pi*hz(k)*t)*exp(-t*20))*exp(-t*9)*np.minimum(1,t/.003))(T(.6))
keys=lambda k:(lambda t:(sin(2*pi*hz(k)*t)+.35*sin(4*pi*hz(k)*t)*exp(-t*4)+.1*sin(8*pi*hz(k)*t)*exp(-t*9))*exp(-t*1.9)*np.minimum(1,t/.006))(T(2.2))
def pad(ks,d):t=T(d+.6);e=np.minimum(1,t/.6)*np.minimum(1,(d+.6-t)/.6);return e*sum(sin(2*pi*hz(k)*q*t) for k in ks for q in(.997,1.003))/len(ks)/2
kick=lambda:(lambda t:sin(2*pi*(48*t+2.6*(1-exp(-t*30))))*exp(-t*13))(T(.3));hat=lambda:(lambda t:(R.standard_normal(len(t))-0)*exp(-t*70))(T(.08))
m=np.zeros(n+SR*4)
def sec(a,b,ch,bpm,kind,g):
    s=np.zeros(int((b-a+4)*SR));bt=60/bpm;i=0;t=0;o=int(a*SR);b-=a
    while t<b-.05:
        c=ch[(i//8)%len(ch)]
        if i%8==0:add(s,t,pad([k+12 for k in c],bt*4),.30 if kind!='pizz' else .10)
        if kind=='pizz':
            add(s,t,pizz(c[[0,2,1,2,0,2,1,2][i%8]]+(12 if i%2 else 0)),.32)
            if i%4==0:add(s,t,kick(),.4)
            if i%2:add(s,t,hat(),.05)
        elif kind=='keys' and i%2==0:add(s,t,keys(c[[0,1,2,1][(i//2)%4]]+12),.26)
        elif kind=='bright':
            add(s,t,pizz(c[[0,1,2,1,0,1,2,1][i%8]]+12),.26)
            if i%2==0:add(s,t,kick(),.3)
            if i%2:add(s,t,hat(),.06)
        elif kind=='dark' and i%4==0:add(s,t,kick(),.6);add(s,t,pizz(c[0]-12),.4)
        elif kind=='chase':
            add(s,t,pizz(c[0]-12+(12 if i%4==2 else 0)),.42);add(s,t,hat(),.09)
            if i%2==0:add(s,t,kick(),.5)
            if i%4==3:add(s,t,pizz(c[(i//4)%3]+12),.22)
        elif kind=='train':
            if i%4==0:add(s,t,kick(),.6)
            if i%8 in(3,6):add(s,t,kick(),.3)
            if i%2:add(s,t,hat(),.08)
            if i%8 in(0,3,6):add(s,t,pizz(c[0]-12),.45)
            add(s,t,pizz(c[[0,1,2,1,0,2,1,2][i%8]]+12),.2)
        elif kind=='warm':
            if i%2==0:add(s,t,keys(c[[0,1,2,1][(i//2)%4]]+12),.24)
            if i%8==4:add(s,t,keys(c[2]+24),.10)
            if i%4==0:add(s,t,pizz(c[0]-12),.18)
        elif kind=='low' and i%8==0:add(s,t,keys(c[0]),.22);add(s,t+bt*1.5,keys(c[2]+12),.09)
        i+=1;t=i*bt/2
    w=np.arange(len(s))/SR;s*=np.clip(w/.12,0,1)*np.clip((b-w)/.15,0,1)*g;s=s[:len(m)-o];m[o:o+len(s)]+=s
Am,F,C,G,E,Dm=[57,60,64],[53,57,60],[48,52,55],[55,59,62],[52,56,59],[50,53,57]
exec(open('score.py').read())
m=m[:n];w=np.arange(n)/SR
env=np.zeros(n)
for l in D['lines']:env[int(max(0,l['a']-.12)*SR):int((l['b']+.12)*SR)]=1
env=lp(env,int(.2*SR));fx=np.zeros(n)
def sweep(f0,f1,d,h=1):t=T(d);f=f0+(f1-f0)*t/d;p=2*pi*np.cumsum(f)/SR;return (sin(p)+.5*h*sin(2*p)+.3*h*sin(3*p))*sin(pi*t/d)**.5
whoosh=lambda d=.45:(lambda t:lp(R.standard_normal(len(t)),18)*sin(pi*t/d)**2*3)(T(d))
popx=lambda f=420:(lambda t:sin(2*pi*(f*t+f*1.6*t*t))*exp(-t*30))(T(.14));boom=lambda:(lambda t:sin(2*pi*(40*t+6*(1-exp(-t*9))))*exp(-t*3.2)+lp(R.standard_normal(len(t)),60)*exp(-t*9)*1.6)(T(1.3))
thud=lambda:(lambda t:sin(2*pi*(75*t+4*(1-exp(-t*40))))*exp(-t*20)+lp(R.standard_normal(len(t)),12)*exp(-t*55)*1.2)(T(.35));ding=lambda f=1318:(lambda t:(sin(2*pi*f*t)+.6*sin(2*pi*f*1.5*t))*exp(-t*6)*np.minimum(1,t/.003))(T(.9))
def creak(d):t=T(d);f=210+60*sin(2*pi*1.7*t)+90*t;p=2*pi*np.cumsum(f)/SR;return np.sign(sin(p))*(.5+.5*np.sign(sin(2*pi*(24+10*t)*t)))*sin(pi*t/d)*.5
def crack():t=T(.5);x=R.standard_normal(len(t));return x*exp(-t*70)*2+np.roll(x*exp(-np.maximum(0,t-.05)*60)*(t>.05),0)*1.4+sin(2*pi*55*t)*exp(-t*12)
def whistle():
    o=np.zeros(int(4.2*SR));t0=0
    for k,d in[(84,.28),(86,.14),(88,.42),(84,.28),(91,.5),(89,.14),(88,.28),(86,.28),(84,.6)]:
        t=T(d);add(o,t0,sin(2*pi*hz(k)*t+.25*sin(2*pi*6*t))*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.05),1);t0+=d*1.05
    return o
lp1=lambda x:lp(x,8)

exec(open('sfx.py').read())
rms=lambda x:np.sqrt(np.mean(x**2));m*=.13*10**(-13/20)/rms(m[abs(m)>.005])*(1-.5*env)
fx*=1-.5*env
mix=v+m+fx*.42;mix*=np.clip((D['total']-w)/.6,0,1);mix=np.tanh(mix*1.1)/1.1;sf.write('build/mix.wav',mix*.9/max(.9,abs(mix).max()),SR)
def ts(x):h=int(x*1000);return f"{h//3600000:02}:{h//60000%60:02}:{h//1000%60:02},{h%1000:03}"
open('subtitles.srt','w').write('\n'.join(f"{i+1}\n{ts(l['a'])} --> {ts(l['b']+.15)}\n{l['text']}\n" for i,l in enumerate(D['lines'])))
