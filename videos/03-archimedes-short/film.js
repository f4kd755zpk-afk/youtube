// Archimedes Short. node film.js sheet | still T out.png | A B out.mp4
const fs=require('fs'),A=require('../../lib/neo/paint.js');
const {W,H,BW,BH,TAU,K,WH,Y,P,B,R,PU,G,O,N,rng,nr,cl,lerp,eo,io,back,st,L,poly,box,circ,ring,disc,scr,drip,tx,at,gear,star,amph,robot,rays,resample}=A;
const J=JSON.parse(fs.readFileSync(__dirname+'/build/cues.json')),S=J.scenes;S.forEach((s,i)=>s.end=S[i+1]?.cut??J.total);const by=n=>S.find(s=>s.id==n);
let c,T,t,sc;const C=i=>T-sc.ch[i][0],SK='#E3A55C';
const sea={base:'#2C7FB0',cols:['#1F5E90',B,'#2C7FB0',WH],mid:'#3C93C2'};
const PAL={hook:{cols:[Y,O,P,WH],mid:P},name:{},crown:{cols:[P,Y,PU,WH],mid:P},bath:{cols:[B,WH,P,Y],mid:WH},street:{cols:[Y,Y,O,P,WH],mid:Y},lever:{base:N,cols:[N,'#1b3566','#2a2358','#10264a'],mid:N,ink:'#8fb4d8'},eclipse_:{base:'#2a2358',cols:['#2a2358',N,'#5a2f7a','#3a1c4c'],mid:'#34286b',ink:'#c9b98f'},loot:{cols:[Y,O,P,B],mid:WH},party:{base:'#2a2358',cols:['#2a2358','#5a2f7a',N,'#3a1c4c'],mid:'#34286b',ink:'#e0c98f'},book:{cols:[G,Y,WH,P],mid:WH},ship:{cols:[P,Y,WH,B],mid:P},rome:{base:R,cols:[R,'#A81912',O,R,P],mid:'#E5483B'},claw:{cols:[WH,Y,P,B],mid:P},how:{base:N,cols:['#0c1a2b','#17324e',N,'#123A5E'],mid:'#10264a',ink:'#9cc6e0'},rope:{base:Y,cols:[Y,O,Y,P],mid:Y},fall:{base:K,cols:[K,'#3a120d','#7a1a12','#1d1a18',O],mid:'#2a0f0c',ink:'#d98b4a'},death:{base:'#E9D3A6',cols:['#E9D3A6','#DDBB7E',WH,'#E8C48E'],mid:'#EBD9B0',dood:26},grave:{cols:[B,WH,P,G],mid:WH},end:{}};
const bgs={},bg=(px=0,py=0,id=sc.id)=>{bgs[id]??=A.painting(Math.max(0,Object.keys(PAL).indexOf(id))+31,PAL[id]||{});c.drawImage(bgs[id][Math.floor(T*4)%2],-(BW-W)/2+cl(px,-78,78),-(BH-H)/2+cl(py,-128,128))};
const pop=(k,x,y,f,rot=0)=>{if(k>0)at(x,y,back(k/.3),rot*(1+(1-cl(k/.3))*3),f)};
const ol=(p,w,a,b)=>{st(p,w+16,K,{dry:0});st(p,w-2,a,{dry:b||WH})};
const hnd=(x,y,a,col)=>at(x,y,1,a,()=>{for(const q of[-.8,-.27,.27,.8])L(0,0,Math.cos(q)*62,Math.sin(q)*62,24,K,{dry:0});for(const q of[-.8,-.27,.27,.8])L(0,0,Math.cos(q)*58,Math.sin(q)*58,11,col,{dry:0});disc(0,0,24,col)});
// Archimedes; origin = neck
function archi(x,y,s,o={}){at(x,y,s,o.tilt||0,()=>{const hc=o.young?'#5B3A1E':WH,[lx,ly]=o.look||[0,0],wk=o.walk;
 if(!o.noLegs)[-1,1].forEach((d,i)=>{const f=wk==null?0:Math.sin(wk+i*Math.PI)*110,u=wk==null?0:Math.max(0,Math.cos(wk+i*Math.PI))*70,X=d*70+f,Yy=850-u;ol([[d*60,430],[d*72+f*.55+(wk==null?0:30),640],[X,Yy]],30,SK);st([[X-34,Yy+8],[X+66,Yy+8]],26,'#7A421A');for(let q=0;q<3;q++)L(X-22,Yy-30-q*30,X+22,Yy-44-q*30,7,'#7A421A',{dry:0})});
 const arm=(d,h)=>{const sx=d*130,sy=100,ex=(sx+h[0])/2+d*(o.bend??40),ey=(sy+h[1])/2+(o.elb??30);ol([[sx,sy],[ex,ey],h],28,SK);hnd(h[0],h[1],Math.atan2(h[1]-ey,h[0]-ex),SK)};
 if(o.behind)[-1,1].forEach(d=>arm(d,d<0?o.L:o.R));
 ol([[0,-30],[0,70]],52,SK);
 if(o.nude){const b=[[-140,60],[140,60],[112,440],[-112,440]];poly(b,SK,8);st([...b,b[0]],15,K);L(-60,150,-20,156,8,K);L(20,156,60,150,8,K);for(let i=0;i<3;i++)L(-40+i*4,240+i*36,44-i*4,240+i*36,6,'#9c6428');scr(-150,340,300,150,K,22,13,1);scr(-130,350,260,130,WH,6,9,1)}
 else{const b=[[-158,58],[158,58],[176,560],[-180,560]];poly(b,WH,10);for(let i=0;i<5;i++)st([[-110+i*50,190],[-120+i*56,380],[-136+i*66,545]],7,i%2?B:'#9a938a');poly([[70,58],[158,58],[-60,560],[-178,560]],o.sash||R,8);scr(-90,150,150,330,'#7d120c',5,12,.7);st([...b,b[0]],16,K);st([[-150,540],[-90,522],[-30,544],[30,522],[100,544],[168,526]],8,Y)}
 if(!o.behind)[[-1,o.L||[-230,410]],[1,o.R||[230,410]]].forEach(([d,h])=>arm(d,h));
 // head
 const r=nr();disc(-165,-170,34,SK);ring(-165,-170,34,11,K);disc(165,-170,34,SK);ring(165,-170,34,11,K);
 const hd=[[-152,-270],[-90,-335],[90,-338],[154,-268],[150,-60],[80,-5],[-80,-5],[-152,-62]];poly(hd,SK,8);st([...hd,hd[0]],16,K);scr(-120,-318,240,44,'#C07A32',5,8,.7);
 const curl=(X,Yy,q)=>{disc(X,Yy,q,hc,3);ring(X,Yy,q*.92,8,K);ring(X+2,Yy+1,q*.42,5,o.young?Y:'#9a938a')};
 for(let i=0;i<9;i++){const a=Math.PI*(1.0+i/8);curl(Math.cos(a)*158,-262+Math.sin(a)*82,31)}
 if(!o.young){const w=Math.sin(T*3)*6;for(let q=0;q<4;q++)for(let i=0;i<7-q*2+(q?1:0);i++){const n=7-q*2+(q?1:0),X=(i-(n-1)/2)*48+w*q*.5,Yy=-32+q*44+(q?0:-Math.abs(i-3)*20);curl(X,Yy,31)}}else for(let i=0;i<7;i++)curl((i-3)*40,-8-Math.abs(i-3)*15,20);
 for(const[d,a]of[[-1,B],[1,o.young?Y:'#EE8DB5']]){const X=d*68,Yy=-196,e=o.eye||1;if(o.blink){L(X-46,Yy,X+46,Yy+4,13,K);continue}disc(X,Yy,56*e,a);ring(X,Yy,54*e,9,K);disc(X,Yy,37*e,WH);disc(X+lx*17,Yy+ly*17,18,K);disc(X+lx*17-5,Yy+ly*17-6,5,WH,1)}
 const an=o.angry?16:-6;st([[-122,-266],[-24,-266+an]],24,hc,{dry:K});st([[24,-266+an],[122,-266]],24,hc,{dry:K});L(-122,-280,-24,-280+an,6,K);L(24,-280+an,122,-280,6,K);
 st([[4,-180],[-20,-116],[14,-112]],11,K);
 if(o.oh){disc(0,-58,34,K);disc(0,-50,18,R)}else if(o.grin){poly([[-62,-84],[62,-86],[40,-40],[-40,-40]],WH);st([[-62,-84],[62,-86],[40,-40],[-40,-40],[-62,-84]],9,K);for(let i=-1;i<2;i++)L(i*26,-84,i*22,-42,5,K)}else st([[-44,-64],[0,-58],[44,-68]],11,K);
 })}
// Roman soldier; origin = neck
function roman(x,y,s,o={}){at(x,y,s,o.tilt||0,()=>{const wk=o.walk||0,f=o.flip||1;c.scale(f,1);
 [0,1].forEach(i=>{const d=i?1:-1,q=Math.sin(wk+i*Math.PI)*90,u=Math.max(0,Math.cos(wk+i*Math.PI))*60;ol([[d*50,380],[d*60+q*.5+20,560],[d*55+q,740-u]],28,SK);st([[d*55+q-24,746-u],[d*55+q+58,746-u]],24,K)});
 poly([[-120,50],[120,50],[130,400],[-130,400]],'#9AA5AE',8);for(let i=0;i<4;i++)L(-118,110+i*62,120,108+i*62,10,K);st([...box(-122,50,246,350),[-122,50]],15,K);for(let i=0;i<6;i++)L(-105+i*42,395,-110+i*44,480,24,i%2?'#A81912':R);
 ol(o.arm?[[110,100],[190,60],[210,-90]]:[[110,100],[200,190],[250,70]],26,SK);if(o.panic)ol([[-110,100],[-200,40],[-190,-110]],26,SK);
 if(o.sword){L(o.arm?210:250,o.arm?-60:90,o.arm?260:330,o.arm?-330:-160,30,K);L(o.arm?210:250,o.arm?-70:80,o.arm?258:327,o.arm?-315:-145,15,'#DDE5EA')}
 ol([[0,-20],[0,56]],54,SK); poly([[-105,-220],[105,-220],[96,-10],[-96,-10]],SK,8);st([...[[-105,-220],[105,-220],[96,-10],[-96,-10]],[-105,-220]],13,K);
 for(const d of[-1,1]){disc(d*42,-130,o.panic?42:32,WH);ring(d*42,-130,o.panic?42:32,8,K);disc(d*42+(o.lx??10),-130+(o.ly||0),12,K)}
 if(o.panic){disc(0,-46,32,K);disc(0,-38,16,R)}else{L(-78,-172,-12,-152,13,K);L(12,-152,78,-172,13,K);L(-40,-50,44,-54,11,K)}
 poly([[-122,-190],[-112,-300],[0,-345],[112,-300],[122,-190]],'#C98A2B',6);st([[-122,-190],[-112,-300],[0,-345],[112,-300],[122,-190],[-122,-190]],14,K);L(-112,-190,-112,-60,30,'#C98A2B',{dry:K});L(112,-190,112,-60,30,'#C98A2B',{dry:K});for(let i=0;i<11;i++)L(-100+i*20,-318-Math.sin(i/10*3.14)*28,-112+i*22,-390-Math.sin(i/10*3.14)*50,18,i%3?R:'#A81912',{dry:0});
 if(o.shield){const q=box(-215,60,190,370);poly(q,R,8);st([...q,q[0]],17,K);L(-120,90,-120,400,9,Y);L(-195,245,-45,245,9,Y);disc(-120,245,34,Y);ring(-120,245,34,9,K)}
 })}
// warship, bow to the right; origin = deck centre
function ship(x,y,s,rot=0,o={}){at(x,y,s,rot,()=>{const f=o.flip?-1:1;c.scale(f,1);
 if(!o.noSail){L(0,0,0,-330,20,K);poly([[-150,-310],[150,-310],[172,-90],[-165,-90]],o.sail||R,14);scr(-130,-290,260,170,'#A81912',7,8,.8);st([[-150,-310],[150,-310],[172,-90],[-165,-90],[-150,-310]],14,K);c.save();c.scale(f,1);if(o.mark!=='')tx('SPQR',4,-198,92,Y,{ol:K,olw:12});c.restore()}
 const h=[[-300,-60],[-265,0],[250,0],[300,-70],[285,40],[370,78],[210,118],[-215,118],[-285,40]];poly(h,'#7A421A',8);for(let i=0;i<3;i++)L(-262+i*16,28+i*32,250-i*10,26+i*32,14,i%2?'#A8652E':O);st([...h,h[0]],16,K);disc(226,34,25,WH);ring(226,34,25,8,K);disc(232,36,9,K);
 if(!o.noOars)for(let i=0;i<7;i++){const a=Math.sin(T*4+i*.3)*26;L(-200+i*56,70,-235+i*56+a,190,10,K)}
 if(o.crew)for(let i=0;i<4;i++){const X=-200+i*62+(i>1?110:0);L(X,0,X,-48,16,K);disc(X,-64,17,SK);ring(X,-64,17,6,K);L(X,-34,X-30,-70-Math.abs(Math.sin(T*9+i))*18,8,K);L(X,-34,X+30,-70-Math.abs(Math.cos(T*9+i))*18,8,K)}
 })}
const waves=(y,n=4,dy=46,x0=-20,x1=1110)=>{const m=Math.ceil((x1-x0)/62)+1;for(let i=0;i<n;i++)st(Array.from({length:m},(_,j)=>[Math.min(x1,x0+j*62),y+i*dy+Math.sin(j*1.15+T*3+i*1.4)*15]),i%2?14:18,i%3==0?WH:i%3==1?B:'#1F5E90')};
const water=y=>{poly([[-30,y],[1110,y],[1110,1960],[-30,1960]],'#2C7FB0',12);for(let i=0;i<9;i++)st([[-30,y+50+i*95],[540,y+36+i*95],[1110,y+54+i*95]],60,['#1F5E90','#3C93C2','#2C7FB0'][i%3])};
function wall(x,y,w,h,o={}){poly(box(x,y,w,h),o.col||'#D9C39A',6);const n=Math.ceil(w/90);for(let i=0;i<n;i+=2)poly(box(x+i*w/n,y-60,w/n,64),o.col||'#D9C39A',5);const q=rng(4);for(let j=0;j<h/85;j++){L(x,y+j*85,x+w,y+j*85+3,7,K);for(let i=0;i<w/130;i++)L(x+i*130+(j%2)*60+20,y+j*85,x+i*130+(j%2)*60+18,y+j*85+80,6,q()<.8?K:R)}L(x,y,x,y+h,18,K);L(x+w,y,x+w,y+h,18,K);const e=[];for(let i=0;i<n;i++){const X=x+i*w/n,u=i%2?0:-60;e.push([X,y+u],[X+w/n,y+u])}st(e,15,K)}
const pulley=(x,y,r,a)=>{disc(x,y,r,O);ring(x,y,r,14,K);for(let i=0;i<3;i++)L(x-Math.cos(a+i*1.05)*r*.8,y-Math.sin(a+i*1.05)*r*.8,x+Math.cos(a+i*1.05)*r*.8,y+Math.sin(a+i*1.05)*r*.8,8,K);disc(x,y,r*.22,K)};
const flame=(x,y,s,i)=>{const q=Math.sin(T*9+i*2)*18;poly([[x-50*s,y],[x-62*s,y-70*s],[x-20*s+q,y-120*s],[x+q,y-210*s],[x+34*s+q*.5,y-110*s],[x+60*s,y-70*s],[x+46*s,y]],R,8);poly([[x-26*s,y],[x-30*s,y-50*s],[x+q*.6,y-130*s],[x+30*s,y-50*s],[x+24*s,y]],Y,6)};
function tomb(x,y,s,o={}){at(x,y,s,0,()=>{poly(box(-190,260,380,90),'#B9B2A6',6);poly(box(-140,-20,280,290),'#D5CEC2',6);scr(-120,20,240,220,'#9a938a',6,9,.6);st([...box(-140,-20,280,290),[-140,-20]],16,K);st([...box(-190,260,380,90),[-190,260]],16,K);
 const q=o.q??1;if(q>0){c.save();c.globalAlpha*=.95;poly([[-150,-390],[150,-390],[150,-70],[-150,-70]],'#CFE8F2',4);c.restore();disc(0,-230,150*q,R);scr(-95*q,-330*q-20,190*q,200*q,'#A81912',8,10,.7);ring(0,-230,150*q,13,K);st(circ(0,-230,150*q,42*q),7,K);
 st(circ(0,-390,150,40),13,K);st(circ(0,-70,150,40),13,K);L(-150,-390,-150,-70,14,K);L(150,-390,150,-70,14,K)}
 c.save();c.font='700 56px "DejaVu Sans"';c.fillStyle=K;c.textAlign='center';c.fillText('ΑΡΧΙ',0,100);c.fillText('ΜΗΔΗΣ',0,170);c.restore()})}
// props
const tag=(k,x,y,s,z,col,rot=0,ink=WH)=>pop(k,x,y,()=>{const w=z*.62*s.length;c.save();c.font=`${z}px PM`;const m=Math.min(c.measureText(s).width,940);c.restore();st([[-m/2-46,8],[0,-6],[m/2+46,6]],z*1.42,K,{cap:'butt',dry:0});st([[-m/2-30,6],[0,-4],[m/2+30,4]],z*1.16,col,{cap:'butt',dry:WH});tx(s,0,4,z,ink,{max:940,ol:ink==WH?K:null,olw:z*.14})},rot);
const say=(k,x,y,s,z,d=1,col=K)=>pop(k,x,y,()=>{c.font=`${z}px PM`;const w=c.measureText(s).width/2+46,h=z*.82,p=[[-w,-h],[w,-h-8],[w+8,h],[d*w*.25+34,h+4],[d*w*.55,h+78],[d*w*.25-34,h+4],[-w-6,h]];poly(p,WH,6);st([...p,p[0]],14,K);tx(s,0,2,z,col)},.05*d);
const wreath=(x,y,s,rot=0)=>at(x,y,s,rot,()=>{st(circ(0,0,120,96,-1.1,TAU-2.0,26),15,'#B97F12');for(let i=0;i<15;i++){const a=-1.05+i*.305,X=Math.cos(a)*120,Yy=Math.sin(a)*96;for(const d of[-1,1])at(X,Yy,1,a+1.57+d*.75,()=>{poly([[0,0],[-17,-32],[0,-66],[17,-32]],i%2?Y:'#FFE27A',3);st([[0,0],[-17,-32],[0,-66],[17,-32],[0,0]],6,K,{dry:0})})}});
const shades=(x,y,s,k)=>{if(k<=0)return;at(x,y-(1-eo(k/.35))*500,s,(1-cl(k/.35))*.6,()=>{poly([[-150,-40],[150,-40],[150,-12],[128,-12],[128,44],[26,44],[26,-8],[-26,-8],[-26,44],[-128,44],[-128,-12],[-150,-12]],'#0b0a09',2);for(const X of[-104,54]){poly(box(X,-14,24,15),WH,1);poly(box(X+24,1,24,15),WH,1)}})};
const capHat=(x,y,s,rot=0)=>at(x,y,s,rot,()=>{const p=[[-150,0],[-142,-80],[-70,-140],[40,-142],[120,-84],[132,0]];poly(p,'#2F6FE4',5);poly([[90,-34],[270,-6],[262,24],[80,10]],'#1F4FB0',5);scr(-110,-110,200,90,'#1F4FB0',6,7,.7);st([...p,p[0]],14,K);st([[90,-34],[270,-6],[262,24],[80,10]],13,K);disc(-14,-146,15,'#1F4FB0')});
const king=(x,y,s,o={})=>{archi(x,y,s,{young:1,sash:PU,...o});at(x,y,s,o.tilt||0,()=>{if(o.cap)capHat(0,-262,1.18,-.06);else{st([[-150,-268],[0,-292],[150,-268]],34,Y);for(let i=-3;i<4;i++)disc(i*44,-284+Math.abs(i)*5,11,i%2?R:PU)}})};
const goat=(x,y,s)=>at(x,y,s,Math.sin(T*4)*.06,()=>{for(const d of[-1,1]){st([[d*45,-110],[d*95,-190],[d*170,-200],[d*190,-130]],40,K,{dry:0});st([[d*45,-110],[d*95,-190],[d*170,-200],[d*190,-130]],24,'#C98A2B',{dry:K});poly([[d*80,-70],[d*190,-60],[d*170,-10],[d*84,-24]],WH,4);st([[d*80,-70],[d*190,-60],[d*170,-10],[d*84,-24]],11,K)}
 const p=[[-92,-120],[92,-120],[84,10],[48,120],[-48,120],[-84,10]];poly(p,WH,6);st([...p,p[0]],15,K);for(const d of[-1,1]){disc(d*44,-44,26,Y);ring(d*44,-44,26,7,K);L(d*44-15,-44,d*44+15,-44,10,K)}L(-16,76,-6,86,8,K);L(16,76,6,86,8,K);for(let i=-2;i<3;i++)st([[i*12,122],[i*14,170],[i*8+Math.sin(T*5+i)*8,212]],11,i%2?WH:'#cfc6b8',{dry:K})});
const pan=(x,y,s)=>at(x,y,s,0,()=>{L(330,40,620,-40,54,K);L(350,34,600,-36,26,'#7A421A');const p=[[-360,-40],[360,-40],[300,110],[-300,110]];poly(p,'#3a3632',6);st([...p,p[0]],24,K);st(circ(0,-40,360,54),20,K);for(let i=0;i<5;i++)L(-250+i*30,20+i*16,200+i*10,24+i*16,6,'#6b645d')});
const night=()=>{for(let i=0;i<14;i++)star(60+(i*173)%980,120+(i*97)%330,9+i%3*7,i%3?WH:Y,T*.5+i)};
const grass=()=>{poly([[-30,1250],[400,1215],[1110,1250],[1110,1960],[-30,1960]],G,10);for(let i=0;i<5;i++)L(-20,1300+i*110,1100,1295+i*110,34,i%2?'#3E8468':'#7DBE98')};
const vines=(k,n=34)=>{const q=rng(12);for(let i=0;i<n;i++){const x0=60+q()*960,h=(420+q()*620),dl=q()*.45,cu=(q()-.5)*460,kk=eo((k-dl)/.55),kc=[K,'#2F6B57','#1f4a3b','#3E8468'][i%4],w=14+q()*20;if(kk<=.02)continue;const p=[];for(let j=0;j<=10;j++){const v=j/10*kk;p.push([x0+Math.sin(v*2.6)*cu+Math.sin(v*9+i)*34+Math.sin(T*2+i)*v*8,1300-v*h])}st(p,w,kc);for(let j=2;j<p.length;j+=2)L(p[j][0],p[j][1],p[j][0]+(j%4?40:-40),p[j][1]-26,9,kc)}};
const cat=(x,y,s,a)=>at(x,y,s,0,()=>{L(-170,60,190,60,34,'#7A421A',{dry:K});L(-110,60,0,-120,28,'#7A421A',{dry:K});L(120,60,0,-120,28,'#7A421A',{dry:K});const c0=Math.cos(a),s0=Math.sin(a);L(-c0*70,-110-s0*-70,c0*250,-110+s0*250,26,'#A8652E',{dry:K});ring(c0*262,-110+s0*262,36,14,K);for(const X of[-130,150]){disc(X,96,46,O);ring(X,96,46,12,K);disc(X,96,10,K)}});
const claw=(x,y,s,cp)=>at(x,y,s,0,()=>{for(const d of[-1,1])st([[0,0],[d*(70+cp*60),44],[d*(70+cp*70),110],[d*(12+cp*90),170]],26,K);for(const d of[-1,1])st([[0,0],[d*(70+cp*60),44],[d*(70+cp*70),110],[d*(12+cp*90),170]],11,'#9AA5AE');disc(0,0,24,R)});
const V={
hook(){bg(T*8,0);const k=C(2),stop=k>.3?eo((k-.3)/.4):0,ap=eo((T+.5)/2)*(1-stop*.12);waves(690,2);
 for(const[x,y,s,i]of[[235,650,.6,0],[850,640,.6,1],[540,745,.86,2]])ship(x+Math.sin(T+i)*10,y+ap*70-stop*50+Math.sin(T*2+i)*8,s*(.8+ap*.25),(i==0?-.25:i==1?.22:.16)*stop+Math.sin(T*1.7+i)*.03,{flip:i==1,crew:stop>.2});
 water(905);waves(880,3);if(stop)rays(540,1120,330,430+stop*130,18,20,Y,T*.2);
 archi(540,1255,.86,{noLegs:1,look:[0,k>.3?0:-.9],angry:1,oh:k>.55&&k<.95,L:stop?[-300,-150-stop*90]:[-230,380],R:stop?[300,-150-stop*90]:[230,380],bend:60,elb:40});
 pop(T+.3,540,215,()=>tx('ROME',0,0,230,R,{ol:K}),-.04);pop(C(2)-.02,540,365,()=>tx('VS 1 GRANDPA',0,0,112,Y,{ol:K,max:900}),.02);say(k-.62,800,800,'NAH',120,-1,R)},
name(){bg(-20,10);const q=eo((C(1)+.1)/.4),f=C(2),bd=f>.1;
 if(bd)rays(540,800,360,620+Math.sin(T*8)*20,22,34,Y,T*.3);
 pop(C(0)-.3,540,240,()=>tx('ARCHIMEDES',0,0,160,R,{ol:WH,max:900}),-.03);
 const qq=bd?1-eo((f-.1)/.25):q;
 at(lerp(540,330,qq),900,lerp(1,.8,qq),0,()=>{for(let i=0;i<3;i++){const p=circ(0,-170,290+i*62,290+i*62,-1.5+i,TAU-1.5+i,50),n=Math.max(2,p.length*eo((t-i*.18)/.7)|0);st(p.slice(0,n),11,[B,PU,Y][i])}archi(0,0,1,{young:1,noLegs:1,look:[qq?.8:0,qq?-.3:0],grin:1,L:bd?[-250,-130]:[-230,410],R:bd?[250,-130]:[lerp(230,320,qq),lerp(400,60,qq)],bend:bd?170:40,elb:bd?90:30});shades(0,-196,1.05,f-.45)});
 if(qq>.05)at(800,690,qq,0,()=>{const s=[[-190,-90],[-60,-60],[190,-110],[130,40],[150,140],[60,110],[-150,20]];poly(s,Y,10);scr(-120,-60,240,130,O,7,9,.8);st([...s,s[0]],17,K);disc(146,100,24,R);ring(146,100,24,9,K);rays(146,100,38,66+Math.sin(T*9)*8,9,8,R);tx('SICILY',0,-160,84,K,{ol:WH});tx('SYRACUSE',60,200,62,R,{ol:WH});tx('287 BC',10,340,110,K,{ol:WH})})},
crown(){const u=C(1),v=C(2);bg(-20,-10);const sh=C(0)>1.5&&u<0?Math.sin(T*50)*7:0;
 king(285,900,.74,{noLegs:0,look:[.8,-.2],angry:1,R:[210,-60],L:[-220,400],bend:60});rays(545,650,150,225+Math.sin(T*8)*14,16,12,O,T*.3);wreath(545+sh,650,1.05,Math.sin(T*2)*.1);
 archi(830,900,.74,{look:[-.8,-.2],oh:C(0)>1.5&&u<.2,L:[-200,u>0?-20:380],R:[220,400],young:0});
 if(v<0)tag(C(0)-1.55,545,330,'FAKE?!',170,R,-.07);
 if(v>-.05)pop(v+.05,560,350,()=>{at(0,0,1.15,-.5+Math.sin(T*8)*.16,()=>{L(0,-30,0,170,34,'#7A421A',{dry:K});poly(box(-110,-110,220,90),'#9AA5AE',5);st([...box(-110,-110,220,90),[-110,-110]],15,K)});const q=eo((v-.15)/.2);if(q>0){L(-180,-150,-180+360*q,-150+320*q,38,R);if(q>=1)L(180,-150,-180,170,38,R)}})},
bath(){bg(0,0);const w=cl((C(1)+.1)/1.1),i=C(2)>.75;if(i)rays(540,620,250,360+Math.sin(T*10)*14,18,20,Y,T*.4);const dn=lerp(-90,0,eo(t/.7));
 archi(540,800+dn,.86,{nude:1,noLegs:1,look:i?[0,-.6]:[Math.sin(T*2)*.5,.9],oh:!i&&w>.2&&w<1,grin:i,eye:i?1.15:1,L:i?[-260,-190]:[-250,170],R:i?[260,-190]:[250,170],bend:50});
 poly([[130,960],[950,960],[880,1330],[210,1330]],WH,8);const wl=950-w*70;poly([[150,wl],[930,wl],[930,985],[150,985]],B,14);st(Array.from({length:14},(_,j)=>[150+j*60,wl+Math.sin(j*1.3+T*5)*12]),14,WH);st([[110,955],[540,962],[970,955]],42,O);st([[130,960],[210,1330],[880,1330],[950,960]],22,K);scr(300,1040,480,210,'#D8CFC2',9,8,.8);st([[250,1335],[235,1385]],40,O);st([[840,1335],[855,1385]],40,O);
 for(let j=0;j<9;j++){const X=130+j*102,k=(T*1.4+j*.37)%1;if(w>.4)drip(X,975,60+k*240*w,11,B)}
 if(w>0&&C(2)<.7){L(1000,960,1000,960-170*w,16,R);st([[965,960-140*w],[1000,960-190*w],[1035,960-140*w]],16,R)}
 say(C(2)-.95,800,410,'BET.',150,-1,R)},
street(){const u=C(0);bg(60-u*22,0);for(let i=0;i<6;i++){const X=((i*300-u*430)%1800+1800)%1800-280;at(X,1240,1,0,()=>{const h=520+(i%3)*90;poly(box(0,-h,220,h),[WH,P,B][i%3],7);st([[0,0],[0,-h],[220,-h],[220,0]],15,K);poly([[-24,4-h],[110,-80-h],[244,4-h]],R);st([[-24,4-h],[110,-80-h],[244,4-h],[-24,4-h]],13,K);poly(box(70,-380,76,110),K);if(i%2){disc(108,-322,34,SK);ring(108,-322,34,9,K);disc(97,-328,7,K);disc(119,-328,7,K);disc(108,-308,9,R)}poly(box(60,-170,96,170),'#7A421A')})}
 L(-30,1262,1110,1262,20,K);const zc=C(3)>.05;
 archi(500+Math.sin(u*2)*30,700+Math.abs(Math.sin(T*11))*-34,.68,{nude:1,walk:T*11,look:[.7,-.2],oh:!zc,grin:zc,eye:1.15,tilt:.08,L:[-250,-150+Math.sin(T*11)*60],R:[270,-190-Math.sin(T*11)*60],bend:70});
 for(let i=0;i<6;i++){const k=(T*2+i*.17)%1;disc(380-k*280,900-Math.sin(k*3)*160+i*50,13*(1-k)+3,B)}
 if(!zc)pop(C(2)-.55,540,260,()=>tx('EUREKA!',0,0,215,R,{ol:K,olw:36,max:900}),-.06);else tag(C(3)-.05,540,260,'ZERO CHILL',150,'#2F6FE4',.04)},
lever(){const k=io((C(2)-.1)/1.1),cp=C(3);bg(0,-60);if(cp<-.1||true)night();
 const a=lerp(-.13,.17,k)+Math.sin(T*3)*.008,px=590,py=1030,ln=(d)=>[px+Math.cos(a)*d,py-26+Math.sin(a)*d];
 poly([[px-90,1230],[px,py],[px+90,1230]],O);st([[px-90,1230],[px,py],[px+90,1230],[px-90,1230]],17,K);
 const A0=ln(350),B0=ln(-370);st([A0,[px,py-26],B0],44,K);st([A0,[px,py-26],B0],24,'#A8652E',{dry:K});
 const ex=B0[0]+30,ey=B0[1]-250;if(k>0&&k<1)rays(ex,ey,255,320,16,14,Y,T*.2);disc(ex,ey,235,'#2C7FB0',6);for(const[x,y,w,h]of[[-120,-110,130,100],[-20,-20,110,150],[70,-130,90,80],[-150,60,90,60]]){poly([[ex+x,ey+y],[ex+x+w*.7,ey+y-16],[ex+x+w,ey+y+h*.5],[ex+x+w*.5,ey+y+h],[ex+x+10,ey+y+h*.6]],G,12)}for(let i=0;i<3;i++)st(circ(ex,ey,235,60+i*70,0,3.14),5,B);ring(ex,ey,235,20,K);for(const d of[-1,1]){disc(ex+d*62,ey-10,34,WH);ring(ex+d*62,ey-10,34,9,K);disc(ex+d*62+8,ey-10-(k>.2?14:-6),13,K)}if(k>.2)disc(ex,ey+70,26,K);else L(ex-30,ey+66,ex+30,ey+66,12,K);
 archi(A0[0]-50,A0[1]-385-(k<.05?0:0),.5,{look:[-.9,0],angry:k>0&&k<1,grin:k>=1,oh:0,L:[-120,560],R:[120,560],bend:60,noLegs:0});
 L(-30,1235,1110,1235,24,WH);
 if(cp>-.05){at(300,1600-560*back((cp+.05)/.35),1,0,()=>king(0,-120,.92,{cap:cp>.6,noLegs:1,angry:1,look:[.5,-.6]}));}
 say(cp-.62,690,390,"THAT'S CAP",92,-1,'#2F6FE4');if(cp<0)pop(C(1)-.05,660,330,()=>tx('EARTH',0,0,130,Y,{ol:K}),-.04)},
ship(){bg(-20,10);const k=io(t/(sc.end-sc.cut-.3)),X=lerp(220,400,k),a=t*4,nc=C(3);
 poly([[-30,1240],[1110,1215],[1110,1960],[-30,1960]],'#DDBB7E',10);for(let i=0;i<5;i++)L(-20,1290+i*110,1100,1280+i*110,30,i%2?'#E9D3A6':'#C99A55');for(let i=0;i<7;i++){disc(60+i*105,1212,30,'#A8652E');ring(60+i*105,1212,30,10,K);L(60+i*105,1212,60+i*105+Math.cos(a)*24,1212+Math.sin(a)*24,6,K)}
 at(X,1060,1,-.03+Math.sin(T*14)*.006,()=>{ship(0,0,1.02,0,{noOars:1,crew:1,sail:Y,mark:''})});
 L(620,350,1040,350,30,'#7A421A');L(1020,350,1020,480,22,K);L(690,350,690,440,18,K);if(C(2)>0&&C(2)<.9)rays(850,470,190,270,18,16,R,T);
 const hx=830+Math.sin(T*6)*24,hy=905;st([[X+300,1030],[620,480]],11,K,{dry:0});st([[750,450],[960,590]],11,K,{dry:0});st([[900,500],[752,470]],11,K,{dry:0});st([[965,480],[hx,hy]],11,K,{dry:0});pulley(690,470,70,a);pulley(1000,540,62,-a);pulley(870,440,46,a*1.4);
 archi(850,910,.52,{L:[(hx-850)/.52-60,(hy+30-910)/.52],R:[(hx-850)/.52+30,(hy-910)/.52],look:[-.9,.1],grin:1,tilt:.1+Math.sin(T*6)*.05,bend:70});
 for(let i=0;i<4;i++){const q=(T*1.5+i*.25)%1;L(X-330-q*70,1150-i*26,X-370-q*110,1146-i*26,9,K)}
 if(nc<0)pop(C(1)-.05,360,270,()=>tx('1 MAN',0,0,140,R,{ol:WH}),-.06);
 else{tag(nc,330,270,'NO CAP',130,R,-.06);const q=nc;capHat(300+q*60,560-Math.sin(cl(q)*3)*120,.8,q*5)}},
rome(){bg(0,30);const z=eo(t/1.1);for(let r=0;r<2;r++)for(let i=0;i<4;i++)roman(130+i*280+(r?0:-120),lerp(760,640,z)+r*300+Math.abs(Math.sin(T*7+i+r))*-16,.5+r*.2,{walk:T*7+i,shield:1,sword:1,lx:0});pop(t-.15,540,260,()=>tx('ROME',0,0,250,Y,{ol:K,olw:40}),-.03)},
old(){const v=C(2)>.05,k=eo((C(2)-.05)/.3);if(v){bg(0,0,'rome');rays(540,700,330,640+Math.sin(T*12)*24,24,40,Y,T*.4)}else bg(-60,-30,'name');
 const sl=C(1)<.1;archi(540+(v?Math.sin(T*60)*5:0),850,lerp(.95,1.12,k),{noLegs:v,look:v?[0,.1]:[Math.sin(T*2)*.6,0],angry:!sl,blink:!v&&C(1)>-.35&&C(1)<.15,eye:v?1.2:1,L:v?[-300,-80]:[-240,400],R:v?[300,-80]:[270,300],bend:v?130:40,elb:v?70:30});
 if(!v){L(810,1090,825,1720,30,'#7A421A',{dry:K});pop(C(0)-.7,540,240,()=>tx('70+',0,0,290,R,{ol:WH}),.05)}
 tag(C(2)-.3,540,235,'VIOLENCE',190,K,-.04,R)},
stones(){bg(-20,-20,'claw');const sk=cl((t-1.75)/.7);waves(960,1);for(const[x,s,i]of[[840,.72,0]])ship(x,900+sk*170+Math.sin(T*2)*8,s,sk*.55+Math.sin(T*2)*.03,{flip:1,crew:1});water(1010);waves(1000,3);wall(-40,820,540,520);
 const cy=(t*.95)%1,sw=cy<.18?lerp(-3.5,-1.2,cy/.18):lerp(-1.2,-3.5,eo((cy-.18)/.6));cat(300,680,.95,sw);archi(105,650,.32,{noLegs:1,angry:1,grin:1,look:[.9,0],R:[300,-90],L:[-200,350]});
 for(let i=-1;i<3;i++){const q=(t*.95-i-.16)/.62;if(q>0&&q<1){const X=lerp(360,820,q),Yy=lerp(470,900,q*q)-Math.sin(q*3.14)*300;disc(X,Yy,54,'#8d867c');scr(X-30,Yy-26,60,50,K,5,6,.8);ring(X,Yy,54,13,K);for(let j=1;j<4;j++)L(X-j*36,Yy-20+j*9,X-j*36-24,Yy-14+j*12,9,K)}const e=q-1;if(e>0&&e<.45){rays(820,880,60,150+e*340,14,24,i%2?R:Y,i);for(let j=0;j<8;j++)disc(820+Math.cos(j)*e*600,860+Math.sin(j*2)*e*300+e*e*500,12,'#7A421A')}}
 pop(t-.35,540,235,()=>tx('INCOMING!',0,0,170,R,{ol:WH,max:900}),-.04)},
claw(){const u=C(1),li=C(2),v=C(3);bg(-20,-20);const lift=eo((li-.02)/.75),dropT=v-.45,dr=dropT>0?cl(dropT/.45):0,cx=440,wy=1120,clY=dr?380:lerp(lerp(120,860,eo((u+.55)/.8)),480,lift);
 wall(830,560,290,800);archi(985,445,.32,{noLegs:1,look:[-.9,.3],grin:1,L:[-280,-60],R:[230,200],angry:1});
 const tipY=lerp(370,320,lift);st([[1000,520],[840,430],[cx,tipY]],38,K);st([[1000,520],[840,430],[cx,tipY]],20,'#A8652E');L(840,560,840,420,30,K);pulley(cx,tipY,40,T*5);L(cx,tipY,cx,clY,12,K,{dry:0});claw(cx,clY,u<-.55?1.5:1.15,dr||u<.35?.5+.15*Math.sin(T*9)*(u<0):.18);
 const g=Math.max(0,lift);let sx=250,sy=1090,rt=-1.25*g+Math.sin(T*8)*.05*g;
 if(g>0){const bx=290*.88,by=-10*.88,hy=clY+150;const X=cx-(Math.cos(rt)*bx-Math.sin(rt)*by),Yy=hy-(Math.sin(rt)*bx+Math.cos(rt)*by);sx=lerp(250,X,eo(g*2));sy=lerp(1090,Yy,eo(g*2))}else if(u>.35)sx+=Math.sin(T*40)*5;
 if(dr){const e=dr*dr;sy=lerp(sy,1180,e);rt=lerp(-1.25,-3.0,e);sx=lerp(sx,400,e)}
 if(!dr||dr<1)ship(sx,sy,.88,rt,{crew:u>.2,noOars:g>.1});
 if(g>.3&&dr<1)for(let i=0;i<3;i++){const q=(T*.9+i*.33)%1;at(sx-60+i*70,sy+120+q*q*330,.8,q*5+i,()=>{disc(0,-30,20,SK);ring(0,-30,20,8,K);L(0,-10,0,40,14,K);L(-30,10,30,10,10,K);L(0,40,-20,75,10,K);L(0,40,20,75,10,K)})}
 water(wy);if(dr>=1){const q=dropT-.45;ship(400,1185+Math.sin(T*3)*8+q*24,.88,-3.05,{noOars:1,noSail:1});for(let i=0;i<16;i++){const a=-Math.PI*(.08+.84*i/15),d=eo(q/.5)*(260+(i*53)%170),X=400+Math.cos(a)*d,Yy=1130+Math.sin(a)*d+q*q*420;if(Yy<1200)disc(X,Yy,12+(i*7)%20,i%2?WH:B)}for(let i=0;i<3;i++){const X=170+i*250;disc(X,1235+Math.sin(T*5+i)*10,24,SK);ring(X,1235+Math.sin(T*5+i)*10,24,8,K);L(X-20,1255,X-46,1200+Math.sin(T*12+i)*14,10,K);L(X+20,1255,X+46,1200-Math.sin(T*12+i)*14,10,K)}}
 waves(wy,3);if(dropT<.4)pop(C(0)-.55,470,170,()=>tx('THE CLAW',0,0,140,R,{ol:WH}),-.02);tag(dropT-.4,470,190,'YEET!',210,R,-.08)},
how(){bg(0,20);const h=C(2);if(h<0){const D=(p,i,w=10,k=WH)=>{const q=resample(p,14),n=Math.max(2,q.length*eo((t-i*.09)/.4)|0);if(t>i*.09)st(q.slice(0,n),w,k)};
 D([[300,1230],[300,560]],0,14);D([[180,1230],[300,900],[420,1230]],1,12);D([[120,700],[300,560],[860,330]],2,16);D(circ(300,560,56),3,10,Y);D(circ(860,330,44),3,10,Y);D([[860,370],[860,720]],4,8);D([[860,720],[770,770],[760,850],[830,910]],5,14,Y);D([[860,720],[950,770],[960,850],[890,910]],5,14,Y);D(box(60,700,130,140).concat([[60,700]]),4,12);D([[620,1230],[980,1230],[1010,1130],[590,1130],[620,1230]],6,10,B);
 if(t>.5)gear(560,900,110,16,T,WH,8);if(t>.6)gear(700,985,58,9,-T*1.78,B,7);[[470,640,230],[690,620,170],[210,1020,170],[880,1060,190]].forEach(([x,y,z],i)=>pop(C(1)-i*.16,x,y,()=>tx('?',0,0,z,i%2?Y:R,{ol:K}),(i%2?.2:-.2)));pop(t-.05,540,215,()=>tx('HOW?',0,0,220,Y,{ol:K}),-.04)}
 else pop(h+.2,540,760,()=>{const hd=[[-230,-130],[-215,190],[-150,330],[-60,350],[-60,560],[190,560],[180,330],[250,190],[262,110],[320,60],[260,-10],[240,-130]];poly(hd,SK,8);st([...hd],22,K);disc(170,40,34,WH);ring(170,40,34,10,K);disc(180,44,13,K);L(120,-24,220,-34,16,K);L(170,220,250,214,13,K);poly([[-270,-120],[-230,-330],[0,-450],[230,-330],[262,-120]],Y,8);st([[-270,-120],[-230,-330],[0,-450],[230,-330],[262,-120],[-270,-120]],22,K);L(-300,-112,350,-108,42,Y,{dry:K});
   const rm=box(-190,-330,360,210);poly(rm,'#F4E3C3',5);st([...rm,rm[0]],16,K);L(-10,-330,-10,-290,10,K);claw(-10,-296,.72,.35+.2*Math.sin(T*6));poly(box(-170,-160,90,40),B);poly(box(90,-170,60,50),R)},0);
 tag(C(3)-.1,540,215,'RENT: $0',170,G,-.04)},
ray(){const f=C(1),fk=f>.08;bg(-20,-10,'loot');disc(180,280,110,Y);rays(180,280,130,190+Math.sin(T*7)*12,14,16,O,T*.3);
 ship(800,930+Math.sin(T*2)*8,.95,Math.sin(T*2)*.03,{flip:1,crew:1});if(!fk&&t>.7)for(let i=0;i<4;i++)flame(680+i*80,900,.8+.3*cl((t-.7)*2),i);water(1040);waves(1030,3);wall(-40,900,430,430);
 if(!fk){const k=eo((t-.25)/.35);c.save();c.globalAlpha=.55+.2*Math.sin(T*22);for(const[y,w]of[[600,70],[730,70]])st([[260,y],[lerp(260,790,k),lerp(y,820,k)]],w,Y,{dry:WH});c.restore()}
 for(const y of[600,730]){L(215,y,215,900,16,K);at(230,y,1,-.2,()=>{const p=circ(0,0,46,92);poly(p,'#D9A441',4);st(p,16,K);L(-16,-40,10,30,9,WH)})}
 archi(125,775,.38,{noLegs:1,look:fk?[0,0]:[.9,0],grin:!fk,L:fk?[-270,40]:[-200,350],R:fk?[270,40]:[200,60],bend:60});
 if(fk){shades(800,770,.9,f-.45);const q=f-.1;pop(q,560,520,()=>{st([...box(-330,-120,660,240),[-330,-120]],26,R);tx('FAKE',0,6,270,R,{ol:WH,olw:30})},-.16)}
 tag(C(2)-.05,650,1160,'MY BAD',110,PU,-.04)},
rope(){const r=C(1),u=C(2);if(r<-.1){bg(0,0,'rome');for(let i=0;i<5;i++)flame(230+i*150,1330,1.25,i);[[330,0],[540,1],[750,2]].forEach(([x,i])=>roman(x,830+Math.abs(Math.sin(T*9+i*2))*-60,.6,{panic:1,arm:1,walk:T*12+i*2,tilt:Math.sin(T*9+i)*.12,lx:Math.sin(T*9)*12}));pan(520,1140,1.02);for(let i=0;i<9;i++){const q=(T*1.7+i*.31)%1;disc(260+i*66,1090-q*170,9*(1-q)+2,Y)}tag(t-.55,540,250,'COOKED',200,O,-.05);return}
 bg(40-t*12,0);wall(-40,420,1160,470);archi(790,330,.33,{noLegs:1,grin:1,look:[-.6,.9],L:[-260,120],R:[230,260]});wall(-40,420,1160,470);
 const sw=Math.sin(T*2.4)*28,ln=lerp(0,330,eo((r-.1)/.35));if(ln>5){st([[700,360],[690,470],[690+sw*.4,430+ln*.6],[690+sw,430+ln]],22,K,{dry:0});st([[700,360],[690,470],[690+sw*.4,430+ln*.6],[690+sw,430+ln]],10,Y,{dry:K});disc(690+sw,440+ln,22,Y);ring(690+sw,440+ln,22,8,K)}
 L(-30,1290,1110,1290,20,K);const go=Math.max(0,u-.05);[[210,0],[530,1],[850,2]].forEach(([x,i])=>{const f=go>i*.08,q=f?(go-i*.08):0,p=r>.5;roman(x-q*q*420-q*200,860+(f?-Math.abs(Math.sin(T*15+i))*26:0),.56,{walk:f?T*15+i:0,panic:p,flip:f?-1:1,lx:p?8:14,ly:r>.1?-14:0,tilt:f?-.14:0,shield:!p,arm:p})});
 if(r>.5)[[230,560],[540,530]].forEach(([x,y],i)=>pop(r-.5-i*.1,x,y,()=>tx('!!',0,0,170,R,{ol:WH}),i?.1:-.1));pop(u-.1,540,215,()=>tx('JUST A ROPE',0,0,150,K,{ol:WH,max:880}),-.02)},
party(){const p=C(1),g=C(2);if(p<-.1){bg(0,0,'loot');for(let i=0;i<3;i++)roman(230+i*310,830,.68,{lx:Math.sin(T*2+i)*14,ly:-10,shield:1,tilt:Math.sin(T*1.5+i)*.04});L(-30,1340,1110,1340,20,K);at(540,330,1,0,()=>{disc(0,0,150,WH);ring(0,0,150,20,K);for(let i=0;i<12;i++)L(Math.cos(i/12*TAU)*112,Math.sin(i/12*TAU)*112,Math.cos(i/12*TAU)*132,Math.sin(i/12*TAU)*132,9,K);L(0,0,Math.cos(T*9)*104,Math.sin(T*9)*104,12,R);L(0,0,Math.cos(T*1.8)*70,Math.sin(T*1.8)*70,16,K)});return}
 if(g<-.05){bg(0,0);night();for(let j=0;j<2;j++){st(Array.from({length:13},(_,i)=>[i*92-10,330+j*110+Math.sin(i/12*3.14*3)**2*46]),8,WH);for(let i=0;i<12;i++)disc(40+i*92,356+j*110+Math.sin((i+.5)/12*3.14*3)**2*46,22,[Y,R,B,PU,O][(i+j+Math.floor(T*4))%5])}
  [[200,.5,R],[540,.62,G],[880,.5,PU]].forEach(([x,s,k],i)=>{const m=Math.sin(T*8+i*2);archi(x+m*24,(i==1?830:900)-Math.abs(m)*50,s,{young:1,sash:k,grin:1,tilt:m*.14,L:[-260,-160+m*90],R:[260,-160-m*90],bend:80,walk:T*8+i,blink:i==2})});L(-30,1340,1110,1340,24,'#6b4a86');amph(380,1230,.9,K,.2,O);amph(710,1240,.8,K,-.3,R);
  for(let i=0;i<26;i++){const y=(T*260+i*131)%1300;poly(box((i*217)%1060+Math.sin(T*3+i)*24,y,18,26),[Y,R,B,WH,PU][i%5],3)}tag(p-.75,540,215,'PARTY!',170,PU,-.04);return}
 bg(0,40,'party');night();wall(-40,900,1160,500);archi(420,720,.72,{young:1,sash:B,blink:1,oh:Math.sin(T*3)>0,tilt:-.2+Math.sin(T*1.6)*.1,L:[-210,330],R:[270,200],noLegs:1});amph(660,860,1.15,K,.7+Math.sin(T*1.6)*.1,O);wall(-40,900,1160,500);
 for(let i=0;i<3;i++){const q=(T*.6+i*.33)%1;tx('Z',600+q*170,560-q*250,70+q*90,WH,{ol:K})}for(let i=0;i<2;i++){const k=eo((g-.7-i*.25)/.4);if(k>0)at(860-i*230,1120-k*250,.42,0,()=>{poly([[-122,-190],[-112,-300],[0,-345],[112,-300],[122,-190]],'#C98A2B',6);roman(0,0,1,{lx:-12,ly:-6})})}
 if(g>.6)wall(-40,1010,1160,390);tag(g-.35,540,235,'NOT LOCKED IN',130,R,.03)},
fall(){bg(0,20-t*16);disc(850,470,110,O);ring(850,470,110,12,R);for(let i=0;i<5;i++)flame(130+i*205,610,1.35+((i*37)%5)*.12+t*.15,i);wall(-40,600,1160,800,{col:'#B99A66'});
 [[250,0],[560,1],[860,2]].forEach(([x,i])=>{L(x-60,1400,x-44,480,20,K);L(x+60,1400,x+44,480,20,K);for(let j=0;j<11;j++)L(x-56,1360-j*84,x+56,1356-j*84,14,'#A8652E',{dry:K});for(let j=0;j<2;j++){const y=1150-t*230-i*70+j*430;if(y>330)roman(x,y,.44,{walk:T*12+i+j*2,sword:1,arm:1,lx:0,ly:-12})}});
 for(let i=0;i<16;i++){const y=1300-((T*230+i*97)%1150);disc(70+(i*211)%950+Math.sin(T*3+i)*20,y,5+i%5*2,i%2?Y:O)}pop(t-.2,540,225,()=>tx('212 BC',0,0,200,Y,{ol:K}),.03)},
death(){const u=C(2),end=C(4)-.15;bg(0,0);
 for(let i=0;i<4;i++)ring(430,1080,90+i*70,9,i%2?'#8b5a2b':K,{ry:(90+i*70)*.42});L(150,1080,710,1080,7,K);L(430,960,430,1200,7,K);st([[430,960],[250,1110],[640,1130],[430,960]],8,R);
 const sh=eo((u+.1)/.8),nt=C(4)>-.25;if(sh>0){c.save();c.globalAlpha=.42*sh;const X=lerp(1500,900,sh);poly([[X-90,1330],[X-330,760],[X-480,700],[X-500,520],[X-350,430],[X-250,560],[X-230,690],[X+60,760],[X+260,1330]],K,8);c.restore()}
 const dw=Math.sin(T*5)*!nt;archi(430,690,.66,{look:nt?[.9,-.6]:[-.1,1],eye:nt?1.15:1,L:[-210,400],R:[60+dw*50,520],noLegs:1});L(470+dw*33,1035,440,1130,12,'#7A421A',{dry:0});
 if(sh<=0)pop(C(0)-.9,790,330,()=>{poly([[-190,-110],[190,-120],[200,90],[20,96],[-60,180],[-60,96],[-196,90]],WH,6);st([[-190,-110],[190,-120],[200,90],[20,96],[-60,180],[-60,96],[-196,90],[-190,-110]],14,K);tx('ALIVE!',0,-14,110,R)},.04);
 if(C(3)>0&&!nt)['πr²','2πr','V = 2/3'].forEach((s,i)=>{const q=(C(3)*.8-i*.25);if(q>0){c.save();c.globalAlpha=cl(1.6-q);c.font='700 76px "DejaVu Sans"';c.fillStyle=[K,R,PU][i];c.fillText(s,60+i*170,420-q*90+i*30);c.restore()}});
 if(sh>0)roman(lerp(1320,880,sh),640,.85,{arm:1,sword:1,lx:-16,flip:-1,walk:sh<1?T*8:0});
 if(end>0){const k=[eo(end/.16),eo((end-.12)/.16),eo((end-.3)/.5)];st([[-80,1500],[lerp(-80,540,k[0]),lerp(1500,900,k[0])],[lerp(-80,1180,k[0]),lerp(1500,240,k[0])]],210,R,{dry:'#7d120c',cap:'butt'});if(k[1]>0)st([[1180,1350],[lerp(1180,540,k[1]),lerp(1350,860,k[1])],[lerp(1180,-80,k[1]),lerp(1350,420,k[1])]],170,'#A81912',{dry:K,cap:'butt'});if(k[2]>0)for(let j=0;j<9;j++)st([[-80,90+j*230],[lerp(-80,540,k[2]),110+j*230],[lerp(-80,1180,k[2]),80+j*230]],270,K,{cap:'butt',dry:'#2c2622',r:rng(j+3)})}},
fumble(){bg(0,0,'eclipse_');roman(540,880,1.12,{panic:1,lx:Math.sin(T*3)*6,ly:-12,tilt:Math.sin(T*2)*.03});for(const d of[-1,1])for(let i=0;i<3;i++){const q=(T*1.3+i*.33)%1;disc(540+d*(60+q*40),770+q*330,15,B)}
 const k=cl((t-.45)/.28);if(t>.45){const y=lerp(-500,330,k*k);at(540,y,1,k<1?.1:-.05,()=>{L(-130,-240,-120,170,130,K,{dry:0});L(-130,150,190,150,130,K,{dry:0});L(-130,-230,-120,160,92,R);L(-130,150,180,150,92,R)});if(k>=1)rays(540,300,370,500+Math.sin(T*9)*14,18,22,Y)}},
grave(){const u=C(1);bg(-10,10);if(u>0)rays(540,560,310,420+Math.sin(T*8)*14,20,18,Y,T*.25);grass();
 if(u>0){const k=back(u/.3),m=Math.sin(T*7)*16;for(const d of[-1,1])ol([[540+d*160,640],[540+d*lerp(160,370,k),690],[540+d*lerp(160,350,k),lerp(690,470-m,k)]],34*k+4,SK),disc(540+d*lerp(160,330,k),lerp(690,440-m,k),44*k,SK),ring(540+d*lerp(160,330,k),lerp(690,440-m,k),44*k,12,K),disc(540+d*lerp(160,280,k),655,50*k,SK)}
 tomb(540,870,1.12,{q:back((C(0)-.95)/.4)});if(u>0)shades(540,600,.95,u-.35);tag(u-.55,540,230,'FLEX = 2/3',140,PU,-.03)},
forgot(){const g=C(1);if(g<-.1){bg(0,0,'eclipse_');at(540,840,.93,-.04+Math.sin(T*2)*.01,()=>{const q=box(-300,-580,600,1130);poly(q,'#0b0a09',10);st([...q,q[0]],34,K);poly(box(-262,-520,524,1010),'#EAF3F7',4);poly(box(-262,-520,524,120),B,4);tx('SYRACUSE',0,-458,72,K);
   [['hey',.05],['hello??',.45],['i saved u',.85],['from ROME',1.0]].forEach(([s,w],i)=>pop(C(0)-w,60,-330+i*150,()=>{c.font='66px PM';const m=c.measureText(s).width/2+34;poly(box(200-m*2,-54,m*2,108),'#2F6FE4',8);tx(s,200-m,2,66,WH,{steady:1})}));if(C(0)>1.3)tx('SEEN. 212 BC',90,250,54,R);});tag(C(0)-1.15,540,175,'GHOSTED',170,R,.03);return}
 const k=cl((g+.1)/1.4);bg(-10,10,'grave');grass();tomb(540,870,1.12);vines(k);pop(g-1.15,540,270,()=>tx('LOST',0,0,250,R,{ol:WH}),-.05)},
cicero(){const f=C(1);bg(-10,10,'grave');grass();tomb(540,870,1.12);const op=eo((f-.1)/.6);
 c.save();c.beginPath();c.rect(-40,0,lerp(1200,330,op),H);c.clip();vines(1);c.restore();if(op>0){c.save();c.beginPath();c.rect(lerp(1100,760,op),0,600,H);c.clip();c.translate(120*op,0);vines(1);c.restore()}
 if(f<0){pop(t,540,430,()=>tx('PLOT',0,0,250,R,{ol:WH}),-.05);pop(t-.35,540,680,()=>tx('TWIST',0,0,250,Y,{ol:K}),.05)}
 else{archi(lerp(1300,880,op),760,.62,{young:1,noLegs:0,look:[-.9,0],oh:f<1.2,grin:f>=1.2,L:[-330,-40],R:[230,380],eye:1.15,sash:R});if(f>.5)rays(540,600,250,340,18,16,Y,T*.3);say(f-.75,725,300,'FOUND HIM!',80,1);pop(f-1.2,215,430,()=>tx('75 BC',0,0,105,R,{ol:WH}),-.05)}},
book(){const sc1=C(1),pr=C(2),no=C(3);bg(0,-10);const q=[[-20,0]];at(540,830,1,0,()=>{poly([[-460,-380],[-20,-350],[0,-330],[20,-350],[460,-380],[460,350],[20,380],[0,396],[-20,380],[-460,350]],'#7A421A',8);poly([[-430,-350],[0,-318],[430,-350],[430,320],[0,356],[-430,320]],'#EFD9A8',7);st([[0,-318],[0,356]],12,'#8b5a2b');for(const d of[-1,1])scr(d*230-170,-280,340,540,'#DDBB7E',14,9,.35);
  const er=cl(sc1/1.3),gh=(al)=>{c.save();c.globalAlpha=al;ring(-215,-130,120,10,K);L(-335,-130,-95,-130,7,K);st([[-215,-250],[-319,-70],[-111,-70],[-215,-250]],8,R);for(let i=0;i<5;i++)L(-370,70+i*46,-70-(i%2)*50,72+i*46,9,K);st([...box(110,-250,210,230),[110,-250]],10,K);ring(215,-135,100,9,R);for(let i=0;i<5;i++)L(70,50+i*48,370-(i%3)*50,50+i*48,9,K);c.restore()};
  gh(lerp(1,.13,er));if(sc1>0&&er<1){const X=lerp(-380,330,er),Yy=-60+Math.sin(T*16)*230;for(let i=0;i<7;i++)disc(X+(i*37)%90-40,Yy+40+(i*53)%110,8,K);at(X,Yy,1,.5,()=>{poly([[-16,-30],[70,-190],[110,-170],[30,10]],'#DDE5EA',4);st([[-16,-30],[70,-190],[110,-170],[30,10],[-16,-30]],11,K);L(92,-184,150,-300,44,'#7A421A',{dry:K})})}
  if(pr>-.1){const n=cl((pr+.1)/1.0);for(const d of[-1,1])for(let i=0;i<9;i++){const k=cl(n*9-i);if(k>0)st(Array.from({length:14},(_,j)=>[d*230-165+j*25*k,-250+i*62+(j%2?-9:9)]),9,d<0&&i==0?R:'#4a2f1a',{dry:0})}L(-215,-330,-215,-268,14,R);L(-240,-308,-190,-308,14,R)}
  if(no>0){const X=-215+Math.sin(T*1.6)*22,Yy=-120+Math.cos(T*1.3)*16,k=back(no/.35);if(k>0){at(X,Yy,k,0,()=>{L(120,130,300,330,60,K,{dry:0});L(130,140,290,318,34,R)});c.save();c.beginPath();c.arc(X,Yy,185*k,0,TAU);c.clip();c.fillStyle='#FFF1C9';c.fillRect(-460,-400,920,800);gh(1);c.restore();ring(X,Yy,185*k,26,K);ring(X,Yy,185*k,10,Y)}}});
 if(sc1<0)pop(t-.1,540,270,()=>tx('LOST BOOK',0,0,170,R,{ol:WH,max:900}),-.04);else if(no>0)pop(no-.45,540,260,()=>tx('1906',0,0,240,R,{ol:WH}),.04);else if(pr>0)pop(pr-.1,540,270,()=>tx('BRUH.',0,0,210,PU,{ol:WH}),-.05)},
end(){const u=C(1),gg=C(2),z=1+eo((u+.25)/.8)*.5,g=T*1.4;bg(20-t*10,0);c.save();c.translate(540,820);c.scale(z,z);c.translate(-540,-lerp(820,930,(z-1)/.5));
 rays(540,860,420,560+Math.sin(T*6)*16,22,20,Y,T*.2);robot(540,660,.98,{look:[0,u>0?1:.4+Math.sin(T*3)*.3],mouth:u>0?.8:.2,hair:1.1,L:[-265,250],R:[265,250],bend:70,g});
 const X=540,Y0=860,k=eo((C(0)-.5)/.5);if(k>0){const q=box(X-128*k,Y0-128,256*k,300);poly(q,'#F2D26B',4);c.save();c.beginPath();c.rect(X-128*k,Y0-128,256*k,300);c.clip();gear(X-80,Y0-70,62,14,g,K,7);gear(X+82,Y0-62,54,12,-g*14/12+.2,R,7);gear(X-88,Y0+118,58,13,-g,PU,7);gear(X+90,Y0+116,56,12,g*1.1,K,7);
  if(u>-.15){const s=.36*back((u+.15)/.4),yy=Y0+122-28*back((u+.15)/.4);at(X,yy,s,Math.sin(T*3)*.04,()=>{archi(0,0,1,{noLegs:1,grin:1,look:[Math.sin(T*2)*.5,0],L:[-250,-60+Math.sin(T*9)*70],R:[230,330]});shades(0,-196,1.05,gg-.1)})}c.restore();st([...q,q[0]],13,WH);st([...q,q[0]],6,K);poly([[X+128*k,Y0-128],[X+218*k,Y0-160],[X+218*k,Y0+200],[X+128*k,Y0+172]],'#2a2420',4);st([[X+128*k,Y0-128],[X+218*k,Y0-160],[X+218*k,Y0+200],[X+128*k,Y0+172]],8,WH)}
 c.restore();if(gg>0){tag(gg-.1,540,1240,'THE G.O.A.T.',150,R,-.04);pop(gg-.35,875,1000,()=>goat(0,0,.8))}}};
const h=(n,i,d)=>by(n).ch[i][0]+d;
require('../../lib/neo/player.js')({S,total:J.total,draw:(x,TT,tt,q)=>{c=x;T=TT;t=tt;sc=q;V[q.id]()},hits:[h('hook',2,.35),h('name',2,.8),h('crown',0,1.6),h('bath',2,.8),h('street',2,.55),h('lever',3,.65),h('ship',3,.05),h('old',2,.3),h('stones',0,.73),h('stones',0,1.78),h('claw',3,.9),h('ray',1,.15),h('rope',0,.5),h('fumble',0,.62),h('death',4,-.1),h('end',2,.1)]});
