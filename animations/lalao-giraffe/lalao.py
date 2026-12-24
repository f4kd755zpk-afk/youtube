"""Lalao, an original giraffe character: model, fur, rig, choreography and render.
usage: lalao.py outdir w h samples frame [frame ...]   (or start:stop:step)"""
import sys,os; HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
from common import *
from skimage.measure import marching_cubes
from scipy.ndimage import gaussian_filter1d
from scipy.spatial import cKDTree
out,W,H,SM=sys.argv[1],*map(int,sys.argv[2:5]); FR=[]
for a in sys.argv[5:]: FR+=list(range(*map(int,a.split(':')))) if ':' in a else [int(a)]
s=reset(W,H,SM); s.render.film_transparent=True
if os.environ.get('THREADS'): s.render.threads_mode='FIXED'; s.render.threads=int(os.environ['THREADS'])
rng=np.random.default_rng(1)
FPS=24; Q=float(os.environ.get('FUR','1')); A=np.array
CREAM,APR,PLUM,TEAL,HOOF,CORAL=map(hexc,('f6e3c0','e9a45c','7b2f4b','1fa79b','4a2740','d9707a'))

# ---------- signed distance modelling ----------
def smin(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
def ell(p,c,r): r=A(r); q=(p-A(c)); k0=np.linalg.norm(q/r,axis=-1); k1=np.linalg.norm(q/r**2,axis=-1); return k0*(k0-1)/np.maximum(k1,1e-6)
def cone(p,a,b,ra,rb,sq=(1,1,1)):
    sq=A(sq); p=p/sq; a=A(a)/sq; b=A(b)/sq; d=b-a; t=np.clip(((p-a)@d)/(d@d),0,1); return np.linalg.norm(p-a-t[...,None]*d,axis=-1)-(ra+(rb-ra)*t)
def march(f,lo,hi,vx):
    ax=[np.arange(l,h_,vx) for l,h_ in zip(lo,hi)]; G=np.stack(np.meshgrid(*ax,indexing='ij'),-1).astype(np.float32)
    v,fa,_,_=marching_cubes(f(G),0,spacing=(vx,)*3); return v+A(lo),fa[:,::-1]
def body(p):
    d=smin(ell(p,(0,.05,-.35),(.92,.74,1.15)),ell(p,(0,.05,.85),(.66,.52,.75)),.45)
    return smin(d,cone(p,(0,.05,1.2),(0,0,3.6),.42,.255),.4)
MZ=lambda x:-.245+.9*x**2                     # smile line on the muzzle, z(x)
def head(p):
    d=ell(p,(0,.02,.24),(.40,.43,.38))
    d=smin(d,cone(p,(0,-.2,.10),(0,-.80,-.13),.31,.245,(1.12,1,1)),.16)
    d=smin(d,ell(p,(0,-.90,-.06),(.31,.22,.20)),.12)
    for q in (-1,1):
        d=smin(d,ell(p,(q*.27,-.22,.42),(.19,.19,.19)),.09)
        d=smin(d,cone(p,(q*.15,.08,.5),(q*.21,.14,.90),.085,.06),.06); d=smin(d,ell(p,(q*.215,.145,.95),(.095,.095,.09)),.03)
        d=-smin(-d,ell(p,(q*.155,-1.07,.015),(.030,.09,.058)),.03)
    d=smin(d,cone(p,(0,.12,-.05),(0,.05,-.8),.25,.24),.14)
    x,y,z=p[...,0],p[...,1],p[...,2]
    slot=np.maximum(np.maximum(abs(z-MZ(x))-.017,y+.62),abs(x)-.30); return np.maximum(d,-slot)
NB=A([0,.0,3.6]); N0=1.25
bv,bf=march(body,(-1.1,-.9,-1.6),(1.1,1.0,3.75),.035); hv,hf=march(head,(-.62,-1.25,-.75),(.62,.62,1.12),.0135)
bnz=np.array([noise.noise(Vector(v*2.2)) for v in bv]); 
# ---------- coat ----------
def coat(v,sites,wid):
    d,_=cKDTree(sites).query(v+.05*np.sin(v[:,[1,2,0]]*9),k=2); return np.clip(((d[:,1]-d[:,0])-wid)/.02,0,1)
def sites(lo,hi,mind,n=6000):
    P=[]
    for q in np.random.default_rng(4).uniform(lo,hi,(n,3)):
        if all(np.sum((q-r)**2)>mind**2 for r in P): P.append(q)
    return A(P)
def mixc(a,b,t): t=np.asarray(t)[...,None]; return a*(1-t)+b*t
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
bs=coat(bv,sites((-1,-.9,-1.6),(1,1,3.8),.34),.075); belly=ss(.37,.50,abs(bv[:,0])/np.where(bv[:,2]>1.5,.44,1)+.25*(bv[:,1]>.0)+.05*bnz)
belly=np.where(bv[:,1]>.1,1,belly); bc=mixc(CREAM,mixc(APR,PLUM,bs),belly)
hx,hy,hz=hv.T; muz=ss(-.62,-.38,hy); smooth_nose=ss(-1.01,-1.06,hy+.10*(hz+.06))*ss(-.13,-.06,hz)
inside=(hy<-.6)&(abs(hz-MZ(hx))<.0165)&(abs(hx)<.299)
hsp=coat(hv,sites((-.7,-1.2,-.8),(.7,.7,1.2),.27),.06)*ss(-.35,-.15,hy)*ss(-.02,.1,hz+.4*abs(hx))
hc=mixc(CREAM,APR,ss(-.2,.12,hz+.1*abs(hx))*ss(-.85,-.45,hy)); hc=mixc(hc,PLUM,hsp*.95); hc=mixc(hc,PLUM,ss(.84,.88,hz)*(hy>0)); hc=mixc(hc,hexc('b9826a'),smooth_nose); hc[inside]=hexc('5a1626')
furm=mat('fur',attr='col',rough=.55,Specular_IOR_Level=.25,Sheen_Weight=.0,Coat_Weight=0.); skin=mat('skin',attr='col',rough=.42,Subsurface_Weight=.12,Subsurface_Scale=.05)
B=mesh('body',bv,bf,skin,bc); HD=mesh('head',hv,hf,skin,hc)
class Fur:
    """Hair rooted on triangles; follows any deformation of the mesh."""
    def __init__(s,name,v,f,col,dens,length,flow,rad=.0042,curl=.10,lift=.55,rough=.25,seed=0,k=5):
        g=np.random.default_rng(seed); t=v[f]; ar=np.linalg.norm(np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0]),axis=1)/2
        Lt=length[f].mean(1); w=ar*(Lt>.004); n=int(w.sum()*dens*Q); s.f=f[g.choice(len(f),n,p=w/w.sum())]; r=g.uniform(size=(n,2)); r=np.where(r.sum(1,keepdims=True)>1,1-r,r); s.b=np.c_[1-r.sum(1),r]
        root=np.einsum('nk,nkd->nd',s.b,v[s.f]); c=np.einsum('nk,nkd->nd',s.b,col[s.f]); L_=np.einsum('nk,nk->n',s.b,length[s.f])*g.uniform(.65,1.15,n)
        F=s.frame(v); N=F[:,:,2]; fl=np.einsum('nk,nkd->nd',s.b,flow[s.f]); fl=nrm(fl-N*np.sum(fl*N,1,keepdims=True))
        cl=np.stack([np.sin(root@g.normal(size=3)*26/Q**.0+j) for j in range(3)],1)*.2   # clumps
        d0=nrm(N*lift+fl+cl*.6+g.normal(size=(n,3))*rough); d1=nrm(fl*1.2-N*.25+cl+g.normal(size=(n,3))*rough)
        u=np.linspace(0,1,k)[None,:,None]; off=L_[:,None,None]*(d0[:,None]*(u-.45*u**2)+d1[:,None]*(.55*u**2))+curl*L_[:,None,None]*np.sin(u*5+g.uniform(0,6,(n,1,1)))*cl[:,None]*u
        s.loc=np.einsum('nji,nkj->nki',F,off).astype(np.float32)
        c=np.clip(c*g.uniform(.80,1.18,(n,1)),0,1); R=rad/max(Q,.05)**.5*A([1,.95,.8,.5,.08]) if k==5 else rad
        s.o=curves(name,s.pts(v),R,c,furm)
    def frame(s,v):
        t=v[s.f]; e=nrm(t[:,1]-t[:,0]); n=nrm(np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0])); return np.stack([e,np.cross(n,e),n],-1)
    def pts(s,v): return np.einsum('nk,nkd->nd',s.b,v[s.f])[:,None]+np.einsum('nij,nkj->nki',s.frame(v),s.loc)
    def pose(s,v): sethair(s.o.data,s.pts(v))
Bf=Fur('bfur',bv,bf,bc,15000,np.where(bv[:,2]>1.6,.085,.12)*(bv[:,1]<.75)*(bv[:,2]<3.6)*(bv[:,2]>-.95),A([[0,-.12,-1]])+np.c_[bv[:,0]*.3,0*bv[:,0],0*bv[:,0]],.0045,seed=1)
eye=np.min([np.linalg.norm(hv-A([q*.27,-.33,.45]),axis=1) for q in (-1,1)],0)
hl=.055*np.ones(len(hv)); hl*=1-smooth_nose; hl*=ss(-1.02,-.7,hy)*.6+.4; hl[abs(hz-MZ(hx))*(hy<-.55)+(hy>=-.55)+(abs(hx)>.33)<.035]=0; hl*=ss(.17,.215,eye); hl=np.where(hz>.86,.075,hl); hl[hz<-.62]=0
hflow=np.c_[hx*1.2,0*hx+.9,.25*np.sign(hz)-.35*(hy>-.1)]; Hf=Fur('hfur',hv,hf,hc,34000,hl,hflow,.0030,seed=2,lift=.45)
# ---------- eyes, lids, teeth, tongue ----------
def sph(n=40,m=28,cap=1.):
    a=np.linspace(0,2*np.pi,n,endpoint=False); b=np.linspace(1e-3,np.pi*cap,m); v=np.stack([np.sin(b)[:,None]*np.cos(a),-np.cos(b)[:,None]*np.ones(n),np.sin(b)[:,None]*np.sin(a)],-1).reshape(-1,3); return v,tubefaces(m,n),np.repeat(b,n)
ev,ef,eb=sph(48,60); ang=eb; ec=np.tile(hexc('fbf7ee'),(len(ev),1)); 
ec[ang<.56]=hexc('123f3f'); ir=(ang<.53); ec[ir]=mixc(hexc('0f7f78'),hexc('6fe0b8'),np.clip((ang[ir]-.25)/.28,0,1)); ec[ang<.27]=hexc('050505')
em=mat('eye',attr='col',rough=.06,Coat_Weight=1.,Coat_Roughness=.02); ER=.186; EC=[A([q*.262,-.335,.445]) for q in (-1,1)]
EY=[mesh('eye',ev,ef,em,ec) for _ in EC]
lv,lf,_=sph(48,24,.5); lv=lv[:,[0,2,1]]*A([1,1,-1]); lc=np.tile(APR*.80+CREAM*.12+PLUM*.08,(len(lv),1)); lm=mat('lid',attr='col',rough=.5)
LU=[mesh('lid',lv,lf,lm,lc) for _ in EC]; LL=[mesh('lidl',lv,lf,lm,lc) for _ in EC]
for o in LU+LL: q=o.modifiers.new('s','SOLIDIFY'); q.thickness=.03
hoofm=mat('hoof',HOOF,.28,Coat_Weight=.4); lash=[mesh('lash',np.zeros((5*6*6,3)),np.vstack([tubefaces(6,6,i*36) for i in range(5)]),hoofm) for _ in EC]
def rbox(c,r,n=4): v,f,_=sph(24,16); return np.sign(v)*abs(v)**(2/n)*A(r)+A(c),f
tm=mat('teeth',hexc('fff6e0'),.2,Coat_Weight=.5); TE=[]
for i in range(4):
    x=(i-1.5)*.082; v,f=rbox((x,-.965+.9*x*x,-.235+.6*x*x),(.040,.028,.052)); TE.append((mesh('tooth',v,f,tm),v))
v,f=rbox((0,-.82,-.285),(.15,.17,.03),2.4); TG=(mesh('tongue',v,f,mat('tongue',hexc('e0566a'),.3,Subsurface_Weight=.2)),v)
BW=[mesh('brow',np.zeros((14*12,3)),tubefaces(14,12),mat('browm',TEAL*.7,.7)) for _ in EC]
# ---------- ears, mane, scarf ----------
eu=np.linspace(0,1,18); ew=np.sin(np.pi*np.clip(eu*.94+.05,0,1)**.8)*.125
def earv(q,flap):
    d=nrm(A([q*1.,.12,.22+flap])); P=A([q*.33,.12,.36])+d*(eu[:,None]*.50)+A([0,0,-.12])*(eu[:,None]**2); a=np.linspace(0,2*np.pi,20,endpoint=False)
    up=nrm(np.cross(d,[0,1,0])*q*-1); fw=nrm(np.cross(up,d))*1.; fw=fw*np.sign(-fw[1]); return (P[:,None]+ew[:,None,None]*(np.cos(a)[None,:,None]*up+(.22*np.sin(a)-.35*np.sin(a)**2*(np.sin(a)>0))[None,:,None]*fw)).reshape(-1,3)
EAR=[]
for q in (-1,1):
    v=earv(q,0); a=np.tile(np.linspace(0,2*np.pi,20,endpoint=False),18); inner=ss(.35,.75,np.sin(a)); c=mixc(APR,CORAL*.7+CREAM*.3,inner); f=tubefaces(18,20); f=f if q<0 else f[:,::-1]
    tri=np.vstack([f[:,[0,1,2]],f[:,[0,2,3]]]); EAR.append((q,mesh('ear',v,tri,skin,c),Fur('earf',v,tri,c,30000,.06*(1-.8*inner),np.tile([q*1.,0,.1],(len(v),1)),.003,seed=5+q)))
def strands(n,root,dirn,L_,g,wild):
    u=np.linspace(0,1,5)[None,:,None]; return root[:,None]+L_[:,None,None]*(dirn[:,None]*u+(g.normal(size=(n,1,3))*wild+A([0,0,-.35]))*u**2)
g=np.random.default_rng(9); n=int(9000*Q); r=np.c_[g.normal(size=n)*.075,g.uniform(-.17,.32,n),np.zeros(n)]; r[:,2]=.24+.37*np.sqrt(np.clip(1-(r[:,0]/.4)**2-((r[:,1]-.02)/.43)**2,0,1))
cl=np.sin(r@g.normal(size=(3,3))*40)*.22; TUFT=strands(n,r,nrm(np.c_[r[:,0]*2.5,-.25+0*r[:,0],np.ones(n)]+cl),g.uniform(.2,.42,n),g,.10)
n=int(16000*Q); z=g.uniform(1.0,3.7,n); r=np.c_[g.normal(size=n)*.05,.24+.2*ss(2.6,1.0,z),z]; cl=np.sin(r@g.normal(size=(3,3))*25)*.35; MANE=strands(n,r,nrm(np.c_[g.normal(size=n)*.55,np.ones(n),.5+0*z]+cl),g.uniform(.18,.34,n),g,.2)
hr=A([1,.95,.8,.5,.08])*.0048/Q**.5
tc=lambda n:np.clip(mixc(TEAL,hexc('0d5f73'),g.uniform(0,1,n))*g.uniform(.8,1.25,(n,1)),0,1)
TU=curves('tuft',TUFT,hr,tc(len(TUFT)),furm); MA=curves('mane',MANE,hr,tc(len(MANE)),furm)
su=np.linspace(0,2*np.pi,49); sa=np.linspace(0,2*np.pi,14,endpoint=False)
def scarf():   # bandana ring + knotted front triangle, in rest space
    z=1.62; rr=.47; P=np.c_[np.sin(su)*rr,.04-np.cos(su)*rr*.95,z-.10*np.cos(su)]; c=(P[:,None]+(.075+.012*np.sin(su*17))[:,None,None]*(np.cos(sa)[None,:,None]*nrm(P-A([0,.04,z]))[:,None]*.7+np.sin(sa)[None,:,None]*A([0,0,1.35]))).reshape(-1,3); return c
sv=scarf(); SC=mesh('scarf',sv,tubefaces(49,14),bump_:=mat('scarf',hexc('f2c230'),.75,Sheen_Weight=.4))
tu,tw=np.meshgrid(np.linspace(-1,1,33),np.linspace(0,1,17)); tv=np.c_[(tu*(1-tw)*.40).ravel(),(-.50-.12*tw+.16*(tu*(1-tw))**2+.018*np.sin(tu*9+tw*4)*(tw+.2)).ravel(),(1.56-.52*tw+.08*(tu*(1-tw))**2).ravel()]
i=np.arange(16)[:,None]*33+np.arange(32)[None]; TR=mesh('tri',tv,np.stack([i,i+33,i+34,i+1],-1).reshape(-1,4),bump_); q=TR.modifiers.new('s','SOLIDIFY'); q.thickness=.025
# ---------- arms and hands ----------
AN,AS=46,26; au=np.linspace(0,1,AN); AR=.235-.085*au+.05*np.exp(-((au-.93)/.05)**2); tri_=lambda f:np.vstack([f[:,[0,1,2]],f[:,[0,2,3]]]); AF=tri_(tubefaces(AN,AS))[:,::-1]
def bez(P,sig=5):
    P=A(P); L_=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))]; t=np.linspace(0,L_[-1],AN); q=np.c_[[np.interp(t,L_,P[:,k]) for k in range(3)]].T; r=gaussian_filter1d(q,sig,axis=0,mode='nearest'); w=np.minimum(1,np.minimum(np.arange(AN),np.arange(AN)[::-1])/6)[:,None]; return q*(1-w)+r*w
FN,FS=12,12; fu=np.linspace(0,1,FN); FRr=np.array([.030,.066,.075,.075,.074,.073,.073,.074,.073,.066,.047,.012]); fc=np.repeat(mixc(CREAM*.55+APR*.45,HOOF,ss(.58,.64,fu)),FS,0); fm=mat('finger',attr='col',rough=.33,Coat_Weight=.35,Subsurface_Weight=.08,Subsurface_Scale=.04)
pv,pf,_=sph(24,18); ARMS=[]
rest=tube(bez([(0,0,0),(0,0,-1.1),(0,0,-2.2)]),AR,AS,(0,-1,0)); ac=mixc(APR,PLUM,coat(rest*1.0,sites((-.4,-.4,-2.4),(.4,.4,.2),.3),.065)); ac=mixc(ac,CREAM,ss(.86,.92,np.repeat(au,AS)))
for q in (-1,1):
    ARMS.append(dict(q=q,m=mesh('arm',rest,AF,skin,ac),f=Fur('armf',rest,AF,ac,17000,np.repeat(.10+.05*ss(.8,.95,au),AS),np.tile([0,0,-1.],(len(rest),1)),.0045,seed=11+q),p=mesh('palm',pv,pf,fm,np.tile(CREAM*.55+APR*.45,(len(pv),1))),d=[mesh('fing',np.zeros((FN*FS,3)),tubefaces(FN,FS),fm,fc) for _ in range(4)]))
def finger(b,d,n,l,curl):
    P=[b]
    for k in range(FN-1): a=curl*(k/(FN-1))**.8; P.append(P[-1]+(d*math.cos(a)+n*math.sin(a))*l/(FN-1))
    return tube(P,FRr,FS,np.cross(d,n))
# ---------- notes ----------
NN=96; NW,NH=.80,.368; gu,gv=np.meshgrid(np.linspace(-.5,.5,11),np.linspace(-.5,.5,4)); npts=gu.size; i=np.arange(3)[:,None]*11+np.arange(10)[None]; nf=np.stack([i,i+1,i+12,i+11],-1).reshape(-1,4)
paper=mat('note',tex=sys.path[0]+'/note.png' if os.path.exists(HERE+'/note.png') else os.environ['NOTE'],rough=.55)
NO=mesh('notes',np.zeros((NN*npts,3)),(nf[None]+np.arange(NN)[:,None,None]*npts).reshape(-1,4),paper,uv=np.tile(np.c_[gu.ravel()+.5,gv.ravel()+.5],(NN,1)))
NO.data.materials.append(mat('rim',hexc('e6ecd0'),.7)); q=NO.modifiers.new('s','SOLIDIFY'); q.thickness=.0085; q.offset=0; q.material_offset_rim=1
# ---------- stall ----------
def box(c,sz,m,uv=False,rot=0):
    v=A([(x,y,z) for x in(-.5,.5) for y in(-.5,.5) for z in(-.5,.5)])*sz; r=A([[math.cos(rot),-math.sin(rot),0],[math.sin(rot),math.cos(rot),0],[0,0,1]]); o=mesh('box',v@r.T+A(c),[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]],m,smooth=False); return o
wood=mat('wood',rough=.55); nt=wood.node_tree; b=next(x for x in nt.nodes if x.type=='BSDF_PRINCIPLED'); ge=nt.nodes.new('ShaderNodeNewGeometry'); mp=nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.7,9,9); nz=nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=2.4; nz.inputs['Detail'].default_value=9; cr=nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color=(*hexc('4a2413'),1); cr.color_ramp.elements[1].color=(*hexc('b0683a'),1); cr.color_ramp.elements[0].position=.3; cr.color_ramp.elements[1].position=.7
bu=nt.nodes.new('ShaderNodeBump'); bu.inputs['Distance'].default_value=.02
for a_,b_ in ((ge.outputs['Position'],mp.inputs[0]),(mp.outputs[0],nz.inputs['Vector']),(nz.outputs[0],cr.inputs[0]),(cr.outputs[0],b.inputs['Base Color']),(nz.outputs[0],bu.inputs['Height']),(bu.outputs[0],b.inputs['Normal'])): nt.links.new(a_,b_)
TZ=.30
for k in range(4): box((0,-1.35-k*.29,TZ-.06),(6,.275,.12),wood)
edge=mat('edge',hexc('cfd8b4'),.7); band=mat('band',hexc('d8503c'),.6)
for (x,y,n_,r) in ((-1.05,-1.95,9,.25),(1.12,-1.9,6,-.3),(-.98,-1.52,12,-.1),(1.3,-1.5,10,.15)):
    for k in range(n_):
        z=TZ+.018+k*.036; j=rng.normal(size=3)*[.012,.012,.03]; box((x+j[0],y+j[1],z),(NW,NH,.031),edge,rot=r+j[2])
    z=TZ+n_*.036+.004; c,s_=math.cos(r),math.sin(r); R=A([[c,-s_],[s_,c]]); q=(A([(-.5,-.5),(.5,-.5),(.5,.5),(-.5,.5)])*[NW,NH])@R.T+[x,y]; mesh('top',np.c_[q,np.full(4,z)],[[0,1,2,3]],paper,uv=[(0,0),(1,0),(1,1),(0,1)],smooth=False)
    box((x,y,TZ+n_*.018),(.10,NH+.02,n_*.036+.016),band,rot=r)
light('AREA',(-3.6,-6,6.2),(0,0,2.6),520,(1,.86,.70),2.6); light('AREA',(4.2,3.6,5.4),(0,0,2.8),900,(1,.55,.26),1.6); light('AREA',(-4.4,3,4.4),(0,0,2.8),420,(1,.50,.38),1.6); light('AREA',(4.5,-5,2.),(0,0,2.2),130,(.62,.62,1),4)
wn=s.world.node_tree
if wn is None: s.world.use_nodes=True; wn=s.world.node_tree
q=next((x for x in wn.nodes if x.type=='BACKGROUND'),None)
if q is None: q=wn.nodes.new('ShaderNodeBackground'); o=wn.nodes.new('ShaderNodeOutputWorld'); wn.links.new(q.outputs[0],o.inputs[0])
q.inputs[0].default_value=(.95,.60,.52,1); q.inputs[1].default_value=.38
cam=camera((0,-9,2.7),(0,0,2.55),38)
# ---------- animation helpers ----------
def key(t,*ks):
    """smooth keyframes ((time,value),...) with cubic easing"""
    T=[k[0] for k in ks]; V=[A(k[1],float) for k in ks]
    if t<=T[0]: return V[0]
    for a,b,x,y in zip(T,T[1:],V,V[1:]):
        if t<b: u=(t-a)/(b-a); u=u*u*(3-2*u); return x+(y-x)*u
    return V[-1]
def Rx(a): c,s=math.cos(a),math.sin(a); return A([[1,0,0],[0,c,-s],[0,s,c]])
def Ry(a): c,s=math.cos(a),math.sin(a); return A([[c,0,s],[0,1,0],[-s,0,c]])
def Rz(a): c,s=math.cos(a),math.sin(a); return A([[c,-s,0],[s,c,0],[0,0,1]])
def orth(M): 
    x=nrm(M[...,0]); z=M[...,2]; z=nrm(z-x*np.sum(x*z,-1,keepdims=True)); return np.stack([x,np.cross(z,x),z],-1)
from choreo import choreo
def pose(fr):
    c=choreo(fr/FPS,key); HP=A(c['head']); yaw,pitch,roll=c['rot']; HR=Rz(yaw)@Rx(pitch)@Ry(roll); lean,sway=c['lean']; BR=Ry(sway)@Rx(lean); BO=A([0,0,-1.2+c['rise']]); br=c['breath']
    P0=BR@(A([0,.05,N0])-[0,0,-1.2])+BO; up0=BR@A([0,0,1.]); L_=np.linalg.norm(HP-P0); P1=P0+up0*L_*.42; P2=HP-HR@A([0,.12,1.])*L_*.34
    def deform(v):
        t=np.clip((v[:,2]-N0)/(NB[2]-N0),0,1)[:,None]; r=v-A([0,0,-1.2]); r=r*np.where(v[:,2:]<1.1,[[1+br,1+br,1]],[[1,1,1]]); lo=r@BR.T+BO
        ce=(1-t)**3*P0+3*(1-t)**2*t*P1+3*(1-t)*t*t*P2+t**3*HP; T=nrm(3*(1-t)**2*(P1-P0)+6*(1-t)*t*(P2-P1)+3*t*t*(HP-P2))
        w=t*t*(3-2*t); X=nrm((BR@[1,0,0])*(1-w)+(HR@[1,0,0])*w); X=nrm(X-T*np.sum(X*T,1,keepdims=True)); Y=np.cross(T,X); q=ce+v[:,:1]*X+(v[:,1:2]-.05*(1-t))*Y+np.maximum(v[:,2:]-NB[2],0)*T
        return np.where(v[:,2:]<N0,lo,q)
    hd=lambda v:v@HR.T+HP
    v=deform(bv); setverts(B,v); Bf.pose(v); setverts(SC,deform(sv)); w=tv.copy(); w[:,1]-=.05*math.sin(fr*.13)*tw.ravel()+.02; w[:,0]+=.05*math.sin(fr*.1)*tw.ravel(); setverts(TR,deform(w)); sethair(MA.data,deform(MANE.reshape(-1,3)).reshape(MANE.shape))
    # face: jaw opens below the smile line, corners lift with the grin
    def face(v,jaw=None):
        x,y,z=v.T; o=v.copy(); fr_=ss(-.35,-.75,y); lo=(1-ss(-.005,.005,z-MZ(x)))*ss(-.68,-.50,z+.12*(y>-.5)*3) if jaw is None else jaw
        o[:,2]-=lo*fr_*c['jaw']*(1-.75*np.clip(abs(x)/.33,0,1)**2); cor=np.exp(-((abs(x)-.29)/.12)**2-((z-MZ(x))/.13)**2)*fr_; o[:,2]+=cor*c['smile']*.075; o[:,0]+=np.sign(x)*cor*c['smile']*.035; return o
    v=hd(face(hv)); setverts(HD,v); Hf.pose(v)
    for o,t in TE: setverts(o,hd(face(t,0*t[:,0])))
    setverts(TG[0],hd(face(TG[1],np.ones(len(TG[1])))))
    tu_=TUFT.copy(); u=np.linspace(0,1,5)**2; tu_[...,0]+=u*c['flop']*.12; tu_[...,1]+=u*c['flop2']*.12; sethair(TU.data,hd(tu_.reshape(-1,3)).reshape(TUFT.shape))
    for q,o,f in EAR: v=hd(earv(q,c['ear'][(q+1)//2])); setverts(o,v); f.pose(v)
    look=A(c['look']); 
    for k,(C,q) in enumerate(zip(EC,(-1,1))):
        d=nrm(HR.T@(look-HP)-C); ya=np.clip(math.atan2(d[0],-d[1]),-.62,.62)+q*.05; pi_=np.clip(math.asin(d[2]),-.5,.5); E_=Rz(ya)@Rx(-pi_); setverts(EY[k],hd((ev*ER)@E_.T+C))
        op=c['lid'][k]; ro=Rz(q*.10)@Ry(q*c['brow'][k])
        # lid = hemisphere rotated about the x axis; op 1 = wide open, 0 = shut
        a=-.62+(1-op)*1.5; U=ro@Rx(a); setverts(LU[k],hd((lv*A([1,1,1])*ER*1.045)@U.T+C)); a2=math.pi+.78-.25*(1-op)-.16*c['smile']; setverts(LL[k],hd((lv*ER*1.035)@(ro@Rx(a2)).T+C))
        w=np.linspace(-1,1,14); bl=c['blift'][k]; ang=c['brow'][k]*1.6
        setverts(BW[k],hd(tube(np.c_[C[0]+w*.17,np.full(14,C[1]-.10)+.09*w**2,C[2]+.245+bl-.055*w**2+w*math.sin(ang)*.17],.036*np.sqrt(np.clip(1.02-w**2,0,1)),12,(0,-1,0))))
        ls=[]
        for j in range(5):
            th=q*(.15+j*.21); base=A([math.sin(th),-math.cos(th),0.])*ER*1.05; tip=base*1.24+A([0,0,.03]); m=(base+tip)/2-A([0,0,.02]); uu=np.linspace(0,1,6)[:,None]; ls.append(tube((1-uu)**2*base+2*uu*(1-uu)*m+uu**2*tip,np.linspace(.013,.002,6),6))
        setverts(lash[k],hd(np.vstack(ls)@U.T+C))
    for a in ARMS:
        q=a['q']; h=c['hands'][(q+1)//2]; S=BR@(A([q*.60,-.05,1.12])-[0,0,-1.2])+BO; T=A(h['p'],float); fd=nrm(A(h['f'],float)); pn=A(h['n'],float); pn=nrm(pn-fd*(pn@fd)); wr=T-fd*.24-pn*.02
        l1,l2=1.12,1.12; D=wr-S; L_=np.linalg.norm(D); st=max(1,L_/(l1+l2-.02)); l1*=st; l2*=st; x=(l1*l1-l2*l2+L_*L_)/(2*L_); hgt=math.sqrt(max(l1*l1-x*x,0)); ax=D/L_; po=A(h.get('pole',(q*.8,.0,-1.)),float); po=nrm(po-ax*(po@ax)); E_=S+ax*x+po*hgt
        In=S-A([q*.25,0,-.03]); v=tube(bez([In,S,E_,wr+nrm(E_-wr)*.02,wr+fd*.07]),AR,AS,(0,-1,.01)); setverts(a['m'],v); a['f'].pose(v)
        sd=np.cross(fd,pn); M=np.stack([sd,-pn,fd],-1); setverts(a['p'],(pv*A([.165,.085,.17]))@M.T+T-fd*.06-pn*.045); th=-1 if (sd@A([q,0,0]))>0 else 1
        if 'th' in h: th=h['th']
        for j in range(3): setverts(a['d'][j],finger(T+fd*.03+sd*(j-1)*.118-pn*.045,nrm(fd+sd*(j-1)*(.10+h.get('spread',0))),pn,.36-(j!=1)*.03,h.get('curl',1.)))
        setverts(a['d'][3],finger(T-fd*.10+sd*th*.11-pn*.03,nrm(fd*.55+sd*th*.9),nrm(pn-sd*th*.6),.29,h.get('tc',.9)))
    p,M,bend=c['notes']; M=orth(M); x=gu.ravel()*NW; y=gv.ravel()*NH; z=bend[:,None]*((x/(NW/2))**2-.33)*.16; setverts(NO,(p[:,None]+x[None,:,None]*M[:,None,:,0]+y[None,:,None]*M[:,None,:,1]+z[...,None]*M[:,None,:,2]).reshape(-1,3))
    aim(cam,c['cam'][0],c['cam'][1])
import time
for fr in FR:
    p=f'{out}/{fr:04d}.png'
    if os.path.exists(p): continue
    t=time.time(); pose(fr); t1=time.time(); s.cycles.seed=fr; s.render.filepath=p; bpy.ops.render.render(write_still=True); print('FRAME',fr,round(t1-t,1),round(time.time()-t,1),flush=True)
