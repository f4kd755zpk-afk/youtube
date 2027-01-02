// Drawing helpers and sets carried over from episode 1
const D=require('../ep01/cast.js'),{INK,P,E,R,L,T,at,who,full,head,hand,C}=D;const cues=require(process.cwd()+'/cues.json');
const Q={};cues.lines.forEach(l=>Q[l.id]=l);const A=i=>Q[i].a,B=i=>Q[i].b;const {sin,cos,PI,min,max,abs,floor}=Math;
const cl=(v,a=0,b=1)=>min(b,max(a,v)),ez=v=>{v=cl(v);return v*v*(3-2*v)},back=v=>{v=cl(v)-1;return v*v*(2.7*v+1.7)+1},mix=(a,b,v)=>a+(b-a)*v;
const rnd=i=>{const v=sin(i*127.1+3.3)*43758.5453;return v-floor(v)};let x;
const say=(w,t)=>{for(const l of cues.lines)if(l.who===w&&t>=l.a&&t<l.b){const f=(t-l.a)*30,i=floor(f);const v=mix(l.m[i]||0,l.m[i+1]||0,f-i);return v<.12?0:v}return 0};
const cam=(cx,cy,z,r=0)=>{x.translate(960,540);x.scale(z,z);x.rotate(r);x.translate(-cx,-cy)};
const G=(a,b,c0,c1,h=1080)=>{const g=x.createLinearGradient(0,a,0,b);g.addColorStop(0,c0);g.addColorStop(1,c1);return g};
const RG=(cx,cy,r,c0,c1)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,c0);g.addColorStop(1,c1);return g};
const fill=(c,a=-600,b=-600,w=3200,h=2400)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
const pop=(t,t0,px,py,f,r=0)=>{const v=back((t-t0)/.28);if(t>=t0)at(px,py,max(.01,v),r,f)};
const vig=(a=.5)=>{x.save();x.setTransform(1,0,0,1,0,0);const g=x.createRadialGradient(960,520,480,960,540,1180);g.addColorStop(0,'rgba(12,4,28,0)');g.addColorStop(1,`rgba(12,4,28,${a})`);fill(g);x.restore()};
const screen=f=>{x.save();x.setTransform(1,0,0,1,0,0);f();x.restore()};
const shake=(t,t0,d,a)=>{const v=t>=t0&&t<t0+d?a*(1-(t-t0)/d):0;x.translate(sin(t*91)*v,cos(t*77)*v)};
const dust=(t,n=26,c='rgba(255,236,190,.35)')=>screen(()=>{for(let i=0;i<n;i++){const a=(rnd(i)*1920+t*(8+rnd(i+9)*18))%1920,b=(rnd(i+50)*1080+sin(t*.6+i)*26+1080-t*9*rnd(i+7))%1080;E(a,b,2+rnd(i+3)*4,2+rnd(i+3)*4,c,0)}});
function hud(t,o={}){screen(()=>{R(48,44,210,78,18,'#17101f',0);T(o.day||'DAY 1',153,84,42,'#fff',{st:0});const lw=(o.cash||'').length>6;R(274,44,lw?410:330,78,18,'#17101f',0);T('CASH',350,84,30,'#8ed08a',{st:0});T(o.cash||'$12',lw?544:500,85,48,'#ffe21f',{st:0});if(o.need){const v=back((t-o.need)/.3);if(t>o.need)at(1600,83,v,0,()=>{R(-270,-39,540,78,18,'#c8321f',0);T(o.needs||'NEEDED $48,000',0,1,46,'#fff',{st:0})})}})}
const label=(s,t,t0)=>screen(()=>{const v=ez((t-t0)/.3);x.globalAlpha=v;R(48-60*(1-v),44,60+s.length*31,78,18,'#17101f',0);T(s,78-60*(1-v),84,42,'#ffe21f',{st:0,al:'left'})});

function fridge(){ // centre origin, 380x780
 R(-190,-390,380,780,36,G(-390,390,'#d9f3e6','#93c9b4'),12);x.fillStyle='rgba(23,60,60,.14)';x.fillRect(110,-384,74,768);
 L([[-184,-130],[184,-130]],10,INK,0);R(-160,-330,24,130,12,'#f4f4f4',7);R(-160,-90,24,190,12,'#f4f4f4',7);T('FROSTY',40,-330,38,'#c8321f',{st:0});
 at(40,40,1,.08,()=>{R(-70,-60,140,120,4,'#fff',5);E(0,-6,26,26,'#ffd54a',5);for(let i=0;i<8;i++){const a=i*PI/4;L([[cos(a)*36,-6+sin(a)*36],[cos(a)*48,-6+sin(a)*48]],6,'#ffb01f',0)}});E(40,-26,10,10,'#e34b5f',5);E(120,-230,14,14,'#2fa7e0',5)}
function stairBG(t,ok){ // wide stairwell
 fill(G(0,1080,'#4e8f96','#2d5870'));for(let i=-4;i<26;i++){x.fillStyle='rgba(255,255,255,.055)';x.fillRect(i*90,-600,44,2400)}
 // window with light
 R(180,70,250,300,12,'#ffe9a6',14,'#3b2430');L([[305,76],[305,364]],12,'#3b2430',0);L([[186,215],[424,215]],12,'#3b2430',0);
 x.fillStyle='rgba(255,233,160,.16)';x.beginPath();x.moveTo(180,70);x.lineTo(430,70);x.lineTo(1300,1080);x.lineTo(700,1080);x.fill();
 if(!ok)at(1560,130,1,.02,()=>{R(-85,-60,170,130,8,'#3b2430',0);R(-68,-44,136,98,2,'#e8c891',0);T('3RD FL',0,6,32,'#3b2430',{st:0})});
 // railing behind
 for(let i=0;i<13;i++){const a=280+i*140,b=1010-i*76;L([[a,b],[a,b-250]],16,'#8a5230',6)}L([[200,800],[2100,-228]],30,'#a8683c',8);
 // steps
 for(let i=13;i>=-2;i--){const a=120+i*140,b=1040-i*76;x.fillStyle=i%2?'#c98850':'#d3935a';x.beginPath();x.rect(a,b,2200,900);x.fill();x.fillStyle='#e9b077';x.fillRect(a,b,2200,20);x.strokeStyle=INK;x.lineWidth=8;x.beginPath();x.moveTo(a,b+76);x.lineTo(a,b);x.lineTo(a+140,b);x.stroke()}
}
function burst(t,c0,c1,cx=960,cy=600){fill(c0);x.fillStyle=c1;for(let i=0;i<16;i++){const a=i*PI/8+t*.12;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+cos(a)*2400,cy+sin(a)*2400);x.lineTo(cx+cos(a+PI/16)*2400,cy+sin(a+PI/16)*2400);x.fill()}fill(RG(cx,cy,800,'rgba(255,255,255,.45)','rgba(255,255,255,0)'))}
function house(s=1){R(-300,-160,600,400,8,G(-160,240,'#e9c08a','#cf9a64'),10);for(let i=1;i<7;i++)L([[-292,-160+i*56],[292,-160+i*56]],4,'rgba(90,50,20,.28)',0);
 P('M-360,-150 L0,-400 L360,-150Z','#9c3f35',10);P('M-250,-190 L0,-360 L250,-190',0,6,'#7d2f28');R(150,-390,64,120,4,'#8a5a48',9);
 R(-60,30,120,210,6,'#4b7a5a',9);E(36,140,8,8,'#ffd54a',5);for(const a of[-220,130]){R(a,-60,96,110,6,'#ffe28a',9);L([[a+48,-56],[a+48,46]],7,INK,0);L([[a+4,-6],[a+92,-6]],7,INK,0)}
 L([[-120,250],[120,250]],20,'#8a5230',7);L([[-262,-20],[-240,16]],5,'#7a4b30',0);R(-215,96,86,46,4,'#c98a55',5);L([[-205,106],[-140,132]],5,INK,0)}
function sign(t,t0,l1,l2){const v=t<t0?0:back((t-t0)/.25);if(v)at(0,(1-v)*-500,1,-.05,()=>{R(-16,90,32,230,4,'#8a5230',9);R(-190,-110,380,220,12,'#c8321f',12);R(-172,-92,344,184,8,0,5,'#fff');T(l1,0,-34,66,'#fff',{st:0});T(l2,0,42,56,'#ffe21f',{st:0})})}
function street(t,c0,c1){fill(G(-100,900,c0,c1));for(let i=0;i<12;i++){const a=i*230-240,h=180+rnd(i)*180;x.fillStyle='rgba(20,10,46,.38)';x.fillRect(a,800-h,180,h+20);for(let k=0;k<4;k++)if(rnd(i*7+k)>.45){x.fillStyle='rgba(255,220,130,.5)';x.fillRect(a+30+(k%2)*70,830-h+floor(k/2)*70,30,36)}}for(let i=0;i<3;i++){const a=((i*760+t*14)%2500)-300;for(const [p,q,r] of[[0,0,60],[70,-24,76],[150,0,56]])E(a+p,150+i*50+q,r,r*.6,'rgba(255,255,255,.18)',0)}x.fillStyle='#3f6b46';x.fillRect(-600,800,3200,900);x.fillStyle='#54845a';x.fillRect(-600,800,3200,18)}
function truck(s='ELI’S',c='#2f6fd0',c2='#1f4c9a',g='#ffe21f'){R(-330,-210,430,300,14,c,10);T(s,-115,-90,84,g);T('MOVERS',-115,0,62,'#fff');P('M100,-130 H200 L262,-30 V90 H100Z',c2,10);P('M128,-104 H188 L226,-32 H128Z','#bfe9ff',8);for(const a of[-220,170]){E(a,96,54,54,'#2b2438',9);E(a,96,22,22,'#cfcfe0',7)}}
function kitchen(t,dark=0){const fl=(floor(t*7)%23===0||floor(t*7)%23===2)?.72:1;fill(G(0,900,'#d8b26a','#b9824a'));
 for(let i=-3;i<22;i++)for(let k=0;k<4;k++){x.fillStyle=(i+k)%2?'#e7d6ab':'#cfe0c8';x.fillRect(i*100,480+k*100,96,96)}x.fillStyle='#7d5136';x.fillRect(-600,880,3200,900);
 R(1330,60,420,320,10,'#8ec6e6',14,'#6b4128');x.fillStyle='#f7c98f';x.fillRect(1338,260,404,112);L([[1540,66],[1540,374]],12,'#6b4128',0);P('M1310,50 H1490 Q1470,250 1330,270Z M1770,50 H1590 Q1610,250 1750,270Z','#d9694f',8);
 R(60,120,430,210,8,'#7fa88a',10);L([[275,126],[275,324]],8,INK,0);E(250,230,9,9,'#ffd54a',5);E(300,230,9,9,'#ffd54a',5);L([[70,330],[120,372]],6,'#5b7a62',0);
 L([[960,-400],[960,70]],8,INK,0);P('M890,120 Q960,20 1030,120Z','#c8432b',9);E(960,132,24,24,fl<1?'#a08a50':'#fff3a8',7);
 fill(RG(960,170,900,`rgba(255,226,140,${.5*fl})`,'rgba(255,226,140,0)'));fill(`rgba(20,8,50,${dark+(1-fl)*.4})`)}
function table(){R(-200,900,2320,90,20,'#a8683c',12);x.fillStyle='#8a5230';x.fillRect(-200,990,2320,500);x.fillStyle='rgba(255,255,255,.14)';x.fillRect(-200,912,2320,14)}
const egg=(a,b,s=1)=>at(a,b,s,0,()=>{P('M0,-40 C26,-40 38,0 34,18 C28,48 -28,48 -34,18 C-38,0 -26,-40 0,-40Z','#fff6e6',8);L([[-12,-16],[-16,2]],7,'#fff',0)});
const plate=(a,b,n)=>{E(a,b,112,26,'#fff',8);E(a,b-2,74,14,'#e6eef5',0);if(n){E(a-4,b-10,58,16,'#fff',6);E(a,b-20,24,14,'#ffb01f',5)}};
function door(open,t,behind){fill(G(0,1080,'#c39a68','#8a6446'));for(let i=-3;i<24;i++){x.fillStyle='rgba(90,40,20,.10)';x.fillRect(i*88,-600,40,2400)}x.fillStyle='#6f4630';x.fillRect(-600,1000,3200,800);R(600,110,720,900,10,'#6b4128',14);
 x.save();x.beginPath();x.rect(640,150,640,850);x.clip();fill(G(150,1000,'#fdf0c4','#f6b35e'));if(behind)behind();x.restore();
 if(open<1){x.save();x.translate(640,0);x.scale(1-open*.93,1);R(0,150,640,850,4,'#4b7a5a',12);R(80,220,480,280,8,'#5b8d6a',8);R(80,560,480,360,8,'#5b8d6a',8);E(580,600,24,24,'#ffd54a',8);x.restore()}}
function night(t){fill('#1d2452');for(let i=0;i<5;i++){const a=60+i*380;R(a,90,320,520,8,G(90,610,'#16204f','#4a3f8c'),12,'#0f1230');for(let k=0;k<9;k++){const h=80+rnd(i*9+k)*260;x.fillStyle='#0c1136';x.fillRect(a+8+k*34,604-h,30,h);if(rnd(i+k*3)>.4){x.fillStyle='#ffdf7a';x.fillRect(a+16+k*34,620-h,8,12)}}}E(1720,190,46,46,'#fff3c4',0);
 x.fillStyle='#2e3769';x.fillRect(-600,780,3200,900);for(let i=0;i<4;i++){const a=i*520+60;R(a,640,330,30,6,'#59639c',9);R(a+20,670,40,150,2,'#434c82',8);R(a+270,670,40,150,2,'#434c82',8);R(a+100,540,130,92,8,'#0f1638',8);R(a+110,550,110,70,4,'#6cc8e8',0)}}
function notebook(t,t0,lines,ttl='EVIDENCE'){at(960,560,1,-.035,()=>{R(-560,-430,1120,1000,20,'#d8344f',12);R(-520,-400,1050,960,10,'#fffbea',8);for(let i=0;i<12;i++){x.fillStyle='#a9cfe8';x.fillRect(-500,-210+i*84,1010,4)}x.fillStyle='#f0899a';x.fillRect(-400,-396,4,950);for(let i=0;i<9;i++)E(-468,-330+i*100,16,16,'#7a1f30',6);
 T(ttl,40,-300,104,'#c8321f',{st:0});L([[-240,-232],[320,-240]],10,'#c8321f',0);let tip=[0,0];lines.forEach(([s,d],i)=>{const n=floor(cl((t-t0-d)/.55)*s.length);const q=s.slice(0,n);T(q,-370,-150+i*126,50,'#2a2f5e',{st:0,al:'left',b:1});if(n){x.font='50px MB';tip=[-370+x.measureText(q).width,-150+i*126]}});
 at(tip[0]+14,tip[1]+18+sin(t*40)*3,1,.6,()=>{R(-16,-260,32,220,4,'#ffb01f',8);P('M-16,-40 L0,0 L16,-40Z','#f2d3a4',8);R(-16,-290,32,34,8,'#ff8fa6',8);L([[70,40],[40,-60],[14,-110]],70,C.junie.skin);E(8,-116,48,42,C.junie.skin)})})}
function couch(){R(-330,-120,660,150,40,'#d99a2b',11);R(-370,-60,110,170,36,'#e8ac3d',11);R(260,-60,110,170,36,'#e8ac3d',11);R(-262,10,262,86,20,'#f0ba52',10);R(0,10,262,86,20,'#f0ba52',10)}
const note=(a,b,s,c)=>at(a,b,s,.1,()=>{L([[18,0],[18,-90]],10,c,5);L([[18,-90],[58,-66]],16,c,5);E(0,4,22,16,c,7)});
function letter(t,t0){at(960,560,1.05,-.03,()=>{R(-430,-520,860,1040,8,'#fffdf4',10);x.fillStyle='#223a6b';x.fillRect(-424,-514,848,120);T('CITY BANK',0,-452,60,'#fff',{st:0});T('NOTICE OF',0,-310,58,INK,{st:0});T('AUCTION',0,-218,132,'#c8321f',{st:0});for(let i=0;i<3;i++){x.fillStyle='#c9c6d8';x.fillRect(-340,-110+i*36,[680,640,420][i],14)}
 if(t>=t0){const v=cl((t-t0)/1.5),n=floor(48000*(1-(1-v)**3)/50)*50;R(-350,20,700,190,14,'#ffe9e2',9,'#c8321f');T('AMOUNT DUE',0,62,38,'#7a2a20',{st:0});T('$'+n.toLocaleString('en-US'),0,144,112,'#c8321f',{st:0})}
 if(t>=t0+1.7)pop(t,t0+1.7,180,350,()=>{R(-230,-64,460,128,14,'rgba(200,50,31,.08)',12,'#c8321f');T('90 DAYS',0,2,84,'#c8321f',{st:0})},-.16)})}

const AC=require('../ep01/acting.js'),X=()=>x;
const big=(s,t,t0,px,py,z,c='#ffe21f',r=-.05)=>pop(t,t0,px,py,()=>T(s,0,0,z,c),r);
const dayCard=(t,t0,s)=>{const u=t-t0;if(u>=0&&u<1.15)screen(()=>{const v=back(u/.25)*(1-ez((u-.9)/.25));X().save();X().globalAlpha=cl((1.15-u)/.2);at(960,250,max(.01,v),-.04,()=>T(s,0,0,230,'#ffe21f'));X().restore()})};
const dip=u=>{if(u<.28)screen(()=>fill(`rgba(10,5,20,${1-u/.28})`))};
function brick(c0,c1,y1=860){fill(G(0,y1,c0,c1));const x=X();x.fillStyle='rgba(30,8,14,.2)';for(let b=-4;b<16;b++){x.fillRect(-600,b*62,3200,5);for(let i=-5;i<22;i++)x.fillRect(i*140+(b&1?70:0),b*62,5,62)}for(let i=0;i<26;i++){x.fillStyle=rnd(i)>.5?'rgba(255,220,190,.07)':'rgba(20,0,20,.09)';const b=floor(rnd(i+40)*15);x.fillRect(floor(rnd(i+80)*18)*140-280+(b&1?70:0)+5,b*62+5,135,57)}}
function barbell(px,py,w,pl=0,r=0){at(px,py,1,r,()=>{L([[-w,0],[w,0]],13,'#a9adba',6);for(const s of[-1,1]){L([[s*w,0],[s*(w-110),0]],24,'#7c8190',6);for(let i=0;i<pl;i++)R(s*(w-90+i*34)-14,-92+i*14,28,184-i*28,8,['#2b2438','#8f2f2a','#2b2438'][i],7)}for(const a of[-.7,-.4,.1,.45,.6])E(a*w,-3,6,4,'#b5653a',0)})}
function bucket(px,py,t,s=1){const x=X();at(px,py,s,0,()=>{P('M-92,-120 L-70,60 H70 L92,-120Z','#8f97a8',10);E(0,-120,92,20,'#5b6377',9);E(0,-118,76,13,'#8fc9de',0);P('M-92,-116 C-120,-20 120,-20 92,-116',0,7,'#5b6377');L([[-50,-60],[-40,30]],10,'#c3c9d6',0);const q=(t%1.7)/1.7;if(q<.42)at(0,-120-900*(1-(q/.42)**2),1,0,()=>P('M0,-22 q20,34 0,44 q-20,-10 0,-44Z','#8fe0ff',6));else{const v=(q-.42)/.3;if(v<1){x.globalAlpha=1-v;E(0,-118,20+v*60,4+v*10,0,5,'#fff');for(const k of[-1,1])E(k*(20+v*60),-130-sin(v*PI)*50,7,7,'#8fe0ff',4);x.globalAlpha=1}}})}
function gym(t,o={}){const x=X();brick('#8a5546','#633a37');
 for(const a of[420,860,1300]){R(a,50,250,170,6,o.night?'#26305e':'#a9c8d4',12,'#3b2430');L([[a+125,54],[a+125,216]],9,'#3b2430',0);L([[a+4,135],[a+246,135]],9,'#3b2430',0);if(!o.night){x.fillStyle='rgba(220,240,255,.07)';x.beginPath();x.moveTo(a,220);x.lineTo(a+250,220);x.lineTo(a+80,1080);x.lineTo(a-320,1080);x.fill()}}
 at(300,430,1,-.03,()=>{R(-110,-130,220,270,4,'#efe2bf',8);T('NO MIRRORS',0,-80,28,'#c8321f',{st:0});T('NO MUSIC',0,-34,28,INK,{st:0});T('NO REFUNDS',0,12,28,INK,{st:0});E(0,80,34,34,'#c8321f',6);T('!',0,82,48,'#fff',{st:0})});
 x.fillStyle='#4c3d3f';x.fillRect(-600,860,3200,900);x.fillStyle='#5d4b4c';x.fillRect(-600,860,3200,14);for(let i=0;i<8;i++){x.fillStyle='rgba(0,0,0,.12)';x.fillRect(i*330-300,874,8,700)}
 // rack
 for(const a of[470,900])R(a,400,26,470,4,'#5b6072',8);for(const b of[480,600,720]){barbell(698,b,300,b===720?2:b===600?1:0)}
 // lockers
 for(let i=0;i<4;i++){R(1420+i*130,380,130,490,4,i%2?'#6b8a7d':'#5f7d72',9);for(let k=0;k<3;k++)L([[1450+i*130,430+k*22],[1520+i*130,430+k*22]],6,'#40584f',0);E(1530+i*130,640,9,9,'#c9cfd8',5)}L([[1700,700],[1740,780]],5,'#40584f',0);
 if(o.mouse)at(1530,374,1.05,0,()=>AC.mouse(o.mouse,t)); // taped bench
 if(!o.nobench){R(1010,770,320,44,14,'#7d2f33',9);for(const a of[1080,1180,1250])R(a,766,34,52,2,'#c9cfd8',5);L([[1060,816],[1050,910]],18,'#5b6072',7);L([[1280,816],[1290,910]],18,'#5b6072',7)}
 L([[960,-500],[960,10]],7,INK,0);P('M880,60 L920,0 H1000 L1040,60Z','#3f4a5c',8);E(960,66,36,18,'#fff3a8',6);fill(RG(960,120,980,`rgba(255,214,130,${o.night?.42:.3})`,'rgba(255,214,130,0)'));if(o.dk)fill(`rgba(16,8,40,${o.dk})`)}
function clockF(px,py,r,h,m){at(px,py,r/110,0,()=>{E(0,0,110,110,'#fff',13);for(let i=0;i<12;i++){const a=i*PI/6;L([[cos(a)*90,sin(a)*90],[cos(a)*98,sin(a)*98]],7,INK,0)}const a=(h%12+m/60)*PI/6,b=m*PI/30;L([[0,0],[sin(a)*50,-cos(a)*50]],13,INK,0);L([[0,0],[sin(b)*78,-cos(b)*78]],9,INK,0);E(0,0,9,9,'#c8321f',0)})}
function gymFront(t,o={}){const x=X();fill(o.night?G(0,900,'#141a3e','#3a3a70'):G(0,900,'#5a6a88','#98a4b4'));x.save();x.beginPath();x.rect(220,120,1480,760);x.clip();brick(o.night?'#4c3040':'#7a4a42',o.night?'#38233a':'#5c3638');x.restore();R(220,120,1480,760,4,0,12);R(180,90,1560,60,6,'#4c3436',11);
 // neon sign: only G Y M still work
 R(400,210,1120,190,16,'#1c1524',11);const s='MILL STREET GYM',fl=sin(t*37)>.93?.4:1;x.font='112px M';let a=960-x.measureText(s).width/2;[...s].forEach((c,i)=>{const w=x.measureText(c).width;const on=i>11;if(on){x.save();x.shadowColor='#ff5a3c';x.shadowBlur=50*fl;x.globalAlpha=.55+.45*fl;T(c,a+w/2,308,112,'#ffb09a',{st:0});x.restore()}else T(c,a+w/2,308,112,'#4a4054',{st:0});x.font='112px M';a+=w});
 for(const b of[330,1300]){R(b,500,290,210,4,o.night?'#ffd98a':'#c9b58a',11);for(let k=1;k<4;k++)L([[b+k*72,504],[b+k*72,706]],8,INK,0);L([[b+20,520],[b+120,640]],5,'rgba(255,255,255,.7)',0)}
 R(820,470,280,410,4,'#33424f',12);at(820,0,1,0,()=>{});x.fillStyle=o.night?'#ffd98a':'#d9b777';x.fillRect(1060,482,34,392);E(1040,690,12,12,'#ffd54a',6);T('OPEN?',940,570,52,'#d9cfb8',{st:0});
 x.fillStyle=o.night?'#2b2d50':'#59606f';x.fillRect(-600,880,3200,900);x.fillStyle=o.night?'#3d4070':'#7a8291';x.fillRect(-600,880,3200,24)}
function key(px,py,s,r=0){at(px,py,s,r,()=>{E(0,-70,62,62,0,40,INK);E(0,-70,62,62,0,22,'#e0a63a');L([[0,-4],[0,190]],26,'#e0a63a',9);L([[4,130],[58,130]],24,'#e0a63a',9);L([[4,182],[48,182]],24,'#e0a63a',9);L([[-22,-120],[-46,-90]],7,'#fff0b8',0)})}
function phone(px,py,s,r,f){at(px,py,s,r,()=>{R(-210,-400,420,800,44,'#17101f',12);R(-184,-350,368,700,18,'#eaf2ff',0);L([[-40,-376],[40,-376]],8,'#4a4358',0);f()})}
const desk=(c='#a8683c',l='#8a5230')=>{fill(c);for(let i=0;i<10;i++)L([[-400,i*150-160],[2400,i*150-140]],5,l,0)};
function living(t){const x=X();fill(G(0,860,'#c9a7c7','#a884ac'));for(let i=-4;i<20;i++){x.fillStyle='rgba(255,255,255,.08)';x.fillRect(i*130,-600,60,1460)}x.fillStyle='#7d5a4a';x.fillRect(-600,860,3200,900);E(980,960,760,90,'#c8504a',9);E(980,960,620,64,0,6,'#ffd9a8');
 R(200,150,300,230,6,'#f4ead0',12,'#8a5230');P('M214,366 L310,250 L370,310 L430,220 L486,366Z','#7fa88a',5);E(270,220,22,22,'#ffd54a',5);
 R(1500,330,30,540,4,'#8a5230',8);P('M1430,350 L1470,190 H1560 L1600,350Z','#ffe28a',10);fill(RG(1515,330,520,'rgba(255,235,150,.4)','rgba(255,235,150,0)'))}
function chair(px,py,c='#4f7f6a'){at(px,py,1,0,()=>{R(-200,-420,400,420,70,c,12);R(-140,-360,280,300,50,'#6a9a84',8);R(-270,-210,120,250,50,c,12);R(150,-210,120,250,50,c,12)})}
const broom=(a,b,c,d)=>{L([[a,b],[c,d]],20,'#c98a4a');at(c,d,1,Math.atan2(d-b,c-a)-PI/2,()=>{P('M-60,0 H60 L84,120 H-84Z','#e8c063',9);for(let i=-2;i<3;i++)L([[i*24,14],[i*32,110]],5,'#b58a35',0);R(-64,-14,128,30,6,'#8f2f2a',7)})};
const x0=(c,a,b,w,h)=>{const x=X();x.fillStyle=c;x.fillRect(a,b,w,h)};
function jacketHook(t,s=1){R(560,150,800,44,8,'#8a5230',10);L([[960,190],[960,250]],22,'#c9cfd8',7);at(960,300,s,sin(t*1.5)*.02,()=>{P('M-60,-20 C-190,10 -240,80 -250,190 L-290,560 L-190,580 L-170,330 L-180,640 H180 L170,330 L190,580 L290,560 L250,190 C240,80 190,10 60,-20 L0,50Z','#2f6fd0',12);L([[0,50],[0,636]],8,'#1f4c9a',0);P('M-60,-20 L-120,90 L-50,170 L0,50 L50,170 L120,90 L60,-20 L0,40Z','#1f4c9a');R(60,220,150,130,10,'#2a63bd',8);at(120,180,1.7,0,()=>D.patch(0,0))})}
const nLiving=(t,o={})=>{living(t);chair(1290,960);who('neigh',1290,600,.98,{mood:o.m||'flat',t,look:o.look||[-.8,0],open:o.sp?say('neigh',t):0});at(1290,960,1,0,()=>{L([[-150,-120],[-210,-60],[-220,-190]],56,C.neigh.skin);R(-262,-212,70,30,8,'#2b2438',7);hand(-222,-190,36,C.neigh.skin);R(-230,-70,460,130,40,'#5f8f7a',12)})};
const hall=t=>{fill(G(0,1080,'#57a0a6','#2f6076'));for(let i=-3;i<22;i++)x0('rgba(255,255,255,.06)',i*110,-600,54,2400);R(1290,60,400,1100,8,'#f3e2c2',14);fill(RG(1490,500,760,'rgba(255,235,170,.55)','rgba(255,235,170,0)'))};
const sweep=(t,px,m,o={})=>{const s=sin(t*3)*70;full('walt',px,1010,1.0,{mood:m,t,...o,arms:[[-210,330,40+s*.3,330],[210,360,60+s*.5,440]]});const y0=1010-606;broom(px+30+s*.2,y0+190,px+90+s,y0+560)};
const lift=(t,hy,m,o={})=>{const c=o.cr||0;full('eli',960,1010,.98,{body:o.body||'big',mood:m,t,look:o.look||[0,.7],sweat:o.sw,tilt:o.tl||0,arms:[[-190,330,-150,hy],[190,330,150,hy]]});barbell(960,404+hy*.98+6,470,o.pl||0,o.r||0);for(const s of[-1,1])hand(960+s*147,404+hy*.98,34,C.eli.skin)};
function sandwich(s=1,bite=0){at(0,0,s,0,()=>{P('M-210,60 H210 L200,100 H-200Z','#e6a24f',9);R(-220,34,440,30,12,'#8b3140',7);P('M-230,30 Q-180,60 -130,30 Q-80,60 -30,30 Q20,60 70,30 Q120,60 170,30 Q210,54 230,30 L210,10 H-210Z','#6fbf4a',7);R(-216,-10,432,26,8,'#ffd54a',7);P('M-214,-8 C-220,-110 220,-110 214,-8Z','#e6a24f',9);for(const a of[-110,-30,50,120])E(a,-56+abs(a)*.12,8,5,'#fff2cf',0);if(bite){E(220,0,80,80,bite,0)}})}
function bill(s,z=1){at(0,0,z,0,()=>{R(-190,-90,380,190,10,'#8ed08a',10);R(-172,-72,344,154,8,0,5,'#3f8a4a');T(s,0,6,96,'#1f5c30',{st:0})})}
const darkK=t=>{kitchen(t,.55);fill(RG(300,250,700,'rgba(150,180,255,.22)','rgba(150,180,255,0)'))};
const palms=(t,tape=0,o={})=>{for(const s of[-1,1])at(960+s*(o.g||330),600,1.25,s*.1,()=>{L([[0,560],[0,240]],170,'#2f6fd0',12);L([[-95,240],[95,240]],34,'#1f4c9a',9);const k=C.eli.skin;L([[s*-120,60],[s*-190,-30],[s*-196,-90]],62,k,9);for(let i=0;i<4;i++)L([[-84+i*56,-60],[-92+i*62,-250+abs(i-1.5)*26]],52,k,9);R(-128,-90,256,300,80,k,10);x0(k,-104,-78,208,60);if(!tape||tape<1)for(const [a,b,r] of[[-70,-50,20],[-14,-60,22],[44,-54,20],[30,60,17],[-50,40,15]]){E(a,b,r,r*.85,'#e8646c',6,'#b03a48');E(a-5,b-5,r*.3,r*.3,'#ffc9c9',0)}
 const n=floor(tape*9);for(let i=0;i<n;i++){if(i<4){const a=-88+i*59;R(a-30,-150-(i%2)*10,60,40,6,'#fff',6);R(a-30,-104,60,36,6,'#f1f3f8',6)}else R(-132,-70+(i-4)*52,264,48,8,i%2?'#fff':'#f1f3f8',7)}})};
function tapeR(){E(0,0,110,110,'#fff',12);E(0,0,52,52,'#c98a55',11);E(0,0,82,82,0,5,'#c9cfd8');P('M108,-10 L190,20 L186,66 L100,46Z','#fff',9)}
const gymN=t=>{gym(t,{night:1,nobench:1,dk:.12})};
const YELL='#d9a53a';
function photo(t,o={}){at(960,540,1,o.r||0,()=>{const x=X();R(-640,-430,1280,860,14,YELL,16);R(-600,-390,1200,780,4,'#c9b184',9);x.save();x.beginPath();x.rect(-592,-382,1184,764);x.clip();fill(G(-390,390,'#d9c08a','#a8875a'));for(let b=0;b<13;b++){x0('rgba(90,50,20,.13)',-600,-390+b*62,1200,4);for(let i=0;i<10;i++)x0('rgba(90,50,20,.13)',-600+i*140+(b&1?70:0),-390+b*62,4,62)}
 who('dad',260,-60,1.02,{body:'strong',mood:'happy',t:0});L([[470,130],[570,-40],[450,-210]],100,'#2f6fd0');hand(446,-224,54,C.dad.skin);
 who('waltY',-260,-40,.98,{mood:'happy',t:0});L([[-60,200],[-20,60],[0,-20]],80,C.waltY.skin);at(0,-190,1.05,0,()=>{P('M-80,-90 H80 C80,20 40,60 14,70 V110 H60 V140 H-60 V110 H-14 V70 C-40,60 -80,20 -80,-90Z','#ffd54a',10);P('M-80,-60 C-150,-70 -130,20 -60,20 M80,-60 C150,-70 130,20 60,20',0,14,'#d9a01e');T('1',0,-20,80,'#a8701a',{st:0})});hand(0,-20,42,C.waltY.skin);
 fill('rgba(150,100,40,.24)');if(o.dust>0){x.globalAlpha=o.dust;fill('#8d7f6c');x.globalAlpha=1}x.restore();
 L([[-120,-385],[-40,-150],[-150,40],[60,385]],6,'rgba(255,255,255,.85)',0);L([[-40,-150],[260,-300],[420,-382]],5,'rgba(255,255,255,.8)',0);L([[-150,40],[-420,120],[-594,60]],5,'rgba(255,255,255,.8)',0)})}
const backP=(t,n)=>at(960,540,1,-.02,()=>{R(-640,-430,1280,860,14,'#a8875a',16);R(-590,-380,1180,760,4,'#e9d9b0',9);for(let i=0;i<14;i++)E(-540+rnd(i)*1080,-330+rnd(i+5)*660,10+rnd(i)*24,8+rnd(i)*18,'rgba(140,90,40,.12)',0);const s=['He must never know','why I stopped.'];const k=floor(n*32);T(s[0].slice(0,k),-480,-60,92,'#2a2f5e',{st:0,al:'left',b:1});T(s[1].slice(0,max(0,k-18)),-480,90,92,'#2a2f5e',{st:0,al:'left',b:1});T('– W.',300,250,80,'#2a2f5e',{st:0,b:1})});
function safe(z){at(0,0,z,0,()=>{R(-230,-260,460,520,20,'#59647d',14);R(-190,-220,380,440,12,'#6d7a96',10);E(20,0,84,84,'#cfd5e2',11);for(let i=0;i<12;i++){const a=i*PI/6;L([[20+cos(a)*62,sin(a)*62],[20+cos(a)*74,sin(a)*74]],6,INK,0)}L([[20,0],[66,-34]],12,'#c8321f',5);L([[-120,-60],[-120,60]],24,'#cfd5e2',8);R(-210,254,70,34,4,'#3b4254',9);R(140,254,70,34,4,'#3b4254',9)})}
module.exports={D,AC,cues,Q,A,B,cl,ez,back,mix,rnd,say,cam,G,RG,fill,pop,vig,screen,shake,dust,hud,label,burst,house,street,truck,kitchen,table,egg,plate,night,notebook,couch,stairBG,fridge,door,note,letter,sign,X,setX:c=>{x=c;D.setCtx(c)},brick,barbell,bucket,gym,clockF,gymFront,key,phone,living,chair,sandwich,safe,bill,photo,desk,broom,x0,nLiving,hall,sweep,lift,darkK,gymN,backP,dayCard,dip,big,palms};
