import bpy, numpy as np, math
from mathutils import noise, Vector
def reset(w,h,samples):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene
    if s.world is None: s.world=bpy.data.worlds.new("w")
    s.render.engine='CYCLES'; s.cycles.device='CPU'; s.cycles.samples=samples
    s.cycles.use_adaptive_sampling=True; s.cycles.adaptive_threshold=.03
    s.cycles.max_bounces=5; s.cycles.diffuse_bounces=2; s.cycles.glossy_bounces=2; s.cycles.transmission_bounces=3
    try: s.cycles.use_denoising=True; s.cycles.denoiser='OPENIMAGEDENOISE'
    except Exception as e: print('denoiser:',e)
    s.render.resolution_x=w; s.render.resolution_y=h; s.render.resolution_percentage=100
    s.view_settings.view_transform='AgX'
    try: s.view_settings.look='AgX - Medium High Contrast'
    except Exception as e: print(e)
    return s
def srgb(c):
    c=np.asarray(c,float); return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def hexc(h): return srgb([int(h[i:i+2],16)/255 for i in (0,2,4)])
def mat(name,color=None,rough=.6,attr=None,tex=None,**kw):
    m=bpy.data.materials.new(name)
    try: m.use_nodes=True
    except Exception: pass
    nt=m.node_tree; b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED')
    if color is not None: b.inputs['Base Color'].default_value=(*color,1)
    b.inputs['Roughness'].default_value=rough
    for k,v in kw.items():
        k=k.replace('_',' ')
        if k in b.inputs: b.inputs[k].default_value=v
        else: print('no input',k)
    if attr:
        a=nt.nodes.new('ShaderNodeAttribute'); a.attribute_name=attr; nt.links.new(a.outputs['Color'],b.inputs['Base Color'])
    if tex:
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(tex); nt.links.new(t.outputs['Color'],b.inputs['Base Color'])
    return m
def link(name,data,m=None):
    o=bpy.data.objects.new(name,data); bpy.context.scene.collection.objects.link(o)
    if m: data.materials.append(m)
    return o
def mesh(name,v,f,m=None,col=None,smooth=True,uv=None):
    me=bpy.data.meshes.new(name); f=np.asarray(f); k=f.shape[1]
    me.vertices.add(len(v)); me.vertices.foreach_set('co',np.asarray(v,np.float32).ravel())
    me.loops.add(f.size); me.loops.foreach_set('vertex_index',f.ravel().astype(np.int32))
    me.polygons.add(len(f)); me.polygons.foreach_set('loop_start',np.arange(0,f.size,k,dtype=np.int32))
    me.update(calc_edges=True)
    if smooth: me.polygons.foreach_set('use_smooth',np.ones(len(f),bool))
    if col is not None:
        a=me.attributes.new('col','FLOAT_COLOR','POINT'); a.data.foreach_set('color',np.c_[col,np.ones(len(col))].astype(np.float32).ravel())
    if uv is not None:
        l=me.uv_layers.new(name='uv'); l.data.foreach_set('uv',np.asarray(uv,np.float32)[f.ravel()].ravel())
    return link(name,me,m)
def setverts(o,v):
    o.data.vertices.foreach_set('co',np.asarray(v,np.float32).ravel()); o.data.update()
def tubefaces(nr,ns,off=0):
    i=np.arange(nr-1)[:,None]*ns; j=np.arange(ns)[None]; jn=(j+1)%ns
    return np.stack([i+j,i+jn,i+ns+jn,i+ns+j],-1).reshape(-1,4)+off
def nrm(a): return a/np.maximum(np.linalg.norm(a,axis=-1,keepdims=True),1e-9)
def tube(P,R,ns=16,up=(0,0,1),flat=1.):
    """Rings around polyline P with radius R; returns nr*ns vertices."""
    P=np.asarray(P,float); T=nrm(np.gradient(P,axis=0)); up=np.asarray(up,float)
    N=[]; n=up-T[0]*np.dot(up,T[0])
    if np.linalg.norm(n)<1e-3: n=np.cross(T[0],[1,0,0])
    n=nrm(n)
    for t in T:
        n=nrm(n-t*np.dot(n,t)); N.append(n)
    N=np.array(N); B=np.cross(T,N); a=np.linspace(0,2*np.pi,ns,endpoint=False); R=np.broadcast_to(R,(len(P),))
    return (P[:,None]+R[:,None,None]*(np.cos(a)[None,:,None]*N[:,None]*flat+np.sin(a)[None,:,None]*B[:,None])).reshape(-1,3)
def curves(name,P,rad,col,m):
    """P: n x k x 3 hair points, rad: k radii, col: n x 3."""
    n,k,_=P.shape; h=bpy.data.hair_curves.new(name); h.add_curves([k]*n)
    r=h.attributes.get('radius') or h.attributes.new('radius','FLOAT','POINT')
    r.data.foreach_set('value',np.broadcast_to(rad,(n,k)).astype(np.float32).ravel())
    a=h.attributes.new('col','FLOAT_COLOR','CURVE'); a.data.foreach_set('color',np.c_[col,np.ones(n)].astype(np.float32).ravel())
    sethair(h,P); return link(name,h,m)
def sethair(h,P):
    h.attributes['position'].data.foreach_set('vector',P.astype(np.float32).ravel()); h.update_tag()
def light(kind,loc,target,energy,color,size=1.):
    l=bpy.data.lights.new(kind,kind); l.energy=energy; l.color=color
    if kind=='AREA': l.size=size
    if kind=='SUN': l.angle=size
    o=link('light',l); o.location=loc; o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); return o
def camera(loc,target,f):
    c=bpy.data.cameras.new('c'); o=link('cam',c); c.sensor_fit='VERTICAL'; c.sensor_height=24; c.lens=f; c.clip_end=2000
    aim(o,loc,target); bpy.context.scene.camera=o; return o
def aim(o,loc,target):
    o.location=loc; o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
