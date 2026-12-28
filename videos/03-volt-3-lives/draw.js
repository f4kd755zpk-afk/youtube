const R=require('../volt/rig'),{clamp,lerp,E,seg,K,rnd,POSES,G,PINK,CYAN,INK,mix,txt,otxt,scarf,makeHero,bit,burst,star,ring,dust,mark,heart,bolt}=R;
const V=!!process.env.VERT,SW=V?1080:1920,SH=V?1920:1080,DUR=63.5;
POSES.offer=[30,10,82,96,14,60,92,4,6,-88];POSES.flat=POSES.stand;POSES.crouch=[34,-10,40,90,-20,40,86,-16,60,-50];POSES.neck=[-6,14,70,165,30,140,12,6,-10,-16];POSES.point=[8,2,92,92,-40,50,16,6,-18,-24];POSES.ride=[10,2,120,130,-110,-95,60,-10,-10,-66];
const starts=[0,5.8,7.6,52.6],start=t=>starts.filter(s=>s<=t).pop();
// ---------- hero tracks ----------
const T={
X:[[0,528],[3.1,528],[4.7,1180,'l'],[5.2,1380,'l'],[5.8,960,'h'],[7.6,300,'h'],[9.4,300],[9.7,400,'q'],[11.2,1330,'l'],[11.8,1680,'l'],[13.15,2300,'l'],[13.5,2370,'o'],[15,1950,'h'],[16.35,1950],[16.8,2150,'l'],[17.6,2660,'l'],[18.05,2800],[19,1950,'h'],[19.7,1950],[20,2140,'l'],[20.8,2650,'l'],[21.75,2650],[22.1,2800,'l'],[22.65,2800],[23,3050,'l'],[23.95,3560,'l'],[25,4130,'l'],[25.5,4180,'o'],[25.8,4240],[27.1,5200,'l'],[27.5,5280,'o'],[30.85,5280],[31.15,5560,'l'],[31.35,5700,'l'],[31.75,6090,'l'],[32.45,5800,'l'],[33.05,5700,'l'],[33.2,5700],[33.6,5320,'l'],[34.45,5380],[34.55,5400],[35.05,5850,'l'],[39.35,5850],[40.6,5200,'l'],[42,5200],[43.1,5700,'l'],[44.8,5700],[45.5,5780],[47,5800],[51,5800],[52.2,6260,'l'],[52.6,528,'h'],[64,528]],
H:[[0,0],[2.2,0],[2.35,60,'o'],[2.5,0,'q'],[4.7,0],[5.2,500,'o'],[5.8,330,'h'],[7.6,1000,'h'],[8,0,'q'],[11.2,0],[11.5,210,'o'],[11.8,0,'q'],[14.2,0],[14.75,-900,'q'],[15,900,'h'],[15.35,0,'q'],[16.8,0],[17.2,330,'o'],[17.6,0,'q'],[19,900,'h'],[19.35,0,'q'],[20,0],[20.4,330,'o'],[20.8,0,'q'],[21.75,0],[21.95,260,'o'],[22.1,170,'q'],[22.65,170],[22.8,240,'o'],[23,0,'q'],[23.75,0],[24,200,'o'],[24.25,0,'q'],[30.9,0],[31.02,80,'o'],[31.15,0,'q'],[31.65,0],[32.05,380,'o'],[32.45,78,'q'],[33.2,78],[33.4,200,'o'],[33.6,0,'q'],[34.55,0],[34.8,230,'o'],[35.05,0,'q'],[39.35,300,'h'],[39.9,560,'o'],[40.6,0,'q'],[43.7,0],[43.9,110,'o'],[44.1,0,'q'],[44.3,90,'o'],[44.5,0,'q'],[51.8,0],[52.2,130,'o'],[52.6,0,'h'],[56.0,0],[56.15,50,'o'],[56.3,0,'q'],[64,0]],
R:[[0,0],[5.8,0],[7.6,900,'l'],[7.61,0,'h'],[30.85,0],[31.15,360,'l'],[31.16,0,'h'],[31.65,0],[32.35,-360,'l'],[32.36,0,'h'],[39.35,0],[40.5,-720,'l'],[40.51,0,'h'],[64,0]],
F:[[0,-1],[2.55,1,'h'],[31.8,-1,'h'],[33.2,1,'h'],[52.6,-1,'h'],[64,-1]],
SQ:[[0,1],[18.3,1],[18.34,.08,'l'],[18.9,.08],[18.99,1,'h'],[64,1]],
SC:[[0,1],[4.9,1],[5.2,.04],[5.8,1,'h'],[52.0,1],[52.3,.04],[52.6,1,'h'],[64,1]],
P:[[0,'sleep'],[2.15,'sleep'],[2.3,'alarmed','o'],[2.6,'neck'],[2.95,'neck'],[3.1,'run'],[4.6,'run'],[4.75,'air'],[5.2,'lunge'],[5.8,'alarmed','h'],[7.6,'air','h'],[7.95,'air'],[8.05,'crouch','o'],[8.4,'look'],[9.1,'stance'],[9.4,'stance'],[9.55,'run'],[11.15,'run'],[11.3,'air'],[11.7,'air'],[11.9,'run'],[13.3,'run'],[13.5,'stand'],[13.85,'stand'],[14.0,'alarmed','o'],[15,'air','h'],[15.3,'air'],[15.4,'crouch'],[15.8,'stand'],[16.2,'stance'],[16.4,'run'],[16.75,'run'],[16.9,'air'],[17.5,'air'],[17.65,'crouch'],[17.8,'walk'],[17.95,'cheer','b'],[19,'air','h'],[19.35,'crouch'],[19.6,'stance'],[19.75,'run'],[20,'run'],[20.1,'air'],[20.7,'air'],[20.85,'crouch'],[21.0,'stand'],[21.15,'look'],[21.7,'look'],[21.85,'air'],[22.1,'crouch'],[22.25,'fist','b'],[22.6,'fist'],[22.75,'air'],[23,'run'],[23.75,'run'],[23.9,'tuck'],[24.15,'air'],[24.3,'run'],[24.75,'run'],[24.9,'kickwind'],[25,'kick','o'],[25.3,'kick'],[25.5,'stance'],[25.75,'run'],[27.1,'run'],[27.35,'pull'],[27.6,'stand'],[28.2,'alarmed'],[28.9,'look'],[30.6,'look'],[30.8,'stance'],[30.9,'tuck'],[31.1,'tuck'],[31.2,'run'],[31.6,'run'],[31.8,'tuck'],[32.3,'tuck'],[32.5,'crouch'],[32.65,'walk'],[33.05,'walk'],[33.15,'look'],[33.3,'air'],[33.6,'crouch'],[33.8,'look'],[34.05,'fist','b'],[34.4,'point'],[34.6,'air'],[35,'air'],[35.1,'crouch'],[35.4,'look'],[36.3,'look'],[36.45,'air'],[36.8,'ride'],[38.0,'ride'],[38.15,'cheer'],[38.9,'cheer'],[39.1,'ride'],[39.4,'air'],[40.5,'tuck'],[40.65,'crouch'],[41,'look'],[42,'look'],[42.1,'walk'],[43,'walk'],[43.2,'reach','o'],[43.45,'reach'],[43.6,'crouch'],[43.8,'cheer','o'],[44.05,'crouch'],[44.25,'cheer','o'],[44.6,'stand'],[44.85,'walk'],[45.45,'walk'],[45.6,'stance'],[45.8,'windup'],[46.6,'windup'],[47.1,'stand'],[47.5,'offer'],[49.0,'offer'],[49.3,'stand'],[49.6,'fist','b'],[50.7,'fist'],[51.05,'run'],[51.8,'run'],[52,'air'],[52.6,'sleep','h'],[55.95,'sleep'],[56.1,'alarmed','o'],[56.4,'shock'],[64,'shock']],
EY:[[0,'closed'],[2.2,'wide'],[2.95,'angry'],[5.8,'wide'],[8.4,'open'],[9,'angry'],[13.5,'happy'],[13.85,'wide'],[15.8,'open'],[16.2,'angry'],[17.7,'happy'],[18.25,'wide'],[18.34,'x'],[19,'angry'],[21,'open'],[21.45,'wide'],[21.8,'angry'],[22.2,'happy'],[22.7,'angry'],[25.3,'happy'],[25.7,'angry'],[27.7,'open'],[28.2,'wide'],[30.7,'angry'],[32.5,'happy'],[33,'wide'],[33.9,'open'],[34.0,'happy'],[34.5,'angry'],[35.3,'wide'],[36.5,'angry'],[38.05,'happy'],[39.3,'wide'],[40.9,'open'],[42.9,'happy'],[44.7,'open'],[45.6,'angry'],[46.7,'open'],[47.6,'happy'],[51,'open'],[52.6,'closed'],[56,'wide']]};
POSES.reach=[-6,-18,160,166,130,150,12,6,-10,-16];POSES.shock=[-16,-16,60,110,-50,-70,98,82,132,24];
// ---------- boss snake: axis-aligned path walked by the head, body follows by distance ----------
const SP=[[27.6,5700,-2400],[29.1,5700,520],[30.6,5700,520],[30.85,5350,520],[31.1,5350,45],[32.2,6250,45],[32.65,6250,520],[33.1,5700,520],[33.35,5700,105],[34.4,5700,105],[34.5,5700,45],[34.85,5400,45],[35.35,5400,505],[36.0,6000,505],[36.5,6000,45],[37.1,5400,45],[37.5,5400,505],[38.0,6000,505],[38.35,6000,45],[38.75,5400,45],[39.05,5400,505],[39.45,6000,505],[42,6000,505]];
const SL=[0];for(let i=1;i<SP.length;i++)SL.push(SL[i-1]+Math.abs(SP[i][1]-SP[i-1][1])+Math.abs(SP[i][2]-SP[i-1][2]));
const sAt=t=>{let i=SP.findIndex(p=>p[0]>t);if(i<0)return SL[SL.length-1];if(i===0)return 0;return lerp(SL[i-1],SL[i],(t-SP[i-1][0])/(SP[i][0]-SP[i-1][0]))};
const pAt=s=>{if(s<=0)return[5700,-2400+s];let i=SL.findIndex(q=>q>=s);if(i<=0)i=i<0?SL.length-1:1;const k=(s-SL[i-1])/(SL[i]-SL[i-1]||1);return[lerp(SP[i-1][1],SP[i][1],k),lerp(SP[i-1][2],SP[i][2],k)]};
const nSeg=t=>t<33.35?34:30,gapS=t=>K([[0,66],[39.2,66],[39.45,70.3,'q']],t),tail=t=>pAt(sAt(t)-(nSeg(t)-1)*gapS(t));
const place=(t,x,h)=>{if(t<36.35||t>=39.35)return[x,h];const[a,b]=tail(t),k=E.io(clamp((t-36.35)/.4));return[lerp(x,a,k),lerp(h,b+34,k)+Math.sin(k*Math.PI)*120]};
{const[a,b]=tail(39.349);const i=T.X.findIndex(q=>q[0]===39.35);T.X[i]=[39.35,a,'h'];const j=T.H.findIndex(q=>q[0]===39.35);T.H[j]=[39.35,b+34,'h']}
const {hero,draw:drawHero}=makeHero(T,{start,place,scarf:t=>t<2.12||t>=43.35});
// ---------- Bit ----------
const BX=[[0,1000],[1.2,640,'l'],[1.75,625],[2.12,720,'q'],[2.3,800,'o'],[3,800],[3.9,1220,'l'],[4.35,1380,'l'],[7.6,760,'h'],[9.4,760],[9.6,900,'q'],[12.6,2640,'l'],[13.1,2640],[14.8,2700],[15.2,3000],[22,3300],[23.1,3560],[25.35,4620,'l'],[25.6,4700,'o'],[25.95,4700],[27.2,5700,'l'],[42,5880],[45.5,5880],[45.8,5930],[47.8,5930],[48.2,5915],[51,5915],[52.1,6260,'l'],[52.6,470,'h'],[64,470]];
const BH=[[0,0],[3.9,0],[4.2,600,'o'],[4.35,570,'l'],[7.6,0,'h'],[25.35,0],[25.5,120,'o'],[25.6,0,'q'],[27.2,0],[27.6,520,'o'],[41.9,505,'h'],[42.4,0,'bo'],[48.3,0],[48.45,90,'o'],[48.6,0,'q'],[48.75,70,'o'],[48.9,0,'q'],[51.8,0],[52.1,130,'o'],[52.6,40,'h'],[55.95,40],[56.1,80,'o'],[56.25,40,'q'],[64,40]];
const BS=[[0,46],[9.4,56],[11.6,62],[12.7,88,'b'],[15,88],[25.3,96],[27.3,110],[41.9,50,'h'],[64,50]];
const BM=[[0,'open'],[1.2,'evil'],[2.3,'happy'],[2.9,'evil'],[7.6,'happy'],[9.3,'evil'],[13.2,'happy'],[16,'evil'],[17.9,'happy'],[20,'evil'],[21.9,'wide'],[22.9,'evil'],[25.35,'x'],[25.8,'evil'],[42,'x'],[42.8,'sad'],[45.7,'wide'],[47,'sad'],[47.6,'wide'],[48.2,'happy'],[52.6,'closed'],[56,'wide']];
const bpos=t=>{const v=Math.abs(K(BX,t+.02)-K(BX,t-.02))/.04,x=K(BX,t);let h=K(BH,t);if(h<1&&v>60&&v<4000)h=Math.abs(Math.sin(t*Math.PI*4))*46;if(h<1&&(t>2.3&&t<2.9||t>8.2&&t<9.3||t>13.6&&t<14.8||t>18.3&&t<19))h=Math.abs(Math.sin(t*Math.PI*4))*26;return[x,h,v]};
const good=t=>clamp((t-47.9)/.8)*(t>40?1:0),bitOn=t=>t<4.36||(t>=7.6&&t<27.65)||(t>=41.9&&t<52.12)||t>=52.6;
function drawBit(c,t){if(!bitOn(t))return;const[x,h,v]=bpos(t),s=K(BS,t),m=BM.filter(q=>q[0]<=t).pop()[1],hx=hero(t).x;let sq=1+clamp(h/200,0,.18)-(h<4&&v>60?.15:0);if(t>45.7&&t<47)sq=.75+Math.sin(t*60)*.03;if(t>1.7&&t<2.12)sq=.9;
 const hasS=t>2.12&&t<27.65;if(hasS)scarf(c,t,i=>{const q=bpos(Math.max(start(t),2.12,t-i*.026));return[q[0],G-q[1]-s*.35]},v>60?1:.6,11,1);
 if(t>42.7&&t<47.6)c.translate(Math.sin(t*50)*1.5,0);
 bit(c,t,x,G-h,s,m,{sq,good:good(t),look:Math.sign(hx-x)*(t>9.4&&t<13?-1:1)})}
// ---------- game world ----------
const PIT=[2210,2590],CR=2800,cy=t=>K([[0,560],[18.15,560],[18.3,0,'i'],[18.48,0],[18.72,330],[19.3,560],[21.25,560],[21.4,0,'i'],[25,0]],t); // crusher height
const bridge=[...Array(6)].map((_,i)=>[PIT[0]+i*64,11.75+i*.09]);
const BOLTS=[];for(let i=0;i<6;i++)BOLTS.push([620+i*90,90]);for(let i=0;i<5;i++)BOLTS.push([1340+i*85,150+Math.sin(i/4*Math.PI)*150]);for(let i=0;i<4;i++)BOLTS.push([1850+i*80,90]);for(let i=0;i<5;i++)BOLTS.push([2240+i*85,220+Math.sin(i/4*Math.PI)*170]);for(let i=0;i<5;i++)BOLTS.push([3080+i*80,90]);for(let i=0;i<4;i++)BOLTS.push([4300+i*110,90]);
const got=BOLTS.map(([x,h],i)=>{if(x>2200&&x<2600)return 20+(x-2140)/510*.8;for(let t=9;t<27.5;t+=1/60)if(K(T.X,t)>=x)return t;return 99});
const THROW=[[23.3,24.0,'over'],[24.25,25.0,'kick']]; // thrown junk blocks: thrown, meets hero
const ALL=[...Array(34)].map((_,i)=>41.6-i*.045); // boss parts blow up tail first
function block(c,x,y,s,a='#1e8f8a',b='#14655f',hi='#6ff0c8'){c.fillStyle=b;c.fillRect(x,y,s+.6,s+.6);c.fillStyle=a;c.fillRect(x+s*.08,y+s*.08,s*.84,s*.84);c.fillStyle=hi;c.fillRect(x+s*.08,y+s*.08,s*.84,s*.12)}
function world(c,t,cx,hw){const x0=cx-hw-80,x1=cx+hw+80;let g=c.createLinearGradient(0,-900,0,G);g.addColorStop(0,'#030b1f');g.addColorStop(.55,'#0a2f57');g.addColorStop(1,'#12a08f');const boss=clamp((t-27)*2)*clamp((42-t)*1.5);c.fillStyle=g;c.fillRect(x0,-1700,x1-x0,1700+G);if(boss){c.fillStyle=`rgba(70,0,60,${.6*boss})`;c.fillRect(x0,-1700,x1-x0,1700+G)}
 for(let i=0;i<150;i++){const sx=cx-1100+((rnd(i)*2200-cx*.1)%2200+2200)%2200,sy=560-rnd(i+50)*1700;c.fillStyle=i%6?'rgba(200,255,240,.55)':'#ffe066';const z=i%3?4:7;if(Math.sin(t*2+i)>-.6)c.fillRect(sx,sy,z,z)}
 // striped pixel sun
 const mx=cx+170,my=520;for(let r=-150;r<150;r+=15){const w=Math.floor(Math.sqrt(150*150-r*r)/15)*15,ga=r>0?Math.floor(r/40)*3:0;c.fillStyle=mix([255,224,102],[255,84,140],(r+150)/300);c.fillRect(mx-w,my+r,w*2,15.5-ga)}
 for(const[k,b,col,st,am]of[[.75,640,'#0d5a6b',60,190],[.5,760,'#0b4152',40,130]]){c.fillStyle=col;const off=cx*k,i0=Math.floor((x0-off)/st),i1=Math.ceil((x1-off)/st);for(let i=i0;i<=i1;i++){const h=Math.round((rnd(Math.floor(i/3)+k*99)*.7+.3*rnd(i+k*50))*am/20)*20;c.fillRect(i*st+off,b-h+60,st+.8,G)}}
 // ground
 const inPit=x=>x+64>PIT[0]&&x<PIT[1];for(let i=Math.floor(x0/64);i*64<x1;i++){const x=i*64;if(inPit(x+.5))continue;c.fillStyle='#092f3a';c.fillRect(x,G,64.6,1600);for(let r=0;r<14;r++){const d=clamp(1-r*.09,.12);if(r===0)block(c,x,G,64);else if((i+r)%3===0){c.fillStyle=`rgba(40,150,150,${.25*d})`;c.fillRect(x+8,G+r*64+8,48,48)}}c.fillStyle='#b6ff5c';c.fillRect(x,G-4,64.6,12)}
 c.fillStyle='#020a14';c.fillRect(PIT[0]-34,G-3,PIT[1]-PIT[0]+18,1600);for(const x of[PIT[0]-34,PIT[1]-24])for(let r=0;r<12;r++){c.fillStyle='#14655f';c.fillRect(x,G+r*64,8,58)}
 bridge.forEach(([x,q],i)=>{if(t<q+.0||t<12.2+i*.06&&t<q)block(c,x-20,G,64,'#ffb347','#b36a14','#ffe0a0')});
 // spikes, checkpoint, crusher, exit
 for(let i=0;i<3;i++){c.fillStyle='#e8f4ff';c.beginPath();c.moveTo(1460+i*44,G);c.lineTo(1482+i*44,G-58);c.lineTo(1504+i*44,G);c.fill();c.fillStyle='#8fb4cc';c.beginPath();c.moveTo(1482+i*44,G-58);c.lineTo(1504+i*44,G);c.lineTo(1486+i*44,G);c.fill()}
 c.fillStyle='#cfe';c.fillRect(1846,G-190,9,190);const on=t>12.4;c.fillStyle=on?'#ffd63c':'#667';for(let i=0;i<5;i++)c.fillRect(1855+i*17,G-186+Math.round(Math.sin(t*6-i)*1.3)*4,17.5,56);if(on)bolt(c,1897,G-158,20);
 {const h=cy(t)+(t>17.9&&t<18.15||t>21&&t<21.25?Math.sin(t*90)*6:0),w=180;c.fillStyle='#40566e';c.fillRect(CR-16,G-1700,32,1700-h-170);for(let y=G-h-200;y>G-1500;y-=48){c.fillStyle='#29394c';c.fillRect(CR-16,y,32,8)}c.fillStyle='#29394c';c.fillRect(CR-w/2,G-h-168,w,168);c.fillStyle='#6d87a6';c.fillRect(CR-w/2+8,G-h-160,w-16,140);c.fillStyle='#ffd63c';for(let i=0;i<5;i++){c.beginPath();c.moveTo(CR-w/2+i*36,G-h);c.lineTo(CR-w/2+18+i*36,G-h-26);c.lineTo(CR-w/2+36+i*36,G-h);c.fill()}c.fillStyle='#16202c';c.fillRect(CR-52,G-h-112,30,h<10?10:32);c.fillRect(CR+22,G-h-112,30,h<10?10:32);c.fillRect(CR-34,G-h-62,68,10)}
 if(t>26){const d=E.bo(clamp((t-27.2)/.4)),op=t>49.6?E.io(clamp((t-49.6)/.6)):0;for(let r=0;r<6;r++)block(c,5010,G-64*(r+1)-(1-d)*900,64,'#7c4dff','#4a23b8','#c7b0ff');if(op>0){for(let i=4;i>=0;i--){c.fillStyle=['#fff','#7df3ff','#22e6ff','#5b7bff','#7a3df0'][i];const w=(34+i*17)*op,hh=(170+i*24)*op,o=Math.sin(t*6+i)*5;c.fillRect(6290-w+o,G-4-hh,w*2,hh)}}}
 // pickups
 BOLTS.forEach(([x,h],i)=>{if(x<x0||x>x1)return;if(t<got[i])bolt(c,x,G-h+Math.sin(t*5+i)*5,24,Math.cos(t*4+i*.5)*.5+.6);else{ring(c,t,got[i],x,G-h,60,.25,'255,224,102');burst(c,t,got[i],x,G-h,6,['#ffe066','#fff'],300,.35,14)}})}
function junk(c,x,y,s,a,t){c.save();c.translate(x,y);c.rotate(a);const f=Math.floor(t*12);c.fillStyle=PINK;c.fillRect(-s/2-6,-s/2,s,s);c.fillStyle=CYAN;c.fillRect(-s/2+6,-s/2,s,s);c.fillStyle=INK;c.fillRect(-s/2,-s/2,s,s);c.fillStyle=PINK;c.fillRect(-s*.3,-s*.3+rnd(f)*s*.3,s*.6,s*.12);c.restore()}
function throws(c,t){for(const[a,b,m]of THROW){const x0=K(BX,a),x1=K(T.X,b)+(m==='kick'?95:0);if(t<a||t>b+.9)continue;let k=(t-a)/(b-a),x,y;if(m==='over'){x=lerp(x0,x1,k);y=G-34-Math.abs(Math.sin(k*Math.PI*2))*60*(k<1?1:0)}else if(k<1){x=lerp(x0,x1,k);y=G-90-Math.sin(k*Math.PI)*170}else{const u=(t-b)/.35;if(u>1)continue;x=lerp(x1,K(BX,25.35),u);y=G-90-Math.sin(u*Math.PI)*90}junk(c,x,y,66,-t*9*(m==='kick'&&k>1?-2:1),t)}}
const SCOL=[[255,46,136],[34,230,255]];
function snake(c,t){if(t<27.6||t>41.75)return;const n=nSeg(t),s0=sAt(t),gp=gapS(t),dead=t>39.45,stun=t>33.35&&t<34.4,fr=Math.floor(t*12),shake=dead||stun?6:0;
 for(let i=n-1;i>=0;i--){const boom=ALL[i];if(dead&&t>boom){const[x,h]=pAt(s0-i*gp);star(c,t,boom,x,G-h,95);burst(c,t,boom,x,G-h,9,[PINK,CYAN,'#ffe066','#fff'],600,.7,24);continue}
  let[x,h]=pAt(s0-i*gp);if(h<-60)continue;if(t<30.6&&t>28.9){x+=Math.sin(t*5-i*.55)*Math.min(46,i*7+ (i?0:10))*clamp((t-28.9)*3)}
  x+=(rnd(fr+i*3)-.5)*shake;h+=(rnd(fr+i*5)-.5)*shake;const y=G-h,k=i===n-1?.7:i===n-2?.85:1;
  if(i){const s=62*k;c.fillStyle=PINK;c.fillRect(x-s/2-5,y-s/2,s,s);c.fillStyle=CYAN;c.fillRect(x-s/2+5,y-s/2,s,s);const fl=dead&&Math.sin(t*12)>0;c.fillStyle=fl?'#fff':i%2?'#160d2b':'#24123f';c.fillRect(x-s/2,y-s/2,s,s);c.fillStyle=`rgb(${SCOL[i%2].join()})`;c.fillRect(x-s*.16,y-s*.16,s*.32,s*.32);if(stun&&i<6&&i>1){c.fillStyle='rgba(255,61,99,.45)';c.fillRect(x-s/2,y-s/2,s,s)}continue}
  // head
  const a=pAt(s0),b=pAt(s0+3),st=t<30.6||stun||dead;let dx=Math.sign(Math.round(b[0]-a[0])),dy=-Math.sign(Math.round(b[1]-a[1]));if(!dx&&!dy||t<30.6){dx=-1;dy=0}if(stun){dx=0;dy=1}if(dead){dx=0;dy=1}
  const S=122,mo=dead?.25:stun?.1:t<30.6?clamp((t-29.4)*5)*clamp((30.5-t)*6):.45+.4*Math.sin(t*16);
  c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));const fy=dx<0?-1:1;c.scale(1,fy);
  for(const[o,col]of[[-8,PINK],[8,CYAN],[0,INK]]){c.fillStyle=col;c.fillRect(-S/2,-S/2+o*.6-6,S*1.1,S*.62-mo*14);c.fillRect(-S/2,o*.6+S*.08+mo*26,S*.98,S*.36);c.fillRect(-S/2,-S/2+o*.6,S*.5,S*.94)}
  c.fillStyle='#8c0f4c';c.fillRect(0,S*.06-mo*14,S*.5,S*.06+mo*38);c.fillStyle='#fff';for(let q=0;q<4;q++){const tx=S*.08+q*S*.13;c.beginPath();c.moveTo(tx,S*.04-mo*14);c.lineTo(tx+S*.12,S*.04-mo*14);c.lineTo(tx+S*.06,S*.04-mo*14+8+mo*18);c.fill();c.beginPath();c.moveTo(tx,S*.12+mo*26);c.lineTo(tx+S*.12,S*.12+mo*26);c.lineTo(tx+S*.06,S*.12+mo*26-6-mo*16);c.fill()}
  c.fillStyle=c.strokeStyle='#fff';c.lineWidth=9;if(stun||dead){c.beginPath();c.moveTo(-6,-46);c.lineTo(22,-20);c.moveTo(22,-46);c.lineTo(-6,-20);c.stroke()}else{c.beginPath();c.moveTo(-14,-52);c.lineTo(30,-34);c.lineTo(30,-16);c.lineTo(-14,-16);c.fill();c.fillStyle='#ff1f5a';c.fillRect(8,-32,14,14)}
  c.restore();
  // stolen scarf around its neck
  if(t<41.5){const q=pAt(s0-52);c.fillStyle='#1fd3e6';const vert=Math.abs(pAt(s0-30)[0]-q[0])<2;c.save();c.translate(q[0]+(t<30.6?Math.sin(t*5-.4)*10:0),G-q[1]);c.fillRect(vert?-42:-11,vert?-11:-42,vert?84:22,vert?22:84);c.restore();scarf(c,t,i=>{const p=pAt(s0-52-i*13);return[p[0]+(vert?36:0),G-p[1]+(vert?0:-30)]},.5,10,1.3)}}}
// ---------- camera: [t, x, width of the action, height of the action, ease, centre-y override] ----------
const CAM=[[0,800,760,300],[1.3,590,440,300],[2.5,650,500,300],[3.1,660,560,320],[4,1010,860,800],[4.9,1250,720,860],[5.25,1380,420,300,'io',330],[5.8,1380,70,40,'i',330],[5.801,960,700,600,'h',470],[7.6,960,560,500,'io',470],[7.601,480,820,520,'h'],[9.4,560,800,420],[9.9,650,860,430],[11.2,1560,920,480,'l'],[11.8,1850,900,450,'l'],[13.1,2330,700,420],[13.6,2470,600,360],[14.2,2460,600,360],[14.7,2330,700,460],[15.2,2060,560,460],[16.3,2080,560,400],[17.6,2600,760,520],[18.1,2790,560,420],[18.9,2790,560,420],[19.3,2080,600,460],[20,2220,700,500],[20.8,2690,600,440],[21.7,2720,560,430],[22.5,2810,520,460],[23.1,3260,940,460],[25,4330,960,460,'l'],[25.4,4420,800,440],[26,4640,1000,460],[27.2,5450,900,560],[28,5520,820,640],[29.2,5500,900,760],[30.6,5500,900,760],[31.2,5560,880,720],[32.1,5960,900,720],[33,5760,1000,720],[33.4,5560,700,640],[34.1,5420,480,430],[34.5,5520,600,560],[35.2,5700,900,740],[36.4,5700,880,740],[37.2,5700,880,880],[39.0,5700,880,900],[39.7,5640,980,900],[40.2,5620,980,860],[41.6,5550,980,860],[42.6,5640,860,640],[43.4,5720,500,400],[44.6,5740,480,400],[45.6,5850,400,320],[47.3,5860,360,290],[48.9,5860,360,290],[49.7,5900,760,460],[51,5960,800,460],[52.2,6240,420,300],[52.6,6260,80,60,'q',780],[52.601,560,620,340,'h'],[55.3,560,480,300],[55.8,400,690,360],[64,405,670,350]];
const SHAKE=[[2.12,8],[5.2,8],[8,16],[15.35,8],[17.6,6],[18.3,26],[19.35,8],[21.4,22],[25,12],[25.35,14],[27.55,20],[28.3,16],[28.7,14],[29.5,14],[29.9,12],[31.1,18],[33.35,26],[39.45,24],[40.1,10],[40.6,12],[41.1,14],[41.6,30],[42.4,6],[55.8,16]];
function cam(t){let i=CAM.findIndex(q=>q[0]>t);const b=CAM[i<0?CAM.length-1:i],a=CAM[Math.max(0,(i<0?CAM.length:i)-1)],k=a===b?0:E[b[4]||'io'](clamp((t-a[0])/(b[0]-a[0])));
 const v=q=>{const f=V?.65:.8,z=V?Math.min(SW/(q[2]*1.1),f*SH/(q[3]*1.05)):Math.min(SW/(q[2]*1.35),f*SH/(q[3]*1.12));return[q[1],q[5]??G-(f-.5)*SH/z,Math.log(z)]},A=v(a),B=v(b);
 return[lerp(A[0],B[0],k),lerp(A[1],B[1],k),Math.exp(lerp(A[2],B[2],k))]}
// ---------- HUD ----------
const LIVES=t=>t<14.75?3:t<18.35?2:1;
function hud(c,t){if(t<7.8||t>52.2)return;const n=LIVES(t),lost=Math.min(...[14.75,18.35].map(q=>t>=q?t-q:9)),y=V?235:78,x=V?SW/2-150:80,k=E.b(clamp((t-7.8)*3));c.save();c.translate(0,(k-1)*200);
 for(let i=0;i<3;i++){const p=(i===n&&lost<.5?1+Math.sin(lost*40)*.25:1)*(n===1&&i===0&&t<42?1+.1*Math.sin(t*9):1);heart(c,x+i*76,y,8*p,i<n)}
 const sc=got.filter(q=>q<=t).length*100+(t>33.35?500:0)+(t>41.6?5000:clamp((t-40.1)/1.5)*(t>40.1?5000:0)),sx=V?SW/2+95:SW-330;bolt(c,sx,y,30);txt(c,String(Math.round(sc/100)*100).padStart(5,'0'),sx+38,y+2,46,'#fff','left',900);
 if(t>29&&t<42){const w=V?640:760,bx=SW/2-w/2,by=V?330:SH-70,v=t<33.35?1:t<39.45?.62:.62*(1-clamp((t-39.45)*3)),u=E.o(clamp((t-29)*2));c.globalAlpha=u;txt(c,'SNAKE.EXE',bx,by-34,28,'#fff','left',900);c.fillStyle=INK;c.fillRect(bx-6,by-6-8,w+12,36);c.fillStyle='#ff2e88';c.fillRect(bx,by-8,w*v*u,24)}c.restore()}
function big(c,t,a,b,s,z,col,y=.36,blink){if(t<a||t>b)return;const u=t-a,k=E.b(clamp(u/.2))*clamp((b-t)*8);if(k<=.02)return;if(blink&&(u*2)%1>.72)return;c.save();c.translate(SW/2,SH*(V?y*.98:y));otxt(c,s,0,0,z*(V?.78:1)*k,col);c.restore()}
// ---------- frame ----------
function homeScene(c,t,x){R.home(c,t,x);const late=t>50,ap=c.globalAlpha;[['mail',300],['map',660],['sun',1020],['game',1380]].forEach(([n,ix],i)=>{const p=n==='game'?[4.36,5.22].reduce((m,q)=>t>=q?1+.3*Math.exp(-(t-q)*7)*Math.sin((t-q)*24+1):m,1):1;R.icon(c,n,ix,330+Math.sin(t*1.2+i*1.7)*7*(t>4.8&&!late?0:1),140*p)});R.icon(c,'camera',680,G-86,172);R.icon(c,'music',1690,G-86,172);R.battery(c,1690,58,100);txt(c,late?'12:07':'12:03',90,58,38,'#fff','left')}
function popup(c,t){if(t<55.4)return;const y=K([[55.4,-500],[55.8,G,'q']],t),sq=t>55.8?Math.exp(-(t-55.8)*9)*.25:0,n=t<56.6?3:t<57.5?2:t<58.4?1:0,b=t<56.6?55.8:t<57.5?56.6:t<58.4?57.5:58.4;c.save();c.translate(225,y);c.scale(1+sq,1-sq);c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=24;c.fillStyle='#f5f4fa';c.beginPath();c.roundRect(-165,-285,330,285,34);c.fill();c.shadowBlur=0;txt(c,'System Update',0,-236,35,'#1c1a2b','center',900);txt(c,'Restarting in',0,-192,26,'#6a6880','center',600);txt(c,String(n),0,-92,130*(1+.35*Math.exp(-(t-b)*8)),'#ff3347','center',900);c.restore()}
function tunnel(c,t){c.fillStyle='#050318';c.fillRect(0,0,SW,SH);const u=t-5.8,m=Math.max(SW,SH);c.save();c.translate(SW/2,SH/2);for(let i=0;i<16;i++){const k=((i/16+u*.75)%1),r=Math.pow(k,2.4)*m*1.1+8;c.save();c.rotate(k*1.3+u*.5);c.strokeStyle=['#7a3df0',PINK,CYAN,'#ffe066'][i%4];c.globalAlpha=clamp(k*2.2);c.lineWidth=4+k*k*46;c.strokeRect(-r,-r,r*2,r*2);c.restore()}for(let i=0;i<70;i++){const k=(rnd(i)+u*(.5+rnd(i+9)))%1,a=rnd(i+40)*6.283,r=k*k*m*.8,z=4+k*26;c.fillStyle=['#fff',CYAN,PINK,'#ffe066'][i%4];c.fillRect(Math.cos(a)*r,Math.sin(a)*r,z,z)}c.restore()}
function title(c,t){c.fillStyle=INK;c.fillRect(0,0,SW,SH);const u=t-59.6;if(u<0)return;const gl=u<.35||(u>2&&u<2.15),k=Math.max(.01,E.b(clamp(u/.25))),f=Math.floor(t*30),o=gl?26:5;c.save();c.translate(SW/2,SH/2-40);c.scale(k,k);for(const[d,col]of[[-o,PINK],[o,CYAN],[0,'#ffd63c']])txt(c,'VOLT',d+(gl?(rnd(f+d)-.5)*30:0),0,300,col,'center',900);c.restore();
 c.globalAlpha=clamp((u-.6)*4);txt(c,'EPISODE 2:  3 LIVES',SW/2,SH/2+165,56);for(let i=0;i<3;i++)if(u>.8+i*.15)heart(c,SW/2-90+i*90,SH/2-300,9,i<1);c.globalAlpha=clamp((u-1.5)*4);txt(c,'TO BE CONTINUED',SW/2,SH/2+260,34,'#8d84b5','center',600);c.globalAlpha=1;if(t>DUR-.5){c.fillStyle=`rgba(0,0,0,${(t-DUR+.5)*2})`;c.fillRect(0,0,SW,SH)}}
function draw(c,t){c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;if(t>=59.3)return title(c,t);
 let[x,y,z]=cam(t),sx=0,sy=0;for(const[s,m]of SHAKE)if(t>=s&&t<s+.6){const d=m*Math.exp(-(t-s)*7);sx+=Math.sin((t-s)*75+s)*d;sy+=Math.cos((t-s)*91+s)*d}
 const game=t>=7.6&&t<52.6,tun=t>=5.8&&t<7.6;if(!game&&!tun)x=clamp(x,SW/2/z,1920-SW/2/z);
 if(tun)tunnel(c,t);c.setTransform(z,0,0,z,SW/2-x*z+sx,SH/2-y*z+sy);
 if(game)world(c,t,x,SW/2/z);else if(!tun){homeScene(c,t,x);popup(c,t)}
 const h=hero(t),hd=h.J.head;
 if(!tun&&h.h>-5){c.fillStyle=`rgba(0,0,0,${.35/(1+h.h/120)})`;c.beginPath();c.ellipse(h.x,G+4,62,9,0,0,7);c.fill()}
 if(t>1.7&&t<2.12){c.save();c.lineCap='round';const n=h.J.neck,b=bpos(t),k=(t-1.7)/.42;c.strokeStyle='#1fd3e6';c.lineWidth=12-5*k;c.beginPath();c.moveTo(n[0],n[1]+4);c.quadraticCurveTo((n[0]+b[0])/2,(n[1]+G-20)/2+30*(1-k),b[0]-18,G-18);c.stroke();c.restore()}
 if(game){snake(c,t);throws(c,t)}
 if(!tun&&t<42){c.save();drawBit(c,t);c.restore()}
 const vx=Math.abs(K(T.X,t+.02)-K(T.X,t-.02))/.04;if(vx>650&&vx<2500&&!(t>36&&t<39.4))for(let i=4;i>0;i--)drawHero(c,t-i*.03,.1);
 const blink=(t>15&&t<16.3||t>19&&t<19.7)&&(t*10)%2>1.2,gone=t>14.75&&t<15||t>18.98&&t<19;if(!blink&&!gone)drawHero(c,t);
 if(t>=42){c.save();drawBit(c,t);c.restore()}
 // loose scarf drifting down after the boss breaks
 if(t>41.6&&t<43.35){const k=(t-41.6)/1.75,q=h.J.neck,sx0=lerp(5960,q[0],E.io(k))+Math.sin(t*4)*50*(1-k),sy0=lerp(G-560,q[1],k);scarf(c,t,()=>[sx0,sy0],Math.sin(t*4),10,1.1)}
 if(t>47.3&&t<48.25){const a=h.J.ah;bolt(c,a[0]+18,a[1]-10,20)}if(t>=48.25)ring(c,t,48.25,5915,G-30,170,.5,'125,243,255');
 // z z z
 if(t<2||t>53&&t<55.4)for(let i=0;i<3;i++){const u=(t*.45+i/3)%1;c.save();c.globalAlpha=Math.sin(u*Math.PI);txt(c,'z',hd[0]-20-u*70,hd[1]-55-u*100,24+u*26,'#fff','center',900);c.restore()}
 for(const[q,s]of[[2.3,'!'],[13.9,'!'],[21.45,'!'],[28.2,'!!'],[34.0,'idea'],[35.4,'!'],[44.75,'?'],[48.75,'heart'],[56.05,'!!']])mark(c,t,q,s,hd[0],hd[1]-95);
 {const[bx,bh]=bpos(t);for(const[q,s]of[[21.9,'!'],[25.6,'!!'],[48.4,'heart'],[56.1,'!']])mark(c,t,q,s,bx,G-bh-K(BS,t)-60)}
 const GC=[PINK,CYAN,INK,'#5b3bff'];burst(c,t,2.12,650,G-60,10,['#1fd3e6','#fff'],350,.4,14);
 for(const[q,dx]of[[2.5,528],[8,300],[11.8,1680],[15.35,1950],[17.6,2660],[19.35,1950],[20.8,2650],[23,3050],[24.25,3720],[27.3,5260],[31.15,5560],[33.6,5320],[35.05,5850],[40.6,5200],[42.2,5880],[44.1,5700],[44.5,5700]])dust(c,t,q,dx);
 for(const q of[18.3,21.4]){dust(c,t,q,CR,G,18);ring(c,t,q,CR,G,330,.4,'255,255,255',.2)}
 if(t>12.6&&t<13.2)burst(c,t,12.62,2640,G-60,14,['#ffb347','#fff'],400,.5,20);
 bridge.forEach(([bx,q])=>burst(c,t,q,bx+12,G+10,6,['#ffb347','#ffe0a0'],300,.5,20));
 star(c,t,25,K(T.X,25)+100,G-95,140);star(c,t,25.35,4620,G-60,130);burst(c,t,25.35,4620,G-60,26,GC,700,.7,24);
 if(t>27.5&&t<29)for(let i=0;i<34;i++){const u=clamp((t-27.5-rnd(i)*.7)/.6);if(u<=0||u>=1)continue;const a=rnd(i+7)*6.283,r=800*(1-E.q(u));junk(c,5700+Math.cos(a)*r,G-520*Math.min(1,u*2)-Math.sin(a)*r*.6,40+rnd(i)*26,t*6+i,t)}
 if(t>27.9&&t<30)for(const q of[28.0,28.3,28.6])dust(c,t,q,5700,G,16);
 for(const q of[29.5,29.75,30.0])ring(c,t,q,5690,G-520,620,.55,'255,80,150');
 star(c,t,31.1,5350,G-20,150);dust(c,t,31.1,5350,G,14);star(c,t,33.35,5700,G-70,230);burst(c,t,33.35,5700,G-60,40,GC,950,.9,30);star(c,t,39.45,6000,G-440,250);burst(c,t,39.45,6000,G-440,40,GC,900,.9,28);ring(c,t,41.6,6000,G-505,900,.7);
 // boss defeat pays out in bolts
 if(t>40.2&&t<43.4)for(let i=0;i<44;i++){const t0=40.2+rnd(i)*1.4,u=t-t0;if(u<0||u>1.5)continue;const p=pAt(sAt(39.5)-rnd(i+3)*1900);bolt(c,p[0]+(rnd(i+8)-.5)*420*u,Math.min(G-22,G-p[1]-500*u+1100*u*u),17,Math.cos(t*8+i)*.5+.6)}
 // screen space
 c.setTransform(1,0,0,1,0,0);if(game){c.fillStyle='rgba(0,0,0,.09)';for(let i=0;i<SH;i+=6)c.fillRect(0,i,SW,2)}
 const vg=c.createRadialGradient(SW/2,SH/2,V?620:520,SW/2,SH/2,V?1250:1150);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(3,0,20,.45)');c.fillStyle=vg;c.fillRect(0,0,SW,SH);hud(c,t);
 big(c,t,8.15,9.15,'READY?',150,'#fff');big(c,t,9.2,9.9,'GO!',210,'#b6ff5c');big(c,t,27.7,29.3,'WARNING!',170,'#ff3d63',.3,1);big(c,t,39.6,40.5,'SELF-BITE!',130,'#ffe066',V?.25:.2);big(c,t,41.75,43.1,'BOSS CLEAR!',140,'#b6ff5c',.3);big(c,t,49.3,51.2,'PLAYER 2 JOINED',V?118:120,'#7df3ff',.22);
 let fl=0;for(const[q,d,m]of[[5.75,.35,1],[7.6,.4,1],[41.6,.6,.85],[52.6,.4,1],[33.35,.12,.35],[39.45,.15,.4]])if(t>=q&&t<q+d)fl=Math.max(fl,m*(1-(t-q)/d));if(t>5.55&&t<5.8)fl=(t-5.55)*4;if(t>52.35&&t<52.6)fl=(t-52.35)*4;if(fl){c.fillStyle=`rgba(255,255,255,${clamp(fl)})`;c.fillRect(0,0,SW,SH)}
 if(t<.3){c.fillStyle=`rgba(0,0,0,${1-t/.3})`;c.fillRect(0,0,SW,SH)}
 // death: iris out / in
 for(const[a,b]of[[14.45,15.05],[18.78,19.05]]){let r=-1;if(t>=a&&t<b)r=1-(t-a)/(b-a);else if(t>=b&&t<b+.3)r=(t-b)/.3;if(r>=0){c.fillStyle=INK;c.beginPath();c.rect(0,0,SW,SH);c.arc(SW/2,SH*(V?.55:.6),Math.max(.1,r*Math.hypot(SW,SH)*.62),0,Math.PI*2,true);c.fill('evenodd')}}
 // the phone switches off
 if(t>58.5){const u=clamp((t-58.5)/.35),h2=SH/2*(1-E.o(u));c.fillStyle='#000';c.fillRect(0,0,SW,SH/2-h2-3);c.fillRect(0,SH/2+h2+3,SW,SH);c.fillStyle=`rgba(255,255,255,${u*.9})`;const w=t>58.85?SW*(1-E.o(clamp((t-58.85)/.25))):SW;c.fillRect(0,SH/2-h2-3,SW,h2*2+6);if(t>58.85){c.fillStyle='#000';c.fillRect(0,0,(SW-w)/2,SH);c.fillRect(SW-(SW-w)/2,0,SW,SH)}}
}
module.exports={draw,W:SW,H:SH,DUR,got};
