import * as THREE from '/node_modules/three/build/three.module.js';
import {RoomEnvironment} from '/node_modules/three/examples/jsm/environments/RoomEnvironment.js';
import {Char,V,P,mix,canvasTex} from './rig.js';import {Arena} from './arena.js';import {SHOTS} from './story.js';
const q=new URLSearchParams(location.search),W=+q.get('w')||1280,H=W*9/16,FPS=+q.get('fps')||24;
await Promise.all(['900 40px M'].flatMap(f=>['УЗУНү','ӨҮҢ','VS 0'].map(t=>document.fonts.load(f,t))));
const gl=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});gl.setSize(W,H,false);gl.shadowMap.enabled=true;gl.shadowMap.type=THREE.PCFShadowMap;gl.toneMapping=THREE.ACESFilmicToneMapping;gl.toneMappingExposure=1.05;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,16/9,.1,90);
const pm=new THREE.PMREMGenerator(gl);scene.environment=pm.fromScene(new RoomEnvironment(),.04).texture;scene.environmentIntensity=.32;
const A=new Arena(scene);
const jersey=(c,c2,n,skin,name)=>canvasTex(1024,512,(x,w,h)=>{x.fillStyle=skin;x.fillRect(0,0,w,h);const Y=v=>h*(1-v);x.fillStyle=c;x.fillRect(0,Y(.8),w,Y(.17)-Y(.8));x.fillStyle=c2;x.fillRect(0,0,0,0);for(const u of[0,.5,1]){x.fillRect(u*w-26,Y(.8),52,Y(.2)-Y(.8))}
  x.fillStyle=c;x.fillRect(0,Y(.2),w,h);x.fillStyle=c2;x.fillRect(0,Y(.215),w,10);
  for(const u of[.75,.25]){x.fillStyle=skin;x.beginPath();x.ellipse(u*w,Y(.81),62,u>.5?48:22,0,0,7);x.fill();x.strokeStyle=c2;x.lineWidth=9;x.stroke()}
  x.textAlign='center';x.textBaseline='middle';for(const u of[.75,.25]){x.save();x.translate(u*w,Y(.46));x.scale(1,.62);x.font='900 170px M';x.lineWidth=16;x.strokeStyle='rgba(0,0,0,.45)';x.strokeText(n,0,0);x.fillStyle=c2;x.fillText(n,0,0);if(u<.5){x.font='900 44px M';x.fillText(name,0,-118)}x.restore()}});
const suit=(c,tie,lap)=>canvasTex(1024,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);const Y=v=>h*(1-v),m=.75*w;x.fillStyle='#fff';x.beginPath();x.moveTo(m-70,0);x.lineTo(m+70,0);x.lineTo(m+48,Y(.72));x.lineTo(m,Y(.4));x.lineTo(m-48,Y(.72));x.fill();x.fillStyle=tie;x.beginPath();x.moveTo(m-16,Y(.86));x.lineTo(m+16,Y(.86));x.lineTo(m+9,Y(.8));x.lineTo(m+20,Y(.5));x.lineTo(m,Y(.42));x.lineTo(m-20,Y(.5));x.lineTo(m-9,Y(.8));x.fill();
  x.fillStyle=lap;for(const s of[1,-1]){x.beginPath();x.moveTo(m+s*60,0);x.lineTo(m+s*112,0);x.lineTo(m+s*104,Y(.66));x.lineTo(m,Y(.38));x.lineTo(m+s*50,Y(.74));x.fill()}x.fillStyle='#111';for(const v of[.33,.24]){x.beginPath();x.arc(m,Y(v),8,0,7);x.fill()}x.strokeStyle='rgba(0,0,0,.4)';x.lineWidth=3;x.beginPath();x.moveTo(m,Y(.38));x.lineTo(m,h);x.stroke();x.fillStyle='#111';x.fillRect(0,h-20,w,20)});
const refT=canvasTex(1024,512,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#151515';for(let i=0;i<w;i+=64)x.fillRect(i,0,32,h);x.fillRect(0,h*.82,w,h)});
const tee=(c,t,c2)=>canvasTex(1024,512,(x,w,h)=>{x.fillStyle=c;x.fillRect(0,0,w,h);x.save();x.translate(.75*w,h*.54);x.scale(1,.62);x.textAlign='center';x.textBaseline='middle';x.fillStyle=c2;x.font='900 150px M';x.fillText(t,0,0);x.restore();x.fillStyle='#26334f';x.fillRect(0,h*.85,w,h)});
const TB='#8b5535',SB='#e9b48c';
const T=new Char(scene,{skin:TB,lip:'#5a2a22',iris:0x3a1e0c,top:jersey('#cf1f2b','#ffffff','23',TB,'★ ★ ★'),pants:0xcf1f2b,shin:.56,thigh:.56,ank:.1,torso:.64,sw:.27,ua:.41,fa:.39,hr:.178,neck:.07,hand:1.4,foot:.3,style:'fade',hair:0x120c0a,headband:0xffffff,band:0xffffff,shoe:0xf2f2f2,sole:0xcf1f2b,armT:1.05,nose:1.15});
const S=new Char(scene,{skin:SB,lip:'#b85a50',iris:0x2f7fc4,top:jersey('#1f5fd6','#ffffff','7',SB,'★ ★ ★'),pants:0x1f5fd6,shin:.3,thigh:.3,ank:.08,torso:.42,sw:.2,ua:.26,fa:.24,hr:.195,neck:.035,hand:.95,foot:.215,style:'spiky',hair:0xb9752c,band:0xffffff,band2:1,shoe:0xffc928,sole:0xffffff,armT:.95,nose:.85});
const CR=new Char(scene,{skin:'#e3ab84',lip:'#9a4a40',iris:0x4a3a28,top:suit('#7d1622','#ffc928','#5c0f18'),long:1,sleeve:0x7d1622,pants:0x2a1518,shoe:0x1a0f0c,sole:0x111111,style:'bald',hair:0x8d8d8d,stache:1,belly:.09,sw:.215,hr:.18,browT:1.7,nose:1.3});
const CB=new Char(scene,{skin:'#f0c09a',lip:'#a5534a',iris:0x3b6a45,top:suit('#1c3f8f','#ff7a1a','#142e6b'),long:1,sleeve:0x1c3f8f,pants:0x141c33,shoe:0x15100c,sole:0x111111,style:'curly',hair:0x2a1a12,glasses:1,sw:.19,shin:.44,thigh:.44,hr:.175,browT:1.3});
const RF=new Char(scene,{skin:'#c98d62',top:refT,tee:1,sleeve:0xffffff,pants:0x151515,sLen:1.7,shoe:0x151515,style:'fade',hair:0x1b1310});
const fo=[{skin:'#f1c7a3',c:'#d8262f',t:'23',style:'long',hair:0x5a3018},{skin:'#7a4a2b',c:'#d8262f',t:'23',style:'curly',hair:0x100a08,hr:.175},{skin:'#dfa97e',c:'#ffc928',t:'★',style:'bun',hair:0x20140e,k:.8},{skin:'#ffd9ba',c:'#2563dc',t:'7',style:'spiky',hair:0xc8862f,k:.72},{skin:'#c68a5c',c:'#2563dc',t:'7',style:'fade',hair:0x1a1210,stache:1,belly:.08},{skin:'#efc3a0',c:'#2563dc',t:'7',style:'long',hair:0xd0a050}];
const F=fo.map(o=>{const k=o.k||1;return new Char(scene,{...o,top:tee(o.c,o.t,o.c=='#ffc928'?'#b01c24':'#fff'),tee:1,sleeve:o.c,pants:0x26334f,sLen:1.8,shin:.4*k,thigh:.4*k,torso:.5*k,sw:.19*k,ua:.27*k,fa:.25*k,hr:o.hr||(.17*(k<1?.98:1))})});
const all=[T,S,CR,CB,RF,...F];
const clip=new THREE.Group();{const b=new THREE.Mesh(new THREE.BoxGeometry(.24,.32,.015),new THREE.MeshStandardMaterial({color:0x7a5230})),p=new THREE.Mesh(new THREE.BoxGeometry(.2,.27,.018),new THREE.MeshStandardMaterial({color:0xffffff}));clip.add(b,p);scene.add(clip)}
const mug=new THREE.Mesh(new THREE.SphereGeometry(.045,12,8),new THREE.MeshStandardMaterial({color:0xd0d0d0,metalness:.8,roughness:.3}));scene.add(mug);
const out=document.getElementById('o');out.width=W;out.height=H;const X=out.getContext('2d'),sm=document.createElement('canvas');sm.width=W/8;sm.height=H/8;const sx=sm.getContext('2d');
const base=document.createElement('canvas');base.width=W;base.height=H;const bx=base.getContext('2d');let over;let pu=0,dr=0;
const BG=scene.background;scene.background=null;gl.shadowMap.autoUpdate=false;
const c={T,S,CR,CB,RF,F,A,V,X,W,H,clip,mug,hud:true,
  put(ch,p){if(c.rec){c.rec.set(ch,p);return}const l=c.taps&&c.taps.map(m=>m.get(ch)).filter(Boolean);if(l&&l.length){let w=0;const pb=p.pb;l.forEach(q=>{w+=q.w;p=w==q.w?q:mix(p,q,q.w/w)});p={...p,pb}}if(p.pb)p.pbv=A.ball.position;ch.set(p);ch.flush()},
  ball(x,y,z,sp=0,ay=0){A.ball.visible=true;A.ball.position.set(x,y,z);A.ball.rotation.set(.35,ay,sp)},
  cam(p,t,f=40,sh=0){cam.position.set(...p);cam.up.set(0,1,0);const n=c.time;cam.fov=f;cam.lookAt(t[0]+Math.sin(n*1.1)*.012+sh*Math.sin(n*47),t[1]+Math.sin(n*1.7)*.01+sh*Math.cos(n*53),t[2]);cam.updateProjectionMatrix();c.dof=Math.min(5,Math.max(0,(7-Math.hypot(p[0]-t[0],p[1]-t[1],p[2]-t[2])*f/36)*.9));
    const cx=t[0]*.8+p[0]*.2,cz=t[2]*.8+p[2]*.2,d=Math.hypot(p[0]-t[0],p[2]-t[2],p[1]-t[1]),r=Math.min(13,Math.max(2.8,d*Math.tan(f*Math.PI/360)*2.1+1.2)),k=A.key;k.target.position.set(cx,.5,cz);
    const vx=p[0]-t[0],vz=p[2]-t[2],l=Math.hypot(vx,vz)||1;k.position.set(cx+vx/l*5+vz/l*4,12,cz+vz/l*5-vx/l*4);const s=k.shadow.camera;if(s.right!=r){s.left=-r;s.right=r;s.top=r;s.bottom=-r;s.near=1;s.far=30;s.updateProjectionMatrix()}
    A.rimL.target.position.set(cx,1,cz);A.rimL.position.set(cx-vx/l*8-vz/l*4,7,cz-vz/l*8+vx/l*4)},
  puff(x,y,z,s,o){const m=A.puffs[pu++];if(!m||o<=0)return;m.visible=true;m.position.set(x,y,z);m.scale.setScalar(s);m.material.opacity=o},
  steam(ch,u){const h=ch.world('head'),r=ch.o.hr,m=ch.head.matrixWorld;for(let i=0;i<10;i++){const a=((u*1.6+i*.2)%1),s=i%2?1:-1,d=V(s*(1.05+a*1.9),.15+a*.9,-.05).applyMatrix4(m);c.puff(d.x,d.y,d.z,.025+a*.075,.75*(1-a))}},
  sweat(ch,u,n=8){const m=ch.head.matrixWorld;for(let i=0;i<n;i++){const d=A.drops[dr++];if(!d)return;const a=(u*.9+i*.137*5)%1,g=i*2.4;const p=V(Math.sin(g)*(1+a*.9),.55+a*.7-a*a*2.4,Math.cos(g)*.35-.1).applyMatrix4(m);d.visible=a<.95;d.position.copy(p);d.scale.set(.011,.018,.011)}},
  rim(s,sw,bend=0){A.hoops[s>0?0:1].set(sw,bend)},
  text(t,x,y,s,col='#fff',al='center',st=.14){t=tr(t);X.font=`900 ${s*W/1280}px M`;X.textAlign=al;X.textBaseline='middle';X.lineJoin='round';if(st){X.strokeStyle='rgba(5,8,20,.85)';X.lineWidth=s*st*W/1280;X.strokeText(t,x*W/1280,y*W/1280)}X.fillStyle=col;X.fillText(t,x*W/1280,y*W/1280)},
  rect(x,y,w,h,col,r=8){const k=W/1280;X.fillStyle=col;X.beginPath();X.roundRect(x*k,y*k,w*k,h*k,r*k);X.fill()}};
const EN={'УЗУН':'TALL','КЫСКА':'SHORT','БОЮ: 2,10 М':'HEIGHT: 6\'11"','БОЮ: 1,70 М':'HEIGHT: 5\'7"','САЛЫШТЫРУУ':'HEAD TO HEAD','БОЮ':'HEIGHT','КҮЧҮ':'STRENGTH','ЫЛДАМДЫГЫ':'SPEED','ЧЫДАМЫ':'STAMINA','АЛЫСТАН ЫРГЫТУУ':'LONG SHOT','◀◀ КАЙТАЛОО':'◀◀ REPLAY',
'УЗУНДУН КҮЧҮ':'TALL PLAYER\'S STRENGTH','БИЙИКТИК ЖАНА КҮЧ':'HEIGHT AND POWER','КЫСКАНЫН КҮЧҮ':'SHORT PLAYER\'S STRENGTH','ЫЛДАМДЫК ЖАНА ТАКТЫК':'SPEED AND ACCURACY','УЗУНДУН АЛСЫЗ ЖАГЫ':'TALL PLAYER\'S WEAKNESS','ЖАЙ КЫЙМЫЛДАЙТ, ТЕЗ ЧАРЧАЙТ':'SLOW, AND TIRES QUICKLY','КЫСКАНЫН АЛСЫЗ ЖАГЫ':'SHORT PLAYER\'S WEAKNESS','БОЮ ЖЕТПЕЙТ, КҮЧҮ АЗ':'CAN\'T REACH, LESS POWER','ЧЕЧҮҮЧҮ УЧУР':'THE DECIDING MOMENT','АКЫРКЫ 8 СЕКУНД':'LAST 8 SECONDS','БОЙ ЭМЕС, ЭРК ЖЕҢЕТ!':'HEART BEATS HEIGHT!'};
window.LANG=q.get('l')||'ky';const tr=t=>{if(LANG=='ky'||!/[Ѐ-ӿ]/.test(t))return t;if(!EN[t])throw Error('no English for '+t);return EN[t]};
let acc=0;for(const s of SHOTS){s.t0=acc;acc+=s.d}window.TOTAL=acc;window.SHOTS=SHOTS;window.FPS=FPS;
window.draw=t=>{let s=SHOTS[SHOTS.length-1];for(const q of SHOTS)if(t>=q.t0&&t<q.t0+q.d){s=q;break}
  const u=t-s.t0;for(const h of all)h.g.visible=false;A.ball.visible=false;A.puffs.forEach(m=>m.visible=false);A.drops.forEach(m=>m.visible=false);pu=dr=0;clip.visible=mug.visible=false;A.confetti(-1);A.hoops.forEach(h=>h.set(0,0));c.time=t;c.over=null;
  const sc=typeof s.sc=='function'?s.sc(u):s.sc;A.drawBoard(sc[0],sc[1],s.clk||'10:00');
  const cr=s.cr||[.6,0,0];A.crowd(t*(s.slow?.4:1),...(typeof cr=='function'?cr(u):cr));
  gl.toneMappingExposure=s.n=='fans'?1.45:1.05;c.taps=[];for(let i=-3;i<=3;i++){const m=c.taps[i+3]=c.rec=new Map(),v=Math.min(s.d-1e-3,Math.max(0,u+i*.033));s.f(c,v,s.d);for(const[k,q]of m)m.set(k,{...q,w:4-Math.abs(i)})}c.rec=null;c.over=null;A.puffs.forEach(m=>m.visible=false);A.drops.forEach(m=>m.visible=false);pu=dr=0;A.hoops.forEach(h=>h.set(0,0));A.ball.visible=false;clip.visible=false;A.confetti(-1);
  s.f(c,u,s.d);if(window.PROBE)return s;
  X.globalAlpha=1;X.globalCompositeOperation='source-over';
  cam.layers.set(1);scene.background=BG;gl.render(scene,cam);if(s.dof!==undefined)c.dof=s.dof;if(c.dof>.3)X.filter=`blur(${c.dof*W/1280}px)`;X.drawImage(gl.domElement,0,0,W,H);X.filter='none';
  cam.layers.set(0);scene.background=null;gl.shadowMap.needsUpdate=true;gl.setClearColor(0,0);gl.render(scene,cam);X.drawImage(gl.domElement,0,0,W,H);
  sx.filter=`blur(${W/320}px) brightness(.8) contrast(1.5)`;sx.drawImage(out,0,0,sm.width,sm.height);X.globalCompositeOperation='lighter';X.globalAlpha=.2;X.imageSmoothingQuality='high';X.drawImage(sm,0,0,W,H);X.globalAlpha=1;X.globalCompositeOperation='source-over';
  const g=X.createRadialGradient(W/2,H/2,H*.55,W/2,H/2,H*1.08);g.addColorStop(0,'rgba(0,0,10,0)');g.addColorStop(1,'rgba(0,0,10,.5)');X.fillStyle=g;X.fillRect(0,0,W,H);
  bx.drawImage(out,0,0);over=()=>{
  if(!s.nohud){c.rect(40,34,330,46,'rgba(8,12,30,.88)');c.rect(40,34,108,46,'#c8232c');c.rect(262,34,108,46,'#1e55c8');c.text('УЗУН',94,58,22,'#fff','center',0);c.text('КЫСКА',316,58,22,'#fff','center',0);c.text(`${sc[0]} : ${sc[1]}`,205,58,28,'#ffc928','center',0)}
  if(s.slow){c.text('◀◀ КАЙТАЛОО',1240,58,22,'#fff','right')}
  if(s.act){const k=Math.min(1,u*3)*Math.min(1,Math.max(0,(s.actT||3.6)-u)*3);if(k>0){X.globalAlpha=k;const col=s.act[2],ox=(1-k)*-60;c.rect(40+ox,590,12,86,col,3);X.font=`900 ${34*W/1280}px M`;c.rect(60+ox,590,X.measureText(tr(s.act[1])).width/W*1280+50,86,'rgba(8,12,30,.85)');c.text(s.act[0],84+ox,615,20,col,'left',0);c.text(s.act[1],84+ox,648,34,'#fff','left',0);X.globalAlpha=1}}
  if(c.over)c.over(u);
  const fi=Math.min(1,t/1.0),fo=Math.min(1,(acc-t)/1.2),k=1-Math.min(fi,fo);if(k>0){X.fillStyle=`rgba(0,0,0,${k})`;X.fillRect(0,0,W,H)}};over()};
window.run=async(a,b,url)=>{for(let f=a;f<b;f++)for(const l of['ky','en']){window.LANG=l;if(l=='ky')window.draw(f/FPS);else{X.drawImage(base,0,0);over()}const bl=await new Promise(r=>out.toBlob(r,'image/jpeg',.96));await fetch(url+'?l='+l,{method:'POST',body:bl})}};
window.probe=()=>{window.PROBE=1;const out=[];const N=['T','S','CR','CB','RF'];SHOTS.forEach((s,i)=>{let pv={};for(let k=0;k<Math.floor(s.d*24);k++){draw(s.t0+k/24+1e-4);const cu={};for(const n of N)if(c[n].g.visible)for(const p of['lh','rh','head'])cu[n+' '+p]=c[n].world(p);if(A.ball.visible)cu.ball=A.ball.position.clone();for(const q in cu)if(pv[q]){const d=cu[q].distanceTo(pv[q]);if(d>(q=='ball'?.62:q.includes('head')?.3:.42))out.push(i+' '+s.n+' u='+(k/24).toFixed(2)+' '+q+' '+d.toFixed(2))}pv=cu}});window.PROBE=0;return out.join('\n')};
window.ready=true;
