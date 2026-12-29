// Cartoon characters: IK skeleton with smooth tube limbs and an expressive face.
import * as THREE from '/node_modules/three/build/three.module.js';
export const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const Y=V(0,1,0),clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const std=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.6,...o});
export function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}

class Loft{ // surface through elliptical rings
  constructor(n,m,mat,parent){this.n=n;this.m=m;this.c=[];this.r=[];
    const g=this.g=new THREE.BufferGeometry(),q=n*(m+1),uv=new Float32Array(q*2),ix=[];
    this.p=new Float32Array(q*3);this.nn=new Float32Array(q*3);
    for(let i=0;i<n;i++)for(let j=0;j<=m;j++){const k=i*(m+1)+j;uv[k*2]=1-j/m;uv[k*2+1]=i/(n-1);if(i<n-1&&j<m)ix.push(k,k+m+1,k+1,k+1,k+m+1,k+m+2)}
    g.setAttribute('position',new THREE.BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.BufferAttribute(this.nn,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(ix);
    this.mesh=new THREE.Mesh(g,mat);this.mesh.frustumCulled=false;this.mesh.castShadow=this.mesh.receiveShadow=true;parent.add(this.mesh)}
  // rings: [{c,t,ax,rx,rz}]
  set(R){const{m,p,nn}=this,az=V();let k=0;
    for(let i=0;i<this.n;i++){const r=R[i],a=R[Math.max(0,i-1)],b=R[Math.min(this.n-1,i+1)];
      const ds=Math.max(1e-4,a.c.distanceTo(b.c)),sl=clamp((b.rx-a.rx)/ds,-3,3);az.crossVectors(r.ax,r.t);
      for(let j=0;j<=m;j++){const A=j/m*Math.PI*2,c=Math.cos(A),s=Math.sin(A);
        p[k]=r.c.x+r.ax.x*c*r.rx+az.x*s*r.rz;p[k+1]=r.c.y+r.ax.y*c*r.rx+az.y*s*r.rz;p[k+2]=r.c.z+r.ax.z*c*r.rx+az.z*s*r.rz;
        let x=r.ax.x*c/r.rx+az.x*s/r.rz,y=r.ax.y*c/r.rx+az.y*s/r.rz,z=r.ax.z*c/r.rx+az.z*s/r.rz,l=Math.hypot(x,y,z)||1;
        x=x/l-r.t.x*sl;y=y/l-r.t.y*sl;z=z/l-r.t.z*sl;l=Math.hypot(x,y,z)||1;nn[k]=x/l;nn[k+1]=y/l;nn[k+2]=z/l;k+=3}}
    this.g.attributes.position.needsUpdate=this.g.attributes.normal.needsUpdate=true}
}
const table=(T,s)=>{let i=0;while(i<T.length-2&&s>T[i+1][0])i++;const[a,x]=T[i],[b,y]=T[i+1];let k=clamp((s-a)/(b-a),0,1);k=k*k*(3-2*k);return x+(y-x)*k};
function ik(A,T,l1,l2,pole){let d=V().subVectors(T,A),L=d.length();const mx=(l1+l2)*.998;if(L>mx){d.multiplyScalar(mx/L);L=mx}L=Math.max(L,Math.abs(l1-l2)+.02);
  const u=d.clone().normalize(),C=A.clone().addScaledVector(u,L),p=pole.clone().addScaledVector(u,-pole.dot(u));if(p.lengthSq()<1e-6)p.set(0,0,1);p.normalize();
  const a=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-a*a));return{A,B:A.clone().addScaledVector(u,a).addScaledVector(p,h),C,n:V().crossVectors(u,p).normalize()}}
function limbAt(j,s){const w=.24;let c,t;const L=(a,b,k)=>a.clone().lerp(b,k);
  if(s<1-w){c=L(j.A,j.B,s);t=V().subVectors(j.B,j.A)}else if(s>1+w){c=L(j.B,j.C,s-1);t=V().subVectors(j.C,j.B)}
  else{const k=(s-1+w)/(2*w),p=L(j.A,j.B,1-w),q=L(j.B,j.C,w);const a=L(p,j.B,k),b=L(j.B,q,k);c=L(a,b,k);t=V().subVectors(b,a)}
  return{c,t:t.normalize()}}
function limb(loft,j,s0,s1,T,cap0,cap1,sc=1){const R=[],n=loft.n,body=n-(cap0?2:0)-(cap1?2:0);
  const mk=(s,off,f)=>{const q=limbAt(j,clamp(s,0,2)),r=table(T,s)*sc;const ax=j.n.clone().addScaledVector(q.t,-j.n.dot(q.t)).normalize();R.push({c:q.c.addScaledVector(q.t,off*r),t:q.t,ax,rx:r*f,rz:r*f})};
  if(cap0){mk(s0,-.95,.15);mk(s0,-.62,.72)}for(let i=0;i<body;i++)mk(s0+(s1-s0)*i/(body-1),0,1);if(cap1){mk(s1,.6,.72);mk(s1,.95,.1)}loft.set(R)}

const headPt=(lon,lat,k=1)=>{let x=Math.sin(lon)*Math.cos(lat),y=Math.sin(lat),z=Math.cos(lon)*Math.cos(lat);return headDef(x,y,z,k)};
function headDef(x,y,z,k=1){const d=Math.max(0,-y);const nx=x*.93*(1-.13*d*d-.02*d)*(1+.05*Math.exp(-((y+.25)**2)*9)),nz=z*.98*(1-.1*d*d)+(z>0?d*.05:-d*.1);return V(nx*k,y*1.08*k,nz*k)}
function headGeo(seg,k,th=Math.PI){const g=new THREE.SphereGeometry(1,seg,Math.round(seg*.7),0,Math.PI*2,0,th),p=g.attributes.position;for(let i=0;i<p.count;i++){const v=headDef(p.getX(i),p.getY(i),p.getZ(i),k);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g}

export const BASE={x:0,z:0,y:0,yaw:0,pitch:0,roll:0,cr:.03,lean:.03,side:0,tw:0,hx:0,hz:0,lf:[.17,0,0,0],rf:[.17,0,0,0],lh:[.25,-.92,.1],rh:[.25,-.92,.1],lw:[0,0,0,0],rw:[0,0,0,0],cl:.35,cu:.35,pb:0,
  hy:0,hp:0,hr:0,lk:[0,0,0,0],gx:0,gy:0,br:0,by:0,eo:1,sm:.25,mo:0,gr:0,mw:1,red:0,shr:0};
export const P=(...o)=>Object.assign({},BASE,...o);
export function mix(a,b,k){const r={};for(const q in BASE){const x=a[q],y=b[q];if(Array.isArray(x)){if(q=='lw'||q=='rw'||q=='lk'){const A=x[3]==0?y:x,B=y[3]==0?x:y;r[q]=[0,1,2].map(i=>A[i]+(B[i]-A[i])*k);r[q][3]=x[3]+(y[3]-x[3])*k}else r[q]=x.map((v,i)=>v+(y[i]-v)*k)}else r[q]=x+(y-x)*k}return r}

export class Char{
  constructor(scene,o){this.o=o=Object.assign({shin:.42,thigh:.42,ank:.09,torso:.52,sw:.2,ua:.29,fa:.27,hr:.165,lt:1,bw:1,belly:0,neck:.07,hand:1},o);
    const G=this.g=new THREE.Group();G.rotation.order='YXZ';scene.add(G);G.visible=false;
    const skin=this.skin=std(o.skin,{roughness:.5}),hs=this.headSkin=skin.clone();this.skin0=new THREE.Color(o.skin);
    const long=!!o.long;this.long=long;
    this.torso=new Loft(16,28,std(0xffffff,{map:o.top,roughness:.75}),G);
    this.neck=new Loft(4,14,skin,G);
    const sl=long?std(o.sleeve,{roughness:.8}):skin;
    this.arm=[0,1].map(()=>new Loft(17,14,sl,G));this.leg=[0,1].map(()=>new Loft(17,14,long?std(o.pants,{roughness:.8}):skin,G));
    if(!long){this.short=[0,1].map(()=>new Loft(9,18,std(o.pants,{roughness:.8,side:THREE.DoubleSide}),G));this.sock=[0,1].map(()=>new Loft(5,14,std(0xf4f4f4),G));}
    if(o.tee)this.tee=[0,1].map(()=>new Loft(6,14,std(o.sleeve,{roughness:.8}),G));
    if(o.band)this.wb=[0,1].map(()=>new Loft(4,14,std(o.band),G));
    this.shoe=[1,-1].map(()=>{const g=new THREE.Group(),up=new Loft(9,16,std(o.shoe||0x222222,{roughness:.45}),g),so=new Loft(9,16,std(o.sole||0xffffff),g);
      const prof=[[-.42,.02,.03],[-.39,.17,.3],[-.25,.22,.42],[-.05,.22,.42],[.15,.235,.34],[.35,.25,.27],[.55,.24,.22],[.68,.17,.15],[.73,.02,.03]];
      const mk=(l,f,H,y0)=>l.set(prof.map(([z,w,h])=>{const hh=H||h;return{c:V(0,y0+hh/2,z*(H?1.05:1)),t:V(0,0,1),ax:V(-1,0,0),rx:w*f,rz:hh/2}}));
      mk(up,1,0,.05);mk(so,1.1,.12,0);G.add(g);g.scale.setScalar(o.foot||.23);return g});
    this.hand=[1,-1].map(sd=>this.mkHand(skin,sd,G));
    // head
    const H=this.head=new THREE.Group();H.rotation.order='YXZ';G.add(H);H.scale.setScalar(o.hr);
    const add=(geo,mat,x=0,y=0,z=0,p=H)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;p.add(m);return m};this.add=add;
    add(headGeo(36,1),hs).receiveShadow=true;
    const sph=new THREE.SphereGeometry(1,18,14);
    for(const s of[1,-1]){const e=add(sph,hs,s*.93,.02,-.05);e.scale.set(.1,.23,.17);e.rotation.y=s*.3}
    const ns=o.nose||1;const n=add(sph,hs,0,-.12,.98);n.scale.set(.15*ns,.13*ns,.16);
    const br=add(sph,hs,0,.05,.93);br.scale.set(.075,.2,.1);
    this.eye=[1,-1].map(s=>{const p=headPt(s*.4,.13,.8),g=new THREE.Group();g.position.copy(p);H.add(g);const R=.265;
      const w=add(sph,std(0xffffff,{roughness:.25}),0,0,0,g);w.scale.setScalar(R);w.castShadow=false;
      const gz=new THREE.Group();gz.rotation.order='YXZ';g.add(gz);const capm=(r,th,mat)=>{const q=new THREE.SphereGeometry(r,20,5,0,6.3,0,th);q.rotateX(Math.PI/2);return add(q,mat,0,0,0,gz)};
      capm(R*1.012,.56,std(o.iris||0x5a3418,{roughness:.2}));capm(R*1.024,.31,std(0x050505,{roughness:.15}));const hl=capm(R*1.035,.12,new THREE.MeshBasicMaterial({color:0xffffff}));hl.rotation.set(-.24,.2,0);
      const lid=(a,b)=>add(new THREE.SphereGeometry(R*1.07,20,10,0,6.3,a,b),hs,0,0,0,g);
      return{g,gz,up:lid(0,Math.PI/2),lo:lid(Math.PI/2,Math.PI/2),s}});
    const hc=std(o.hair,{roughness:.8});
    this.brow=[1,-1].map(s=>{const g=new THREE.Group();H.add(g);const l=new Loft(7,8,hc,g);l.set([0,1,2,3,4,5,6].map(i=>{const x=(i-3)/3,r=.052*(1-.75*Math.abs(x)**3)*(o.browT||1);return{c:V(x*.22,-.05*x*x,-.05*x*x),t:V(1,0,0),ax:V(0,1,0),rx:r,rz:r}}));return{g,s}});
    // mouth
    this.mc=document.createElement('canvas');this.mc.width=256;this.mc.height=192;this.mt=new THREE.CanvasTexture(this.mc);this.mt.colorSpace=THREE.SRGBColorSpace;
    const mg=new THREE.PlaneGeometry(1,1,20,14),mp=mg.attributes.position;for(let i=0;i<mp.count;i++){const v=headPt(mp.getX(i)*1.36,-.47+mp.getY(i)*.86,1.014);mp.setXYZ(i,v.x,v.y,v.z)}mg.computeVertexNormals();
    const mm=add(mg,new THREE.MeshStandardMaterial({map:this.mt,transparent:true,roughness:.5,polygonOffset:true,polygonOffsetFactor:-2}));mm.castShadow=false;mm.renderOrder=2;
    this.mkHair(o,hc,sph,add);
  }
  mkHair(o,hc,sph,add){const cap=(k,th,rx,y=0,z=0)=>{const m=add(headGeo(30,k,th),hc,0,y,z);m.rotation.x=rx;return m};const el=(x,y,z,a,b,c,rx=0,rz=0,m=hc)=>{const e=add(sph,m,x,y,z);e.scale.set(a,b,c);e.rotation.set(rx,0,rz);return e};
    if(o.style=='fade')cap(1.09,1.36,-.42,0,-.03);
    if(o.style=='spiky'){cap(1.1,1.5,-.55);let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<46;i++){const a=R()*6.28,t=.1+R()*1.15,d=V(Math.sin(a)*Math.sin(t),Math.cos(t),Math.cos(a)*Math.sin(t)).applyAxisAngle(V(1,0,0),-.5);const m=add(new THREE.ConeGeometry(.2,.5,7),hc);m.position.copy(d).multiplyScalar(1.12);m.quaternion.setFromUnitVectors(Y,d.add(V(R()*.7-.35,.45,.35)).normalize())}}
    if(o.style=='curly'){let s=5;const R=()=>(s=(s*16807)%2147483647)/2147483647;cap(1.1,1.5,-.5);for(let i=0;i<70;i++){const a=R()*6.28,t=R()*1.35,d=V(Math.sin(a)*Math.sin(t),Math.cos(t),Math.cos(a)*Math.sin(t)).applyAxisAngle(V(1,0,0),-.5).multiplyScalar(1.08);el(d.x,d.y,d.z,.2,.2,.2)}}
    if(o.style=='long'){cap(1.11,1.5,-.45);el(0,-.35,-.62,.92,1.15,.5);el(.86,-.3,-.1,.2,.85,.35);el(-.86,-.3,-.1,.2,.85,.35)}
    if(o.style=='bun'){cap(1.1,1.5,-.5);el(0,1.1,-.45,.42,.4,.42)}
    if(o.style=='bald'){el(.84,.12,-.35,.17,.4,.55);el(-.84,.12,-.35,.17,.4,.55);el(0,.05,-.86,.8,.42,.2)}
    if(o.stache){el(.2,-.33,1.0,.24,.085,.09,0,-.22);el(-.2,-.33,1.0,.24,.085,.09,0,.22)}
    if(o.goatee)el(0,-.93,.52,.2,.13,.15);
    if(o.glasses){const m=std(0x111111,{roughness:.3});for(const s of[1,-1]){const t=add(new THREE.TorusGeometry(.31,.03,8,28),m,s*.38,.12,1.03);t.rotation.y=s*.25}el(0,.16,1.12,.1,.025,.025,0,0,m)}
    if(o.headband){const m=add(headGeo(30,1.075),std(o.headband));m.scale.set(1,.16,1);m.position.set(0,.55,-.02);m.scale.set(.875,.13,.875);m.rotation.x=-.12}
    if(o.cap){const m=std(o.cap);const c=add(headGeo(30,1.09,1.35),m);c.rotation.x=-.12;el(0,.42,1.0,.62,.05,.5,.15,0,m)}
  }
  mkHand(mat,sd,G){const g=new THREE.Group();G.add(g);const cap=(r,l)=>{const q=new THREE.CapsuleGeometry(r,l,3,8);q.translate(0,l/2,0);return q};
    const palm=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),mat);palm.scale.set(.42,.5,.2);palm.position.y=.42;palm.castShadow=true;g.add(palm);
    const F=[];for(let i=0;i<5;i++){const th=i==4,a=new THREE.Group(),b=new THREE.Group();const l=th?.26:[.3,.34,.32,.25][i],r=th?.115:.1;a.position.set(...(th?[.32*sd,.28,.06]:[(.28-.19*i)*sd,.8-(i==0||i==3?.05:0),0]));
      const m1=new THREE.Mesh(cap(r,l),mat),m2=new THREE.Mesh(cap(r*.95,l*.85),mat);b.position.y=l;a.add(m1,b);b.add(m2);m1.castShadow=m2.castShadow=true;if(th)a.rotation.z=-.75*sd;else a.rotation.z=-(1.5-i)*.09*sd*1;g.add(a);F.push([a,b,th])}
    g.scale.setScalar(.105*this.o.hand);return{g,F}}
  shoulderW(p){return 0}
  set(p){const o=this.o,G=this.g;G.visible=true;G.position.set(p.x,p.y,p.z);G.rotation.set(p.pitch,p.yaw,p.roll);
    const L=o.shin+o.thigh,H=V(p.hx*L,o.ank+L*.985*(1-p.cr),p.hz*L);
    // pivot falls about the hip: keep hip height when pitched
    G.updateMatrixWorld();const inv=G.matrixWorld.clone().invert();
    const spine=h=>{const a=p.lean*(.55+.45*h),b=p.side*(.55+.45*h);const t=V(Math.sin(b),Math.cos(a)*Math.cos(b),Math.sin(a)*Math.cos(b)).normalize();const c=H.clone().addScaledVector(t,o.torso*h);const ax=V(1,0,0).applyAxisAngle(Y,p.tw*clamp(h,0,1));ax.addScaledVector(t,-ax.dot(t)).normalize();return{c,t,ax}};
    const w=o.sw,be=o.belly,j=this.long?1.1:1;
    const prof=[[-.24,.1*w,.1*w],[-.22,.62*w,.5*w],[-.12,.84*w,.62*w],[0,.88*w,.66*w],[.12,.84*w,.64*w+be*.7],[.25,.83*w,.64*w+be],[.4,.88*w,.66*w+be*.8],[.55,.97*w,.68*w+be*.35],[.68,1.04*w,.69*w],[.78,1.05*w,.66*w],[.86,1.0*w,.6*w],[.92,.86*w,.52*w],[.965,.66*w,.44*w],[1,.46*w,.37*w],[1.02,.36*w,.33*w],[1.03,.3*w,.28*w]];
    this.torso.set(prof.map(([h,rx,rz])=>{const s=spine(h);const az=V().crossVectors(s.ax,s.t);s.c.addScaledVector(az,be*(h>.05&&h<.6?.45:0));s.c.y+=0;return{...s,rx:rx*j,rz:rz*j}}));
    const top=spine(1),nk=o.neck+o.hr*.55;
    const hAx=top.ax,front=V().crossVectors(top.ax,top.t);
    this.neck.set([-.05,.3,.7,1].map(k=>({c:top.c.clone().addScaledVector(top.t,nk*k).addScaledVector(front,nk*.12*k),t:top.t,ax:top.ax,rx:o.hr*.5,rz:o.hr*.5})));
    // arms
    const S=spine(.84),fh=V().crossVectors(S.ax,Y).normalize(),al=o.ua+o.fa,ar=o.sw*.27*(o.armT||1);
    const AT=[[0,ar*1.22],[.25,ar*1.16],[.55,ar*1.02],[.95,ar*.76],[1.25,ar*.88],[1.7,ar*.62],[2,ar*.54]].map(q=>this.long?[q[0],ar*(1.25-.13*q[0])]:q);
    [0,1].forEach(i=>{const sd=i?-1:1,sh=S.c.clone().addScaledVector(S.ax,sd*o.sw*.98).addScaledVector(Y,p.shr*.1*o.torso),l=i?p.rh:p.lh,wt=i?p.rw:p.lw;
      const T=sh.clone().addScaledVector(S.ax,sd*l[0]*al).addScaledVector(Y,l[1]*al).addScaledVector(fh,l[2]*al);if(wt[3]>0)T.lerp(V(wt[0],wt[1],wt[2]).applyMatrix4(inv),wt[3]);
      const pole=V().addScaledVector(S.ax,sd*.75).addScaledVector(Y,-.55).addScaledVector(fh,-.55);const J=ik(sh,T,o.ua,o.fa,pole);
      limb(this.arm[i],J,0,2,AT,1,0);if(this.tee)limb(this.tee[i],J,0,.62,[[0,ar*1.38],[.62,ar*1.45]],1,0);if(this.wb&&(i==0||o.band2))limb(this.wb[i==0?0:1],J,1.62,1.84,[[1.6,ar*.8],[1.9,ar*.72]]);
      const h=this.hand[i],y=limbAt(J,1.95).t;let pn=S.ax.clone().multiplyScalar(-sd);if(p.pb){pn=p.pbv.clone().applyMatrix4(inv).sub(J.C)}pn.addScaledVector(y,-pn.dot(y));if(pn.lengthSq()<1e-6)pn.set(0,0,1);pn.normalize();
      const x=V().crossVectors(y,pn);h.g.matrixAutoUpdate=true;h.g.position.copy(J.C).addScaledVector(y,-.015);h.g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,pn));
      const cu=i?p.cu:p.cl;h.F.forEach(([a,b,th])=>{if(th){a.rotation.x=cu*.7;b.rotation.x=cu*.8}else{a.rotation.x=cu*1.45;b.rotation.x=cu*1.7}})});
    // legs
    const lr=o.sw*.42*(o.legT||1),LT=[[0,lr*1.08],[.4,lr*1.0],[.95,lr*.68],[1.3,lr*.74],[1.75,lr*.46],[2,lr*.42]].map(q=>this.long?[q[0],lr*(1.15-.18*q[0])]:q);
    [0,1].forEach(i=>{const sd=i?-1:1,hp=H.clone().add(V(sd*o.sw*.42,-.02,0)),f=i?p.rf:p.lf;const T=V(sd*f[0]*L+p.hx*L*.0,o.ank+f[1]*L,f[2]*L);
      const J=ik(hp,T,o.thigh,o.shin,V(sd*.22,.1,1));limb(this.leg[i],J,0,2,LT,1,0);
      if(!this.long){const k=o.sLen||.86;limb(this.short[i],J,0,k,[[0,lr*1.22],[.3,lr*1.3],[k,lr*1.42]],0,0);limb(this.sock[i],J,1.62,1.98,[[1.6,lr*.56],[2,lr*.5]])}
      const s=this.shoe[i];s.position.copy(J.C).add(V(0,-o.ank,0));s.rotation.set(f[3],sd*.16,0);if(f[3])s.position.add(V(0,(f[3]>0?.15:-.05)*Math.abs(f[3])*.3,0))});
    // head
    const hc=top.c.clone().addScaledVector(top.t,o.neck+o.hr*.88).addScaledVector(front,o.hr*.12);this.head.position.copy(hc);
    let hy=p.hy+p.tw*.4,hpx=p.hp,gx=p.gx,gy=p.gy;
    if(p.lk[3]>0){const d=V(p.lk[0],p.lk[1],p.lk[2]).applyMatrix4(inv).sub(hc),ty=Math.atan2(d.x,d.z),tp=-Math.atan2(d.y,Math.hypot(d.x,d.z)),k=p.lk[3];const a=clamp(ty,-1.25,1.25),b=clamp(tp,-.85,.7);hy+=(a*.8-hy)*k;hpx+=(b*.8-hpx)*k;gx+=(clamp((ty-hy)*.9,-.55,.55)-gx)*k;gy+=(clamp((tp-hpx)*.9,-.4,.4)-gy)*k}
    this.head.rotation.set(hpx,hy,p.hr);
    this.headSkin.color.copy(this.skin0).lerp(new THREE.Color(0xe01808),p.red*.62);
    for(const e of this.eye){e.gz.rotation.set(gy,gx,0);const o2=p.eo;e.up.rotation.set(-(-.35+o2*.85)-gy*-.4,0,e.s*p.br*.4);e.lo.rotation.set(-(-.35-o2*.42)+gy*.2,0,0)}
    for(const b of this.brow){const v=headPt(b.s*.4,.47+p.by*.16-Math.max(0,p.br)*.09,1.03);b.g.position.copy(v);b.g.rotation.set(-.35,b.s*.38,b.s*(p.br*.5-.08))}
    this.drawMouth(p);G.updateMatrixWorld(true)}
  drawMouth(p){const x=this.mc.getContext('2d');x.clearRect(0,0,256,192);const cx=128,cy=92,w=58*p.mw,s=p.sm*24,o=p.mo*82,lip=this.o.lip||'#8a3a34';
    x.lineCap=x.lineJoin='round';
    const path=()=>{x.beginPath();x.moveTo(cx-w,cy-s);x.bezierCurveTo(cx-w*.5,cy-s*.1+s*.35-o*.22,cx+w*.5,cy-s*.1+s*.35-o*.22,cx+w,cy-s);x.bezierCurveTo(cx+w*.75,cy+s*.9+o,cx-w*.75,cy+s*.9+o,cx-w,cy-s);x.closePath()};
    if(p.mo<.05&&p.gr<.05){x.strokeStyle=lip;x.lineWidth=8;x.beginPath();x.moveTo(cx-w,cy-s);x.quadraticCurveTo(cx,cy+s*1.5,cx+w,cy-s);x.stroke();return}
    if(p.gr>.05){const h=20*p.gr+4;x.fillStyle='#fff';x.strokeStyle=lip;x.lineWidth=8;x.beginPath();x.moveTo(cx-w,cy+12);x.quadraticCurveTo(cx,cy-h*1.5,cx+w,cy+12);x.quadraticCurveTo(cx+w*.9,cy+h+10,cx,cy+h);x.quadraticCurveTo(cx-w*.9,cy+h+10,cx-w,cy+12);x.closePath();x.fill();x.save();x.clip();x.strokeStyle='#9a8f8f';x.lineWidth=2.5;for(let i=-4;i<5;i++){x.beginPath();x.moveTo(cx+i*14,0);x.lineTo(cx+i*14,190);x.stroke()}x.beginPath();x.moveTo(0,cy+4);x.lineTo(256,cy+4);x.stroke();x.restore();x.stroke();return}
    path();x.fillStyle='#3c0a0d';x.fill();x.save();x.clip();x.fillStyle='#e06a6a';x.beginPath();x.ellipse(cx,cy+o*.75+s*.6+12,w*.6,o*.32+6,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.roundRect(cx-w*.8,cy-s-40,w*1.6,40+s*.75+Math.min(14,o*.3),8);x.fill();x.restore();path();x.strokeStyle=lip;x.lineWidth=7;x.stroke()}
  flush(){this.mt.needsUpdate=true}
  world(part){const v=V();if(part=='head')this.head.getWorldPosition(v);else if(part=='lh')this.hand[0].g.getWorldPosition(v);else this.hand[1].g.getWorldPosition(v);return v}
}
