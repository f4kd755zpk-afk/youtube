// Episode 6, every shot. frame(ctx,t) draws the picture at time t.
const Lb=require('../ep02/lib.js'),S2=require('../ep02/sets.js'),S=require('../ep03/sets.js'),K=require('../ep04/sets.js'),V=require('../ep05/sets.js'),Y=require('./sets.js');
const {D,AC,cues,Q,A,B,cl,ez,back,mix,rnd,say,cam,G,RG,fill,pop,vig,screen,shake,dust,hud,label,burst,kitchen,table,egg,night,door,letter,X,barbell,bucket,gym,clockF,gymFront,key,phone,sandwich,desk,x0,hall,gymN,dayCard,dip,house,living,bill,stairBG,fridge}=Lb;
const {INK,P,E,R,L,T,at,hand,C}=D,{sin,cos,PI,min,max,abs,floor}=Math;
const {hang,pulley}=S2,{ice,cone,notes,oldChair,offChair,frog,mark,goose,radio,tableS,dumpster,bag,boxB,inside,alley,gTruck,shaft,carved,stage,heads,lady,shop,lampS,porch,room,clockD,clip,dog}=S;
const {fw,grip,hill,rider,court,side,sy,SX0,SN,SW,SH,car,clerk,bank,cheque,hotel,matt,corridor,tub,front,porchD,bare,ring,wad,note1,snow,bubble}=K;
const N=[];let CUR='o1';const add=(id,f,d=.14)=>N.push([A(id)-d,(t,u)=>{CUR=id;f(t,u)}]),addAt=(s,id,f)=>N.push([s,(t,u)=>{CUR=id;f(t,u)}]);
// hanging arms start at the outer edge of the jacket, so the FRANK badge stays visible
const full=(k,px,py,s,o={})=>{if(o.body==='arm'&&o.arms)o={...o,aw:74,arms:o.arms.filter(a=>a[0]<0)};const sh={big:216,arm:216,strong:264}[o.body];if(sh&&o.arms)o={...o,aw:sh>250?70:o.aw,arms:o.arms.map(a=>{const w=a[0]<0?-1:1;return a[1]>=300&&a[3]>=420&&abs(a[0])<260?[w*(sh+12),330,w*(sh-6),468,0,w*sh]:a})};D.full(k,px,py,s,o)};
// one person; o.g = gesture while the shot's line is spoken
const one=(k,px,py,s,t,o={})=>{const q={t,open:o.mute?0:say(k,t),...o};if(o.g)gest(k,px,py,s,q,o.g,t);else D.who(k,px,py,s,q)};
// a close shot draws only the arm that moves: a hanging arm would lie over the chest and the name badge
const gest=(k,px,py,s,q,g,t)=>{const v=ez((t-A(CUR)+.15)/.28),y=py+606*s,sh=q.body==='strong'?225:0;const arms=AC.G[g].map((p,i)=>{const r=AC.REST[i];if(p===r)return 0;if(q.body==='arm')return r.map((c,j)=>(mix(c,p[j],v)+(j>1?(j===3?-1:.4)*((q.open||0)*26+sin(t*5.2+i)*7)*v:0))*(j%2?1:-1));const e=r.map((c,j)=>mix(c,p[j],v)+(j>1&&g!=='cross'?(j===3?-1:.4)*((q.open||0)*26+sin(t*5.2+i)*7)*v:0));if(sh&&abs(p[0])>200){e[0]+=i?60:-60;e[2]+=i?60:-60}return sh?[...e,0,i?sh:-sh]:e}).filter(Boolean);
 full(k,px,y,s,{...q,arms,aw:D.C[k].body?90:['big','arm','iron','vu','gray','strong'].includes(q.body)?74:62})};
// conversation shot. o.f: 'ots' over the listener's shoulder, 'two' both people; o.w: listener
const talk=(bg,k,mood,o={})=>(t,u)=>{const a=A(CUR),b=B(CUR),lk=typeof o.look==='function'?o.look(t,u):o.look||[0,0],sd=o.sd||(lk[0]>0?1:-1),m=typeof mood==='function'?mood(t,u):mood;const pz=o.p!==undefined?ez((t-a-o.p)/.16)*.14:0;
 cam(960+sin(t*.9)*5,540+cos(t*.7)*4,1.03+u*(o.z||.03)+pz,o.r||0);if(o.f==='ots')at(-sd*170,-20,1.12,0,()=>bg(t));else bg(t);if(o.pre)o.pre(t,u);
 const q={mood:m,look:lk,tilt:(o.tilt||0)+say(k,t)*.03*sd,body:o.body,sweat:o.sweat,mute:o.mute,sleeve:o.body==='strong'?'#2f6fd0':undefined,g:o.g};
 if(o.f==='two'){const w=o.w;full(w,960+sd*400,1000+(w==='eli'?270:250),1.22,{body:w==='eli'?(o.wb||'big'):undefined,mood:o.wm||'flat',t,look:[-sd*.8,0],arms:AC.REST,aw:w==='eli'?72:90,open:say(w,t)});one(k,960-sd*330,500,1.28,t,{...q,look:[sd*.8,lk[1]]})}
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
const {notebook,lift,sweep,broom,truck}=Lb;const plate=Lb.plate;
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
const {plantN,office,deskV,sofa,prop,paper,mug}=V,{WT,OR,YE,bus,busIn,wheel,piano,sling,keys,WX,PY,HK,RY,sky,thea,rig,crane,house6,seat,horse,knot,ropeEnd,jobs,hookKey,pickle}=Y;
const {safe}=Lb;const AR={body:'arm'},SIX=['ruth','mov1','gus','nico','mov2','bo'],NAME={ruth:'RUTH',mov1:'DALE',gus:'GUS',nico:'NICO',mov2:'TINY',bo:'BO'},GL='#ffd23a';
Object.assign(C.mov1,{vcap:0,body:'wk'});Object.assign(C.mov2,{vcap:0,body:'wk'});Object.assign(C.gus,{vcap:0,body:'wk'});
const SL0={ruth:'#4f74b8',mov1:'#7c8798',gus:'#7c8798',nico:'#3f8f6a',mov2:'#7c8798',bo:'#4d6b52'},CT0={ruth:'#35528c',mov1:'#566074',gus:'#566074',nico:'#2c6b4e',mov2:'#566074',bo:'#37503c'};
const setCrew=on=>{D.CREW.on=on;for(const k of SIX){D.SL[k]=on?OR:SL0[k];AC.coat[k]=on?'#a3421c':CT0[k]}for(const k of['mov1','mov2','gus']){C[k].hair=on?OR:'#4f6076';C[k].hi=on?'#ff9a6a':'#7c90a8';AC.hairOf[k]=on?'#a3421c':'#36445a'}};
const H=(t,d,c)=>hud(t,{day:'DAY '+d,cash:c}),gN=t=>gym(t,{night:1,nobench:1,dk:.12}),pD=t=>porchD(t),nF=(t,d=.4)=>{bare(t,{d});fill(RG(960,760,820,'rgba(255,214,130,.34)','rgba(255,214,130,0)'))},off=t=>office(t,{p2:1}),BN=t=>busIn(t,{sp:300}),TH=t=>house6(t,{n:3});
const col6=i=>[['#2f6f8f','#38809f'],['#8a5a2f','#9c6a3a'],['#4f4f86','#5c5c98'],['#2f7a55','#388a62'],['#a3283f','#b5344c'],['#5a3a7a','#6a478c']][i%6];
// day street with the parked bus
const lot=(t,o={})=>{fill(G(0,820,o.eve?'#5a4a8c':'#8fd0ea',o.eve?'#ffb070':'#fbe9b8'));for(let i=0;i<5;i++)E(i*470-60+((t*9)%200),170+(i%2)*90,130,42,'rgba(255,255,255,.6)',0);for(let i=0;i<7;i++)x0(o.eve?'rgba(60,40,90,.5)':'rgba(70,110,150,.35)',i*320-120,420-(i%3)*90,250,500);x0('#7fbf66',-600,780,3200,90);x0('#8a90a0',-600,860,3200,900);x0('#a4abbd',-600,860,3200,14);if(!o.nb)at(o.x||1000,900,o.s||1.0,0,()=>bus(t,{name:o.name,dr:o.dr,load:o.load}))};
const lotN=t=>lot(t,{name:1,x:960,s:1.15});
// portrait on a colour, rope in front; text to the right
const port=(k,i,m,txt,o={})=>(t,u)=>{cam(960,540,1.04+u*.04);burst(t,...col6(i),760,520);const sx=sin(t*4)*6;D.who(k,640+sx,500,1.45,{mood:m,t,sweat:o.sw===0?0:1,look:o.look||[.5,.2]});
 if(o.rope!==0){L([[-100,930+sx*.4],[2050,930+sx*.4]],44,'#e3c78f',12);for(let q=0;q<26;q++)L([[q*80-60+sx*2,912],[q*80-36+sx*2,948]],6,'#b8975a',0);for(const a of[430,860])hand(a+sx*2,930,70,GL)}if(o.ov)o.ov(t,u);txt.forEach((s,j)=>pop(t,(o.t0||0)+.15+j*.16,1400,400+j*190,()=>T(s,0,0,s.length>7?100:s.length>5?140:190,j?'#fff':'#ffe21f'),-.04))};
// six faces
const six=(t,o={})=>SIX.forEach((k,i)=>{const a=(o.x||360)+(i%3)*(o.dx||600),b=(o.y||300)+floor(i/3)*(o.dy||500);R(a-250,b-210,500,440,20,col6(i)[0],12);X().save();X().beginPath();X().rect(a-244,b-204,488,428);X().clip();D.who(k,a,b+20,.9,{mood:o.m||'flat',t:t+i,look:o.look||[0,0],open:say(k,t)});X().restore();R(a-250,b-210,500,440,20,0,12);if(o.nm!==0){R(a-110,b+170,220,70,14,'#17101f',0);T(NAME[k],a,b+206,46,'#fff',{st:0})}});
// one person pulling the rope in the theater street; both hands stay on the rope
const puller=(t,k,a,o={})=>{const s=o.s||.62,y=o.py||965,r=(o.lean===undefined?.15:o.lean)+sin(t*3+a)*.015,cy=y-606*s;const loc=(dx)=>{const px=dx/s,py=(RY-cy)/s;return[px*cos(r)+py*sin(r),-px*sin(r)+py*cos(r)]};const q=sin(t*5+a)*6,h1=loc(-95+q),h2=loc(60+q);
 full(k,a,y,s,{mood:'strain',t:t+a*.01,sweat:1,look:[-.7,-.3],open:say(k,t),glove:GL,...o,rot:r,arms:[[-210,300,...h1],[230,330,...h2]],aw:o.aw||(['nico','ruth','walt'].includes(k)?72:88)})};
const PX={bo:1830,gus:2060,mov1:2290,mov2:2520,nico:2750,ruth:2980};
const street6=(t,o={})=>{thea(t,o.th||{});if(o.bus!==0)at(-180,905,.8,0,()=>bus(t,{name:1,load:7}));rig(t,o.y===undefined?-200:o.y,{sw:o.sw,spin:o.spin||0,end:o.end||3120});for(const k of SIX)if(!o.only||o.only.includes(k))puller(t,k,PX[k]-(o.slide||0),{mood:(typeof o.m==='function'?o.m(k):o.m)||'strain',lean:o.lean,look:o.look});
 if(o.eli!==0)full('eli',1010,975,.62,{...EB,mood:'flat',t,look:[.3,-.8],open:say('eli',t),arms:AC.REST,aw:74,...(o.eli||{})});if(o.jun!==0)full('junie',790,975,.46,{mood:'flat',t,look:[0,.5],open:say('junie',t),arms:[[-170,300,-40,300],[170,300,70,260]],aw:64,...(o.jun||{})})};
const clipb=(a,b,s=1)=>at(a,b,s,-.06,()=>{R(-130,-170,260,340,12,'#a8683c',11);R(-108,-136,216,290,4,'#fffdf4',6);R(-50,-190,100,44,10,'#cfd5e2',8);for(let i=0;i<5;i++){L([[-80,-90+i*48],[40,-90+i*48]],8,'#8a879a',0);L([[56,-94+i*48],[68,-80+i*48],[92,-110+i*48]],9,'#2f7a55',0)}});
const tb=(a,b,s,f,d=1)=>at(a,b,s,0,()=>{E(0,0,400,250,'#fff',13);E(-260*d,250,46,34,'#fff',10);E(-330*d,320,26,20,'#fff',9);f()});
// white truck in front of a house
const whiteT=(t,o={})=>{fill(G(0,820,'#a9c4d4','#f0e6cc'));at(520,640,1.15,0,()=>house());x0('#7fbf66',-600,800,3200,80);x0('#8a90a0',-600,870,3200,900);x0('#a4abbd',-600,870,3200,14);at(mix(2400,1330,ez((o.u===undefined?9:o.u)/.9)),745,1.35,0,()=>truck('VOSS','#f7f4ec','#e2dccb','#d99a1e'))};
const roofN=(t)=>{nst(t,0);at(960,1290,1.55,0,()=>bus(t,{name:1,nost:1}))};
const two=(t,ma,mb,o={})=>{roofN(t);[['eli',660,ma,o.la||[.6,.1]],['nico',1260,mb,o.lb||[-.6,.1]]].forEach(([k,a,m,lk])=>{const c=X();c.save();c.beginPath();c.rect(a-300,-300,600,838);c.clip();D.who(k,a,205,.64,{body:k==='eli'?'big':undefined,mood:m,t,look:lk,open:say(k,t)});c.restore();L([[a-104,538],[a+104,538]],9,INK,0);for(const d of[-1,1]){const q=sin(t*2+d+a)*9;L([[a+d*132,345],[a+d*160,440],[a+d*146,520]],44,D.SL[k]);hand(a+d*146,528,24,C[k].skin);L([[a+d*44,545],[a+d*50+q,690]],48,'#39405e');R(a+d*50+q-28,690,74,30,14,'#e84b3c',8)}})};
const calD=(s,c='#c8321f')=>{R(-330,-330,660,660,20,'#fffdf4',13);x0(c,-324,-324,648,150);T('DAY',0,-246,100,'#fff',{st:0});T(String(s),0,90,300,INK,{st:0})};
const sweat=(k,px,py,s,t,o)=>D.who(k,px,py,s,{t,...o});

const hosp=V.hosp,ok=(s,c,t,t0,a,b)=>pop(t,t0,a,b,()=>{R(-60-s.length*24,-56,120+s.length*48,112,18,c,11);T(s,0,3,70,'#fff',{st:0})},-.05);
const gN2=t=>{fill(G(0,1080,'#0e1334','#4a4284'));for(let i=0;i<40;i++)E(rnd(i)*1920,rnd(i+50)*560,4,4,'#fff',0);for(let i=0;i<8;i++){const h=300+rnd(i+4)*330;x0('#1a2150',i*260-60,1000-h,230,900);for(let k=0;k<8;k++)if(rnd(i*13+k)>.5)x0('#ffdf7a',i*260-30+(k%2)*90,1040-h+floor(k/2)*90,44,52)}};
const lot2=t=>lot(t,{x:960,s:1.2});
const yard2=t=>{fill(G(0,860,'#9fd4f0','#eef4f8'));R(-200,120,2400,700,0,'#e6ebf4',12);for(let i=0;i<4;i++)R(40+i*480,330,390,500,6,'#b9c4d8',11);T('VOSS MOVERS',960,225,110,'#d99a1e',{st:0});x0('#8a90a0',-600,830,3200,900)};
// ===== cold open =====
add('o1',(t,u)=>{cam(mix(1900,2850,ez(u/1.7)),660,1.55);street6(t,{y:-200})},.35);
add('o2',port('ruth',0,'strain',['74','YEARS OLD'],{t0:A('o2')}));
W('o2',.2,port('mov1',1,'strain',['BAD','KNEE'],{t0:fr('o2',.2)}));W('o2',.315,port('gus',2,'strain',['ONE','SHOULDER'],{t0:fr('o2',.315)}));W('o2',.48,port('nico',3,'strain',['JUST OUT','OF JAIL'],{t0:fr('o2',.48)}));
W('o2',.62,port('mov2',4,'happy',['EATING','LUNCH'],{t0:fr('o2',.62),sw:0,ov:(t,u)=>at(700,690+sin(t*7)*12,.62,-.1,()=>sandwich())}));W('o2',.755,port('bo',5,'flat',['9 YEARS','NO WORDS'],{t0:fr('o2',.755)}));
add('o3',(t,u)=>{cam(960,540,1.08+u*.06);gN2(t);one('eli',960,500,1.65,t,{...EB,mood:'cool',look:[0,0]})});
add('o4',(t,u)=>{cam(960,540,1.06+u*.05);gN2(t);one('junie',860,520,1.6,t,{mood:'flat',look:[0,0]});clipb(1330,690,1.25);hand(1210,760,54,C.junie.skin)});
add('o5',(t,u)=>{const v=ez(u/2.2);cam(mix(2100,980,v),mix(640,-420,v),mix(1.1,.95,v));street6(t,{y:-200,sw:sin(t*1.5)*.03})});
W('o5',.36,(t,u)=>{cam(960,-330,1.5+u*.05);street6(t,{y:-200,sw:sin(t*1.5)*.04});big('900 LB',t,fr('o5',.36)+.3,960,-90,130)});
W('o5',.55,(t,u)=>{cam(1500,60,.56+u*.012);street6(t,{y:-200,sw:sin(t*1.5)*.03});big('4 FLOORS',t,fr('o5',.55)+.3,2200,-420,240)});
W('o5',.75,(t,u)=>{fill(G(0,1080,'#0e1334','#3f3a78'));cam(960,540,1.04+u*.05);for(let i=0;i<40;i++)E(rnd(i)*1920,rnd(i+50)*700,4,4,'#fff',0);at(960,470+sin(t*2)*6,1.5,sin(t*1.5)*.04,()=>{L([[0,-470],[0,-1200]],16,'#e3c78f',6);piano();sling()});D.who('eli',960,930,1.1,{...EB,mood:'worry',t,look:[0,-1]})});
add('o6',(t,u)=>{cam(960,540,1.06+u*.04);gN2(t);one('eli',900,500,1.55,t,{...EB,mood:'sad',look:[.3,.1]})});
W('o6',.34,(t,u)=>{cam(960,540,1.05+u*.03);hosp(t);one('doc',560,500,1.45,t,{mood:'flat',look:[.7,.1]});pop(t,fr('o6',.34)+.9,1400,560,()=>{R(-260,-200,520,400,20,'#fff',13,'#2f7a55');at(0,20,.85,0,()=>sandwich());T('MAX WEIGHT',0,-140,60,'#2f7a55',{st:0})},.05)});
add('o7',(t,u)=>{cam(960,540,1.08+u*.04);gN2(t);one('mov2',900,480,1.55,t,{mood:'happy',look:[.2,.3]});at(1230,800+sin(t*3)*6,.9,-.12,()=>sandwich());hand(1060,850,66,GL)});
add('o8',(t,u)=>{cam(1500,300,.72+u*.02);street6(t,{y:-150,sw:sin(t*1.5)*.03});digi('4:45')});
W('o8',.46,(t,u)=>{cam(960,540,1.04+u*.04);burst(t,'#1f6f5a','#268068',960,540);money(t,fr('o8',.46),960,800,30,1.4);big('$42,000',t,fr('o8',.46)+.25,960,420,300)});
W('o8',.8,(t,u)=>{cam(960,540,1.1+u*.07);gN2(t);one('eli',960,500,1.7,t,{...EB,mood:'worry',look:[0,.1]})});
add('o9',(t,u)=>{cam(960,545,.98+u*.02);fill('#17101f');six(t,{m:'flat'});fill(`rgba(20,8,40,${.35*cl((u-1.2)/.4)})`);big('?',t,A('o9')+1.3,960,560,520,'#ff4a3c',.06)});
add('o10',(t,u)=>{cam(960,540,1.25+u*.06);gN2(t);one('eli',960,500,1.8,t,{...EB,mood:'flat',look:[0,0]})});
add('o11',(t,u)=>{cam(960,545,.98+u*.02);fill('#17101f');const k=floor(u/.42)%6;six(t,{m:'flat'});const a=360+(k%3)*600,b=300+floor(k/3)*500;R(a-250,b-210,500,440,20,0,22,'#ffe21f')});
const TI=B('o11')+.25;
addAt(TI,'o11',(t,u)=>{cam(960,540,1+u*.02);burst(t,'#ffb52e','#ffc14f',960,560);SIX.forEach((k,i)=>D.who(k,200+i*304,820+(i%2)*40,.82,{mood:['smug','worry','flat','cool','happy','flat'][i],t:t+i,look:[0,0]}));pop(t,TI+.05,960,230,()=>T('HIRED!',0,0,330,'#ffe21f'),-.03);pop(t,TI+.5,960,450,()=>T('ONE OF THEM IS LYING',0,0,104,'#fff'),.01);pop(t,TI+.85,960,570,()=>{R(-200,-46,400,92,20,INK,0);T('EPISODE 6',0,2,56,'#fff',{st:0})})});

// ===== day 121 =====
const trio=(t,m,o={})=>['mov1','gus','mov2'].forEach((k,i)=>D.who(k,(o.x0||560)+i*(o.dx||430),500+(i===1?-40:20),1.05,{mood:typeof m==='function'?m(k):m,t:t+i,look:o.look||[0,.1],open:say(k,t)}));
add('a1',(t,u)=>{cam(960,540,1.03+u*.02);burst(t,'#27517a','#2f5f8d',960,560);at(960,560,1.15,-.04+sin(t)*.01,()=>calD(max(121,floor(181-u*55))));label('60 DAYS EARLIER',t,A('a1'));dip(u)});
W('a1',.34,(t,u)=>{cam(960,540,1.04+u*.03);pD(t);trio(t,'flat');H(t,121,'$3,000')});
W('a1',.66,(t,u)=>{cam(960,540,1.05+u*.04);pD(t);trio(t,'sad',{look:[0,.6]});pop(t,fr('a1',.66)+.2,960,880,()=>{R(-330,-80,660,160,14,'#fff',13,'#c8321f');T('FIRED',0,4,130,'#c8321f',{st:0})},-.05)});
add('a2',talk(pD,'mov2','happy',{s:1.55,f:'ots',w:'eli',look:[-.5,0]}));
add('a3',(t,u)=>{cam(960,540,1.06+u*.04);nF(t,.1);one('eli',960,500,1.6,t,{...AR,mood:'worry',look:[-.4,0],g:'palm'})});
add('a4',talk(pD,'gus','flat',{s:1.6,look:[-.3,0]}));
add('a5',(t,u)=>{cam(960,540,1.05+u*.04);pD(t);one('gus',760,500,1.45,t,{mood:'sad',mute:1,look:[.6,.3]})});
W('a5',.36,(t,u)=>{cam(960,540,1.05+u*.06);fill(G(0,1080,'#c9a878','#8f6e48'));const q=sin(t*9)*5;L([[960,-100],[960+q,1200]],38,'#e3c78f',11);for(const [a,b,c,d] of[[-100,420,C.walt.skin,'#8b91a0'],[2020,700,C.voss.skin,'#e2cfa2']]){L([[a,b+220],[a<0?420:1500,b+100],[a<0?880:1040,b]],120,d,13);hand(a<0?890+q:1030+q,b,92,c)}if(u>1.1)big('WALT',t,fr('a5',.36)+1.2,420,240,130);fill('rgba(140,90,30,.16)')});
W('a5',.76,(t,u)=>{cam(960,540,1.08+u*.08);burst(t,'#3a1424','#4a1c30',960,520);one('voss',960,500,1.65,t,{mood:'smug',mute:1,look:[0,0]});big('VOSS',t,fr('a5',.76)+.5,960,940,170,'#ff6a50')});
add('a6',(t,u)=>{cam(960,540,1.04+u*.03);gymFront(t,{night:1});full('eli',mix(260,760,cl(u/1.7)),1010,.9,{...AR,mood:'flat',t,walk:t*7,look:[.8,0],arms:AC.REST});digi('4:59')});
add('a7',talk(gN,'walt','flat',{s:1.65,f:'ots',w:'eli',look:[.5,0],g:'stop'}));
add('a8',(t,u)=>{cam(960,540,1.04+u*.03);gN(t);one('eli',560,520,1.4,t,{...AR,mood:'sad',mute:1,look:[.7,.2]});at(1380,540,.95,.03,()=>calD(121))});
W('a8',.5,(t,u)=>{cam(960,540,1.06+u*.04);gN(t);one('eli',960,500,1.65,t,{...AR,mood:'worry',look:[.3,.1]});big('244 DAYS',t,fr('a8',.5)+1,960,930,150,'#ff6a50')});
add('a9',talk(gN,'walt','flat',{s:1.65,look:[-.4,.1],g:'point'}));
const bench=(t,hy,o={})=>{gN(t);D.who('eli',960,300,.95,{...AR,mood:o.em||'worry',t,look:[0,.9],open:say('eli',t)*(o.es?1:0)});R(620,760,680,360,30,'#7d2f33',13);D.who('mov2',960,760,1.0,{mood:o.m||'strain',t,sweat:1,look:[0,-.7],open:say('mov2',t)});for(const s of[-1,1])L([[960+s*210,900],[960+s*330,mix(hy,900,.5)+40],[960+s*250,hy]],88,'#7c8798');barbell(960,hy,660,3,o.r||0);for(const s of[-1,1])hand(960+s*250,hy+s*250*(o.r||0),48,C.mov2.skin);if(o.h!==0){L([[800,470],[790,hy+110],[880,hy+96]],62,'#2f6fd0');hand(900,hy+84,46,C.eli.skin)}};
const rep=t=>530-abs(sin(t*2.1))*130;
add('a10',(t,u)=>{cam(960,540,1.0+u*.02);bench(t,rep(t),{});big('300 LB',t,A('a10')+1.5,330,260,140)});
W('a10',.48,(t,u)=>{cam(960,560,1.08+u*.06);const e=B('a10')-t;bench(t,e<1.4?560+sin(t*30)*5:rep(t)+20,{m:e<1.4?'shock':'strain'});if(u<1.9)big(u<.9?'1':'2',t,fr('a10',.48)+(u<.9?0:.9),1640,300,300)});
add('a11',(t,u)=>{cam(960,620,1.35+u*.06);bench(t,565+sin(t*31)*6,{m:'shock',r:sin(t*13)*.02})});
add('a12',(t,u)=>{cam(960,540,1.08+u*.04);gN(t);one('walt',960,500,1.65,t,{mood:'flat',look:[-.4,.5]})});
add('a13',(t,u)=>{cam(960,500,1.5+u*.08);bench(t,565+sin(t*31)*5,{m:'strain'})});
W('a13',.5,(t,u)=>{cam(960,540,1.02+u*.03);const v=ez(u/1.1);bench(t,mix(565,380,v)+sin(t*30)*4*(1-v),{m:v>.9?'happy':'strain',em:v>.9?'shock':'worry'});if(u>1)big('UP!',t,fr('a13',.5)+1,1620,240,220)});
add('a14',talk(gN,'walt','flat',{s:1.65,f:'ots',w:'eli',look:[.5,0]}));
W('a14',.5,(t,u)=>{cam(960,540,1.06+u*.05);gN(t);one('walt',960,500,1.6,t,{mood:'happy',look:[.1,0]});big('SPOTTER',t,fr('a14',.5)+.2,960,930,170)});
add('a15',(t,u)=>{cam(960,540,1.1+u*.08);burst(t,'#ffb52e','#ffc14f',960,560);one('eli',960,560,1.5,t,{...AR,mood:'happy',look:[0,-.6]});pop(t,A('a15')+.4,960,160,()=>{fill(RG(0,0,260,'rgba(255,255,220,.8)','rgba(255,255,220,0)'),-300,-300,600,600);E(0,-10,82,82,'#fff3a8',12);R(-36,66,72,50,10,'#8f97a8',9);L([[-24,10],[0,-26],[24,10]],8,'#e8a23a',0)})});

// ===== the bus and the first jobs =====
add('b1',(t,u)=>{cam(960,540,1.05+u*.03);burst(t,'#1f6f5a','#268068',960,560);one('eli',640,540,1.45,t,{...AR,mood:'cool',mute:1,look:[.6,.2]});money(t,A('b1')+.2,1420,600,15,.72);big('$3,000',t,A('b1')+.4,1400,300,150)});
W('b1',.52,(t,u)=>{const v=ez(u/1.2);cam(960,540,1.02+u*.02);lot(t,{x:mix(2700,960,v),s:1.3});H(t,122,'$3,000')});
W('b1',.8,(t,u)=>{cam(820,700,1.9+u*.06);lot(t,{x:960,s:1.3})});
add('b2',(t,u)=>{cam(960,540,1.08+u*.03);busIn(t);one('junie',960,540,1.55,t,{mood:'angry',look:[.3,.1]});for(let i=0;i<5;i++)E(330+i*310+(i%2)*40,520+(i%3)*30,24,17,['#ff7fb0','#8ed08a','#8fd0ea'][i%3],6)});
add('b3',(t,u)=>{cam(960,540,1.04+u*.04);busIn(t,{mid:1});D.who('eli',500,520,1.15,{...AR,mood:'worry',t,look:[.8,.1]});const v=ez((u-.5)/.5);D.who('ruth',1260,mix(1300,520,v),1.25,{mood:'flat',t,look:[-.5,0]})});
add('b4',(t,u)=>{cam(960,540,1.05+u*.02);BN(t);one('ruth',960,450,1.35,t,{mood:'flat',look:[0,.1]});wheel(960,950,sin(t*1.4)*.12);for(const s of[-1,1])hand(960+s*215,930+s*sin(t*1.4)*30,46,C.ruth.skin)});
W('b4',.56,(t,u)=>{cam(960,540,1.14+u*.05);BN(t);one('ruth',960,480,1.6,t,{mood:'angry',look:[-.3,0]});pop(t,fr('b4',.56)+1.1,1560,330,()=>{E(0,0,170,170,'#fff',13);E(0,0,150,150,0,26,'#d8352a');E(0,0,50,34,'#ff7fb0',8);L([[-104,-104],[104,104]],26,'#d8352a',0)})});
add('b5',(t,u)=>{cam(960,540,1.04+u*.03);burst(t,...col6(0));D.who('ruth',620,530,1.45,{mood:'smug',t,look:[.2,0]});pop(t,A('b5')+.3,1380,380,()=>T('RUTH',0,0,220,'#ffe21f'),-.03);pop(t,A('b5')+.9,1380,600,()=>T('74',0,0,200,'#fff'),.03)});
W('b5',.5,(t,u)=>{cam(960,540,1.06+u*.04);busIn(t,{mid:1});D.who('ruth',1240,520,1.35,{mood:'flat',t,look:[0,0]});D.who('eli',560,530,1.2,{...AR,mood:'sad',t,look:[.8,.1]});const q=ez((u-.5)/.3);if(q>0)pop(t,fr('b5',.5)+.6,1240,180,()=>{R(-210,-60,420,120,20,'#fff',11);T('NO.',0,2,84,INK,{st:0})})});
const hseS=(t,o={})=>{fill(G(0,820,'#8fd0ea','#fbe9b8'));at(960,560,1.5,0,()=>house());x0('#7fbf66',-600,800,3200,300);x0('#c9b890',820,800,280,300)};
add('b6',(t,u)=>{cam(960,540,1.03+u*.02);hseS(t);at(mix(2600,1560,ez(u/1.1)),960,.8,0,()=>bus(t,{go:u<1.1}));dayCard(t,A('b6'),'DAY 126')});
W('b6',.42,(t,u)=>{cam(960,540,1.07+u*.04);hseS(t);one('eli',960,520,1.6,t,{...AR,mood:'smug',look:[.3,0]});pop(t,fr('b6',.42)+.2,1480,250,()=>{R(-200,-70,400,140,18,'#ffe21f',12);T('BOSS',0,4,110,INK,{st:0})},.08)});
const mega=(a,b,s,r)=>at(a,b,s,r,()=>{P('M-60,-34 L150,-120 V120 L-60,34Z','#e0301e',12);R(-110,-36,60,72,12,'#fff',10);E(150,0,30,118,'#7a1a14',10);L([[-20,40],[-10,110]],24,'#3b4254',8)});
W('b6',.84,(t,u)=>{cam(960,540,1.15+u*.1);burst(t,'#c8321f','#d8432c',960,540);one('eli',760,520,1.6,t,{...AR,mood:'angry',look:[.7,0]});mega(1180,690,1.5,-.1)});
add('b7',(t,u)=>{const k=min(4,floor(u/.5));cam(960,540,1.08,[.05,-.06,.04,-.04,0][k]);burst(t,...[['#c8321f','#d8432c'],['#2f6f8f','#38809f'],['#8a5a2f','#9c6a3a'],['#5a3a7a','#6a478c'],['#a3283f','#b5344c']][k]);one('eli',520,540,1.35,t,{...AR,mood:'angry',look:[.7,0]});mega(880,720,1.25,-.1+sin(t*30)*.03);T(['LEFT!','THE OTHER','UP!','DOWN!','STOP!'][k],1400,400,k===1?120:190,'#ffe21f');if(k===1)T('LEFT!',1400,570,190,'#fff')});
const carryS=(t,a,g)=>{full('mov1',a-430-g,1000,.85,{mood:'worry',t,walk:g?t*9:undefined,look:[g?-.8:.6,0],arms:[[-250,260,-170,300],[250,260,300,330]],aw:86});full('mov2',a+430+g,1000,.85,{mood:'worry',t,walk:g?t*9:undefined,look:[g?.8:-.6,0],arms:[[-250,260,-300,330],[250,260,170,300]],aw:86})};
add('b8',(t,u)=>{cam(960,540,1.03+u*.02);hseS(t);const g=ez((u-.6)/1.2)*190;at(960,820-abs(sin(t*5))*8,.85,sin(t*5)*.02,()=>sofa('#c98a4a'));carryS(t,960,g)});
W('b8',.55,(t,u)=>{shake(t,fr('b8',.55)+.45,.5,22);cam(960,540,1.06);fill(G(0,1080,'#e9c08a','#cf9a64'));for(let i=0;i<9;i++)L([[-100,i*130],[2020,i*130]],5,'rgba(90,50,20,.25)',0);R(560,190,800,620,10,u<.45?'#ffe28a':'#3a2a4a',20);if(u<.45){L([[960,196],[960,804]],14,INK,0);L([[566,500],[1354,500]],14,INK,0)}else for(let i=0;i<10;i++){const a=i/10*6.28;at(960+cos(a)*400,500+sin(a)*310,1,a+1.57,()=>P('M-70,0 L0,140 L70,0Z','#d8f0fa',8))}const v=ez(u/.7);at(mix(-500,1080,v),mix(900,540,v),mix(1,1.15,v),v*1.1,()=>sofa('#c98a4a'));if(u>.45)for(let i=0;i<16;i++){const a=i*.39,d=(u-.45)*900;at(960+cos(a)*d,500+sin(a)*d+(u-.45)**2*500,1,t*6+i,()=>P('M-20,-16 L24,0 L-10,24Z','#d8f0fa',6))}if(u>.6)big('CRASH!',t,fr('b8',.55)+.6,1420,200,190,'#ff6a50')});
add('b9',(t,u)=>{cam(960,540,1.03+u*.02);burst(t,'#39456e','#424f7c',960,560);const it=[[330,'x2',()=>{R(-130,-170,260,300,8,'#bfe9ff',14,'#6b4128');L([[-40,-160],[10,-20],[-60,40],[20,120]],9,INK,0);L([[10,-20],[120,-60]],8,INK,0)}],[790,'x1',()=>at(0,90,1.1,.5,()=>{L([[0,-16],[0,-190]],18,'#c9cfd8',7);R(-62,-24,124,26,12,'#59647d',9);P('M-52,-290 H52 L96,-160 H-96Z','#ffd05a',11)})]];it.forEach(([a,s,f],i)=>pop(t,A('b9')+1.1+i*.75,a,480,()=>{f();T(s,0,230,90,'#ff6a50')}));pop(t,A('b9')+2.7,1420,520,()=>{at(-30,100,1.7,-.25,()=>horse());at(160,-190,1,.4,()=>{});L([[40,-130],[90,-90],[50,-50]],12,'#fff',0);T('1 HORSE',0,210,90,'#ff6a50')})});
W('b9',.72,(t,u)=>{cam(960,540,1.06+u*.04);nF(t,.2);one('eli',640,540,1.45,t,{...AR,mood:'worn',mute:1,look:[.7,.5]});at(1380,620,1.1,.05,()=>bill('$90'));H(t,133,'$90')});
add('b10',talk(t=>lot(t,{x:960,s:1.2}),'junie','flat',{s:1.65,look:[-.3,0]}));
add('b11',(t,u)=>{cam(960,540,1.05+u*.04);lot(t,{x:1250,s:1.2});one('eli',760,520,1.5,t,{...AR,mood:'angry',mute:1,look:[.7,.4]});boxB(1420,860,1.2)});
W('b11',.5,(t,u)=>{cam(960,560,1.04+u*.03);lot(t,{x:1250,s:1.2});const v=ez((u-.3)/1);full('eli',900,1010,.95,{...AR,mood:'strain',t,sweat:1,look:[.6,.5],arms:[[-210,300,-60,mix(430,330,v)]]});boxB(960,mix(880,770,v),1.05,sin(t*20)*.02);hand(850,mix(850,745,v),36,C.eli.skin);pop(t,fr('b11',.5)+.4,1400,300,()=>T('20 LB',0,0,170,'#ffe21f'))});
add('b12',(t,u)=>{shake(t,A('b12')+.1,.5,16);cam(960,540,1.15+u*.05);burst(t,'#c8321f','#d8432c',1180,760);one('eli',960,500,1.65,t,{...AR,mood:'shock',mute:1,sweat:1,look:[.6,.8]});big('NO.',t,A('b12')+.45,1560,760,240,'#fff')});
const GS=t=>gymFront(t,{});
add('b13',talk(GS,'walt','angry',{s:1.6,look:[-.4,.2]}));add('b14',talk(t=>lot(t,{x:960,s:1.2}),'eli','angry',{...AR,s:1.65,look:[.4,0]}));
add('b15',talk(GS,'walt','flat',{s:1.6,f:'two',w:'eli',wb:'arm',look:[.6,0]}));
add('b16',(t,u)=>{cam(960,540,1.06+u*.04);burst(t,'#8a5a2f','#9c6a3a');one('eli',640,520,1.45,t,{...AR,mood:'flat',look:[.5,0]});pop(t,A('b16')+.1,1400,360,()=>T('WHERE’S',0,0,90,'#fff'));pop(t,A('b16')+.25,1400,480,()=>T('THE WEIGHT?',0,0,90,'#ffe21f'));pop(t,A('b16')+1,1400,660,()=>T('WHERE DOES',0,0,84,'#fff'));pop(t,A('b16')+1.15,1400,780,()=>T('IT WANT TO GO?',0,0,84,'#ffe21f'))});
add('b17',(t,u)=>{cam(960,540,1.06+u*.03);GS(t);one('walt',960,490,1.6,t,{mood:'flat',look:[-.3,.1]})});
W('b17',.36,(t,u)=>{cam(960,545,.98+u*.02);burst(t,'#4f4f86','#5c5c98');trio(t,'sad',{x0:420,dx:540,look:[0,.5]});['HIS KNEE','HIS SHOULDER','HIS LUNCH'].forEach((s,i)=>pop(t,fr('b17',.36)+.4+i*.35,420+i*540,920,()=>{R(-230,-54,460,108,16,INK,0);T(s,0,2,i===1?54:62,'#ffe21f',{st:0})}))});
W('b17',.7,(t,u)=>{cam(960,540,1.12+u*.05);GS(t);one('walt',960,490,1.7,t,{mood:'happy',look:[-.2,0]})});
// ===== he asks =====
add('c1',(t,u)=>{cam(960,540,1.05+u*.03);lot(t,{x:960,s:1.2});D.who('mov1',1400,520,1.3,{mood:'flat',t,look:[-.7,0]});one('eli',560,540,1.35,t,{...AR,mood:'happy',mute:1,look:[.7,0]});pop(t,A('c1')+.9,960,200,()=>T('?',0,0,230,'#ffe21f'))});
add('c2',(t,u)=>{cam(960,540,1.04+u*.03);burst(t,...col6(1));D.who('mov1',600,520,1.45,{mood:'worry',t,look:[.4,.6]});pop(t,A('c2')+.2,1380,380,()=>T('DALE',0,0,220,'#ffe21f'),-.03);pop(t,A('c2')+.8,1380,600,()=>{T('NO STAIRS',0,0,120,'#fff')},.03)});
const pack=[[-560,-300,250,250,'#c98a4a'],[-560,-50,160,170,'#7fa88a'],[-400,-50,330,170,'#d99a2b'],[-310,-300,120,250,'#8a5230'],[-190,-300,260,140,'#5a6fb8'],[-190,-160,120,110,'#e34b5f'],[-70,-160,300,140,'#b98aa0'],[-70,-20,300,140,'#6a9a84'],[70,-300,160,140,'#ffd05a'],[230,-300,200,420,'#d9f3e6']];
W('c2',.24,(t,u)=>{cam(960,540,1.03+u*.02);burst(t,'#39456e','#424f7c',960,560);R(360,200,1040,500,10,'#f0ad14',18);at(960,540,1,0,()=>{pack.forEach(([a,b,w,h,c],i)=>{const v=ez((u-.3-i*.28)/.25);if(v>0)at(0,-(1-v)*700,1,0,()=>R(a+4,b+4,w-8,h-8,8,c,9))})});T('SPACE LEFT',960,800,70,'#fff');T(max(0,100-floor(cl((u-.3)/2.9)*100))+'%',960,920,140,'#ffe21f');D.who('mov1',1660,640,.85,{mood:'cool',t,look:[-.8,-.2]})});
W('c2',.66,(t,u)=>{cam(960,540,1.06+u*.04);lot(t,{x:960,s:1.2});D.who('mov1',960,510,1.55,{mood:'happy',t,look:[-.2,0]});if(u>.1)ok('NEVER WRONG',green,t,fr('c2',.66)+.1,960,930)});
W('c2',.83,(t,u)=>{cam(960,540,1.07+u*.03);yard2(t);D.who('mov1',1240,520,1.35,{mood:'sad',t,look:[-.7,.3]});D.who('voss',520,500,1.3,{mood:'smug',t,look:[-.8,-.1]});big('12 YEARS',t,fr('c2',.83)+.2,960,930,140)});
add('c3',(t,u)=>{cam(960,540,1.04+u*.03);burst(t,...col6(2));D.who('gus',600,520,1.45,{mood:'flat',t,look:[.4,0]});pop(t,A('c3')+.2,1380,380,()=>T('GUS',0,0,230,'#ffe21f'),-.03);pop(t,A('c3')+.8,1380,600,()=>T('31 YEARS',0,0,140,'#fff'),.03)});
W('c3',.3,(t,u)=>{desk();notebook(t,fr('c3',.3),[['1988: piano, no gloves',.1],['1994: door too small',.8],['2003: wrong house',1.5],['2011: cat in the box',2.2]],'MISTAKES')});
W('c3',.74,(t,u)=>{cam(960,540,1.06+u*.04);lot(t,{x:960,s:1.2});one('gus',760,500,1.45,t,{mood:'smug',mute:1,look:[.5,0]});pop(t,fr('c3',.74)+.3,1420,560,()=>{R(-230,-280,460,560,8,'#fffdf4',13);T('THE PLAN',0,-200,74,'#c8321f',{st:0});for(let i=0;i<5;i++){E(-170,-100+i*72,14,14,'#2a2f5e',0);L([[-130,-100+i*72],[150,-100+i*72]],12,'#8a87a8',0)}},.05)});
add('c4',(t,u)=>{cam(960,540,1.04+u*.03);burst(t,...col6(4));D.who('mov2',600,520,1.45,{mood:u>1.2?'happy':'flat',t,look:[.3,0]});pop(t,A('c4')+.2,1380,420,()=>T('TINY',0,0,230,'#ffe21f'),-.03)});
const empt=(t,o={})=>{living(t);for(const a of[1500,1690])boxB(a,870,.9)};
W('c4',.3,(t,u)=>{cam(960,540,1.06+u*.03);empt(t);D.who('cust',960,520,1.5,{mood:'sad',t,look:[-.2,.6]});for(const s of[-1,1])E(960+s*70,560+((t*90+s*20)%150),12,17,'#8fe0ff',6)});
W('c4',.5,(t,u)=>{cam(960,540,1.04+u*.02);empt(t);full('cust',960,1010,.9,{mood:'sad',t,look:[0,.7],arms:AC.REST,aw:70});full('mov1',480,1010,.9,{mood:'worry',t,look:[-.7,-.3],arms:AC.REST,aw:88});full('gus',1420,1010,.9,{mood:'worry',t,look:[.7,-.3],arms:AC.REST,aw:88})});
const sit2=(t,o={})=>{empt(t);at(960,900,1.35,0,()=>sofa('#d99a2b'));D.who('cust',760,500,1.05,{mood:o.a||'sad',t,look:o.la||[.4,.5],open:say('cust',t)});D.who('mov2',1180,470,1.1,{mood:o.b||'happy',t,look:[-.7,.2],open:say('mov2',t)});R(470,760,980,520,30,'#f0ba52',12)};
W('c4',.78,(t,u)=>{cam(960,540,1.05+u*.04);sit2(t,{})});
add('c5',(t,u)=>{cam(760,500,1.45+u*.05);sit2(t,{la:[.1,.6]})});
add('c6',(t,u)=>{cam(1000,540,1.1+u*.03);sit2(t,{la:[.7,.2]});at(1000,740,.55,-.08,()=>sandwich());hand(1100,770,50,C.mov2.skin)});
add('c7',(t,u)=>{cam(960,540,1.08+u*.03);sit2(t,{a:'happy',la:[.6,0]});at(960,720,.5,.1+sin(t*3)*.05,()=>pickle())});
const inter=(t,o={})=>{fill(G(0,1080,'#d8cfe4','#a99bc0'));R(1180,90,520,330,10,'#fff',13);T('JOBS',1440,255,150,'#2a2f5e',{st:0});R(200,120,300,300,8,'#8ec6e6',13)};
add('c8',(t,u)=>{cam(960,540,1.05+u*.03);burst(t,...col6(5));D.who('bo',mix(1500,620,ez(u/.7)),560,1.6,{mood:'flat',t,look:[0,0]});pop(t,A('c8')+1.3,1400,420,()=>T('BO',0,0,300,'#ffe21f'),-.03)});
W('c8',.28,(t,u)=>{cam(960,560,1.0+u*.02);lot(t,{x:960,s:1});for(let i=0;i<7;i++)L([[240,1000-i*120],[300,1000-i*120]],8,'#fff',0);L([[240,1010],[240,110]],10,'#fff',0);full('bo',760,1010,1.17,{mood:'flat',t,look:[.3,0],arms:AC.REST,aw:88});full('eli',1250,1010,.82,{...AR,mood:'shock',t,look:[-.7,-.7],arms:AC.REST});big('6’9"',t,fr('c8',.28)+.4,1620,300,200)});
W('c8',.47,(t,u)=>{cam(960,540,1.04+u*.03);inter(t);D.who('bo',560,500,1.35,{mood:'flat',t,look:[.6,.1]});const ks=['p4','p2','neigh','p1'];const k=min(3,floor(u/.55));D.who(ks[k],1380,620,1.15,{mood:'worry',t,look:[-.6,-.3]});R(900,880,1100,300,8,'#a8683c',12);big(String([1,17,34,51][k]),t,fr('c8',.47)+k*.55,960,300,260,'#fff')});
W('c8',.72,(t,u)=>{cam(960,540,1.04);inter(t);D.who('bo',560,500,1.35,{mood:'sad',t,look:[.4,.5]});pop(t,fr('c8',.72)+.15,1380,620,()=>{R(-330,-100,660,200,16,'#fff',14,'#c8321f');T('0 JOBS',0,4,150,'#c8321f',{st:0})},-.06)});
W('c8',.86,(t,u)=>{cam(960,540,1.15+u*.07);lot(t,{x:960,s:1.2});D.who('bo',960,500,1.6,{mood:'flat',t,look:[0,0]});if(u>.3)pop(t,fr('c8',.86)+.3,1480,270,()=>{R(-180,-80,360,160,30,'#fff',12);T('. . .',0,-6,110,INK,{st:0})})});
add('c9',(t,u)=>{cam(960,540,1.06+u*.03);lot(t,{x:960,s:1.2});one('eli',560,540,1.35,t,{...AR,mood:'flat',mute:1,look:[.7,-.3]});D.who('bo',1340,460,1.5,{mood:'flat',t,look:[u>1.5?.5:-.6,u>1.5?-.8:.2]})});
const liftB=(t,v,o={})=>{lot(t,{nb:1});at(1560,900,1,0,()=>at(0,0,1.1,v*.26,()=>{X().translate(-500,0);bus(t,{dr:()=>D.who('ruth',385,-365,.28,{mood:v>.4?'shock':'flat',t,open:say('ruth',t),look:[-.5,0]})})}));full('bo',300,1010,1.05,{mood:v>.1?'strain':'flat',t,look:[.7,-.1],arms:[[-215,mix(360,330,v),130,mix(440,215,v)],[260,mix(360,330,v),265,mix(440,185,v)]],aw:90})};
W('c9',.6,(t,u)=>{cam(900,560,1.0+u*.02);liftB(t,ez((u-.2)/1.1));});
add('c10',talk(t=>lot(t,{x:960,s:1.2}),'junie','shock',{s:1.7,look:[-.4,-.5]}));
add('c11',(t,u)=>{cam(1560,640,1.7+u*.04,.0);liftB(t,1+sin(t*3)*.02)});
add('c12',(t,u)=>{cam(960,540,1.04+u*.03);burst(t,...col6(3));D.who('nico',620,530,1.5,{mood:'cool',t,look:[.2,0]});pop(t,A('c12')+.4,1380,380,()=>T('NICO',0,0,230,'#ffe21f'),-.03);pop(t,A('c12')+1.2,1380,600,()=>T('19',0,0,200,'#fff'),.03)});
W('c12',.6,(t,u)=>{cam(960,540,1.06+u*.04);fill(G(0,1080,'#8f97a8','#596074'));D.who('nico',960,520,1.5,{mood:'flat',t,look:[0,.1]});for(let i=0;i<9;i++)L([[120+i*210,-100],[120+i*210,1200]],34,'#4a5064',11);big('1 YEAR',t,fr('c12',.6)+.3,960,930,160)});
add('c13',talk(lot2,'nico','happy',{s:1.65,look:[-.4,.1],g:'shrug'}));add('c14',talk(lot2,'eli','flat',{...AR,s:1.7,look:[.4,0]}));
add('c15',(t,u)=>{cam(960,540,1.1+u*.03);lot2(t);one('nico',960,500,1.7,t,{mood:u>.5?'cool':'worry',look:[-.3,.2]});if(u>.5)screen(()=>{fill(floor(t*5)%2?'rgba(40,80,220,.2)':'rgba(220,40,40,.2)')})});
add('c16',(t,u)=>{cam(960,540,1.05+u*.03);const k=min(2,floor(u/1.05));burst(t,...col6(3));if(k===0){at(1340,980,.95,0,()=>{R(-220,-800,440,800,10,'#6b4128',15);const v=ez((u-.35)/.4);R(-190,-770,380,770,4,'#17101f',0);at(-190,0,1,0,()=>{X().scale(1-v*.7,1);R(0,-770,380,770,6,'#4b7a5a',12);E(330,-380,20,20,'#ffd54a',7)})})}else if(k===1){at(1340,600,1.1,0,()=>safe(1));if(u>1.5)big('CLICK',t,A('c16')+1.5,1340,180,130)}else{D.who('bo',1340,500,1.3,{mood:'happy',t,look:[-.7,0]})}D.who('nico',580,530,1.45,{mood:'cool',t,look:[.7,0]})});
W('c16',.4,(t,u)=>{cam(960,540,1.04+u*.02);lot2(t);['mov1','gus','nico','mov2','ruth'].forEach((k,i)=>D.who(k,230+i*365,560+(k==='nico'?-40:30)-abs(sin(t*9+i))*16,.98,{mood:k==='nico'?'cool':'happy',t:t+i,look:[(2-i)*.35,0],open:k==='nico'?0:abs(sin(t*9+i))*.7}))});
W('c16',.62,(t,u)=>{const q=sin(t*40)*9;cam(960,540+q,1.07);lot2(t);D.who('bo',960,500,1.6,{mood:'happy',t,look:[-.3,0]});for(const s of[-1,1])for(let i=0;i<3;i++)L([[960+s*(460+i*70),880+q],[960+s*(500+i*70),940+q]],13,'#ffe21f',7);if(u>1)big('RRRRR',t,fr('c16',.62)+1,960,970,110)});
const dr16=(t,o={})=>{door(o.op||0,t,o.b);};
add('c16a',(t,u)=>{cam(960,540,1.04+u*.03);hseS(t);one('cust',560,540,1.4,t,{mood:'worry',mute:1,look:[.6,.3]});D.who('nico',1380,540,1.4,{mood:'flat',t,look:[-.6,.1]});pop(t,A('c16a')+1,960,300,()=>{key(0,0,1);L([[-150,-150],[150,200]],26,'#d8352a',10)})});
W('c16a',.56,(t,u)=>{cam(960,540,1.04+u*.03);const n=min(4,1+floor(u/.6));door(ez((u-2.3)/.3),t,()=>{});full('nico',1420,1040,.95,{mood:'cool',t,look:[-.8,.2],arms:[[-250,300,-330,u>2.2?300:330+sin(t*20)*8],[190,330,165,480]],aw:72});digi('0:0'+n)});
add('c16b',talk(hseS,'cust','shock',{s:1.65,look:[.4,0]}));add('c16c',talk(hseS,'nico','cool',{s:1.7,look:[-.3,0]}));
add('c17',talk(lot2,'junie','flat',{s:1.6,look:[.3,0],g:'count'}));add('c18',talk(lot2,'mov1','sad',{s:1.6,look:[-.4,.2]}));
add('c19',(t,u)=>{cam(960,540,1.2+u*.06);lot2(t);one('junie',960,510,1.7,t,{mood:u>1.4?'cool':'flat',mute:1,look:[.6,-.1]})});
W('c19',.66,(t,u)=>{cam(960,540,1.08+u*.03);fill(YE);x0('#f0ad14',-600,820,3200,400);L([[-100,820],[2020,820]],16,INK,0);at(700,640,1.5,0,()=>{R(-130,-110,260,250,16,'#cfd5e2',13);E(0,-110,130,34,OR,11);P('M-130,-100 C-130,20 -60,10 -60,-80Z',OR,0)});const v=u*900;L([[1000,360],[1000+min(700,v),360]],120,OR,0);at(1000+min(700,v),360,1.3,.5,()=>{R(-24,0,48,230,12,'#a8683c',10);R(-60,-90,120,100,10,OR,11)})});
add('c20',(t,u)=>{cam(820,800,1.9);lot(t,{x:960,s:1.5,name:1})});addAt(A('c20')+.95,'c20',(t,u)=>{cam(960,560,1.0+u*.03);lot(t,{x:960,s:1.35,name:1});full('junie',1650,1030,.75,{mood:'cool',t,look:[-.5,-.3],arms:[[-190,290,-170,200],[190,330,165,480]],aw:64})});
[['BEST IN TOWN?','#2f6f8f','#38809f'],['PIANO AT 4 AM?','#5a3a7a','#6a478c'],['WHO DO YOU CALL?','#a3283f','#b5344c']].forEach(([s,a,b],i)=>{const f=(t,u)=>{const t0=fr('c21',[0,.32,.75][i]);cam(960,540,1.04+u*.03);burst(t,a,b);SIX.forEach((k,j)=>D.who(k,200+j*304,720+(j%2)*40-abs(sin(t*5+j))*12,.86,{mood:['cool','happy','smug','happy','cool','flat'][(j+i)%6],t:t+j,look:[0,0]}));pop(t,t0+.05,960,150,()=>T(s,0,0,130,'#fff'));pop(t,t0+[.95,1.9,.8][i],960,330,()=>T('NOBODY',0,0,210,'#ffe21f'),-.03)};i?W('c21',[0,.32,.75][i],f):add('c21',f)});

// ===== things go well =====
add('d1',(t,u)=>{cam(960,540,1.05+u*.02);kitchen(t);one('junie',960,530,1.5,t,{mood:'cool',look:[0,0],g:'count'});H(t,140,'$2,900');if(u>2.2)ok('0 BROKEN HORSES',green,t,A('d1')+2.3,960,930)});
add('d2',(t,u)=>{cam(960,540,1.04+u*.02);burst(t,'#1f6f5a','#268068');phone(560,560,1.0,-.06+sin(t*30)*.02,()=>{T('CALLS',0,-250,80,'#2a2f5e',{st:0});T(String(min(38,floor(u*9))),0,-40,210,'#c8321f',{st:0});T('NOBODY’S',0,150,56,OR,{st:0});T('MOVERS',0,220,56,OR,{st:0})});pop(t,A('d2')+1.5,1330,380,()=>bill('$400',1.1),.06);pop(t,A('d2')+2.7,1400,700,()=>bill('$700',1.2),-.05)});
W('d2',.52,(t,u)=>{cam(960,540,1.05+u*.03);hseS(t);D.who('cust',1380,540,1.35,{mood:'happy',t,look:[-.7,.2]});D.who('mov2',500,520,1.35,{mood:'happy',t,look:[.7,.2]});at(mix(760,1000,ez((u-1.3)/.7)),800,.8,-.1+sin(t*3)*.05,()=>pickle());if(u>1.8)big('FREE PICKLE',t,fr('d2',.52)+1.8,960,200,130)});
add('d2a',(t,u)=>{cam(960,540,1.06+u*.04);lot(t,{x:960,s:1.2,name:1,eve:1});one('eli',960,510,1.55,t,{...AR,mood:'happy',look:[.3,0]})});
const wish=(k,i,m,f)=>add(['d2b','d2c','d2d','d2e','d2f'][i],(t,u)=>{cam(960,540,1.04+u*.03);burst(t,...col6({mov1:1,gus:2,ruth:0,mov2:4,nico:3}[k]));one(k,560,560,1.4,t,{mood:m,look:[.5,-.3]});tb(1370,380,1.15,()=>f(t,u))});
wish('mov1',0,'happy',t=>at(0,60,.5,0,()=>house()));wish('gus',1,'smug',t=>{P('M0,-200 L110,-60 H60 L150,60 H70 L170,170 H-170 L-70,60 H-150 L-60,-60 H-110Z','#3f8f5a',12);R(-24,170,48,40,4,'#8a5230',9);for(const [a,b] of[[-40,-40],[50,20],[-70,110],[80,130],[0,70]])E(a,b,14,14,floor(t*3+a)%2?'#ffe21f':'#e34b5f',6)});
wish('ruth',2,'happy',t=>{E(120,-90,56,56,'#ffd54a',10);P(`M-330,30 Q-200,${-10+sin(t*3)*16} -80,30 T160,30 T330,30 L240,180 Q0,250 -240,180Z`,'#3f9fd0',11);at(-60,40,.2,sin(t*2)*.05,()=>bus(t,{}))});wish('mov2',3,'happy',t=>{R(-190,-60,380,230,8,'#fff3e0',11);P('M-220,-60 H220 L190,-140 H-190Z','#e34b5f',11);for(let i=0;i<4;i++)x0('#fff',-160+i*90,-134,42,68);at(0,70,.5,0,()=>sandwich())});
wish('nico',4,'sad',t=>{P('M-300,170 L-60,-60 L40,40 L120,-30 L310,170Z','#8fa6b8',11);P('M-10,166 C70,120 -70,70 4,10',0,24,'#e8d9a0');E(-170,-120,44,44,'#ffd54a',9)});
add('d2g',(t,u)=>{cam(960,540,1.05+u*.03);lot(t,{x:1100,s:1.2,name:1,eve:1});D.who('bo',700,500,1.5,{mood:'flat',t,look:[.7,-.1]});const v=ez((u-1.6)/.4);if(v>0){L([[920,760],[1180,mix(800,640,v)],[mix(1200,1440,v),mix(820,560,v)]],110,OR,13);hand(mix(1210,1460,v),mix(820,550,v),68,C.bo.skin)}});
W('d2g',.5,(t,u)=>{cam(960,120,.72+u*.02);thea(t,{off:1,cur:0,beam:0});fill('rgba(10,8,40,.18)')});W('d2g',.8,(t,u)=>{cam(960,540,1.1+u*.05);lot(t,{x:960,s:1.2,name:1,eve:1});one('eli',960,510,1.6,t,{...AR,mood:'worry',mute:1,look:[.5,-.3]})});
add('d3',(t,u)=>{cam(960,540,1.04+u*.03);gN(t);one('eli',760,510,1.5,t,{...AR,mood:'sad',mute:1,look:[.5,.3]});at(1420,560,1,0,()=>clockF(0,0,200,4,59));digi('4:59')});
add('d4',talk(gN,'walt','smug',{s:1.65,f:'ots',w:'eli',look:[.5,.3],g:'point'}));
const SY=880,tow=(t,pull,o={})=>{const off=o.off||0;fill(o.n?G(0,820,'#141a3e','#5a4a8c'):G(0,820,'#8fb8e0','#ffe0b0'));for(let i=-1;i<7;i++){const a=i*420-(off*.5)%420;x0(['#a87a8a','#8fa6b8','#c89a7a'][((i+floor(off*.5/420))%3+3)%3],a,300+((i+floor(off*.5/420))%2)*70,360,600);for(let q=0;q<6;q++)x0('rgba(255,240,190,.6)',a+40+(q%3)*105,420+floor(q/3)*130,62,76)}x0('#aab2bf',-600,830,3200,50);x0('#59606f',-600,SY,3200,900);for(let i=-1;i<9;i++)x0('#e8d9a0',i*340-off%340,1000,190,16);
 at(560,960,.95,0,()=>bus(t,{name:1,sp:off*.02,dr:()=>{D.who('ruth',385,-365,.28,{mood:'flat',t,open:say('ruth',t),look:[.2,.5]})}}));const a=1500,q=pull?sin(t*(o.sp||6)):0;L([[1230,800],[a-30,760]],16,'#e3c78f',7);full('eli',a,975,.72,{...AR,mood:o.m||'strain',t,sweat:1,rot:o.lean===undefined?.34:o.lean,walk:pull?t*(o.sp||6):undefined,stride:120,look:[.7,.2],arms:[[-200,300,-60,200]]});if(o.w)full('walt',1790,985,.7,{mood:o.wm||'flat',t,look:[-.8,0],open:say('walt',t),arms:AC.REST,aw:72})};
add('d5',(t,u)=>{cam(1380,700,1.5+u*.05);tow(t,0,{lean:0,m:'worry',w:1})});add('d6',(t,u)=>{cam(1640,640,1.7);tow(t,0,{lean:.05,m:'flat',w:1,wm:'angry'})});
add('d7',(t,u)=>{cam(960,560,1.0+u*.01);tow(t,1,{sp:9,w:1});dayCard(t,A('d7'),'DAY 141');if(u>1.2)big('0 INCHES',t,A('d7')+1.3,1400,230,130,'#ff6a50')});
W('d7',.22,(t,u)=>{cam(960,540,1.06+u*.03);BN(0);D.who('ruth',960,380,1.2,{mood:'flat',t,look:[sin(t*1.5)*.5,.7]});R(560,560,800,620,8,'#f4f1e6',13);L([[960,566],[960,1200]],8,'#b9b4a2',0);T('THE DAILY',760,640,64,INK,{st:0});for(let i=0;i<6;i++)for(const a of[600,1000])x0('#b9b4a2',a,700+i*50,320,16);for(const s of[-1,1])hand(960+s*400,800,50,C.ruth.skin)});
W('d7',.46,(t,u)=>{cam(960,560,1.02);tow(t,1,{sp:7,off:min(14,u*8),w:1});dayCard(t,fr('d7',.46),'DAY 145');if(u>1.3)big('1 INCH!',t,fr('d7',.46)+1.3,1400,230,150)});
W('d7',.7,(t,u)=>{cam(960,560,1.0);tow(t,1,{sp:11,off:u*520,m:'strain'});dayCard(t,fr('d7',.7),'DAY 155');});
add('d8',(t,u)=>{cam(820,600,2.1);tow(t,1,{sp:11,off:u*520+2000})});
add('d9',(t,u)=>{cam(960,540,1.05+u*.03);hosp(t);D.who('doc',520,500,1.35,{mood:'smug',t,look:[.7,.1]});one('eli',1420,540,1.3,t,{...EB,mood:'happy',mute:1,look:[-.7,.2]});pop(t,A('d9')+1,960,330,()=>at(0,0,.6,-.06,()=>sandwich()));pop(t,A('d9')+1.5,960,500,()=>at(0,0,.6,.05,()=>sandwich()))});
add('d10',(t,u)=>{cam(960,480,1.0+u*.015);two(t,'happy','cool');H(t,156,'$3,400')});W('d10',.52,(t,u)=>{cam(960,440,1.25+u*.05);two(t,'smug','happy',{la:[.3,-.3],lb:[-.2,-.3]})});
const NB=t=>{nst(t,0);x0(YE,-600,900,3200,600);L([[-100,900],[2020,900]],14,INK,0)};
add('d11',talk(NB,'nico','sad',{s:1.6,look:[-.4,.2]}));add('d12',(t,u)=>{cam(960,540,1.06+u*.04);NB(t);one('eli',620,520,1.45,t,{...EB,mood:'happy',mute:1,look:[.6,.3]});const v=ez((u-.3)/.5);at(1300,mix(1200,560,v),1.5,.1+sin(t*2)*.05,()=>hookKey(0,0));hand(1300,mix(1050,410,v),60,C.eli.skin)});
add('d13',talk(NB,'nico','worry',{s:1.7,look:[-.4,.1]}));add('d14',talk(NB,'eli','happy',{...EB,s:1.75,look:[.4,0]}));
add('d15',(t,u)=>{cam(960,540,1.15+u*.07);NB(t);one('nico',860,500,1.65,t,{mood:'sad',mute:1,look:[.3,.7]});at(1330,760,.9,.2,()=>hookKey(0,0));hand(1330,720,60,C.nico.skin)});

// ===== something is wrong =====
add('e1',(t,u)=>{cam(960,540,1.06+u*.04);burst(t,'#1b1240','#2a1c4c');one('eli',960,520,1.6,t,{...EB,mood:'worry',look:[-.3,0]})});
W('e1',.3,(t,u)=>{cam(960,540,1.03+u*.02);lot(t,{x:mix(600,1300,cl(u/2.4)),s:1.2,name:1});dayCard(t,fr('e1',.3),'DAY 158')});W('e1',.68,(t,u)=>{cam(960,540,1.04+u*.03);whiteT(t,{u:9})});
add('e2',talk(hseS,'cust','worry',{s:1.6,f:'ots',w:'eli',look:[-.5,0]}));
add('e3',(t,u)=>{cam(960,560,1.05+u*.02);lot(t,{nb:1});at(960,910,1.35,0,()=>bus(t,{name:1,flat:1}));dayCard(t,A('e3'),'DAY 161');if(u>1.6)big('PSSSS',t,A('e3')+1.6,960,250,150)});
W('e3',.38,(t,u)=>{cam(960,540,1.04+u*.02);whiteT(t,{u:9});dayCard(t,fr('e3',.38),'DAY 164')});W('e3',.68,(t,u)=>{cam(960,540,1.08+u*.05);burst(t,'#3a1424','#4a1c30');D.who('voss',960,500,1.6,{mood:'smug',t,look:[0,.1]});const v=ez(u/.4);at(960,mix(1400,900,v),1,-.03,()=>{R(-260,-130,520,420,8,'#fffbea',12);T('JOBS',0,-60,90,'#c8321f',{st:0});for(let i=0;i<3;i++)x0('#8a87a8',-200,10+i*50,400,14)})});
const VB=t=>lot(t,{x:960,s:1.3,name:1,eve:1});
add('e3a',(t,u)=>{cam(960,540,1.04+u*.03);VB(t);full('voss',mix(-100,760,ez(u/1.8)),1020,.98,{mood:'smug',t,walk:u<1.8?t*6:undefined,look:[.6,0],arms:AC.REST,aw:78})});
add('e3b',(t,u)=>{cam(960,540,1.06+u*.03);VB(t);one('voss',960,490,1.6,t,{mood:'smug',look:[.3,0],g:'palm'})});W('e3b',.58,(t,u)=>{cam(960,540,1.03+u*.02);VB(t);SIX.forEach((k,j)=>D.who(k,200+j*304,640+(j%2)*40,.9,{mood:'worry',t:t+j,look:[0,0]}));big('x2 MONEY',t,fr('e3b',.58)+.3,960,210,190)});
add('e3c',talk(VB,'mov2','flat',{s:1.65,look:[-.4,0]}));add('e3d',talk(VB,'voss','flat',{s:1.7,look:[.4,0]}));add('e3e',talk(VB,'mov2','smug',{s:1.75,look:[-.4,0]}));
add('e3f',(t,u)=>{cam(960,540,1.03+u*.02);VB(t);SIX.forEach((k,j)=>D.who(k,200+j*304,620+(j%2)*40-abs(sin(t*8+j))*12,.9,{mood:'happy',t:t+j,look:[0,0],open:k==='bo'?0:abs(sin(t*8+j))*.6}))});
W('e3f',.42,(t,u)=>{cam(960,540,1.02);burst(t,'#1b1240','#261a54');SIX.forEach((k,j)=>{at(200+j*304,620+(j%2)*40,.9,0,()=>{P('M-200,520 C-200,170 -110,130 0,120 C110,130 200,170 200,520Z','#0d0a20',0);E(0,-20,124,150,'#0d0a20',0);for(const s of[-1,1])E(s*46,0,24,t%2.7<.12?3:18,'#fff',0)})});big('?',t,fr('e3f',.42)+.8,960,210,260,'#ff4a3c',.05)});
W('e3f',.74,(t,u)=>{cam(960,540,1.1+u*.06);VB(t);one('eli',960,510,1.6,t,{...EB,mood:'happy',mute:1,look:[-.6,-.1]})});
add('e4',(t,u)=>{cam(960,540,1.02+u*.02);jobs(t)});W('e4',.42,(t,u)=>{cam(960,540,1.04+u*.03);kitchen(t,.3);one('junie',960,520,1.6,t,{mood:'flat',look:[0,0],g:'count'});big('8 PEOPLE',t,fr('e4',.42)+.2,960,940,140)});
add('e5',talk(t=>kitchen(t,.3),'eli','angry',{...EB,s:1.7,look:[.4,0]}));add('e6',(t,u)=>{cam(960,540,1.2+u*.06);kitchen(t,.45);one('junie',960,500,1.75,t,{mood:'worry',look:[0,0]})});
add('e7',(t,u)=>{cam(960,540,1.1+u*.05);VB(t);one('eli',960,510,1.6,t,{...EB,mood:'worry',mute:1,look:[sin(t*1.6)*.9,0]})});
W('e7',.46,(t,u)=>{cam(960,540,1.03+u*.02);nst(t,0);full('ruth',mix(620,1560,cl(u/3.6)),1010,.9,{mood:'flat',t,walk:t*5.5,stride:80,look:[.7,0],arms:AC.REST,aw:70});pop(t,fr('e7',.46)+.2,420,300,()=>{R(-280,-80,560,160,14,'#fffbea',12);T('THURSDAY',0,4,80,'#c8321f',{st:0})},-.05);if(u>2)big('WHERE?',t,fr('e7',.46)+2,1350,260,150,'#fff')});
add('e8',(t,u)=>{cam(960,mix(820,800,u),1.9);lot(t,{x:960,s:1.2,name:1});full('mov1',960,1010,.95,{mood:'flat',t,look:[0,.8],arms:AC.REST,aw:88});for(const s of[-1,1])at(960+s*62,975,1.25,0,()=>{P('M-60,20 V-20 Q-20,-34 0,-10 L60,4 Q76,14 74,24Z','#fff',8);L([[-10,0],[24,10]],8,'#d9a53a',0);R(-62,18,138,14,6,'#d9a53a',7)});big('$$$',t,A('e8')+.9,960,620,110)});
W('e8',.43,(t,u)=>{cam(960,540,1.08+u*.04);nF(t,.5);const c=u>2.0;one('mov2',960,500,1.6,t,{mood:c?'shock':'worry',mute:1,open:c?0:abs(sin(t*9))*.3,look:c?[0,0]:[-.8,.1]});at(1230,c?720:520,1,.1,()=>R(-36,-96,72,192,20,'#17101f',9));hand(1250,c?760:560,54,C.mov2.skin);if(!c)big('psst psst',t,fr('e8',.43)+.3,1560,300,80,'#fff')});
add('e9',(t,u)=>{cam(960,540,1.08+u*.05);burst(t,...col6(2));D.who('gus',960,500,1.55,{mood:'flat',t,look:[-.5,0]});big('31 YEARS AT VOSS',t,A('e9')+.5,960,930,120,'#fff')});W('e9',.3,(t,u)=>{cam(960,540,1.08+u*.05);burst(t,...col6(3));D.who('nico',860,500,1.55,{mood:'cool',t,look:[.5,0]});at(1400,620,1.2,t*3%6.28,()=>key(0,0,1))});
W('e9',.54,(t,u)=>{cam(960,540,1.06+u*.09);burst(t,...col6(5));D.who('bo',960,500,1.6,{mood:'flat',t,look:[0,0]});if(u>2.4)fill('rgba(20,6,40,.3)')});
add('e10',talk(gN,'eli','worry',{...EB,s:1.65,look:[-.4,.1]}));add('e11',(t,u)=>{cam(960,540,1.06+u*.05);gN(t);one('walt',860,500,1.6,t,{mood:'flat',look:[.4,.5]});L([[1180,1200],[1420,-100]],40,'#e3c78f',11);hand(1248,830,68,C.walt.skin)});
// ===== the theater =====
const TS=(k,o={})=>t=>{house6(t,{n:3,open:1,stage:()=>at(960,674,.8,0,()=>piano({lid:1}))})},TB=TS();
add('f1',(t,u)=>{cam(960,mix(-100,120,ez(u/3)),.72);thea(t,{dawn:1,beam:0});dayCard(t,A('f1'),'DAY 170')});W('f1',.44,(t,u)=>{cam(960,540,1.02+u*.02);TB(t);big('100 YEARS OLD',t,fr('f1',.44)+.3,960,900,130)});
W('f1',.68,(t,u)=>{cam(1500,120,.62);thea(t,{dawn:1,beam:0});crane(t,2300,.1);big('SUNDAY',t,fr('f1',.68)+.5,2500,-500,240,'#ff6a50')});
add('f2',(t,u)=>{cam(960,540,1.06+u*.03);TB(t);one('bell',960,500,1.55,t,{mood:'flat',look:[.2,0]});if(u<2.6)digi('6:00 AM')});W('f2',.36,(t,u)=>{cam(960,600,1.1+u*.04);TB(t);big('900 SEATS',t,fr('f2',.36)+.1,960,960,170)});
W('f2',.56,(t,u)=>{cam(960,480,1.35+u*.05);TB(t)});W('f2',.72,(t,u)=>{cam(960,540,1.06+u*.03);TB(t);one('bell',560,500,1.45,t,{mood:'flat',look:[.5,0]});pop(t,fr('f2',.72)+.4,1380,480,()=>T('$42,000',0,0,165,'#ffe21f'))});
add('f3',(t,u)=>{cam(960,540,1.06+u*.03);TB(t);one('voss',960,490,1.55,t,{mood:'smug',look:[-.4,0]});big('200 PEOPLE',t,A('f3')+2,960,930,150)});
add('f4',talk(TB,'eli','flat',{...EB,s:1.7,look:[.4,0]}));add('f5',(t,u)=>{cam(960,540,1.08+u*.03);TB(t);one('voss',960,490,1.65,t,{mood:'smug',look:[-.4,0]});if(u>1.5)plantN(1560,1040,t,1.5)});
add('f6',talk(TB,'bell','flat',{s:1.6,f:'ots',w:'eli',look:[-.5,0]}));add('f7',talk(TB,'eli','worry',{...EB,s:1.65,mute:1,look:[.4,.2]}));
W('f7',.42,(t,u)=>{cam(960,540,1.04+u*.04);TB(t);D.who('gus',500,560,1.25,{mood:'sad',t,look:[.7,-.3]});D.who('bo',1450,500,1.35,{mood:'sad',t,look:[-.7,-.2]})});
add('f8',talk(TB,'gus','flat',{s:1.65,look:[-.3,.1]}));add('f9',(t,u)=>{cam(960,540,1.12+u*.05);TB(t);one('bell',960,500,1.65,t,{mood:u>1.2?'sad':'shock',mute:1,look:[.3,.2]})});
add('f10',(t,u)=>{cam(960,540,1.08+u*.04);TB(t);one('bell',960,500,1.6,t,{mood:'flat',look:[-.3,0]});if(u>3)big('$0',t,A('f10')+3,1560,300,230,'#ff6a50')});
add('f11',(t,u)=>{cam(960,540,1.1+u*.06);TB(t);fill('rgba(20,6,40,.3)');one('voss',960,490,1.7,t,{mood:'smug',look:[0,0]})});

// ===== the big night =====
const SN2=(t,o={})=>{thea(t,o)},gate=(t,f)=>{X().save();X().translate(960,540);X().scale(.95,.95);X().translate(-960,-420);thea(t,{beam:0});X().restore();if(f)f()};
add('g1',(t,u)=>{cam(960,540,1.03+u*.02);gate(t);SIX.forEach((k,j)=>full(k,180+j*312,1030,.66,{mood:['flat','happy','flat','cool','happy','flat'][j],t:t+j,look:[0,0],arms:AC.REST,aw:['ruth','nico'].includes(k)?68:86,glove:GL}));dayCard(t,A('g1'),'DAY 180');H(t,180,'$3,000')});
W('g1',.44,(t,u)=>{cam(960,540,1.06+u*.03);gate(t);D.who('mom',820,500,1.45,{mood:'happy',t,look:[.2,.3]});at(1330,860,1.3,0,()=>{R(-150,-110,300,210,30,'#8f97a8',13);E(0,-110,150,36,'#d99a2b',11);for(let i=0;i<3;i++)L([[-60+i*60,-160],[-50+i*60+sin(t*3+i)*16,-220],[-64+i*60,-280]],9,'rgba(255,255,255,.6)',0);for(const s of[-1,1])R(s*176-24,-60,48,60,14,'#59606f',10)})});
W('g1',.62,(t,u)=>{cam(960,540,1.05+u*.03);fill(G(0,1080,'#6a3648','#40202e'));R(500,40,920,1200,10,'#d9b98a',15);R(540,80,840,1200,4,'#1d1428',11);R(1290,80,90,1200,4,'#4a2a3a',11);full('dad',900,1060,1.05,{body:'strong',sleeve:'#2f6fd0',mood:'flat',t,look:[-.5,.1],arms:[[-230,330,-210,480],[290,230,385,130,0,258]],aw:86})});
add('g2',(t,u)=>{cam(960,560,1.04+u*.02);house6(t,{n:3,open:1})});
W('g2',.13,(t,u)=>{cam(960,540,1.04+u*.03);burst(t,...col6(1));const n=min(20,floor(u*9));R(300,180,1060,560,10,'#f0ad14',18);for(let i=0;i<n;i++)at(390+(i%7)*146,420+floor(i/7)*150,.72,0,()=>seat(0,0));D.who('mov1',1640,600,1.0,{mood:'happy',t,look:[-.8,0]});T(min(900,floor(u*420))+' SEATS',830,880,120,'#ffe21f')});
W('g2',.32,(t,u)=>{cam(960,540,1.04);BN(t);D.who('ruth',960,450,1.35,{mood:'flat',t,look:[0,.1]});wheel(960,950,sin(t*1.4)*.1);for(const s of[-1,1])hand(960+s*215,930,46,GL);if(u>1.4){at(1560,360,2.6,0,()=>{P('M-16,-40 H16 L40,-16 V16 L16,40 H-16 L-40,16 V-16Z','#d8352a',7);T('STOP',0,2,24,'#fff',{st:0})})}T('TRIP '+min(41,1+floor(u*16)),420,170,110,'#ffe21f')});
W('g2',.58,(t,u)=>{cam(960,540,1.06+u*.03);burst(t,...col6(3));D.who('nico',640,520,1.45,{mood:'cool',t,look:[.6,.2]});at(1380,620,1.2,0,()=>{P('M-90,-40 V-120 C-90,-240 90,-240 90,-120 V-40',0,50);const v=min(1,(u*3)%1*2);P('M-90,-40 V-120 C-90,-240 90,-240 90,-120 V'+(-40-v*50),0,28,'#cfd5e2');R(-140,-50,280,230,24,'#d9a53a',13);E(0,50,28,28,INK,0);L([[0,60],[0,110]],18,INK,0)});T(String(min(11,1+floor(u*6))),1380,250,190,'#fff')});
W('g2',.77,(t,u)=>{cam(960,540,1.04+u*.02);gate(t);const a=mix(200,1100,cl(u/2.6));full('bo',a,1030,.95,{mood:'flat',t,walk:t*7,stride:90,look:[.6,0],arms:[[-250,330,-240,430],[250,330,240,430]],aw:90,glove:GL});for(const s of[-1,1])for(let i=0;i<4;i++)seat(a+s*(300),880-i*104+abs(sin(t*7))*8,.8,s*.05)});
add('g2a',talk(t=>gate(t),'mom','worry',{s:1.6,look:[.4,0]}));add('g2b',talk(t=>gate(t),'eli','flat',{...EB,s:1.65,look:[-.4,0]}));add('g2c',talk(t=>gate(t),'mom','smug',{s:1.7,look:[.4,0]}));
add('g3',(t,u)=>{cam(960,540,1.04+u*.03);house6(t,{n:0,open:1});for(let i=0;i<12;i++)E(150+i*150,860+(i%3)*60,9,9,'#1d0a14',0);digi('4:00')});W('g3',.47,(t,u)=>{cam(960,-420,1.3+u*.05);thea(t,{in:()=>at(960,WT+312,.62,0,()=>piano())})});
W('g3',.74,(t,u)=>{cam(960,540,1.05+u*.03);fill(G(0,1080,'#6a3648','#40202e'));for(let i=0;i<8;i++)R(620-i*26,420+i*90,680+i*52,96,4,i%2?'#8a5a4a':'#9c6a56',9);at(960,690,1.6,0,()=>piano());T('TOO WIDE',960,120,130,'#ff6a50')});
add('g3a',(t,u)=>{cam(960,540,1.03+u*.02);gate(t);full('dad',420,1030,.92,{body:'strong',sleeve:'#2f6fd0',mood:'flat',t,look:[-.8,.1],arms:AC.REST,aw:86});full('walt',1500,1030,.92,{mood:'flat',t,look:[.8,.1],arms:AC.REST,aw:72});});
W('g3a',.4,(t,u)=>{cam(960,540,1.06+u*.05);burst(t,'#1b1240','#2a1c4c');D.who('dad',470,520,1.4,{body:'strong',mood:'sad',t,look:[-.8,.3]});D.who('walt',1450,520,1.4,{mood:'sad',t,look:[.8,.3]});L([[960,-100],[960,1200]],16,'#fff',10);big('9 HOURS',t,fr('g3a',.4)+.6,960,200,140)});
add('g4',talk(t=>gate(t),'gus','flat',{s:1.55,f:'ots',w:'eli',look:[-.5,-.2],g:'point'}));W('g4',.5,(t,u)=>{cam(960,mix(-420,-250,ez(u/1.6)),1.05);thea(t,{in:()=>at(960,WT+312,.62,0,()=>piano())});if(u>.9)arr(960,-395+min(30,(u-.9)*60),960,-120+min(30,(u-.9)*60),'#ffe21f')});
add('g5',(t,u)=>{cam(960,-640,1.5+u*.05);thea(t);rig(t,-312,{p:0,spin:t*2})});W('g5',.28,(t,u)=>{cam(960,540,1.05+u*.04);fill(G(0,1080,'#1d2452','#4a3f7a'));const v=ez(u/1.2);at(960,540,1.3,0,()=>{L([[-900,0],[900,0]],70,'#e3c78f',12);if(v>.3)knot(t,1-v)});for(const s of[-1,1]){L([[960+s*900,1200],[960+s*(420-v*60),640]],130,OR,13);hand(960+s*(400-v*60),600,92,GL)}});
W('g5',.48,(t,u)=>{cam(960,540,1.04+u*.02);fill(G(0,1080,'#1d2452','#4a3f7a'));at(960,300,.9,0,()=>knot(t,0));const k=min(5,floor(u/.26));SIX.forEach((w,i)=>D.who(w,200+i*304,800,.72,{mood:i===k?'flat':'flat',t:t+i,look:[(2.5-i)*.25,-.8]}));for(let i=0;i<=k;i++)pop(t,fr('g5',.48)+i*.26,200+i*304,540,()=>L([[-34,0],[-8,30],[44,-40]],22,green,9))});
W('g5',.68,(t,u)=>{cam(960,540,1.07+u*.04);gate(t);one('eli',960,510,1.55,t,{...EB,mood:'flat',look:[0,-.6]})});
add('g6',(t,u)=>{cam(960,540,1.2+u*.06);gN2(t);one('eli',960,500,1.75,t,{...EB,mood:'flat',look:[0,-.7]})});
const YG=t=>mix(-280,-110,cl((t-A('g7'))/(B('g7')-A('g7'))));
add('g7',(t,u)=>{cam(1500,60,.6+u*.01);street6(t,{y:YG(t),spin:-t,sw:sin(t*1.5)*.02});if(u>1.1)screen(()=>T(u<2?'40 FT':'35 FT',1600,150,130,'#ffe21f'))});W('g7',.62,(t,u)=>{cam(960,40,.92+u*.03);street6(t,{y:YG(t),spin:-t,sw:sin(t*1.5)*.03})});
add('g8',(t,u)=>{cam(960,660,1.8+u*.05);street6(t,{y:-110,sw:sin(t*1.5)*.03});clipb(835,845,.36);digi('4:48')});
add('g9',(t,u)=>{cam(900,620,1.5+u*.04);street6(t,{y:-110,sw:sin(t*1.5)*.03,jun:{look:[.1,.9]},eli:{look:[0,-.8]}});clipb(835,845,.36)});
W('g9',.72,(t,u)=>{shake(t,fr('g9',.72)+.3,.7,26);cam(1700,640,1.5);const j=u>.3?sin((u-.3)*34)*46*max(0,1-(u-.3)*1.1):0;X().translate(0,j*.3);street6(t,{y:-110+abs(j),slide:u>.3?40:0,m:u>.3?'shock':'strain'})});
add('g10',(t,u)=>{shake(t,A('g10')-.05,.8,20);cam(960,540,1.25+ez(u/.5)*.25);burst(t,'#c8321f','#d8432c',960,540);D.who('bo',960,420,1.25,{mood:'shock',t,look:[-.5,.1],open:max(.15,say('bo',t))});if(u>.16)big('MOVE!',t,A('g10')+.02,960,790,190)});
add('g11',(t,u)=>{cam(960,540,1.0+u*.03);burst(t,'#1b1240','#2a1c4c');SIX.filter(k=>k!=='bo').forEach((k,j)=>D.who(k,200+j*380,620,.8,{mood:'shock',t:t+j,look:[(2-j)*.4,-.2]}));big('9 YEARS',t,A('g11')+.15,960,180,200)});
add('g12',(t,u)=>{const v=ez((u-.9)/.8);cam(960,620,1.15+u*.03);street6(t,{y:mix(-100,20,cl(u/2.6)),eli:0,jun:0,m:'shock',slide:60});const a=mix(960,420,v),y=975-sin(cl((u-.9)/.8)*PI)*190;full('junie',a-130,y,.46,{mood:'shock',t,look:[.5,-.8],rot:-v*.9,arms:[[-190,120,-230,-60],[190,120,230,-60]],aw:64});full('eli',a,y,.62,{...EB,mood:'strain',t,rot:-v*1.0,look:[-.5,.1],walk:u<1?undefined:t*14,arms:[[-230,260,-250,330],[200,240,-120,330]],aw:74})});
add('g13',(t,u)=>{cam(960,540,1.15+u*.08);fill(G(0,1080,'#1d2452','#4a3f7a'));at(960,540,1.3,sin(t*50)*.008,()=>knot(t,ez(u/1.0)))});
W('g13',.17,(t,u)=>{cam(960,540,1.1);fill(G(0,1080,'#3a1424','#7a2a30'));const o=(t*2600)%80;L([[-100,540],[2050,540]],120,'#e3c78f',14);for(let i=-1;i<28;i++)L([[i*80-o,490],[i*80-o+46,590]],11,'#b8975a',0);for(const a of[500,1000,1500]){hand(a+sin(t*60+a)*5,540,120,GL);for(let i=0;i<4;i++){const q=(t*3+i*.27+a)%1;E(a-60+i*40+q*30,430-q*260,24*(1-q)+10,24*(1-q)+10,`rgba(255,240,220,${.7*(1-q)})`,0)}}});
W('g13',.5,(t,u)=>{const d=B('g13')-fr('g13',.5),v=cl(u/d);shake(t,fr('g13',.5),3,10);cam(mix(1750,1500,v),mix(200,420,v),mix(.68,.8,v));street6(t,{y:mix(75,620,v*v*.4+v*.6),slide:60+v*170,eli:0,jun:0,m:'shock',sw:sin(t*6)*.06});const n=u>d-.55?'10':u>d-1.05?'20':u>d-1.7?'30':'';if(n)screen(()=>T(n+' FT',1560,190,210,'#ff6a50'))});
const LW=(t,o)=>{street6(t,{slide:230,eli:0,jun:0,end:3700,y:660,...o});puller(t,'walt',3130,{mood:'strain',glove:0,...(o.walt||{})});if(o.dad)puller(t,'dad',o.dx||3390,{body:'strong',sleeve:'#2f6fd0',glove:0,mood:'strain',aw:84,...o.dad})};
add('g14',(t,u)=>{shake(t,A('g14')-.05,.35,20);cam(1000,620,1.25);LW(t,{sw:sin(t*3)*.05*max(0,1-u*.5)});full('junie',330,975,.46,{mood:'shock',t,look:[.7,-.2],arms:AC.REST,aw:64});full('eli',470,975,.62,{...EB,mood:'shock',t,look:[.8,-.2],arms:AC.REST,aw:74})});
add('g15',(t,u)=>{const v=ez((u-.1)/1.9);cam(mix(1500,3060,v),mix(600,640,v),mix(1.1,1.55,v));LW(t,{})});W('g15',.72,(t,u)=>{cam(3130,600,2.3+u*.05);LW(t,{})});
add('g16',(t,u)=>{cam(960,540,1.1+u*.05);burst(t,'#1b1240','#2a1c4c');D.who('walt',960,470,1.45,{mood:'strain',t,sweat:1,look:[-.5,.1]});const q=sin(t*28)*5;L([[-100,900+q],[2050,900+q]],50,'#e3c78f',12);for(const a of[700,1180])hand(a+q,900+q,78,C.walt.skin);if(u<2.6)big('11 YEARS',t,A('g16')+.5,960,130,130)});
W('g16',.42,(t,u)=>{cam(960,540,1.15+u*.04);fill(G(0,1080,'#27305e','#4a3f7a'));const q=sin(t*30)*9;L([[-100,540+q],[2050,540+q]],110,'#e3c78f',14);for(const a of[680,1260]){L([[a-40,1200],[a,620+q]],150,'#8b91a0',14);hand(a,540+q,130,C.walt.skin)}});
W('g16',.6,(t,u)=>{cam(3100-u*26,880,2.5);LW(t,{walt:{lean:.28}});for(let i=0;i<5;i++)E(3010-i*26,950-i*4,20+i*3,10+i*2,`rgba(200,200,230,${.5-i*.08})`,0)});W('g16',.8,(t,u)=>{cam(960,540,1.3+u*.07);burst(t,'#c8622b','#d8733a');D.who('walt',960,490,1.65,{mood:'strain',t,sweat:1,look:[-.5,0]})});
add('g17',(t,u)=>{cam(3060-u*18,640,1.55);LW(t,{walt:{lean:.24+sin(t*20)*.01}})});W('g17',.5,(t,u)=>{shake(t,fr('g17',.5)+.45,.4,16);cam(960,540,1.15+u*.05);fill(G(0,1080,'#1d2452','#4a3f7a'));L([[-100,540],[2050,540]],110,'#e3c78f',14);L([[300,1200],[420,620]],150,'#8b91a0',14);hand(420,540,130,C.walt.skin);const v=ez((u-.1)/.4);for(const a of[1060,1480]){L([[a+420,1300],[a+(1-v)*500,620+(1-v)*300]],160,'#2f6fd0',14);hand(a+(1-v)*500,540+(1-v)*300,130,C.dad.skin)}});
add('g18',(t,u)=>{cam(3340,600,2.2+u*.1);LW(t,{dad:{}})});
add('g19',(t,u)=>{cam(960,540,1.1+u*.06);burst(t,'#27517a','#2f5f8d');L([[-100,930],[2050,930]],50,'#e3c78f',12);one('dad',1330,500,1.45,t,{body:'strong',mood:'strain',sweat:1,look:[-.8,0]});D.who('walt',540,520,1.4,{mood:'strain',t,sweat:1,look:[.4,0]});for(const a of[1180,1560])hand(a,930,74,C.dad.skin);for(const a of[400,720])hand(a,930,74,C.walt.skin)});
add('g20',(t,u)=>{cam(mix(960,900,ez(u/1)),530,1.1+ez(u/1.5)*.06);burst(t,'#c8622b','#d8733a');L([[-100,930],[2050,930]],50,'#e3c78f',12);D.who('dad',1330,500,1.45,{body:'strong',mood:'sad',t,sweat:1,look:[-.8,0]});one('walt',540,520,1.4,t,{mood:u>.8?'happy':'worry',sweat:1,look:[.8,0]});for(const a of[1180,1560])hand(a,930,74,C.dad.skin);for(const a of[400,720])hand(a,930,74,C.walt.skin)});
add('g21',(t,u)=>{const d=B('g21')-A('g21');cam(2100,300,.6);LW(t,{y:mix(660,898,cl(u/d)),spin:-t*.5,dad:{}})});W('g21',.6,(t,u)=>{const d=B('g21')-fr('g21',.6);cam(960,760,1.9);LW(t,{y:mix(800,898,ez(u/(d-.5))),dad:{}});if(u>d-.5)for(const s of[-1,1])for(let i=0;i<3;i++)E(960+s*(240+i*40+(u-d+.5)*60),900-i*8,18,9,'rgba(255,255,255,.5)',0)});
const LD=(t,o={})=>LW(t,{y:898,dad:{mood:'happy',lean:.05,look:[-.3,0],...(o.dad||{})},walt:{mood:'happy',lean:.05,...(o.walt||{})},m:'happy',lean:.05,...o.o});
add('g22',(t,u)=>{cam(3130,600,2.0+u*.04);LD(t,{walt:{mood:'shock',look:[-.7,0]}})});
add('g23',(t,u)=>{cam(960,540,1.1+u*.04);burst(t,'#1b1240','#2a1c4c');one('eli',960,510,1.6,t,{...EB,mood:'shock',mute:1,look:[.2,0]});digi('4:59')});W('g23',.15,(t,u)=>{cam(960,540,1.05+u*.04);gymFront(t,{night:1});digi('4:59')});
W('g23',.42,(t,u)=>{cam(3130,620,1.5+u*.03);LD(t)});W('g23',.57,(t,u)=>{cam(960,540,1.03+u*.02);gymFront(t,{night:1});runP('eli',mix(-120,820,cl(u/2)),1010,.9,t,{...EB,mood:'strain'});digi('4:59')});
W('g23',.77,(t,u)=>{cam(960,540,1.1+u*.05);fill('#33424f');R(300,-100,1400,1400,0,'#3f5260',14);R(880,420,200,330,24,'#d9a53a',14);E(980,540,34,34,INK,0);P('M960,550 H1000 L1016,660 H944Z',INK,0);const v=ez(u/.6),q=ez((u-.8)/.4);at(mix(1400,980,v),mix(760,545,v),1.25,-q*1.1,()=>{at(0,185,1,PI,()=>key(0,0,1));hand(30,285,62,C.eli.skin)})});
add('g24',(t,u)=>{cam(960,540,1.06+u*.03);gymFront(t,{night:1});X().save();x0('#ffd98a',826,476,268,398);X().restore();one('eli',960,540,1.35,t,{...EB,mood:'happy',sweat:1,look:[-.2,0]});digi(u>1.2?'4:59:57':'4:59')});
add('g25',(t,u)=>{cam(3130,590,2.2+u*.06);LD(t,{walt:{mood:'happy',look:[-.5,0]}})});

// ===== morning =====
add('h1',(t,u)=>{cam(1500,120,.62);thea(t,{dawn:1});crane(t,2500,.03);at(960,900,.8,0,()=>piano());digi('6:00')});W('h1',.45,(t,u)=>{cam(960,540,1.06+u*.04);fill(G(0,1080,'#ffb48a','#ffe0a8'));at(1500,520,1.5,sin(t*1.2)*.05,()=>{L([[0,-900],[0,-90]],14,'#59606f',6);E(0,0,150,150,'#3b4254',14);P('M-90,-60 Q-50,-104 10,-112',0,16,'#7a8298')});D.who('bell',640,520,1.45,{mood:'worry',t,look:[.2,.4]})});
const DW=t=>{X().save();X().translate(960,540);X().scale(.95,.95);X().translate(-960,-420);thea(t,{dawn:1});X().restore()};
add('h2',talk(DW,'bell','worry',{s:1.65,look:[-.3,.3]}));
const atP=(t,o={})=>{DW(t);at(1180,1030,1.25,0,()=>piano({lid:1}));const b=sin(t*9)*12,sl=D.SL.bo,c=X();for(const q of[-1,1])L([[540+q*90,930],[540+q*120,1040]],22,'#4b2f1f',9);R(400,900,280,44,18,'#7a2f3a',11);L([[440,900],[640,905],[650,1010]],78,'#39405e',10);R(610,1006,120,42,20,'#e84b3c',8);L([[520,905],[735,905],[745,1010]],78,'#39405e',10);R(705,1006,120,42,20,'#e84b3c',8);c.save();c.beginPath();c.rect(0,-200,1100,1095);c.clip();D.who('bo',540,490,.95,{mood:o.m||'flat',t,look:[.7,.4]});c.restore();L([[300,895],[780,895]],9,INK,0);L([[310,720],[390,905],[850,770+b]],80,sl,10);D.hand(860,765+b,38,C.bo.skin);L([[775,690],[850,840],[930,765-b]],80,sl,10);D.hand(935,758-b,38,C.bo.skin)};
add('h3',(t,u)=>{cam(960,540,1.03+u*.03);DW(t);at(1120,1030,1.25,0,()=>piano({lid:1}));full('bo',mix(100,560,ez((u-1)/1.5)),1040,1.0,{mood:'sad',t,walk:u>1&&u<2.5?t*6:undefined,stride:70,look:[.7,.3],arms:AC.REST,aw:90})});
add('h4',(t,u)=>{cam(960,560,1.03+u*.02);house6(t,{n:3,open:1,stage:()=>at(960,674,.8,0,()=>piano({lid:1}))});x0('rgba(60,20,50,.28)',-600,-600,3200,2400);D.CREW.on=0;D.who('boy',960,820,.72,{mood:'happy',t,look:[0,-.7]});D.CREW.on=1;R(820,980,280,260,26,'#c23a55',12)});
W('h4',.62,(t,u)=>{cam(960,120,.72);thea(t,{off:1,beam:0});fill('rgba(10,8,40,.25)');big('CLOSED',t,fr('h4',.62)+.9,960,-60,230,'#ff6a50')});
const MU=B('h4')+.15;addAt(MU,'h4',(t,u)=>{cam(960,560,1.04+u*.04);keys(t,C.bo.skin)});addAt(MU+1.7,'h4',(t,u)=>{cam(960,540,1.05+u*.04);DW(t);D.who('bo',960,490,1.6,{mood:'happy',t,look:[0,.6],blink:u>.5?1:0});notes(t,1300,700,4,400)});
addAt(MU+3.3,'h4',(t,u)=>{cam(960,540,1.04+u*.03);DW(t);['mov1','ruth','bell','nico','gus'].forEach((k,j)=>D.who(k,200+j*380,560+(j%2)*40,1.0,{mood:j===2?'sad':'happy',t:t+j,look:[(2-j)*.3,.1]}));E(960-50,640+((t*80)%120),11,16,'#8fe0ff',6)});addAt(MU+5,'h4',(t,u)=>{cam(960,540,1.0+u*.02);atP(t,{m:'happy',pl:1});notes(t,1000,500,6,700)});
add('h5',(t,u)=>{cam(960,540,1.1+u*.04);DW(t);D.who('bo',1400,480,1.4,{mood:'flat',t,look:[-.7,.3]});one('mov2',520,520,1.4,t,{mood:'sad',look:[.7,.2]});at(1000,770,.75,-.1,()=>pickle())});
add('h6',(t,u)=>{cam(960,540,1.05+u*.03);DW(t);D.who('bell',520,520,1.4,{mood:'happy',t,look:[.7,-.1]});D.who('bo',1380,480,1.45,{mood:'shock',t,look:[-.6,.2]})});W('h6',.42,(t,u)=>{cam(960,540,1.03+u*.02);gym(t,{nobench:1});at(1180,1000,1.35,0,()=>piano({lid:0}));});W('h6',.68,(t,u)=>{cam(420,480,2.0+u*.06);gym(t,{nobench:1})});
add('h7',(t,u)=>{cam(960,540,1.12+u*.05);gym(t,{nobench:1});one('walt',960,500,1.65,t,{mood:'flat',look:[.4,.1],g:'count'})});
add('h8',(t,u)=>{cam(960,540,1.04+u*.02);kitchen(t,.15);one('junie',560,540,1.4,t,{mood:'cool',look:[.5,0]});const n=u<1.9?42000:45000;money(t,A('h8')+.2,1390,760,20,.78);pop(t,A('h8')+.2,1390,420,()=>T('$'+n.toLocaleString('en-US'),0,0,160,'#ffe21f'));if(u>1.9&&u<3.4)pop(t,A('h8')+1.9,1390,250,()=>T('+ $3,000',0,0,100,green));H(t,181,'$45,000')});
W('h8',.8,(t,u)=>{cam(960,540,1.06+u*.04);burst(t,'#1f6f5a','#268068');pop(t,fr('h8',.8),440,540,()=>T('$12',0,0,210,'#fff'));arr(660,540,830,540,'#ffe21f');pop(t,fr('h8',.8)+.3,1370,540,()=>T('$45,000',0,0,175,'#ffe21f'))});
const TEN=['walt','ruth','mov1','dad','bo','mom','gus','nico','mov2'],din=(t,o={})=>{kitchen(t,.12);['walt','dad','bo','mom','mov2'].forEach((k,i)=>D.who(k,200+i*385,360+(k==='bo'?-30:0),.8,{body:k==='dad'?'strong':undefined,mood:o.m||'happy',t:t+i*.7,look:[(2-i)*.3,.2],open:o.l&&k!=='bo'?abs(sin(t*7+i*2))*.6:0}));['ruth','mov1','nico','gus'].forEach((k,i)=>D.who(k,390+i*385,570,.82,{mood:o.m||'happy',t:t+i*.9,look:[(1.5-i)*.4,-.1],open:o.l?abs(sin(t*8+i*3))*.6:0}));table();for(let i=0;i<5;i++)at(230+i*370,900,.9,0,()=>{E(0,0,112,26,'#fff',8);i%2?at(0,-36,.34,0,()=>sandwich()):at(0,-26,.5,0,()=>pickle())})};
add('h9',(t,u)=>{cam(960,540,1.02+u*.02);din(t,{l:1})});W('h9',.62,(t,u)=>{cam(960,540,1.1+u*.05);kitchen(t,.12);one('eli',960,510,1.55,t,{...EB,mood:'happy',mute:1,look:[-.5,0]})});
add('h10',(t,u)=>{cam(960,540,1.05+u*.03);hall(t);D.who('eli',1260,430,1.35,{...EB,mood:u>1.2?'worry':'happy',t,look:[-.6,.5]});D.who('junie',600,620,1.2,{mood:'worry',t,look:[.6,-.5]})});W('h10',.7,(t,u)=>{cam(960,540,1.1+u*.05);hall(t);D.who('junie',960,500,1.5,{mood:'worry',t,look:[0,.1]});L([[300,1000],[700,930],[1200,940],[1640,1010]],60,'#e3c78f',12);for(const a of[720,1200])hand(a,930,62,C.junie.skin)});
add('h11',(t,u)=>{cam(960,540,1.04+u*.03);burst(t,'#39456e','#424f7c');one('junie',520,540,1.35,t,{mood:'flat',look:[.6,.1]});ropeEnd(1360,460,1,1.2);if(u>.5)pop(t,A('h11')+.6,1360,930,()=>{R(-210,-54,420,108,16,INK,0);T('BROKEN',0,2,80,'#fff',{st:0})})});add('h12',talk(hall,'eli','flat',{...EB,s:1.7,look:[-.4,.3]}));
add('h13',(t,u)=>{cam(960,540,1.15+u*.1);burst(t,'#3a1424','#4a1c30');ropeEnd(960,400,0,1.5)});add('h14',(t,u)=>{cam(960,540,1.06+u*.04);burst(t,'#3a1424','#4a1c30');ropeEnd(560,460,1,1.1);ropeEnd(1360,460,0,1.1);['BROKEN','UNTIED'].forEach((s,i)=>pop(t,A('h14')+.1+i*1.1,560+i*800,930,()=>{R(-220,-60,440,120,16,i?'#c8321f':INK,0);T(s,0,2,86,'#fff',{st:0})}))});
W('h14',.56,(t,u)=>{cam(960,540,1.15+u*.08);hall(t);one('eli',960,500,1.7,t,{...EB,mood:'shock',mute:1,look:[0,.3]})});
add('h15',(t,u)=>{cam(mix(700,1220,ez(u/5.5)),500,1.3);din(t,{l:1});x0('#2f6076',-900,-600,700,2400)});W('h15',.82,(t,u)=>{cam(960,540,1.0);din(t,{l:1});fill(`rgba(16,8,40,${.5*cl(u/.8)})`)});
add('h16',(t,u)=>{cam(960,545,.98+u*.015);fill('#17101f');six(t,{m:'happy'});if(u>1.2)fill(`rgba(60,6,20,${.35*cl((u-1.2)/.5)})`)});W('h16',.55,(t,u)=>{cam(960,540,1.1+u*.08);fill(G(0,1080,'#1d1230','#4a1c30'));L([[-100,540],[2050,540]],90,'#e3c78f',13);const v=ez((u-.7)/.3);for(let i=0;i<6;i++)hand(260+i*280+(i===3?0:sin(t*20+i)*3),540-(i===3?v*170:0),84,GL);});
const VO=t=>{off(t);x0('rgba(20,10,60,.5)',-600,-600,3200,2400);fill(RG(960,420,700,'rgba(255,220,140,.3)','rgba(255,220,140,0)'))};
const listP=(a,b,s=1)=>at(a,b,s,-.06,()=>{R(-150,-190,300,380,6,'#fffbea',11);T('JOBS',0,-120,72,'#c8321f',{st:0});for(let i=0;i<4;i++)x0('#8a87a8',-110,-60+i*52,220,14)});
add('h17',(t,u)=>{cam(960,540,1.05+u*.04);VO(t);one('voss',960,450,1.45,t,{mood:'smug',look:[.6,.2]});const v=ez((u-.3)/.9);const a=mix(2200,1420,v);listP(a-150,640);L([[a+700,1000],[a+360,780],[a+30,700]],130,OR,14);hand(a,690,88,GL)});
add('h18',(t,u)=>{cam(960,540,1.15+u*.1);VO(t);one('voss',960,470,1.7,t,{mood:'smug',look:[0,0]});listP(420,860,.9)});

// ===== next time =====
add('n1',(t,u)=>{cam(960,540,1.05+u*.03);nF(t,.5);at(960,620,1.3,0,()=>{R(-300,-200,600,360,16,'#59647d',15);R(-260,-160,520,280,8,'#17101f',10);L([[-60,20],[60,20]],6,'#59647d',0)});T('EMPTY',960,620,110,'#ff6a50');label('NEXT TIME',t,A('n1'))},.25);
W('n1',.42,(t,u)=>{cam(960,540,1.04+u*.03);lot(t,{nb:1,eve:1});for(const a of[520,1400])L([[a,900],[a-190,1080]],12,'#3b3f50',0);X().setLineDash([40,30]);R(320,330,1300,560,40,0,10,'#fff');X().setLineDash([]);T('BUS?',960,620,190,'#fff');label('NEXT TIME',t,0)});
W('n1',.7,(t,u)=>{cam(960,545,.98+u*.02);fill('#17101f');six(t,{m:'worry',nm:0,y:345});big('?',t,fr('n1',.7)+.2,960,540,480,'#ff4a3c',.05);label('NEXT TIME',t,0)});
const E0=B('n2')+.7;
add('n2',(t,u)=>{if(t<E0){cam(960,540,1.06+u*.05);blueB(t,'#1f6f5a','#268068');one('junie',900,540,1.6,t,{mood:'flat',look:[0,0]});clipb(1400,720,1.2);hand(1290,800,54,C.junie.skin)}
 else{const w=t-E0;burst(t,'#1b1240','#261a54',960,420);cam(960,540,1);T('WHO IS IT?',960,150,150,'#ffe21f');SIX.forEach((k,j)=>D.who(k,710+(j%3)*250,430+floor(j/3)*350,.46,{mood:'flat',t:t+j}));for(const [a,s] of[[290,'NEXT EPISODE'],[1630,'EPISODE 5']]){R(a-250,390,500,290,18,'rgba(255,255,255,.08)',10,'#ffe21f');T(s,a,740,44,'#fff')}if(w<.3)fill(`rgba(10,5,20,${1-w/.3})`);const f=ez((t-cues.total+.6)/.5);if(f)fill(`rgba(10,5,20,${f})`)}});

const ST=N.map(s=>s[0]);ST.forEach((s,i)=>{if(i&&s<=ST[i-1])throw Error('shot order '+i+' '+s+' '+ST[i-1])});
function frame(c,t){Lb.setX(c);setCrew(t<A('a1')-.2||t>=A('c21')-.14);c.save();let i=0;while(i+1<ST.length&&t>=ST[i+1])i++;N[i][1](t,t-ST[i]);c.restore();c.globalAlpha=1;c.filter='none';c.save();vig(.42);c.restore()}
module.exports={frame,ST,total:cues.total,createCanvas:D.createCanvas,Q,EV:{TI,MU}};
