// Cartoon characters: IK skeleton with smooth tube limbs and an expressive face.
import * as THREE from '/node_modules/three/build/three.module.js';
export const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const Y=V(0,1,0),clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
// every character surface gets a soft edge light, which separates it from the background
const std=(color,o={})=>{const{rim=.35,...q}=o,m=new THREE.MeshStandardMaterial({color,roughness:.6,...q});m.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace('#include <opaque_fragment>',`{float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.6);outgoingLight+=(diffuseColor.rgb*.8+.12)*fr*${rim.toFixed(2)};}
#include <opaque_fragment>`)};m.customProgramCacheKey=()=>'rim'+rim;return m};
const paint=(g,fn)=>{const p=g.attributes.position,a=new Float32Array(p.count*3);for(let i=0;i<p.count;i++)a.set(fn(p.getX(i),p.getY(i),p.getZ(i)),i*3);g.setAttribute('color',new THREE.BufferAttribute(a,3));return g};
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
function limb(loft,j,s0,s1,T,cap0,cap1,sc=1){const R=[],n=loft.n,body=n-(cap0?4:0)-(cap1?2:0);
  const mk=(s,off,f)=>{const q=limbAt(j,clamp(s,0,2)),r=table(T,s)*sc;const ax=j.n.clone().addScaledVector(q.t,-j.n.dot(q.t)).normalize();R.push({c:q.c.addScaledVector(q.t,off*r),t:q.t,ax,rx:r*f,rz:r*f})};
  if(cap0){mk(s0,-.99,.1);mk(s0,-.88,.47);mk(s0,-.62,.78);mk(s0,-.3,.95)}for(let i=0;i<body;i++)mk(s0+(s1-s0)*i/(body-1),0,1);if(cap1){mk(s1,.6,.72);mk(s1,.95,.1)}loft.set(R)}

const headPt=(lon,lat,k=1)=>{let x=Math.sin(lon)*Math.cos(lat),y=Math.sin(lat),z=Math.cos(lon)*Math.cos(lat);return headDef(x,y,z,k)};
function headDef(x,y,z,k=1){const d=Math.max(0,-y);const nx=x*.93*(1-.13*d*d-.02*d)*(1+.05*Math.exp(-((y+.25)**2)*9)),nz=z*.98*(1-.1*d*d)+(z>0?d*.05:-d*.1);return V(nx*k,y*1.08*k,nz*k)}
function headGeo(seg,k,th=Math.PI){const g=new THREE.SphereGeometry(1,seg,Math.round(seg*.7),0,Math.PI*2,0,th),p=g.attributes.position;for(let i=0;i<p.count;i++){const v=headDef(p.getX(i),p.getY(i),p.getZ(i),k);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g}

export const BASE={x:0,z:0,y:0,yaw:0,pitch:0,roll:0,cr:.03,lean:.03,side:0,tw:0,hx:0,hz:0,lf:[.17,0,0,0],rf:[.17,0,0,0],lh:[.25,-.92,.1],rh:[.25,-.92,.1],lw:[0,0,0,0],rw:[0,0,0,0],cl:.35,cu:.35,pb:0,
  hy:0,hp:0,hr:0,lk:[0,0,0,0],gx:0,gy:0,br:0,by:0,eo:1,sm:.25,mo:0,gr:0,mw:1,red:0,shr:0};
export const P=(...o)=>Object.assign({},BASE,...o);
export function mix(a,b,k){const r={};for(const q in BASE){const x=a[q],y=b[q];if(Array.isArray(x)){if(q=='lw'||q=='rw'||q=='lk'){const A=x[3]==0?y:x,B=y[3]==0?x:y;r[q]=[0,1,2].map(i=>A[i]+(B[i]-A[i])*k);r[q][3]=x[3]+(y[3]-x[3])*k}else r[q]=x.map((v,i)=>v+(y[i]-v)*k)}else r[q]=x+(y-x)*k}return r}

let _f;const folds=()=>_f||(_f=(()=>{const c=canvasTex(512,512,(x,w,h)=>{x.fillStyle='#808080';x.fillRect(0,0,w,h);let q=9;const R=()=>(q=(q*16807)%2147483647)/2147483647;x.filter='blur(7px)';for(let i=0;i<46;i++){const a=R()*w,b=R()*h,l=60+R()*150;x.strokeStyle=R()<.5?'rgba(255,255,255,.35)':'rgba(0,0,0,.35)';x.lineWidth=8+R()*14;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+R()*50-25,b+l/2,a+R()*70-35,b+l);x.stroke()}x.filter='none'});c.colorSpace=THREE.NoColorSpace;c.wrapS=c.wrapT=THREE.RepeatWrapping;return c})());
const shortsTex=(col,plain)=>canvasTex(256,256,(x,w,h)=>{x.fillStyle='#'+new THREE.Color(col).getHexString();x.fillRect(0,0,w,h);if(plain)return;x.fillStyle='#fff';for(const u of[0,.5,1])x.fillRect(u*w-9,0,18,h);x.fillRect(0,0,w,10)});
// hair, headbands and beards are shells that rise smoothly out of the head: th(angle from the face 0..PI, height, side)
const pw=(T,a)=>{let i=0;while(i<T.length-2&&a>T[i+1][0])i++;const[p,x]=T[i],[q,y]=T[i+1];let k=clamp((a-p)/(q-p),0,1);k=k*k*(3-2*k);return x+(y-x)*k};
const LINE=[[0,.60],[.55,.62],[.95,.5],[1.2,.12],[1.5,.06],[1.8,.2],[2.3,-.2],[Math.PI,-.38]];
const sst=(a,b,x)=>{const k=clamp((x-a)/(b-a),0,1);return k*k*(3-2*k)};
const lump=(x,y,z,f)=>Math.sin(x*f+1.3)*Math.sin(y*f*1.1+.4)*Math.sin(z*f*.9+2.1);
function shell(th,seg=72){const g=new THREE.SphereGeometry(1,seg,Math.round(seg*.75)),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=.965+th(Math.abs(Math.atan2(x,z)),y,x,z),v=headDef(x,y,z,k);p.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();return g}
export class Char{
  constructor(scene,o){this.o=o=Object.assign({shin:.42,thigh:.42,ank:.09,torso:.52,sw:.2,ua:.29,fa:.27,hr:.165,lt:1,bw:1,belly:0,neck:.07,hand:1},o);
    const G=this.g=new THREE.Group();G.rotation.order='YXZ';scene.add(G);G.visible=false;
    const skin=this.skin=std(o.skin,{roughness:.58,rim:.26}),hs=this.headSkin=std(o.skin,{roughness:.56,rim:.26,vertexColors:true});this.skin0=new THREE.Color(o.skin);
    const long=!!o.long;this.long=long;
    this.torso=new Loft(16,40,std(0xffffff,{map:o.top,roughness:.8,bumpMap:folds(),bumpScale:1.6}),G);
    this.neck=new Loft(4,14,skin,G);
    const sl=long?std(o.sleeve,{roughness:.8}):skin;
    this.arm=[0,1].map(()=>new Loft(22,18,sl,G));this.leg=[0,1].map(()=>new Loft(22,18,long?std(o.pants,{roughness:.8}):skin,G));
    if(!long){this.short=[0,1].map(()=>new Loft(9,24,std(0xffffff,{map:shortsTex(o.pants,!!o.sLen),roughness:.8,side:THREE.DoubleSide,bumpMap:folds(),bumpScale:1.2}),G));this.sock=[0,1].map(()=>new Loft(5,14,std(0xf4f4f4),G));}
    if(o.tee)this.tee=[0,1].map(()=>new Loft(10,18,std(o.sleeve,{roughness:.8}),G));
    if(o.band)this.wb=[0,1].map(()=>new Loft(4,14,std(o.band),G));
    this.shoe=[1,-1].map(()=>{const g=new THREE.Group(),up=new Loft(9,16,std(o.shoe||0x222222,{roughness:.45}),g),so=new Loft(9,16,std(o.sole||0xffffff),g);
      const prof=[[-.42,.02,.03],[-.39,.17,.3],[-.25,.22,.42],[-.05,.22,.42],[.15,.235,.34],[.35,.25,.27],[.55,.24,.22],[.68,.17,.15],[.73,.02,.03]];
      const mk=(l,f,H,y0)=>l.set(prof.map(([z,w,h])=>{const hh=H||h;return{c:V(0,y0+hh/2,z*(H?1.05:1)),t:V(0,0,1),ax:V(-1,0,0),rx:w*f,rz:hh/2}}));
      mk(up,1,0,.05);mk(so,1.1,.12,0);G.add(g);g.scale.setScalar(o.foot||.23);return g});
    this.hand=[1,-1].map(sd=>this.mkHand(skin,sd,G));
    // head
    const H=this.head=new THREE.Group();H.rotation.order='YXZ';G.add(H);H.scale.setScalar(o.hr);
    const add=(geo,mat,x=0,y=0,z=0,p=H)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;p.add(m);return m};this.add=add;
    const bl=(x,y,z)=>{const c=Math.exp(-(((Math.abs(x)-.55)/.24)**2+((y+.3)/.2)**2))*(z>0?1:0),s=Math.exp(-(((Math.abs(x)-.38)/.3)**2+((y-.14)/.22)**2))*(z>0?1:0);return[1-.06*s,1-.24*c-.13*s,1-.26*c-.13*s]};
    add(paint(headGeo(56,1),bl),hs).receiveShadow=true;
    const sph=new THREE.SphereGeometry(1,24,18),wht=paint(new THREE.SphereGeometry(1,24,18),()=>[1,1,1]),rosy=paint(new THREE.SphereGeometry(1,24,18),()=>[1,.86,.83]);
    for(const s of[1,-1]){const e=add(rosy,hs,s*.93,.02,-.05);e.scale.set(.1,.23,.17);e.rotation.y=s*.3;const e2=add(rosy,std(new THREE.Color(o.skin).multiplyScalar(.72)),s*.985,.02,-.01);e2.scale.set(.05,.14,.09);e2.rotation.y=s*.3;e2.castShadow=false}
    const ns=o.nose||1;const n=add(rosy,hs,0,-.13,.97);n.scale.set(.135*ns,.12*ns,.16);for(const s of[1,-1]){const a=add(rosy,hs,s*.12*ns,-.17,.93);a.scale.set(.075*ns,.07*ns,.09)}
    const br=add(wht,hs,0,.05,.93);br.scale.set(.075,.2,.1);
    this.eye=[1,-1].map(s=>{const p=headPt(s*.4,.13,.8),g=new THREE.Group();g.position.copy(p);H.add(g);const R=.265;
      const w=add(sph,std(0xffffff,{roughness:.25}),0,0,0,g);w.scale.setScalar(R);w.castShadow=false;
      const gz=new THREE.Group();gz.rotation.order='YXZ';g.add(gz);const capm=(r,th,mat)=>{const q=new THREE.SphereGeometry(r,20,5,0,6.3,0,th);q.rotateX(Math.PI/2);return add(q,mat,0,0,0,gz)};
      capm(R*1.012,.56,std(o.iris||0x5a3418,{roughness:.2}));capm(R*1.024,.31,std(0x050505,{roughness:.15}));const hl=capm(R*1.035,.12,new THREE.MeshBasicMaterial({color:0xffffff}));hl.rotation.set(-.24,.2,0);
      const lid=(a,b)=>add(paint(new THREE.SphereGeometry(R*1.07,24,12,0,6.3,a,b),()=>[.95,.86,.83]),hs,0,0,0,g);
      const up=lid(0,Math.PI/2),lash=new THREE.TorusGeometry(R*1.075,.021,8,28,Math.PI);lash.rotateX(Math.PI/2);const la=add(lash,std(0x1a0f0c),0,0,0,up);la.castShadow=false;
      return{g,gz,up,lo:lid(Math.PI/2,Math.PI/2),s}});
    const hc=std(o.hair,{roughness:.72,rim:.6});
    this.brow=[1,-1].map(s=>{const g=new THREE.Group();H.add(g);const l=new Loft(7,8,hc,g);l.set([0,1,2,3,4,5,6].map(i=>{const x=(i-3)/3,r=.052*(1-.75*Math.abs(x)**3)*(o.browT||1);return{c:V(x*.22,-.05*x*x,-.05*x*x),t:V(1,0,0),ax:V(0,1,0),rx:r,rz:r}}));return{g,s}});
    // mouth
    this.mc=document.createElement('canvas');this.mc.width=512;this.mc.height=384;this.mt=new THREE.CanvasTexture(this.mc);this.mt.colorSpace=THREE.SRGBColorSpace;
    const mg=new THREE.PlaneGeometry(1,1,20,14),mp=mg.attributes.position;for(let i=0;i<mp.count;i++){const v=headPt(mp.getX(i)*1.36,-.47+mp.getY(i)*.86,1.014);mp.setXYZ(i,v.x,v.y,v.z)}mg.computeVertexNormals();
    const mm=add(mg,new THREE.MeshStandardMaterial({map:this.mt,transparent:true,roughness:.5,polygonOffset:true,polygonOffsetFactor:-2}));mm.castShadow=false;mm.renderOrder=2;
    this.mkHair(o,hc,sph,add);
  }
  mkHair(o,hc,sph,add){const cap=(k,th,rx,y=0,z=0)=>{const m=add(headGeo(30,k,th),hc,0,y,z);m.rotation.x=rx;return m};const el=(x,y,z,a,b,c,rx=0,rz=0,m=hc)=>{const e=add(sph,m,x,y,z);e.scale.set(a,b,c);e.rotation.set(rx,0,rz);return e};
    const top=(T,line=LINE,soft=.13,n=()=>0)=>add(shell((a,y,x,z)=>{const l=pw(line,a),k=sst(l-soft*.3,l+soft,y);return k*(T(a,y)+n(x,y,z))}),hc);
    const gr=(x,y,z)=>.006*lump(x,y,z,31);
    if(o.style=='fade')top((a,y)=>.055+.075*sst(.25,.75,y),LINE,.12,gr);
    if(o.style=='spiky'){top(()=>.13);let s=7;const R=()=>(s=(s*16807)%2147483647)/2147483647;const tuft=(r,h)=>{const g=new THREE.ConeGeometry(r,h,10,6);g.translate(0,h*.3,0);const p=g.attributes.position;for(let i=0;i<p.count;i++){const k=Math.max(0,p.getY(i)/h+.2);p.setX(i,p.getX(i)*(1+.35*Math.sin(k*2.6))+k*k*.16)}g.computeVertexNormals();return g};
      for(let i=0;i<64;i++){const a=(i*2.399)%6.283,t=.12+1.22*Math.sqrt((i+.5)/64),d=V(Math.sin(a)*Math.sin(t),Math.cos(t),Math.cos(a)*Math.sin(t)).applyAxisAngle(V(1,0,0),-.42);const m=add(tuft(.2+.05*R(),.44+.16*R()),hc);m.position.copy(headDef(d.x,d.y,d.z,1.05));m.quaternion.setFromUnitVectors(Y,d.clone().add(V(.25+R()*.3,.55,.25)).normalize())}}
    if(o.style=='curly'){let s=5;const R=()=>(s=(s*16807)%2147483647)/2147483647;top(()=>.12);for(let i=0;i<110;i++){const a=(i*2.399)%6.283,t=1.42*Math.sqrt((i+.5)/110),d=V(Math.sin(a)*Math.sin(t),Math.cos(t),Math.cos(a)*Math.sin(t)).applyAxisAngle(V(1,0,0),-.45),q=headDef(d.x,d.y,d.z,1.08),r=.15+.05*R();el(q.x,q.y,q.z,r,r,r)}}
    if(o.style=='long'){top(()=>.14,[[0,.58],[.6,.5],[1.0,.1],[1.25,-.9],[Math.PI,-1]],.2,(x,y,z)=>.02*Math.sin(Math.atan2(x,z)*16));el(0,-.45,-.55,.88,1.05,.5);for(const q of[1,-1])el(q*.82,-.55,-.12,.24,.8,.36,0,q*.08)}
    if(o.style=='bun'){top(()=>.12,LINE,.12,(x,y,z)=>.012*Math.sin(Math.atan2(x,z)*22));el(0,1.12,-.42,.42,.4,.42)}
    if(o.style=='bald')add(shell((a,y,x,z)=>a<1.15?0:.16*sst(1.15,1.4,a)*sst(-.45,-.25,y)*(1-sst(.32,.52,y))*(1+.5*lump(x,y,z,13))),hc);
    if(o.stache){el(.2,-.33,1.0,.24,.085,.09,0,-.22);el(-.2,-.33,1.0,.24,.085,.09,0,.22)}
    if(o.stubble)add(shell((a,y)=>.045*(1-sst(1.35,1.5,a))*sst(-1.1,-.95,y)*(1-sst(-.62+.42*sst(.75,1.15,a),-.5+.5*sst(.75,1.15,a),y))),hc);
    if(o.glasses){const m=std(0x111111,{roughness:.3});for(const s of[1,-1]){const t=add(new THREE.TorusGeometry(.31,.03,8,28),m,s*.38,.12,1.03);t.rotation.y=s*.25}el(0,.16,1.12,.1,.025,.025,0,0,m)}
    if(o.headband){add(shell((a,y,x,z)=>{const c=.47+.03*z,d=Math.abs(y-c);return .165*(1-sst(.085,.135,d))},96),std(o.headband,{roughness:.9}))}
    if(o.cap){const m=std(o.cap);const c=add(headGeo(30,1.09,1.35),m);c.rotation.x=-.12;el(0,.42,1.0,.62,.05,.5,.15,0,m)}
  }
  mkHand(mat,sd,G){const g=new THREE.Group();G.add(g);const cap=(r,l)=>{const q=new THREE.CapsuleGeometry(r,l,3,8);q.translate(0,l/2,0);return q};
    const palm=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),mat);palm.scale.set(.42,.5,.2);palm.position.y=.42;palm.castShadow=true;g.add(palm);
    const F=[];for(let i=0;i<5;i++){const th=i==4,a=new THREE.Group(),b=new THREE.Group();const l=th?.26:[.3,.34,.32,.25][i],r=th?.115:.1;a.position.set(...(th?[.32*sd,.28,.06]:[(.28-.19*i)*sd,.8-(i==0||i==3?.05:0),0]));
      const m1=new THREE.Mesh(cap(r,l),mat),m2=new THREE.Mesh(cap(r*.95,l*.85),mat);b.position.y=l;a.add(m1,b);b.add(m2);m1.castShadow=m2.castShadow=true;if(th)a.rotation.z=-.75*sd;else a.rotation.z=-(1.5-i)*.09*sd*1;g.add(a);F.push([a,b,th])}
    g.scale.setScalar(.105*this.o.hand);return{g,F}}
  shoulderW(p){return 0}
  set(p){const o=this.o,G=this.g;G.visible=true;G.position.set(p.x,p.y,p.z);G.rotation.set(p.pitch,p.yaw,p.roll);{const q=p.sq||0,w=1/Math.sqrt(1+q);G.scale.set(w,1+q,w)}
    const L=o.shin+o.thigh,H=V(p.hx*L,o.ank+L*.985*(1-p.cr),p.hz*L);
    // pivot falls about the hip: keep hip height when pitched
    G.updateMatrixWorld();const inv=G.matrixWorld.clone().invert();
    const spine=h=>{const a=p.lean*(.55+.45*h),b=p.side*(.55+.45*h);const t=V(Math.sin(b),Math.cos(a)*Math.cos(b),Math.sin(a)*Math.cos(b)).normalize();const c=H.clone().addScaledVector(t,o.torso*h);const ax=V(1,0,0).applyAxisAngle(Y,p.tw*clamp(h,0,1));ax.addScaledVector(t,-ax.dot(t)).normalize();return{c,t,ax}};
    const w=o.sw,be=o.belly,j=this.long?1.1:1;
    const prof=[[-.24,.1*w,.1*w],[-.22,.62*w,.5*w],[-.12,.84*w,.62*w],[0,.88*w,.66*w],[.12,.84*w,.64*w+be*.7],[.25,.83*w,.64*w+be],[.4,.88*w,.66*w+be*.8],[.55,.97*w,.68*w+be*.35],[.68,1.04*w,.69*w],[.78,1.05*w,.66*w],[.86,1.0*w,.6*w],[.92,.89*w,.53*w],[.965,.74*w,.46*w],[1,.56*w,.4*w],[1.03,.4*w,.35*w],[1.05,.3*w,.28*w]];
    this.torso.set(prof.map(([h,rx,rz])=>{const s=spine(h);const az=V().crossVectors(s.ax,s.t);s.c.addScaledVector(az,be*(h>.05&&h<.6?.45:0));s.c.y+=0;return{...s,rx:rx*j,rz:rz*j}}));
    const top=spine(1),nk=o.neck+o.hr*.55;
    const hAx=top.ax,front=V().crossVectors(top.ax,top.t);
    this.neck.set([-.05,.3,.7,1].map(k=>({c:top.c.clone().addScaledVector(top.t,nk*k).addScaledVector(front,nk*.12*k),t:top.t,ax:top.ax,rx:o.hr*(.6-.1*k),rz:o.hr*(.58-.08*k)})));
    // arms
    const S=spine(.84),fh=V().crossVectors(S.ax,Y).normalize(),al=o.ua+o.fa,ar=o.sw*.27*(o.armT||1);
    const AT=[[0,ar*1.24],[.2,ar*1.27],[.45,ar*1.0],[.68,ar*1.04],[.95,ar*.76],[1.22,ar*.92],[1.7,ar*.6],[2,ar*.52]].map(q=>this.long?[q[0],ar*(1.25-.13*q[0])]:q);
    [0,1].forEach(i=>{const sd=i?-1:1,sh=S.c.clone().addScaledVector(S.ax,sd*o.sw*(this.long?.9:.93)).addScaledVector(Y,p.shr*.1*o.torso),l=i?p.rh:p.lh,wt=i?p.rw:p.lw;
      const T=sh.clone().addScaledVector(S.ax,sd*l[0]*al).addScaledVector(Y,l[1]*al).addScaledVector(fh,l[2]*al);if(wt[3]>0)T.lerp(V(wt[0],wt[1],wt[2]).applyMatrix4(inv),wt[3]);
      const pole=V().addScaledVector(S.ax,sd*.75).addScaledVector(Y,-.55).addScaledVector(fh,-.55);const J=ik(sh,T,o.ua,o.fa,pole);
      limb(this.arm[i],J,0,2,AT,1,0);if(this.tee)limb(this.tee[i],J,0,.62,[[0,ar*1.38],[.62,ar*1.45]],1,0);if(this.wb&&(i==0||o.band2))limb(this.wb[i==0?0:1],J,1.62,1.84,[[1.6,ar*.8],[1.9,ar*.72]]);
      const h=this.hand[i],y=limbAt(J,1.95).t;let pn=S.ax.clone().multiplyScalar(-sd);if(p.pb){pn=p.pbv.clone().applyMatrix4(inv).sub(J.C)}pn.addScaledVector(y,-pn.dot(y));if(pn.lengthSq()<1e-6)pn.set(0,0,1);pn.normalize();
      const x=V().crossVectors(y,pn);h.g.matrixAutoUpdate=true;h.g.position.copy(J.C).addScaledVector(y,-.015);h.g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,pn));{const v=i?p.vr:p.vl;if(v)h.g.rotateX(clamp(-(pn.dot(S.ax)*sd*v[0]+pn.y*v[1]+pn.dot(fh)*v[2])*.16,-.55,.55)*(1-wt[3]))}
      const cu=i?p.cu:p.cl;h.F.forEach(([a,b,th])=>{if(th){a.rotation.x=cu*.7;b.rotation.x=cu*.8}else{a.rotation.x=cu*1.45;b.rotation.x=cu*1.7}})});
    // legs
    const lr=o.sw*.42*(o.legT||1),LT=[[0,lr*1.08],[.4,lr*1.04],[.92,lr*.7],[1.06,lr*.68],[1.34,lr*.82],[1.75,lr*.45],[2,lr*.4]].map(q=>this.long?[q[0],lr*(1.15-.18*q[0])]:q);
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
  drawMouth(p){const x=this.mc.getContext('2d');x.setTransform(2,0,0,2,0,0);x.clearRect(0,0,256,192);const cx=128,cy=92,w=58*p.mw,s=p.sm*24,o=p.mo*82,lip=this.o.lip||'#8a3a34';
    x.lineCap=x.lineJoin='round';
    const path=()=>{x.beginPath();x.moveTo(cx-w,cy-s);x.bezierCurveTo(cx-w*.5,cy-s*.1+s*.35-o*.22,cx+w*.5,cy-s*.1+s*.35-o*.22,cx+w,cy-s);x.bezierCurveTo(cx+w*.75,cy+s*.9+o,cx-w*.75,cy+s*.9+o,cx-w,cy-s);x.closePath()};
    if(p.mo<.05&&p.gr<.05){x.strokeStyle=lip;x.lineWidth=8;x.beginPath();x.moveTo(cx-w,cy-s);x.quadraticCurveTo(cx,cy+s*1.5,cx+w,cy-s);x.stroke();return}
    if(p.gr>.05){const h=20*p.gr+4;x.fillStyle='#fff';x.strokeStyle=lip;x.lineWidth=8;x.beginPath();x.moveTo(cx-w,cy+12);x.quadraticCurveTo(cx,cy-h*1.5,cx+w,cy+12);x.quadraticCurveTo(cx+w*.9,cy+h+10,cx,cy+h);x.quadraticCurveTo(cx-w*.9,cy+h+10,cx-w,cy+12);x.closePath();x.fill();x.save();x.clip();x.strokeStyle='#9a8f8f';x.lineWidth=2.5;for(let i=-4;i<5;i++){x.beginPath();x.moveTo(cx+i*14,0);x.lineTo(cx+i*14,190);x.stroke()}x.beginPath();x.moveTo(0,cy+4);x.lineTo(256,cy+4);x.stroke();x.restore();x.stroke();return}
    path();x.fillStyle='#3c0a0d';x.fill();x.save();x.clip();x.fillStyle='#e06a6a';x.beginPath();x.ellipse(cx,cy+o*.75+s*.6+12,w*.6,o*.32+6,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.roundRect(cx-w*.8,cy-s-40,w*1.6,40+s*.75+Math.min(14,o*.3),8);x.fill();x.restore();path();x.strokeStyle=lip;x.lineWidth=7;x.stroke()}
  flush(){this.mt.needsUpdate=true}
  world(part){const v=V();if(part=='head')this.head.getWorldPosition(v);else if(part=='lh')this.hand[0].g.getWorldPosition(v);else this.hand[1].g.getWorldPosition(v);return v}
}
