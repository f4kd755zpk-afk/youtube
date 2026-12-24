import json,sys,numpy as np,soundfile as sf
from numpy import pi
from kokoro_onnx import Kokoro
k=Kokoro("../../models/kokoro-v1.0.onnx","../../models/voices-v1.0.bin");A=json.load(open("shorts.json"));SR=48000
hz=lambda n:440*2**((n-69)/12)
for n,lines in A.items():
    o=[np.zeros(3600)];t=.15;L=[]
    for ln in lines:
        a,_=k.create(" ".join(x[0] for x in ln),voice="af_heart",speed=1.06,lang="en-us")
        z=np.where(abs(a)>.01)[0];a=a[max(0,z[0]-400):z[-1]+1500];a[:300]*=np.linspace(0,1,300);a[-1200:]*=np.linspace(1,0,1200)
        d=len(a)/24000;w=np.cumsum([0]+[len(x[0])+2 for x in ln]);w=w/w[-1]
        L.append(dict(s=t,e=t+d,ch=[[t+d*w[i],t+d*w[i+1],x[1]] for i,x in enumerate(ln)]));o+= [a,np.zeros(6000)];t+=d+.25
    o.append(np.zeros(24000));t+=1.0
    v=np.concatenate(o);N=int(t*SR);v=np.interp(np.arange(N)/SR,np.arange(len(v))/24000,v);v/=abs(v).max()
    m=np.zeros(N+SR*6);b=60/96
    def add(B,at,x,g):
        i=max(0,int(at*SR));x=x[:len(B)-i];B[i:i+len(x)]+=g*x
    ch=[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]];q=0
    x=np.arange(int(.9*SR))/SR;kk=np.sin(2*pi*(48*x+(1-np.exp(-x*28))))*np.exp(-x*14)
    while q*b/2<t:
        c=ch[(q//8)%4];note=c[[0,2,1,3,2,1,3,2][q%8]]
        add(m,q*b/2,(np.sin(2*pi*hz(note+12)*x)+.3*np.sin(4*pi*hz(note+12)*x))*np.exp(-x*5)*np.minimum(1,x/.004),.25)
        if q%2==0: add(m,q*b/2,kk,.5)
        if q%8==0:
            y=np.arange(int(b*4.4*SR))/SR;add(m,q*b/2,sum(np.sin(2*pi*hz(j)*y) for j in c)*np.minimum(1,y/.4)*np.minimum(1,(y[-1]-y)/.3)/4,.45)
        q+=1
    m=m[:N];m*=np.sqrt(np.mean(v[abs(v)>.02]**2))*10**(-19/20)/np.sqrt(np.mean(m**2));T=np.arange(N)/SR;m*=np.minimum(1,(t-T)/.5)
    fx=np.zeros(N);p=x[:6000];popx=np.sin(2*pi*(420*p+630*p*p))*np.exp(-p*32);dg=(np.sin(2*pi*1318*x)+np.sin(2*pi*1976*x))/2*np.exp(-x*8)*np.minimum(1,x/.003)
    for l in L:
        add(fx,l['s'],popx,.12)
        if '$' in l['ch'][-1][2]: add(fx,l['ch'][-1][0]+.6,dg,.07)
    sf.write(f"build/{n}.wav",np.clip((v+m+fx)*.7,-1,1),SR);json.dump(dict(total=t,lines=L),open(f"build/{n}.json","w"));print(n,round(t,1))
