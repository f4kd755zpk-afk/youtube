# Traces light around a non-spinning black hole (Schwarzschild) once and saves where every pixel's ray hits the gas disk.
# python raytrace.py <name> <tilt in degrees> -> build/bh-<name>.bin (units: 1 = event horizon radius)
import numpy as np,sys
name,tilt=sys.argv[1],np.radians(float(sys.argv[2]));W,H=960,540;R0=26.;IN,OUT=2.6,9.
cam=R0*np.array([0,-np.cos(tilt),np.sin(tilt)],np.float32);f=-cam/R0;r=np.array([1,0,0],np.float32);u=np.cross(r,f)
x,y=np.meshgrid((np.arange(W)+.5-W/2)/(W/2),(H/2-np.arange(H)-.5)/(W/2));k=.40
d=f+k*x[...,None]*r+k*y[...,None]*u;d=(d/np.linalg.norm(d,axis=-1,keepdims=True)).reshape(-1,3).astype(np.float32)
p=np.repeat(cam[None].astype(np.float32),len(d),0);h2=(np.cross(p,d)**2).sum(1)
hit=np.zeros((len(d),2,2),np.float32);n=np.zeros(len(d),int);hole=np.zeros(len(d),bool);ids=np.arange(len(d));mn=np.full(len(d),99.,np.float32)
acc=lambda p,h2:-1.5*h2[:,None]*p/((p*p).sum(1)**2.5)[:,None]
for s in range(700):
    rr=np.sqrt((p*p).sum(1));dt=np.clip(rr*.07,.02,1.2)[:,None].astype(np.float32)
    v=d+acc(p,h2)*dt/2;q=p+v*dt;d2=v+acc(q,h2)*dt/2
    cr=np.where(p[:,2]*q[:,2]<0)[0]
    if len(cr):
        a=(p[cr,2]/(p[cr,2]-q[cr,2]))[:,None];z=p[cr]+a*(q[cr]-p[cr]);R=np.hypot(z[:,0],z[:,1]);ok=(R>IN)&(R<OUT);cr,z,R=cr[ok],z[ok],R[ok];g=ids[cr];ok=n[g]<2;g=g[ok];hit[g,n[g],0]=R[ok];hit[g,n[g],1]=np.arctan2(z[ok,1],z[ok,0]);n[g]+=1
    p,d=q,d2;r2=np.sqrt((p*p).sum(1));np.minimum.at(mn,ids,r2);hole[ids[r2<1.02]]=1;keep=(r2>=1.02)&((r2<30)|((p*d).sum(1)<0))
    if not keep.any():break
    p,d,h2,ids=p[keep],d[keep],h2[keep],ids[keep]
ring=np.exp(-((mn-1.5)/.035)**2)*(~hole)
np.concatenate([hit.reshape(-1,4),hole[:,None].astype(np.float32),ring[:,None]],1).astype(np.float32).tofile(f"build/bh-{name}.bin");print(name,s,hole.sum(),(n>0).sum())
