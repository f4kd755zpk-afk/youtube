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
SL=B('avail')+.22;FT=B('foot')+.12;CR=B('branch')+.12;OP=B('knock')+.95;Z=B('v2')+.44
sec(0,SL,[Am,Am,F,E],116,'pizz',1);sec(A('twelve')-.1,A('year')-.14,[Am,F],116,'pizz',.9);sec(A('year')-.14,A('foot')-.14,[C,G],132,'bright',1.25);sec(A('foot')-.14,FT,[Am],140,'pizz',.9)
sec(A('eggs')-.2,A('dadmove')-.14,[C,Am,F,G],84,'keys',1);sec(A('dadmove')-.14,CR,[C,F,G,C],126,'bright',1.1);sec(A('chair')-.2,B('knock'),[Am,F],66,'keys',1)
sec(OP+.3,Z-.2,[[45,48,52],[44,47,52]],72,'dark',1);sec(A('owe')-.3,A('twelve2')-.6,[Dm,Am,F,E],96,'dark',1);sec(A('twelve2')-.5,B('twelve2')+1.4,[Am],60,'keys',1.1)
TI=B('twelve2')+1.45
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

add(fx,A('under')-.05,whoosh(.8),.35);add(fx,A('under')+.8,thud(),.7);add(fx,A('w128')+.5,popx(),.35);add(fx,A('w300')+.7,thud(),.8)
add(fx,A('winning')+1,lp1(creak(1.2)),.09);add(fx,A('pro')-.2,whoosh(.3),.4);add(fx,SL,lp1(creak(.55)),.35);add(fx,SL+.12,boom(),.6)
add(fx,A('twelve'),whoosh(.3),.35);add(fx,A('nojob')+.05,thud(),.6);add(fx,A('bank')+1.75,boom(),.6);add(fx,A('year')-.55,whoosh(.5),.4)
for k,f in enumerate((1047,1319,1568)):add(fx,A('year')+1.35+k*.08,ding(f),.16)
add(fx,A('lift')+.15,whoosh(.5),.12);add(fx,A('lift')+.5,ding(1568),.05);add(fx,A('foot'),lp1(creak(1.6)),.13);add(fx,FT,sweep(900,180,.5),.18);add(fx,FT,boom(),.7)
add(fx,A('morning')-.3,popx(200),.5);add(fx,A('eggs')-.9,sweep(250,1900,.7,.3),.12);add(fx,A('eggs')-.9,whoosh(.75),.5)
for i in range(4):add(fx,A('eggs')+.55+i*.17,popx(380+i*70),.4)
add(fx,A('eggs')+1.25,ding(),.12);add(fx,A('hungry')+.3,lp(noise(.8),30)*sin(pi*T(.8)/.8),.45)
for i in range(3):add(fx,A('cleans')+i*.95,whoosh(.8),.16)
for i in range(7):add(fx,A('march')+.45+i*.19,whoosh(.13),.5)
add(fx,A('junie')+.7,popx(),.35)
for i in range(46):add(fx,A('evidence')+.5+i*.062+R.random()*.02,lp(noise(.05),5)*sin(pi*T(.05)/.05),.22)
def grum():t=T(.9);return sin(2*pi*(62*t+3*sin(2*pi*5*t)))*(.6+.4*sin(2*pi*17*t))*sin(pi*t/.9)
add(fx,B('m1')-.1,grum(),.5);add(fx,A('j2')+.1,ding(1760),.12)
add(fx,A('dadmove')-.3,whoosh(.4),.4);add(fx,A('couch')+.9,whistle(),.075)
for i in range(8):add(fx,A('couch')+i*pi/6,thud(),.28)
add(fx,CR,crack(),.9);add(fx,CR+.05,boom(),.7);add(fx,A('chair')+.6,lp1(creak(1.6)),.1);add(fx,B('whistle')+.18,ding(2093),.13);add(fx,B('whistle')+.24,lp(noise(.3),3)*exp(-T(.3)*18),.14)
for i in range(3):add(fx,B('knock')+.22+i*.22,thud(),1.1);add(fx,B('knock')+.22+i*.22,popx(150),.5)
add(fx,OP,lp1(creak(.7)),.16)
for i in range(3):add(fx,A('coat')+.2+i*.32,ding(2349+i*200),.05)
d=B('walls')-A('walls');add(fx,A('walls')+d*.45,ding(1568),.15);add(fx,A('walls')+d*.78,ding(2093),.15);add(fx,A('sandwich')+.4,popx(),.3);add(fx,A('sandwich')+1.35,thud(),.6)
add(fx,Z,thud(),1.1);add(fx,Z,boom(),.6)
for i in range(18):add(fx,A('owe')+.35+i*.08,popx(700+i*20),.10)
add(fx,A('owe')+2.05,thud(),.9);add(fx,A('sell')+1.8,boom(),.9);add(fx,A('buy')-.2,whoosh(.6),.35);add(fx,A('twelve2')-.2,thud(),.7);add(fx,B('twelve2')+.5,boom(),.45)
exec(open('sfx.py').read())
rms=lambda x:np.sqrt(np.mean(x**2));m*=.13*10**(-13/20)/rms(m[abs(m)>.005])*(1-.5*env)
i0=int(TI*SR);fx[i0:]*=1-.5*env[i0:]
mix=v+m+fx*.42;mix*=np.clip((D['total']-w)/.6,0,1);mix=np.tanh(mix*1.1)/1.1;sf.write('build/mix.wav',mix*.9/max(.9,abs(mix).max()),SR)
def ts(x):h=int(x*1000);return f"{h//3600000:02}:{h//60000%60:02}:{h//1000%60:02},{h%1000:03}"
open('subtitles.srt','w').write('\n'.join(f"{i+1}\n{ts(l['a'])} --> {ts(l['b']+.15)}\n{l['text']}\n" for i,l in enumerate(D['lines'])))
