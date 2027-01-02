// Episode 4, every shot. frame(ctx,t) draws the picture at time t.
const Lb=require('../ep02/lib.js'),S2=require('../ep02/sets.js'),S=require('../ep03/sets.js'),K=require('./sets.js');
const {D,AC,cues,Q,A,B,cl,ez,back,mix,rnd,say,cam,G,RG,fill,pop,vig,screen,shake,dust,hud,label,burst,kitchen,table,egg,night,door,letter,X,barbell,bucket,gym,clockF,gymFront,key,phone,sandwich,desk,x0,hall,gymN,dayCard,dip,house,living,bill,stairBG,fridge}=Lb;
const {INK,P,E,R,L,T,at,full,hand,C}=D,{sin,cos,PI,min,max,abs,floor}=Math;
const {hang,pulley}=S2,{ice,cone,notes,oldChair,offChair,frog,mark,goose,radio,tableS,dumpster,bag,boxB,inside,alley,gTruck,shaft,carved,stage,heads,lady,shop,lampS,porch,room,clockD,clip,dog}=S;
const {fw,grip,hill,rider,court,side,sy,SX0,SN,SW,SH,car,clerk,bank,cheque,hotel,matt,corridor,tub,front,porchD,bare,ring,wad,note1,snow,bubble}=K;
const N=[];let CUR='o1';const add=(id,f,d=.14)=>N.push([A(id)-d,(t,u)=>{CUR=id;f(t,u)}]),addAt=(s,id,f)=>N.push([s,(t,u)=>{CUR=id;f(t,u)}]);
// one person; o.g = gesture while the shot's line is spoken
const one=(k,px,py,s,t,o={})=>{const q={t,open:o.mute?0:say(k,t),...o};if(o.g)AC.figure(k,px,py,s,q,o.g,t,A(CUR),B(CUR));else D.who(k,px,py,s,q)};
// conversation shot. o.f: 'ots' over the listener's shoulder, 'two' both people; o.w: listener
const talk=(bg,k,mood,o={})=>(t,u)=>{const a=A(CUR),b=B(CUR),lk=typeof o.look==='function'?o.look(t,u):o.look||[0,0],sd=o.sd||(lk[0]>0?1:-1),m=typeof mood==='function'?mood(t,u):mood;const pz=o.p!==undefined?ez((t-a-o.p)/.16)*.14:0;
 cam(960+sin(t*.9)*5,540+cos(t*.7)*4,1.03+u*(o.z||.03)+pz,o.r||0);if(o.f==='ots')at(-sd*170,-20,1.12,0,()=>bg(t));else bg(t);if(o.pre)o.pre(t,u);
 const q={mood:m,look:lk,tilt:(o.tilt||0)+say(k,t)*.03*sd,body:o.body,sweat:o.sweat,mute:o.mute,g:o.g||(o.f?'rest':0)};
 if(o.f==='two'){const w=o.w;full(w,960+sd*400,1000+(w==='eli'?270:250),1.22,{body:w==='eli'?'big':undefined,mood:o.wm||'flat',t,look:[-sd*.8,0],arms:AC.REST,aw:w==='eli'?72:90,open:say(w,t)});one(k,960-sd*330,500,1.28,t,{...q,look:[sd*.8,lk[1]]})}
 else if(o.f==='ots'){one(k,960-sd*170,o.py||480,(o.s||1.6)*.95,t,{...q,look:[sd*.6,.15+lk[1]*.4]});AC.backOf(o.w,sd,t,o.wb||'')}
 else one(k,o.px||960,o.py||480,o.s||1.6,t,{...q,g:o.g});if(o.ov)o.ov(t,u)};
// big caption; it is pushed back inside the picture when the camera would cut it off
const big=(s,t,t0,px,py,z,c='#ffe21f',r=-.05)=>{if(t<t0)return;const x=X(),m=x.getTransform(),k=Math.hypot(m.a,m.b);x.font=z+'px M';const hw=(x.measureText(s).width/2+z*.12)*k+24,hh=z*.62*k+20,a=m.a*px+m.c*py+m.e,b=m.b*px+m.d*py+m.f;
 pop(t,t0,px+(max(hw,min(1920-hw,a))-a)/k,py+(max(hh,min(1080-hh,b))-b)/k,()=>T(s,0,0,z,c),r)};
const eliH=(t,day,cash,need)=>hud(t,{day,cash,need,needs:'NEEDED $38,000'});
const EB={body:'big'},g=(o={})=>t=>gym(t,o),k_=d=>t=>kitchen(t,d);const down=(v,a,b)=>mix(a,b,ez(v));
const arrow=(px,py,s,r,c)=>at(px,py,s,r,()=>P('M-34,120 V-20 H-90 L0,-130 L90,-20 H34 V120Z',c,14));
const fr=(id,q)=>A(id)+(B(id)-A(id))*q;
const digi=(s,c='#ff4a3c')=>screen(()=>{const w=s.length>6?490:372;R(1872-w,44,w,116,22,'#17101f',10);T(s,1872-w/2,105,88,c,{st:0})});
const nK=t=>{kitchen(t,.32);fill(RG(960,420,820,'rgba(255,220,130,.28)','rgba(255,220,130,0)'))};
const arr=(a,b,c,d,col)=>{L([[a,b],[c,d]],34,col,12);const q=Math.atan2(d-b,c-a);at(c,d,1,q,()=>P('M-10,-60 L80,0 L-10,60Z',col,12))};
const edge=(t,o={})=>{room(t);R(200,800,1520,300,50,'#6b4128',13);R(220,740,1480,170,60,'#5a6fb8',12);D.who('eli',960,480,1.3,{body:'tee',mood:'worry',t,...o});for(const s of[-1,1]){L([[960+s*130,740],[960+s*250,860],[960+s*250,790]],62,C.eli.skin)}at(700,700,.55,-.08,()=>{R(-250,-330,500,660,8,'#fffdf4',14);T('CONTRACT',0,-240,76,'#2a2f5e',{st:0});for(let i=0;i<5;i++)x0('#c9c6d8',-190,-150+i*50,380,14);L([[-190,220],[190,220]],7,INK,0)});key(1220,670,.72,.15+sin(t*2)*.03);hand(710,800,40,C.eli.skin);hand(1214,770,40,C.eli.skin)};
const eli=(px,py,s,t,o={})=>full('eli',px,py,s,{...EB,mood:'flat',t,arms:AC.REST,aw:72,...o});
const AL=t=>alley(t),AM=t=>alley(t,{morn:1}),blue=(t,a='#27517a',b='#2f5f8d')=>burst(t,a,b,960,560);
const money=(t,t0,px,py,n,s=1)=>{for(let i=0;i<n;i++)pop(t,t0+i*.05,px+((i%5)-2)*210*s,py-floor(i/5)*46*s,()=>{R(-96*s,-26*s,192*s,52*s,6,'#8ed08a',8);R(-18*s,-26*s,36*s,52*s,2,'#f4ead0',5)})};
const {notebook,lift,sweep,broom}=Lb;const plate=Lb.plate;
const kid=(px,py,s,t,i)=>{const q=['junie','eli','junie','mov3'][0];at(px,py-abs(sin(t*9+i))*26,s,0,()=>{const c=['#c8321f','#2aa79b','#f3b526','#6a3fa0','#2f6fd0'][i%5],k=['#f0bd95','#8f5d3f','#f5bd8b','#7a4a31'][i%4];for(const d of[-1,1])L([[d*24,60],[d*24+sin(t*12+i+d)*44,150]],26,'#39405e',7);R(-52,-40,104,120,34,c,9);L([[46,-10],[110,-90]],22,c,7);E(114,-98,16,16,k,6);E(0,-90,58,60,k,9);P('M-62,-96 C-60,-180 60,-180 62,-96 C30,-120 -30,-120 -62,-96Z',['#3a2418','#e9b93c','#c8432b','#1f1a20'][i%4],8);E(-12,-90,7,9,INK,0);E(26,-90,7,9,INK,0);E(8,-62,14,12,'#5b1220',5)})};
const town=(t,sp=260)=>{const off=(t*sp)%720;fill(G(0,860,'#8fd0ea','#fbe3a6'));for(let i=-1;i<5;i++)at(i*720-off+200,700,.62,0,()=>house());x0('#6fae5a',-600,840,3200,60);x0('#6b7080',-600,890,3200,900);for(let i=-1;i<9;i++)x0('#e8d9a0',i*320-(t*sp*1.4)%320,990,170,16)};
const nst=(t,sp=300)=>{fill(G(0,860,'#0d1230','#2f2f60'));for(let i=-1;i<7;i++){const a=i*380-(t*sp*.5)%380;x0('#1a2148',a,240+rnd(i+20)*0+((i%2)*90),300,640);for(let k=0;k<6;k++)if((k*7+i*3)%4===0)x0('#ffdf7a',a+40+(k%2)*130,320+floor(k/2)*140,60,70)}x0('#2b2f50',-600,860,3200,900);for(let i=-1;i<9;i++)x0('#8a86a0',i*320-(t*sp*1.4)%320,990,170,14)};
const chairD=()=>{R(-150,-360,300,300,60,'#7a5a88',12);R(-200,-190,90,200,40,'#8d6a9c',11);R(110,-190,90,200,40,'#8d6a9c',11);R(-130,-130,260,100,30,'#9a78aa',10);for(const a of[-140,140])L([[a,10],[a,40]],20,'#5b3a2c',7)};
// ===== helpers of this episode =====
const W=(id,q,f)=>addAt(fr(id,q),id,f); // second picture inside a line
const ride=(t,u,o={})=>{cam(960,560,(o.z||1)+u*(o.dz||.02),.13);X().translate(sin(t*31)*3,cos(t*27)*4);hill(t,o.sp||1000);if(o.back)o.back();rider(t,o.px||900,o.py||975,o.s||.62,o)};
const sack=(t,t0,px,py,s,o={})=>at(px,py,s,0,()=>{});
const green='#8ed08a',red='#ff6a50';
const goal=(t,n)=>screen(()=>{R(48,44,560,78,18,'#17101f',0);T('$'+n.toLocaleString('en-US'),190,85,50,'#ffe21f',{st:0});T('OF $19,000',450,85,38,'#fff',{st:0})});
const clk=(s)=>digi(s);
const people=['oka','fore','neigh','cust','drv','p1','mom','dad'];
const crowd=(t,l,y,s,x1=120,x2=1800,m='happy',look=[0,-.2])=>l.forEach((k,i)=>D.who(k,mix(x1,x2,l.length>1?i/(l.length-1):.5),y+(i%2)*50*s+sin(t*2+i)*5,s,{mood:typeof m==='function'?m(i):m,t:t+i*.7,look,open:say(k,t)}));
const warm=(t,a='#c8622b',b='#d8733a')=>burst(t,a,b,960,560),blueB=(t,a='#27517a',b='#2f5f8d')=>burst(t,a,b,960,560);
const kx=(t,o={})=>bare(t,o);
const runP=(k,px,py,s,t,o={})=>{const q=sin(t*13);full(k,px,py-abs(q)*14*s,s,{t,walk:t*13,stride:130,look:[.8,0],...o,arms:o.arms||[[-190,290,-120+q*120,210],[190,290,150-q*120,210]]})};

// townspeople, recoloured from the cast
const mk=(k,from,body,skin,shade,hair,hi,o={})=>{D.SL[k]=D.SL[body];D.HEM[k]=D.HEM[body];C[k]={...C[from],skin,shade,hair,hi,brow:hair,body,...o}};
mk('p1','mom','oka','#f2c9a4','#cf9c74','#2a1a20','#4a303a');mk('p2','mom','cust','#6f4630','#4f2f20','#1a1218','#3a2830');mk('p3','dad','neigh','#8f5d3f','#6f4329','#1f1a20','#3a3038');
mk('p4','voss','fore','#f0c8a0','#cf9c74','#e0b040','#f4d070');mk('p5','dad','cust','#f5d0b0','#d4a684','#e9b93c','#f6d870');mk('p6','tel','cust','#f0c4a0','#cf9c74','#c8432b','#e0654a');
mk('p7','dad','fore','#c98a5c','#a06a42','#3a2418','#5a3c28');mk('p8','mom','pem','#d9a578','#b58054','#8a5a30','#a87848');mk('p9','voss','neigh','#7a4a31','#5a3424','#1f1a20','#3a3038');mk('p10','tel','oka','#e0b088','#bd8860','#5a5a6a','#7a7a8c');mk('p11','dad','fore','#5f3c2a','#452a1c','#15101a','#302838');
// ===== cold open: the hill =====
add('o1',(t,u)=>{cam(960,520,1.15+u*.1);warm(t,'#1f6f5a','#268068');at(960,960,1.0,sin(t*2)*.02,()=>fw({h:0}))},.3);
add('o2',(t,u)=>{cam(960,mix(900,440,ez(u/.5)),1.5-.1*u,.1);hill(t,900);rider(t,960,1400,1.0,{mood:'shock',sp:0,look:[sin(t*3)*.6,.2]})});
add('o3',(t,u)=>{ride(t,u,{px:860,mood:'shock',sp:1})});
W('o3',.5,(t,u)=>{ride(t,u,{z:1.1,px:mix(500,1250,u/3),s:.5,mood:'worry',look:[.8,.5],back:()=>{}});big('30 MPH',t,fr('o3',.5)+.05,430,250,150)});
add('o4',(t,u)=>{cam(960,540,1.05+u*.05);warm(t,'#1b1240','#2a1c4c');at(960,1010,1.05,sin(t*24)*.01,()=>fw({open:1,in:()=>{for(let i=0;i<12;i++)wad(-60+(i%2)*130,330-floor(i/2)*66,.8,(rnd(i)-.5)*.1)}}));big('$19,000',t,A('o4')+.5,960,190,210,green)});
add('o5',(t,u)=>{cam(960,540,1.06+u*.05);warm(t,'#1b1240','#2a1c4c');at(1120,1180,1.35,0,()=>fw({h:0}));const k=sin(t*26)*18;L([[1900,1100],[1500,900],[1010+k,690]],120,'#2f6fd0');hand(980+k,660,80,C.eli.skin);if(u>.5)big('NO HANDLE',t,A('o5')+.5,960,930,140,'#fff')});
add('o6',(t,u)=>{cam(960,540,1.05+u*.05,.13);hill(t,1000);runP('mom',860,985,1.0,t,{mood:'shock',open:say('mom',t),arms:[[-200,260,-120,40],[200,260,120,40]]});big('LEFT!',t,A('o6')+.5,1500,330,190)});
add('o7',(t,u)=>{ride(t,u,{z:1.25,dz:.08,py:1260,s:.8,mood:'shock',sp:1,look:[-.8,.2]})});
add('o8',(t,u)=>{cam(960,540,1.0+u*.04);court(t,{h:11,m:52});digi('11:52')});
W('o8',.34,(t,u)=>{cam(960,540,1.03+u*.03);court(t,{h:11,m:52});at(960,560,1.15,0,()=>clerk(t,{look:[0,.2],ham:max(0,sin(u*4))*.5}));digi('11:52')});
W('o8',.72,(t,u)=>{cam(960,560,1.05+u*.04);front(t);const v=back((u-.15)/.3);if(u>.15)at(960,560,v||.01,-.1,()=>{R(-450,-110,900,220,18,'#fff',15,'#c8321f');T('FOR SALE',0,6,150,'#c8321f',{st:0})})});
add('o9',(t,u)=>{cam(960,540,1.04+u*.03);blueB(t,'#ffb52e','#ffc654');D.who('mom',420,520,1.15,{mood:'happy',t});D.who('eli',960,500,1.25,{...EB,mood:'happy',t});D.who('dad',1500,520,1.15,{mood:'happy',t});big('24 HOURS AGO',t,A('o9')+.1,960,960,130,'#fff')});
W('o9',.5,(t,u)=>{cam(960,540,1.05+u*.06);warm(t,'#c8321f','#d8432c');at(960,540,1.15,-.03+sin(t)*.01,()=>cheque(t,{bad:u>.9?(u-.9)/.25:0}))});
add('o10',(t,u)=>{cam(960,540,1.04+u*.03);front(t);D.who('eli',500,640,1.25,{...EB,mood:'cool',t,look:[.6,0]})});
W('o10',.5,(t,u)=>{cam(960,540,1.06+u*.05);fill(G(0,1080,'#1b1240','#3a2c5c'));fill(RG(960,480,760,'rgba(255,220,140,.35)','rgba(255,220,140,0)'));R(700,60,520,1100,10,'#33242a',16);x0('#ffd98a',1180,76,20,1100);at(960,360,1,.03+sin(t*2)*.03,()=>{R(-230,-90,460,180,14,'#f4ead0',12);T('CLOSED',0,6,88,'#c8321f',{st:0});L([[-120,-90],[0,-190],[120,-90]],9,INK,0)});dust(t,30)});
add('o11',(t,u)=>{ride(t,u,{z:1.15,s:.7,py:1010,mood:u>1.6?'worry':'shock',look:u>1.4?[0,0]:[.8,.3]});big('HOW?!',t,A('o11')+2.2,1560,260,170,'#fff')});
const TI=B('o11')+.35;
addAt(TI,'o11',(t,u)=>{warm(t,'#27517a','#2f5f8d');cam(960,540,1+u*.03);at(300,900,.75,-.12+sin(t*2)*.02,()=>fw({h:0}));at(1630,900,.75,.12+sin(t*2+1)*.02,()=>fw({h:0}));pop(t,TI+.05,960,370,()=>T('24 HOURS',0,0,230,'#ffe21f'),-.03);pop(t,TI+.5,960,620,()=>T('$19,000',0,0,170,green),.02);pop(t,TI+.9,960,860,()=>{R(-230,-50,460,100,20,INK,0);T('EPISODE 4',0,2,60,'#fff',{st:0})})});

// ===== day 52: three minutes =====
add('a1',(t,u)=>{cam(960,540,1.0+u*.02);edge(t,{look:[-.5,.5]});label('38 DAYS EARLIER',t,A('a1'));dip(u)});
W('a1',.27,(t,u)=>{cam(960,540,1.04+u*.04);clockD('4:57')});
W('a1',.48,(t,u)=>{cam(960,560,1.15+u*.05);edge(t,{look:[0,.3],blink:u>1.9?1:0,mood:u>1.9?'tired':'worry'})});
add('a2',(t,u)=>{cam(960,540,1.04+u*.03);porch(t);one('voss',1160,500,1.55,t,{mood:'smug',mute:1,look:[-.4,0],g:'palm'})});
W('a2',.56,(t,u)=>{cam(960,540,1.06+u*.05);gym(t,{night:1,dk:.35,nobench:1});AC.backOf('walt',1,t);clockF(620,420,230,4,57+u*.3)});
add('a3',(t,u)=>{cam(960,480,1.35+u*.05);edge(t,{look:[u>.9?.9:0,-.1],blink:u<.9?1:0,mood:u<.9?'tired':'shock'});if(u>.9)notes(t,1500,420,5,360)});
W('a3',.99,(t,u)=>{cam(960,540,1.05+u*.04);AL(t);at(1040,920,1.05,0,()=>ice(t,{go:1}));notes(t,1000,320,6,500)});
const inCab=(t,o={})=>{x0('#2b2438',-600,-600,3200,2400);fill(G(0,700,o.c0||'#12183c',o.c1||'#38386c'),200,60,1520,620);for(let i=0;i<5;i++)x0('rgba(255,223,122,.5)',200+((i*330-t*(o.sp||0))%1520+1520)%1520,300+(i%3)*80,40,60);R(200,60,1520,620,60,0,30)};
add('a4',(t,u)=>{cam(960,540,1.06+u*.04);inCab(t);one('junie',960,540,1.55,t,{mood:'angry',look:[0,.7]});at(960,1060,1,sin(t*16)*.12,()=>E(0,0,330,330,0,46,'#5b6072'));for(const s of[-1,1])hand(960+s*300,930,56,C.junie.skin);notes(t,300,400,4,300);notes(t+.5,1380,400,4,300)});
add('a5',(t,u)=>{cam(960,540,1.06+u*.05);room(t);one('eli',960,500,1.65,t,{body:'tee',mood:'flat',mute:1,look:[.5,-.1]});notes(t,1450,360,4,300)});
add('a6',(t,u)=>{cam(960,540,1.03+u*.02);nst(t,900);at(mix(700,1150,cl(u/2.5)),950,.95,-.03,()=>ice(t,{go:1,dr:()=>D.who('eli',298,-236,.4,{body:'tee',mood:'strain',t,look:[.7,0]})}));notes(t,800,330,6,-700)});
W('a6',.5,(t,u)=>{cam(960,540,1.08+u*.04,sin(t*3)*.03);inCab(t,{sp:900});D.who('eli',700,520,1.35,{body:'tee',mood:'strain',t,sweat:1,look:[.5,0]});D.who('junie',1290,600,1.2,{mood:'cool',t,look:[-.5,-.1]});notes(t,900,350,4,-500)});
const gN=t=>gym(t,{night:1,nobench:1,dk:.12}),gB=(t,o={})=>gym(t,{night:1,dk:.1,...o});
add('a7',(t,u)=>{cam(960,540,1.06+u*.03);gN(t);clockF(1480,360,190,4,59.7);one('walt',800,500,1.6,t,{mood:'flat',look:[.7,-.3]})});
add('a8',(t,u)=>{cam(960,540,1.04+u*.03);shake(t,A('a8')+.25,.4,18);gN(t);const v=ez(u/.35);full('eli',mix(2200,1060,v),1010,1.0,{body:'tee',pant:'#8fb8e0',mood:'shock',t,tilt:-.1+v*.1,look:[-.6,-.1],arms:[[-230,200,-300,60],[230,200,300,60]]});for(let i=0;i<6;i++)E(860+i*80,850+(i%2)*60,8,8,'#fff',0);full('walt',420,1010,.95,{mood:'flat',t,look:[.8,0],arms:AC.REST,aw:80});digi('4:59')});
add('a9',talk(gN,'walt','cool',{s:1.75,look:[.4,.1],z:.05}));
const contract=(t,o={})=>{R(-250,-330,500,660,8,'#fffdf4',14);T('CONTRACT',0,-240,76,'#2a2f5e',{st:0});for(let i=0;i<5;i++)x0('#c9c6d8',-190,-150+i*50,380,14);T('$48,000',0,160,90,'#2f7a55',{st:0})};
add('a10',(t,u)=>{cam(960,540,1.04+u*.03);gN(t);D.who('walt',960,420,1.5,{mood:'flat',t,look:[sin(t*3)*.5,.7]});at(960,930,.95,-.02,()=>contract(t));for(const s of[-1,1])hand(960+s*240,860,56,C.walt.skin)});
add('a11',talk(gN,'walt','sad',{s:1.6,look:[.5,.1],f:'ots',w:'eli',wb:'tee'}));
const bench=(t,r,o={})=>{cam(960,540,1.0);fill(G(0,1080,'#6a4038','#4c3d3f'));x0('#5d4b4c',-600,820,3200,900);at(960,560,1,r,()=>{R(-560,-60,1120,120,30,'#7d2f33',14);for(const a of[-420,-100,260])R(a,-66,90,132,2,'#c9cfd8',7);L([[-440,60],[-470,300]],46,'#5b6072',12);L([[440,60],[470,o.f?262:262]],46,'#5b6072',12)})};
add('a12',(t,u)=>{bench(t,.035*Math.sign(sin(t*9)))});
add('a13',(t,u)=>{cam(960,540,1.05+u*.03);gN(t);one('walt',960,420,1.45,t,{mood:'flat',look:[0,.6]});const v=ez((u-.5)/.4),w=ez((u-1.2)/.4);at(960,900,1,0,()=>{X().scale(1-w*.5,1-v*.5);contract(t)});for(const s of[-1,1])hand(960+s*mix(240,110,w),880,56,C.walt.skin)});
W('a13',.36,(t,u)=>{bench(t,.03*(1-ez((u-.5)/.4)));const v=ez(u/.6);R(mix(2000,1350,v),845,190,42,4,'#fffdf4',10);hand(mix(2160,1560,v)+ez((u-1)/.5)*700,860,80,C.walt.skin);if(u>1)for(let i=0;i<3;i++)L([[1330+i*90,800-i*6],[1340+i*90,770]],0,INK,0)});
W('a13',.64,(t,u)=>{cam(960,540,1.05+u*.04);burst(t,'#2f7a55','#38906a',960,620);at(960,640,1.1,0,()=>{R(-420,-60,840,90,24,'#7d2f33',13);L([[-330,30],[-350,230]],34,'#5b6072',10);L([[330,30],[350,200]],34,'#5b6072',10);R(280,196,150,36,4,'#fffdf4',8)});big('$48,000 BENCH',t,fr('a13',.66),960,300,140)});
add('a14',talk(gN,'eli','worry',{body:'tee',s:1.65,look:[-.5,0]}));
add('a15',talk(gN,'walt','flat',{s:1.75,look:[.5,-.1]}));
add('a16',(t,u)=>{cam(960,540,1.04+u*.02);kitchen(t);table();D.who('dad',960,430,1.45,{mood:'sad',t,look:[0,.7]});for(const s of[-1,1])hand(960+s*110,900,66,C.dad.skin)});
add('a17',talk(k_(0),'dad','sad',{s:1.75,look:[-.4,.2],z:.06}));
add('a18',talk(k_(0),'eli','worry',{...EB,s:1.6,f:'ots',w:'dad',look:[.5,0]}));
add('a19',(t,u)=>{cam(960,540,1.08+u*.07);kitchen(t,.2);one('dad',1040,490,1.7,t,{mood:'sad',look:[-.8,.4],tilt:-.05})});

// ===== days 52-88: the work =====
add('b1',talk(k_(0),'junie','flat',{s:1.7,look:[.2,0],g:'count',ov:t=>{eliH(t,'DAY 52','$10,000');const a=A('b1');big('38 DAYS',t,a+.4,420,290,130,'#fff');big('$38,000',t,a+1.9,1500,290,140,green,.05)}}));
add('b2',talk(k_(0),'junie','cool',{s:1.85,look:[-.2,-.1],z:.05}));
add('b3',(t,u)=>{cam(960,540,1.0+u*.012);const k=min(3,floor(u/.62));[['#4e8f96','eli',()=>at(240,350,.55,-.04+sin(t*7)*.02,()=>tableS())],['#b9824a','dad',()=>at(720,930,.6,0,()=>oldChair(1))],['#6a5a88','mom',()=>at(1200,820,.7,0,()=>lampS(0,0))],['#3f7a5c','junie',()=>at(1680,820,.8,0,()=>{R(-200,-110,400,220,10,'#fffbea',10);T('SOLD',0,4,110,'#c8321f',{st:0})})]].forEach(([c,w,f],i)=>{x0(c,i*480-(i?0:600),-600,i===3?1300:480+(i?0:600),2400);if(k<i)return;D.who(w,i*480+240,560+(i===0?60:-60),.95,{body:w==='eli'?'big':undefined,mood:i%2?'happy':'strain',t,look:[0,i?.5:-.5]});f()});for(const a of[480,960,1440])L([[a,-100],[a,1200]],16,'#fff',7)});
W('b3',.45,(t,u)=>{cam(960,540,1.04+u*.03);blueB(t,'#2aa79b','#37b3a7');clip(q=>q.rect(-200,-300,2400,1060),()=>D.who('junie',960,330,1.0,{mood:'cool',t,look:[0,.2]}));at(960,720,1.5,sin(t*2)*.02,()=>tub(t));if(u>1.4)pop(t,fr('b3',.45)+1.4,960,740,()=>{R(-170,-52,340,104,12,'#ffd54a',10);T('KEVIN',0,4,84,INK,{st:0})},-.06)});
add('b4',(t,u)=>{cam(960,540,1.02+u*.02);gB(t,{nobench:1});R(560,150,800,24,10,'#a9adba',9);const p=(1-cos(t*4))/2;S2.hang(t,960,160,.72,{sweat:1,mood:'strain',p,g:170});dayCard(t,A('b4'),'DAY 60');big('10',t,A('b4')+1.3,1560,420,300)});
W('b4',.42,(t,u)=>{cam(960,560,1.05+u*.03);fill(G(0,1080,'#7a4a42','#4c3040'));S.bell(960,360,t,fr('b4',.42)+.6);for(const q of[.6,1.15])if(u>q)big('DING!',t,fr('b4',.42)+q,q<1?420:1500,q<1?330:620,170);const v=ez(u/.5);L([[700,1300],[820,1000],[890,mix(1000,640,v)]],120,'#2f6fd0');hand(890,mix(960,600,v),80,C.eli.skin)});
W('b4',.72,(t,u)=>{cam(960,540,1.1+u*.04);fill(G(0,1080,'#7a4a42','#4c3040'));at(960,520,3.4,0,()=>{S.bell(0,0,t,0);for(const s of[-1,1]){E(s*24,10,15,17,'#fff',5);E(s*24+5,16,6,7,INK,0);L([[s*42,-16],[s*10,-6]],7,INK,0)}L([[-14,44],[14,44]],6,INK,0)})});
add('b5',(t,u)=>{cam(960,540,1.04+u*.03);kitchen(t);D.who('eli',560,500,1.45,{...EB,mood:'cool',t,look:[.7,.1]});one('junie',1340,600,1.3,t,{mood:u>1.9?'cool':'flat',look:[-.7,.1]});big('151 LB',t,A('b5')+.6,960,940,170)});
add('b6',(t,u)=>{cam(960,540,1.05+u*.03);blueB(t);phone(1100,560,1.0,sin(t*40)*.03,()=>{T('CALLING…',0,-240,50,INK,{st:0});E(0,-40,110,110,'#f0bd95',9);T('?',0,-34,140,INK,{st:0});E(0,200,60,60,green,9)});D.who('eli',480,540,1.25,{...EB,mood:'flat',t,look:[.8,0]});dayCard(t,A('b6'),'DAY 70')});
const strg=(t,o={})=>{living(t);at(1330,870,.98,0,()=>fw({w:0}));if(o.cloth)x0('rgba(0,0,0,0)',0,0,1,1)};
add('b7',(t,u)=>{cam(960,540,1.05+u*.03);strg(t);one('neigh',640,520,1.5,t,{mood:'flat',look:[.6,.1]})});
add('b8',(t,u)=>{cam(960,540,1.02+u*.02);strg(t);at(1330,20,1,sin(t)*.02,()=>P('M-110,70 L0,-40 L110,70Z','#ffd54a',9));full('neigh',700,1000,.9,{mood:'happy',t,look:[.8,-.1],arms:[[-190,330,-165,480],[230,280,330,180]]});big('69 DAYS',t,A('b8')+3,480,260,140,'#fff')});
add('b9',talk(strg,'neigh',t=>t>A('b9')+1.6?'sad':'happy',{s:1.5,px:660,look:[.3,.1]}));
W('b9',.5,(t,u)=>{cam(960,540,1.05+u*.04);strg(t);one('neigh',560,520,1.4,t,{mood:'worry',look:[.8,0]});full('cust',1000,1040,.9,{mood:'angry',t,look:[.8,-.1],arms:[[-210,330,-110,390],[210,330,110,390]]})});
add('b10',(t,u)=>{cam(960,540,1.03+u*.02);kitchen(t);table.call;const h=max(0,1-abs(u-2.2)/.22);at(1200,870,.98,h*.05,()=>fw({w:0}));full('eli',mix(760,900,h),1010,.95,{...EB,mood:u>2.1?'cool':'flat',t,look:[.7,0],arms:[[-220,330,-110,390],[200,330,165,480]],aw:72});if(u>2.2)big('BONK',t,A('b10')+2.2,1540,420,130,'#fff')});
add('b11',(t,u)=>{cam(960,540,1.04+u*.02);kitchen(t);at(1230,920,.98,0,()=>fw({w:u>1.2}));full('dad',640,1010,.95,{mood:'happy',t,look:[.8,.4],arms:[[-190,330,-165,480],[220,330,330,420]],aw:84})});
W('b11',.42,(t,u)=>{cam(960,540,1.04+u*.02);kitchen(t);const a=sin(t*1.6)*260;at(960+a,930,.95,-cos(t*1.6)*.03,()=>fw({sp:a/27}));D.who('junie',960+a,70,.0001,{t});full('eli',960+a-330,1010,.85,{...EB,mood:'happy',t,walk:a/40,stride:70,look:[.8,0],arms:[[-120,300,80,300],[220,300,250,270]],aw:72})});
W('b11',.78,(t,u)=>{cam(960,540,1.05+u*.05);warm(t,'#c8622b','#d8733a');for(const s of[-1,1])at(960+s*330,640,1,0,()=>{E(0,0,190,190,'#2b2438',16);E(0,0,80,80,'#cfcfe0',12);const q=t*5;for(let i=0;i<4;i++)L([[0,0],[cos(q+i*PI/2)*72,sin(q+i*PI/2)*72]],12,'#8f97a8',0)});R(480,380,960,90,10,'#a8683c',14);big('REMEMBER THE WHEELS',t,fr('b11',.78)+.1,960,210,110)});
add('b12',(t,u)=>{cam(960,430,.9+u*.02);hotel(t);});
W('b12',.42,(t,u)=>{cam(960,540,1.02+u*.03);corridor(t,160);big('140 ROOMS',t,fr('b12',.42)+.1,960,950,150)});
add('b13',(t,u)=>{cam(960,540,1.05+u*.03);hotel(t);full('deal',1180,1010,1.0,{mood:'cool',t,look:[-.7,0],arms:[[-250,300,-290,210],[190,330,165,480]]});eli(600,1010,.95,t,{mood:'shock',look:[.8,-.1]});big('$19,000',t,A('b13')+.9,960,96,150,green)});
add('b14',(t,u)=>{cam(960,540,1.06+u*.05);hotel(t);one('junie',960,520,1.65,t,{mood:'cool',look:[.2,-.2]})});
add('b15',(t,u)=>{cam(960,540,1.02+u*.02);corridor(t,240);const b=abs(sin(t*7))*10;full('eli',960,1010-b,.95,{...EB,mood:'strain',sweat:1,t,walk:t*7,stride:80,look:[.7,0],arms:[[-220,130,-150,-170],[220,130,150,-170]],aw:74});at(960,1010-606*.95-190-b,1,-.02,()=>matt(0,0));digi(String(min(140,1+floor(u*40)))+'/140')});
W('b15',.38,(t,u)=>{cam(960,540,1.05+u*.04);warm(t,'#ffb52e','#ffc654');at(960,560,1,sin(t*3)*.03,()=>{R(-300,-380,600,820,50,'#f4f1ea',14);for(let i=-1;i<2;i++)L([[i*150,-370],[i*150,430]],6,'#c9d3e6',0);for(let i=-2;i<3;i++)L([[-292,i*140],[292,i*140]],6,'#c9d3e6',0);clip(q=>q.ellipse(0,-120,150,170,0,0,7),()=>{x0('#3a2c40',-200,-320,400,400);D.who('eli',0,-90,1.0,{mood:'sad',t})});E(0,-120,150,170,0,12)});big('FIRED',t,fr('b15',.38)+1.2,1500,300,170,'#c8321f')});
W('b15',.74,(t,u)=>{cam(960,540,1.03+u*.03);hotel(t);const b=abs(sin(t*7))*10;full('eli',mix(1000,700,cl(u/2.5)),1010-b,.95,{...EB,mood:'cool',t,walk:-t*7,stride:80,look:[-.7,0],arms:[[-220,130,-150,-170],[220,130,150,-170]],aw:74});for(const k of[0,1])at(mix(1000,700,cl(u/2.5)),1010-606*.95-190-b-k*126,1,.02-k*.04,()=>matt(0,0,0,k?'#e6eefb':undefined));big('x2',t,fr('b15',.74)+.2,1560,420,260)});
add('b16',(t,u)=>{cam(960,540,1.03+u*.03);hotel(t,{dark:u>.9});at(640,820,1.3,0,()=>lampS(0,0,sin(t*2)*.02));if(u>1.4)key(1300,620,1.1,.2+sin(t*3)*.06);dayCard(t,A('b16'),'DAY 88')});
W('b16',.55,(t,u)=>{cam(960,540,1.05+u*.03);hotel(t,{dark:1});D.who('deal',1250,480,1.45,{mood:'smug',t,look:[-.6,.2]});at(mix(900,640,ez(u/.5)),700,.62,-.06,()=>cheque(t));hand(mix(1300,1040,ez(u/.5)),740,60,C.deal.skin)});
add('b17',(t,u)=>{cam(960,540,1.04+u*.03);blueB(t,'#1f6f5a','#268068');big('$29,000',t,A('b17')+1.1,960,360,190,'#fff',0);big('+ $19,000',t,A('b17')+.1,960,580,190,green,0);if(u>2.2){L([[560,700],[1360,700]],16,'#fff',0);big('$48,000',t,A('b17')+2.3,960,850,240,'#ffe21f',0)}});
add('b18',(t,u)=>{cam(960,540,1.05+u*.04);kitchen(t);one('junie',960,500,1.65,t,{mood:u>1.5?'shock':'cool',look:[0,-.1]});eliH(t,'DAY 88','$48,000');if(u>1.6)for(let i=0;i<24;i++)R(rnd(i)*1920,((u-1.6)*420+rnd(i+9)*1300)%1300-100,22,34,4,['#ffe21f','#e34b5f','#8ed08a','#8fd0ea'][i%4],0)});
add('b19',(t,u)=>{cam(960,540,1.03+u*.02);kitchen(t);const q=sin(t*5);full('dad',800+q*40,1010,.95,{mood:'happy',t,tilt:q*.1,walk:t*5,stride:40,look:[.7,0],arms:[[-210,200,-260,60],[220,270,300,210]],aw:84});at(1220+q*40,930,.9,q*.05,()=>fw({sp:q*3}));notes(t,980,260,5,500)});

// ===== day 89: no money =====
add('c1',(t,u)=>{cam(960,540,1.04+u*.02);bank(t);one('eli',960,500,1.55,t,{body:'big',mood:'happy',mute:1,look:[.2,0]});dayCard(t,A('c1'),'DAY 89');digi('12:00')});
add('c2',(t,u)=>{cam(960,540,1.04+u*.04);bank(t);D.who('tel',960,430,1.4,{mood:u>1.9?'worry':'flat',t,look:[.2,.6]});R(560,860,800,300,14,'#3b4254',13);for(let i=0;i<8;i++)R(590+i*94,880,76,50,8,'#cfd5e2',5);for(const s of[-1,1])hand(960+s*(110+sin(t*9+s)*30),880+abs(sin(t*14+s))*14,46,'#8f5d3f')});
add('c3',talk(bank,'eli','worry',{body:'big',mute:1,s:1.75,look:[.3,.1],z:.07}));
add('c4',(t,u)=>{cam(960,540,1.06+u*.05);bank(t);at(960,560,1.0,-.03,()=>cheque(t,{bad:max(.001,(u-.5)/.25)}))});
add('c5',(t,u)=>{cam(960,540,1.05+u*.04);blueB(t,'#5a2c6e','#6a3a80');D.who('eli',640,520,1.45,{...EB,mood:'worry',t,look:[.8,0]});phone(1280,560,.9,.06,()=>{T('HOTEL',0,-240,60,INK,{st:0});if(u>.9)T('NO SUCH',0,-40,64,'#c8321f',{st:0}),T('NUMBER',0,40,64,'#c8321f',{st:0})})});
W('c5',.42,(t,u)=>{cam(960,540,1.03+u*.02);hotel(t,{dark:1});runP('eli',mix(200,960,ez(u/1.4)),1010,.95,u<1.4?t:PI/26,{...EB,aw:72,mood:'shock',look:[.6,-.2]});if(u>1.3)at(1230,800,1,-.05,()=>{R(-180,-60,360,120,8,'#fff',10);T('EMPTY',0,4,84,'#c8321f',{st:0})})});
W('c5',.72,(t,u)=>{cam(960,540,1.05+u*.04);hotel(t,{dark:1});X().globalAlpha=max(.0,1-u/1.1);full('deal',960,1010,1.05,{mood:'smug',t,arms:AC.REST,aw:80});X().globalAlpha=1;if(u>.8)big('?',t,fr('c5',.72)+.8,960,560,420,'#fff',0)});
add('c6',(t,u)=>{cam(960,540,1.05+u*.04);kitchen(t);D.who('mom',560,500,1.45,{mood:'worry',t,look:[.6,.4],open:say('mom',t)});at(1290,620,.72,.04,()=>cheque(t));hand(900,680,54,C.mom.skin)});
add('c7',(t,u)=>{const v=ez(u/1.7);cam(mix(960,600,v),mix(540,770,v),mix(1,2.5,v));desk('#a8683c');at(960,560,1.15,0,()=>cheque(t,{z:26}))});
W('c7',.68,(t,u)=>{cam(960,540,1.06+u*.06);warm(t,'#1b1240','#2a1c4c');D.who('voss',960,500,1.7,{mood:'smug',t,look:[0,.1]})});
add('c8',(t,u)=>{cam(960,540,1.04+u*.04);warm(t,'#c8321f','#d8432c');for(let i=0;i<14;i++)at(330+(i%7)*210,360+floor(i/7)*260,1,0,()=>{R(-85,-100,170,200,12,'#fff',9);x0('#2f6fd0',-80,-95,160,44);T(String(75+i),0,30,88,INK,{st:0});if(u>.9+i*.11)L([[-70,-80],[70,80]],18,'#c8321f',0),L([[70,-80],[-70,80]],18,'#c8321f',0)})});
add('c9',(t,u)=>{cam(960,540,1.04+u*.02);bank(t);at(960,600,.95,-.03,()=>{R(-520,-260,1040,520,14,'#fffdf4',14);x0('#223a6b',-512,-252,1024,96);T('CITY BANK CHECK',0,-202,60,'#fff',{st:0});T('$29,000',0,30,210,'#2f7a55',{st:0})})});
W('c9',.5,(t,u)=>{cam(960,540,1.04+u*.03);warm(t,'#1f6f5a','#268068');money(t,fr('c9',.5)+.05,960,870,24,1.3);big('$19,000 CASH',t,fr('c9',.5)+.4,960,420,190,green);if(t>fr('c9',.8))big('NOON TOMORROW',t,fr('c9',.8),960,200,110,'#fff',.02)});
add('c10',(t,u)=>{cam(960,540,1.08+u*.08);kitchen(t,.25);one('junie',960,500,1.8,t,{mood:'worry',look:[0,0]});digi('24:00')});
add('c11',(t,u)=>{cam(960,540,1.04+u*.03);hall(t);runP('eli',mix(500,1180,ez(u/1.8)),1030,1.05,u<1.8?t:0,{...EB,aw:72,mood:'angry'})});
add('c12',talk(hall,'dad','angry',{s:1.85,look:[.6,0],z:.05}));
add('c13',talk(hall,'dad','flat',{s:1.6,f:'ots',w:'eli',look:[.5,.1]}));

// ===== the long afternoon =====
add('d1',talk(k_(0),'junie','flat',{s:1.75,look:[.3,-.1],z:.05}));
add('d2',(t,u)=>{cam(960,540,1.02+u*.02);front(t);at(1420,985,.62,0,()=>ice(t));notes(t,1400,420,4,300);for(let i=0;i<3;i++)at(330+i*130,930,.55,0,()=>oldChair(1))});
W('d2',.5,(t,u)=>{cam(960,540,1.05+u*.04);kitchen(t);[['mom',300],['dad',740],['eli',1180],['junie',1620]].forEach(([k,a],i)=>D.who(k,a,i===3?640:540,1.1,{body:k==='eli'?'big':undefined,mood:i%2?'cool':'flat',t:t+i}))});
const lot=t=>{S2.harbor(t);x0('#8f97a5',-600,860,3200,900);x0('#aab2bf',-600,860,3200,14)};
// the harbour man has no face card of his own, so he wears a cap like in episode 3
add('d3',(t,u)=>{cam(960,540,1.03+u*.03);lot(t);at(1330,930,1.1,0,()=>ice(t));notes(t,1250,300,4,350);eli(520,1010,.95,t,{mood:'sad',look:[.8,0]});digi('2:00 PM')});
add('d4',(t,u)=>{cam(960,540,1.05+u*.04);lot(t);at(1480,930,.95,0,()=>ice(t));one('neigh',640,490,1.5,t,{mood:'flat',look:[.7,0]})});
add('d5',talk(lot,'eli','flat',{...EB,s:1.75,look:[-.4,0]}));
add('d6',talk(lot,'neigh','happy',{s:1.65,look:[.4,0]}));
add('d7',(t,u)=>{cam(960,540,1.04+u*.02);blueB(t,'#1f6f5a','#268068');money(t,A('d7')+.1,960,860,15,1.3);big('$2,500',t,A('d7')+.3,960,350,220,green)});
W('d7',.28,(t,u)=>{cam(960,560,1.05,-.12);town(t,500);at(960,950,.95,0,()=>ice(t,{go:1,dr:()=>D.who('neigh',298,-236,.4,{mood:'happy',t,look:[.5,0]})}));notes(t,860,330,6,-600)});
W('d7',.66,(t,u)=>{cam(960,540,1.04+u*.02);lot(t);const v=cl(u/2.6);at(mix(1250,1760,v),mix(900,845,v),mix(.6,.12,v),0,()=>ice(t,{go:1}));notes(t,mix(1200,1700,v),mix(440,700,v),4,80);AC.backOf('eli',-1,t)});
const sale=(t,o={})=>{front(t,o);for(let i=0;i<5;i++)at(180+i*130,930,.5,0,()=>oldChair(1));at(1230,900,.5,0,()=>tableS(0));at(1500,880,.8,0,()=>lampS(0,0));at(1640,905,.8,0,()=>lampS(0,0));if(o.bed!==0)at(1600,985,.8,0,()=>{R(-260,-60,520,100,20,'#f4f1ea',10);R(-290,-150,40,230,8,'#8a5230',9);R(250,-90,40,170,8,'#8a5230',9);R(-240,-90,150,50,20,'#8fb8e0',8)})};
add('d8',(t,u)=>{cam(960,560,1.02+u*.02);sale(t);digi('4:00 PM');goal(t,4300)});
W('d8',.5,(t,u)=>{cam(mix(400,1500,ez(u/2.6)),800,1.5);sale(t)});
add('d9',(t,u)=>{cam(960,540,1.05+u*.04);sale(t,{hx:400});one('junie',760,560,1.45,t,{mood:'flat',look:[.6,.1]});});
add('d10',(t,u)=>{cam(960,540,1.04+u*.02);sale(t,{eve:1,bed:0});at(1180,960,1.1,0,()=>chairD());full('dad',820,1010,1.0,{mood:'sad',t,look:[.7,.4],arms:[[-190,330,-165,480],[230,320,260,400]],aw:84})});
W('d10',.55,(t,u)=>{cam(960,540,1.04+u*.03);front(t,{eve:1});const v=ez(u/1.6);at(mix(1180,2300,v),960-abs(sin(t*8))*8,1.1,0,()=>chairD());full('dad',820,1010,1.0,{mood:u>1.4?'flat':'sad',t,look:[mix(.7,0,ez((u-1.6)/.4)),0],arms:AC.REST,aw:84});});
add('d11',(t,u)=>{cam(960,540,1.04+u*.03);front(t,{n:1});if(u>1.3)fill(RG(960,800,520,'rgba(255,235,160,.35)','rgba(255,235,160,0)'));at(960,1000,.72,0,()=>fw({}));at(1180,880,1,.06,()=>{R(-120,-60,240,120,8,'#fff',9);T('$50',0,-4,84,'#c8321f',{st:0});L([[-90,-20],[90,20]],0,INK,0)});digi('9:00 PM');goal(t,6100)});
add('d12',(t,u)=>{cam(960,540,1.04+u*.03);bare(t,{d:.3});D.who('mom',960,480,1.55,{mood:'sad',t,look:[u>2?-.6:0,.4]});R(1120,760,300,190,8,'#f0e2bd',11);L([[1120,764],[1270,860],[1420,764]],7,'#b79c62',0);hand(1150,850,56,C.mom.skin)});
add('d13',talk(t=>bare(t,{d:.3}),'mom','sad',{s:1.8,look:[.2,.1],z:.05}));
W('d13',.98,(t,u)=>{cam(960,540,1.1+u*.06);bare(t,{d:.45});fill(RG(960,560,640,'rgba(255,230,150,.35)','rgba(255,230,150,0)'));L([[700,1300],[860,900],[940,640]],190,C.mom.skin);for(let i=0;i<4;i++)L([[880+i*56,620],[862+i*66,420+abs(i-1.5)*26]],50,C.mom.skin);R(840,560,260,240,70,C.mom.skin,10);x0(C.mom.skin,866,575,208,80);L([[975,545],[1012,545]],9,'#fff0d8',0);R(960,520,64,20,8,'#ffd9b8',0)});
add('d14',(t,u)=>{cam(960,540,1.05+u*.04);clockD('12:00')});
add('d15',(t,u)=>{cam(960,540,1.05+u*.05);bare(t,{d:.35});one('junie',960,500,1.65,t,{mood:'sad',look:[0,.1]});big('$7,000',t,A('d15')+.3,1510,330,170,green)});
add('d16',(t,u)=>{cam(960,540,1.06+u*.06);bare(t,{d:.45});one('eli',960,500,1.7,t,{...EB,mood:'sad',mute:1,look:[0,.3]});goal(t,7000)});
// ===== the empty house =====
const nB=t=>{bare(t,{d:.5});fill(RG(960,420,760,'rgba(170,190,255,.22)','rgba(170,190,255,0)'))};
add('e1',(t,u)=>{cam(960,540,1.0+u*.02);nB(t);at(1480,930,.72,0,()=>fw({}));full('eli',760,1000,.62,{...EB,mood:'sad',t,arms:AC.REST,aw:72,look:[.4,-.2]})});
W('e1',.5,(t,u)=>{cam(960,540,1.05+u*.03);nB(t);D.who('dad',900,500,1.45,{mood:'tired',t,look:[.2,.1]});['GOOD NIGHT','good night','good night'].forEach((s,i)=>{if(u>.3+i*.55)big(s,t,fr('e1',.5)+.3+i*.55,[420,1480,1560][i],[260,340,620][i],[96,72,48][i],['#fff','#b9c4f0','#7f8cc8'][i])})});
add('e2',(t,u)=>{cam(960,540,1.05+u*.04);nB(t);one('junie',960,540,1.6,t,{mood:'flat',look:[0,.6]});P('M600,900 L960,930 L1320,900 L1350,1200 H570Z','#d8344f',12);L([[960,930],[960,1200]],9,INK,0);hand(600,980,56,C.junie.skin);hand(1330,990,56,C.junie.skin)});
add('e3',talk(nB,'eli','flat',{...EB,s:1.7,look:[.4,.1]}));
add('e4',(t,u)=>{cam(960,540,1.0+u*.02);fill('#3a3350');notebook(t,A('e4')-.2,[['Mrs. Okafor: piano',0],['Lady with curlers: $600',.35],['Pruitt: one safe',.7],['Goose lamp: two people',1.05],['Garbage man: a cube',1.4]],'61 PEOPLE')});
add('e5',talk(nB,'eli','angry',{...EB,s:1.8,look:[.4,.1]}));
add('e6',talk(nB,'junie','flat',{s:1.75,look:[-.4,-.1]}));
add('e7',talk(nB,'eli','angry',{...EB,s:1.6,f:'ots',w:'junie',look:[.5,.4],wb:''}));
add('e8',talk(nB,'junie','sad',{s:1.7,look:[-.4,-.1]}));
add('e9',(t,u)=>{cam(960,540,1.12+u*.08);nB(t);one('junie',960,520,1.9,t,{mood:'flat',look:[0,0]})});
add('e10',(t,u)=>{cam(960,540,1.03+u*.02);room(t);x0('rgba(190,205,255,.08)',500,820,900,160);for(const q of[850,940])L([[1400,q],[2100,q+10]],96,'#39405e');at(960,900,1,-PI/2,()=>D.who('eli',0,-100,.9,{...EB,mood:'sad',t,look:[-.4,0]}));});
W('e10',.45,(t,u)=>{cam(960,540,1.05+u*.04);fill('#171236');R(620,60,680,1100,8,'#4a3a3a',16);x0('#2a2f5e',640,80,640,1000);const v=ez((u-.3)/.9);P(`M${1270-v*420},90 L1270,80 V1080 L${1270-v*420},1040Z`,'#4b7a5a',12);if(u>.9){full('junie',830,1040,.75,{mood:'flat',t,look:[.6,0],walk:t*4,stride:40,arms:[[-170,330,-150,470],[170,300,90,330]]});}});
W('e10',.78,(t,u)=>{cam(960,540,1.06+u*.05);nst(t,120);full('mom',820,1010,1.0,{mood:'flat',t,walk:t*6,stride:70,look:[.7,0],arms:[[-190,330,-165,480],[190,330,230,380]]});full('junie',1180,1010,.8,{mood:'flat',t,walk:t*7,stride:60,look:[.7,0],arms:[[-170,330,-150,470],[170,300,60,300]]});key(1060,640,.5,sin(t*9)*.4)});

// ===== day 90, 5 AM =====
add('f1',(t,u)=>{cam(960,540,1.03+u*.03);gymFront(t,{night:1});runP('eli',mix(300,1000,ez(u/2.6)),1010,.9,u<2.6?t:0,{...EB,aw:72,mood:'flat'});dayCard(t,A('f1'),'DAY 90');digi('5:00 AM')});
add('f2',talk(gN,'walt',t=>t>fr('f2',.4)?'worry':'shock',{s:1.65,look:[.5,0]}));
add('f3',talk(gN,'eli','flat',{...EB,s:1.75,look:[-.5,.1],z:.06}));
add('f4',(t,u)=>{cam(960,540,1.04+u*.03);gN(t);barbell(900,880,430,2);full('walt',1400,1010,.95,{mood:'flat',t,look:[-.7,.5],arms:[[-250,300,-310,420],[210,330,-150,460]],aw:80});at(mix(1230,1180,ez(u/1.4)),880,1,0,()=>R(-16,-92,32,184,8,'#8f2f2a',8))});
add('f5',(t,u)=>{cam(960,540,1.0+u*.02);gN(t);const v=ez((u-.5)/1.3);lift(t,mix(480,300,v),'strain',{pl:3,cr:0,sw:1});big('185 LB',t,A('f5')+.2,430,300,170)});
W('f5',.54,(t,u)=>{cam(960,540,1.05+u*.04);gN(t);X().save();X().filter='sepia(.6)';gym(t,{nobench:1});full('eli',960,1010,.95,{body:'tee',mood:'strain',t:1,look:[0,.6],arms:[[-190,330,-150,460],[190,330,150,460]]});barbell(960,404+460*.95+30,470,0);X().restore();label('DAY 1',t,fr('f5',.54))});
add('f6',talk(gN,'walt','flat',{s:1.6,f:'ots',w:'eli',look:[.5,.1]}));
add('f7',talk(gN,'eli','sad',{...EB,s:1.75,look:[-.4,.3],ov:t=>big('$12,000',t,A('f7')+.15,1480,300,160,red)}));
add('f8',(t,u)=>{cam(960,540,1.06+u*.04);gN(t);sweep(t*.7,880,'sad',{look:[.3,.6]})});
add('f9',talk(gN,'eli',t=>t>fr('f9',.55)?'sad':'worry',{...EB,s:1.7,look:[-.4,.1],g:'fists',z:.05}));
add('f10',(t,u)=>{cam(960,540,1.06+u*.06);gN(t);one('walt',960,470,1.85,t,{mood:u>1.2?'cool':'flat',look:[.2,.05]})});

// ===== the line =====
const qs=['oka','cust','fore','neigh','drv','mov2','tel','deal'];
const queue=(t,o={})=>{for(let r=1;r>=0;r--)for(let i=0;i<9;i++){const q=[['oka','p1','fore','p2','p3','cust','p4','neigh','p5'],['drv','p6','tel','p7','p8','pem','p9','p10','p11']][r][i];D.who(q,(r?60:140)+i*215,(r?690:800)+sin(t*2+i+r)*5,.62-r*.12,{mood:['happy','flat','cool'][(i+r)%3],t:t+i,look:[.6,0]})}};
add('g1',(t,u)=>{cam(960,560,mix(1.3,1.0,ez(u/2.2)));front(t);queue(t);digi('7:00 AM')});
W('g1',.52,(t,u)=>{cam(960,540,1.06+u*.04);front(t,{hx:400});D.who('eli',1000,500,1.5,{...EB,mood:'shock',t,look:[u>1?-.7:.7,0]})});
const box=(o={})=>{P('M-200,-130 L-150,-190 H150 L200,-130Z','#a9743a',10);R(-200,-130,400,240,6,'#d9a05a',13);T('ELI',0,-4,120,INK,{st:0})};
const deskJ=(t,o={})=>{front(t,{hx:o.hx||1500});at(o.bx||1030,860,1.0,0,()=>{for(let i=0;i<(o.n||0);i++)wad(-110+(i%3)*110,-160-floor(i/3)*34,.8,(rnd(i)-.5)*.3);box()})};
add('g2',(t,u)=>{cam(mix(1300,700,ez(u/3)),560,1.25);front(t);queue(t)});
W('g2',.55,(t,u)=>{cam(960,540,1.05+u*.04);deskJ(t,{n:3});D.who('junie',560,600,1.35,{mood:'flat',t,look:[.5,.2]})});
add('g3',(t,u)=>{cam(960,540,1.06+u*.04);deskJ(t,{n:3});one('junie',560,580,1.5,t,{mood:'flat',look:[.7,-.2]})});
const give=(t,k,m,n,o={})=>{deskJ(t,{n,bx:1420,hx:400});one(k,o.px||720,480,1.55,t,{mood:m,look:o.look||[.5,.1]})};
add('g4',(t,u)=>{cam(960,540,1.04+u*.03);give(t,'oka','happy',4)});
add('g5',(t,u)=>{cam(960,540,1.06+u*.04);deskJ(t,{n:4});one('junie',560,580,1.5,t,{mood:'cool',look:[.6,-.1]})});
add('g6',(t,u)=>{cam(960,540,1.05+u*.04);give(t,'oka','happy',5,{look:[.1,0]})});
add('g7',(t,u)=>{cam(960,540,1.04+u*.03);give(t,'cust','happy',6);digi('8:00 AM')});
add('g8',(t,u)=>{cam(960,540,1.06+u*.04);give(t,'cust',u>2.4?'happy':'flat',u>2.9?9:6);if(u>2.7)big('$600',t,A('g8')+2.75,1420,330,190,green)});
add('g9',(t,u)=>{cam(960,540,1.04+u*.03);give(t,'fore','tired',9);digi('9:00 AM')});
add('g10',(t,u)=>{cam(960,540,1.06+u*.03);give(t,'fore',u>2.4?'worry':'flat',11,{look:[.2,.1]});if(u>3.6)big('$1,500',t,A('g10')+3.6,1420,300,180,green)});
add('g11',(t,u)=>{cam(960,540,1.04+u*.03);warm(t,'#a83a6a','#b8487a');D.who('p3',540,520,1.3,{mood:'happy',t,look:[.7,0]});D.who('p1',1380,520,1.3,{mood:'happy',t,look:[-.7,0]});at(960,620,.9,sin(t*2)*.03,()=>goose(t));if(u>1.7)for(let i=0;i<6;i++)pop(t,A('g11')+1.7+i*.08,500+i*185,200+(i%2)*80,()=>P('M0,40 C-70,-10 -40,-60 0,-24 C40,-60 70,-10 0,40Z','#ff6a8a',8))});
add('g12',(t,u)=>{cam(960,540,1.05+u*.04);give(t,'drv','worry',13)});
add('g13',(t,u)=>{cam(960,540,1.04+u*.02);warm(t,'#1f6f5a','#268068');pop(t,A('g13')+.1,430,420,()=>bill('$40',1.3),-.1);pop(t,A('g13')+1.1,960,420,()=>bill('$10',1.3),.05);if(u>1.9)pop(t,A('g13')+1.9,1480,520,()=>{R(-130,-180,260,360,50,'rgba(220,240,255,.9)',12);for(let i=0;i<22;i++)E(-90+rnd(i)*180,-90+rnd(i+30)*230,20,16,'#c8773a',5);R(-140,-220,280,60,12,'#c8321f',11)});goal(t,11400)});
W('g13',.55,(t,u)=>{cam(960,540,1.05+u*.04);front(t,{hx:1500});kid(700,720,2.6,0,1);at(1120,560,1,sin(t*3)*.04,()=>bill('$1',1.2));hand(950,600,70,'#8f5d3f')});
add('g14',(t,u)=>{cam(960,540,1.05+u*.03);front(t,{hx:400});D.who('eli',960,490,1.65,{...EB,mood:u>2.6?'shock':'sad',t,look:[0,0],open:u>1.9?.5:0})});
W('g14',.72,(t,u)=>{cam(960,540,1.05+u*.04);front(t,{hx:400});D.who('eli',700,500,1.5,{...EB,mood:'shock',t,look:[.2,0],open:.9});at(1380,660,1.15,0,()=>{L([[0,160],[0,420]],40,'#8a5230',11);P('M-190,150 V-60 Q-190,-170 -60,-170 H190 V150Z','#5b7fb0',13);P('M-190,150 V-60 Q-190,-170 -90,-170 Q10,-170 10,-60 V150Z','#1c1a2c',12);R(150,-260,18,110,4,'#c8321f',8);R(150,-270,70,44,4,'#c8321f',8)})});
add('g15',(t,u)=>{cam(960,540,1.05+u*.03);front(t,{hx:1500});one('dad',960,480,1.6,t,{mood:'flat',look:[-.3,.1]})});
add('g16',(t,u)=>{cam(960,540,1.04+u*.03);front(t,{hx:1500});D.who('eli',1240,500,1.35,{...EB,mood:'happy',t,look:[-.7,0]});one('dad',720,470,1.5,t,{mood:'happy',look:[.7,.1]})});

// ===== 11:15 =====
const pD=t=>porchD(t);
add('h1',(t,u)=>{cam(960,540,1.05+u*.05);clockD('11:15')});
add('h2',(t,u)=>{cam(960,540,1.05+u*.03);deskJ(t,{n:12});one('junie',540,580,1.5,t,{mood:u>1.2?'worry':'flat',look:[.3,0]});goal(t,14000);if(u>1.2)big('-$5,000',t,A('h2')+1.25,1480,300,150,red)});
add('h3',(t,u)=>{cam(960,540,1.0+u*.02);pD(t);full('walt',1160,1000,1.0,{mood:'flat',t,look:[-.5,0],arms:AC.REST,aw:80});digi('11:16')});
W('h3',.45,(t,u)=>{cam(960,540,1.06+u*.04);front(t,{hx:1500});D.who('eli',800,500,1.5,{...EB,mood:'shock',t,look:[.7,-.1]});if(u>1.2){at(1440,380,back((u-1.2)/.3)||.01,0,()=>{bubble(0,0,1.6);clip(q=>q.rect(-400,-184,800,336),()=>{at(-60,0,.62,0,()=>{R(-380,-180,760,420,6,'#7a4a42',20);T('GYM',0,-60,190,'#ffb09a');at(0,90,1,0,()=>R(-70,-20,140,170,4,'#33424f',14));});at(210,10,.62,0,()=>D.who('walt',0,0,1,{mood:'flat',t}))})})}});
add('h4',(t,u)=>{cam(960,540,1.04+u*.04);pD(t);full('dad',640,1180,1.15,{mood:'flat',t,look:[.8,0],arms:AC.REST,aw:84});full('walt',1330,1180,1.15,{mood:'sad',t,look:[-.8,0],arms:AC.REST,aw:80})});
add('h5',talk(pD,'walt','sad',{s:1.75,look:[-.5,.1]}));
add('h6',talk(pD,'dad','flat',{s:1.75,look:[.5,.1]}));
add('h7',(t,u)=>{cam(960,540,1.0+u*.03);pD(t);D.who('dad',380,520,1.1,{mood:'flat',t,look:[.8,0]});D.who('walt',1560,520,1.1,{mood:'flat',t,look:[-.8,0]});D.who('eli',960,620,1.0,{...EB,mood:'worry',t,look:[sin(u*4)>0?.8:-.8,0]})});
add('h8',(t,u)=>{cam(960,540,1.04+u*.03);pD(t);one('walt',1180,470,1.5,t,{mood:'flat',look:[-.5,.2]});at(mix(1100,760,ez(u/.5)),800,1,-.05,()=>{for(let i=0;i<4;i++)wad(0,-i*34,1.4)});hand(mix(1240,900,ez(u/.5)),790,60,C.walt.skin);big('$5,000',t,A('h8')+.2,500,400,170,green)});
add('h9',talk(pD,'eli','shock',{...EB,s:1.65,look:[.5,.1]}));
add('h10',talk(pD,'walt','flat',{s:1.85,look:[-.3,.1],z:.05}));
add('h11',(t,u)=>{cam(960,540,1.06+u*.05);front(t);one('junie',960,520,1.6,t,{mood:'happy',look:[0,0]});goal(t,19000);for(let i=0;i<20;i++)R(rnd(i)*1920,(u*500+rnd(i+9)*1300)%1300-100,22,34,4,['#ffe21f','#e34b5f','#8ed08a','#8fd0ea'][i%4],0)});
const fk=(t,o={})=>{kitchen(t);at(o.x||1150,930,o.s||1.0,o.r||0,()=>fw({h:o.h,open:o.open,in:o.in}))};
add('h12',(t,u)=>{cam(960,540,1.03+u*.03);fk(t,{open:1,in:()=>{for(let i=0;i<18;i++)wad(-90+(i%3)*90,330-floor(i/3)*60,.55,(rnd(i)-.5)*.1)}});full('junie',620,1000,.85,{mood:'cool',t,look:[.8,-.1],arms:[[-170,330,-150,470],[220,260,330,220]]})});
W('h12',.58,(t,u)=>{cam(960,540,1.03+u*.04);bare(t);at(960,930,1.0,0,()=>fw({}))});
add('h13',(t,u)=>{cam(960,540,1.05+u*.04);fk(t,{x:1240});eli(820,1010,.98,t,{mood:'cool',look:[.8,0],arms:[[-190,330,-165,480],[190,220,255,110]]});digi('11:31')});
W('h13',.6,(t,u)=>{cam(960,540,1.05+u*.04);shake(t,fr('h13',.6)+.55,.4,20);const v=ez((u-.5)/.12);fk(t,{x:1340,s:1.05,h:u>.5?0:1});D.who('eli',mix(820,620,v),500,1.4,{...EB,mood:u>.5?'shock':'strain',t,look:[.7,.2]});if(u>.5){at(mix(1180,930,v),760,1.25,.2,()=>grip());hand(mix(1180,930,v)-20,790,62,C.eli.skin);big('SNAP!',t,fr('h13',.6)+.52,1300,190,170,'#fff')}});
add('h14',(t,u)=>{cam(960,540,1.06+u*.05);fk(t,{x:1450,h:0});one('mom',760,500,1.6,t,{mood:'angry',look:[.4,0]})});
add('h15',(t,u)=>{cam(960,540,1.06+u*.06);fk(t,{x:1450,h:0});one('eli',760,500,1.6,t,{...EB,mood:u>1.5?'happy':'shock',mute:1,look:[0,0]});at(1120,860,1.1,.2,()=>grip());hand(1105,880,58,C.eli.skin)});
add('h16',(t,u)=>{const k=u<1.3?0:u<2.6?1:2;cam(960,540,1.04+u*.015);fk(t,{x:1240,h:0,r:k===1?sin(t*14)*.012:0});if(k===0)full('dad',800,1010,.98,{mood:'strain',t,look:[.8,.2],arms:[[-190,330,-165,480],[200,290,270+sin(t*22)*14,250]],aw:84});else if(k===1)full('mom',900+sin(t*9)*40,1010,.95,{mood:'angry',t,look:[.8,0],arms:[[-210,250,-300,330],[200,280,120,330]]});else full('walt',800,1010,.98,{mood:'flat',t,look:[.9,0],arms:[[-190,330,-165,480],[210,330,165,480]],aw:80})});
add('h17',(t,u)=>{cam(960,540,1.06+u*.05);fk(t,{x:1420,s:1.1,h:0});one('walt',800,480,1.6,t,{mood:'angry',look:[.9,.1]})});
add('h18',(t,u)=>{cam(960,540,1.05+u*.04);fk(t,{x:1420,h:0});one('dad',780,480,1.55,t,{mood:'happy',look:[.7,.2]})});
add('h19',(t,u)=>{cam(960,540,1.05+u*.05);clockD('11:46')});
W('h19',.38,(t,u)=>{cam(960,540,1.04+u*.03);front(t);at(480,1010,1,0,()=>{for(const a of[-260,260])for(let i=0;i<2;i++)R(a-30+i*0,-12+i*20,60,8,4,'#6b7080',0)});big('2 MILES',t,fr('h19',.38)+.1,960,300,180,'#fff');if(t>fr('h19',.7))big('NO TRUCK',t,fr('h19',.7),960,900,170,red,.03)});
add('h20',(t,u)=>{cam(960,540,1.04+u*.02);kitchen(t);[['mom',300],['dad',700],['eli',1160],['walt',1560]].forEach(([k,a],i)=>D.who(k,a,560,1.15,{body:k==='eli'?'big':undefined,mood:'flat',t:t+i,look:[a<960?.3:-.3,u>.5+i*.35?.9:0]}))});
W('h20',.68,(t,u)=>{const v=ez(u/1.2);cam(960,mix(560,830,v),mix(1.1,2.1,v));kitchen(t);at(960,930,1.0,0,()=>fw({h:0}))});
add('h21',(t,u)=>{cam(960,540,1.06+u*.05);kitchen(t);one('dad',960,480,1.75,t,{mood:'cool',look:[-.3,.1]})});

// ===== downhill =====
add('i1',(t,u)=>{ride(t,u,{px:mix(300,900,ez(u/1.2)),mood:'shock',sp:1200});label('11:52 AM',t,A('i1'))});
add('i2',(t,u)=>{cam(960,540,1.05+u*.05,.13);hill(t,1000);runP('mom',700,985,1.0,t,{mood:'shock',open:say('mom',t),arms:[[-200,260,-120,40],[200,260,120,40]]});runP('junie',1250,985,.8,t+.3,{mood:'strain'})});
add('i3',(t,u)=>{ride(t,u,{z:1.25,dz:.08,py:1260,s:.8,mood:'shock',sp:1000,look:[-.8,.2]})});
add('i4',(t,u)=>{cam(960,500,1.5+u*.02,.1);X().translate(sin(t*31)*4,cos(t*27)*5);hill(t,1000);rider(t,960,1455,1.0,{mood:'strain',sp:1,look:[.1,.1]});const a=A('i4');[['UNDER ME',.9],['EVERYWHERE',2.2]].forEach(([s,d],i)=>{if(t>a+d)big(s,t,a+d,i?1400:520,i?420:330,80,'#fff')})});
add('i5',(t,u)=>{ride(t,u,{z:1.25,s:.72,py:1060,broom:1,mood:'cool',look:[.5,.3],ba:-.4*(1-ez(u/.4))})});
add('i6',(t,u)=>{ride(t,u,{broom:1,mood:'strain',look:[.5,.5],ba:-.15});for(let i=0;i<8;i++){const v=(t*3+i/8)%1;E(1135-v*260,960-v*150*rnd(i),8*(1-v)+2,8*(1-v)+2,'#ffe21f',0)}});
W('i6',.5,(t,u)=>{const v=ez((u-.4)/1.2);cam(960,560,1.06,.13-v*.22);X().translate(sin(t*31)*4,0);hill(t,1000);rider(t,960,980,.62,{broom:1,mood:'strain',r:-.24*sin(v*PI),look:[-.7,.2],ba:.1});if(u>.9)at(460,420,1,-PI/2,()=>arrow(0,0,1.1,0,'#ffe21f'))});
const bus=(a)=>at(a,0,1,0,()=>{R(-620,360,1240,500,40,'#e8a92e',15);for(let i=0;i<5;i++)R(-560+i*200,420,160,170,12,'#bfe3f2',10);R(440,420,140,400,10,'#8fc0d8',10);T('CITY BUS',-120,700,110,'#fff');for(const q of[-360,360]){E(q,870,90,90,'#2b2438',13);E(q,870,38,38,'#cfcfe0',8)}});
add('i7',(t,u)=>{ride(t,u,{broom:1,mood:'shock',back:()=>bus(mix(2600,-1400,cl((u-.1)/1.0))),px:960})});
W('i7',.3,(t,u)=>{ride(t,u,{broom:1,mood:'shock',px:1150,look:[-.8,.2],back:()=>{const a=mix(1800,-900,cl(u/1.3));full('p1',a,900,.75,{mood:'shock',t,look:[.6,0],arms:[[-250,160,-260,-40],[250,160,260,-40]]});P(`M${a-130},700 Q${a},640 ${a+130},700 L${a+190},900 H${a-190}Z`,'#fff',10);full('p3',a+260,900,.75,{mood:'shock',t,look:[.6,0],arms:[[-250,160,-260,-40],[250,160,260,-40]]});for(let i=0;i<8;i++)E(a-200+i*80,330+sin(t*6+i)*40,12,12,['#ff8fa6','#fff'][i%2],4)}})});
W('i7',.62,(t,u)=>{ride(t,u,{broom:1,mood:'shock',px:mix(500,1250,ez(u/1.1)),back:()=>at(mix(1900,1250,cl(u/1.0)),0,1,0,()=>{R(-330,330,700,560,8,'#f2c6a0',14);R(-360,300,760,80,8,'#c8321f',13);T('BAKERY',20,344,76,'#fff',{st:0});R(-270,430,330,260,8,'#fff3c8',11);for(let i=0;i<3;i++)E(-200+i*100,640,44,26,'#c98a4a',8);R(130,430,170,450,6,'#8a5230',11)})});if(u>1.05){fill(`rgba(255,250,235,${cl(1-(u-1.05)/.35)})`);big('CRASH!',t,fr('i7',.62)+1.05,960,420,230)}});
add('i8',(t,u)=>{cam(960,500,1.45+u*.04,.1);hill(t,1000);const br=(a,b,r)=>at(a,b,1,r,()=>{R(-150,-36,300,72,36,'#d9964a',11);for(let i=-2;i<3;i++)L([[i*50-10,-22],[i*50+14,18]],7,'#a8662a',0)});rider(t,960,1455,1.0,{mood:'flat',sp:1,look:[0,0],broom:0});br(690,700,.5);br(1240,680,-.4);});
add('i9',(t,u)=>{cam(960,540,1.04+u*.03);town(t,0);D.who('mov2',1360,500,1.25,{mood:'flat',t,look:[.3,0]});one('mov1',640,490,1.4,t,{mood:'cool',look:[.8,-.1]})});
add('i10',(t,u)=>{cam(960,540,1.05+u*.03);town(t,0);at(mix(-700,2700,cl(u/.8)),930,.5,0,()=>rider(t,0,0,1,{broom:1,mood:'shock'}));one('mov2',960,490,1.5,t,{mood:'worry',look:[.8,0]})});
add('i11',(t,u)=>{const v=ez(u/2.0);cam(960,540,1.04);court(t,{h:11,m:54});const s=mix(.3,.66,v);at(mix(1900,960,v),mix(700,1000,v),1,0,()=>rider(t,0,0,s,{broom:1,mood:'shock',look:[0,0]}));if(u>2.0)shake(t,A('i11')+2.0,.4,20)});
W('i11',.43,(t,u)=>{cam(960,560,1.05+u*.03);court(t,{h:11,m:54});shake(t,fr('i11',.43),.35,18);at(960,1010,.8,.05*Math.exp(-u*3)*sin(u*18),()=>fw({h:0}));at(960,1010-700,.66,0,()=>D.who('eli',0,-180,1,{...EB,mood:'shock',t,look:[sin(u*5)*.6,.3]}));if(u>2.3)big('PARKED',t,fr('i11',.43)+2.35,1560,620,120,'#fff')});
// ===== twenty-two steps =====
const plat=SX0+SN*SW,top=900-SN*SH;
// courthouse, side view: camera on (cx,cy). fx = fridge position, l = helpers
const CAR=(t,c)=>at(-60,900,1.0,0,()=>car(t,{c}));
const sv=(t,cx,cy,z,o={})=>{cam(cx,cy,z);side(t);if(o.car!==0)CAR(t,o.cc||0);if(o.f)o.f();};
const person=(k,a,t,o={})=>full(k,a,sy(a)+(o.dy||0),o.s||.5,{body:k==='eli'?'big':undefined,t,mood:'strain',aw:k==='eli'?72:['dad','fore','drv'].includes(k)?86:66,...o});
const FS=.5; // fridge size on the steps
const frz=(a,o={})=>at(a,(o.y===undefined?sy(a):o.y),o.s||FS,o.r||0,()=>fw({h:0,sp:o.sp,w:o.w}));
// eight people around the refrigerator at x a
const team=(t,a,m='strain',o={})=>{const b=abs(sin(t*3))*6,y=sy(a)+20;[['oka',-330],['mom',-240],['eli',-160],['drv',-400]].forEach(([k,d])=>person(k,a+d,t,{mood:m,look:[.7,-.3],arms:[[-120,170,140,60],[200,230,240,120]],dy:-b*.4,...o}));[['cust',330],['fore',240]].forEach(([k,d])=>person(k,a+d,t,{mood:m,look:[-.7,.3],arms:[[-200,260,-240,260],[120,230,-140,300]],...o}));frz(a,{y:y-b});[['walt',-95],['dad',105]].forEach(([k,d])=>person(k,a+d,t,{mood:m,look:[d<0?.6:-.6,-.1],dy:46,arms:d<0?[[-150,230,60,150],[190,260,200,200]]:[[-190,260,-200,200],[150,230,-60,150]],...o}))};
const platS=(t,o={})=>{x0('#c9b998',-600,-600,3200,2400);fill(G(-200,800,'#d9ccb4','#efe4cc'));for(const a of[120,620,1300,1800]){K.col(a,-200,1020)}R(820,150,300,700,6,'#6b4128',12);x0('#e9dfca',-600,860,3200,900);x0('#f6efdf',-600,860,3200,12)};
const skyS=t=>{fill(G(-200,1080,'#6fb8e6','#f6e6bc'));for(let i=0;i<4;i++){const a=((i*640+t*14)%2700)-300;for(const [p,q,r] of[[0,0,80],[110,-36,110],[230,0,80]])E(a+p,200+(i%2)*160+q,r,r*.6,'rgba(255,255,255,.8)',0)}};
add('j1',(t,u)=>{cam(960,540,1.0+u*.02);court(t,{h:11,m:55});at(960,1040,.55,0,()=>fw({h:0}));full('eli',700,1060,.55,{...EB,mood:'worry',t,look:[.5,-.9],arms:AC.REST,aw:72});digi('11:55');big('22 STEPS',t,A('j1')+1.6,1480,820,130,'#fff')});
W('j1',.46,(t,u)=>{cam(960,560,1.06+u*.04);platS(t);at(960,480,1.3,0,()=>clerk(t,{look:[-.5,.6]}));clockF(1560,360,170,11,55+u/60)});
add('j2',(t,u)=>{cam(960,560,1.08+u*.04);platS(t);at(960,480,1.35,0,()=>clerk(t,{look:[0,0],ham:max(0,1-abs(u-2.3)/.2)}));digi('11:55')});
add('j3',(t,u)=>{cam(960,540,1.05+u*.04);platS(t);one('voss',960,480,1.65,t,{mood:'smug',look:[-.5,.4]})});
add('j4',(t,u)=>{sv(t,300,640,1.15,{f:()=>{frz(420,{y:900,r:sin(t*15)*.006});person('eli',250,t,{sweat:1,look:[.8,0],arms:[[-60,200,200,160],[190,300,260,320]],tilt:.08})}});digi('11:55')});
W('j4',.5,(t,u)=>{cam(960,540,1.1+u*.04);skyS(t);at(1260,1180,1.25,sin(t*21)*.008,()=>fw({h:0}));D.who('eli',820,500,1.45,{...EB,mood:'strain',sweat:1,t,look:[.6,-.2],tilt:.08});hand(1040,640,62,C.eli.skin);if(u>1.7)big('0 INCHES',t,fr('j4',.5)+1.7,560,930,130,'#fff')});
add('j5',(t,u)=>{cam(960,540,1.1+u*.06);skyS(t);D.who('eli',960,500,1.8,{...EB,mood:'sad',sweat:1,t,look:[0,.4]})});
const hands=(t,l)=>{fill(G(0,1080,'#b9e0d0','#93c9b4'));L([[-100,160],[2100,160]],18,INK,0);L([[300,980],[460,940]],9,'rgba(23,60,60,.4)',0);l.forEach(([k,a,b,c],i)=>{L([[a+(a<960?-500:500),1300],[a+(a<960?-180:180),b+240],[a,b]],130,c);hand(a,b,92,C[k].skin)})};
add('j6',(t,u)=>{cam(960,540,1.04+u*.04);hands(t,[['eli',760,560,'#2f6fd0'],['dad',mix(2300,1160,ez((u-.3)/.5)),540,'#8b3140']])});
add('j7',(t,u)=>{cam(960,540,1.06+u*.05);skyS(t);at(1500,1180,1.25,0,()=>fw({h:0}));one('eli',820,500,1.55,t,{...EB,mood:'worry',look:[-.6,0]})});
add('j8',(t,u)=>{cam(960,540,1.06+u*.05);skyS(t);at(420,1180,1.25,0,()=>fw({h:0}));one('dad',1060,480,1.6,t,{mood:'strain',look:[-.6,0]})});
add('j9',(t,u)=>{cam(960,540,1.03+u*.01);hands(t,[['eli',760,760,'#2f6fd0'],['dad',1180,760,'#8b3140'],...[['walt',560,520,'#8b91a0',.15],['mom',1380,520,'#2aa79b',.75],['fore',330,790,'#6d7f94',1.35],['oka',840,430,'#6a3fa0',1.95],['cust',1100,360,'#ff7fb0',2.9]].filter(q=>u>q[4]).map(([k,a,b,c,d])=>[k,mix(a<960?-300:2200,a,back((u-d)/.3)),b,c])])});
W('j9',.66,(t,u)=>{sv(t,420,600,1.2,{f:()=>team(t,470,'cool')});});
add('j10',(t,u)=>{cam(960,540,1.06+u*.05);skyS(t);one('junie',960,540,1.7,t,{mood:'happy',look:[-.3,-.1]});big('8 LINES',t,A('j10')+.5,960,960,170)});
add('j11',(t,u)=>{cam(960,540,1.03+u*.02);blueB(t);big('300 LB',t,A('j11')+.1,620,360,200,'#fff',0);big('÷ 8',t,A('j11')+1.1,1320,360,220,'#ffe21f',0);if(u>2.3)big('= 38 LB',t,A('j11')+2.35,960,700,300,green,0)});
W('j11',.64,(t,u)=>{cam(960,540,1.05+u*.04);skyS(t);at(1500,1180,1.25,0,()=>fw({h:0}));D.who('eli',820,500,1.6,{...EB,mood:'cool',t,look:[.3,0]})});
add('j12',(t,u)=>{cam(960,540,1.06+u*.05);skyS(t);one('dad',960,480,1.75,t,{mood:'strain',look:[.5,0]})});
add('j13',(t,u)=>{cam(960,540,1.06+u*.05);skyS(t);one('walt',960,480,1.75,t,{mood:'strain',look:[-.5,0]})});
add('j14',(t,u)=>{const a=mix(520,900,cl(u/3.6));sv(t,a+40,sy(a)-190,1.3,{f:()=>team(t,a)});digi('11:56')});
W('j14',.4,(t,u)=>{cam(960,540,1.04+u*.04);skyS(t);at(960,1150,1.0,sin(t*3)*.01,()=>fw({h:0}));D.who('walt',500,500,1.3,{mood:'strain',sweat:1,t,look:[.9,0]});D.who('dad',1430,500,1.3,{mood:'strain',sweat:1,t,look:[-.9,0]});for(const [k,a,c] of[['walt',790,'#8b91a0'],['dad',1130,'#8b3140']]){const s=a<960?-1:1;L([[a+s*260,1200],[a+s*150,960],[a,800]],110,c);hand(a,800,70,C[k].skin)}});
W('j14',.74,(t,u)=>{const a=mix(1000,1560,cl(u/2.8));sv(t,a+40,sy(a)-190,1.25,{f:()=>team(t,a)});digi('11:57')});
const topV=(t,o={})=>{side(t);CAR(t,o.cc||0);at(2560,top,.62,0,()=>at(0,-560,1,0,()=>clerk(t,{look:[-.8,.2],ham:o.ham})));full('voss',2330+(o.vx||0),top,.52,{mood:o.vm||'smug',t,look:[-.7,0],arms:o.va||AC.REST,aw:80});};
add('j15',(t,u)=>{cam(2120,top-230,1.25+u*.03);topV(t,{vm:'angry'});shake(t,A('j15')+1.1,.3,14);frz(2070,{y:top-max(0,1-u/1.1)*40});person('eli',1930,t,{mood:'strain',look:[.7,0],arms:[[-60,200,160,200],[190,260,220,240]]});person('dad',1800,t,{mood:'tired',look:[.7,0],arms:AC.REST});digi('11:58')});
add('j16',(t,u)=>{cam(960,560,1.08+u*.05);platS(t);at(1060,480,1.35,0,()=>clerk(t,{m:'worry',look:[-.7,.1]}))});
add('j17',(t,u)=>{cam(960,540,1.06+u*.05);platS(t);at(1480,1150,1.2,0,()=>fw({h:0}));one('eli',800,500,1.6,t,{...EB,mood:'cool',sweat:1,look:[.5,0]})});
add('j18',(t,u)=>{cam(960,560,1.12+u*.05);platS(t);at(1060,480,1.4,0,()=>clerk(t,{m:'flat',look:[-.5,.1]}));at(330,1150,1.1,0,()=>fw({h:0}))});
add('j19',(t,u)=>{cam(960,540,1.06+u*.05);platS(t);const k=u%.5<.12?8:0;at(1380,1150,1.2,k*.003,()=>fw({h:0}));one('eli',760,500,1.6,t,{...EB,mood:'shock',sweat:1,look:[-.5,0]});L([[980,1100],[1080,960],[1170+k,800]],110,'#2f6fd0');hand(1170+k,800,66,C.eli.skin)});
add('j20',(t,u)=>{cam(960,540,1.08+u*.06);platS(t);one('voss',960,480,1.75,t,{mood:'smug',look:[-.3,0]});digi('11:59',u%1<.5?'#ff4a3c':'#ffe21f')});
add('j21',(t,u)=>{cam(960,540,1.14+u*.06);skyS(t);D.who('eli',960,500,1.85,{...EB,mood:u>1.2?'flat':'worry',sweat:1,t,look:[u>1.1?-.6:0,u>1.1?.7:.1]})});
add('j22',(t,u)=>{const v=ez(u/1.9);cam(mix(1950,420,v),mix(top-150,620,v),mix(1.2,.95,v)+u*.035);topV(t);frz(2000,{y:top})});
add('j23',(t,u)=>{cam(960,540,1.08+u*.06);skyS(t);one('eli',960,500,1.8,t,{...EB,mood:'shock',look:[sin(u*6)*.5,0]})});
add('j24',(t,u)=>{cam(960,540,1.04+u*.03);skyS(t);at(960,1150,1.05,0,()=>fw({h:0}));const q=u>2.4?1:0;D.who('dad',430,500,1.3,{mood:q?'cool':'flat',t,look:[.9,0]});D.who('walt',1490,500,1.3,{mood:q?'cool':'flat',t,look:[-.9,0]});for(const [k,a,c] of[['dad',770,'#8b3140'],['walt',1150,'#8b91a0']]){const s=a<960?-1:1,v=ez((u-2.5)/.25)*150;L([[a+s*260,1200],[a+s*(150+v*.5),960],[a+s*v,800-v*.5]],110,c);hand(a+s*v,800-v*.5,70,C[k].skin)}});
add('j25',(t,u)=>{const v=cl((u-.9)/1.6);const a=mix(1880,1500,v*v);cam(mix(1900,a+100,ez(u)),mix(top-170,sy(a)-160,ez(u)),1.2);topV(t,{vm:'shock'});frz(a,{r:-.14*cl((u-.9)/.4)*1,y:sy(a)-4,sp:-a/10})});
add('j26',(t,u)=>{cam(960,540,1.1+u*.08);platS(t);one('voss',960,480,1.8,t,{mood:'shock',look:[-.5,.6]})});
add('j27',(t,u)=>{const v=cl(u/3.0),a=mix(1500,420,v*(.4+.6*v)),b=abs(sin(a/38))*26;cam(a-60,sy(a)-190,1.12);X().translate(sin(t*50)*3,cos(t*43)*4);topV(t,{vm:'shock'});frz(a,{r:-.16+sin(a/38)*.07,y:sy(a)-b,sp:-a/10});for(let i=0;i<6;i++){const q=(t*3+i/6)%1;E(a+60+q*200,sy(a)-q*120*rnd(i),12*(1-q),12*(1-q),'rgba(240,232,210,.9)',0)}});
W('j27',.62,(t,u)=>{cam(-60,720,1.5+u*.04);side(t);CAR(t,0);R(-330,560,210,0,0,0,0);at(-330,690,.6,sin(t*3)*.02,()=>P('M0,-46 L12,-12 L46,0 L12,12 L0,46 L-12,12 L-46,0 L-12,-12Z','#fff',7));if(u>1.3){const v=(u-1.3)/1.1;screen(()=>fill(`rgba(20,10,40,${.35*cl(v)})`))}});
const HM=A('j28')-.12;
addAt(HM,'j28',(t,u)=>{cam(-60,640,1.25);shake(t,HM,.7,46);side(t);at(-60,900,1.0,0,()=>car(t,{c:1}));frz(-20,{y:800,s:.62,r:.16,w:1});if(u<.5)for(let i=0;i<14;i++){const a=i*PI/7;E(-40+cos(a)*(150+u*900),760+sin(a)*(90+u*500),34*(1-u*1.8),34*(1-u*1.8),'rgba(255,255,255,.9)',7)}if(u<.14)fill('rgba(255,255,255,.8)')});
add('j29',(t,u)=>{cam(960,540,1.06+u*.05);skyS(t);one('mom',960,490,1.7,t,{mood:'cool',look:[.4,.1]})});
const crash=(t,o={})=>{side(t);at(-60,900,1.0,0,()=>car(t,{c:1}));at(-20,800,.62,.16,()=>fw({h:0,open:1,in:()=>{for(let i=0;i<(o.n||0);i++)wad(-60+(i%2)*120,300-i*30,.6,(rnd(i)-.5)*.6)}}))};
add('j30',(t,u)=>{cam(-20,mix(640,500,ez(u/1.5)),mix(1.3,1.0,ez(u/1.5)));crash(t,{n:6});for(let i=0;i<46;i++){const v=u*.9-(i%12)*.06;if(v>0){const a=-PI/2+(rnd(i)-.5)*1.9,d=v*(500+rnd(i+4)*700);note1(0+cos(a)*d,560+sin(a)*d+v*v*260,.6,t*2+i)}}});
W('j30',.99,(t,u)=>{cam(960,560,1.04+u*.02);court(t,{h:11,m:59});at(960,1060,.3,0,()=>{});snow(t,60)});

// ===== eleven fifty-nine =====
add('k1',(t,u)=>{cam(960,560,1.06+u*.04);platS(t);at(960,480,1.35,0,()=>clerk(t,{look:[-.2,.1]}));digi('11:59');snow(t,10)});
add('k2',(t,u)=>{cam(960,560,1.14+u*.04);platS(t);at(960,480,1.35,0,()=>clerk(t,{m:u>2.4?'cool':'flat',look:[.5,0]}));digi('11:59');snow(t,8)});
const pick=(k,a,b,s,t,i)=>{const d=abs(sin(t*3+i))*.5+.3;full(k,a,b,s,{t:t+i,mood:'happy',look:[i%2?.5:-.5,.8],tilt:(i%2?1:-1)*.1,arms:[[-200,330,-180,480+d*60],[200,330,180,480+(1-d)*60]],aw:C[k].body?84:62});note1(a+(i%2?-1:1)*190*s,b-90*s+d*20,.45*s/.5,sin(t*3+i))};
add('k3',(t,u)=>{cam(960,560,1.02+u*.02);court(t,{h:11,m:59});['oka','p3','cust','fore','neigh','drv','mom'].forEach((k,i)=>pick(k,160+i*270,880+(i%2)*150,.55,t,i));snow(t,22)});
W('k3',.55,(t,u)=>{cam(960,540,1.05+u*.03);skyS(t);[['mov2',360],['neigh',960],['oka',1560]].forEach(([k,a],i)=>{D.who(k,a,520,1.15,{mood:'happy',t:t+i,look:[.5,.4]});at(a,930,.9,0,()=>{for(let j=0;j<3;j++)note1(0,-j*26,1,(j-1)*.12)})});snow(t,8)});
add('k4',(t,u)=>{cam(960,560,1.05+u*.03);platS(t);at(1060,440,1.25,0,()=>clerk(t,{look:[-.2,.8]}));screen(()=>{R(90,300,640,200,24,'#17101f',0);T('$'+(u>3.2?18988:floor(18988*ez(u/3.2))).toLocaleString('en-US'),410,404,150,green,{st:0})})});
add('k5',(t,u)=>{cam(960,560,1.1+u*.05);platS(t);at(960,480,1.35,0,()=>clerk(t,{m:'sad',look:[-.3,.1]}));if(u>1.3)big('-$12',t,A('k5')+1.35,1520,330,230,red)});
add('k6',(t,u)=>{cam(960,540,1.1+u*.08);skyS(t);one('eli',960,500,1.8,t,{...EB,mood:'flat',mute:1,look:[0,0]});big('$12',t,A('k6')+.1,1560,320,170)});
add('k7',(t,u)=>{cam(960,540,1.06+u*.04);skyS(t);one('junie',960,540,1.7,t,{mood:'angry',look:[.3,-.1]})});
add('k8',(t,u)=>{cam(960,540,1.06+u*.04);platS(t);one('voss',960,480,1.7,t,{mood:'smug',look:[-.4,.1]})});
add('k9',(t,u)=>{cam(960,540,1.08+u*.03);skyS(t);const k=u<1.1?[.7,.4]:u<2.1?[-.6,-.7]:u<4.2?[-.7,.6]:[0,0];D.who('eli',960,500,1.7,{...EB,mood:u>4.2?'cool':'worry',t,look:k})});
W('k9',.48,(t,u)=>{cam(-20,640,mix(1.2,1.7,ez(u/2.4)));crash(t)});
add('k10',(t,u)=>{cam(960,540,1.04+u*.03);X().save();X().filter='sepia(.4)';stairBG(t,0);full('eli',830,1010,.85,{body:'none'in C.eli?'none':'tee',mood:'strain',t,sweat:1,look:[.5,-.5],tilt:.15,arms:[[-120,160,60,-120],[200,160,220,-100]]});at(1080,520,.95,-.42,()=>fridge());X().restore();label('DAY 1',t,A('k10'))});
const under=(t,v,o={})=>{fill(G(0,820,'#8fc6e6','#f6e6bc'));x0('#fbfaf5',-600,800,3200,900);L([[-600,800],[2600,800]],13,INK,0);x0('#d9a53a',-600,960,3200,16);for(let i=0;i<7;i++)L([[i*300+40,850+(i%3)*24],[i*300+150,900+(i%2)*30]],7,'#c9c4b8',0);at(1500,820,1,v*.16,()=>{R(-1150,-900,1200,860,40,'#93c9b4',18);R(-1190,-60,1260,60,10,'#a8683c',15);for(const a of[-1000,-60])E(a,-10,52,52,'#2b2438',14)});if(o.n!==0)note1(700,800,1.3,.06,'10'),note1(900,812,1.3,-.08,'1'),note1(1040,800,1.3,.1,'1')};
add('k11',(t,u)=>{cam(-20,680,1.5+u*.03);crash(t);full('eli',-330,960,.55,{...EB,mood:'flat',t,look:[.7,.3],arms:AC.REST,aw:72})});
W('k11',.62,(t,u)=>{cam(960,640,1.05+u*.03);under(t,0,{n:0});const v=ez(u/.6);for(const a of[420,760])L([[a-200,1400],[a-90,1150],[a,mix(1200,820,v)]],110,'#2f6fd0'),hand(a,mix(1200,815,v),76,C.eli.skin)});
add('k12',(t,u)=>{cam(960,540,1.12+u*.08);skyS(t);one('eli',960,500,1.85,t,{...EB,mood:'angry',sweat:1,look:[0,.4]})});
add('k13',(t,u)=>{cam(960,640,1.03+u*.02);shake(t,A('k13'),1.9,5);const v=u<.5?.35*ez(u/.5):u<1.1?.35:mix(.35,1,ez((u-1.1)/.6));under(t,v);for(const a of[420,760]){const y=820-v*(1500-a)*.16;L([[a-200,1400],[a-90,1150],[a,y]],110,'#2f6fd0');hand(a,y-2,76,C.eli.skin)}big(u<1.15?'1 INCH':'2 INCHES',t,A('k13')+(u<1.15?.4:1.15),1500,300,130,'#fff')});
W('k13',.5,(t,u)=>{cam(960,640,1.06+u*.03);under(t,1);const v=ez(u/.6),w=ez((u-.9)/.7);for(let i=0;i<1;i++){const a=mix(2200,mix(1240,1700,w),v);broom(a+500,620,a,840)}D.who('junie',1690,620,1.15,{mood:'strain',t,look:[-.8,.7]})});
add('k14',(t,u)=>{cam(960,540,1.06+u*.05);skyS(t);one('junie',960,500,1.6,t,{mood:'happy',look:[0,.2]});at(700,880,1,-.1,()=>note1(0,0,1.5,0,'10'));at(1020,900,1,.05,()=>note1(0,0,1.5,0,'1'));at(1300,880,1,.12,()=>note1(0,0,1.5,0,'1'))});
add('k15',(t,u)=>{const h=u>1.9?max(0,1-abs(u-2.2)/.2):0;cam(960,560,1.08+u*.03);shake(t,A('k15')+2.3,.3,16);platS(t);at(960,480,1.35,0,()=>clerk(t,{m:'happy',look:[-.2,.1],ham:h}));if(u>2.5)big('PAID',t,A('k15')+2.5,1610,420,190,green)});
W('k15',1.25,(t,u)=>{cam(960,560,1.04+u*.04);court(t,{h:11,m:59});crowd(t,['p3','cust','fore','neigh','drv','oka','p7'],700,.72,100,1820,'happy',[0,-.1]);crowd(t,['walt','dad','eli2'in C?'eli':'eli','mom','junie'],880,.85,330,1590,'happy',[0,0]);for(let i=0;i<30;i++)R(rnd(i)*1920,(u*500+rnd(i+9)*1300)%1300-100,22,34,4,['#ffe21f','#e34b5f','#8ed08a','#fff'][i%4],0)});
add('k16',(t,u)=>{cam(960,540,1.05+u*.02);court(t,{h:12,m:1});crowd(t,['p3','cust','fore','neigh','drv'],560,.5,200,1720,'happy');D.who('mom',960,640,1.3,{mood:u>1.8?'happy':'shock',t,look:[0,.1]})});
W('k16',.45,(t,u)=>{cam(960,620,1.1+u*.03);court(t,{h:12,m:1});const v=ez((u-1.3)/.7);at(960,820,1,0,()=>{D.who('mom',0,-330,1.05,{mood:u>2.6?'happy':'tired',t,blink:u>2.9?1:0,look:[0,.3]});for(const s of[-1,1]){L([[s*60,80],[s*150,40],[s*160,230]],76,'#39405e');E(s*176,240,50,26,C.mom.skin,9)}});for(const s of[-1,1])R(960+s*mix(176,420,v)-52,1040-sin(v*PI)*120,104,46,20,'#fff',9)});
add('k17',(t,u)=>{cam(960,540,1.06+u*.05);skyS(t);L([[-100,1200],[300,1020],[660,760]],170,'#6a3fa0');hand(700,740,110,C.oka.skin);L([[2100,1300],[1600,1080],[1260,880]],170,'#2aa79b');R(1000,800,300,100,50,C.mom.skin,11);at(mix(760,1130,ez((u-.5)/.9)),mix(620,690,ez((u-.5)/.9)),1.5,sin(t*2)*.05,()=>ring());for(let i=0;i<3;i++){const v=(t*1.3+i/3)%1;at(1130+[-210,190,40][i],560-v*60,(1-v)*1.1+.01,t,()=>P('M0,-46 L12,-12 L46,0 L12,12 L0,46 L-12,12 L-46,0 L-12,-12Z','#fff',7))}});
add('k18',(t,u)=>{cam(960,540,1.05+u*.04);court(t,{h:12,m:1});D.who('mom',1330,520,1.3,{mood:'happy',t,look:[-.7,0]});one('oka',660,500,1.45,t,{mood:'happy',look:[.6,0]})});

// ===== next item =====
add('l1',(t,u)=>{cam(960,540,mix(1.1,1.0,ez(u/2)));front(t);crowd(t,['dad','mom','eli','junie'],720,.8,520,1400,'happy')});
add('l2',(t,u)=>{cam(960,560,1.08+u*.05);platS(t);at(960,480,1.35,0,()=>clerk(t,{look:[0,.6]}))});
add('l3',(t,u)=>{cam(960,540,1.06+u*.05);court(t,{h:12,m:3});one('eli',960,500,1.65,t,{...EB,mood:'worry',look:[.5,-.2]})});
add('l4',(t,u)=>{cam(960,560,1.1+u*.04);platS(t);at(960,480,1.35,0,()=>clerk(t,{look:[0,.6]}))});
W('l4',.3,(t,u)=>{cam(960,540,mix(1.5,1.05,ez(u/2.4)));gymFront(t);if(t>fr('l4',.7))big('$5,000',t,fr('l4',.7),1540,960,170,red)});
add('l5',(t,u)=>{cam(960,540,1.06+u*.04);court(t,{h:12,m:3});D.who('eli',640,520,1.35,{...EB,mood:'shock',t,look:[.8,0]});D.who('walt',1300,500,1.35,{mood:'sad',t,look:[u>1.6?0:-.7,u>1.6?.9:0]})});
add('l6',talk(t=>court(t,{h:12,m:3}),'eli','sad',{...EB,s:1.75,look:[.5,0],z:.06}));
add('l7',talk(t=>court(t,{h:12,m:3}),'walt','sad',{s:1.75,look:[-.3,.6],z:.05}));
add('l8',(t,u)=>{cam(960,540,1.06+u*.05);platS(t);one('voss',960,480,1.65,t,{mood:'flat',look:[.4,0],g:'stop'})});
add('l9',(t,u)=>{cam(960,560,1.1+u*.04);shake(t,A('l9')+.35,.3,18);platS(t);at(960,480,1.35,0,()=>clerk(t,{m:'sad',look:[.4,0],ham:max(0,1-abs(u-.3)/.2)}))});
add('l10',(t,u)=>{cam(960,540,1.04+u*.02);gymFront(t,{night:1});if(u>.5)at(960,620,back((u-.5)/.25)||.01,-.12,()=>{R(-420,-130,840,260,20,'rgba(255,255,255,.92)',20,'#c8321f');T('SOLD',0,10,230,'#c8321f',{st:0})});digi('00:0'+min(4,floor(u/.55)+1))});
add('l11',talk(platS,'voss','smug',{s:1.65,look:[-.4,0],z:.05}));
add('l12',(t,u)=>{cam(960,540,1.06+u*.03);platS(t);one('voss',960,480,1.75,t,{mood:'smug',look:[-.4,.1],g:'palm'})});
W('l12',.45,(t,u)=>{cam(960,540,1.04+u*.04);gN(t);clockF(960,430,260,5,0);full('walt',420,1010,.95,{mood:'sad',t,look:[.7,-.2],arms:AC.REST,aw:80})});
add('l13',(t,u)=>{cam(960,540,1.05+u*.04);fill('#1a1420');R(660,60,600,1100,8,'#4a3a3a',16);R(710,110,500,1000,4,'#33424f',12);E(1140,600,22,22,'#ffd54a',8);fill(RG(960,540,700,'rgba(255,220,140,.22)','rgba(255,220,140,0)'));digi('5:01');if(u>2.2)pop(t,A('l13')+2.2,960,640,()=>{P('M-90,-20 V-90 C-90,-200 90,-200 90,-90 V-20',0,34,'#8f97a8');R(-150,-30,300,230,24,'#e0a63a',14);E(0,70,28,28,INK,0);R(-11,70,22,70,6,INK,0)})});
add('l14',talk(platS,'eli','angry',{...EB,s:1.75,look:[.5,0]}));
add('l15',(t,u)=>{cam(960,540,1.1+u*.06);platS(t);one('voss',960,480,1.85,t,{mood:'smug',look:[-.3,.05]})});
add('l16',(t,u)=>{cam(960,540,1.05+u*.04);platS(t);one('voss',1180,480,1.5,t,{mood:'smug',look:[-.5,0]});big('$50,000',t,A('l16')+1.7,460,330,170);});
W('l16',.68,(t,u)=>{cam(960,540,1.08+u*.05);platS(t);one('voss',960,480,1.75,t,{mood:'smug',look:[-.1,0],g:'point'})});
add('l17',(t,u)=>{cam(300,620,1.12);side(t);at(-60,900,1.0,0,()=>car(t,{c:1}));at(-20,800,.62,.16,()=>fw({h:0,open:1}));full('voss',mix(420,1100,cl(u/4.4)),985,.58,{mood:'angry',t,walk:t*6,stride:70,look:[.8,0],arms:AC.REST,aw:80})});

// ===== zero dollars, one house =====
const nF=(t,d=.3)=>{bare(t,{d});fill(RG(960,760,820,'rgba(255,214,130,.34)','rgba(255,214,130,0)'))};
const fam=(t,o={})=>{nF(t);[['mom',430,640],['dad',790,560],['eli',1160,590],['junie',1500,700]].forEach(([k,a,b],i)=>{D.who(k,a,b,.95,{body:k==='eli'?'big':undefined,mood:o.m||'happy',t:t+i,look:[a<960?.6:-.6,.3],open:k===o.sp?say(k,t):o.eat===k?.25+.25*sin(t*9):0})});for(const a of[-540,-180,180,540])plate(960+a,1010,1)};
add('m1',(t,u)=>{cam(960,560,1.0+u*.03);fam(t)});
add('m2',(t,u)=>{cam(960,540,1.05+u*.05);nF(t);one('junie',960,520,1.65,t,{mood:'flat',look:[0,.2]});eliH(t,'DAY 90','$0')});
add('m3',(t,u)=>{cam(960,540,1.0+u*.03);front(t,{n:1});fill(RG(960,620,700,'rgba(255,220,130,.3)','rgba(255,220,130,0)'));big('ONE HOUSE',t,A('m3')+.1,960,180,150,green)});
add('m4',(t,u)=>{cam(960,540,1.03+u*.02);blueB(t,'#3a2c5c','#46366c');D.who('eli',960,620,1.2,{...EB,mood:u>2.4?'cool':'flat',t,look:[0,0]});big('DAY 1: $12',t,A('m4')+.3,440,270,110);if(u>2.2)big('DAY 90: $0',t,A('m4')+2.25,1460,270,110,red)});
add('m5',(t,u)=>{cam(960,540,1.05+u*.02);nF(t);D.who('mom',560,520,1.35,{mood:'happy',t,look:[.3,.2],open:.25+.25*sin(t*9)});D.who('dad',1340,500,1.35,{mood:'happy',t,look:[-.4,0],open:u>1.2?.16:0});if(u>1.2)notes(t,1420,260,4,300)});
W('m5',.55,(t,u)=>{cam(960,540,1.0+u*.03);nF(t);notes(t,620,300,4,500);X().globalAlpha=.5;notes(t+.4,1150,260,4,500);X().globalAlpha=1;D.who('junie',620,700,1.1,{mood:'happy',t,look:[.2,-.8]});D.who('eli',1300,660,1.2,{...EB,mood:'happy',t,look:[-.2,-.8]})});
add('m6',(t,u)=>{cam(960,540,1.05+u*.04);fill(G(0,1080,'#1c2148','#12152f'));fill(RG(960,520,800,'rgba(150,170,255,.25)','rgba(150,170,255,0)'));D.who('eli',960,500,1.6,{...EB,mood:'sad',t,look:[-.3,.3]})});
W('m6',.42,(t,u)=>{cam(960,540,1.04+u*.04);gymFront(t,{night:1});full('walt',960,1010,.8,{mood:'sad',t,look:[0,.5],arms:AC.REST,aw:80})});
add('m7',(t,u)=>{cam(960,540,1.05+u*.04);nF(t,.4);one('dad',820,480,1.6,t,{mood:u>1.8?'flat':'sad',look:[.5,.1]})});
W('m7',.62,(t,u)=>{cam(960,540,1.05+u*.04);nF(t,.45);at(960,mix(1250,600,ez(u/.5)),1.25,-.04,()=>S2.envelope('F. BROOKS',1));for(const s of[-1,1])hand(960+s*400,mix(1400,740,ez(u/.5)),80,C.dad.skin)});
add('m8',(t,u)=>{cam(960,540,1.14+u*.08);nF(t,.5);one('dad',960,480,1.9,t,{mood:'flat',look:[0,0]})});
add('m9',(t,u)=>{cam(960,mix(640,760,ez(u/2)),1.2+u*.06);fill('#2c2744');fill(RG(960,540,900,'rgba(255,220,140,.3)','rgba(255,220,140,0)'));at(960,560,1.02,-.015,()=>S2.report(2,1));hand(470,900,80,C.dad.skin);hand(1450,900,80,C.dad.skin)});
add('m10',talk(t=>nF(t,.4),'eli','shock',{...EB,s:1.6,f:'ots',w:'dad',look:[.5,.1]}));
add('m11',(t,u)=>{cam(960,540,1.12+u*.07);nF(t,.45);one('dad',960,480,1.85,t,{mood:'sad',look:[.3,.1]})});
add('m12',(t,u)=>{cam(960,540,1.03+u*.03);nF(t,.4);const v=ez((u-.4)/1.6);full('dad',820,mix(1330,1010,v),1.0,{mood:v>.9?'flat':'strain',t,look:[.4,0],arms:[[-190,330,-165,480],[190,330,165,480]],aw:84});full('eli',1300,1330,1.0,{...EB,mood:'shock',t,look:[-.7,-.6*v],arms:AC.REST,aw:72});if(u>1.7)big('NO HANDS',t,A('m12')+1.8,1480,250,110,'#fff')});
W('m12',.5,(t,u)=>{cam(960,540,1.05+u*.05);nF(t,.4);const v=ez((u-.9)/.7);full('dad',960,1120,1.15,{body:v>.5?'strong':undefined,mood:'flat',t,look:[0,0],arms:[[-210,300,-60-v*40,230+v*200],[210,300,60+v*40,230+v*200]],aw:86,sleeve:v>.5?'#2f6fd0':undefined})});
add('m13',(t,u)=>{cam(960,540,1.0+u*.03);fill('#171236');R(620,60,680,1100,8,'#4a3a3a',16);x0('#3a3f78',640,80,640,1000);fill(RG(960,500,600,'rgba(255,220,140,.28)','rgba(255,220,140,0)'));one('dad',960,470,1.25,t,{body:'strong',mood:'angry',look:[0,.05]})});
W('m13',1.05,(t,u)=>{cam(960,540,1.02+u*.02);nst(t,0);const v=u/2;full('dad',mix(900,1180,v),1010,mix(.9,.8,v),{body:'strong',mood:'flat',t,walk:t*6,stride:70,look:[.8,0],arms:AC.REST,aw:86,sleeve:'#2f6fd0'})});

// ===== next time =====
const next=()=>screen(()=>{R(48,44,420,90,18,INK,0);T('NEXT TIME',258,92,58,'#ffe21f',{st:0})});
add('n1',(t,u)=>{cam(960,540,1.03+u*.03);warm(t,'#1b1240','#2a1c4c');one('voss',1380,480,1.5,t,{mood:'smug',mute:1,look:[-.6,.1]});D.who('eli',560,520,1.35,{...EB,mood:'angry',t,look:[.7,0]});if(u>1.3)at(560,870,.62,0,()=>{R(-310,-70,620,140,14,'#fff',12);T('VOSS MOVERS',0,6,70,'#d99a1e',{st:0})});next()},.3);
W('n1',.62,(t,u)=>{cam(960,540,1.06+u*.04);shake(t,fr('n1',.8),.5,24);warm(t,'#c8321f','#d8432c');D.who('eli',960,540,1.5,{...EB,mood:'shock',sweat:1,t,tilt:.1,look:[0,-.6]});if(t>fr('n1',.8))at(960,1000,1.2,-.05,()=>R(-700,-110,1400,200,30,'#8a5230',16));next()});
const E0=B('n2')+.5;
add('n2',(t,u)=>{if(t<E0){cam(960,540,1.06+u*.05);blue(t,'#1f6f5a','#268068');one('junie',960,540,1.65,t,{mood:'flat',look:[0,0]})}
 else{const w=t-E0;burst(t,'#1b1240','#261a54',960,420);cam(960,540,1);T('TO BE CONTINUED',960,150,130,'#ffe21f');D.who('eli',960,560,1.25,{...EB,mood:'cool',t});D.who('junie',250,980,.5,{mood:'flat',t});for(const [a,s] of[[330,'NEXT EPISODE'],[1590,'EPISODE 3']]){R(a-280,390,560,320,18,'rgba(255,255,255,.08)',10,'#ffe21f');T(s,a,770,44,'#fff')}if(w<.3)fill(`rgba(10,5,20,${1-w/.3})`);const f=ez((t-cues.total+.6)/.5);if(f)fill(`rgba(10,5,20,${f})`)}});

const ST=N.map(s=>s[0]);ST.forEach((s,i)=>{if(i&&s<=ST[i-1])throw Error('shot order '+i+' '+s+' '+ST[i-1])});
function frame(c,t){Lb.setX(c);c.save();let i=0;while(i+1<ST.length&&t>=ST[i+1])i++;N[i][1](t,t-ST[i]);c.restore();c.globalAlpha=1;c.filter='none';c.save();vig(.42);c.restore()}
module.exports={frame,ST,total:cues.total,createCanvas:D.createCanvas,Q,EV:{TI,HM}};
