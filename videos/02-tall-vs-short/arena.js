import * as THREE from '/node_modules/three/build/three.module.js';
import {V,canvasTex} from './rig.js';
export const RIM=12.42,RH=3.05,BR=.135;
let seed=11;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
const lam=(c,o={})=>new THREE.MeshLambertMaterial({color:c,...o});
function path(a,b,c,step){const P=[];const seg=(x0,z0,x1,z1,nx,nz)=>{const l=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(l/step));for(let i=0;i<n;i++)P.push([x0+(x1-x0)*i/n,z0+(z1-z0)*i/n,nx,nz])};
  const arc=(cx,cz,a0)=>{const n=Math.max(4,Math.round(c*1.57/step));for(let i=0;i<n;i++){const t=a0+Math.PI/2*i/n;P.push([cx+Math.cos(t)*c,cz+Math.sin(t)*c,Math.cos(t),Math.sin(t)])}};
  seg(a,-b+c,a,b-c,1,0);arc(a-c,b-c,0);seg(a-c,b,-a+c,b,0,1);arc(-a+c,b-c,Math.PI/2);seg(-a,b-c,-a,-b+c,-1,0);arc(-a+c,-b+c,Math.PI);seg(-a+c,-b,a-c,-b,0,-1);arc(a-c,-b+c,Math.PI*1.5);return P}
const A0=17.2,B0=10.6,C0=3,ROWS=14;
export class Arena{
  constructor(scene){this.s=scene;scene.background=new THREE.Color(0x05070f);scene.fog=new THREE.Fog(0x070a16,26,64);
    // court
    const court=canvasTex(2048,1200,(x,w,h)=>{const m=w/32,X=v=>w/2+v*m,Z=v=>h/2+v*m;x.fillStyle='#d39a5a';x.fillRect(0,0,w,h);
      for(let j=0;j<h;j+=9)for(let i=-R()*160;i<w;i+=150+R()*60){const k=R();x.fillStyle=`rgba(${k>.5?255:90},${k>.5?215:45},${k>.5?150:10},${R()*.13})`;x.fillRect(i,j,150+R()*60,8.4)}
      const zone=(x0,z0,x1,z1,c)=>{x.fillStyle=c;x.fillRect(X(x0),Z(z0),(x1-x0)*m,(z1-z0)*m)};
      x.fillStyle='rgba(22,38,92,.96)';x.fillRect(0,0,w,Z(-7.5));x.fillRect(0,Z(7.5),w,h);x.fillRect(0,0,X(-14),h);x.fillRect(X(14),0,w,h);
      zone(-14,-2.45,-8.2,2.45,'rgba(30,85,200,.85)');zone(8.2,-2.45,14,2.45,'rgba(200,35,40,.85)');
      x.strokeStyle='#fff';x.lineWidth=5;x.strokeRect(X(-14),Z(-7.5),28*m,15*m);x.beginPath();x.moveTo(X(0),Z(-7.5));x.lineTo(X(0),Z(7.5));x.stroke();
      x.fillStyle='rgba(22,38,92,.9)';x.beginPath();x.arc(X(0),Z(0),1.8*m,0,7);x.fill();x.stroke();
      x.fillStyle='#ffb02e';x.beginPath();x.arc(X(0),Z(0),1.15*m,0,7);x.fill();x.strokeStyle='#16265c';x.lineWidth=6;x.beginPath();x.arc(X(0),Z(0),1.15*m,0,7);x.moveTo(X(-1.15),Z(0));x.lineTo(X(1.15),Z(0));x.moveTo(X(0),Z(-1.15));x.lineTo(X(0),Z(1.15));x.stroke();for(const s of[-1,1]){x.beginPath();x.arc(X(s*1.5),Z(0),1.15*m,s>0?2.3:-.85,s>0?3.98:.85);x.stroke()}
      x.strokeStyle='#fff';x.lineWidth=5;for(const s of[-1,1]){x.strokeRect(s<0?X(-14):X(8.2),Z(-2.45),5.8*m,4.9*m);x.beginPath();x.arc(X(s*8.2),Z(0),1.8*m,0,7);x.stroke();
        const a=Math.acos(0),r=6.75,zz=6.6,dx=Math.sqrt(r*r-zz*zz),t=Math.atan2(zz,dx);x.beginPath();x.moveTo(X(s*14),Z(-zz));x.lineTo(X(s*(RIM-dx)),Z(-zz));if(s>0)x.arc(X(RIM),Z(0),r*m,Math.PI+t,Math.PI-t,true);else x.arc(X(-RIM),Z(0),r*m,-t,t);x.lineTo(X(s*14),Z(zz));x.stroke()}});
    const fl=new THREE.Mesh(new THREE.PlaneGeometry(32,18.75),new THREE.MeshStandardMaterial({map:court,color:0xc9b8a8,roughness:.42,metalness:.05,envMapIntensity:.6}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;scene.add(fl);
    const un=new THREE.Mesh(new THREE.PlaneGeometry(90,70),lam(0x16265c));un.rotation.x=-Math.PI/2;un.position.y=-.02;un.layers.set(1);scene.add(un);
    this.hoops=[1,-1].map(s=>this.hoop(s));this.stands();this.board();this.lights();this.crowdInit();
    const bt=canvasTex(512,256,(x,w,h)=>{x.fillStyle='#e8762a';x.fillRect(0,0,w,h);for(let i=0;i<9000;i++){x.fillStyle=`rgba(90,30,0,${R()*.25})`;x.fillRect(R()*w,R()*h,2,2)}x.strokeStyle='#1c0f08';x.lineWidth=7;x.beginPath();x.moveTo(0,h/2);x.lineTo(w,h/2);for(const u of[0,.25,.5,.75,1]){x.moveTo(u*w,0);x.lineTo(u*w,h)}x.stroke();for(const u of[.125,.625]){x.beginPath();x.ellipse(u*w,h/2,34,88,0,0,7);x.stroke()}});
    this.ball=new THREE.Mesh(new THREE.SphereGeometry(BR,32,20),new THREE.MeshStandardMaterial({map:bt,roughness:.6}));this.ball.castShadow=true;scene.add(this.ball);
    const cg=new THREE.PlaneGeometry(.11,.07);this.conf=new THREE.InstancedMesh(cg,new THREE.MeshBasicMaterial({side:THREE.DoubleSide}),1400);this.conf.frustumCulled=false;const cols=[0x2d7bff,0xffffff,0xffc928,0x4fd0ff,0xff5a5a];this.cd=[];for(let i=0;i<1400;i++){this.conf.setColorAt(i,new THREE.Color(cols[i%5]));this.cd.push([R()*30-15,R()*18-9,R()*9,R()*6.28,1.1+R()*.9,R()*6])}scene.add(this.conf);
    this.puffs=[...Array(24)].map(()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),new THREE.MeshLambertMaterial({color:0xffffff,transparent:true,opacity:.6,emissive:0x888888}));m.visible=false;scene.add(m);return m});
    this.drops=[...Array(24)].map(()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshStandardMaterial({color:0x8fd8ff,roughness:.1,emissive:0x2a6a90}));m.visible=false;scene.add(m);return m});
  }
  hoop(s){const g=new THREE.Group();this.s.add(g);g.position.x=s*RIM;g.rotation.y=s>0?0:Math.PI;const add=(geo,mat,x,y,z,p=g)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;p.add(m);return m};
    const bb=canvasTex(512,300,(x,w,h)=>{x.fillStyle='rgba(200,225,255,.22)';x.fillRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=16;x.strokeRect(8,8,w-16,h-16);x.lineWidth=12;x.strokeRect(w/2-85,h-160,170,128)});
    const b=add(new THREE.PlaneGeometry(1.8,1.05),new THREE.MeshBasicMaterial({map:bb,transparent:true,side:THREE.DoubleSide}),.4,RH+.38,0);b.rotation.y=-Math.PI/2;b.castShadow=false;
    const pad=lam(s>0?0xc8232c:0x1e55c8);const rim=new THREE.Group();rim.position.set(.36,RH,0);g.add(rim);
    const t=add(new THREE.TorusGeometry(.235,.018,10,36),new THREE.MeshStandardMaterial({color:0xff5a14,roughness:.4}),-.36,0,0,rim);t.rotation.x=Math.PI/2;add(new THREE.BoxGeometry(.14,.06,.2),t.material,-.06,-.02,0,rim);
    const nt=canvasTex(512,256,(x,w,h)=>{x.strokeStyle='#fff';x.lineWidth=9;for(let i=-12;i<24;i++){x.beginPath();x.moveTo(i*w/12,0);x.lineTo((i+6)*w/12,h);x.moveTo(i*w/12,0);x.lineTo((i-6)*w/12,h);x.stroke()}});
    const ng=new THREE.CylinderGeometry(.23,.13,.45,24,10,true);ng.translate(0,-.225,0);const n=add(ng,new THREE.MeshStandardMaterial({map:nt,alphaTest:.35,side:THREE.DoubleSide,emissive:0x555555}),-.36,0,0,rim);const base=ng.attributes.position.array.slice();
    add(new THREE.BoxGeometry(1.7,.16,.16),lam(0x30343f),1.25,RH+.3,0);const pole=add(new THREE.BoxGeometry(.32,3.5,.5),pad,2.2,1.75,0);add(new THREE.BoxGeometry(1.5,.45,1.1),pad,2.7,.22,0);
    return{rim,n,base,set:(sw,bend)=>{rim.rotation.z=bend*.35;const p=ng.attributes.position;for(let i=0;i<p.count;i++){const y=base[i*3+1],k=-y/.45,f=1+Math.sin(k*5-sw*9)*.45*Math.sin(Math.min(1,sw)*Math.PI)*k;p.setXYZ(i,base[i*3]*f,y*(1-.35*Math.sin(Math.min(1,sw)*Math.PI*2.5)*Math.exp(-sw*2)),base[i*3+2]*f)}p.needsUpdate=true}}}
  stands(){const mats=[lam(0x1d2747),lam(0x26335c)];
    for(let r=0;r<ROWS;r++){const d=.7+r*.85,y=.5+r*.46,In=path(A0+d,B0+d,C0+d,1.5),pos=[],ix=[];const q=In.length;
      for(let i=0;i<=q;i++){const[x,z,nx,nz]=In[i%q];pos.push(x,y-.46,z, x,y,z, x+nx*.86,y,z+nz*.86);if(i<q){const k=i*3;ix.push(k,k+1,k+3,k+1,k+4,k+3,k+1,k+2,k+4,k+2,k+5,k+4)}}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();const m=new THREE.Mesh(g,mats[r%2]);m.material.side=THREE.DoubleSide;m.layers.set(1);this.s.add(m)}
    // LED ribbon
    this.led=canvasTex(2048,64,(x,w,h)=>{x.fillStyle='#0a1230';x.fillRect(0,0,w,h);x.font='900 44px M';x.textBaseline='middle';const T=[['23','#ff5148'],['VS','#ffc928'],['7','#4aa3ff'],['★','#fff']];let i=0,X=20;while(X<w-150){x.fillStyle=T[i%4][1];x.fillText(T[i%4][0],X,h/2+3);X+=x.measureText(T[i%4][0]).width+75;i++}});this.led.wrapS=THREE.RepeatWrapping;
    const In=path(A0+.35,B0+.35,C0+.35,1),pos=[],uv=[],ix=[];In.reverse();const q=In.length;let s=0;for(let i=0;i<=q;i++){const[x,z]=In[i%q];if(i){const[a,b]=In[i-1];s+=Math.hypot(x-a,z-b)}pos.push(x,.05,z,x,.8,z);uv.push(-s/24,0,-s/24,1);if(i<q){const k=i*2;ix.push(k,k+2,k+1,k+1,k+2,k+3)}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);const lm=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:this.led,side:THREE.DoubleSide,color:0xb8b8b8}));lm.layers.set(1);this.s.add(lm);
  }
  board(){this.jc=document.createElement('canvas');this.jc.width=512;this.jc.height=288;this.jt=new THREE.CanvasTexture(this.jc);this.jt.colorSpace=THREE.SRGBColorSpace;const g=this.jumbo=new THREE.Group();g.position.set(0,10.2,0);this.s.add(g);
    const b=new THREE.Mesh(new THREE.BoxGeometry(5.6,3.2,5.6),lam(0x10131f));g.add(b);for(let i=0;i<4;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(5.2,2.9),new THREE.MeshBasicMaterial({map:this.jt,fog:false}));m.rotation.y=i*Math.PI/2;m.position.set(Math.sin(i*Math.PI/2)*2.82,0,Math.cos(i*Math.PI/2)*2.82);g.add(m)}
    const c=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,8),lam(0x444a5c));c.position.y=5;g.add(c)}
  drawBoard(a,b,clk){const x=this.jc.getContext('2d');x.fillStyle='#070b1c';x.fillRect(0,0,512,288);x.fillStyle='#c8232c';x.fillRect(0,0,256,70);x.fillStyle='#1e55c8';x.fillRect(256,0,256,70);x.textAlign='center';x.textBaseline='middle';x.font='900 44px M';x.fillStyle='#fff';x.fillText('23',128,38);x.fillText('7',384,38);x.font='900 110px M';x.fillText(a,128,150);x.fillText(b,384,150);x.fillStyle='#ffc928';x.font='900 54px M';x.fillText(clk,256,245);this.jt.needsUpdate=true}
  lights(){const s=this.s;s.add(new THREE.HemisphereLight(0xcfdcff,0x8a5a38,.95));const k=this.key=new THREE.DirectionalLight(0xfff1dc,2.0);k.castShadow=true;k.shadow.mapSize.set(1536,1536);k.shadow.bias=-.0004;k.shadow.normalBias=.02;k.shadow.radius=4;k.layers.enable(1);s.add(k,k.target);
    const r=this.rimL=new THREE.DirectionalLight(0x8fb4ff,1.5);r.layers.enable(1);s.add(r,r.target);
    const lm=new THREE.MeshBasicMaterial({color:0xfff6dd,fog:false}),bg=new THREE.ConeGeometry(2.2,13,20,1,true);bg.translate(0,-6.5,0);const bt=canvasTex(4,128,(x)=>{const g=x.createLinearGradient(0,0,0,128);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(0,0,0,1)');x.fillStyle=g;x.fillRect(0,0,4,128)});
    const bm=new THREE.MeshBasicMaterial({map:bt,transparent:true,opacity:.055,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false});
    for(const x of[-12,-6,6,12])for(const z of[-9,9]){const m=new THREE.Mesh(new THREE.BoxGeometry(1.6,.15,.7),lm);m.position.set(x,14,z);s.add(m);const c=new THREE.Mesh(bg,bm);c.position.set(x,14,z);c.rotation.x=z>0?.42:-.42;s.add(c)}
    const tr=lam(0x20263a);for(const z of[-9,0,9]){const m=new THREE.Mesh(new THREE.BoxGeometry(44,.25,.25),tr);m.position.set(0,14.3,z);s.add(m)}for(const x of[-18,-12,-6,0,6,12,18]){const m=new THREE.Mesh(new THREE.BoxGeometry(.2,.2,30),tr);m.position.set(x,14.6,0);s.add(m)}}
  crowdInit(){const face=canvasTex(256,128,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);const c=w*.25;x.fillStyle='#1c1210';for(const d of[-13,13]){x.beginPath();x.ellipse(c+d,56,4.5,7,0,0,7);x.fill()}x.strokeStyle='#1c1210';x.lineWidth=2.5;for(const d of[-13,13]){x.beginPath();x.moveTo(c+d-7,43);x.lineTo(c+d+7,43);x.stroke()}x.fillStyle='#701818';x.beginPath();x.ellipse(c,78,11,8,0,0,Math.PI);x.fill()});
    const skins=[0xf2c9a5,0xe0a87c,0xc68642,0x8d5524,0x6b3f1d,0xffdbbd],hair=[0x1a1210,0x3a2416,0x6b4423,0xc9a055,0x888888,0x8a3018],neu=[0xf0f0f0,0xffc928,0x444a5c,0x3aa66a,0xe88ac0];
    const cap=new THREE.CapsuleGeometry(.2,.34,2,7);cap.scale(1,1,.75);const hd=new THREE.SphereGeometry(.15,10,8);const hr=new THREE.SphereGeometry(.165,8,4,0,6.3,0,1.45);hr.rotateX(-.35);const ar=new THREE.CapsuleGeometry(.055,.42,1,5);ar.translate(0,-.21,0);
    const N=8,ch=[...Array(N)].map(()=>[]);
    for(let r=0;r<ROWS;r++){const d=.7+r*.85+.42,y=.5+r*.46;path(A0+d,B0+d,C0+d,.68).forEach(([x,z,nx,nz],i)=>{if(R()<.05)return;if(z>0&&Math.abs(x)<4&&r<1)return;const red=x>0?R()<.62:R()<.14,blue=!red&&(x<0?R()<.72:R()<.16);const a=Math.atan2(z,x)+Math.PI;
      ch[Math.floor(a/(2*Math.PI)*N)%N].push({x:x+R()*.12,z:z+R()*.12,y,yaw:Math.atan2(-nx,-nz)+(R()-.5)*.3,ph:R()*6.28,sp:.85+R()*.4,h:.88+R()*.25,e:R(),side:red?1:blue?-1:0,c:red?[0xd8262f,0xe8453f,0xb01c24][i%3]:blue?[0x2563dc,0x3d86ff,0x1c46a8][i%3]:neu[i%5],sk:skins[Math.floor(R()*6)],hr:hair[Math.floor(R()*6)]})})}
    this.ch=ch.map(L=>{const mk=(g,m)=>{const q=new THREE.InstancedMesh(g,m,L.length);q.layers.set(1);this.s.add(q);return q};const w=()=>lam(0xa6a6b4);const o={L,b:mk(cap,w()),h:mk(hd,lam(0xb4b4c0,{map:face})),r:mk(hr,w()),a0:mk(ar,w()),a1:mk(ar,w())};
      L.forEach((p,i)=>{const c=new THREE.Color(p.c),s=new THREE.Color(p.sk);o.b.setColorAt(i,c);o.h.setColorAt(i,s);o.r.setColorAt(i,new THREE.Color(p.hr));o.a0.setColorAt(i,s);o.a1.setColorAt(i,s)});
      const bs=new THREE.Sphere().setFromPoints(L.map(p=>V(p.x,p.y+1,p.z)));bs.radius+=1;for(const k of['b','h','r','a0','a1'])o[k].boundingSphere=bs;return o})}
  // clap 0..1, up 0..1 (jump and arms up); bias: 1 red side only cheers, -1 blue side, 0 all
  crowd(t,clap,up,bias=0){const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(0,0,0,'YXZ'),S=V(),p=V(),o=V();
    for(const c of this.ch){c.L.forEach((s,i)=>{const k=bias==0||s.side==0?1:s.side==bias?1:.12,u=up*k*(s.e<.88?1:.3),cl=clap*(s.e<.93?1:0)*(bias==0?1:.35+.65*k);
        const j=u*Math.abs(Math.sin(t*5.2*s.sp+s.ph))*.26,st=.08+u*.2,sw=Math.sin(t*1.3*s.sp+s.ph)*.04,y=s.y+.42+st+j;
        E.set(0,s.yaw,sw);Q.setFromEuler(E);S.set(s.h,s.h,s.h);M.compose(p.set(s.x,y,s.z),Q,S);c.b.setMatrixAt(i,M);
        const fy=s.yaw,co=Math.cos(fy),si=Math.sin(fy);const hy=y+.5*s.h;E.set(.08+Math.sin(t*2+s.ph)*.05,s.yaw+Math.sin(t*.5+s.ph)*.25,0);Q.setFromEuler(E);M.compose(p.set(s.x-sw*.4*co,hy,s.z),Q,S);c.h.setMatrixAt(i,M);M.setPosition(p.x,hy+.015,p.z);c.r.setMatrixAt(i,M);
        const q=Math.sin(t*13*s.sp+s.ph)*.5+.5;for(const d of[1,-1]){let ax=-1.25*cl,az=d*(.12-(1-q)*.0)-d*cl*(.42-q*.42);ax=ax*(1-u)-u*(2.75+.2*Math.sin(t*9+s.ph));az=az*(1-u)+d*u*.35;E.set(ax,s.yaw,az);Q.setFromEuler(E);p.set(s.x+co*.21*d*s.h,y+.24*s.h,s.z-si*.21*d*s.h);M.compose(p,Q,S);(d>0?c.a0:c.a1).setMatrixAt(i,M)}});
      for(const k of['b','h','r','a0','a1'])c[k].instanceMatrix.needsUpdate=true}
    this.led.offset.x=t*.02}
  confetti(u){this.conf.visible=u>=0;if(u<0)return;const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),E=new THREE.Euler(),p=V(),S=V(1,1,1);this.cd.forEach((d,i)=>{let y=8.5+d[2]-u*d[4]*1.7;if(y<.02)y=.02;const f=y>.03?1:0;E.set(f?u*d[5]+d[3]:Math.PI/2,u*3*f+d[3],0);Q.setFromEuler(E);M.compose(p.set(d[0]+Math.sin(u*1.5+d[3])*.4*f,y,d[1]+Math.cos(u*1.2+d[3])*.4*f),Q,S);this.conf.setMatrixAt(i,M)});this.conf.instanceMatrix.needsUpdate=true}
}
