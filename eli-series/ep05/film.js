// Episode 5, every shot. frame(ctx,t) draws the picture at time t.
const Lb=require('../ep02/lib.js'),S2=require('../ep02/sets.js'),S=require('../ep03/sets.js'),K=require('../ep04/sets.js'),V=require('./sets.js');
const {D,AC,cues,Q,A,B,cl,ez,back,mix,rnd,say,cam,G,RG,fill,pop,vig,screen,shake,dust,hud,label,burst,kitchen,table,egg,night,door,letter,X,barbell,bucket,gym,clockF,gymFront,key,phone,sandwich,desk,x0,hall,gymN,dayCard,dip,house,living,bill,stairBG,fridge}=Lb;
const {INK,P,E,R,L,T,at,hand,C}=D,{sin,cos,PI,min,max,abs,floor}=Math;
const {hang,pulley}=S2,{ice,cone,notes,oldChair,offChair,frog,mark,goose,radio,tableS,dumpster,bag,boxB,inside,alley,gTruck,shaft,carved,stage,heads,lady,shop,lampS,porch,room,clockD,clip,dog}=S;
const {fw,grip,hill,rider,court,side,sy,SX0,SN,SW,SH,car,clerk,bank,cheque,hotel,matt,corridor,tub,front,porchD,bare,ring,wad,note1,snow,bubble}=K;
const N=[];let CUR='o1';const add=(id,f,d=.14)=>N.push([A(id)-d,(t,u)=>{CUR=id;f(t,u)}]),addAt=(s,id,f)=>N.push([s,(t,u)=>{CUR=id;f(t,u)}]);
// hanging arms start at the outer edge of the jacket, so the FRANK badge stays visible
const full=(k,px,py,s,o={})=>{const sh={big:216,strong:264}[o.body];if(sh&&o.arms)o={...o,aw:sh>250?70:o.aw,arms:o.arms.map(a=>{const w=a[0]<0?-1:1;return a[1]>=300&&a[3]>=420&&abs(a[0])<260?[w*(sh+12),330,w*(sh-6),468,0,w*sh]:a})};D.full(k,px,py,s,o)};
// one person; o.g = gesture while the shot's line is spoken
const one=(k,px,py,s,t,o={})=>{const q={t,open:o.mute?0:say(k,t),...o};if(o.g)gest(k,px,py,s,q,o.g,t);else D.who(k,px,py,s,q)};
// a close shot draws only the arm that moves: a hanging arm would lie over the chest and the name badge
const gest=(k,px,py,s,q,g,t)=>{const v=ez((t-A(CUR)+.15)/.28),y=py+606*s,sh=q.body==='strong'?225:0;const arms=AC.G[g].map((p,i)=>{const r=AC.REST[i];if(p===r)return 0;const e=r.map((c,j)=>mix(c,p[j],v)+(j>1&&g!=='cross'?(j===3?-1:.4)*((q.open||0)*26+sin(t*5.2+i)*7)*v:0));if(sh&&abs(p[0])>200){e[0]+=i?60:-60;e[2]+=i?60:-60}return sh?[...e,0,i?sh:-sh]:e}).filter(Boolean);
 full(k,px,y,s,{...q,arms,aw:D.C[k].body?90:['big','iron','vu','gray','strong'].includes(q.body)?74:62})};
// conversation shot. o.f: 'ots' over the listener's shoulder, 'two' both people; o.w: listener
const talk=(bg,k,mood,o={})=>(t,u)=>{const a=A(CUR),b=B(CUR),lk=typeof o.look==='function'?o.look(t,u):o.look||[0,0],sd=o.sd||(lk[0]>0?1:-1),m=typeof mood==='function'?mood(t,u):mood;const pz=o.p!==undefined?ez((t-a-o.p)/.16)*.14:0;
 cam(960+sin(t*.9)*5,540+cos(t*.7)*4,1.03+u*(o.z||.03)+pz,o.r||0);if(o.f==='ots')at(-sd*170,-20,1.12,0,()=>bg(t));else bg(t);if(o.pre)o.pre(t,u);
 const q={mood:m,look:lk,tilt:(o.tilt||0)+say(k,t)*.03*sd,body:o.body,sweat:o.sweat,mute:o.mute,sleeve:o.body==='strong'?'#2f6fd0':undefined,g:o.g};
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
const {statue,pigeon,plantN,office,deskV,hqOut,wall,st,SLP,aqua,cake,washer,books,bookC,roof,xray,hosp,elev,prop,paper,mug,sofa}=V;
const U={body:'vu'},GR={body:'gray'},GW={body:'gown'},gN=t=>gym(t,{night:1,nobench:1,dk:.12}),nF=(t,d=.4)=>{bare(t,{d});fill(RG(960,760,820,'rgba(255,214,130,.34)','rgba(255,214,130,0)'))},pD=t=>porchD(t);
const H=(t,d,c='$0')=>hud(t,{day:'DAY '+d,cash:c}),tr=a=>1040-floor((a-120)/140)*76; // tread height at a
const off=t=>office(t),offW=t=>office(t,{p2:1}),stB=n=>t=>st(t,n),wallB=t=>{X().translate(-((t*16)%460),0);wall(t)};
const ok=(s,c,t,t0,a,b)=>pop(t,t0,a,b,()=>{R(-60-s.length*24,-56,120+s.length*48,112,18,c,11);T(s,0,3,70,'#fff',{st:0})},-.05);
const lamp5=()=>{L([[0,-16],[0,-190]],18,'#c9cfd8',7);R(-62,-24,124,26,12,'#59647d',9);P('M-52,-290 H52 L96,-160 H-96Z','#ffd05a',11);fill(RG(0,-190,230,'rgba(255,235,150,.35)','rgba(255,235,150,0)'),-230,-420,460,460)};
const drops=(t,d,j)=>screen(()=>{R(1332,44,540,78,18,'#17101f',0);T('JOBS '+j,1445,85,40,'#fff',{st:0});T('DROPS 0',1700,85,40,green,{st:0})});
const jacketC=()=>{P('M-90,-180 C-190,-160 -230,-100 -240,-20 L-250,240 H-150 L-140,40 L-150,300 H150 L140,40 L150,240 H250 L240,-20 C230,-100 190,-160 90,-180 L0,-90Z','#f7f4ec',13);L([[0,-90],[0,296]],7,'#d9d2c2',0);T('VOSS',0,90,110,'#d99a1e',{st:0})};
// loading yard of the company
const yard=(t,o={})=>{fill(G(0,860,'#9fd4f0','#eef4f8'));R(-200,120,2400,700,0,'#e6ebf4',12);for(let i=0;i<4;i++){R(40+i*480,330,390,500,6,'#b9c4d8',11);for(let k=1;k<5;k++)L([[46+i*480,330+k*96],[424+i*480,330+k*96]],6,'#98a5bf',0)}T('VOSS MOVERS',960,225,110,'#d99a1e',{st:0});x0('#8a90a0',-600,830,3200,900);x0('#a4abbd',-600,830,3200,14);if(!o.nt)at(o.tx||1480,830,1.25,0,()=>truck('VOSS','#f7f4ec','#e2dccb','#d99a1e'))};
const three=(t,y,s,m,o={})=>['mov1','gus','mov2'].forEach((k,i)=>D.who(k,(o.x0||480)+i*(o.dx||480),y+(i%2)*26,s,{mood:typeof m==='function'?m(k):m,t:t+i,look:o.look||[0,0],open:say(k,t)}));
const dolly=()=>{R(-230,-26,460,34,10,'#a8683c',11);for(const a of[-170,170])E(a,30,30,30,'#2b2438',9)};
// Eli pinned on the stairs below the statue; head end points down the steps
const RT=-2.07,pinned=(t,o={})=>{st(t,o.n===undefined?11:o.n,{nx:1560,ny:900,dk:0});const q=sin(t*23)*(o.q===undefined?3:o.q),sx=540+q,sy=(o.gap||385)+q*.5,s=.86;
 at(sx+665*s*.878,sy-665*s*.477,s,RT,()=>statue({open:o.op||0}));
 full('eli',660,612+606*.82,.82,{body:o.body||'gray',mood:o.mood||'strain',t,rot:RT+.12,sweat:1,look:o.look||[.5,-.3],open:o.mute?0:say('eli',t),arms:[[190,250,330,200,0,110],[220,400,330,390,0,150]],aw:72})};
const face2=(t,u,o={})=>{cam(600,500,(o.z||1.7)+u*.04,o.r===undefined?.5:o.r);pinned(t,o)};
// pulling the statue up. p: 0..1 inside one pull
const climb=(t,u,o={})=>{const ph=(t*1.1)%1,pull=ph<.6?ez(ph/.6):1,sl=o.hold?0:pull*40-20;cam(o.cx||930,o.cy||500,(o.z||.98)+u*.015);st(t,o.n,{nx:130,ny:250});
 const ax=560+sl,ay=1040-(ax-120)*.543-34;L([[ax+70,ay-330],[1660,70]],13,'#e3c78f',5);const hx=1235,hy=tr(1235),s=.62,by=hy-606*s,k=mix(50,300,o.hold?.6:pull);
 at(ax,ay+34,1,SLP,dolly);at(ax,ay,.78,-.16+sin(t*5)*.008,()=>statue({open:say('sta',t)}));
 pulley(1680,60,64,-t*3);full('eli',hx,hy,s,{body:o.body||'vu',mood:o.mood||'strain',t,sweat:1,look:o.look||[.4,-.5],tilt:.05,open:say('eli',t)*(o.sp?1:0),arms:[[230,mix(200,340,pull),190,k,0,60],[240,mix(140,330,pull),165,k-70]],aw:74});L([[1630,90],[hx+165*s,by+(k-70)*s],[hx+60*s,by+300],[hx+150,hy-20]].slice(0,2),13,'#e3c78f',5);hand(hx+165*s,by+(k-70)*s,25,C.eli.skin);hand(hx+190*s,by+k*s,25,C.eli.skin)};
// everybody carries. c: step counter for the bobbing
const carry=(t,u,o={})=>{const b=abs(sin(t*3.2))*9;cam(o.cx||900,o.cy||330,(o.z||.93)+u*.012);st(t,o.n||11,{nx:1620,ny:720});const ln=a=>1040-(a-120)*.543,sl=o.slip?ez(o.slip)*36:0;
 at(1085-sl,ln(1085)-525-b+sl*.5,.6,RT,()=>statue());if(o.rope){L([[1120,ln(1120)-520],[1960,-60]],13,'#e3c78f',5)}
 [['gus',640,'head'],['mov2',900,0],['mov1',1140,0]].forEach(([k,a],i)=>full(k,a,tr(a)+4,.5,{mood:k==='mov2'&&o.slip?'shock':o.m||'strain',t,sweat:1,walk:o.stop?undefined:t*3.2+i,stride:50,look:[.5,-.4],open:say(k,t),arms:k==='gus'?[[-250,330,-210,470],[260,20,190,-250]]:[[-260,20,-170,-250],[260,20,170,-250]],aw:84}));
 if(o.eli!==0)full('eli',1440,tr(1440)+4,.5,{...GR,mood:o.em||'strain',t,look:[-.8,.2],open:say('eli',t),arms:[[-210,290,-300,120],[150,340,120,480]],aw:72});if(o.f)o.f()};
const onRoof=(t,a,s=.8)=>at(a,850,s,0,()=>statue());
const fan=(t,w)=>{for(let i=0;i<w;i++)at(rnd(i)*1920,((t*300+rnd(i+9)*1300)%1300)-100,1,t*3+i,()=>R(-11,-16,22,32,4,['#ffe21f','#e34b5f','#8ed08a','#8fd0ea'][i%4],0))};
const lying=(t,o={})=>{room(t);x0('#2a2146',-600,860,3200,900);P('M420,930 H1560 L1680,1080 H300Z','#39305a',0);full('eli',560,905+606*.95,.95,{...EB,rot:-PI/2,mood:'flat',t,look:[0,0],arms:[[-150,330,-60,420],[170,330,90,440]],aw:72,...o})};

// ===== cold open: under the statue =====
add('o1',(t,u)=>{cam(960,mix(520,275,ez(u/1.1)),1.5);burst(t,'#1b1240','#2a1c4c',960,500);at(960,1150,1.15,0,()=>statue())},.35);
add('o2',(t,u)=>{cam(960,540,1.04+u*.03);burst(t,'#1b1240','#2a1c4c',960,500);at(1260,1060,1.05,0,()=>statue());big('600 LB',t,A('o2')+.5,560,420,210)});
W('o2',.52,(t,u)=>{const q=u>1.1;cam(960,q?335:400,q?2.0+u*.02:1.5);burst(t,'#1b1240','#2a1c4c',960,500);at(960,1180,1.05,0,()=>statue())});
add('o3',(t,u)=>{cam(760,470,1.06+u*.05);shake(t,A('o3')-.1,.5,22);pinned(t,{mood:'shock'})});
add('o4',(t,u)=>{cam(960,540,1.04+u*.04);st(t,10,{nx:1500,ny:860});const b=abs(sin(t*12))*12;full('mov1',560,tr(560)+30-b,.9,{mood:'shock',t,walk:t*9,stride:90,look:[.8,-.5],open:say('mov1',t),arms:[[-240,260,-170,90],[240,260,170,90]],aw:90})});
add('o5',(t,u)=>{face2(t,u,{mood:'strain',look:[.2,.3]})});
add('o6',(t,u)=>{cam(mix(960,760,ez(u/2.6)),mix(540,480,ez(u/2.6)),mix(.9,1.12,ez(u/2.6)));pinned(t,{mute:1});});
W('o6',.34,(t,u)=>{cam(960,540,1.04+u*.03);burst(t,'#c8321f','#d8432c',960,620);at(960,850,.95,0,()=>{R(-620,0,1240,60,8,'#8d97b2',12);at(-10,-330,.9,-PI/2,()=>X().translate(0,0))});at(1420,700,.82,-PI/2,()=>statue({base:1}));arr(960,980,960,900,'#ffe21f');big('NO TOUCHING',t,fr('o6',.34)+.9,960,190,160)});
W('o6',.66,(t,u)=>{cam(960,540,1.05+u*.03);gN(t);one('walt',700,520,1.45,t,{mood:'sad',look:[.6,.2]});pop(t,fr('o6',.66)+.6,1420,470,()=>{R(-250,-120,500,240,14,'#f4ead0',13);T('CLOSED',0,6,112,'#c8321f',{st:0})},.06)});
add('o7',(t,u)=>{cam(600,690,1.9+u*.05,.5);pinned(t,{mute:1,look:[-.3,.8],mood:'worry'})});
add('o8',(t,u)=>{face2(t,u,{z:1.85,mood:'flat',look:[0,0]})});
add('o9',(t,u)=>{cam(960,540,1.06+u*.05);st(t,12);one('voss',960,500,1.6,t,{mood:'smug',look:[-.4,.5]})});
add('o10',(t,u)=>{cam(960+u*40,540,1.04);wall(t)});
W('o10',.66,(t,u)=>{cam(960,540,1.06+u*.07);off(t);one('voss',960,480,1.6,t,{mood:'smug',mute:1,look:[0,0]});big('30 YEARS',t,fr('o10',.66),960,960,170)});
add('o11',(t,u)=>{cam(960,540,1.05+u*.05);burst(t,'#c8622b','#d8733a',960,560);one('eli',960,520,1.55,t,{...GR,mood:'cool',mute:1,sweat:1,look:[.2,-.1]})});
W('o11',.5,(t,u)=>{cam(960,540,1.04+u*.03);hosp(t);D.who('eli',780,480,1.5,{...GW,mood:'worry',t,look:[.8,.5]});const d=u>.9?min(1,(u-.9)/.3):0;L([[420,1200],[700,1060],[1180,800]],110,C.eli.skin,11);at(1230,mix(740,1000,d*d),1.5,-.5+d*1.5+sin(t*30)*.04,()=>{E(0,-70,34,46,'#cfd5e2',9);L([[0,-24],[0,120]],15,'#cfd5e2',8)});hand(1200,790,66,C.eli.skin)});
add('o12',(t,u)=>{cam(600,500,mix(1.75,1.2,ez(u/2.6)),mix(.5,0,ez(u/2.6)));pinned(t,{mood:u>1.6?'flat':'worry',look:[0,0]})});
const TI=B('o12')+.3;
addAt(TI,'o12',(t,u)=>{cam(960,540,1+u*.03);burst(t,'#27517a','#2f5f8d',960,560);at(1560,1100,.98,.05+sin(t*2)*.015,()=>statue());D.who('eli',250,800,1.1,{...U,mood:'worry',t,look:[.8,-.5]});pop(t,TI+.05,860,330,()=>T('30 DAYS',0,0,240,'#ffe21f'),-.03);pop(t,TI+.45,860,560,()=>T('0 DROPS',0,0,170,green),.02);pop(t,TI+.8,860,770,()=>{R(-230,-50,460,100,20,INK,0);T('EPISODE 5',0,2,60,'#fff',{st:0})})});

// ===== the night of day 90 =====
add('a1',(t,u)=>{cam(960,560,1.02+u*.02);lying(t);label('30 DAYS EARLIER',t,A('a1'));dip(u)});
W('a1',.27,(t,u)=>{cam(860,760,1.5+u*.05);lying(t,{look:[.4,-.3],blink:0});});
W('a1',.5,(t,u)=>{cam(960,540,1.04+u*.03);fill(G(0,900,'#0d1230','#2f2f60'));for(let i=0;i<7;i++)x0('#1a2148',i*330-280,330+(i%2)*90,270,640);x0('#2b2f50',-600,860,3200,900);full('dad',mix(560,1160,cl(u/2.6)),1000,.92,{body:'strong',mood:'flat',t,walk:t*6,look:[.7,0],sleeve:'#2f6fd0',arms:[[-210,320,-190,480],[210,320,190,480]],aw:86})});
W('a1',.76,(t,u)=>{cam(960,540,1.05+u*.04);nF(t,.55);R(700,80,520,960,8,'#3a2418',16);const v=ez((u-.5)/1.2);fill('#101638',716,96,488,930);X().save();X().translate(716,0);X().scale(1-v*.6,1);R(0,96,488,930,4,'#4b7a5a',11);E(440,580,20,20,'#ffd54a',7);X().restore();if(v>.3)full('dad',mix(1230,1020,v),1040,.9,{body:'strong',mood:'flat',t,sleeve:'#2f6fd0',arms:AC.REST,aw:86})});
add('a2',talk(t=>nF(t,.5),'eli','worry',{...EB,s:1.6,f:'ots',w:'dad',look:[.5,0]}));
add('a3',talk(t=>nF(t,.5),'dad','flat',{body:'strong',s:1.7,look:[-.3,.3]}));
add('a4',(t,u)=>{cam(960,540,1.12+u*.07);nF(t,.55);one('dad',960,490,1.75,t,{body:'strong',mood:'sad',look:[0,.5]})});
W('a4',.45,(t,u)=>{cam(960,540,1.05+u*.06);fill(G(0,1080,'#7db4d8','#e9dcc0'));L([[960,-100],[960+sin(t*9)*40,560],[960+sin(t*9+1)*80,760]],34,'#e3c78f',9);hand(880,mix(330,250,ez(u/.5)),92,C.walt.skin);hand(1050,mix(520,420,ez(u/.5)),92,C.walt.skin)});
add('a5',talk(t=>nF(t,.5),'eli','shock',{...EB,s:1.75,look:[.4,0]}));
add('a6',talk(t=>nF(t,.5),'dad','flat',{body:'strong',s:1.6,f:'ots',w:'eli',look:[-.5,0]}));
W('a6',.45,(t,u)=>{cam(960,540,1.05+u*.04);burst(t,'#1b1240','#261a54',960,560);at(960,560,1.15,-.03,()=>{R(-330,-330,660,660,20,'#fffdf4',13);x0('#c8321f',-324,-324,648,150);T('THE LAST',0,-246,90,'#fff',{st:0});T('365',0,90,330,INK,{st:0})})});
add('a7',(t,u)=>{cam(960,540,1.0+u*.03);nF(t,.62);full('dad',960,1030,1.0,{body:'strong',mood:'sad',t,look:[0,.6],sleeve:'#2f6fd0',arms:AC.REST,aw:86})});
add('a8',talk(t=>nF(t,.5),'dad','flat',{body:'strong',s:1.7,look:[-.3,0]}));
W('a8',.48,(t,u)=>{cam(960,540,1.16+u*.07);nF(t,.55);one('dad',960,490,1.85,t,{body:'strong',mood:'angry',look:[0,0]})});
add('a9',(t,u)=>{cam(960,540,1.03+u*.03);gymFront(t,{night:1});eli(mix(300,700,cl(u/2)),1010,.9,t,{mood:'worry',look:[.8,0],walk:u<2?t*6:undefined});dayCard(t,A('a9'),'DAY 91');digi('4:59')});
W('a9',.5,(t,u)=>{cam(960,540,1.06+u*.06);gymFront(t,{night:1});one('eli',960,540,1.5,t,{...EB,mood:'worry',mute:1,look:[.5,-.2]})});
add('a10',(t,u)=>{cam(960,540,1.04+u*.05);gymFront(t,{night:1});pop(t,A('a10')+.3,960,560,()=>at(0,0,1.5,0,prop))});
W('a10',.56,(t,u)=>{cam(960,540,1.06+u*.04);burst(t,'#1b1240','#2a1c4c',960,560);key(660,520,2.0,sin(t*3)*.06);if(u>1.2){L([[420,300],[900,820]],46,'#e0301e',13);L([[900,300],[420,820]],46,'#e0301e',13)}at(1330,560,1,0,()=>{P('M-90,-40 V-150 C-90,-280 90,-280 90,-150 V-40',0,54);P('M-90,-40 V-150 C-90,-280 90,-280 90,-150 V-40',0,32,'#c9cfd8');R(-170,-50,340,290,30,'#e0a63a',13);E(0,70,34,34,INK,0);R(-14,80,28,80,6,INK,0)})});
add('a11',talk(gN,'walt','sad',{s:1.7,look:[.4,.1]}));
add('a12',talk(gN,'eli','flat',{...EB,s:1.6,f:'ots',w:'walt',look:[-.5,0]}));
const ropeW=(t,v)=>{gN(t);L([[1180,300],[1560,300]],13,'#e3c78f',5);R(1540,240,60,120,8,'#59647d',10);E(1570,300,24,24,'#cfd5e2',8);if(v>.6)E(1540,300,34,30,'#e3c78f',9)};
add('a13',(t,u)=>{cam(960,540,1.04+u*.03);gN(t);one('walt',760,490,1.55,t,{mood:'flat',look:[.5,.3],tilt:sin(u*5)*.05*(u<1.5)});L([[1400,-100],[1400,1200]],24,'#e3c78f',8)});
W('a13',.42,(t,u)=>{cam(960,540,1.05+u*.04);const v=cl(u/1.6);ropeW(t,v);L([[760,-60],[1180,300]],13,'#e3c78f',5);full('walt',1300,1030,.95,{mood:'sad',t,look:[.7,-.2],arms:[[230,230,300,-40+sin(t*8)*14],[200,120,235,-150+cos(t*8)*14]],aw:80});});
W('a13',.74,(t,u)=>{cam(960,540,1.06+u*.05);gN(t);one('eli',620,520,1.45,t,{...EB,mood:'sad',mute:1,look:[.8,-.2]});R(1290,360,120,230,12,'#59647d',13);E(1350,470,48,48,'#cfd5e2',11);L([[1350,-100],[1350,470]],26,'#e3c78f',9);at(1350,470,1,0,()=>{E(0,0,70,56,'#e3c78f',11);L([[-40,-20],[40,24]],9,'#b5945a',0);L([[-40,20],[40,-24]],9,'#b5945a',0);L([[20,40],[60,170]],24,'#e3c78f',8)})});

// ===== the deal =====
add('b1',(t,u)=>{cam(960,540,1.04+u*.03);gymFront(t);big('$50,000',t,A('b1')+1.4,960,960,220)});
W('b1',.34,(t,u)=>{cam(960,540,1.04+u*.02);nF(t,0);eli(960,1010,.95,t,{mood:u>2?'sad':'flat',look:[0,.4],arms:[[-260,310,-290,190],[260,310,290,190]]});H(t,91)});
W('b1',.66,(t,u)=>{cam(960,500,1.0+u*.04);hqOut(t);full('eli',mix(500,800,cl(u/3)),1030,.5,{...EB,mood:'flat',t,walk:t*6,look:[.6,-.5],arms:AC.REST,aw:72})});
add('b2',(t,u)=>{cam(960,540,1.0+u*.02);yard(t,{nt:1});for(let i=0;i<4;i++)at(((t*220+i*620)%2600)-300,870+(i%2)*60,1.0,0,()=>truck('VOSS','#f7f4ec','#e2dccb','#d99a1e'))});
W('b2',.46,(t,u)=>{cam(960,540,1.05+u*.03);fill(G(0,1080,'#f6f8fc','#d8deea'));x0('#c3cadb',-600,930,3200,10);['mov1','pem','mov3','tel','gus'].forEach((k,i)=>full(k,200+i*380,1020,.72,{mood:'flat',t:t+i,look:[.6,0],walk:t*6+i,arms:AC.REST,aw:84}))});
W('b2',.74,(t,u)=>{cam(960,540,1.05+u*.05);fill(G(0,1080,'#f6f8fc','#d8deea'));x0('#e6e9f2',-600,900,3200,900);for(let i=0;i<3;i++)plantN(440+i*520,960,t+i,1.7)});
const vD=(t,u,m,o={})=>{cam(960,540,1.05+u*.03);offW(t);one('voss',960,430,1.25,t,{mood:m,look:[-.3,.1],...o});deskV()};
add('b3',(t,u)=>{vD(t,u,'smug')});
W('b3',.5,(t,u)=>{cam(960,540,1.06+u*.05);offW(t);one('voss',960,480,1.65,t,{mood:'smug',look:[-.2,0]})});
add('b4',talk(offW,'eli','angry',{...EB,s:1.65,look:[.4,-.1]}));
add('b5',(t,u)=>{vD(t,u,'flat');big('$50,000',t,A('b5')+.5,960,940,190)});
add('b6',talk(offW,'eli','flat',{...EB,s:1.6,f:'ots',w:'voss',look:[.5,0]}));
add('b7',(t,u)=>{cam(960,540,1.16+u*.08);off(t);one('voss',960,480,1.85,t,{mood:'smug',look:[0,0]})});
add('b8',(t,u)=>{cam(960,540,1.04+u*.03);desk('#f2f4f8','#dde3ee');const v=ez(u/.9);at(960,mix(-500,600,v),1.05,-.04,()=>paper());hand(960,mix(-640,160,v)-ez((u-1.1)/.5)*600,90,C.voss.skin)});
W('b8',.17,(t,u)=>{cam(960,540,1.04+u*.02);blueB(t);D.who('eli',520,520,1.3,{...U,mood:'strain',t,sweat:1,look:[.6,-.3]});const k=floor(u/.75)%4;at(1330,600,.9+.1*back((u%.75)/.2),sin(t*3)*.03,()=>[()=>at(0,60,.9,0,()=>aqua(t,1)),()=>at(0,260,.95,0,()=>washer(t)),()=>at(0,160,.9,0,()=>sofa()),()=>at(0,0,.8,0,bookC)][k]());big('30 DAYS',t,fr('b8',.17)+.2,960,140,150,'#fff',0)});
W('b8',.44,(t,u)=>{cam(960,540,1.05+u*.04);burst(t,'#1f6f5a','#268068',960,560);D.who('walt',600,520,1.4,{mood:'happy',t,look:[.5,.1]});key(1340,520,1.8,sin(t*3)*.08);big('IF I FINISH',t,fr('b8',.44)+.1,960,950,140,'#fff',0)});
W('b8',.64,(t,u)=>{cam(960,540,1.05+u*.04);burst(t,'#7a1f2a','#8c2a34',960,560);const d=min(1,max(0,(u-1)/.45));at(960,mix(330,800,d*d),1.1,d*.5,()=>egg(0,0,2.4));if(d>=1){L([[900,760],[930,800]],9,INK,0);L([[930,800],[960,770]],9,INK,0);L([[960,770],[1000,815]],9,INK,0);L([[820,930],[760,990]],14,'#fff',0);L([[1100,930],[1160,990]],14,'#fff',0);big('EVEN ONCE',t,fr('b8',.64)+1.5,960,300,170,'#fff')}});
W('b8',.86,(t,u)=>{cam(960,540,1.1+u*.07);off(t);one('voss',960,480,1.75,t,{mood:'smug',mute:1,look:[0,0]})});
add('b9',talk(offW,'eli','flat',{...EB,s:1.75,look:[.4,-.1]}));
add('b10',(t,u)=>{vD(t,u,'smug',{g:'shrug'})});
W('b10',.5,(t,u)=>{cam(960,540,1.14+u*.08);off(t);one('voss',960,480,1.85,t,{mood:'smug',look:[0,0]})});
add('b11',talk(pD,'junie','flat',{s:1.65,look:[.4,.1],g:'palm'}));
add('b12',talk(pD,'eli','flat',{...EB,s:1.6,f:'ots',w:'junie',look:[-.5,.2]}));
W('b12',.42,(t,u)=>{const z=mix(1,2.3,ez(u/1.2));cam(mix(960,960,1),mix(560,700,ez(u/1.2)),z);desk('#f2f4f8','#dde3ee');at(960,580,1.15,-.02,()=>paper({small:1}))});
add('b13',talk(pD,'junie','angry',{s:1.8,look:[.2,0]}));
add('b14',(t,u)=>{cam(960,540,1.1+u*.08);pD(t);one('eli',960,490,1.7,t,{...EB,mood:'cool',look:[.1,0]})});
add('b15',(t,u)=>{cam(960,540,1.04+u*.03);nF(t,.3);full('dad',560,1030,1.0,{mood:'flat',t,look:[.8,0],arms:[[-190,330,-165,480],[220,330,320,300]],aw:84});at(1230,560,1.25,sin(t)*.015,jacketC)});
W('b15',.42,(t,u)=>{cam(960,540,1.0+u*.06);burst(t,'#39456e','#424f7c',960,560);at(960,540,1.7,0,jacketC)});
W('b15',.72,(t,u)=>{cam(960,540,1.04+u*.04);fill(G(0,1080,'#cbb58e','#a88a60'));at(960,540,1,-.03,()=>{R(-420,-430,840,880,10,'#f7ecd2',14);x0('#9fc0d4',-380,-390,760,640);X().save();X().beginPath();X().rect(-380,-390,760,640);X().clip();D.who('dad',0,-60,1.25,{body:'mover',mood:'happy',t});X().restore();T('12 YEARS',0,350,110,INK,{st:0});fill('rgba(140,90,30,.16)',-420,-430,840,880)})});
add('b16',talk(t=>nF(t,.3),'dad','flat',{s:1.65,f:'ots',w:'eli',look:[-.5,0]}));
add('b17',talk(t=>nF(t,.3),'eli','flat',{...EB,s:1.65,look:[.4,0]}));
const ironS=(t,z=1)=>{R(300,800,1320,46,20,'#8fb0cc',12);L([[600,846],[1100,1200]],22,'#c9cfd8',8);L([[1200,846],[700,1200]],22,'#c9cfd8',8);at(960,770,1,0,()=>{P('M-420,26 L-380,-40 H300 L400,26Z','#f7f4ec',11);T('VOSS',-120,-6,46,'#d99a1e',{st:0})})};
add('b18',(t,u)=>{cam(960,540,1.04+u*.03);nF(t,.25);const a=1030+sin(t*2)*210;D.who('dad',960,360,1.25,{mood:'flat',t,look:[sin(t*2)*.5,.7]});ironS(t,1);L([[1140,560],[1250,650],[a+10,640]],80,'#8b3140');at(a,730,1,0,()=>{P('M-130,20 Q-120,-70 20,-76 L110,-76 L120,20Z','#59647d',11);P('M-60,-74 C-50,-130 80,-130 80,-74',0,26);P('M-60,-74 C-50,-130 80,-130 80,-74',0,12,'#2b2438')});hand(a+10,630,52,C.dad.skin);for(let i=0;i<4;i++){const v=(t*.7+i/4)%1;X().globalAlpha=.5*(1-v);E(a-90+i*50,690-v*220,26+v*30,20+v*24,'#fff',0);X().globalAlpha=1}});
W('b18',.5,(t,u)=>{cam(960,540,1.03+u*.03);nF(t,.1);eli(1180,1020,1.0,t,{...U,mood:'flat',look:[-.6,.1]});full('dad',700,1020,1.0,{mood:'flat',t,look:[.8,0],arms:[[-190,330,-165,480],[250,250,330,150]],aw:84});for(let i=0;i<4;i++)at(1000+rnd(i+floor(t*3))*360,500+rnd(i*3+floor(t*3))*300,.7,0,()=>P('M0,-40 L9,-9 L40,0 L9,9 L0,40 L-9,9 L-40,0 L-9,-9Z','#ffe21f',6))});

// ===== day 92: the hooks =====
add('c1',(t,u)=>{cam(960,540,1.0+u*.01);hqOut(t);full('eli',mix(400,760,cl(u/2.4)),1030,.5,{...U,mood:'flat',t,walk:t*6,look:[.6,-.4],arms:AC.REST,aw:72});dayCard(t,A('c1'),'DAY 92');digi('6:00')});
W('c1',.34,(t,u)=>{cam(960,540,1.02);at(-u*200,0,1,0,()=>wall(t))});
W('c1',.72,(t,u)=>{cam(900,600,1.7);at(-u*120,0,1,0,()=>wall(t))});
add('c2',(t,u)=>{cam(960,540,1.05+u*.03);at(-200,0,1,0,()=>wall(t));one('eli',960,540,1.5,t,{...U,mood:'worry',look:[.8,-.1]})});
add('c3',(t,u)=>{cam(960,540,1.05+u*.03);at(-120,0,1,0,()=>wall(t));one('gus',960,520,1.5,t,{mood:'flat',look:[.5,0],g:'palm'})});
[['.22','KNEE',0],['.44','HIP',1],['.64','…',2]].forEach(([q,s,i])=>W('c3',+q,(t,u)=>{const a=i*230+110;cam(a,520,1.9+u*.05);wall(t);big(s,t,fr('c3',+q)+.45,a,420,90,'#e0301e')}));
W('c3',.8,(t,u)=>{cam(960,540,1.16+u*.07);at(-120,0,1,0,()=>wall(t));one('gus',960,500,1.8,t,{mood:'sad',look:[0,0]})});
add('c4',(t,u)=>{cam(960,540,1.03+u*.03);yard(t);full('gus',760,1020,1.0,{mood:'happy',t,look:[.4,0],arms:[[-260,330,-220,470],[240,260,200,70+sin(t*5)*20]],aw:88});big('GUS',t,A('c4')+.4,330,430,190);pop(t,A('c4')+1.8,360,620,()=>T('31 YEARS',0,0,92,'#fff'))});
W('c4',.5,(t,u)=>{cam(960,540,1.05+u*.04);burst(t,'#1f6f5a','#268068',960,560);D.who('gus',960,540,1.55,{mood:'cool',t,look:[.7,.5]});at(1385,760,1,sin(t*3)*.04,()=>{for(const q of[-1,1])P(`M0,0 C${q*30},-90 ${q*130},-80 ${q*110},-20 C${q*90},20 ${q*30},10 0,0Z`,'#e0301e',10);for(const q of[-1,1])L([[0,0],[q*50,90]],24,'#e0301e',8);E(0,0,24,22,'#ff6a50',8)});if(u>1.5)big('FOR CHRISTMAS',t,fr('c4',.5)+1.5,960,160,120,'#fff',0)});
add('c5',(t,u)=>{cam(mix(700,1250,ez(u/1.4)),540,1.15+u*.02);wall(t,{f:1})});
W('c5',.6,(t,u)=>{cam(1440,500,1.5+u*.08);wall(t,{f:1})});
add('c6',talk(t=>at(-500,0,1,0,()=>wall(t,{f:1})),'gus','sad',{s:1.55,look:[-.5,.1],f:'ots',w:'eli',wb:'vu'}));
add('c7',(t,u)=>{cam(960,540,1.05+u*.03);yard(t,{tx:960});one('mov1',640,530,1.4,t,{mood:'cool',look:[.3,0],g:'point'});D.who('mov2',1330,540,1.4,{mood:'happy',t,look:[-.5,0]})});
add('c8',(t,u)=>{cam(960,540,1.07+u*.03);yard(t,{tx:960});D.who('mov1',560,540,1.35,{mood:'happy',t,look:[.5,0],open:.3+.3*sin(t*14)});one('mov2',1280,530,1.5,t,{mood:'cool',look:[-.2,0]})});
add('c9',(t,u)=>{cam(960,540,1.05+u*.02);yard(t,{tx:960});D.who('mov1',560,540,1.35,{mood:'happy',t});D.who('mov2',1340,540,1.35,{mood:'happy',t:t+1});pop(t,A('c9')+.3,560,900,()=>{R(-170,-60,340,120,16,INK,0);T('DALE',0,4,84,'#ffe21f',{st:0})});pop(t,A('c9')+1.1,1340,900,()=>{R(-170,-60,340,120,16,INK,0);T('TINY',0,4,84,'#ffe21f',{st:0})})});
const cab=(t,f)=>{x0('#3a3350',-600,-600,3200,2400);fill(G(0,700,'#9fd4f0','#eef4f8'),160,60,1600,620);for(let i=0;i<5;i++)x0('#b9c4d8',160+((i*380-t*420)%1600+1600)%1600,330,120,350);x0('#3a3350',1760,0,900,1080);x0('#3a3350',-600,0,760,1080);R(160,60,1600,620,60,0,30);f()};
W('c9',.5,(t,u)=>{cam(960,540+sin(t*19)*3,1.04+u*.02);cab(t,()=>{D.who('mov1',400,620,1.2,{mood:'happy',t,look:[.7,0],open:.25+.25*sin(t*13)});D.who('mov2',1520,620,1.2,{mood:'happy',t:t+2,look:[-.7,0],open:.25+.25*sin(t*12+2)});D.who('eli',960,650,1.05,{...U,mood:'flat',t,look:[0,0]})})});

// ===== the jobs =====
add('d1',(t,u)=>{cam(960,540,1.05+u*.03);yard(t,{nt:1});one('voss',560,500,1.4,t,{mood:'smug',look:[.6,.1]});at(1330,640,.95,0,()=>aqua(t,.3))});
W('d1',.62,(t,u)=>{cam(960,540,1.2+u*.08);fill(G(0,1080,'#bfe3f2','#8fc0d8'));at(960,560,1.25,0,()=>aqua(t,.3))});
add('d2',(t,u)=>{cam(960,540,1.04+u*.02);fill(G(0,1080,'#bfe3f2','#8fc0d8'));at(960,560,1.3,sin(t*3)*.01,()=>aqua(t,1));big('400 LB',t,A('d2')+.3,960,160,170)});
W('d2',.56,(t,u)=>{cam(960,540,1.06+u*.05);D.who;fill('#58b8e8');for(let i=0;i<7;i++)E(200+i*270,1000-((t*120+i*170)%1100),18+i%3*6,18+i%3*6,'rgba(255,255,255,.35)',0);D.who('eli',960,560,1.7,{...U,mood:'worry',t,look:[sin(t*3)*.6,0]});x0('rgba(88,184,232,.38)',-600,-600,3200,2400);for(let i=0;i<4;i++)at([240,1690,330,1600][i],[300,380,820,860][i],[i%2?-2.1:2.1,2.1],0,()=>{P('M-40,0 L-74,-26 V26Z',['#ff8a2b','#ffd54a','#ff5a6a','#a86ae0'][i],6);E(0,0,46,30,['#ff8a2b','#ffd54a','#ff5a6a','#a86ae0'][i],6);E(20,-4,15,16,'#fff',4);E(23,-2,7,8,INK,0)})});
add('d3',talk(stB(1),'mov2','flat',{s:1.55,look:[-.4,.1],g:'shrug'}));
add('d4',(t,u)=>{cam(960,540,1.05+u*.03);st(t,0);one('eli',960,500,1.55,t,{...U,mood:'flat',mute:1,look:[sin(t*2)*.5,.3]});big('WHERE?',t,A('d4')+.5,960,930,150,'#fff')});
W('d4',.3,(t,u)=>{cam(960,540,1.04+u*.02);burst(t,'#2f7fae','#3a8cba',960,560);at(960,600,1.1,sin(t*2)*.03,()=>aqua(t,2));for(const [a,b,r] of[[300,330,-.9],[1620,330,.9],[300,860,-2.2],[1620,860,2.2]])arrow(a,b,1+sin(t*7)*.08,r,'#ffe21f');big('EVERYWHERE',t,fr('d4',.3)+.1,960,150,130,'#fff',0)});
W('d4',.56,(t,u)=>{cam(900,330,.9+u*.012);st(t,min(9,3+floor(u*1.6)));const a=mix(560,800,cl(u/3.7)),y=1040-(a-120)*.543+20;D.full('eli',a,y,.72,{...U,mood:'strain',t,sweat:1,walk:t*2.6,stride:60,look:[.6,-.3],arms:[[-230,180,-170,-130],[230,180,170,-130]],aw:74});at(a,y-606*.72-262,.62,sin(t*2)*.02,()=>aqua(t,.5));big('LIKE SOUP',t,fr('d4',.56)+1,1430,760,140,'#fff')});
add('d5',(t,u)=>{const z=u>1?3.1:1.25;cam(u>1?1115:960,u>1?585:560,z);fill(G(0,1080,'#bfe3f2','#8fc0d8'));at(960,560,1.25,0,()=>aqua(t,1,1))});
add('d6',(t,u)=>{cam(960,540,1.03+u*.02);yard(t,{nt:1});at(960,880,1.0,0,()=>books(min(20,4+floor(u*7)),t));dayCard(t,A('d6'),'DAY 95')});
W('d6',.42,(t,u)=>{cam(960,540,1.06+u*.05);burst(t,'#6a5a88','#776699',960,560);at(960,560,1.25,-.04,bookC)});
W('d6',.76,(t,u)=>{cam(960,540,1.1+u*.06);burst(t,'#6a5a88','#776699',960,560);at(1000,560,1.7,.03,()=>{X().translate(0,120);bookC()})});
add('d6b',(t,u)=>{cam(960,540,1.06+u*.04);yard(t,{tx:960});one('mov1',960,520,1.6,t,{mood:'flat',look:[.5,.1]})});
add('d6c',(t,u)=>{cam(960,540,1.05+u*.03);yard(t,{nt:1});at(960,900,.9,0,()=>books(20,t));D.who('eli',960,620,1.2,{...U,mood:'worn',t,sweat:1,look:[0,0]});D.who('mov1',380,640,1.15,{mood:'worn',t,sweat:1});D.who('mov2',1540,640,1.15,{mood:'worn',t,sweat:1})});
const hallW=t=>{fill(G(0,1080,'#f6dfe6','#e3b6c6'));for(let i=-2;i<14;i++)P(`M${i*180-60},60 Q${i*180+30},170 ${i*180+120},60`,0,13,'#fff');x0('#c98a9f',-600,900,3200,900)};
add('d7',(t,u)=>{cam(960,540,1.02+u*.02);hallW(t);at(960,980,1.05,0,()=>cake(t,3));dayCard(t,A('d7'),'DAY 99')});
W('d7',.44,(t,u)=>{cam(900,380,.88+u*.01);st(t,min(5,1+floor(u*1.8)));const a=mix(560,760,cl(u/2.4)),y=1040-(a-120)*.543+20;full('eli',a,y,.62,{...U,mood:'worry',t,sweat:1,walk:t*3,stride:60,look:[.2,-.8],arms:[[-230,180,-170,-130],[230,180,170,-130]],aw:74});at(a,y-606*.62-100,.52,sin(t*3)*.02,()=>cake(t,3))});
W('d7',.72,(t,u)=>{cam(960,540,1.06+u*.04);hallW(t);D.who('p2',600,540,1.4,{mood:'happy',t,look:[.6,0]});D.who('p4',1320,540,1.4,{mood:'happy',t,look:[-.6,0]});at(960,820,.95,0,()=>goose(t))});
add('d8',(t,u)=>{cam(960,540,1.06+u*.03);hallW(t);at(1380,1250,1.15,0,()=>cake(t,0));one('mov1',620,520,1.5,t,{mood:'worry',look:[.8,-.1]})});
add('d9',(t,u)=>{cam(960,540,1.06+u*.04);hallW(t);['p1','p4','p2','p6','p7'].forEach((k,i)=>D.who(k,200+i*380,540+(i%2)*60,1.0,{mood:'shock',t:t+i,look:[0,-.6]}));});
W('d9',.34,(t,u)=>{cam(960,540,1.03+u*.02);hallW(t);at(960,mix(960,1000,ez(u/.5)),.9,0,()=>cake(t,max(0,1.5-u*3)));full('eli',420,1020,.95,{...U,mood:'happy',t,look:[.7,0],arms:AC.REST,aw:72});crowd(t,['p1','p4','p2'],640,.8,1350,1800,'happy',[-.7,0]);if(u>.5)fan(t,26)});
W('d9',.66,(t,u)=>{cam(960,540,1.1+u*.07);hallW(t);fan(t,20);one('eli',960,520,1.65,t,{...U,mood:'happy',mute:1,look:[.1,-.1]})});
const gifts=(t,n)=>{porch(t);if(n>0)at(760,860,.62,0,()=>oldChair(1));if(n>1)at(1180,830,.85,0,()=>tableS(1));if(n>2){at(1110,800,.72,0,()=>lamp5());at(1260,800,.72,0,()=>lamp5())}if(n>3)at(1620,860,.62,0,()=>oldChair(1))};
add('d10',(t,u)=>{cam(960,540,1.02+u*.02);gifts(t,0);full('eli',mix(1750,1250,cl(u/2)),1020,.95,{...U,mood:'worn',t,walk:u<2?-t*6:undefined,look:[-.7,0],arms:AC.REST,aw:72})});
W('d10',.34,(t,u)=>{cam(960,540,1.04+u*.01);gifts(t,1+min(2,floor(u/1.25)));full('eli',mix(1500,1500,1),1020,.9,{...U,mood:'shock',t,look:[-.8,.2],arms:AC.REST,aw:72});[0,1.25,2.5].forEach((q,i)=>{if(u>q&&u<q+1.1)big(['A CHAIR','A TABLE','TWO LAMPS'][i],t,fr('d10',.34)+q,960,170,130,'#fff',0)})});
W('d10',.72,(t,u)=>{cam(960,540,1.04+u*.04);kitchen(t,.1);table();D.who('mom',620,560,1.15,{mood:'happy',t,look:[.5,.2]});D.who('dad',1290,540,1.15,{mood:'happy',t,look:[-.5,.2]});at(960,880,.9,0,()=>lamp5());fill(RG(960,800,620,'rgba(255,235,150,.45)','rgba(255,235,150,0)'))});
add('d11',(t,u)=>{cam(960,540,1.05+u*.02);kitchen(t);one('junie',960,520,1.55,t,{mood:'cool',look:[0,0],g:'count'});H(t,100);drops(t,0,18);if(u>2.3)big('0 DROPS',t,A('d11')+2.3,960,960,170,green)});

// ===== he turns the screw =====
add('e1',(t,u)=>{vD(t,u,u>1.8?'smug':'flat',{mute:1})});
W('e1',.5,(t,u)=>{cam(960,540,1.06+u*.05);fill('#eef1f7');at(960,600,1,-.03,()=>{R(-420,-330,840,760,16,'#3b2430',13);R(-390,-300,780,700,6,'#fffdf4',7);T('ELI',-240,-200,100,INK,{st:0,al:'center'});const s='MORE.';T(s.slice(0,floor(cl((u-.3)/.9)*5)),-300,40,190,'#c8321f',{st:0,al:'left'})});const q=cl((u-.3)/.9);L([[1800,1200],[1640,980],[mix(740,1430,q),770]],90,'#f3e6c8');hand(mix(740,1430,q),760,62,C.voss.skin)});
add('e2',(t,u)=>{cam(960,540,1.1+u*.07);off(t);one('voss',960,490,1.7,t,{mood:'smug',look:[-.3,.1]})});
add('e3',(t,u)=>{cam(960,540,1.04+u*.02);blueB(t,'#39456e','#424f7c');clockF(560,540,300,6+min(18,u*7)%12,(u*420)%60);eli(1320,1020,.95,t,{...U,mood:'worn',look:[-.6,0],walk:t*9,arms:[[-230,180,-170,-130],[230,180,170,-130]],aw:74});at(1320,300-30,.9,0,()=>{R(-130,-100,260,170,6,'#c98a4a',11);R(-22,-100,44,170,0,'#e3b070',0)});digi(u>2.4?'12 AM':'6 AM')});
W('e3',.58,(t,u)=>{cam(960,560,1.05+u*.03);lying(t,{...U,mood:'worn',blink:1});const r=u>1;at(1200,820,.42,r?.3+sin(t*50)*.05:.3,()=>phone(0,0,1,0,()=>{T(r?'VOSS':'',0,-120,110,INK,{st:0});E(0,120,90,90,r?'#37c26b':'#cfd8ea',0)}));if(r)fill(RG(1200,820,420,'rgba(200,225,255,.4)','rgba(200,225,255,0)'));digi('2:00 AM')});
const vNight=t=>{fill(G(0,1080,'#4a2f6a','#2a1c44'));fill(RG(1500,300,700,'rgba(255,220,140,.35)','rgba(255,220,140,0)'));R(260,520,1400,700,70,'#7a2bb0',14)};
add('e4',(t,u)=>{cam(960,540,1.06+u*.04);vNight(t);one('voss',960,500,1.55,t,{mood:'flat',look:[.3,0]});R(1180,430,70,190,20,'#17101f',9)});
add('e5',(t,u)=>{cam(960,540,1.1+u*.04);room(t);one('eli',960,520,1.65,t,{...U,mood:'worn',look:[.2,0]});R(1190,450,70,190,20,'#17101f',9)});
add('e6',(t,u)=>{cam(960,540,1.04+u*.02);vNight(t);x0('#2a1c44',-600,900,3200,900);const a=mix(1200,960,ez(u/1.2));at(a,920,1.05,0,()=>sofa());full('eli',a+560,1010,.9,{...U,mood:'worn',t,look:[-.7,.1],arms:[[-230,250,-240,330],[120,300,-180,370]],aw:72});arr(1100,250,760,250,'#ffe21f');big('3 FEET',t,A('e6')+.3,960,420,130,'#fff',0)});
add('e7',(t,u)=>{cam(960,540,1.04+u*.02);gymFront(t,{night:1});runP('eli',mix(300,900,cl(u/3)),1010,.9,t,{...U,mood:'worn'});digi('4:58')});
const wt=(s,hi,m,pl)=>(t,u)=>{cam(960,540,1.02+u*.015);gN(t);const q=(1-cos(t*(hi>200?3:2.2)))/2;lift(t,mix(330,hi,q),m,{pl,sw:1,r:m==='strain'?sin(t*9)*.02:0,body:'big'});big(s,t,t-u+.1,1560,330,150,m==='cool'?green:'#ff6a50')};
W('e7',.27,wt('185 LB',60,'cool',3));W('e7',.5,wt('165 LB',140,'strain',2));W('e7',.74,wt('135 LB',230,'strain',1));
addAt(B('e7')-1.5,'e7',(t,u)=>{cam(960,540,1.1+u*.06);gN(t);one('eli',960,500,1.7,t,{...EB,mood:'worn',mute:1,sweat:1,look:[0,.5]})});
add('e8',talk(gN,'junie','flat',{s:1.7,look:[-.3,0]}));
add('e9',talk(gN,'walt','worry',{s:1.65,look:[.4,.1]}));
add('e10',talk(gN,'eli','worn',{...EB,s:1.7,look:[-.4,0]}));
add('e11',talk(gN,'walt','flat',{s:1.65,f:'ots',w:'eli',look:[.5,0]}));
W('e11',.6,(t,u)=>{cam(960,540,1.04+u*.04);burst(t,'#1b1240','#2a1c4c',960,560);barbell(960,400,420,3,sin(t*2)*.03);T('= ?',960,620,170,'#fff');if(u>1.3){x0('rgba(27,18,64,.94)',-600,-600,3200,2400);at(960,620,1.1,0,()=>{R(-420,-40,840,180,40,'#5a6fb8',13);R(-390,-130,290,150,50,'#fff',12)});[0,1,2].forEach(i=>big('Z',t,fr('e11',.6)+1.35+i*.15,800+i*190,330-i*50,130+i*50,'#8fe0ff'))}});
add('e12',talk(gN,'eli','worn',{...EB,s:1.65,look:[.3,.1]}));
add('e13',(t,u)=>{cam(960,540,1.05+u*.03);gN(t);one('walt',560,500,1.4,t,{mood:'worry',look:[.8,.3]});D.who('eli',1360,540,1.4,{...EB,mood:'flat',t,look:[-.5,0]});for(let i=0;i<3;i++)big('KRK',t,A('e13')+.5+i*.45,1650,560+i*110,80,'#ff6a50',.1)});
add('e14',(t,u)=>{cam(960,540,1.15+u*.05);gN(t);one('eli',960,500,1.75,t,{...EB,mood:'smug',look:[.5,-.3]})});
add('e15',(t,u)=>{cam(960,540,1.07+u*.04);gN(t);one('walt',760,500,1.6,t,{mood:'flat',look:[.3,0]});if(u>.9)pop(t,A('e15')+.9,1480,560,()=>{P('M-150,-220 H150 L170,240 H-170Z','#e0301e',13);T('CHIPS',0,-90,92,'#ffe21f',{st:0});for(let i=0;i<4;i++)E(-90+i*60,100-(i%2)*40,44,30,'#ffcf5a',8)},.08)});
add('e16',(t,u)=>{cam(960,540,1.04+u*.03);kitchen(t,.35);fill(RG(960,420,820,'rgba(255,220,130,.28)','rgba(255,220,130,0)'));D.who('eli',860,560,1.35,{body:'gray',mood:'worn',t,look:[.4,.1]});D.who('mom',1440,480,1.3,{mood:'sad',t,look:[-.7,.3]});for(let i=0;i<3;i++)if(u>.6+i*.5)at(1085,790+i*56,1,.2-i*.1,()=>R(-90,-22,180,44,8,'#fff',8));hand(1230,840,54,C.mom.skin)});
W('e16',.54,(t,u)=>{cam(960,540,1.05+u*.04);fill(G(0,1080,'#cbb58e','#a88a60'));D.who('dad',820,560,1.35,{mood:'worn',t,look:[.4,.1]});D.who('mom',1400,480,1.3,{mood:'sad',t,look:[-.7,.3]});for(let i=0;i<3;i++)at(1060,800+i*56,1,.2-i*.1,()=>R(-90,-22,180,44,8,'#fff',8));hand(1210,850,54,C.mom.skin);fill('rgba(140,90,30,.28)')});
add('e17',(t,u)=>{cam(960,540,1.12+u*.07);kitchen(t,.35);fill(RG(960,420,820,'rgba(255,220,130,.28)','rgba(255,220,130,0)'));one('mom',960,500,1.7,t,{mood:'sad',look:[-.2,.2]})});
add('e18',(t,u)=>{cam(960,540,1.05+u*.02);lying(t,{...U,mood:'worn',look:[.5,-.2]});dayCard(t,A('e18'),'DAY 117');digi('2:00 AM')});
W('e18',.28,(t,u)=>{cam(960,540,1.03+u*.03);nst(t,500);at(mix(500,1100,cl(u/2.6)),880,1.0,sin(t*13)*.006,()=>truck('VOSS','#f7f4ec','#e2dccb','#d99a1e'));R(620,110,680,190,14,'#1f6f4a',13,'#fff');T('1 LAMP: 90 MI',960,208,68,'#fff',{st:0})});
W('e18',.52,(t,u)=>{cam(960,540,1.06+u*.04);at(0,sin(t*19)*3,1,0,()=>{x0('#2b2438',-600,-600,3200,2400);fill(G(0,700,'#12183c','#38386c'),200,60,1520,620);R(200,60,1520,620,60,0,30);one('eli',760,560,1.45,t,{...U,mood:u>1.2?'shock':'flat',mute:1,look:[.3,0]});at(1420,900,1.3,0,()=>lamp5())})});
W('e18',.74,(t,u)=>{cam(960,540,1.05+u*.04);burst(t,'#7a1f2a','#8c2a34',960,560);D.who('voss',480,520,1.3,{mood:'smug',t,look:[.7,0]});clockF(1330,520,300,5,0);if(u>1.3){L([[1060,250],[1600,790]],50,'#e0301e',14);L([[1600,250],[1060,790]],50,'#e0301e',14)}});
add('e19',(t,u)=>{cam(960,540,1.03+u*.02);nst(t,900);at(960,880,1.0,sin(t*17)*.008,()=>truck('VOSS','#f7f4ec','#e2dccb','#d99a1e'));digi('4:30')});
W('e19',.26,(t,u)=>{cam(960,540,1.03+u*.03);nst(0,0);at(960,880,1.0,sin(t*30)*.01*max(0,1-u),()=>truck('VOSS','#f7f4ec','#e2dccb','#d99a1e'));for(let i=0;i<3;i++){const v=(t*.8+i/3)%1;X().globalAlpha=.6*(1-v);E(590-v*120,930-v*80,20+v*50,18+v*40,'#8a86a0',0);X().globalAlpha=1}digi('4:50');big('EMPTY',t,fr('e19',.26)+.6,960,300,170,'#ff6a50')});
W('e19',.56,(t,u)=>{cam(960,540,1.03+u*.03);nst(t,760);runP('eli',900,1010,1.0,t,{...U,mood:'strain',sweat:1,arms:[[-190,290,-120+sin(t*13)*120,210],[200,260,250,120]]});const j=-abs(sin(t*13))*14;at(1150,640+j,1.0,.12,()=>lamp5());digi('4:5'+min(9,5+floor(u*1.4)))});
add('e20',(t,u)=>{cam(960,540,1.06+u*.04);gN(t);one('walt',960,500,1.6,t,{mood:u>1.3?'worry':'flat',look:[.6,u>1.3?.4:0]});digi('4:59')});
add('e21',(t,u)=>{cam(960,540,1.06+u*.04);gN(t);one('eli',760,520,1.55,t,{...U,mood:'worn',sweat:1,look:[-.5,0]});at(1330,960,1.5,.06,()=>lamp5());hand(1325,800,62,C.eli.skin)});
add('e22',(t,u)=>{cam(960,540,1.03+u*.03);offW(t);D.who('voss',960,430,1.25,{mood:'flat',t,look:[u>1.9?-.7:.5,.3]});deskV();const v=ez((u-.1)/.4);at(1240,mix(200,760,v),1.1,0,()=>lamp5());if(u<1.2)hand(1240,mix(60,620,v)-ez((u-.7)/.4)*700,56,C.eli.skin);digi('6:00')});
W('e22',.56,(t,u)=>{cam(960,540,1.14+u*.09);off(t);one('voss',960,490,1.8,t,{mood:u>1?'angry':'flat',mute:1,look:[0,0]})});

// ===== the crew =====
const washUp=(t,u,o={})=>{cam(920,500,1.0+u*.015);st(t,o.n||3);const a=760,ln=q=>1040-(q-120)*.543;at(a,ln(a)-150,.78,SLP*.5+sin(t*6)*.008,()=>washer(t));full('mov1',520-(o.sw?0:0),tr(520)+4,.68,{mood:o.dm||'strain',t,sweat:1,look:[.6,-.2],open:say('mov1',t),tilt:o.kn?-.1:0,arms:[[-120,280,120,250],[230,300,230,170]],aw:88});full(o.r||'mov2',1120,tr(1120)+4,.66,{mood:'strain',t,sweat:1,look:[-.6,.3],open:0,arms:[[-250,280,-230,400],[150,330,-90,450]],aw:84})};
add('f1',(t,u)=>{washUp(t,u);dayCard(t,A('f1'),'DAY 112')});
W('f1',.62,(t,u)=>{cam(960,560,1.05+u*.04);shake(t,fr('f1',.62)+.35,.4,20);burst(t,'#7a1f2a','#8c2a34',960,560);const k=u>.35?40:0;L([[960,-100],[900,420+k],[960,1200]],190,'#39405e',15);if(k){for(let i=0;i<7;i++){const q=-2.6+i*.55;L([[900+cos(q)*170,460+sin(q)*170],[900+cos(q)*260,460+sin(q)*260]],22,'#ffe21f',9)}big('CRACK',t,fr('f1',.62)+.35,1450,300,180,'#fff')}});
add('f2',(t,u)=>{cam(960,540,1.08+u*.03);st(t,0);one('mov1',960,510,1.6,t,{mood:'worry',sweat:1,look:[.4,.1]})});
W('f2',.52,(t,u)=>{cam(1440,500,1.5+u*.05);wall(t,{f:1});R(1380,716,220,82,6,'#ffe9a8',9);T('DALE',1490,759,54,'#c8321f',{st:0})});
add('f3',(t,u)=>{cam(960,540,1.06+u*.03);st(t,0);one('eli',960,510,1.6,t,{...U,mood:'flat',mute:1,look:[-.4,.5]})});
W('f3',.6,(t,u)=>{cam(960,540,1.06+u*.05);fill(G(0,1080,'#cbb58e','#a88a60'));full('dad',960,1020,1.0,{mood:'sad',t,tilt:-.05,look:[0,.5],arms:[[-210,330,-120,500],[240,330,240,400]],aw:84});L([[1200,560],[1230,1020]],22,'#8a5230',8);fill('rgba(140,90,30,.25)')});
add('f4',(t,u)=>{cam(920,500,1.0+u*.015);st(t,3);const ln=q=>1040-(q-120)*.543;at(760,ln(760)-150,.78,SLP*.5,()=>washer(t));full('eli',520,tr(520)+4,.68,{...U,mood:'strain',t,sweat:1,look:[-.3,-.2],arms:[[-120,280,120,250],[230,300,230,170]],aw:74});full('mov1',230,tr(230)+4,.62,{mood:'sad',t,look:[.7,0],arms:AC.REST,aw:88});full('mov2',1120,tr(1120)+4,.66,{mood:'strain',t,look:[-.6,.3],arms:[[-250,280,-230,400],[150,330,-90,450]],aw:84})});
W('f4',.55,talk(stB(0),'eli','cool',{...U,s:1.6,f:'ots',w:'mov1',look:[-.5,0]}));
add('f5',(t,u)=>{cam(960,540,1.06+u*.03);yard(t,{tx:960});one('mov2',960,520,1.55,t,{mood:'worry',look:[-.4,.1],g:'palm'})});
add('f6',(t,u)=>{cam(960,540,1.08+u*.05);yard(t,{tx:960});one('eli',960,510,1.6,t,{...U,mood:'cool',look:[.4,0]})});
add('f7',(t,u)=>{cam(960,540,1.05+u*.03);yard(t,{tx:960});D.who('mov2',1330,540,1.35,{mood:'happy',t,look:[-.7,.2]});D.who('eli',560,560,1.35,{...U,mood:'happy',t,look:[.7,.2]});at(mix(1250,950,ez((u-.9)/.6)),880,.62,0,()=>sandwich())});
W('f7',.4,(t,u)=>{cam(960,540,1.04+u*.02);yard(t,{tx:1500});for(const [k,a,b] of[['mov1',600,0],['eli',1050,1]]){full(k,a,1020,.95,{...(b?U:{}),mood:'worn',t:t+b,blink:1,tilt:.16+sin(t*1.5+b)*.05,arms:AC.REST,aw:b?72:88});for(let i=0;i<3;i++){const v=(t*.5+i/3+b*.2)%1;X().globalAlpha=1-v;T('Z',a+150+v*70,420-v*260,60+i*16,'#8fe0ff');X().globalAlpha=1}}});
W('f7',.72,(t,u)=>{cam(960,540,1.06+u*.04);yard(t,{tx:960});one('gus',960,520,1.5,t,{mood:'flat',mute:1,look:[.3,-.1]})});
add('f8',talk(t=>yard(t,{tx:960}),'gus','flat',{s:1.55,f:'ots',w:'eli',wb:'vu',look:[-.5,0]}));
W('f8',.34,(t,u)=>{cam(960,540,1.04+u*.05);fill(G(0,1080,'#c9a878','#8f6e48'));P('M-100,760 L960,330 L2020,760 V1200 H-100Z','#8a4a34',14);R(1180,360,130,200,4,'#7a4030',12);full('gus',620,760,.62,{mood:'worry',t,look:[.8,-.2],arms:AC.REST,aw:88});const q=1;L([[1624,-60],[1624,420]],15,'#e3c78f',6);full('dad',1500,760,.6,{body:'mover',mood:'flat',t,look:[.5,-.4],sleeve:'#f7f4ec',arms:[[240,200,200,-40],[200,100,212,-170]],aw:84});fill('rgba(140,90,30,.25)')});
W('f8',.66,(t,u)=>{cam(960,540,1.14+u*.07);yard(t,{tx:960});one('gus',960,500,1.75,t,{mood:'worry',look:[sin(t*2.4)*.6,0]})});
add('f9',talk(t=>yard(t,{tx:960}),'eli','shock',{...U,s:1.75,look:[.4,0]}));
add('f10',(t,u)=>{cam(960,540,1.04+u*.05);yard(t,{tx:960});three(t,640,1.0,'shock',{look:[0,0],x0:330,dx:630});x0('rgba(20,10,40,.45)',-600,-600,3200,2400);one('voss',960,480,1.5,t,{mood:'smug',look:[0,0]})});

// ===== day 120 =====
add('g1',(t,u)=>{cam(960,540,1.04+u*.03);hqOut(t,1);dayCard(t,A('g1'),'DAY 120');if(u>1.2)drops(t,0,min(41,floor((u-1.2)*32)))});
W('g1',.44,(t,u)=>{cam(960,540,1.06+u*.04);fill(G(0,1080,'#6a5a88','#4a3f6a'));at(960,560,2.3,0,()=>mug(t));for(const q of[-1,1])hand(960+q*225+sin(t*33)*13,620,92,C.eli.skin)});
W('g1',.76,(t,u)=>{cam(960,540,1.1+u*.06);hqOut(t,1);one('eli',960,530,1.6,t,{...U,mood:'worn',mute:1,look:[.1,-.2]});big('1 JOB LEFT',t,fr('g1',.76)+.5,960,960,140)});
const lob=(t,o={})=>{fill(G(0,1080,'#dfe5f0','#aab4c8'));for(const a of[180,1620])R(a,-50,150,1000,4,'#f6f8fc',11);R(700,60,520,830,8,'#b8c0d4',14);L([[960,66],[960,886]],9,INK,0);R(880,-10,160,56,10,'#17101f',7);T(o.br?'X':'1',960,18,40,o.br?'#ff4a3c':green,{st:0});x0('#8f9ab2',-600,890,3200,900);x0('#c9d1e0',-600,890,3200,12)};
add('g2',(t,u)=>{cam(960,540,1.05+u*.03);lob(t);one('voss',960,500,1.5,t,{mood:'happy',look:[-.2,0],g:'palm'});at(960,500-262,1,.1,()=>{P('M0,-150 L80,30 H-80Z','#e0301e',11);E(0,-150,20,20,'#ffe21f',8);for(const [a,b] of[[-20,-40],[24,0],[-34,10]])E(a,b,9,9,'#ffe21f',0)})});
add('g3',(t,u)=>{cam(960,mix(860,440,ez(u/1.3)),1.25);lob(t);at(960,1010,1.15,0,()=>statue())});
add('g4',(t,u)=>{cam(960,540,1.05+u*.03);lob(t);at(1420,1060,1.05,0,()=>statue());one('gus',640,520,1.45,t,{mood:'flat',look:[.8,-.2]})});
add('g5',(t,u)=>{cam(960,540,1.07+u*.03);lob(t);one('voss',960,500,1.55,t,{mood:'smug',look:[-.3,0],g:'point'})});
W('g5',.45,(t,u)=>{cam(960,mix(760,225,ez(u/1.4)),1.25);hqOut(t,1);at(960,42,.28,0,()=>statue());arr(1500,600,1500,40,'#ffe21f');digi('MIDNIGHT')});
add('g6',talk(t=>lob(t),'eli','flat',{...U,s:1.7,look:[.4,0]}));
add('g7',talk(t=>lob(t),'voss','smug',{s:1.65,look:[-.4,0]}));
add('g8',talk(t=>lob(t),'eli','worry',{...U,s:1.85,look:[.4,0]}));
add('g9',(t,u)=>{cam(960,540,1.14+u*.05);lob(t,{br:u>1.3});one('voss',960,490,1.75,t,{mood:'smug',look:[0,0]})});
addAt(B('g9')+.02,'g9',(t,u)=>{cam(960,540,1.3);lob(t,{br:u>.3});shake(t,B('g9')+.3,.3,20);if(u>.2){L([[1160,300],[1180,620]],40,'#59647d',11);}big('CLUNK',t,B('g9')+.3,800,520,190,'#fff')});
add('g10',(t,u)=>{cam(960,540,1.05+u*.02);lob(t);full('voss',380,1020,.95,{mood:'smug',t,look:[.8,0],open:say('voss',t),arms:[[-190,330,-165,480],[250,290,330,190]],aw:80});[['mov1',900],['mov2',1290],['gus',1660]].forEach(([k,a],i)=>full(k,a,1020,.85,{mood:'worry',t:t+i,look:[-.7,0],arms:AC.REST,aw:88}))});
W('g10',.45,(t,u)=>{cam(960,540,1.15+u*.07);lob(t);one('voss',960,490,1.75,t,{mood:'flat',look:[.2,0]})});
add('g11',(t,u)=>{const k=min(2,floor(u/1.15));cam([520,960,1400][k],480,1.7);lob(t);['mov1','mov2','gus'].forEach((w,i)=>D.who(w,520+i*440,520,.98,{mood:'sad',t:t+i,look:i===2&&u>2.4?[0,0]:[0,.9]}))});
W('g11',.56,(t,u)=>{cam(960,540,1.03+u*.03);lob(t);['mov1','mov2','gus'].forEach((w,i)=>{const a=1000+i*300+u*150;full(w,a,1020,.85,{mood:'sad',t:t+i,walk:t*6+i,look:[.8,.5],arms:AC.REST,aw:88})});D.who('eli',420,600,1.2,{...U,mood:'sad',t,look:[.8,0]})});
add('g12',(t,u)=>{cam(960,540,1.04+u*.03);lob(t);at(1290,1020,1.05,0,()=>statue());full('eli',640,1020,1.0,{...U,mood:'flat',t,look:[.8,-.2],arms:AC.REST,aw:72})});
W('g12',.56,(t,u)=>{cam(960,mix(700,300,ez(u/2)),1.1);st(t,0);at(960,0,1,0,()=>{});big('240 STAIRS',t,fr('g12',.56)+.3,960,420,190)});

// ===== up =====
add('h1',(t,u)=>{cam(960,540,1.05+u*.03);burst(t,'#39456e','#424f7c',960,560);at(1340,1060,1.0,0,()=>statue());D.who('eli',560,540,1.35,{...U,mood:'worry',t,look:[.8,-.2]});if(u>1.5)big('600 LB > ME',t,A('h1')+1.5,620,950,120,'#fff',0)});
W('h1',.34,(t,u)=>{climb(t,u,{n:1})});
W('h1',.64,(t,u)=>{cam(960,540,1.04+u*.02);burst(t,'#c8622b','#d8733a',960,560);const v=(u*.5)%1;for(const q of[-90,-30,30,90])L([[1300+q,170],[1300+q,690-v*90]],15,'#e3c78f',5);S2.block?S2.block(1300,150,1.1,t*3):pulley(1300,150,90,t*3);at(1300,1100-v*90,.5,0,()=>statue());hand(700,mix(420,780,v),80,C.eli.skin);L([[700,-100],[700,mix(420,780,v)]],20,'#e3c78f',7);hand(700,mix(420,780,v),80,C.eli.skin);big('1 FT',t,fr('h1',.64)+.5,1650,640,110,green);big('4 FT',t,fr('h1',.64)+1.3,400,560,150)});
add('h2',(t,u)=>{climb(t,u,{n:1})});
W('h2',.16,(t,u)=>{climb(t,u+1,{n:2,cx:1150,cy:380,z:1.5,mood:'strain'})});
W('h2',.38,(t,u)=>{climb(t,u,{n:4,body:u>.9?'gray':'vu'});if(u>.9){const v=cl((u-.9)/1);at(mix(1235,500,v),mix(260,1000,v*v)-v*120,.5,v*3,jacketC)}});
W('h2',.58,(t,u)=>{cam(960,540,1.06+u*.04);st(t,6,{nx:960,ny:-400});at(1330,1290,1.45,0,()=>statue());one('eli',640,540,1.5,t,{...GR,mood:'worn',mute:1,sweat:1,look:[.7,-.1]});big('HELLO.',t,fr('h2',.58)+.9,960,140,110,'#fff',0)});
W('h2',.78,(t,u)=>{climb(t,u,{n:8,body:'gray',mood:'worn',hold:1})});
const stF=(t,u,z)=>{cam(960,540,z+u*.05);st(t,8,{nx:330,ny:250});at(960,1670,1.75,0,()=>statue({open:say('sta',t)}));};
add('h3',(t,u)=>{stF(t,u,1.05)});
add('h4',(t,u)=>{cam(960,540,1.06+u*.04);st(t,8);one('eli',960,520,1.6,t,{...GR,mood:'worn',sweat:1,look:[-.6,.1]})});
add('h5',(t,u)=>{stF(t,u,1.25)});
add('h6',(t,u)=>{climb(t,u,{n:11,body:'gray',mood:'worn'});digi('11:00')});
W('h6',.44,(t,u)=>{cam(960,540,1.1+u*.06);st(t,0);one('eli',960,510,1.65,t,{...GR,mood:u>1.8?'worry':'worn',mute:1,sweat:1,look:[.8,.6]});big('…',t,fr('h6',.44)+.8,1560,600,160,'#ff6a50',0)});
add('h7',(t,u)=>{climb(t,u,{n:11,body:'gray',mood:'strain',hold:1});big('20 LEFT',t,A('h7')+.4,960,900,150)});
W('h7',.42,(t,u)=>{cam(960,540,1.06+u*.05);fill(G(0,1080,'#4a5578','#2b3152'));L([[1160,-100],[1160,1200]],46,'#e3c78f',12);const v=ez(u/.5);L([[-100,900],[300,800],[mix(500,800,v),620]],130,C.eli.skin,13);at(mix(560,880,v),580,1,sin(t*25)*.03,()=>{for(let i=0;i<4;i++)L([[40,-90+i*58],[170+(i%2)*14,-110+i*66]],46,C.eli.skin,11);R(-130,-130,210,270,80,C.eli.skin,13);L([[-30,-120],[40,-210]],50,C.eli.skin,11)})});
add('h8',(t,u)=>{cam(880,mix(340,450,ez(u/3)),.95+u*.03);st(t,11,{nx:1640,ny:880});shake(t,A('h8'),3,12);const v=cl(u/3.1),a=mix(1050,560,v*v),y=1040-(a-120)*.543;at(a,y,1,SLP,dolly);at(a,y-34,.85,-.16-.3*v,()=>statue());for(let i=0;i<5;i++)L([[a+220+i*40,y-560+i*90],[a+400+i*50,y-650+i*80]],12,'#fff',0);full('eli',330,tr(330)+4,.72,{...GR,mood:'shock',t,sweat:1,look:[.8,-.5],arms:[[-230,260,-160,90],[230,260,160,90]],aw:72})});
add('h9',(t,u)=>{cam(960,540,1.2+u*.03);st(t,0);one('eli',960,520,1.75,t,{...GR,mood:'shock',mute:1,sweat:1,look:[.5,-.4]});big('1 SECOND',t,A('h9')+.3,960,940,150)});
W('h9',.36,(t,u)=>{cam(960,540,1.04+u*.03);burst(t,'#1f6f5a','#268068',960,560);D.who('eli',500,560,1.3,{...GR,mood:'happy',t,look:[.7,0]});arr(1000,900,660,900,'#ffe21f');const d=cl((u-.9)/.5);at(mix(1350,1130,d),mix(1020,930,d),.85,d*1.5,()=>statue());if(u>1.4)big('CRASH',t,fr('h9',.36)+1.4,1400,330,170,'#fff')});
W('h9',.72,(t,u)=>{cam(960,540,1.04+u*.04);burst(t,'#1f6f5a','#268068',960,560);full('eli',520,1020,1.0,{...GR,mood:'cool',t,look:[.4,0],arms:[[-250,120,-230,-60],[250,120,230,-60]],aw:72});pop(t,fr('h9',.72)+.5,1330,540,()=>{R(-280,-130,560,260,14,'#f4ead0',13);T('CLOSED',0,6,128,'#c8321f',{st:0})},.05)});
add('h10',(t,u)=>{cam(960,540,1.25+u*.14);st(t,0);x0('rgba(20,10,40,.35)',-600,-600,3200,2400);one('eli',960,510,1.75,t,{...GR,mood:'angry',sweat:1,mute:1,look:[.4,-.3]})});
const HT=B('h10')+.25;
addAt(HT,'h10',(t,u)=>{if(u<.1){fill('#fff');return}cam(760,470,1.1+u*.03);shake(t,HT+.1,.7,40);pinned(t,{mood:'shock',q:9});if(u>.1)for(let i=0;i<10;i++){const q=i*PI/5;L([[640+cos(q)*(230+u*300),540+sin(q)*(230+u*300)],[640+cos(q)*(310+u*420),540+sin(q)*(310+u*420)]],20,'#ffe21f',9)}});
add('h11',(t,u)=>{cam(960,540,1.05+u*.05);burst(t,'#12324a','#163c58',960,560);at(960,560,1.2,0,()=>xray(t,2))});
W('h11',.52,(t,u)=>{cam(600,420,1.9+u*.04,.5);pinned(t,{mute:1,mood:'strain'})});

// ===== nobody lifts alone =====
add('i1',(t,u)=>{face2(t,u,{z:1.6,mood:'flat',look:[0,0]})});
add('i2',(t,u)=>{face2(t,u,{z:1.75,mood:'worry',look:[.8,-.5],mute:1})});
W('i2',.5,(t,u)=>{cam(960,540,1.06+u*.04);elev(t,ez((u-.5)/.7),()=>full('voss',960,1010,1.15,{mood:'smug',t,look:[0,0],arms:AC.REST,aw:80}));if(u>.45)big('DING',t,fr('i2',.5)+.45,1610,330,130)});
add('i3',(t,u)=>{face2(t,u,{z:1.8,mood:'angry',look:[.7,-.5]})});
add('i4',(t,u)=>{cam(960,540,1.15+u*.05);elev(t,1,()=>{});one('voss',960,490,1.65,t,{mood:'smug',look:[-.3,.3]})});
add('i5',(t,u)=>{cam(960,540,1.07+u*.02);st(t,12,{nx:330,ny:250});one('voss',960,500,1.55,t,{mood:'smug',look:[-.4,.5],g:'palm'})});
W('i5',.48,(t,u)=>{cam(960,540,1.06+u*.04);st(t,0);one('voss',620,480,1.45,t,{mood:'smug',look:[.5,.4]});at(1330,560,1.05,.04,()=>paper({h:'I QUIT'}));hand(1110,760,62,C.voss.skin)});
W('i5',.8,(t,u)=>{face2(t,u,{z:1.9,mute:1,mood:'strain',look:[.6,-.6]})});
add('i6',(t,u)=>{cam(560,540,2.0+u*.03,.5);pinned(t,{mute:1,mood:'strain',look:[-.5,-.4]})});
W('i6',.44,(t,u)=>{face2(t,u,{z:1.75,mute:1,mood:'sad',look:[0,.2]});digi('11:40')});
add('i7',(t,u)=>{cam(960,540,1.2+u*.1);st(t,0);x0('rgba(20,10,40,.3)',-600,-600,3200,2400);one('voss',960,490,1.8,t,{mood:'flat',look:[0,.2]})});
add('i8',(t,u)=>{face2(t,u,{z:1.85,mute:1,mood:'shock',look:[-.8,.2]})});
W('i8',.45,(t,u)=>{cam(900+u*110,370-u*60,1.15);shake(t,fr('i8',.45),2,7);st(t,9);[['mov1',430],['mov2',760],['gus',1090]].forEach(([k,a],i)=>{const q=a+u*150;full(k,q,1040-(q-120)*.543+20-abs(sin(t*11+i))*16,.66,{mood:'strain',t,walk:t*10+i,stride:110,look:[.7,-.5],arms:[[-240,260,-170,140],[240,260,170,140]],aw:90})})});
add('i9',(t,u)=>{cam(900,480,1.05+u*.04);st(t,11,{nx:1560,ny:860});[['gus',330],['mov2',620],['mov1',940]].forEach(([k,a],i)=>full(k,a,tr(a)+4,.74,{mood:k==='mov1'?'shock':'worry',sweat:1,t:t+i,look:[.8,-.4],open:say(k,t),arms:[[-240,300,-180,440],[240,300,180,440]],aw:90}))});
add('i10',(t,u)=>{face2(t,u,{z:1.7,mood:'happy',look:[-.7,.2]})});
add('i11',(t,u)=>{cam(960,540,1.07+u*.04);st(t,11);D.who('mov1',420,620,1.05,{mood:'cool',t,sweat:1,look:[.5,0]});D.who('gus',1510,600,1.05,{mood:'cool',t,look:[-.5,0]});one('mov2',960,520,1.5,t,{mood:'flat',sweat:1,look:[.3,-.1]})});
add('i12',(t,u)=>{cam(960,540,1.12+u*.06);st(t,12);one('voss',960,490,1.7,t,{mood:'angry',look:[-.4,.3],g:'point'})});
add('i13',(t,u)=>{cam(960,540,1.07+u*.07);st(t,0);one('gus',960,510,1.6,t,{mood:u>1.8?'happy':'flat',look:[.3,-.1]})});
add('i14',(t,u)=>{carry(t,u,{stop:1,eli:0,cx:mix(1060,900,ez(u/3)),cy:mix(300,330,ez(u/3)),z:mix(1.2,.95,ez(u/3))})});
W('i14',.54,(t,u)=>{cam(960,540,1.06+u*.05);burst(t,'#1f6f5a','#268068',960,560);fan(t,30);D.who('gus',960,640,1.5,{mood:'strain',t,sweat:1,look:[0,-.6]});L([[1180,900],[1330,640],[1200,300]],96,'#f7f4ec',12);hand(1200,280,60,C.gus.skin);at(1500,170,1.25,-PI/2,()=>statue());big('HO HO',t,fr('i14',.54)+1.6,420,880,130,'#fff')});
add('i15',(t,u)=>{cam(960,540,1.05);x0('#c8622b',-600,-600,3200,2400);one('gus',960,530,1.7,t,{mood:'strain',sweat:1});big('LEGS',t,A('i15')+.1,960,960,170,'#ffe21f',0)});
add('i16',(t,u)=>{cam(960,540,1.05);x0('#2f6fd0',-600,-600,3200,2400);one('mov1',960,530,1.7,t,{mood:'strain',sweat:1});big('PLAN',t,A('i16')+.1,960,960,170,'#ffe21f',0)});
add('i17',(t,u)=>{cam(960,540,1.05);x0('#1f6f5a',-600,-600,3200,2400);one('mov2',960,530,1.7,t,{mood:'strain',sweat:1});big('LUNCH',t,A('i17')+.1,960,960,170,'#ffe21f',0)});
add('i18',(t,u)=>{carry(t,u,{});big(u<1?'19':u<1.9?'18':'17',t,A('i18')+(u<1?.1:u<1.9?1:1.9),1260,780,190)});
W('i18',.5,(t,u)=>{cam(960,540,1.08+u*.04);st(t,0);one('eli',960,510,1.6,t,{...GR,mood:'cool',mute:0,sweat:1,look:[-.5,.2]});big(String(max(4,12-floor(u*3))),t,fr('i18',.5),1560,300,230)});
add('i19a',(t,u)=>{carry(t,u,{slip:cl(u/2),z:.97});digi('11:52')});
W('i19a',.3,(t,u)=>{cam(960,540,1.05+u*.04);fill(G(0,1080,'#4a5578','#2b3152'));at(1500,600,1.9,-PI/2,()=>at(0,500,1,0,()=>statue()));const v=ez(u/1.6)*60;for(const q of[-1,1])hand(960+q*210+v*1.2,760+v,110,C.mov2.skin);for(let i=0;i<4;i++)L([[700+i*190,930],[700+i*190,980]],13,'#8fe0ff',5)});
W('i19a',.45,(t,u)=>{cam(960,540,1.12+u*.07);st(t,12);one('voss',960,490,1.7,t,{mood:u>.7?'smug':'flat',mute:1,look:[-.5,.3]})});
W('i19a',.66,(t,u)=>{cam(960,540,1.06+u*.04);shake(t,fr('i19a',.66)+.25,.3,16);fill(G(0,1080,'#4a5578','#2b3152'));L([[-100,820],[2100,300]],48,'#e3c78f',13);const v=ez(u/.25);L([[2100,1300],[1700,900],[mix(1700,1180,v),mix(800,520,v)]],120,'#2aa79b');hand(mix(1700,1160,v),mix(800,515,v),100,C.mom.skin);L([[2100,800],[1800,560],[mix(1900,1430,v),mix(560,455,v)]],120,'#2aa79b');hand(mix(1900,1420,v),455,100,C.mom.skin)});
W('i19a',.84,(t,u)=>{cam(960,540,1.05+u*.06);st(t,12);full('mom',960,1120,1.25,{mood:'angry',t,look:[-.4,.2],arms:[[-190,290,-130,300],[190,250,90,220]],aw:66});L([[-100,1100],[810,745],[1080,700],[2000,420]].slice(0,2),26,'#e3c78f',9);L([[1075,715],[2000,420]],26,'#e3c78f',9);hand(1072,716,46,C.mom.skin);hand(800,748,46,C.mom.skin)});
add('i19b',(t,u)=>{cam(960,540,1.1+u*.05);st(t,12);one('mom',960,500,1.65,t,{mood:u>2?'cool':'angry',look:[.4,-.1]})});
add('i19',(t,u)=>{cam(960,540,1.04+u*.03);roof(t);at(960,mix(600,850,ez(u/1.2)),.85,0,()=>statue());for(const [k,a] of[['gus',420],['mov1',1480]])full(k,a,1010,.85,{mood:'strain',sweat:1,t,look:[a<960?.7:-.7,-.2],arms:a<960?[[-230,320,-190,460],[250,240,300,120]]:[[-250,240,-300,120],[230,320,190,460]],aw:88});digi('11:58')});
W('i19',.5,(t,u)=>{cam(960,540,1.04+u*.04);roof(t);onRoof(t,960,.85);for(const a of[250,560,1420,1700])at(a,800,1,0,()=>pigeon(t+a));fan(t,30);big('0 DROPS',t,fr('i19',.5)+.9,960,980,160,green)});
add('i20',(t,u)=>{cam(960,500,1.5+u*.05);roof(t);at(960,1240,1.25,0,()=>statue());const v=cl(u/1.2);at(mix(300,960,ez(v)),mix(-60,248,ez(v)),.85,0,()=>pigeon(t));if(u>2.2){const d=cl((u-2.2)/.35);L([[925,262],[925,262+170*d]],30,'#fff',7);L([[968,262],[968,262+80*d]],24,'#fff',7);E(945,262,52,20,'#fff',7);L([[925,262],[925,262+165*d]],28,'#fff',0);L([[968,262],[968,262+76*d]],22,'#fff',0)}});

// ===== the signature =====
const rT=t=>{roof(t);onRoof(t,1560,.8)};
add('j1',(t,u)=>{cam(960,540,1.06+u*.03);rT(t);const a=1;at(1560,850-.8*760,.6,0,()=>pigeon(t));one('voss',760,460,1.4,t,{mood:'flat',mute:1,look:[sin(t*5)*.6,.8]});at(760,960,.62,0,()=>paper());for(const q of[-1,1])hand(760+q*196,920,50,C.voss.skin)});
W('j1',.42,(t,u)=>{cam(960,600,1.1+u*.05);desk('#4a5578','#3d4768');at(960,540,1.15,-.03,()=>paper({v:1,sig:cl((u-.3)/1.1)}));const q=cl((u-.3)/1.1);at(mix(770,1130,q),830+sin(t*24)*12*(q<1),1,.5,()=>{R(-14,-240,28,220,6,'#d9a53a',8);P('M-14,-26 L0,10 L14,-26Z','#2b2438',7)})});
W('j1',.68,(t,u)=>{cam(960,540,1.04+u*.04);gymFront(t);pop(t,fr('j1',.68)+.15,960,560,()=>{R(-520,-170,1040,340,16,'#fff',15,'#2f7a55');T('OWNER',0,-90,70,INK,{st:0});T('WALTER HAYES',0,50,118,'#2f7a55',{st:0})},-.03);fan(t,24)});
add('j2',(t,u)=>{cam(960,540,1.08+u*.03);roof(t);one('voss',960,500,1.6,t,{mood:'smug',look:[-.4,.1]})});
W('j2',.55,(t,u)=>{cam(960,540,1.06+u*.04);roof(t);D.who('eli',960,540,1.55,{...GR,mood:'strain',t,sweat:1,look:[.5,0]});L([[700,1100],[800,820],[1130,760]],70,C.eli.skin,10);hand(1150,760,54,C.eli.skin);for(let i=0;i<5;i++){const q=-1.2+i*.5;L([[1230+cos(q)*120,720+sin(q)*120],[1230+cos(q)*180,720+sin(q)*180]],15,'#ff4a3c',6)}});
add('j3',(t,u)=>{cam(960,540,1.22+u*.12);roof(t);one('voss',960,490,1.85,t,{mood:'smug',look:[0,0]})});

// ===== the doctor =====
const HX=(t,k=2)=>{hosp(t);at(1480,500,.85,0,()=>xray(t,k))};
add('k1',(t,u)=>{cam(960,540,1.04+u*.03);hosp(t);at(760,520,.9,0,()=>xray(t,1));at(1440,520,.9,0,()=>xray(t,2));dip(u)});
W('k1',.56,(t,u)=>{cam(960,540,1.06+u*.04);HX(t);one('doc',700,500,1.5,t,{mood:'worry',mute:1,look:[.9,0]})});
add('k2',(t,u)=>{cam(960,540,1.07+u*.03);HX(t);one('doc',700,500,1.55,t,{mood:'flat',look:[-.3,.2]})});
add('k3',talk(hosp,'eli','worn',{...GW,s:1.65,look:[.4,-.1]}));
add('k4',(t,u)=>{cam(960,540,1.15+u*.09);HX(t);one('doc',800,500,1.7,t,{mood:'sad',look:[0,0]})});
addAt(B('k4')+.04,'k4',(t,u)=>{cam(960,540,1.2+u*.06);hosp(t);one('eli',960,500,1.8,t,{...GW,mood:'shock',mute:1,look:[0,0]})});
add('k5',(t,u)=>{cam(960,540,1.06+u*.05);hosp(t);at(960,540,1.3,0,()=>xray(t,2));for(const [a,b,i] of[[1012,397,0],[1085,553,1]])if(u>.5+i*.4)E(a,b,70+sin(t*6)*6,70+sin(t*6)*6,0,14,'#ffe21f')});
W('k5',.27,(t,u)=>{cam(960,540,1.05+u*.04);burst(t,'#3f9aa8','#4aa8b6',960,560);at(960,470,1.5,sin(t*2)*.03,()=>sandwich());big('MAXIMUM',t,fr('k5',.27)+.5,960,860,170,'#fff')});
W('k5',.63,(t,u)=>{cam(960,540,1.12+u*.06);hosp(t);one('doc',960,500,1.7,t,{mood:'sad',look:[-.2,.1]});big(u>1.1?'FOREVER?':'6 MONTHS',t,u>1.1?fr('k5',.63)+1.1:fr('k5',.63)+.1,960,970,150,u>1.1?'#ff6a50':'#fff')});
add('k6',(t,u)=>{cam(960,540,1.03+u*.05);hosp(t);x0('rgba(20,16,60,.4)',-600,-600,3200,2400);full('eli',960,1120,1.05,{...GW,mood:'sad',t,look:[0,.6],arms:[[-200,320,-180,470]],aw:66})});
add('k7',(t,u)=>{cam(960,540,1.2+u*.08);hosp(t);one('eli',960,500,1.8,t,{...GW,mood:'shock',look:[0,0]})});
add('k8',(t,u)=>{cam(960,540,1.06+u*.03);hosp(t);clockF(1400,420,230,4,36);one('doc',680,500,1.5,t,{mood:'flat',look:[.6,-.2]});digi('4:36')});
const gR=(t,u,o={})=>{const q=sin(t*13);full('eli',o.x||960,(o.y||1010)-abs(q)*14,o.s||1,{...GW,mood:o.m||'strain',t,sweat:1,walk:t*13,stride:130,pant:C.eli.skin,look:[.8,0],arms:[[-190,290,-120+q*120,210]],aw:66})};
add('k9',(t,u)=>{cam(960,540,1.03+u*.02);nst(t,800);gR(t,u);big('2 MILES',t,A('k9')+.1,400,300,120,'#fff');digi('4:4'+min(9,floor(u*4)))});
W('k9',.44,(t,u)=>{cam(960,540,1.04+u*.03);nst(0,0);x0('#3a3f66',-600,860,3200,40);full('oka',1500,1010,.85,{mood:'shock',t,look:[-.8,0],arms:[[-210,260,-120,60],[210,260,120,60]]});at(1180,1010,.9,0,()=>dog(t));gR(t,u,{x:mix(-100,1150,cl(u/1.7)),s:.9,m:'worry'})});
W('k9',.72,(t,u)=>{cam(960,540,1.06+u*.05);nst(t,800);D.who('eli',960,560+abs(sin(t*13))*-12,1.65,{...GW,mood:'flat',t,sweat:1,look:[0,0]});pop(t,fr('k9',.72)+.5,960,960,()=>{R(-420,-64,840,128,10,INK,0);T('NOT SHOWN',0,4,96,'#fff',{st:0})})});

// ===== day 121, five o'clock =====
add('l1',(t,u)=>{cam(960,540,1.06+u*.03);gN(t);clockF(1480,480,210,4,59.97);one('walt',760,500,1.6,t,{mood:'flat',look:[.6,-.1]});digi('4:59:58')});
add('l2',(t,u)=>{cam(960,540,1.05+u*.03);gN(t);one('eli',1320,520,1.4,t,{...GW,mood:'worn',mute:1,sweat:1,look:[-.6,0]});D.who('walt',560,500,1.4,{mood:'sad',t,look:[.8,.5]})});
W('l2',.5,(t,u)=>{cam(960,540,1.14+u*.07);gN(t);one('walt',960,490,1.75,t,{mood:'sad',look:[.4,.6]})});
add('l3',(t,u)=>{cam(960,540,1.05+u*.04);gN(t);D.who('walt',960,400,1.35,{mood:u>2?'shock':'flat',t,look:[sin(t*4)*.5,.8]});at(960,980,.75,0,()=>paper({v:1,sig:1,h:'YOURS'}));for(const q of[-1,1])hand(960+q*236,930,56,C.walt.skin)});
W('l3',.64,(t,u)=>{cam(960,540,1.06+u*.04);gN(t);R(560,230,800,620,10,'#8a5230',16);at(960,540,.78,0,()=>{X().scale(1.1,.88);paper({v:1,sig:1,h:'YOURS'})});const v=ez(u/.4);hand(mix(1500,1310,v),800,72,C.walt.skin)});
add('l4',talk(gN,'eli','sad',{...GW,s:1.65,look:[-.4,.1]}));
W('l4',.36,(t,u)=>{cam(960,540,1.04+u*.04);gN(t);barbell(960,860,480,0,0);full('eli',960,1020,.92,{...GW,mood:'sad',t,look:[0,.7],arms:[[-210,320,-190,490]],aw:66});H(t,121);big('244 DAYS',t,fr('l4',.36)+.3,1560,330,110,'#fff')});
add('l5',talk(gN,'walt','flat',{s:1.7,look:[.4,0],z:.05}));
W('l5',.5,(t,u)=>{cam(960,540,1.15+u*.07);gN(t);one('walt',960,490,1.8,t,{mood:'happy',look:[.2,0]})});
const sw2=(t,o={})=>{const s=sin(t*3)*60;gN(t);full('walt',560,1010,.95,{mood:'flat',t,look:[.5,.3],arms:[[-210,330,40+s*.3,330],[210,360,60+s*.5,440]],aw:80});broom(590+s*.2,620,650+s,930);full('eli',1260,1010,.95,{body:o.b||'gown',mood:o.m||'flat',t,look:[-.5,.3],arms:[[-210,330,-90+s*.5,380]],aw:66});broom(1180+s*.5,560,1120+s*1.1,930);hand(1260-85+s*.475,1010-606*.95+380*.95,34,C.eli.skin)};
add('l6',(t,u)=>{cam(960,540,1.05+u*.04);gN(t);one('walt',560,500,1.4,t,{mood:'flat',look:[.7,.2]});D.who('eli',1370,520,1.4,{...GW,mood:'worry',t,look:[-.6,.3]});const v=ez((u-.1)/.6);broom(mix(700,980,v),300,mix(700,980,v)+30,900);hand(mix(690,975,v),560,56,C.walt.skin)});
W('l6',.58,(t,u)=>{cam(960,540,1.03+u*.03);sw2(t)});
const dr=(t,u,o={})=>{gN(t);R(1180,120,520,760,8,'#2b1c20',16);fill(G(120,880,'#f6b35e','#fde3a8'),1196,136,488,740);};
add('l7',(t,u)=>{cam(960,560,1.05+u*.04);sw2(t,{m:u>.5?'shock':'flat'})});
W('l7',.28,(t,u)=>{cam(960,540,1.04+u*.06);dr(t);full('dad',1440,900,1.0,{body:'strong',mood:'flat',t,look:[-.5,0],sleeve:'#2f6fd0',arms:AC.REST,aw:86});D.who('walt',480,580,1.2,{mood:'shock',t,look:[.8,0]})});
W('l7',.66,(t,u)=>{cam(960,540,1.14+u*.07);dr(t);one('walt',960,490,1.7,t,{mood:'sad',look:[.7,0]});big('11 YEARS',t,fr('l7',.66)+.3,960,960,150,'#fff')});
add('l8',(t,u)=>{cam(960,540,1.12+u*.08);dr(t);one('dad',960,490,1.75,t,{body:'strong',mood:'flat',look:[-.3,0]})});
add('l9',(t,u)=>{cam(960,540,1.05+u*.03);gN(t);const v=ez((u-.6)/1);full('dad',620,1020,1.0,{mood:'flat',t,look:[.8,.1],arms:[[-190,330,-165,480],[250,230,mix(250,420,v),mix(300,160,v)]],aw:84});full('eli',1240,1020,1.0,{...GW,mood:'shock',t,look:[-.7,0],arms:[[-210,320,-190,480]],aw:66});at(mix(880,1120,v),mix(620,715,v),.85,-.06,()=>{X().save();Lb.P;P('M-90,-180 C-190,-160 -230,-100 -240,-20 L-250,240 H-150 L-140,40 L-150,300 H150 L140,40 L150,240 H250 L240,-20 C230,-100 190,-160 90,-180 L0,-90Z','#2f6fd0',13);D.patch(80,0);X().restore()})});
W('l9',.52,(t,u)=>{cam(960,540,1.06+u*.05);gN(t);fill(RG(960,480,760,'rgba(255,220,140,.3)','rgba(255,220,140,0)'));D.who('dad',560,500,1.3,{mood:'happy',t,look:[.7,.1]});D.who('eli',1200,520,1.45,{body:'jk',mood:'happy',t,look:[-.4,.1]})});

// ===== three people on the porch =====
add('m1',(t,u)=>{cam(960,540,1.04+u*.02);kitchen(t);one('junie',960,520,1.55,t,{mood:'flat',look:[0,0],g:'count'});H(t,121,u>3.2?'$3,000':'$0');dayCard(t,A('m1'),'DAY 121')});
W('m1',.55,(t,u)=>{cam(960,540,1.04+u*.03);blueB(t,'#1f6f5a','#268068');big('$3,200',t,fr('m1',.55)-.2,600,300,150,'#fff',0);big('- $200',t,fr('m1',.55)+.1,600,470,130,'#ff8a70',0);L([[330,570],[880,570]],15,'#fff',0);big('$3,000',t,fr('m1',.55)+.5,600,700,190,green,0);D.who('eli',1400,560,1.3,{body:'jk',mood:'worn',t,look:[-.6,0]});big('1 ARM',t,fr('m1',.55)+2,1400,950,130,'#ffe21f',0)});
add('m2',(t,u)=>{cam(960,540,1.08+u*.03);kitchen(t);one('eli',960,510,1.6,t,{body:'jk',mood:'flat',mute:1,look:[.2,.2]})});
W('m2',.68,(t,u)=>{cam(960,540,1.05);kitchen(t);R(700,60,520,980,8,'#6b4128',16);R(730,90,460,950,4,'#4b7a5a',11);E(1150,590,22,22,'#ffd54a',7);if(u>.25)for(let i=0;i<3;i++){const v=(u*2+i/3)%1;X().globalAlpha=1-v;E(960,480,80+v*260,80+v*260,0,14,'#fff');X().globalAlpha=1}big('KNOCK',t,fr('m2',.68)+.3,960,260,150,'#fff')});
add('m3',(t,u)=>{cam(960,540,1.05+u*.04);pD(t);three(t,600,1.15,'sad',{look:[0,0],x0:640,dx:420})});
add('m4',(t,u)=>{cam(960,540,1.1+u*.04);pD(t);D.who('mov1',520,640,1.1,{mood:'worry',t});one('mov2',1100,520,1.5,t,{mood:'worry',look:[-.3,0]})});
add('m5',(t,u)=>{cam(960,540,1.07+u*.03);kitchen(t);one('eli',960,510,1.6,t,{body:'jk',mood:u>2.7?'sad':'flat',look:[.3,0]})});
add('m6',(t,u)=>{cam(960,540,1.1+u*.04);pD(t);D.who('mov1',520,640,1.1,{mood:'worry',t,look:[.8,0]});one('mov2',1100,520,1.55,t,{mood:'flat',look:[-.3,0]})});
add('m7',(t,u)=>{cam(960,540,1.05+u*.05);pD(t);one('gus',960,520,1.5,t,{mood:'flat',mute:1,look:[.7,-.6]})});
W('m7',.42,(t,u)=>{cam(960,mix(600,90,ez(u/2)),mix(1.1,1.5,ez(u/2)));hqOut(t);at(960,42,.3,0,()=>statue());at(960,42-.3*770,.3,0,()=>pigeon(t))});
add('m8',talk(pD,'gus','flat',{s:1.55,f:'ots',w:'eli',look:[.5,0]}));
W('m8',.3,(t,u)=>{cam(960,540,1.04+u*.05);desk();at(960,580,1.2,-.03,()=>{R(-420,-380,840,800,8,'#fffdf4',13);T('ACCIDENT REPORT',0,-290,76,'#2a2f5e',{st:0});for(let i=0;i<5;i++)x0('#c9c6d8',-350,-200+i*50,[700,640,700,560,680][i],14);T('WALTER HAYES',0,150,88,'#c8321f',{st:0});if(u>1)L([[-330,215],[330,215]],12,'#c8321f',0)})});
W('m8',.6,(t,u)=>{cam(960,540,1.05+u*.06);fill(G(0,1080,'#c9a878','#8f6e48'));L([[960,-100],[960,1200]],38,'#e3c78f',11);for(const [a,b,c,d] of[[-100,420,C.walt.skin,'#8b91a0'],[2020,700,'#2b2438','#1d1a2c']]){L([[a,b+220],[a<0?420:1500,b+100],[a<0?880:1040,b]],120,d,13);hand(a<0?890:1030,b,92,c)}if(u>.9)big('?',t,fr('m8',.6)+.9,1480,460,260);fill('rgba(140,90,30,.22)')});
add('m9',talk(pD,'eli','shock',{body:'jk',s:1.75,look:[-.4,0]}));
add('m10',(t,u)=>{cam(960,540,1.05+u*.05);pD(t);D.who('gus',760,540,1.45,{mood:'flat',t,look:[.8,-.5]});const v=ez((u-1)/.35);L([[960,800],[1130,760],[mix(1120,1440,v),mix(820,420,v)]],90,'#f7f4ec',12);hand(mix(1120,1450,v),mix(820,410,v),56,C.gus.skin)});
addAt(B('m10')+.02,'m10',(t,u)=>{cam(960,70,1.5+u*.4);hqOut(t);at(960,42,.3,0,()=>statue());at(960,42-.3*770,.3,0,()=>pigeon(t));fill(`rgba(120,10,20,${.35*cl(u/.4)})`)});

// ===== next time =====
add('n1',(t,u)=>{cam(960,540,1.05+u*.03);blueB(t,'#c8622b','#d8733a');D.who('eli',960,540,1.5,{body:'jk',mood:'cool',t,look:[.1,0]});label('NEXT TIME',t,A('n1'))},.25);
W('n1',.42,(t,u)=>{cam(960,540,1.03+u*.03);blueB(t,'#27517a','#2f5f8d');three(t,620,.95,'happy',{x0:330,dx:320});D.who('neigh',1310,640,.95,{mood:'flat',t});D.who('p9',1630,620,.95,{mood:'worry',t});pop(t,fr('n1',.42)+.5,960,200,()=>{R(-520,-110,1040,220,18,'#fff',14,'#2f7a55');T('ELI’S TEAM',0,6,150,'#2f7a55',{st:0})},-.03);label('NEXT TIME',t,0)});
const E0=B('n2')+.7;
add('n2',(t,u)=>{if(t<E0){cam(960,540,1.06+u*.05);blueB(t,'#1f6f5a','#268068');one('junie',960,540,1.65,t,{mood:'cool',look:[0,0]})}
 else{const w=t-E0;burst(t,'#1b1240','#261a54',960,420);cam(960,540,1);T('TO BE CONTINUED',960,150,130,'#ffe21f');D.who('eli',960,560,1.25,{body:'jk',mood:'cool',t});D.who('junie',250,980,.5,{mood:'flat',t});for(const [a,s] of[[330,'NEXT EPISODE'],[1590,'EPISODE 4']]){R(a-280,390,560,320,18,'rgba(255,255,255,.08)',10,'#ffe21f');T(s,a,770,44,'#fff')}if(w<.3)fill(`rgba(10,5,20,${1-w/.3})`);const f=ez((t-cues.total+.6)/.5);if(f)fill(`rgba(10,5,20,${f})`)}});

const ST=N.map(s=>s[0]);ST.forEach((s,i)=>{if(i&&s<=ST[i-1])throw Error('shot order '+i+' '+s+' '+ST[i-1])});
function frame(c,t){Lb.setX(c);c.save();let i=0;while(i+1<ST.length&&t>=ST[i+1])i++;N[i][1](t,t-ST[i]);c.restore();c.globalAlpha=1;c.filter='none';c.save();vig(.42);c.restore()}
module.exports={frame,ST,total:cues.total,createCanvas:D.createCanvas,Q,EV:{TI,HT}};
