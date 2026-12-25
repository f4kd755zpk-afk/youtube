"""Timeline (14 s). 0-1.5 pops up from behind the stall, 1.5-5.4 note spring between the hands,
5.4-9.4 toss: notes whirl round the neck, 9.4-14 they snap into a fan, wink, lean in."""
import numpy as np, math
A=np.array; NN=96; I=np.arange(NN); U=I/(NN-1); DUR=14.0
rg=np.random.default_rng(3); J=rg.normal(size=(NN,3)); PH=rg.uniform(0,6.28,NN)
nrm=lambda a:a/np.maximum(np.linalg.norm(a,axis=-1,keepdims=True),1e-9)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def hands_spring(t):
    w=(t-1.5)*2*math.pi/1.6; L=A([-.72+.10*math.cos(w),-1.12,1.55+.62*math.sin(w)]); R=A([.72-.10*math.cos(w),-1.12,1.55-.62*math.sin(w)])
    sq=ss(4.75,5.3,t); mid=A([0,-1.2,1.35]); return L+(mid+[-.17,0,0]-L)*sq,R+(mid+[.17,0,0]-R)*sq,sq
def spring(t):
    L,R,sq=hands_spring(t); sag=(.62-.45*abs(L[2]-R[2]))*(1-sq)
    u=U[:,None]; top=np.where(L[2]>R[2],-1,1); bias=.5+.5*math.tanh((L[2]-R[2])*2)   # weight pours to the low hand
    g=.75+.0*u; uu=(1-sq)*(u**(1+.5*(1-bias))*(1-bias)+(1-(1-u)**(1+.5*bias))*bias)+sq*u
    il=L+A([.06,0,.0]); ir=R-A([.06,0,.0]); dl=A([.25,0,.95])*(1-sq)+A([1,0,0])*sq; dr=A([.25,0,-.95])*(1-sq)+A([1,0,0])*sq; k=1.45*(1-sq)+.05
    h=lambda x:((2*x**3-3*x**2+1)*il+(x**3-2*x**2+x)*dl*k+(-2*x**3+3*x**2)*ir+(x**3-x**2)*dr*k)
    p=h(uu); T=nrm(h(np.clip(uu+.01,0,1.01))-h(uu-.01)); p=p+J*[.006,.014,.006]*(1-.5*sq)
    y=np.tile(A([0,1.,0]),(NN,1)); X=nrm(y+J*.02); return p,np.stack([X,np.cross(T,X),T],-1),np.zeros(NN)+.05
def swirl(t):
    s=t-5.4; a=U*6.28*2.6+PH*.12-s*3.4; z=1.85+U*1.45+.10*np.sin(s*2.5+PH); r=.98+.16*np.sin(U*9+s*2)+.10*ss(2.2,3.2,z)+.05*J[:,0]
    p=np.c_[np.sin(a)*r,-.15-np.cos(a)*r*.95,z]; tan=np.c_[np.cos(a),np.sin(a),.12*np.ones(NN)]; out=np.c_[np.sin(a),-np.cos(a),.35*np.sin(s*5+PH)]
    return p,np.stack([tan,np.cross(out,tan),out],-1),.8*np.sin(s*7+PH)
def fanpiv(t):
    s=t-9.7; wave=math.sin(s*6.2)*ss(10.6,11.2,t)*(1-ss(12.6,13.1,t)); return A([.27-.04*ss(12.4,13.4,t),-1.42,1.95+.10*ss(12.4,13.4,t)])+A([.05*wave,0,0]),wave
def fan(t):
    pv,wave=fanpiv(t); op=.08+1.0*ss(9.75,10.35,t)-.08*ss(10.35,10.7,t); a=((I//4)/(NN//4-1)-.5)*2.75*op+(I%4)*.004+.10*wave+.12
    d=np.c_[np.sin(a),.0*a,np.cos(a)]; tilt=.22*wave; d[:,1]=-np.cos(a)*math.sin(tilt); d=nrm(d); p=pv+d*.50+np.c_[0*U,(U-.5)*-.10,0*U]; n=np.tile(A([0,-1.,-math.sin(tilt)*.8]),(NN,1))
    n=np.tile(n,(1,1)); return p,np.stack([d,np.cross(n,d),n],-1),np.full(NN,.12)
def mix(a,b,w,arc=0):
    w=np.broadcast_to(w,(NN,)); e=w[:,None]; return a[0]*(1-e)+b[0]*e+arc*(4*e*(1-e))*A([0,-.35,.35]),a[1]*(1-e[...,None])+b[1]*e[...,None],a[2]*(1-w)+b[2]*w
def choreo(t,key):
    if t<5.4: n=spring(t)
    elif t<8.9: n=mix(spring(5.4),swirl(t),ss(0,1,(t-5.4-U[::-1]*.55)/.75),.5)
    else: n=mix(swirl(t),fan(t),ss(0,1,(t-8.9-U*.45)/.6),.6)
    rise=float(key(t,(0,-3.9),(.15,-3.9),(.85,.16),(1.15,-.05),(1.4,0)))+.02*math.sin(t*4.5)*ss(1.4,2,t)
    n=(n[0]+[0,0,rise if t<1.5 else 0],)+n[1:]
    L,R,sq=hands_spring(min(t,5.4)); lw=(t-1.5)*2*math.pi/1.6
    ho=ss(5.35,5.7,t)*(1-ss(8.8,9.5,t)); hf=ss(8.9,9.6,t); pv,wave=fanpiv(t); wig=math.sin(t*5)*.06
    oL=A([-1.18,-.95,1.72+wig]); oR=A([1.18,-.95,1.72-wig]); up=.28*math.exp(-((t-5.62)/.13)**2)
    Lp=L*(1-ho)+oL*ho; Rp=R*(1-ho)+oR*ho; rest=A([-.62,-1.42,.50]); Lp=Lp*(1-hf)+rest*hf; Rp=Rp*(1-hf)+(pv+A([0,-.10,-.03]))*hf; Lp[2]+=up+rise; Rp[2]+=up+rise
    v=lambda a,b,c:nrm(A(a,float)*(1-ho-hf+ho*hf)+A(b,float)*ho*(1-hf)+A(c,float)*hf+1e-6)
    hl=dict(p=Lp,f=v((.15,-1,.10),(-.35,-.45,.85),(.55,-.75,-.12)),n=v((1,0,.55-.5*sq),(.55,-.75,.2),(0,.05,-1)),curl=.35+.25*ho+.0*hf,spread=.18*ho+.05,pole=(-.9,.25,-.75))
    hr=dict(p=Rp,f=v((-.15,-1,.10),(.35,-.45,.85),(-.35,-.05,.95)),n=v((-1,0,.55-.5*sq),(-.55,-.75,.2),(.1,1,.0)),curl=.35+.25*ho+.55*hf,spread=.18*ho,pole=(.9,.25,-.75))
    # head
    fol=math.sin(lw-.5)*ss(1.5,2.0,t)*(1-ss(4.6,5.1,t)); sp=ss(5.5,6.0,t)*(1-ss(8.7,9.3,t)); s6=t-5.4
    hx=.26*fol*-1+.16*math.sin(s6*1.9)*sp-.26*ss(9.3,10,t)+.06*wave*.5; H=A([hx,-.28-.06*sp-.85*ss(12.3,13.3,t),3.62+.09*abs(math.sin((t-1.5)*math.pi/.5357))*ss(1.5,1.9,t)+.12*sp-.16*ss(4.8,5.3,t)*(1-ss(5.4,5.6,t))-.18*ss(12.3,13.3,t)+rise])
    yaw=.46*fol*-1+.42*math.sin(s6*1.9+.5)*sp+.30*ss(9.3,10,t)-.16*ss(12.3,13.2,t); pitch=.16+.05*math.sin(t*2.3)-.24*sp+.10*ss(1.5,2,t)*(1-ss(5,5.4,t))-.07*ss(9.6,10.4,t); roll=.20*fol+.12*math.sin(s6*1.9)*sp-.15*ss(9.5,10.3,t)
    midn=n[0][NN//2]; camv=A([0,-9,2.8]); wl=ss(1.6,2.1,t)*(1-ss(4.5,5.0,t))*(.5+.5*math.tanh(3*math.sin((t-1.5)*1.9))); a=-s6*3.4; tr=A([math.sin(a)*2.2,-3.,3.4+.5*math.sin(s6*3)])
    look=camv*(1-wl)+(midn+[0,-.6,0])*wl; look=look*(1-sp)+tr*sp
    bl=max([math.exp(-((t-b)/.065)**2) for b in (1.25,2.75,4.7,5.35,8.95,11.0,13.5)]); wk=ss(11.72,11.82,t)*(1-ss(12.2,12.34,t)); base=float(key(t,(0,1.05),(1.5,.98),(5.3,.86),(5.6,1.2),(8.9,1.15),(9.6,.92),(12.3,.86)))
    lid=[base*(1-bl)*(1-wk)+0,base*(1-bl)+.12*wk]; jaw=float(key(t,(.7,.03),(1.0,.12),(1.5,.0),(5.4,.0),(5.8,.24),(8.6,.17),(9.3,.0),(10.1,.0),(10.4,.13),(11.2,.05),(11.7,.0),(12.0,.07),(14,.05)))
    smile=float(key(t,(.8,.4),(1.5,1.),(5.4,.9),(5.8,.2),(8.8,.4),(9.8,1.2),(14,1.3))); fl=math.sin(t*7)*.12*sp
    zoom=float(key(t,(0,0),(5.4,.35),(6.3,-.15),(9,0),(10.5,.25),(13.6,1.)))
    cam=(A([.18*math.sin(t*.5),-9+1.45*zoom,2.75]),A([.0+.08*zoom,0,2.52+.10*zoom]))
    return dict(head=H,rot=(yaw,pitch,roll),lean=(.03*math.sin(t*1.6)+.10*ss(12.3,13.3,t),-.075*fol+.04*math.sin(s6*1.9)*sp),rise=rise,breath=.012*math.sin(t*3),hands=(hl,hr),notes=n,jaw=jaw,smile=smile,
        ear=(fl+.25*math.sin(t*2.1)*.3+.25*sp+.3*math.exp(-((t-1.0)/.15)**2)*-1,-fl+.25*math.sin(t*2.1+1)*.3+.25*sp-.3*math.exp(-((t-1.0)/.15)**2)),flop=-yaw*1.2+math.sin(t*4)*.2,flop2=math.sin(t*3.3)*.25-rise*.3,look=look,lid=lid,blift=(.02+.10*sp+.05*ss(9.8,10.2,t)-.05*wk,.02+.10*sp+.13*ss(9.8,10.2,t)+.03*fol),brow=(.10+.18*sp-.0,-.10-.18*sp-.22*ss(10,10.4,t)*(1-ss(13,13.5,t))),cam=cam)
