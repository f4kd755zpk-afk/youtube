const path=require('path'),{GlobalFonts}=require('@napi-rs/canvas');
const {clamp,lerp,D,E,seg,K,rnd,POSES,runPose,joints}=require('./engine');
const fd=path.join(path.dirname(require.resolve('@fontsource/montserrat/package.json')),'files');
for(const w of [600,800,900])GlobalFonts.registerFromPath(`${fd}/montserrat-latin-${w}-normal.woff2`,'M'+w);
const W=1920,H=1080,G=900,DUR=57,HS=1.3; // world size
const V=!!process.env.VERT,SW=V?1080:W,SH=V?1920:H; // screen size; VERT=1 = Shorts framing
const mix=(a,b,k)=>`rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],clamp(k)))).join()})`;
// ---------- story tracks (seconds) ----------
const BAT=[[0,5],[1.3,4,'h'],[9.3,3,'h'],[16.3,2,'h'],[27.3,1,'h'],[42.6,1],[45.3,100,'io']];
const POWER=[[0,.6],[16,.5],[27,.42],[28.6,.12],[36,.05],[39,.1],[39.3,1,'o'],[60,1]]; // hero glow
const DARK=[[0,.12],[8.4,.12],[9.4,.3],[24.8,.32],[27.8,.72],[31.4,.72],[33,.62],[39,.7],[39.2,.45],[41.5,.3],[42.6,0],[50,0],[51,.25],[60,.25]];
const HX=[[0,528],[4.62,528],[5,590,'o'],[5.9,590],[6.55,505,'io'],[6.95,470],[7.6,490],[12.6,500],[13.9,1185,'l'],[14.05,1200],[14.4,1225],[14.8,1240],[15.6,1240],[16.25,800,'l'],[16.7,850,'o'],[17.6,850],[18.2,690,'l'],[18.5,560,'l'],[20.1,560],[20.6,690,'q'],[21.5,1490,'l'],[21.8,1500,'o'],[24.6,1500],[27.6,1470],[30.0,1470],[30.35,1240,'o'],[30.95,1240],[31.35,1520,'l'],[32.7,1520],[33.35,1690,'l'],[34.4,1690],[34.8,1640,'o'],[35.6,1600],[36.2,1620],[37,1570],[37.7,1560],[38.0,1590,'o'],[38.95,1165,'q'],[39.4,1200],[41.5,1240],[42.4,1480,'l'],[42.8,1500,'o'],[45.8,1500],[47.1,528,'l'],[60,528]];
const HH=[[0,0],[4.62,0],[4.8,70,'o'],[5,0,'q'],[13.9,0],[15.6,0],[15.9,170,'o'],[16.25,110,'l'],[16.6,0,'q'],[18.2,0],[18.35,175,'o'],[18.5,0,'q'],[20.6,0],[21.05,430,'o'],[21.5,0,'q'],[30,0],[30.18,60,'o'],[30.35,0,'q'],[30.95,0],[31.15,230,'o'],[31.35,0,'q'],[37.95,0],[38.5,300,'o'],[38.95,70,'q'],[39.6,110],[41.5,170],[42,420,'o'],[42.4,0,'q'],[43.6,0],[43.85,110,'o'],[44.1,0,'q'],[44.35,80,'o'],[44.6,0,'q'],[46.0,0],[60,0]];
const HR=[[0,0],[15.6,0],[16.25,-70,'l'],[16.7,0,'o'],[20.6,0],[21.45,360,'io'],[21.451,0,'h'],[30,0],[30.35,-360,'l'],[30.351,0,'h'],[41.5,0],[42.35,720,'l'],[42.351,0,'h'],[60,0]];
const HF=[[0,-1],[8.3,1,'h'],[16.8,-1,'h'],[18.36,1,'h'],[21.45,-1,'h'],[30.95,1,'h'],[33.6,-1,'h'],[45.75,-1,'h'],[47.2,-1,'h'],[60,-1]];
const HP=[[0,'sleep'],[4.6,'sleep'],[4.75,'alarmed','o'],[5.0,'stance'],[5.25,'look'],[5.8,'scratch'],[6.15,'scratch'],[6.3,'run'],[6.55,'kickwind'],[6.8,'kickwind'],[6.92,'kick','o'],[7.2,'kick'],[7.45,'stand'],[7.65,'fist','b'],[8.2,'fist'],[8.45,'alarmed','o'],[8.9,'look'],[10.7,'look'],[10.9,'alarmed','o'],[11.3,'hurt'],[12.1,'stand'],[12.35,'stance','b'],[12.6,'stance'],[12.75,'run'],[13.8,'run'],[13.92,'windup'],[14.02,'punch','o'],[14.2,'punch'],[14.33,'punch2','o'],[14.5,'windup'],[14.64,'kick','o'],[14.9,'kick'],[15.1,'stance'],[15.4,'look'],[15.58,'alarmed'],[15.68,'hurt','o'],[16.4,'hurt'],[16.7,'knee'],[17.1,'knee'],[17.4,'look'],[17.65,'fist','b'],[17.75,'fist'],[17.85,'run'],[18.2,'air'],[18.45,'air'],[18.6,'knee'],[18.8,'push','o'],[19.3,'push'],[19.55,'stand'],[19.75,'cheer','b'],[20,'cheer'],[20.15,'run'],[20.6,'run'],[20.75,'tuck'],[21.3,'tuck'],[21.45,'air'],[21.6,'knee'],[21.85,'stand'],[22,'rockA'],[22.25,'rockB'],[22.5,'rockA'],[22.75,'rockB'],[23,'rockA'],[23.25,'rockB'],[23.5,'rockA'],[23.75,'rockB'],[24,'rockA'],[24.5,'stand'],[25,'look'],[26.6,'alarmed'],[27.4,'look'],[28.3,'knee'],[29.8,'knee'],[29.95,'stance'],[30.05,'tuck'],[30.3,'tuck'],[30.42,'knee'],[30.9,'stance'],[31.1,'air','o'],[31.3,'air'],[31.45,'knee'],[32.1,'look'],[32.6,'look'],[32.75,'run'],[33.3,'run'],[33.5,'push'],[34.0,'push'],[34.3,'stand'],[34.5,'alarmed','o'],[34.8,'pull'],[36.9,'pull'],[37.2,'stand'],[37.5,'fist'],[37.9,'knee'],[38.1,'lunge','o'],[39.0,'lunge'],[39.2,'alarmed'],[41.4,'alarmed'],[41.7,'tuck'],[42.3,'tuck'],[42.5,'knee'],[43.2,'look'],[43.6,'knee'],[43.8,'cheer','o'],[44.05,'knee'],[44.3,'cheer','o'],[44.7,'stand'],[45.0,'fist','b'],[45.6,'fist'],[45.9,'run'],[46.9,'run'],[47.25,'sit'],[47.9,'sit'],[48.2,'sitpeace','b'],[49.1,'sitpeace'],[49.8,'sleep'],[60,'sleep']];
POSES.sitpeace=[-14,-4,60,168,-16,20,98,82,132,24];
const EYES=[[0,'closed'],[4.6,'wide'],[5.3,'open'],[6.5,'angry'],[7.4,'happy'],[8.3,'wide'],[9,'open'],[10,'wide'],[12.2,'angry'],[15.2,'open'],[15.5,'wide'],[15.68,'closed'],[17,'open'],[17.6,'happy'],[17.9,'angry'],[19.6,'happy'],[20.2,'angry'],[21.9,'happy'],[24.6,'open'],[25.2,'wide'],[28.2,'tired'],[29.8,'wide'],[31.6,'tired'],[32,'wide'],[33.2,'angry'],[34.4,'wide'],[34.9,'angry'],[36.2,'tired'],[37.2,'happy'],[38,'angry'],[39.1,'wide'],[42.5,'open'],[43.4,'happy'],[45.8,'open'],[48,'happy'],[49.3,'tired'],[49.8,'closed']];
// glitch monster
const GX=[[9.9,1745],[10.7,1420,'l'],[14.02,1420],[14.12,1435,'o'],[14.32,1430],[14.42,1450,'o'],[14.64,1445],[14.8,1480,'o'],[15.3,1470],[15.6,1430,'o'],[17.9,1430],[19.0,960,'q'],[19.05,960],[19.6,1230,'o'],[21.9,1160],[22.1,1160],[22.3,1100,'o'],[22.6,1100],[22.8,1040,'o'],[23.1,1040],[23.3,970,'o'],[23.6,970],[23.8,860,'o'],[24.9,860],[25.2,300,'o'],[25.55,340],[25.8,660,'o'],[26.1,680],[26.4,1020,'o'],[26.7,1040],[27.0,1380,'o'],[27.3,1360],[27.9,800,'io'],[29.5,830],[30.5,830],[33,840],[34.5,860],[41.5,860]];
const GY=[[9.9,800],[10.2,860,'o'],[10.7,0,'q'],[17.9,0],[24.9,0],[25.2,440,'o'],[27.3,440],[27.9,0,'q'],[39.2,0],[41.5,120,'q']];
const GS=[[9.9,.3],[10.7,.8],[11.2,.75],[11.6,1.1,'b'],[19,1.12],[19.5,.95],[22.1,.95],[23.8,.68],[24.5,.68],[24.9,.85,'b'],[25.3,1],[25.8,1.2,'b'],[26.4,1.45,'b'],[27,1.7,'b'],[28.4,2.15,'b'],[39,2.1],[41.4,2.6,'q'],[41.5,2.7]];
const HITS=[14.02,14.32,14.64,19.02,22.15,22.65,23.15,23.65];
const MOUTH=[[10.8,0],[11.2,1,'b'],[12,1],[12.3,.25],[15,.1],[15.5,.8],[16.2,.35],[17.9,.4],[18.9,1],[19.1,0],[20,.2],[24.5,.1],[24.9,1],[25.15,1],[25.25,0,'h'],[25.5,1],[25.8,0,'h'],[26.1,1],[26.4,0,'h'],[26.7,1],[27,0,'h'],[28.2,.3],[28.7,1,'b'],[29.6,1],[30,.5],[34.4,.4],[37.5,.5],[38.3,1.15,'b'],[38.95,1.15],[39.1,.8]];
const EAT=[25.22,25.8,26.4,27.0], ICONS=[['mail',300],['map',660],['sun',1020],['game',1380]];
const CAM=[[0,1690,110,3.4],[1.7,1690,110,3.4],[3.1,600,770,2.1],[4.4,560,760,2],[5,520,730,1.7],[7.1,520,730,1.7],[8.3,560,720,1.6],[9,1680,140,2.6],[9.8,1700,140,2.8],[10.7,1250,640,1.35,'q'],[11.1,1420,740,1.75],[12,1400,740,1.7],[12.5,560,760,2.1,'h'],[13.2,900,700,1.5],[14,1290,740,1.9],[15.3,1310,740,1.8],[16.3,920,700,1.4],[17,820,760,2],[17.8,800,750,1.8],[18.8,790,720,1.45],[19.6,850,720,1.45],[20.3,850,700,1.4],[21.4,1300,660,1.35],[22.2,1310,720,1.5],[24.4,1180,720,1.5],[25.1,760,500,1.15],[27.4,1000,540,1.05],[28.4,1130,660,1.3],[29.8,1150,660,1.3],[31.4,1200,680,1.3],[32.1,1640,730,1.8],[33.5,1640,740,1.85],[34.6,1340,690,1.4],[36.4,1330,690,1.45],[37.0,1570,740,2.4],[37.8,1570,740,2.4],[38.1,1300,640,1.4],[38.9,1080,660,1.7],[39.2,1060,650,1.55],[41.4,1020,620,1.15],[42.6,1300,600,1.2],[43.4,1580,300,1.45],[44.4,1500,560,1.5],[45.6,1440,700,1.6],[47.2,660,740,1.7],[49.6,620,760,1.95],[51,1500,760,1.6],[52.2,1600,790,2.3],[60,1610,790,2.5]];
const CAMV=[[0,1690,2.5,'io',58],[1.7,1690,2.5,'io',58],[2.7,590,1.75],[3.9,570,1.75],[4.5,380,1.72],[7.1,370,1.72],[8.3,480,1.6],[9,1690,2.4,'io',58],[9.8,1690,2.5,'io',58],[10.7,1420,1.25,'q'],[11.1,1420,1.8],[12,1420,1.75],[12.5,540,1.9,'h'],[13.2,860,1.6],[14,1300,1.65],[15.3,1290,1.6],[16.3,850,1.4],[17,780,1.9],[17.8,730,1.8],[18.8,750,1.3],[19.1,760,1.3],[19.6,900,1.15],[20.3,920,1.15],[21.4,1380,1.2],[22.2,1340,1.2],[23.7,1180,1.12],[24.5,1160,1.15],[25.1,480,1.1],[25.5,480,1.1],[25.9,700,1.1],[26.5,1010,1.1],[27.1,1240,1.1],[27.9,1060,1.08],[29.8,1060,1.08],[31.4,1080,1.08],[32.1,1611,1.75],[33.5,1611,1.75],[34.6,1220,1.08],[36.4,1210,1.1],[37,1560,2.3],[37.8,1560,2.3],[38.1,1190,1.08],[38.9,970,1.25],[39.2,960,1.22],[41.4,960,1.05],[42.5,1380,1.12],[43.4,1488,1.25],[45.7,1488,1.25],[47.2,610,1.7],[49.6,590,1.95],[51,1540,1.6],[52.2,1590,2.3],[60,1600,2.5]].map(([t,x,z,e,y])=>[t,x,y??G-.16*1920/z,z,e]);
const SHAKE=[[4.6,14],[6.92,8],[8.5,6],[9.9,18],[10.72,22],[11.3,14],[14.02,9],[14.32,9],[14.64,14],[15.62,20],[16.25,22],[19.02,16],[21.5,8],[22.15,7],[22.65,7],[23.15,7],[23.65,12],[25.22,10],[25.8,12],[26.4,14],[27,16],[27.9,28],[28.7,20],[30.2,26],[31.1,26],[34.5,10],[39.0,24],[39.6,14],[40.1,14],[40.6,16],[41.1,18],[41.5,34],[42.4,10]];
const TENT=[ // glitch arms: start, hit, end, target
 {a:15.42,h:15.62,e:16.0,x:1240,y:760},{a:29.8,h:30.2,e:30.7,x:1480,y:885},{a:30.75,h:31.1,e:31.5,x:1245,y:885}];
// ---------- hero ----------
const poseAt=(t,n)=>n==='run'?runPose(K(HX,t)*.0205*K(HF,t)):POSES[n];
const cache=new Map();
function hero(t){const key=Math.round(t*1e4);if(cache.has(key))return cache.get(key);
 const[a,b,k]=seg(HP,t),pa=poseAt(t,a[1]),pb=poseAt(t,b[1]);const kk=b[2]?k:k;
 const p=pa.map((v,i)=>lerp(v,pb[i],kk));
 p[0]+=Math.sin(t*3.2)*1.6;p[2]+=Math.sin(t*3.2+1)*3;p[4]+=Math.sin(t*3.2+2)*3;
 if(t>34.7&&t<37)for(let i=0;i<10;i++)p[i]+=Math.sin(t*47+i*2)*2.2;       // straining
 if(t>39&&t<41.5)for(let i=0;i<10;i++)p[i]+=(rnd(Math.floor(t*24)*13+i)-.5)*34; // electrified
 const j=joints(p,HS,K(HR,t)),f=K(HF,t),x=K(HX,t);let low=-1e9;for(const q of['hip','lk','lf','rk','rf','ah','bh','head'])low=Math.max(low,j[q][1]+(q==='head'?24*HS:q==='hip'?6:0));
 const y=G-7-low-K(HH,t),J={};for(const q in j)if(q!=='ang')J[q]=[x+j[q][0]*f,y+j[q][1]];
 const h={x,y,f,J,ang:j.ang*f};if(cache.size>400)cache.clear();cache.set(key,h);return h}
function drawHero(c,t,ghost=0){const h=hero(t),{J,f}=h,pw=K(POWER,t),tw=t>28.6&&t<38.9?.8+.2*Math.sin(t*31):1;
 const col=mix([112,104,84],[255,214,60],pw*1.7*tw),dk=mix([80,76,68],[226,164,24],pw*1.7*tw);
 c.save();c.lineCap='round';c.lineJoin='round';if(ghost)c.globalAlpha=ghost;
 const limb=(pts,w,s)=>{c.strokeStyle=s;c.lineWidth=w;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()};
 if(!ghost){c.shadowColor=`rgba(255,200,60,${clamp(pw*.8)})`;c.shadowBlur=14+44*pw}
 const w=15;
 limb([J.sh,J.be,J.bh],w,dk);limb([J.hip,J.rk,J.rf],w,dk);
 // scarf follows where the neck was a moment ago
 if(!ghost){for(let s=0;s<2;s++){const pts=[];for(let i=0;i<9;i++){const q=hero(Math.max(0,t-i*.026)).J.neck;pts.push([q[0]-f*(i*5.5+s*3),q[1]+4+i*(3.2+s*2.5)+Math.sin(t*7-i*.8+s)*i*1.3])}
  c.shadowBlur=0;c.strokeStyle=s?'#0fa3b8':'#1fd3e6';c.lineWidth=12-s*2;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()}
  c.shadowBlur=14+44*pw}
 limb([J.hip,J.neck],w+2,col);limb([J.hip,J.lk,J.lf],w,col);
 // head: rounded square with a small lightning antenna
 c.save();c.translate(...J.head);c.rotate(h.ang*D);const r=27*HS*.92;
 c.fillStyle=col;c.beginPath();c.moveTo(-f*2,-r+3);c.lineTo(-f*10,-r-17);c.lineTo(-f*1,-r-13);c.lineTo(-f*6,-r-32);c.lineTo(f*9,-r-9);c.lineTo(f*2,-r-11);c.lineTo(f*8,-r+3);c.fill();
 c.beginPath();c.roundRect(-r,-r,r*2,r*2,r*.62);c.fill();c.shadowBlur=0;
 if(!ghost){const e=EYES.filter(q=>q[0]<=t).pop(),since=t-e[0];let m=e[1];if((m==='open'||m==='angry')&&t%2.7<.1)m='closed';
  c.fillStyle='#1c1a2b';c.strokeStyle='#1c1a2b';c.lineWidth=5;const pop=m==='wide'?1+.35*clamp(1-since*4):1;
  for(const s of[-1,1]){const ex=f*7+s*11,ey=1;c.beginPath();
   if(m==='closed'){c.arc(ex,ey-2,6,.2,Math.PI-.2);c.stroke()}else if(m==='happy'){c.arc(ex,ey+4,7,Math.PI+.1,-.1);c.stroke()}
   else if(m==='wide'){c.ellipse(ex,ey,6.5*pop,10*pop,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(ex+2,ey-4,2.4,0,7);c.fill();c.fillStyle='#1c1a2b'}
   else{c.ellipse(ex,ey,5.5,8.5,0,0,7);c.fill();if(m==='angry'){c.fillStyle=col;c.beginPath();const i=s*f;c.moveTo(ex-10,ey-12);c.lineTo(ex+10,ey-12);c.lineTo(ex+10,ey-(s>0?9:1));c.lineTo(ex-10,ey-(s>0?1:9));c.fill();c.fillStyle='#1c1a2b'}
    if(m==='tired'){c.fillStyle=col;c.fillRect(ex-9,ey-12,18,12);c.fillStyle='#1c1a2b';c.fillRect(ex-7,ey-1,14,3.5)}}}}
 c.restore();
 if(!ghost){c.shadowColor=`rgba(255,200,60,${clamp(pw*.8)})`;c.shadowBlur=10}
 c.strokeStyle='#1fd3e6';c.shadowBlur=0;if(!ghost){c.lineWidth=13;c.beginPath();c.moveTo(J.neck[0]-9,J.neck[1]+4);c.lineTo(J.neck[0]+9,J.neck[1]+4);c.stroke()}
 limb([J.sh,J.ae,J.ah],w,col);
 c.restore()}
// ---------- glitch ----------
const hitAmt=t=>HITS.reduce((m,h)=>Math.max(m,t>=h?clamp(1-(t-h)/.28):0),0);
function drawGlitch(c,t){if(t<9.9||t>=41.52)return;const x=K(GX,t),hv=K(GY,t),s=K(GS,t),hit=hitAmt(t),el=t>39?1:0,fr=Math.floor(t*14);
 const vy=(K(GY,t+.02)-K(GY,t-.02))/.04,land=[10.7,27.9].reduce((m,l)=>Math.max(m,t>=l?Math.exp(-(t-l)*7)*Math.cos((t-l)*22):0),0);
 const st=1+clamp(Math.abs(vy)/4500,0,.3)-land*.35-hit*.12+Math.sin(t*4)*.03,R=122*s,rx=R*(2-st),ry=R*st,cy=G-ry*.86-hv,cell=Math.max(12,R/8.5);
 const jx=(rnd(fr)-.5)*(8+el*26),X=x+jx;
 // arms
 const lx=X-rx*.7,arm=(tx,ty,sd)=>{const n=16;for(let i=0;i<=n;i++){const k=i/n,ax=lerp(lx,tx,k),ay=lerp(cy,ty,k)-Math.sin(k*Math.PI)*70+Math.sin(k*9+t*12+sd)*10,z=lerp(cell*2.2,cell*1.5,k);
   c.fillStyle=i%5===4?(i%2?'#ff2e88':'#22e6ff'):'#0b0714';c.fillRect(ax-z/2+(rnd(fr+i*7+sd)-.5)*10,ay-z/2,z,z)}};
 for(const q of TENT)if(t>q.a&&t<q.e){const k=t<q.h?E.i((t-q.a)/(q.h-q.a)):1-E.io((t-q.h)/(q.e-q.h)),sx=X+(q.x>X?rx*.6:-rx*.6);
   const n=18;for(let i=0;i<=n;i++){const u=i/n*k,ax=lerp(sx,q.x,u),ay=lerp(cy,q.y,u)-Math.sin(u*Math.PI)*(220*(q.y>800)),z=cell*(1.8+(i===n?1.8:0));c.fillStyle=i%5===3?'#ff2e88':'#0b0714';c.fillRect(ax-z/2+(rnd(fr+i*3)-.5)*8,ay-z/2,z,z)}}
 if(t>34.4&&t<38.2){const h=hero(t),k=E.o(clamp((t-34.4)/.18)),n=20;const tx=lerp(X+rx*.6,h.J.rf[0],k),ty=lerp(cy,h.J.rf[1]-8,k);for(let i=0;i<=n;i++){const u=i/n,z=cell*1.25;c.fillStyle=i%5===3?'#22e6ff':'#0b0714';c.fillRect(lerp(X+rx*.6,tx,u)-z/2,lerp(cy,ty,u)-z/2+Math.sin(u*Math.PI)*30+Math.sin(u*14+t*25)*6,z,z)}}
 // body, drawn as three offset pixel layers
 const body=(ox,oy,col,g)=>{c.fillStyle=col;c.beginPath();for(let gy=-ry*1.25;gy<ry;gy+=cell)for(let gx=-rx*1.3;gx<rx*1.3;gx+=cell){const a=Math.atan2(gy,gx),rr=Math.hypot(gx/rx,gy/ry),sp=.86+.1*Math.sin(a*7+t*5)+.16*rnd(Math.round(a*9)+fr*17)*(gy<0?1:.35);
   if(rr<sp+g&&gy<ry*.86)c.rect(X+gx+ox,cy+gy+oy,cell+.6,cell+.6)}c.fill()};
 const o=5+s*3+hit*16+el*10;body(-o,0,'#ff2e88',.02);body(o,2,'#22e6ff',.02);body(0,0,hit>.6?'#ffffff':el?mix([11,7,20],[255,226,120],(.35+(t-39)/3)*(.75+.35*Math.sin(t*12))):'#0b0714',0);
 for(let i=0;i<9;i++){const q=rnd(i*31+fr);c.fillStyle=['#ff2e88','#22e6ff','#5b3bff'][i%3];c.fillRect(X+(rnd(i+fr*3)-.5)*rx*1.5,cy+(q-.4)*ry*1.1,cell*(1+3*rnd(i*5+fr)),cell*.35)}
 // face
 const h=hero(t),look=clamp((h.x-X)/300,-1,1),m=K(MOUTH,t),fx=X+look*rx*.2,ey=cy-ry*.28,ew=rx*.2,stun=t>19.05&&t<21,grin=t>15&&t<15.5;
 for(const sd of[-1,1]){const exx=fx+sd*rx*.34;c.fillStyle='#fff';c.strokeStyle='#fff';if(stun){c.lineWidth=cell*.6;c.beginPath();c.moveTo(exx-ew*.6,ey-ew*.6);c.lineTo(exx+ew*.6,ey+ew*.6);c.moveTo(exx+ew*.6,ey-ew*.6);c.lineTo(exx-ew*.6,ey+ew*.6);c.stroke();continue}
  c.beginPath();const sl=t>37.9?-.1:.45;c.moveTo(exx-ew,ey-ew*(sd>0?.1-sl*.2:.7+sl*.3));c.lineTo(exx+ew,ey-ew*(sd>0?.7+sl*.3:.1-sl*.2));c.lineTo(exx+ew*.8,ey+ew*.75);c.lineTo(exx-ew*.8,ey+ew*.75);c.fill();c.fillStyle='#ff1f5a';const pu=ew*(t>37.9?.22:.42);c.fillRect(exx-pu/2+look*ew*.4,ey-pu/2+ew*.15,pu,pu)}
 const mw=rx*(.5+.12*m),mh=ry*(.07+.55*m),my=cy+ry*.12;c.fillStyle=el?'#fff6c8':'#5c0d3a';c.beginPath();const n=7;c.moveTo(fx-mw,my);for(let i=0;i<=n;i++)c.lineTo(fx-mw+2*mw*i/n,my+(i%2?1:0)*4);for(let i=n;i>=0;i--)c.lineTo(fx-mw*.85+1.7*mw*i/n,my+mh*(i===0||i===n?.6:1));c.fill();
 c.fillStyle='#fff';for(let i=0;i<n;i++){const a=fx-mw+2*mw*i/n,b=2*mw/n,th=Math.min(mh*.45,b*.9);c.beginPath();c.moveTo(a,my);c.lineTo(a+b,my);c.lineTo(a+b/2,my+th);c.fill()}
 return{x:X,y:cy,fx,my:my+mh*.5,rx,ry}}
const gpos=t=>{const s=K(GS,t),ry=122*s;return[K(GX,t),G-ry*.86-K(GY,t),ry]};
// ---------- props ----------
function glyph(c,n,s,t){c.save();c.scale(s/100,s/100);c.fillStyle='#fff';c.strokeStyle='#fff';c.lineWidth=7;c.lineJoin=c.lineCap='round';
 if(n==='mail'){c.beginPath();c.roundRect(-30,-21,60,42,6);c.stroke();c.beginPath();c.moveTo(-28,-17);c.lineTo(0,6);c.lineTo(28,-17);c.stroke()}
 if(n==='map'){c.beginPath();c.arc(0,-8,21,Math.PI*.85,Math.PI*.15);c.lineTo(0,34);c.closePath();c.fill();c.fillStyle='#1f9d63';c.beginPath();c.arc(0,-8,8,0,7);c.fill()}
 if(n==='sun'){c.fillStyle='#ffe066';c.beginPath();c.arc(8,-8,18,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(-14,12,14,0,7);c.arc(6,6,17,0,7);c.arc(22,14,12,0,7);c.rect(-14,12,36,14);c.fill()}
 if(n==='game'){c.beginPath();c.roundRect(-34,-18,68,38,19);c.fill();c.fillStyle='#7a3df0';c.fillRect(-23,-3,16,6);c.fillRect(-18,-8,6,16);c.beginPath();c.arc(14,5,4.5,0,7);c.arc(23,-4,4.5,0,7);c.fill()}
 if(n==='music'){c.beginPath();c.ellipse(-16,22,11,8.5,-.3,0,7);c.ellipse(18,15,11,8.5,-.3,0,7);c.fill();c.lineWidth=6;c.beginPath();c.moveTo(-8,20);c.lineTo(-8,-22);c.lineTo(26,-29);c.lineTo(26,13);c.stroke();c.lineWidth=12;c.beginPath();c.moveTo(-6,-18);c.lineTo(24,-24);c.stroke()}
 if(n==='camera'){const o=t>17.3&&t<19.5||t>47.6&&t<48.8;c.beginPath();c.roundRect(-34,-20,68,46,9);c.fill();c.fillRect(-12,-28,24,12);c.fillStyle='#2b3350';c.beginPath();c.arc(0,3,17,0,7);c.fill();c.fillStyle=o?'#7ff3ff':'#6d7bb0';c.beginPath();c.arc(0,3,10,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(-4,-1,3,0,7);c.fill()}
 c.restore()}
const ICOL={mail:['#4aa8ff','#2362ee'],map:['#4fe39a','#1f9d63'],sun:['#6fc9ff','#3b7de8'],game:['#b277ff','#7a3df0'],music:['#ff6f91','#e9305f'],camera:['#8b97bd','#4a5478']};
function icon(c,n,x,y,s,t,dead=0,rot=0){c.save();c.translate(x,y);c.rotate(rot);const g=c.createLinearGradient(0,-s/2,0,s/2);const[a,b]=dead?['#4a4a58','#2f2f3a']:ICOL[n];g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.roundRect(-s/2,-s/2+8,s,s,s*.24);c.fill();c.fillStyle=g;c.beginPath();c.roundRect(-s/2,-s/2,s,s,s*.24);c.fill();c.fillStyle='rgba(255,255,255,.14)';c.beginPath();c.roundRect(-s/2+5,-s/2+5,s-10,s*.4,s*.2);c.fill();glyph(c,n,s,t);c.restore()}
const txt=(c,s,x,y,z,col='#fff',al='center',w=800)=>{c.font=`${z}px M${w}`;c.textAlign=al;c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y)};
function wallpaper(c,t,cx){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1b1147');g.addColorStop(.45,'#5a2a86');g.addColorStop(.75,'#e0567f');g.addColorStop(1,'#ffb06b');c.fillStyle=g;c.fillRect(-60,-60,W+120,H+120);
 if(V){const u=c.createLinearGradient(0,-900,0,0);u.addColorStop(0,'#090522');u.addColorStop(1,'#1b1147');c.fillStyle=u;c.fillRect(-60,-1400,W+120,1402);for(let i=0;i<110;i++){c.fillStyle=`rgba(255,255,255,${.2+.45*Math.abs(Math.sin(t*1.1+i*2))})`;const z=1+rnd(i+500)*2.6;c.fillRect(rnd(i+600)*W,-rnd(i+700)*1000,z,z)}}
 for(let i=0;i<70;i++){c.fillStyle=`rgba(255,255,255,${.25+.45*Math.abs(Math.sin(t*1.3+i))})`;const z=1+rnd(i)*2.4;c.fillRect(rnd(i+90)*W,rnd(i+200)*520,z,z)}
 const p=(cx-960);c.fillStyle='#ffd9a0';c.beginPath();c.arc(1190+p*.25,505,72,0,7);c.fill();
 [['#8a3a86',.2,650,90],['#5b2a78',.12,730,80],['#35195a',.05,810,60]].forEach(([col,k,y,a],n)=>{c.fillStyle=col;c.beginPath();c.moveTo(-60,H);for(let x=-60;x<=W+60;x+=30){const u=(x-p*k)/200+n*3;c.lineTo(x,y+Math.sin(u)*a*.6+Math.sin(u*2.3+n)*a*.4)}c.lineTo(W+60,H);c.fill()})}
function status(c,t){const b=Math.round(K(BAT,t));txt(c,t<43?'11:59':'12:00',90,58,38,'#fff','left',800);
 for(let i=0;i<4;i++){c.fillStyle=`rgba(255,255,255,${i<3?1:.35})`;c.beginPath();c.roundRect(1500+i*13,70-(10+i*7),9,10+i*7,3);c.fill()}
 const x=1690,y=58,w=130,h=54,sh=t>8.4&&t<9.9?Math.sin(t*70)*5:0;c.save();c.translate(x+sh,y);c.lineWidth=5;c.strokeStyle='#fff';c.beginPath();c.roundRect(-w/2,-h/2,w,h,15);c.stroke();c.fillStyle='#fff';c.beginPath();c.roundRect(w/2+6,-10,8,20,4);c.fill();
 const low=b<=20,blink=low&&t%.8<.4&&(t>27||t<4);c.fillStyle=low?(blink?'#ff8a94':'#ff3347'):'#3ee07a';c.beginPath();c.roundRect(-w/2+7,-h/2+7,Math.max(12,(w-14)*b/100),h-14,9);c.fill();
 if(t>9.9&&t<42.6){c.strokeStyle='#0b0714';c.lineWidth=5;c.beginPath();c.moveTo(-50,-h/2-4);c.lineTo(-38,-10);c.lineTo(-48,4);c.lineTo(-34,h/2+4);c.moveTo(44,-h/2-4);c.lineTo(52,-6);c.lineTo(42,8);c.lineTo(50,h/2+4);c.stroke()}
 if(t>8.7&&t<9.95){const k=clamp((t-8.7)*5);c.fillStyle='#0b0714';c.beginPath();c.roundRect(-w/2+7,-h/2+7,(w-14)*k,h-14,9);c.fill();if(t>9.1&&!(t>9.45&&t<9.55)){c.fillStyle='#ff1f5a';c.fillRect(-26,-8,15,12);c.fillRect(11,-8,15,12)}}
 else txt(c,b+'%',4,2,28);
 if(t>42.6){c.fillStyle='#fff';c.save();c.translate(-88,0);c.scale(1.5,1.5);c.beginPath();c.moveTo(4,-16);c.lineTo(-9,3);c.lineTo(-1,3);c.lineTo(-4,16);c.lineTo(9,-3);c.lineTo(1,-3);c.fill();c.restore()}
 c.restore()}
function popup(c,t){if(t<4.2||t>7.9)return;let x=250,y=K([[4.2,-100],[4.6,775,'q']],t),r=0,sq=t>4.6?Math.exp(-(t-4.6)*9)*.25:0;if(t>6.92){const u=t-6.92;x-=u*1300;y-=u*900-u*u*1100;r=-u*9}
 c.save();c.translate(x,y+125);c.rotate(r);c.scale(1+sq,1-sq);c.translate(0,-125);c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=24;c.fillStyle='#f5f4fa';c.beginPath();c.roundRect(-165,-125,330,250,34);c.fill();c.shadowBlur=0;txt(c,'Low Battery',0,-72,38,'#1c1a2b','center',900);txt(c,'4% remaining',0,-20,27,'#6a6880','center',600);c.fillStyle='#ff3347';c.beginPath();c.roundRect(-125,28,250,68,34);c.fill();txt(c,'OK',0,63,32);c.restore()}
// ---------- particles ----------
function burst(c,t,t0,x,y,n,cols,sp,life,sz,grav=900,sd=1){const u=t-t0;if(u<0||u>life)return;for(let i=0;i<n;i++){const a=rnd(i*3.1+t0+sd)*6.283,v=sp*(.3+.7*rnd(i*7.7+t0)),k=1-u/life,z=sz*(.4+.6*rnd(i+t0))*k;c.fillStyle=cols[i%cols.length];c.fillRect(x+Math.cos(a)*v*u-z/2,y+Math.sin(a)*v*u+grav*u*u/2-z/2,z,z)}}
function star(c,t,t0,x,y,s){const u=(t-t0)/.2;if(u<0||u>1)return;c.save();c.translate(x,y);c.rotate(t0*7);c.globalAlpha=1-u*u;for(const[k,col]of[[1,'#fff'],[.62,'#ffd63c']]){c.fillStyle=col;c.beginPath();for(let i=0;i<16;i++){const r=(i%2?.35:1)*s*k*(.6+.6*E.o(u))*(1+.3*rnd(i+t0)),a=i/16*6.283;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.fill()}c.restore()}
function ring(c,t,t0,x,y,r,d=.45,col='255,255,255',flat=1){const u=(t-t0)/d;if(u<0||u>1)return;c.strokeStyle=`rgba(${col},${1-u})`;c.lineWidth=16*(1-u)+2;c.beginPath();c.ellipse(x,y,r*E.o(u),r*E.o(u)*flat,0,0,7);c.stroke()}
function dust(c,t,t0,x,n=8){const u=t-t0;if(u<0||u>.55)return;for(let i=0;i<n;i++){const s=i%2?1:-1,d=E.o(u/.55)*(60+90*rnd(i+t0));c.fillStyle=`rgba(255,235,220,${.55*(1-u/.55)})`;c.beginPath();c.arc(x+s*d,G-6-rnd(i*3+t0)*30*u*2,(8+14*rnd(i+5))*(.5+u),0,7);c.fill()}}
function bolt(c,x1,y1,x2,y2,sd,w){const n=9,pts=[];for(let i=0;i<=n;i++){const k=i/n,j=(i&&i<n)?70:0;pts.push([lerp(x1,x2,k)+(rnd(sd+i)-.5)*j,lerp(y1,y2,k)+(rnd(sd+i*3+9)-.5)*j])}for(const[z,col]of[[w*3,'rgba(90,240,255,.35)'],[w,'#fff']]){c.strokeStyle=col;c.lineWidth=z;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.stroke()}}
// ---------- cable ----------
function cable(c,t){if(t<31.5||t>46.4)return;let x,y,r;const h=hero(t);if(t<33.5){x=K([[31.5,2080],[32.2,1790,'o'],[33.5,1790]],t);y=G-26;r=0}else if(t<38.95){x=h.J.ah[0];y=h.J.ah[1];r=0;const k=clamp((t-33.5)*5);x=lerp(1790,x,k);y=lerp(G-26,y,k)}else if(t<41.5){[x,y]=gpos(t);x+=95;y+=95}else{const k=E.o(clamp((t-41.5)/1));x=lerp(860,2140,E.io(clamp((t-41.5)/1.6)));y=lerp(600,G-30,k)}
 const lit=t>39&&t<41.5;c.lineCap='round';c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=20;const path=o=>{c.beginPath();c.moveTo(2200,G-60+o);c.bezierCurveTo(1980,G+30+o,lerp(x,1900,.6),(t>34.7&&t<38?lerp(y,G-60,.5):G+10)+o,x+44,y+o);c.stroke()};path(8);c.strokeStyle='#eef1ff';c.lineWidth=16;path(0);if(lit){c.strokeStyle='#5af0ff';c.lineWidth=8;c.setLineDash([40,60]);c.lineDashOffset=t*900;path(0);c.setLineDash([])}
 c.save();c.translate(x,y);c.shadowColor='#5af0ff';c.shadowBlur=t<34?34+14*Math.sin(t*9):lit?50:18;c.fillStyle='#fff';c.beginPath();c.roundRect(-14,-19,64,38,11);c.fill();c.shadowBlur=0;c.fillStyle='#aab4d4';c.beginPath();c.roundRect(-38,-12,26,24,5);c.fill();c.fillStyle='#19b8d6';c.beginPath();c.moveTo(22,-12);c.lineTo(8,3);c.lineTo(16,3);c.lineTo(13,13);c.lineTo(28,-3);c.lineTo(19,-3);c.fill();c.restore()}
// ---------- frame ----------
function draw(c,t){c.setTransform(1,0,0,1,0,0);
 if(t>=53){return title(c,t)}
 const[a,b,k0]=(()=>{const Q=V?CAMV:CAM,i=Q.findIndex(q=>q[0]>t),b=Q[i<0?Q.length-1:i],a=Q[Math.max(0,(i<0?Q.length:i)-1)];return[a,b,b===a?0:E[b[4]||'io'](clamp((t-a[0])/(b[0]-a[0])))]})();
 let cx=lerp(a[1],b[1],k0),cy=lerp(a[2],b[2],k0),z=lerp(a[3],b[3],k0),sx=0,sy=0;
 for(const[s,m]of SHAKE)if(t>=s&&t<s+.6){const d=m*Math.exp(-(t-s)*7);sx+=Math.sin((t-s)*75+s)*d;sy+=Math.cos((t-s)*91+s)*d}
 cx=clamp(cx,SW/2/z,W-SW/2/z);if(!V)cy=clamp(cy,H/2/z,H-H/2/z);const M=()=>c.setTransform(z,0,0,z,SW/2-cx*z+sx,SH/2-cy*z+sy);
 c.fillStyle='#120a24';c.fillRect(0,0,SW,SH);M();wallpaper(c,t,cx);
 // dock = floor
 c.fillStyle='#1d1238';c.fillRect(-60,G,W+120,260);c.fillStyle='#7d5bd6';c.fillRect(-60,G,W+120,6);c.fillStyle='rgba(125,91,214,.22)';for(let i=0;i<34;i++)c.fillRect(i*60-20,G+30+(i%2)*22,34,8);
 if(V){const u=c.createLinearGradient(0,G+200,0,G+700);u.addColorStop(0,'#1d1238');u.addColorStop(1,'#0b0618');c.fillStyle=u;c.fillRect(-60,G+200,W+120,1400);for(let r=1;r<9;r++){c.fillStyle=`rgba(125,91,214,${.2-r*.02})`;for(let i=0;i<34;i++)c.fillRect(i*60-20,G+30+r*62+(i%2)*22,34,8)}}
 const eg=clamp((t-42)/2.6);
 c.save();if(V)c.globalAlpha=clamp((1.55-z)/.2); // close-ups: keep the sky clear for the battery
 ICONS.forEach(([n,x],i)=>{let s=140,y=330+Math.sin(t*1.2+i*1.7)*7,r=0,xx=x;const e=EAT[i];if(t>e-.3&&t<e){const k=E.q((t-e+.3)/.3);s*=1-.55*k;r=k*2;xx+=Math.sin(t*90)*8*k}if(t>=e){const bk=43.2+i*.28;if(t<bk)return;s*=E.b(clamp((t-bk)/.4));if(s<14)return}icon(c,n,xx,y,s,t,0,r)});
 c.restore();
 // ground icons
 const cj=t>16.25&&t<16.9?Math.sin((t-16.25)*50)*.12*Math.exp(-(t-16.25)*6):0;icon(c,'camera',680,G-86,172,t,t>27.6&&t<42.8,cj);
 const mb=t>21.9&&t<24.2?Math.abs(Math.cos((t-21.9)*Math.PI*2))*14:0;icon(c,'music',1690,G-86,172+mb,t,t>27.6&&t<42.8);
 c.save();if(V)c.globalAlpha=1-hudAlpha(t);status(c,t);c.restore();popup(c,t);
 // night/dim overlay under the characters
 const dk=K(DARK,t);c.save();c.setTransform(1,0,0,1,0,0);c.fillStyle=`rgba(8,3,24,${dk*.85})`;c.fillRect(0,0,SW,SH);c.restore();
 // shadows
 {const h=hero(t),hh=K(HH,t);c.fillStyle=`rgba(0,0,0,${.35/(1+hh/120)})`;c.beginPath();c.ellipse(h.x,G+4,62,9,0,0,7);c.fill()}
 // music shockwaves
 for(const q of[21.95,22.45,22.95,23.45]){const u=(t-q)/.24;if(u>0&&u<1.15){const x=lerp(1600,K(GX,q+.2)+90,clamp(u));c.lineCap='round';for(let i=0;i<4;i++){c.strokeStyle=['#ff6f91','#ffd63c','#22e6ff','#fff'][i];c.lineWidth=12-i*2;c.beginPath();c.arc(x+i*34+130,G-130,170-i*18,Math.PI*.78,Math.PI*1.22);c.stroke()}}}
 const front=t>41.45||t<38.2;
 if(front)drawGlitch(c,t);
 // speed ghosts
 const v=Math.abs(K(HX,t+.02)-K(HX,t-.02))/.04;if(v>650)for(let i=4;i>0;i--)drawHero(c,t-i*.03,.1);
 if(t>38.1)cable(c,t);
 drawHero(c,t);if(!front){drawGlitch(c,t);if(t>39){cable(c,t);}drawHero(c,t)}
 if(t<=38.1)cable(c,t);
 // floating marks
 const h=hero(t),hd=h.J.head;if(t<4.5||t>50)for(let i=0;i<3;i++){const u=((t*.45+i/3)%1);c.save();c.globalAlpha=Math.sin(u*Math.PI);txt(c,'z',hd[0]-20-u*70+Math.sin(u*6)*10,hd[1]-55-u*100,24+u*26,'#fff','center',900);c.restore()}
 for(const[q,s]of[[4.65,'!'],[5.85,'?'],[8.35,'!'],[10.75,'!!'],[17.6,'idea'],[32.1,'!'],[37.3,'idea']]){const u=t-q;if(u>0&&u<.75){const k=E.b(clamp(u/.18))*clamp((.75-u)*8);if(s==='idea'){c.save();c.translate(hd[0],hd[1]-105);c.scale(k,k);c.shadowColor='#ffe066';c.shadowBlur=40;c.fillStyle='#ffe066';c.beginPath();c.arc(0,0,22,0,7);c.fill();c.shadowBlur=0;c.fillStyle='#dfe3f5';c.fillRect(-10,19,20,14);c.restore()}else{c.lineWidth=12;c.strokeStyle='#1c1a2b';c.font=`${Math.max(1,72*k)}px M900`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.strokeText(s,hd[0],hd[1]-95);c.fillStyle=s==='?'?'#fff':'#ff4d5e';c.fillText(s,hd[0],hd[1]-95)}}}
 // hits
 const GC=['#ff2e88','#22e6ff','#0b0714','#5b3bff'];
 star(c,t,6.92,395,765,110);star(c,t,14.02,1300,765,110);star(c,t,14.32,1310,765,120);star(c,t,14.64,1325,770,165);star(c,t,15.62,1240,765,190);star(c,t,16.25,790,740,150);
 for(const q of[14.02,14.32,14.64])burst(c,t,q,1330,770,16,GC,700,.6,22);
 [22.15,22.65,23.15,23.65].forEach((q,i)=>{const x=K(GX,q)+90;star(c,t,q,x,790,130);burst(c,t,q,x,780,22,GC,800,.7,24)});
 burst(c,t,4.6,250,890,14,['#fff','#ff3347'],420,.5,14);burst(c,t,9.9,1690,60,40,[...GC,'#fff'],700,.9,18);burst(c,t,19.02,960,770,46,GC,1000,.9,30);
 EAT.forEach((q,i)=>burst(c,t,q,ICONS[i][1],330,26,[...ICOL[ICONS[i][0]],'#fff'],620,.8,26));
 ring(c,t,10.7,1420,G,420,.5,'255,255,255',.16);ring(c,t,27.9,800,G,800,.6,'255,255,255',.16);ring(c,t,30.2,1480,G,300,.4,'255,255,255',.2);ring(c,t,31.1,1245,G,300,.4,'255,255,255',.2);
 for(const q of[11.2,11.45,11.7,28.7,28.95,29.2]){const[x,y,r]=gpos(q);ring(c,t,q,x,y,r*5,.55,'255,80,150')}
 for(const[q,x]of[[5,590],[10.7,1420],[12.75,510],[13.95,1190],[16.6,840],[18.5,560],[21.5,1490],[27.9,800],[30.35,1240],[31.35,1520],[42.4,1480],[44.1,1500],[44.6,1500]])dust(c,t,q,x,q===27.9?20:8);
 // plugged in: lightning
 if(t>39&&t<41.5){const[x,y,r]=gpos(t),f=Math.floor(t*20),n=2+Math.floor((t-39)*3);for(let i=0;i<n;i++){const a=rnd(f*7+i*3)*6.283,d=r*(1.5+rnd(f+i)*1.6);bolt(c,x+Math.cos(a)*r*.4,y+Math.sin(a)*r*.4,x+Math.cos(a)*d,Math.min(G,y+Math.sin(a)*d),f*31+i*50,5)}}
 // explosion turns into charge that flows to the battery
 if(t>41.5&&t<45.6){ring(c,t,41.5,860,600,1300,.7,'160,255,200');ring(c,t,41.6,860,600,900,.7,'255,255,255');for(let i=0;i<150;i++){const a=rnd(i*3)*6.283,d=250+650*rnd(i*5),u=t-41.5,px=860+Math.cos(a)*d*E.o(clamp(u/.8)),py=Math.min(G-8,600+Math.sin(a)*d*.8*E.o(clamp(u/.8))),s0=.7+rnd(i*9)*1.8,k=E.i(clamp((u-s0)/.8));if(k>=1)continue;const zt=(8+13*rnd(i))*(1-.5*k),x=lerp(px,1690,k),y=lerp(py,58,k)+Math.sin(t*4+i)*8*(1-k);c.fillStyle=i%4?'#5dffa0':'#d8ffe6';c.fillRect(x-zt/2,y-zt/2,zt,zt);if(k>0){c.strokeStyle='rgba(93,255,160,.4)';c.lineWidth=4;c.beginPath();const k2=E.i(clamp((u-s0-.06)/.8));c.moveTo(x,y);c.lineTo(lerp(px,1690,k2),lerp(py,58,k2));c.stroke()}}}
 if(t>45.3)ring(c,t,45.3,1690,58,700,.8,'93,255,160');
 // stinger: one pixel of the glitch survived
 if(t>50.6){const k=E.o(clamp((t-50.9)/.5)),x=1592-k*22,y=G-24,f=Math.floor(t*10);const j=(rnd(f)-.5)*4;if(k>0){c.fillStyle='#ff2e88';c.fillRect(x-24+j,y-22,44,44);c.fillStyle='#22e6ff';c.fillRect(x-17,y-20+j,44,44);c.fillStyle='#0b0714';c.fillRect(x-21,y-21,44,44);if(!(t>51.6&&t<51.72)&&t>51.2){c.fillStyle='#fff';const an=t>52?6:0;c.fillRect(x-14,y-9+an/2,12,13-an);c.fillRect(x+4,y-9+an/2,12,13-an);if(t>52.1){c.fillRect(x-12,y+10,26,4)}}}}
 // screen-space: vignette, flashes, bars
 c.setTransform(1,0,0,1,0,0);const vg=c.createRadialGradient(SW/2,SH/2,V?620:520,SW/2,SH/2,V?1250:1150);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,`rgba(5,0,20,${.35+dk*.5})`);c.fillStyle=vg;c.fillRect(0,0,SW,SH);
 if(t>27&&t<39){c.fillStyle=`rgba(255,20,60,${.06+.06*Math.sin(t*6)})`;c.fillRect(0,0,SW,SH)}
 if(V)hud(c,t);
 let fl=0;for(const[q,d,m]of[[19.02,.55,1],[39,.4,.95],[41.5,.9,1],[48.4,.45,.9],[14.64,.1,.35],[15.62,.1,.4]])if(t>=q&&t<q+d)fl=Math.max(fl,m*(1-(t-q)/d));if(fl){c.fillStyle=`rgba(255,255,255,${fl})`;c.fillRect(0,0,SW,SH)}
 const bk=Math.max(1-t/.4,clamp((t-52.7)/.25));if(bk>0){c.fillStyle=`rgba(0,0,0,${bk})`;c.fillRect(0,0,SW,SH)}
}
const hudAlpha=t=>[[2.6,8.3],[10.9,42.3],[46.2,50.4]].reduce((k,[a,b])=>Math.max(k,clamp((t-a)*4)*clamp((b-t)*4)),0);
function hud(c,t){ // big battery for Shorts, shown whenever the real one is off screen
 const k=hudAlpha(t);if(!k)return;
 const b=Math.round(K(BAT,t)),low=b<=20,w=250,h=104,since=BAT.slice(1).reduce((m,q)=>q[2]==='h'&&t>=q[0]?t-q[0]:m,9),pop=1+.28*Math.exp(-since*6);
 c.save();c.globalAlpha=k;c.translate(SW/2,270);c.scale(pop,pop);c.fillStyle='rgba(8,3,24,.85)';c.beginPath();c.roundRect(-w/2,-h/2,w,h,30);c.fill();c.strokeStyle='#fff';c.lineWidth=9;c.stroke();c.fillStyle='#fff';c.beginPath();c.roundRect(w/2+11,-19,14,38,7);c.fill();
 c.fillStyle=low?(t>27&&t<42&&t%1<.5?'#ff8a94':'#ff3347'):'#3ee07a';c.beginPath();c.roundRect(-w/2+13,-h/2+13,Math.max(22,(w-26)*b/100),h-26,18);c.fill();txt(c,b+'%',8,3,56,'#fff','center',900);c.restore()}
function title(c,t){c.fillStyle='#0b0714';c.fillRect(0,0,SW,SH);const u=t-53.2;if(u<0)return;const gl=u<.35||(u>2&&u<2.15),k=E.b(clamp(u/.25)),f=Math.floor(t*30);c.save();c.translate(SW/2,SH/2-40);c.scale(k,k);
 const o=gl?26:5;for(const[d,col]of[[-o,'#ff2e88'],[o,'#22e6ff'],[0,'#ffd63c']])txt(c,'VOLT',d+(gl?(rnd(f+d)-.5)*30:0),0,300,col,'center',900);c.restore();
 if(u>.7){c.globalAlpha=clamp((u-.7)*4);txt(c,'EPISODE 1:  1%',SW/2,SH/2+165,56,'#fff');c.globalAlpha=1}
 if(u>1.5){c.globalAlpha=clamp((u-1.5)*4);txt(c,'TO BE CONTINUED',SW/2,SH/2+260,34,'#8d84b5','center',600);c.globalAlpha=1}
 if(t>56.5){c.fillStyle=`rgba(0,0,0,${(t-56.5)*2})`;c.fillRect(0,0,SW,SH)}}
module.exports={draw,W:SW,H:SH,DUR,hero};
