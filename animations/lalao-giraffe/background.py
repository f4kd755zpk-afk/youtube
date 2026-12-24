"""Avenue of the Baobabs (Morondava, Madagascar) at sunset. usage: background.py out.png w h samples"""
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from common import *
out,w,h,sm=sys.argv[1],*map(int,sys.argv[2:5])
s=reset(w,h,sm); rng=np.random.default_rng(7)
s.cycles.max_bounces=6
# sky: vertical gradient + stretched noise clouds + sun glow
nt=s.world.node_tree if s.world.node_tree else None
if nt is None: s.world.use_nodes=True; nt=s.world.node_tree
N=nt.nodes; L=nt.links; N.clear()
def nd(t,**k):
    n=N.new(t)
    for a,b in k.items(): setattr(n,a,b)
    return n
tc=nd('ShaderNodeTexCoord'); sep=nd('ShaderNodeSeparateXYZ'); L.new(tc.outputs['Generated'],sep.inputs[0])
rp=nd('ShaderNodeValToRGB'); L.new(sep.outputs['Z'],rp.inputs[0]); e=rp.color_ramp.elements
stops=[(0,'ffb45e'),(.05,'ff9a55'),(.13,'f07a63'),(.24,'a8628a'),(.42,'4d5a9c')]
while len(e)<len(stops): e.new(.5)
for q,(p,c) in zip(e,stops): q.position=p; q.color=(*hexc(c),1)
mp=nd('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(2.2,2.2,13); L.new(tc.outputs['Generated'],mp.inputs[0])
nz=nd('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=1.6; nz.inputs['Detail'].default_value=8; L.new(mp.outputs[0],nz.inputs['Vector'])
cr=nd('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position=.5; cr.color_ramp.elements[1].position=.72; L.new(nz.outputs[0],cr.inputs[0])
mx=nd('ShaderNodeMixRGB'); L.new(cr.outputs[0],mx.inputs[0]); L.new(rp.outputs[0],mx.inputs[1]); mx.inputs[2].default_value=(1,.56,.36,1)
bg=nd('ShaderNodeBackground'); bg.inputs[1].default_value=1.0; o=nd('ShaderNodeOutputWorld'); L.new(mx.outputs[0],bg.inputs[0]); L.new(bg.outputs[0],o.inputs[0])

def haze(m,near=35,far=300,col='f79a62',mx_=.72):
    """distance haze mixed in the shader: cheap and noise free"""
    t=m.node_tree; o=next(n for n in t.nodes if n.type=='OUTPUT_MATERIAL'); src=o.inputs[0].links[0].from_socket
    cd=t.nodes.new('ShaderNodeCameraData'); mr=t.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value=near; mr.inputs[2].default_value=far; mr.inputs[4].default_value=mx_
    em=t.nodes.new('ShaderNodeEmission'); em.inputs[0].default_value=(*hexc(col),1); em.inputs[1].default_value=.8
    ms=t.nodes.new('ShaderNodeMixShader'); t.links.new(cd.outputs['View Distance'],mr.inputs[0]); t.links.new(mr.outputs[0],ms.inputs[0]); t.links.new(src,ms.inputs[1]); t.links.new(em.outputs[0],ms.inputs[2]); t.links.new(ms.outputs[0],o.inputs[0]); return m
def bump(m,scale,dist,sc=(1,1,1)):
    t=m.node_tree; b=next(n for n in t.nodes if n.type=='BSDF_PRINCIPLED'); g=t.nodes.new('ShaderNodeNewGeometry'); p=t.nodes.new('ShaderNodeMapping'); p.inputs['Scale'].default_value=sc
    n=t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=scale; n.inputs['Detail'].default_value=9; u=t.nodes.new('ShaderNodeBump'); u.inputs['Distance'].default_value=dist
    t.links.new(g.outputs['Position'],p.inputs[0]); t.links.new(p.outputs[0],n.inputs['Vector']); t.links.new(n.outputs[0],u.inputs['Height']); t.links.new(u.outputs[0],b.inputs['Normal']); return m
bark=haze(bump(mat('bark',attr='col',rough=.85),1.6,.25,(1,1,.35))); leaf=haze(mat('leaf',attr='col',rough=.6)); grd=haze(bump(mat('ground',attr='col',rough=.95),3,.08)); gr=haze(mat('grass',attr='col',rough=.8))
GZ=-1.6
def road(y): return 2.0*np.sin(y/60)
# ground
gx=np.linspace(-1,1,260); gx=np.sign(gx)*abs(gx)**2*160; gy=np.linspace(0,1,420)**2.2*420-8
X,Y=np.meshgrid(gx,gy); Z=np.array([noise.noise(Vector((x*.25,y*.25,0)))*.18+noise.noise(Vector((x,y,3)))*.05 for x,y in zip(X.ravel(),Y.ravel())])
off=abs(X-road(Y)).ravel(); rw=np.clip((off-3.2)/1.5,0,1); Z=GZ+Z*(.35+rw)+rw*.25-.10*np.exp(-((off-1.3)/.35)**2)
n2=np.array([noise.noise(Vector((x*.5,y*.5,9))) for x,y in zip(X.ravel(),Y.ravel())])[:,None]
C=hexc('b5673a')*(1-rw[:,None])+hexc('8a7a3a')*rw[:,None]; C=C*(1+.35*n2)
i=np.arange(419)[:,None]*260+np.arange(259)[None]; F=np.stack([i,i+1,i+261,i+260],-1).reshape(-1,4)
mesh('ground',np.c_[X.ravel(),Y.ravel(),Z],F,grd,C)
# baobabs
def baobab(x,y,H,R,seed,detail=1):
    g=np.random.default_rng(seed); V=[];Fs=[];Cs=[];off=0; tips=[]
    def add(P,Rr,ns,c,rough_=0):
        nonlocal off
        v=tube(P,Rr,ns,(1,0,0))
        if rough_:
            cen=np.repeat(P,ns,0); d=v-cen; q=np.array([noise.noise(Vector((a[0]*1.1+seed,a[1]*1.1,a[2]*.22)))+.4*noise.noise(Vector((a[0]*3+seed,a[1]*3,a[2]*.7))) for a in v]); v=cen+d*(1+rough_*q[:,None])
        V.append(v);Fs.append(tubefaces(len(P),ns,off));off+=len(v);Cs.append(np.tile(c,(len(v),1))*(1+.25*g.normal(size=(len(v),1))*.4))
    t=np.linspace(0,1,60); lean=g.normal(size=2)*.025*H
    P=np.c_[lean[0]*t**2,lean[1]*t**2,t*H]
    prof=R*(1+.5*np.exp(-t/.03)+.08*np.sin(t*4+seed)-.28*t-.32*np.clip((t-.86)/.14,0,1)**2)
    add(P,prof,72,hexc('a8705a'),.16)
    def branch(p,d,l,r,lev):
        n=7; Q=[p]
        for k in range(n):
            d=nrm(d+g.normal(size=3)*.17+np.array([0,0,.05 if lev else .02])); Q.append(Q[-1]+d*l/n)
        Q=np.array(Q); add(Q,np.linspace(r,r*.45,n+1),9 if lev<2 else 5,hexc('94604c'))
        if lev>=3: tips.append(Q[-1]); return
        for k in range(g.integers(2,4)+(lev==0)):
            a=g.integers(3,n+1); nd_=nrm(d+g.normal(size=3)*[.75,.75,.35]); branch(Q[a],nd_,l*g.uniform(.5,.75),r*.5,lev+1)
    nb=9
    for k in range(nb):
        a=k/nb*6.283+g.uniform(-.25,.25); zz=H*g.uniform(.93,1.0)
        branch(P[-1]*[1,1,0]+np.array([math.cos(a)*R*.3,math.sin(a)*R*.3,zz]),nrm(np.array([math.cos(a),math.sin(a),g.uniform(.12,.75)])),H*g.uniform(.17,.25),R*.2,0)
    v=np.vstack(V)+[x,y,GZ-.2]; mesh('b',v,np.vstack(Fs),bark,np.vstack(Cs))
    T=np.array(tips); nl=130 if detail else 60; c=np.repeat(T,nl,0)+g.normal(size=(len(T)*nl,3))*[H*.032,H*.032,H*.011]
    sz=H*.0048*g.uniform(.6,1.4,(len(c),1)); u=nrm(g.normal(size=c.shape)); w_=nrm(np.cross(u,g.normal(size=c.shape)))
    v=np.stack([c-u*sz*1.6,c+w_*sz*.7,c+u*sz*1.6,c-w_*sz*.7],1).reshape(-1,3)+[x,y,GZ-.2]
    base=hexc('5f7f35')*g.uniform(.55,1.5,(len(c),1)); mesh('l',v,np.arange(len(v)).reshape(-1,4),leaf,np.repeat(base,4,0),False)
T=[(-8.2,31,17,1.5),(8.8,36,18,1.6),(-8.6,50,19,1.7),(8.8,58,18,1.6),(-8.6,74,20,1.7),(10,84,21,1.7),(-9,104,20,1.6),(8.5,118,20,1.6),(-8,146,21,1.7),(11,155,20,1.6),(-19,70,18,1.4),(22,95,20,1.5),(-28,120,20,1.5),(7,195,20,1.6),(-8,205,20,1.6),(34,160,20,1.5),(-42,180,20,1.5)]
for k,(x,y,H,R) in enumerate(T): baobab(x+road(y),y,H,R,k+3,y<70)
# grass and shrubs beside the road
n=150000; y=rng.uniform(0,1,n)**1.7*140+1; side=rng.choice([-1,1],n); x=road(y)+side*(3.6+rng.exponential(1,n)*(3+y*.16)); keep=np.array([noise.noise(Vector((a*.4,b*.4,5))) for a,b in zip(x,y)])>-.12; x,y=x[keep],y[keep]; n=len(x)
l=rng.uniform(.25,.8,n)*(1+y*.006); k=np.linspace(0,1,4)[None,:,None]; d=np.c_[rng.normal(size=(n,2))*.25,np.ones(n)]; b=np.c_[rng.normal(size=(n,2))*.5,-.25*np.ones(n)]
P=np.c_[x,y,np.full(n,GZ+.1)][:,None]+l[:,None,None]*(d[:,None]*k+b[:,None]*k**2)
mixc=rng.uniform(size=(n,1)); curves('g',P,np.array([.012,.010,.007,.001])*1.6,hexc('c9a24e')*mixc+hexc('6d7a35')*(1-mixc),gr)
for q in range(60):   # shrubs
    yy=rng.uniform(12,130); xx=road(yy)+rng.choice([-1,1])*rng.uniform(5,28); r=rng.uniform(.5,1.3); m_=1600
    c=nrm(rng.normal(size=(m_,3)))*rng.uniform(.6,1,(m_,1))*[r,r,r*.7]+[xx,yy,GZ+r*.45]; u=nrm(rng.normal(size=c.shape)); w_=nrm(np.cross(u,rng.normal(size=c.shape))); z=.075
    v=np.stack([c-u*z*1.5,c+w_*z,c+u*z*1.5,c-w_*z],1).reshape(-1,3); mesh('s',v,np.arange(len(v)).reshape(-1,4),leaf,np.repeat(hexc('66803a')*rng.uniform(.5,1.4,(m_,1)),4,0),False)
light('SUN',(-60,95,26),(0,0,0),8,(1,.62,.32),.02); light('SUN',(30,-60,40),(0,0,0),1.3,(1,.74,.6),.3)
# glowing sun disc low between the trees
v=[(math.cos(a)*7,0,math.sin(a)*7) for a in np.linspace(0,6.283,48,endpoint=False)]; me=bpy.data.meshes.new('sun'); me.from_pydata(v,[],[list(range(48))]); so=link('sun',me); so.location=(-26,400,42)
sm_=mat('sun',(0,0,0)); b=next(n for n in sm_.node_tree.nodes if n.type=='BSDF_PRINCIPLED'); b.inputs['Emission Color'].default_value=(1,.78,.42,1); b.inputs['Emission Strength'].default_value=5; me.materials.append(sm_)
camera((0,-9,2.7),(0,40,5.3),33); s.render.filepath=out; bpy.ops.render.render(write_still=True)
