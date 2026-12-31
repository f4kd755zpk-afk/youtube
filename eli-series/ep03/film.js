// Episode 3, every shot. frame(ctx,t) draws the picture at time t.
const Lb=require('../ep02/lib.js'),S2=require('../ep02/sets.js'),S=require('./sets.js');
const {D,AC,cues,Q,A,B,cl,ez,back,mix,rnd,say,cam,G,RG,fill,pop,vig,screen,shake,dust,hud,label,burst,kitchen,table,egg,night,door,letter,X,barbell,bucket,gym,clockF,gymFront,key,phone,sandwich,desk,x0,hall,gymN,dayCard,dip,house,living,bill,stairBG,fridge}=Lb;
const {INK,P,E,R,L,T,at,full,hand,C}=D,{sin,cos,PI,min,max,abs,floor}=Math;
const {hang,pulley}=S2,{ice,cone,notes,oldChair,offChair,frog,mark,goose,radio,tableS,dumpster,bag,boxB,inside,alley,gTruck,shaft,carved,stage,heads,lady,shop,lampS,porch,room,clockD,clip,dog}=S;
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
const eliH=(t,day,cash,need)=>hud(t,{day,cash,need,needs:'NEEDED $48,000'});
const EB={body:'big'},g=(o={})=>t=>gym(t,o),k_=d=>t=>kitchen(t,d);const down=(v,a,b)=>mix(a,b,ez(v));
const arrow=(px,py,s,r,c)=>at(px,py,s,r,()=>P('M-34,120 V-20 H-90 L0,-130 L90,-20 H34 V120Z',c,14));
const barSet=(t,o={})=>{gym(t,{night:1,nobench:1,mouse:o.mouse});for(const a of[620,1300]){R(a-18,150,36,730,4,'#5b6072',9);R(a-60,866,120,24,6,'#3b4254',8)}R(590,180,740,26,12,'#a9adba',9)};
const hangS=(t,o={})=>{hang(t,960,192,.72,{sweat:1,mood:'strain',g:170,...o})};
const clockN=(t,n,c='#ffe21f',a=1500)=>screen(()=>{R(a,60,340,150,24,'#17101f',0);T(n+' s',a+170,138,110,c,{st:0})});
const strainLines=(t,cx,cy,r)=>{for(let i=0;i<10;i++){const a=i*PI/5+floor(t*12)*.7;L([[cx+cos(a)*r,cy+sin(a)*r],[cx+cos(a)*(r+90),cy+sin(a)*(r+90)]],12,'#fff',0)}};
const mw=()=>{fill(G(0,1080,'#1c2450','#3a3a6c'));for(let i=0;i<8;i++)x0('rgba(255,224,138,.16)',i*260+30,120+(i%2)*160,120,90);x0('#2b2f50',-600,900,3200,900)};
const fr=(id,q)=>A(id)+(B(id)-A(id))*q;
const digi=(s,c='#ff4a3c')=>screen(()=>{R(1500,44,372,116,22,'#17101f',10);T(s,1686,105,88,c,{st:0})});
const eli=(px,py,s,t,o={})=>full('eli',px,py,s,{...EB,mood:'flat',t,arms:AC.REST,aw:72,...o});
const nK=t=>{kitchen(t,.32);fill(RG(960,420,820,'rgba(255,220,130,.28)','rgba(255,220,130,0)'))};
const AL=t=>alley(t),AM=t=>alley(t,{morn:1}),blue=(t,a='#27517a',b='#2f5f8d')=>burst(t,a,b,960,560);

// ===== cold open: the dumpster =====
const IN=(t,o={})=>inside(t,{sky:1,wall:240,g:980,...o});
// the dumpster on the ground, Eli's head over the edge
const DO=(t,o={})=>{AM(t);if(o.back)o.back();at(960,930,1.35,0,()=>{if(o.head)clip(q=>q.rect(-420,-1000,840,660),()=>D.who('eli',o.hx||0,mix(-200,-440,o.head),.72,{...EB,mood:o.mood||'worry',t,look:o.look||[0,0],open:o.sp?say('eli',t):0}));dumpster()})};
add('o1',(t,u)=>{cam(960,560,1.0+u*.05);DO(t);digi('5:56')},.35);
add('o2',(t,u)=>{cam(960,480,1.25+u*.06);DO(t,{head:back(u/.35),mood:'worry',look:[u>1.1?.8:0,0],sp:1});digi('5:56')});
add('o3',(t,u)=>{cam(960,540,1.05+u*.04);IN(t);one('eli',960,560,1.35,t,{...EB,mood:'worry',look:[sin(t*2)*.6,-.4]});digi('5:56')});
const LD=(t,a,o={})=>{const q=ez(a),b=(p0,p1,p2)=>(1-q)*(1-q)*p0+2*q*(1-q)*p1+q*q*p2,px=b(-900,-1040,-330),py=b(0,-760,-700),r=ez((a-.55)/.45)*1.15*(o.tip===undefined?1:o.tip);
 gTruck(t,{a,dr:o.dr});at(px,py,.82,r,()=>{if(o.f)o.f();dumpster();if(o.g)o.g()});L([[-140,-330],[px+260*cos(r),py-150+260*sin(r)]],44,'#59606f',11);E(-140,-330,34,34,'#cfd5e2',9)};
addAt(fr('o3',.43),'o3',(t,u)=>{cam(960,540,1.0+u*.03);AM(t);at(mix(2400,1420,ez(u/1.3)),880,.95,0,()=>gTruck(t));at(330,900,.8,0,()=>dumpster());digi('6:00')});
addAt(fr('o3',.78),'o3',(t,u)=>{cam(960,540,1.03+u*.03);burst(t,'#c8321f','#d8432c',960,560);const v=ez(u/.35),w=mix(430,240,v);for(const s of[-1,1])R(960+s*(w+110)-110,200,220,720,10,'#59606f',14);at(960,580,1,0,()=>{for(let i=0;i<9;i++)R(-w+((i%3)*w*2/3),-w+floor(i/3)*w*2/3,w*2/3,w*2/3,4,['#c98a4a','#2f7a55','#8f97a8','#2b2b3d','#e34b5f'][i%5],9)});if(v>=1)big('CUBE',t,fr('o3',.78)+.4,960,980,150)});
add('o4',talk(t=>IN(t),'eli','worry',{...EB,s:1.7,look:[0,.2],z:.06}));
const feet=(t,u,o={})=>{fill(G(0,1080,'#1d5a40','#12382c'));for(let i=0;i<14;i++)(i%3?bag:boxB)(i*170-120,720+(rnd(i)*180),1.1);at(960,800,1.25,.12,()=>frog({}));bag(420,1010,1.3,'#22222f');bag(1500,1030,1.4,'#3a3a52');for(const s of[-1,1]){L([[960+s*120,-200],[960+s*110,360]],110,'#39405e');R(960+s*110-70,370,170,66,30,'#e84b3c',11);R(960+s*110-76,424,184,24,10,'#fff',7)}};
add('o5',(t,u)=>{cam(960,560,1.05+u*.09);feet(t,u);fill(RG(960,760,620,'rgba(255,240,150,.28)','rgba(255,240,150,0)'))});
add('o6',(t,u)=>{cam(960,540,1.02+u*.02);burst(t,'#b8cf6a','#a9c25a',960,560);at(960,560,1.45,sin(t*1.5)*.02,()=>frog({}));const a=A('o6');big('GREEN',t,a+.1,360,300,110,'#fff');if(t>a+.9)big('UGLY',t,a+.95,1560,330,120,'#fff',.05);if(t>a+1.9)big('3 LEGS',t,a+1.9,1500,880,130)});
add('o7',(t,u)=>{cam(960,540,1.03+u*.03);blue(t,'#5a2c6e','#6a3a80');for(const [k,a,m,b] of[['mov2',330,'flat'],['mov1',760,'cool'],['oka',1190,'worry'],['deal',1600,'smug']])D.who(k,a,540,1.05,{mood:m,t:t+a,look:[a<960?.4:-.4,.7]})});
add('o8',(t,u)=>{cam(960,540,1.05+u*.06);mw();one('mov1',960,480,1.7,t,{mood:'cool',look:[0,.1]});big('TRASH',t,A('o8')+.3,960,960,150)});
add('o9',(t,u)=>{cam(960,540,1.05+u*.05);fill(G(0,1080,'#1b1240','#2a1c4c'));fill(RG(960,500,800,'rgba(255,220,140,.4)','rgba(255,220,140,0)'));D.who('dad',960,480,1.6,{mood:'flat',t,look:[.3,0]});dust(t,30)});
addAt(fr('o9',.42),'o9',(t,u)=>{cam(960,540,1.05+u*.05);IN(t);D.who('eli',820,520,1.4,{...EB,mood:'flat',t,look:[.8,.1]});phone(1380,560,.95,.08,()=>{x0('#8b3140',-184,-350,368,700);D.who('dad',0,-20,.85,{mood:'worry',t});R(-170,180,340,110,20,'#fff',0);T('NO MATTER WHAT',0,236,34,INK,{st:0})})});
const money=(t,t0,px,py,n,s=1)=>{for(let i=0;i<n;i++)pop(t,t0+i*.05,px+((i%5)-2)*210*s,py-floor(i/5)*46*s,()=>{R(-96*s,-26*s,192*s,52*s,6,'#8ed08a',8);R(-18*s,-26*s,36*s,52*s,2,'#f4ead0',5)})};
add('o10',(t,u)=>{cam(960,540,1.03+u*.03);nK(t);table();at(960,900-228*1.3,1.3,0,()=>frog({}));});
addAt(fr('o10',.5),'o10',(t,u)=>{cam(960,540,1.03+u*.03);nK(t);table();money(t,fr('o10',.5),960,870,30,1.25);big('$10,000',t,fr('o10',.55),960,330,230,'#8ed08a')});
add('o11',(t,u)=>{cam(960,540,1.04+u*.05);porch(t);full('voss',1420,1010,1.0,{mood:'smug',t,look:[-.7,0],arms:AC.REST});});
addAt(fr('o11',.42),'o11',(t,u)=>{cam(960,540,1.08+u*.06);porch(t);fill('rgba(10,6,30,.3)');one('voss',1060,480,1.8,t,{mood:'smug',look:[-.3,.1],g:'palm'})});
add('o12',(t,u)=>{cam(960,540,1.04+u*.06);clockD(u>1.5?'5:00':'4:59');big('SLEEP',t,A('o12')+1.7,960,920,130,'#fff')});
add('o13',(t,u)=>{cam(960,540,1.03+u*.03);AM(t);const v=ez(u/.9);at(mix(2500,1600,v),890,.75,0,()=>gTruck(t));for(const s of[-1,1])fill(RG(mix(2500,1600,v)-420,770,420,'rgba(255,250,190,.5)','rgba(255,250,190,0)'));one('mom',560,520,1.45,t,{mood:'shock',look:[u>1?.7:-.7,0],g:'stop'})});
add('o14',(t,u)=>{cam(960,540,1.1+u*.12);shake(t,A('o14')-.1,3,5);IN(t);one('eli',960,540,1.65,t,{...EB,mood:u>1?'shock':'worry',sweat:1,look:[0,0]})});
const TI=B('o14')+.5;
addAt(TI,'o14',(t,u)=>{burst(t,'#2f7a55','#38906a',960,540);cam(960,540,1+u*.03);for(const a of[280,1640])at(a,760,.8,a<960?-.12:.12,()=>frog({}));pop(t,TI+.05,960,390,()=>T('IT’S TRASH?!',0,0,220,'#ffe21f'),-.03);pop(t,TI+.6,960,650,()=>T('69 DAYS LEFT',0,0,130,'#fff'),.02);pop(t,TI+1.0,960,880,()=>{R(-230,-50,460,100,20,INK,0);T('EPISODE 3',0,2,60,'#fff',{st:0})})});

// ===== the rope (day 20) =====
const G2=t=>{gym(t,{night:1,nobench:1,dk:.18});L([[1180,-300],[1180,860]],22,'#e3c78f',8)};
const ropeW=(t,o={})=>{G2(t);L([[1180,-60],[735,560]],18,'#e3c78f',7);full('walt',560,1010,1,{mood:o.m||'flat',t,look:o.look||[.8,0],arms:[[-190,330,150,165],[240,330,170,235]],aw:80,open:say('walt',t)})};
add('a1',(t,u)=>{cam(960,540,1.0+u*.04);ropeW(t);eli(1420,1010,.92,t,{mood:'worry',look:[-.7,-.1]});label('25 DAYS EARLIER',t,A('a1'));dip(u)});
add('a2',talk(G2,'walt','flat',{s:1.75,look:[.4,0],z:.05}));
const paper=(t,f,z,cy)=>{cam(960,cy,z);fill('#2c2744');fill(RG(960,540,900,'rgba(255,220,140,.3)','rgba(255,220,140,0)'));at(960,560,1.02,-.015,f);hand(470,900,80,C.eli.skin);hand(1450,900,80,C.eli.skin)};
add('a3',(t,u)=>{cam(960,540,1.1+u*.05);G2(t);one('eli',960,480,1.75,t,{...EB,mood:'worry',mute:1,look:[-.6,0]})});
addAt(fr('a3',.33),'a3',(t,u)=>{cam(960,540,1.04+u*.02);X().save();X().filter='sepia(.6)';stairBG(t,1);full('dad',900,1000,.8,{body:'young',mood:u>1.6?'shock':'strain',t:1,tilt:.1,look:[.5,-.6],arms:[[-190,120,-60,-170],[230,150,250,-150]],aw:80,sleeve:'#2f6fd0'});const v=ez((u-1.5)/.5);L(v?[[1250,250],[1420,120+v*300],[1560,300+v*500]]:[[1250,250],[1900,-200]],16,'#e3c78f',7);X().restore()});
add('a4',(t,u)=>paper(t,()=>S2.report(2,cl((u-1)/1.1)),mix(1.1,1.6,ez(u/2.4)),mix(620,860,ez(u/2))));
add('a5',talk(G2,'eli','worry',{...EB,s:1.6,f:'ots',w:'walt',look:[-.6,0]}));
add('a6',(t,u)=>{cam(960,560,1.03+u*.02);gym(t,{night:1,nobench:1,mouse:u<1.7?'lift':'shock',dk:.2});bucket(420,900,.1,1.15);D.who('walt',940,520,1.35,{mood:'flat',t:1,look:[0,.3]})});
add('a7',(t,u)=>{cam(960,540,1.15+u*.1);gym(t,{night:1,nobench:1,dk:.45});one('walt',960,470,1.95,t,{mood:'sad',look:[-.2,.5]})});
add('a8',talk(G2,'eli','shock',{...EB,s:1.75,look:[-.5,0],z:.08}));
add('a9',talk(G2,'walt','flat',{s:1.65,look:[.5,-.4],f:'ots',w:'eli',g:'point'}));
addAt(fr('a9',.42),'a9',(t,u)=>{const v=ez(u/1.4);cam(60,mix(700,170,v),mix(.8,1.25,v));shaft(t)});
add('a10',talk(G2,'eli','cool',{...EB,s:1.75,look:[-.5,0]}));
add('a11',talk(G2,'walt','flat',{s:1.85,look:[.4,0],z:.04}));
const SH=(t,o={})=>{shaft(t,o);if(o.w!==0){L([[0,70],[-330,2190]],14,'#e3c78f',6);full('walt',-420,2600,.72,{mood:o.wm||'flat',t,look:[.7,-.8],arms:[[-190,330,120,165],[240,330,130,235]],aw:80})}};
add('a12',(t,u)=>{cam(110,2200,1.15);SH(t,{hy:mix(1948,1800,ez((u-.4)/1)),mood:'strain'})});
add('a13',(t,u)=>{cam(110,2180,1.12);SH(t,{hy:mix(1800,1650,ez(u/1.8)),mood:'strain'});});
add('a14',talk(gymN,'walt','cool',{s:1.75,look:[.3,-.3]}));
add('a15',(t,u)=>{const v=cl((u-.3)/.5),h=mix(1650,1800,v*v),k=u>.8?sin((u-.8)*22)*24*max(0,1-(u-.8)*1.6):0;shake(t,A('a15')+.8,.35,16);cam(110,2160,1.12);SH(t,{hy:h+k,mood:'shock',look:[0,.6],step:v?t*20:0})});
addAt(fr('a15',.55),'a15',(t,u)=>{cam(960,540,1.05+u*.06);fill(G(0,1080,'#3a2c40','#241a30'));L([[-200,300],[2100,760]],70,'#e3c78f',13);for(let i=0;i<20;i++)L([[i*120-160,290+i*24],[i*120-110,350+i*24]],8,'#b8975a',0);L([[200,1400],[420,1000],[760,520]],190,'#8b91a0');L([[1800,1400],[1560,1100],[1220,620]],190,'#8b91a0');hand(770,500,150,C.walt.skin);hand(1210,590,150,C.walt.skin)});
add('a16',(t,u)=>{cam(960,540,1.05+u*.05);gym(t,{night:1,nobench:1,dk:.3});D.who('eli',700,540,1.5,{...EB,mood:'worry',t,look:[.8,0]});at(1420,0,.85,0,()=>AC.backOf('walt',1,t))});

// ===== the truck that sings (day 21) =====
add('b1',(t,u)=>{cam(960,540,1.02+u*.02);blue(t);one('eli',960,560,1.3,t,{...EB,mood:'flat',mute:1,look:[u<2.6?-.7:.7,0]});const a=A('b1');big('$900',t,a+1.0,400,430,190,'#8ed08a');if(t>a+2.4)big('69 DAYS',t,a+2.4,1540,430,120,'#fff');dayCard(t,a,'DAY 21')});
addAt(fr('b1',.62),'b1',(t,u)=>{blue(t);cam(960,540,1.0+u*.02);letter(t,A('b1'));});
add('b2',(t,u)=>{cam(960,540,1.04+u*.04);kitchen(t);one('junie',960,500,1.6,t,{mood:'flat',look:[0,.4]});P('M560,860 L960,900 L1360,860 L1390,1180 H530Z','#d8344f',12);L([[960,900],[960,1200]],9,INK,0);hand(560,960,58,C.junie.skin);hand(1370,960,58,C.junie.skin);if(t>B('b2')-1.0)big('3 YEARS',t,B('b2')-1,1640,190,110)});
add('b3',talk(k_(0),'eli','cool',{...EB,s:1.7,look:[-.3,0],g:'palm'}));
const lot=t=>{S2.harbor(t);x0('#8f97a5',-600,860,3200,900);x0('#aab2bf',-600,860,3200,14)};
add('b4',(t,u)=>{cam(960,540,mix(1.7,1.02,ez((u-.2)/1.3)));lot(t);at(960,900,1.15,0,()=>ice(t));if(u>1.4)big('$800',t,A('b4')+1.5,1580,330,170,'#8ed08a')});
add('b5',(t,u)=>{cam(960,540,1.04+u*.03);lot(t);at(1400,900,.9,0,()=>ice(t));one('neigh',560,480,1.45,t,{mood:'cool',look:[.5,0],g:'palm'})});
add('b6',(t,u)=>{cam(960,540,1.04+u*.04);lot(t);at(1300,920,1.25,0,()=>ice(t));D.who('eli',420,520,1.35,{...EB,mood:u>2.2?'worry':'cool',t,look:[.8,-.2]})});
add('b7',(t,u)=>{cam(960,540,1.05+u*.05);x0('#2b2438',-600,-600,3200,2400);fill(G(0,700,'#8fd0ea','#fbe3a6'),200,60,1520,620);R(200,60,1520,620,60,0,30);one('eli',960,540,1.45,t,{...EB,mood:u>1?'sad':'worry',look:[0,u>1?0:.8]});at(960,1010,1.0,sin(t*2)*.1,()=>E(0,0,330,330,0,46,'#5b6072'));for(const s of[-1,1])hand(960+s*300,880,60,C.eli.skin);notes(t,240,420,4,300);notes(t+.6,1380,420,4,300);if(u>.9)big('CLICK CLICK',t,A('b7')+.9,1560,900,70,'#fff')});
const town=(t,sp=260)=>{const off=(t*sp)%720;fill(G(0,860,'#8fd0ea','#fbe3a6'));for(let i=-1;i<5;i++)at(i*720-off+200,700,.62,0,()=>house());x0('#6fae5a',-600,840,3200,60);x0('#6b7080',-600,890,3200,900);for(let i=-1;i<9;i++)x0('#e8d9a0',i*320-(t*sp*1.4)%320,990,170,16)};
const kid=(px,py,s,t,i)=>{const q=['junie','eli','junie','mov3'][0];at(px,py-abs(sin(t*9+i))*26,s,0,()=>{const c=['#c8321f','#2aa79b','#f3b526','#6a3fa0','#2f6fd0'][i%5],k=['#f0bd95','#8f5d3f','#f5bd8b','#7a4a31'][i%4];for(const d of[-1,1])L([[d*24,60],[d*24+sin(t*12+i+d)*44,150]],26,'#39405e',7);R(-52,-40,104,120,34,c,9);L([[46,-10],[110,-90]],22,c,7);E(114,-98,16,16,k,6);E(0,-90,58,60,k,9);P('M-62,-96 C-60,-180 60,-180 62,-96 C30,-120 -30,-120 -62,-96Z',['#3a2418','#e9b93c','#c8432b','#1f1a20'][i%4],8);E(-12,-90,7,9,INK,0);E(26,-90,7,9,INK,0);E(8,-62,14,12,'#5b1220',5)})};
add('b8',(t,u)=>{cam(960,540,1.02+u*.02);town(t);at(960,960,.95,0,()=>ice(t,{go:1,dr:()=>D.who('eli',298,-236,.4,{...EB,mood:'sad',t,look:[.5,0]})}));notes(t,860,360,6,-600)});
addAt(fr('b8',.5),'b8',(t,u)=>{cam(960,540,1.04+u*.02);town(t,320);at(1450,930,.85,0,()=>ice(t,{go:1,dr:()=>D.who('eli',298,-236,.4,{...EB,mood:'worry',t,look:[-.9,0]})}));for(let i=0;i<11;i++)kid(mix(-500,60,ez(u/1.2))+(i%6)*170+(i>5?80:0),i>5?960:850,.8+(i>5?.2:0),t,i);notes(t,1200,380,4,-500)});
const curb=t=>{gymFront(t);at(1420,980,.8,0,()=>ice(t))};
add('b9',(t,u)=>{cam(960,540,1.04+u*.03);curb(t);notes(t,1200,300,3,300);one('junie',600,560,1.4,t,{mood:'flat',look:[.7,-.2]})});
add('b10',talk(curb,'eli','sad',{...EB,s:1.6,px:820,look:[-.5,.2]}));
add('b11',talk(curb,'junie','flat',{s:1.65,look:[.5,-.2],px:820,z:.06}));
add('b12',(t,u)=>{cam(960,540,1.02+u*.02);curb(t);eli(620,1010,.95,t,{mood:'sad',look:[.6,0]});notes(t,1150,320,5,360);eliH(t,'DAY 21',u>1.2?'$100':'$900')});

// ===== paid to work (day 22) =====
const base=t=>{fill(G(0,1080,'#5a5a72','#3a3a50'));for(let b=0;b<14;b++)for(let i=0;i<14;i++)if(rnd(b*14+i)>.7)x0('rgba(255,255,255,.05)',i*150-60+(b&1?75:0),b*80,140,72);x0('#4a3d3a',-600,880,3200,900);fill(RG(960,60,900,'rgba(255,226,140,.4)','rgba(255,226,140,0)'));L([[960,-200],[960,60]],7,INK,0);E(960,80,26,32,'#fff3a8',7)};
add('c1',(t,u)=>{cam(960,540,1.02+u*.02);base(t);for(const [a,b,s] of[[300,800,1],[520,830,.9],[1640,800,1.1]])boxB(a,b,s);at(1380,700,.9,0,()=>radio());one('oka',700,540,1.3,t,{mood:'happy',look:[.6,0]});D.who('eli',1180,540,1.3,{...EB,mood:'happy',t,look:[-.7,.1]});if(t>A('c1')+2.2)big('+$40',t,A('c1')+2.2,1560,200,160,'#8ed08a');dayCard(t,A('c1'),'DAY 22')});
const dump=t=>{fill(G(0,860,'#b9c4a0','#e8d9a8'));for(let i=0;i<30;i++)(i%4===0?boxB:bag)(rnd(i)*2000-40,860-rnd(i+4)*330*(1-abs(rnd(i)-.5)),.8+rnd(i)*.4,i%4===0?rnd(i):['#2b2b3d','#4a4a60','#59604a'][i%3]);x0('#8a7a5a',-600,900,3200,900);for(let i=0;i<4;i++){const a=(i*600+t*90)%2400-200;P(`M${a-40},${160+i*50} Q${a-16},${134+i*50} ${a},${160+i*50} Q${a+16},${134+i*50} ${a+40},${160+i*50}`,0,8)}};
addAt(fr('c1',.62),'c1',(t,u)=>{cam(960,540,1.02+u*.02);dump(t);at(1050,950,1.0,0,()=>ice(t,{load:1,go:1,dr:()=>D.who('eli',298,-236,.4,{...EB,mood:'tired',t,look:[.5,0]})}));notes(t,1000,330,4,-400)});
add('c2',(t,u)=>{cam(960,540,1.04+u*.04);dump(t);D.who('eli',700,520,1.5,{...EB,mood:u>1?'shock':'flat',t,look:[.7,.1]});at(1420,470,1,.04,()=>{R(-250,-170,500,330,12,'#e8a92e',13);T('CITY DUMP',0,-90,70,INK,{st:0});T('$45',0,40,150,'#c8321f',{st:0});L([[-160,160],[-160,520]],24,'#8a5230',9);L([[160,160],[160,520]],24,'#8a5230',9)})});
add('c3',talk(k_(0),'junie','flat',{s:1.75,look:[.3,-.1],z:.05,ov:t=>{if(t>A('c3')+.4)big('-$5',t,A('c3')+.4,1530,330,190,'#ff6a50')}}));
add('c4',(t,u)=>{cam(960,540,1.04+u*.03);x0('#3a2f4a',-600,-600,3200,2400);R(330,60,1260,1100,30,'#5b4a6a',14);at(960,640,1.35,0,()=>oldChair(0));if(u>1.6)D.who('eli',mix(-300,330,ez((u-1.6)/.5)),620,1.2,{...EB,mood:'tired',t,look:[.8,.2]})});
addAt(fr('c4',.62),'c4',(t,u)=>{cam(960,560,1.05+u*.03);nK(t);at(1120,700,1.3,0,()=>oldChair(0));at(1110,mix(300,596,ez((u-1.3)/.4)),1,0,()=>{R(-46,-10,92,80,14,'#fff',9);P('M46,8 C90,8 90,54 46,54',0,12,'#fff');P('M46,4 C96,4 96,60 46,60',0,5);for(let i=0;i<2;i++)L([[-16+i*30,-26],[-6+i*30+sin(t*3+i)*10,-60],[-16+i*30,-90]],6,'rgba(255,255,255,.6)',0)});eli(520,1040,.98,t,{mood:'tired',look:[.8,.2]})});
add('c5',talk(nK,'dad','flat',{s:1.7,look:[.5,.4],f:'ots',w:'eli'}));
add('c6',talk(nK,'eli','tired',{...EB,s:1.7,look:[-.5,0],g:'shrug'}));
add('c7',(t,u)=>{cam(960,540,1.04+u*.03);nK(t);D.who('dad',660,470,1.45,{mood:'flat',t,look:[.8,.6]});at(1250,560,1.25,PI*ez(u/.6),()=>oldChair(0));L([[830,900],[960,800],[1060,640]],90,'#8b3140');hand(1070,630,56,C.dad.skin)});
const leg=(t,v,o={})=>{fill(G(0,1080,'#4a3224','#2c1c18'));at(960,540,1,.12,()=>{R(-170,-900,340,1900,40,'#a9a7a0',14);clip(q=>q.ellipse(0,60,130,max(1,360*v),0,0,7),()=>{R(-170,-900,340,1900,40,'#e0a04a',14);for(let i=0;i<8;i++)L([[-150+i*44,-500],[-130+i*42,700]],6,'rgba(120,60,10,.35)',0);fill(RG(-30,20,320,'rgba(255,240,170,.7)','rgba(255,240,170,0)'))})})};
addAt(fr('c7',.36),'c7',(t,u)=>{cam(960,540,1.05+u*.03);const s=u>1.6,v=s?ez((u-1.7)/1.8)*.9:0;leg(t,v);const y=s?540+sin(t*13)*170:mix(300,760,ez(u/1.4));L([[2100,1200],[1700,1000],[1230,y+60]],170,'#8b3140');hand(1200,y+40,120,C.dad.skin);if(s){at(1080,y,1,-.4,()=>{P('M0,-24 L-210,-6 L-190,26 L0,26Z','#dfe5ee',9);R(-6,-34,150,68,16,'#8a5230',10)});for(let i=0;i<5;i++){const w=(t*1.6+i*.2)%1;L([[900-i*30-w*90,620+w*500],[930-i*30-w*90,640+w*500]],10,'#a9a7a0',4)}}else R(1066,y-34,120,68,34,C.dad.skin,10)});
add('c8',talk(nK,'dad','shock',{s:1.75,look:[.3,.5],z:.05,ov:t=>{big('OAK',t,A('c8')+.5,1520,330,170)}}));
add('c9',talk(nK,'dad','angry',{s:1.85,look:[.3,.4]}));
add('c10',(t,u)=>{cam(960,540,1.04+u*.02);X().save();X().filter='sepia(.55)';stairBG(t,1);const b=abs(sin(t*5))*8;full('dad',820,960-b,.85,{body:'young',mood:'cool',t,walk:t*5,stride:70,arms:[[-200,140,-120,-190],[220,140,190,-190]],aw:80,sleeve:'#2f6fd0'});at(850,310-b,.95,-.05,()=>Lb.couch());X().restore();label('YEARS AGO',t,A('c10'))});
addAt(fr('c10',.55),'c10',(t,u)=>{cam(960,540,1.08+u*.05);nK(t);D.who('dad',700,480,1.6,{mood:u>1?'happy':'flat',t,look:[.7,.5]});at(1330,600,1.05,0,()=>oldChair(.9));L([[860,960],[1010,840],[1220,600]],92,'#8b3140');hand(1230,590,58,C.dad.skin)});
const shopK=(t,o={})=>{nK(t);D.who('dad',o.x||760,470,1.45,{mood:o.m||'cool',t,look:[.6,.7],open:o.w?.14:0,tilt:o.w?sin(t*4)*.04:0});at(1250,610,1.15,o.r||0,()=>oldChair(o.v||0));const s=sin(t*(o.sp||7))*46;L([[900,920],[1010,820],[1160+s,640]],90,'#8b3140');R(1110+s,600,140,54,10,'#d9a566',8);hand(1170+s,600,56,C.dad.skin);table()};
add('c11',(t,u)=>{cam(960,540,1.05+u*.02);nK(t);D.who('dad',960,480,1.5,{mood:'sad',t,look:[.5,.5]});L([[960,1080],[960,1090]],2,INK,0);at(1520,650,1.0,0,()=>oldChair(.9))});
addAt(fr('c11',.42),'c11',(t,u)=>{cam(960,540,1.1+u*.04);fill(G(0,1080,'#7a4b30','#5f3822'));fill(RG(960,460,820,'rgba(255,226,140,.5)','rgba(255,226,140,0)'));R(-100,480,2200,150,30,'#e0a04a',13);const s=sin(t*6)*150;L([[-200,1300],[300,1000],[620+s,600]],190,'#8b3140');L([[2100,1300],[1650,1000],[1240+s*.6,600]],190,'#8b3140');R(560+s,440,330,90,16,'#d9a566',11);hand(720+s,460,130,C.dad.skin);hand(1240+s*.6,560,130,C.dad.skin);for(let i=0;i<7;i++){const w=(t*.9+i/7)%1;E(700+i*70+s*.4,640+w*420,8,8,'#f4d08a',0)}});
add('c12',(t,u)=>{cam(960,540,1.03+u*.03);shopK(t,{v:min(.99,.4+u*.2),w:1,m:'happy'});notes(t,820,330,4,260);screen(()=>at(1700,220,1,0,()=>clockF(0,0,130,mix(9,15,cl(u/3)),cl(u/3)*360)))});
add('c13',(t,u)=>{cam(960,540,1.04+u*.03);burst(t,'#ffb52e','#ffc654',1250,620);at(1290,590,1.6,0,()=>oldChair(1));one('junie',540,540,1.45,t,{mood:u>1?'cool':'shock',look:[.7,.1]});for(let i=0;i<4;i++)pop(t,A('c13')+.3+i*.15,[1080,1500,1560,1060][i],[280,240,640,800][i],()=>P('M0,-46 L12,-12 L46,0 L12,12 L0,46 L-12,12 L-46,0 L-12,-12Z','#fff',7))});

// ===== nine minutes (day 24) =====
const tag=(px,py,s,l,c='#fff')=>at(px,py,s,-.04,()=>{R(-150,-90,300,180,10,c,11);l.forEach((q,i)=>T(q,0,(i-(l.length-1)/2)*76+4,q.length>6?46:74,'#c8321f',{st:0}))});
add('d1',(t,u)=>{cam(960,540,1.02+u*.04);gymFront(t);at(1200,770,1.0,0,()=>oldChair(1));tag(1480,860,.8,['CHAIR','$10']);eli(560,1010,.95,t,{mood:'happy',look:[.7,.1]});dayCard(t,A('d1'),'DAY 24')});
add('d2',(t,u)=>{cam(960,540,1.06+u*.02);gymFront(t);fill(`rgba(255,120,40,${cl(u/2.5)*.24})`);at(1200,770,1.0,0,()=>oldChair(1));tag(1480,860,.8,['CHAIR','$10']);full('eli',760,1130,.85,{...EB,mood:u>1.2?'sad':'flat',t,look:[.4,.3],arms:[[-200,330,-60,300],[200,330,60,300]],aw:72});const v=u*900%2600;L([[v-300,960],[v-180,960]],8,'rgba(255,255,255,.4)',0);screen(()=>at(1700,220,1,0,()=>clockF(0,0,130,9+cl(u/2)*6,cl(u/2)*360)))});
add('d3',(t,u)=>{cam(1120,640,1.35+u*.03);gymFront(t);at(1200,770,1.0,0,()=>oldChair(1));tag(1480,860,.8,['CHAIR','$10']);dog(mix(200,930,ez(u/1.2)),930,u<1.2?t:PI/14);if(u>1.9)pop(t,A('d3')+1.95,900,640,()=>T('!',0,0,190,'#ffe21f'))});
add('d4',talk(t=>gymFront(t),'junie','flat',{s:1.7,look:[.4,-.2],p:0}));
const win=(t,o={})=>shop(t,{dark:!o.on,f:()=>{at(860,590,.86,0,()=>oldChair(1));if(o.on){P('M1180,330 L640,800 H1090Z','rgba(255,240,170,.35)',0)}at(1240,mix(420,420,1),1.0,0,()=>{L([[0,370],[0,60]],16,'#8a8f9c',6);R(-60,356,120,24,8,'#8a8f9c',7);P('M-90,60 L-50,-50 H20 L50,60Z',o.on?'#ffe28a':'#8a7a4a',10)});if(o.sign)o.sign()}});
add('d5',(t,u)=>{cam(960,540,1.03+u*.02);gym(t);const b=abs(sin(t*8))*8;full('junie',mix(300,1000,cl(u/2)),1010-b,.85,{mood:'strain',t,walk:t*8,stride:70,look:[.7,0],arms:[[-170,120,-110,-130],[170,120,110,-130]]});at(mix(300,1000,cl(u/2)),260-b,.8,0,()=>oldChair(1))});
addAt(fr('d5',.32),'d5',(t,u)=>{cam(960,540,1.03+u*.03);win(t,{on:t>fr('d5',.62)});if(t<fr('d5',.7))full('junie',1560,1010,.8,{mood:'flat',t,look:[-.8,-.3],arms:[[-170,200,-290,60],[170,330,150,470]]})});
addAt(fr('d5',.76),'d5',(t,u)=>{cam(960,540,1.05+u*.04);desk('#a8683c');at(960,560,1,-.03,()=>{R(-560,-330,1120,660,16,'#fffbea',13);const s=['A PIANO PLAYER','SAT HERE…'];s.forEach((q,i)=>T(q.slice(0,max(0,floor(u*18-i*14))),-480,-150+i*150,104,'#2a2f5e',{st:0,al:'left',b:1}))});at(1250+sin(t*22)*16,640,1,.5,()=>{R(-18,-300,36,260,8,'#c8321f',8);P('M-18,-40 L0,0 L18,-40Z','#2b2438',6);hand(8,-140,66,C.junie.skin)})});
const cardP=t=>{at(960,560,1,-.02,()=>{R(-640,-400,1280,800,16,'#fffbea',14);T('A PIANO PLAYER SAT IN',0,-230,84,'#2a2f5e',{st:0,b:1});T('THIS CHAIR FOR 40 YEARS',0,-110,84,'#2a2f5e',{st:0,b:1})})};
add('d6',(t,u)=>{cam(960,540,1.0+u*.025);desk('#a8683c');cardP(t);at(360,870,.62,0,()=>D.who('junie',0,0,1,{mood:'flat',t,open:say('junie',t),look:[.6,-.3]}));if(t>fr('d6',.68))big('$85',t,fr('d6',.68),960,740,240,'#8ed08a')});
add('d7',(t,u)=>{cam(960,540,1.04+u*.03);X().save();X().filter='sepia(.5)';living(t);at(900,760,1.1,0,()=>oldChair(1));full('neigh',900,1090,.95,{mood:'happy',t,look:[.8,.2],arms:[[-190,280,150,300],[220,300,260,290]]});R(1130,640,560,330,12,'#4a2f24',12);for(let i=0;i<9;i++)R(1140+i*58,690,54,70,3,'#fff',5);X().restore();notes(t,1200,520,4,300)});
add('d8',(t,u)=>{cam(960,540,1.04+u*.02);win(t,{on:1});for(const [k,a,m] of[['cust',360,'shock'],['neigh',1560,'shock']])full(k,mix(a<900?-300:2200,a,ez(u/.6)),1100,.95,{mood:m,t,look:[a<900?.8:-.8,-.2],arms:[[-220,200,-200,40],[220,200,200,40]]});if(u>.9)big('SOLD! 9 MIN',t,A('d8')+.9,960,920,150)});
add('d9',(t,u)=>{cam(960,540,1.04+u*.04);gym(t,{});one('walt',960,480,1.65,t,{mood:u>2?'cool':'flat',look:[.7,-.2],g:'chin'})});
add('d10',talk(k_(0),'eli',(t)=>t>A('d10')+1?'shock':'flat',{...EB,mute:1,s:1.7,look:[0,-.3],z:.05}));
const arr=(a,b,c,d,col)=>{L([[a,b],[c,d]],34,col,12);const q=Math.atan2(d-b,c-a);at(c,d,1,q,()=>P('M-10,-60 L80,0 L-10,60Z',col,12))};
addAt(fr('d10',.3),'d10',(t,u)=>{cam(960,540,1.02+u*.02);burst(t,'#1f6f5a','#268068',960,560);at(960,600,1.0,0,()=>oldChair(u>1.8?1:0));const a=fr('d10',.3);D.who('oka',300,440,.95,{mood:'happy',t,look:[.7,.3]});pop(t,a+.3,620,470,()=>arr(-110,0,40,0,'#ffe21f'));if(t>a+.5)big('$40',t,a+.5,610,330,120,'#8ed08a');if(t>a+1.8){D.who('cust',1640,440,.95,{mood:'happy',t,look:[-.7,.3]});pop(t,a+1.9,1310,470,()=>arr(-110,0,40,0,'#ffe21f'));big('$85',t,a+2.1,1310,330,130,'#8ed08a')}});
add('d11',(t,u)=>{cam(960,540,1.05+u*.05);burst(t,'#ffb52e','#ffc654',960,560);one('eli',960,560,1.4,t,{...EB,mood:'happy',mute:1,look:[0,0]});if(t>A('d11')+.4)big('PAID TWICE',t,A('d11')+.4,960,940,170);for(const s of[-1,1])pop(t,A('d11')+(s<0?.4:.8),960+s*600,480,()=>bill(s<0?'$40':'$85',1.25),s*.12)});

// ===== the family business (days 26-44) =====
add('e1',(t,u)=>{cam(960,540,1.02+u*.02);blue(t);phone(960,560,1.12,-.02+sin(t)*.01,()=>{x0('#2f6fd0',-184,-350,368,110);T('NEW AD',0,-294,54,'#fff',{st:0});at(0,-20,.32,0,()=>ice(t));if(t>A('e1')+1.6){T('WE TAKE YOUR JUNK',0,80,31,INK,{st:0})}if(t>A('e1')+2.8){T('We’re very nice to it.',0,140,28,'#c8321f',{st:0,b:1})}R(-120,210,240,76,20,'#8ed08a',8);T('CALL ELI',0,250,38,'#1f5c30',{st:0})});D.who('eli',330,560,1.1,{...EB,mood:'cool',t,look:[.8,0]});dayCard(t,A('e1'),'DAY 26')});
add('e2',(t,u)=>{const k=min(2,floor((t-A('e2')+.14)/((B('e2')-A('e2'))/2.6)));cam(960,540,1.0+u*.012);x0('#4e8f96',-600,-600,1240,2400);x0('#b9824a',640,-600,640,2400);x0('#6a5a88',1280,-600,1240,2400);
 clip(q=>q.rect(-600,-600,1230,2400),()=>{const b=abs(sin(t*7))*8;full('eli',320,1040-b,.8,{...EB,mood:'strain',t,walk:t*7,stride:70,arms:[[-220,130,-130,-160],[220,130,130,-160]],aw:74});at(320,350-b,.72,-.03,()=>tableS())});
 if(k>0)clip(q=>q.rect(650,-600,620,2400),()=>{D.who('dad',900,480,1.1,{mood:'happy',t,look:[.3,.7]});at(1030,770,.8,0,()=>oldChair(1));const s=sin(t*8)*30;hand(960+s,740,50,C.dad.skin);R(930+s,770,90,40,8,'#d9a566',8)});
 if(k>1)clip(q=>q.rect(1290,-600,1230,2400),()=>{one('junie',1600,520,1.1,t,{mood:'cool',look:[-.2,.4]});at(1600,850,.8,-.04,()=>{R(-250,-130,500,260,14,'#fffbea',11);T('THIS ONE',0,-50,60,'#2a2f5e',{st:0,b:1});T('HAS A STORY',0,40,60,'#2a2f5e',{st:0,b:1})})});
 for(const a of[640,1280])L([[a,-100],[a,1200]],16,'#fff',7);[['ELI',320],['DAD',960],['JUNIE',1600]].forEach(([s,a],i)=>{if(k>=i)T(s,a,985,86,'#ffe21f')})});
const item=(id,c0,c1,f,p,after)=>add(id,(t,u)=>{cam(960,540,1.02+u*.03);burst(t,c0,c1,960,560);f(t,u);const q=after||.62;if(p&&t>fr(id,q))big(p,t,fr(id,q),1600,840,190,'#8ed08a')});
item('e3','#5a2c6e','#6a3a80',(t,u)=>at(800,520,1.7,0,()=>tableS(u>1.3?2:0)),'$60');
item('e4','#27517a','#2f5f8d',(t,u)=>{D.who('eli',330,560,1.15,{...EB,mood:'angry',t,open:u>.8?.8:0,look:[.8,0]});at(1060+(u>.8?sin(t*40)*4:0),540,1.5,0,()=>radio());if(u>.9)notes(t,1160,380,4,360)},'$40',.72);
item('e5','#c8622b','#d8733a',(t,u)=>{at(900,540,1.75,sin(t*2)*.02,()=>goose(t));if(u>1.6)D.who('eli',1580,560,1.0,{...EB,mood:'flat',t,look:[-.8,0]})});
add('e6',(t,u)=>{cam(960,560,1.05+u*.03);gymFront(t);const j=sin(t*16)*40;for(const [k,a,s] of[['cust',470,-1],['oka',1450,1]]){D.who(k,a+j*.6,540,1.3,{mood:'angry',t,look:[-s*.8,.2],tilt:s*.1,open:.6*abs(sin(t*11+s))});L([[a+s*40+j,820],[a-s*90+j,760],[960+s*150+j,620]],86,k==='cust'?'#ff7fb0':'#6a3fa0');hand(960+s*150+j,612,54,C[k].skin)}at(960+j,560,1.1,j*.002,()=>goose(t));if(u>1.1)big('$110',t,A('e6')+1.1,960,950,150,'#8ed08a')});
add('e6b',talk(nK,'dad','cool',{s:1.7,look:[.3,-.1],p:.9}));
const carry=(t,u,k)=>{hall(t);const b=abs(sin(t*6))*9;full('eli',760+u*60,1010-b,.95,{...EB,mood:'strain',t,walk:t*6,stride:80,sweat:1,look:[.7,0],arms:[[-230,120,-140,-190],[230,120,140,-190]],aw:78});at(760+u*60,270-b,.95,-.03,()=>k===0?offChair():k===1?tableS():k===2?at(0,40,.8,0,()=>Lb.couch()):at(0,-40,.62,PI/2,()=>fridge()))};
add('e7',(t,u)=>{const k=min(3,floor(u/.72));cam(960,540,1.03);carry(t,u,k);big(['20 LB','60 LB','110 LB','150 LB'][k],t,A('e7')-.14+k*.72,1480,330,130)});
addAt(fr('e7',.45),'e7',(t,u)=>{const s=B('e7')-1.4;cam(960,540,1.05+u*.03);if(t<s){kitchen(t);one('eli',960,500,1.6,t,{...EB,mood:'tired',mute:1,look:[0,.2]});}else{room(t);x0('#6b4128',300,760,1300,240);at(960,740,1,PI/2*.98,()=>D.who('eli',0,0,1.2,{...EB,mood:'tired',t,blink:1}));for(let i=0;i<3;i++){const v=(t*.5+i*.33)%1;X().globalAlpha=sin(v*PI);T('Z',1200+v*200,500-v*280,70+v*70,'#fff');X().globalAlpha=1}}});
add('e8',(t,u)=>{cam(960,540,1.12+u*.02);barSet(t,{mouse:'cheer'});const d=(fr('e8',.52)-A('e8')+.14)/5.7,n=min(5,1+floor(u/d)),p=abs(sin(u/d*PI));hangS(t,{p:u<5*d?p*.95:0,mood:'strain',kick:.2});pop(t,A('e8'),1560,420,()=>T(String(n),0,0,300,'#ffe21f'));dayCard(t,A('e8'),'DAY 31')});
addAt(fr('e8',.52),'e8',(t,u)=>{cam(120,mix(1750,1500,cl(u/2)),1.0);SH(t,{hy:mix(1500,1180,cl(u/2.2)),mood:'strain',w:0});dayCard(t,fr('e8',.52),'DAY 38')});
add('e9',(t,u)=>{cam(960,540,1.02+u*.02);kitchen(t);full('eli',1300,1010,.92,{body:'tee',mood:'cool',t,look:[-.8,.4],arms:[[-250,240,-170,60],[250,240,170,60]]});R(1130,1000,340,50,12,'#8f97a8',9);one('junie',620,580,1.35,t,{mood:u>1.6?'shock':'flat',look:[.7,-.2]});big('140 LB',t,A('e9')+.5,1640,330,110)});
const CASH=[['$400',.34],['$1,500',.54],['$2,700',.74]];
add('e10',(t,u)=>{cam(960,540,1.03+u*.02);burst(t,'#1f6f5a','#268068',960,620);let n=0;CASH.forEach(([s,q],i)=>{if(t>fr('e10',q))n=i+1});for(let i=0;i<[1,4,9,16][n];i++)R(600+(i%2)*26,900-i*42,400,64,6,'#8ed08a',8),x0('#f4ead0',760+(i%2)*26,904-i*42,80,56);if(n)big(CASH[n-1][0],t,fr('e10',CASH[n-1][1]),1420,520,230);eliH(t,'DAY 41',n?CASH[n-1][0]:'$100')});
add('e11',(t,u)=>{cam(960,540,1.04+u*.03);kitchen(t);one('junie',960,500,1.6,t,{mood:'flat',look:[0,.1]});P('M560,860 L960,900 L1360,860 L1390,1180 H530Z','#d8344f',12);L([[960,900],[960,1200]],9,INK,0);hand(560,960,58,C.junie.skin);hand(1370,960,58,C.junie.skin);eliH(t,'DAY 44','$3,600');if(t>fr('e11',.4))big('$3,600',t,fr('e11',.4),1620,250,120,'#8ed08a')});
add('e12',(t,u)=>{cam(960,540,1.04+u*.05);blue(t);one('eli',960,520,1.35,t,{...EB,mood:u>2?'worry':'happy',mute:1,look:[u>2?.7:0,0]});if(t>fr('e12',.5)){big('$3,600',t,fr('e12',.5),330,330,120,'#8ed08a');big('$48,000',t,fr('e12',.65),1590,330,130,'#ff6a50',.05)}});
add('e13',(t,u)=>{cam(960,540,1.02+u*.03);fill(G(0,900,'#3a2a78','#f08a4b'));x0('#3f6b46',-600,820,3200,900);at(960,600,.95,0,()=>house());for(const [a,s] of[[330,-1],[560,-1],[1370,1],[1600,1]])at(a,790,.66,0,()=>oldChair(1));if(t>fr('e13',.45))at(960,470,back((t-fr('e13',.45))/.3)||.01,-.12,()=>{R(-300,-90,600,180,18,'#fff',14,'#c8321f');T('SOLD',0,6,150,'#c8321f',{st:0})})});

// ===== two in the morning =====
const bedSit=(t,o={})=>{room(t);R(240,760,1440,300,50,'#6b4128',13);R(260,700,1400,200,60,'#e8edf7',12);D.who('eli',960,480,1.3,{body:'tee',mood:'tired',t,...o});P('M300,880 C500,800 1420,800 1620,880 V1200 H300Z','#5a6fb8',12)};
add('f1',(t,u)=>{cam(960,540,1.04+u*.03);room(t);R(240,760,1440,300,50,'#6b4128',13);R(260,640,520,220,80,'#e8edf7',12);at(560,650,1,-1.25,()=>D.who('eli',0,0,1.1,{body:'none',mood:'tired',t,blink:1}));P('M640,900 C700,620 1500,640 1640,860 V1200 H560Z','#5a6fb8',12);const r=u>1?sin(t*60)*6:0;if(u>1)phone(1500+r,560,.42,r*.01,()=>{x0('#ffd05a',-184,-350,368,700);T('MOM',0,-60,130,INK,{st:0});T('2:00',0,120,90,INK,{st:0})})});
add('f2',(t,u)=>{cam(960,540,1.04+u*.03);fill(G(0,1080,'#2a3050','#1a1f3c'));for(let i=0;i<4;i++)R(200+i*420,120,300,420,6,'#232b50',10);x0('#3a4060',-600,900,3200,900);one('mom',960,500,1.6,t,{mood:'worry',look:[.6,0]});R(1130,470,60,150,14,'#17101f',8);hand(1150,570,54,C.mom.skin)});
add('f3',(t,u)=>{cam(960,540,1.1+u*.03);bedSit(t,{mood:'tired',open:say('eli',t),tilt:.08});R(1120,440,60,150,14,'#17101f',8);hand(1140,540,50,C.eli.skin)});
const office=(t)=>{fill(G(0,1080,'#e8d9b0','#b9a47a'));for(let i=0;i<3;i++)R(150+i*620,100,460,360,6,'#1a2148',13,'#6b4b30');x0('#6a5a4a',-600,880,3200,900)};
add('f4',(t,u)=>{cam(960,540,1.03+u*.02);office(t);for(let i=0;i<4;i++)at(1050+i*230,740,.95,(i%2)*.1,()=>offChair(['#3b4254','#59647d'][i%2]));boxB(1700,560,.9,.05);one('mom',520,500,1.45,t,{mood:'shock',look:[.7,.2]});R(690,470,56,140,14,'#17101f',8);hand(706,560,50,C.mom.skin)});
addAt(fr('f4',.52),'f4',(t,u)=>{cam(960,540,1.03+u*.03);alley(t);const y=t>fr('f4',.5);at(1500,930,.85,0,()=>dumpster());for(let i=0;i<4;i++){const v=((u*.8+i*.25)%1);at(mix(700,1500,v),mix(700,560,v)-sin(v*PI)*260,.8,v*5+i,()=>i%2?boxB(0,0,.8):offChair())}if(t>fr('f4',.8))screen(()=>big('6:00 AM',t,fr('f4',.8),420,220,140,'#ff6a50'))});
add('f5',(t,u)=>{cam(960,540,1.03+u*.02);office(t);full('mom',560+u*90,1010,.95,{mood:'tired',t,walk:t*4,stride:50,look:[.8,.1],arms:[[-190,320,120,330],[200,330,190,400]]});L([[760+u*90,480],[830+u*90,980]],18,'#c98a4a',7);R(780+u*90,960,110,60,12,'#8fc9de',8);for(let i=0;i<3;i++)at(1250+i*230,760,.9,0,()=>offChair());fill('rgba(20,16,60,.35)')});
addAt(fr('f5',.6),'f5',talk(office,'mom','worry',{s:1.75,mute:1,look:[.2,.1],z:.05,pre:t=>fill('rgba(20,16,60,.3)')}));
const nstreet=(t,sp=300)=>{fill(G(0,860,'#0d1230','#2f2f60'));for(let i=-1;i<7;i++){const a=i*380-(t*sp*.5)%380;x0('#1a2148',a,240+rnd(i+20)*0+((i%2)*90),300,640);for(let k=0;k<6;k++)if((k*7+i*3)%4===0)x0('#ffdf7a',a+40+(k%2)*130,320+floor(k/2)*140,60,70)}x0('#2b2f50',-600,860,3200,900);for(let i=-1;i<9;i++)x0('#8a86a0',i*320-(t*sp*1.4)%320,990,170,14)};
add('f6',(t,u)=>{cam(960,540,1.04+u*.02);nstreet(t,140);at(960,960,1.0,0,()=>ice(t,{go:1,dr:()=>D.who('eli',298,-236,.4,{...EB,mood:'cool',t,look:[.7,0]})}));fill('rgba(8,6,40,.45)');at(960,960,1,0,()=>clip(q=>q.rect(236,-300,130,114),()=>D.who('eli',298,-236,.4,{...EB,mood:'cool',t,look:[.7,0]})));screen(()=>{if(u>1.6)big('shhh',t,A('f6')+1.7,1560,300,110,'#fff')})});
add('f7',(t,u)=>{cam(960,540,1.04+u*.02);nstreet(t,140);const on=floor(t*4)%2;at(960,960,1.0,0,()=>ice(t,{go:1,dr:()=>D.who('eli',298,-236,.4,{...EB,mood:'sad',t,look:[0,0]})}));for(let i=0;i<9;i++)E(540+i*104,452+(i%2)*10,17,17,['#ffe21f','#ff6f91','#8fe0ff'][(i+on)%3],7);notes(t,1000,330,6,-600);notes(t+.5,900,330,4,600);for(let i=0;i<3;i++)if(u>.5+i*.3)R(260+i*620,330+(i%2)*90,60,70,4,'#fff3a8',0)});
add('f8',(t,u)=>{cam(960,540,1.03+u*.03);AL(t);for(const [k,a,s] of[['mov2',520,0],['mov1',980,1]]){full(k,a,1010,.9,{mood:'flat',t,look:[.7,.1],arms:[[-270,150,-150,-120],[270,150,150,-120]],aw:88});at(a,s?230:200,.85,0,()=>s?boxB(0,0,1.1):offChair())}at(1560,930,.8,0,()=>dumpster())});
add('f9',(t,u)=>{cam(960,540,1.04+u*.04);AL(t);one('mov1',960,480,1.6,t,{mood:'cool',look:[.6,.1],g:'point'})});
add('f10',talk(AL,'eli','worry',{...EB,s:1.6,look:[.6,.1],g:'point'}));
add('f11',talk(AL,'mov1','flat',{s:1.7,look:[-.4,.1],z:.05}));
add('f12',talk(AL,'eli','cool',{...EB,s:1.75,look:[.5,0]}));
add('f13',(t,u)=>{cam(960,540,1.04+u*.03);AL(t);one('mov2',620,480,1.4,t,{mood:'cool',look:[.4,.4]});D.who('mov1',1370,480,1.4,{mood:'happy',t,look:[-.4,.4]})});
const haul=(t,u,k)=>{AL(t);at(1700,930,.75,0,()=>ice(t));const a=mix(500,1250,(u*.7)%1),b=abs(sin(t*8))*8;full('eli',a,1000-b,.8,{...EB,mood:'strain',t,sweat:1,walk:t*8,stride:80,look:[.7,0],arms:[[-230,120,-140,-190],[230,120,140,-190]],aw:78});at(a,(k>1?250:320)-b,.85,0,()=>k===0?(offChair(),at(0,-190,1,0,()=>offChair('#59647d'))):k===1?tableS():(P('M-90,60 H90 L70,190 H-90Z','#c8622b',10),[-60,-20,20,60].forEach((q,i)=>L([[0,60],[q*.6,-60],[q*2,-130+abs(q)]],16,'#3f8a4a',7))))};
add('f14',(t,u)=>{const k=min(2,floor((t-A('f14'))/((B('f14')-A('f14'))*.22)));cam(960,540,1.03);haul(t,u,max(0,k));big(['12 CHAIRS','2 DESKS','1 PLANT'][max(0,k)],t,A('f14')+max(0,k)*(B('f14')-A('f14'))*.22,960,190,110,'#fff')});
addAt(fr('f14',.68),'f14',(t,u)=>{cam(960,540,1.05+u*.03);AL(t);for(const [k,a] of[['mov2',620],['mov1',1330]])D.who(k,a,500+abs(sin(t*12+a))*14,1.4,{mood:'happy',t,open:.6*abs(sin(t*12)),look:[0,.3]})});
add('f15',(t,u)=>{cam(960,540,1.05+u*.04);AL(t);for(const [k,a] of[['mov2',620],['mov1',1330]])D.who(k,a,500,1.4,{mood:u>.7?'worry':'flat',t:t+a,look:[mix(-.8,.8,(u*.7)%1),.1]});screen(()=>big('CHAIR #6',t,A('f15')+.6,960,170,110,'#fff'))});
add('f16',(t,u)=>{cam(780,520,1.25+u*.03);AL(t);one('mov2',620,500,1.4,t,{mood:'worry',look:[.8,0]});D.who('mov1',1330,500,1.4,{mood:'flat',t,look:[-.8,0]})});
add('f17',(t,u)=>{cam(1180,520,1.2+u*.03);AL(t);D.who('mov2',620,500,1.4,{mood:'worry',t,look:[.8,0]});one('mov1',1330,500,1.4,t,{mood:'angry',look:[-.7,.1]})});
add('f18',(t,u)=>{cam(960,480,1.12+u*.03);barSet(t,{mouse:'lift'});hangS(t,{p:abs(sin(u*2.4))*.95,mood:'strain',kick:.2});screen(()=>{});digi('5:00')});
add('f19',(t,u)=>{cam(960,540,1.05+u*.04);gymN(t);one('walt',900,480,1.65,t,{mood:'flat',look:[.8,-.2]});notes(t,1500,420,4,-300)});
add('f20',(t,u)=>{cam(960,480,1.3+u*.03);barSet(t);hangS(t,{p:.9,mood:'sad',look:[0,.1],kick:.1,open:say('eli',t)})});
add('f21',(t,u)=>{cam(960,540,1.02+u*.03);AM(t);at(1420,930,1,0,()=>ice(t,{load:1}));at(420,930,.9,0,()=>dumpster());eli(960,1010,.8,t,{mood:'happy',look:[-.7,0]});digi('5:40')});
addAt(fr('f21',.52),'f21',(t,u)=>{cam(960,mix(480,620,ez(u/1.2)),1.05+u*.14);inside(t,{sky:1,wall:60,g:1010});at(1080,890,1,.4,()=>{P('M-30,-200 C-50,-90 -20,-20 -36,80 L30,84 C40,-10 50,-100 44,-200Z','#a6d455',11);P('M-46,-230 C-50,-190 60,-190 60,-230 L44,-200 H-30Z','#7fae3c',9)});bag(920,1010,1.2);bag(1260,1030,1.2,'#3a3a52');fill(RG(1080,760,360,'rgba(255,240,150,.45)','rgba(255,240,150,0)'))});

// ===== turn it over =====
add('g1',(t,u)=>{cam(960,540,1.03+u*.02);IN(t);at(1220,700,1.35,.06,()=>frog({}));D.who('eli',560,540,1.35,{...EB,mood:u>1.2?'worry':'flat',t,look:[.8,.2]})});
addAt(fr('g1',.58),'g1',(t,u)=>{cam(960,540,1.05+u*.05);burst(t,'#b8cf6a','#a9c25a',960,560);at(620,620,1.35,0,()=>frog({}));at(1400,640,1.25,sin(t*1.5)*.02,()=>{E(0,70,230,170,'#6fae4a',13);for(const s of[-1,1]){E(s*110,-110,74,74,'#6fae4a',12);E(s*110,-104,50,50,'#fff',8);E(s*110,-84,16,16,INK,0);L([[s*110-52,-112],[s*110+52,-112]],14,'#4f8a34',6)}P('M-120,90 Q0,30 120,90',0,13);for(const s of[-1,1])E(s*190,210,80,40,'#5f9a40',11)});if(u>.5)T('=',1010,600,220,'#fff')});
add('g2',talk(IN,'eli','flat',{...EB,s:1.65,mute:1,look:[.3,.5],z:.04}));
addAt(fr('g2',.66),'g2',(t,u)=>{cam(960,540,1.06+u*.04);IN(t,{});at(960,700,1.2,0,()=>frog({}));phone(960,560,1.2,.02,()=>{clip(q=>q.rect(-184,-350,368,700),()=>{x0('#1d5a40',-184,-350,368,700);at(0,40,.72,0,()=>frog({}))});E(0,270,38,38,'#fff',9)});hand(700,820,80,C.eli.skin);if(u<.16)screen(()=>fill('rgba(255,255,255,.85)'))});
const call=(t,f)=>{x0('#1d5a40',-600,-600,1560,2400);clip(q=>q.rect(-600,-600,1560,2400),()=>{at(0,0,1,0,()=>{IN(t)})});clip(q=>q.rect(960,-600,1700,2400),()=>nK(t));L([[960,-600],[960,1700]],16,'#fff',8);f()};
const pair=(t,em,dm,o={})=>{clip(q=>q.rect(-600,-600,1552,2400),()=>{D.who('eli',470,500,1.35,{...EB,mood:em,t,look:o.el||[.2,.3],open:say('eli',t)});R(610,470,56,140,14,'#17101f',8);hand(626,560,50,C.eli.skin)});clip(q=>q.rect(968,-600,1700,2400),()=>{D.who('dad',1440,480,1.35,{mood:dm,t,look:o.dl||[-.2,.2],open:say('dad',t)});R(1590,450,56,140,14,'#17101f',8);hand(1606,540,54,C.dad.skin)})};
add('g3',(t,u)=>{cam(960,540,1.02+u*.02);call(t,()=>pair(t,'shock',u>1.8?'worry':'flat'))});
add('g4',(t,u)=>{cam(1300,520,1.4+u*.05);call(t,()=>pair(t,'worry','flat'))});
add('g5',(t,u)=>{cam(960,560,1.05+u*.03);IN(t);at(960,560,1.45,PI*ez(u/.6),()=>frog({}));for(const s of[-1,1])hand(960+s*230,560+s*0,64,C.eli.skin)});
add('g6',(t,u)=>{cam(1300,520,1.5+u*.06);call(t,()=>pair(t,'worry','worry'))});
add('g7',(t,u)=>{cam(960,540,1.0+u*.05);mark();const v=ez(u/1);fill(RG(mix(300,960,v),560,900,'rgba(255,240,170,.25)','rgba(10,4,0,.55)'))});
add('g8',(t,u)=>{cam(960,540,1.04+u*.06);nK(t);D.who('dad',960,480,1.75,{mood:'shock',t:1,look:[-.2,.5]});R(1150,470,64,160,14,'#17101f',8);hand(1170,570,60,C.dad.skin)});
add('g9',(t,u)=>{cam(960,540,1.1+u*.08);nK(t);one('dad',960,480,1.9,t,{mood:'angry',look:[0,0]});R(1170,470,64,160,14,'#17101f',8);hand(1190,570,60,C.dad.skin)});
add('g10',(t,u)=>{cam(960,540,1.04+u*.03);AM(t);for(const s of[1])fill(RG(mix(2300,1700,ez(u)),600,700,'rgba(255,250,190,.7)','rgba(255,250,190,0)'));one('mom',760,500,1.6,t,{mood:'shock',look:[u>1?.8:-.5,0],g:'stop'});digi('5:56')});

// ===== not a cube =====
add('h1',talk(IN,'eli','flat',{...EB,s:1.7,look:[0,0],z:.05}));
add('h2',(t,u)=>{cam(960,540,1.0+u*.015);fill(G(0,1080,'#1f4a7a','#173a62'));for(let i=-4;i<30;i++){x0('rgba(255,255,255,.06)',i*80,-600,3,2400);x0('rgba(255,255,255,.06)',-600,i*80-200,3200,3)}for(const q of[[[300,140],[300,960]],[[300,960],[1100,960]],[[1100,960],[1100,140]]])L(q,14,'#fff',0);eli(560,955,.62,t,{mood:'worry',look:[.6,-.6]});if(u>1)at(880,810,.62,0,()=>frog({}));big('8 FT',t,A('h2')+.6,1290,330,130,'#fff');if(t>fr('h2',.4))big('70 LB',t,fr('h2',.4),1500,560,150);if(t>fr('h2',.7))big('CAN’T SEE ME',t,fr('h2',.7),1480,800,100,'#ff6a50')});
add('h3',(t,u)=>{cam(960,540,1.05+u*.03);AM(t);shake(t,A('h3'),2,6);one('mom',960,480,1.7,t,{mood:'shock',look:[.6,0],g:'fists'})});
const cab=(t,m,o={})=>{x0('#f0bb4a',-600,-600,3200,2400);fill(G(0,760,'#7a6aa8','#ffb48a'),180,60,1560,700);R(180,60,1560,700,50,0,34);D.who('drv',960,520,1.4,{mood:m,t,look:[.6,.2],...o});at(960,1040,1,sin(t*2)*.08,()=>E(0,0,330,330,0,46,'#3b4254'));for(const s of[-1,1])hand(960+s*300,910,62,C.drv.skin)};
add('h4',(t,u)=>{cam(960,540,1.03+u*.03);cab(t,'happy',{tilt:sin(t*6)*.1,blink:1,open:.3+.3*abs(sin(t*6))});notes(t,240,480,4,260);notes(t+.4,1380,480,4,260)});
add('h5',(t,u)=>{const v=ez((u-.7)/1.1);cam(960,540,.92);shake(t,A('h5')+.7,1.4,14);AM(t);at(1330,930,.92,0,()=>LD(t,.3*v,{f:()=>clip(q=>q.rect(-420,-1000,840,660),()=>D.who('eli',0,-420,.62,{...EB,mood:v>0?'shock':'worry',t,look:[0,.5]}))}))});
add('h6',(t,u)=>{cam(960,540,1.12+u*.1,sin(t*5)*.03);shake(t,A('h6')-.1,3,9);IN(t);D.who('eli',960,500,1.7,{...EB,mood:'shock',t,sweat:1,look:[sin(t*8)*.8,.2]})});
add('h7',(t,u)=>{cam(960,540,1.12+u*.05);fill(G(0,1080,'#1b1240','#2a1c4c'));fill(RG(960,500,800,'rgba(255,220,140,.5)','rgba(255,220,140,0)'));one('walt',960,470,1.8,t,{mood:'flat',look:[0,0],g:'count'});dust(t,40)});
const under=(t,px,py,s,o={})=>{full('eli',px,py,s,{...EB,mood:'strain',t,sweat:1,look:[0,-.6],arms:[[-230,120,-150,-150],[230,120,150,-150]],aw:78,...o});at(px,py-606*s-190*s-190*s,s*1.0,o.cr||0,()=>frog({}))};
add('h8',(t,u)=>{cam(960,540,1.04+u*.03,sin(t*1.6)*.02);IN(t,{wall:180});const a=A('h8');D.who('eli',700,560,1.4,{...EB,mood:'flat',t,open:0,look:[sin(u*2)*.6,t>fr('h8',.6)?-.7:.2]});at(1260,700,1.1,.05,()=>frog({}));if(t>a+.5)pop(t,a+.5,1260,270,()=>T('70 LB',0,0,110,'#fff'));if(t>fr('h8',.6))pop(t,fr('h8',.6),1640,540,()=>arrow(0,sin(t*9)*-14,1,0,'#ffe21f'))});
add('h9',(t,u)=>{const v=ez((u-.2)/.8);cam(960,mix(480,640,v),1.1+v*.1);IN(t,{g:820});D.who('eli',960,480,1.15,{...EB,mood:u>1.1?'cool':'flat',t,open:0,look:[0,.9]});bag(620,900,1.4);boxB(1330,880,1.2,.1);bag(980,960,1.5,'#3a3a52')});
const stair=(t,n)=>{const S3=[[430,930],[430,810],[700,930],[700,820],[960,930]];[()=>{boxB(560,930,1.15,.02);boxB(800,930,1.1,-.02);boxB(1050,930,1.1,.03)},()=>{boxB(800,740,1.05,.03);boxB(1050,740,1.1,-.02)},()=>{at(1050,590,1,0,()=>{R(-130,-50,260,110,16,'#fff',10);x0('#ff9ab8',-124,-20,248,24);for(let i=0;i<4;i++)L([[-80+i*52,-50],[-80+i*52,-90]],10,['#2fa7e0','#ffd05a'][i%2],4);T('40!',0,30,40,'#c8321f',{st:0})})}].slice(0,n).forEach(f=>f())};
add('h10',(t,u)=>{const n=t>fr('h10',.72)?3:t>fr('h10',.52)?2:1;cam(960,540,1.02+u*.02,sin(t*1.8)*.025);IN(t,{wall:180,g:1080});stair(t,n);const w=t*9;full('eli',420,1050,.72,{...EB,mood:'strain',t,sweat:1,look:[.8,-.2],arms:[[-190,220,60,200+sin(w)*40],[230,250,250,180+sin(w)*40]],aw:76})});
add('h11',(t,u)=>{cam(960,540,1.04+u*.05,sin(t*1.8)*.02);shake(t,fr('h11',.5),2,4);IN(t,{wall:180,g:1080});const c=t<fr('h11',.5)?70:mix(70,0,ez((t-fr('h11',.5))/1));boxB(960,960,1.5,0);boxB(1260,960,1.5,.03);under(t,960,900+c*.6,.6);strainLines(t,960,500,430)});
add('h12',(t,u)=>{cam(960,540,1.03+u*.04);X().save();X().filter='grayscale(1)';gym(t,{});const j=sin(t*50)*5;full('eli',960,1010,.95,{...EB,mood:'strain',t,look:[0,.7],arms:[[-190,330,-150,400+j],[190,330,150,400+j]]});barbell(960,404+(400+j)*.95+6,470,0,0);for(const s of[-1,1])hand(960+s*143,404+(400+j)*.95,34,C.eli.skin);X().restore();fill('rgba(60,70,110,.25)');label('DAY 1',t,A('h12'))});
add('h13',(t,u)=>{const v=ez(u/1.1);cam(960,540,1.06+u*.05,sin(t*1.8)*.02);shake(t,A('h13'),1.2,7);IN(t,{wall:300,g:1080});boxB(960,960,1.5,0);boxB(1260,960,1.5,.03);under(t,960,mix(930,860,v),.62,{mood:'angry',look:[0,0],arms:[[mix(-230,-250,v),mix(120,-20,v),-150,mix(-150,-330,v)],[mix(230,250,v),mix(120,-20,v),150,mix(-150,-330,v)]]});screen(()=>{if(u>.8)big('DAY 45',t,A('h13')+.8,1560,880,130)})});
add('h14',(t,u)=>{cam(960,540,1.0);AM(t);at(1450,930,.85,0,()=>LD(t,.36,{f:()=>clip(q=>q.rect(-420,-1000,840,660),()=>D.who('eli',0,-430,.66,{...EB,mood:'strain',t,look:[-.6,.4]}))}));const s=.75,v=cl((u-.3)/.9),fx=mix(560,330,v),fy=mix(330,800,v*v)-sin(v*PI)*120;full('mom',330,1010+(v>=1?16*Math.exp(-(u-1.2)*3)*sin(u*30):0),.85,{mood:v<1?'shock':'strain',t,look:[.4,-.7],arms:v<1?[[-210,60,-160,-180],[210,60,160,-180]]:[[-230,330,-150,350],[230,330,150,350]]});at(fx,fy,s,-1.4*(1-v),()=>frog({}));if(v>=1)for(const q of[-1,1])hand(330+q*128,1010-606*.85+350*.85,34,C.mom.skin);shake(t,A('h14')+1.2,.3,14)});
add('h15',(t,u)=>{cam(960,540,.86);AM(t);shake(t,A('h15'),4,4);at(1330,960,.78,0,()=>LD(t,mix(.4,.86,ez(u/2.6)),{f:()=>clip(q=>q.rect(-420,-1000,840,660),()=>D.who('eli',0,-420,.7,{...EB,mood:'shock',t,sweat:1,look:[.6,.5]}))}))});
const hop=t=>{fill(G(0,420,'#f0a878','#ffd9a0'));x0('#e8a92e',-600,560,900,1200);x0('#e8a92e',1620,560,900,1200);fill(G(560,1080,'#2b2438','#0c0814'),300,560,1320,700);L([[290,560],[290,1200]],20,'#c98a1e',10);L([[1630,560],[1630,1200]],20,'#c98a1e',10);const v=(sin(t*2.6)+1)/2;for(const s of[-1,1]){const w=960+s*mix(560,330,v);R(s<0?200:w,720,s<0?w-200:1720-w,150,8,'#59606f',12);for(let i=0;i<4;i++)P(`M${w},${724+i*37} l${-s*44},18 l${s*44},18Z`,'#cfd5e2',6)}};
const over=(t,u,o={})=>{hop(t);R(-600,-100,3200,170,10,'#3b9468',15);hang(t,960,60,.62,{mood:'strain',g:150,sweat:1,kick:1.3,look:[0,.8],...o})};
add('h16',(t,u)=>{cam(960,mix(420,560,ez(u/2)),mix(1.5,1.02,ez(u/2)));over(t,u);if(t>fr('h16',.72))screen(()=>big('CUBES',t,fr('h16',.75),960,970,130,'#ff6a50'))});
addAt(B('h16')+.25,'h16',(t,u)=>{cam(960,150,2.0+u*.1);over(t,u,{look:[sin(t*5)*.8,.5],mood:'shock'});});
const JG=A('h17');
add('h17',(t,u)=>{cam(960,170,1.9+u*.05);over(t,u,{mood:u>1.8?'shock':'worry',look:[u>1.4?-.9:0,u>1.4?-.2:.6]});});
addAt(B('h17')+.15,'h17',(t,u)=>{cam(mix(1100,900,ez(u)),560,1.05);AM(t);at(mix(-600,960,ez(u/.8)),960,1.1,0,()=>ice(t,{go:u<.8,load:0,dr:()=>D.who('mom',298,-236,.4,{mood:'angry',t,look:[.5,0]})}));notes(t,900,330,6,-600);notes(t+.4,900,300,5,600)});
add('h18',(t,u)=>{cam(960,540,1.04+u*.02);cab(t,'happy',{tilt:sin(t*6)*.08,blink:1})});
addAt(fr('h18',.4),'h18',(t,u)=>{const s=u>.9;cam(960,540,s?1.12+u*.05:1.06);cab(t,s?'shock':'flat',{look:[s?-.9:0,0],tilt:s?-.1:0});notes(t,240,460,5,300);if(s&&u>1.2)pop(t,fr('h18',.4)+1.2,1480,330,()=>{P('M-190,-110 H190 V90 H-60 L-130,170 L-120,90 H-190Z','#fff',12);at(0,30,.8,0,()=>cone(.9))})});
add('h19',(t,u)=>{cam(960,540,1.05+u*.05);x0('#ffb3cc',-600,-600,3200,2400);fill(G(0,760,'#7a6aa8','#ffb48a'),180,60,1560,700);R(180,60,1560,700,60,0,34,'#ff6f91');D.who('mom',960,510,1.45,{mood:u>1.4?'worry':'angry',t,look:[u>1.4?.7:0,0]});at(960,1040,1,sin(t*2)*.05,()=>E(0,0,330,330,0,46,'#5b6072'));for(const s of[-1,1])hand(960+s*290,900,58,C.mom.skin);if(t>fr('h19',.5))pop(t,fr('h19',.5),1560,420,()=>{R(-210,-130,420,260,18,'#fff',12);T('LICENSE',0,-60,60,INK,{st:0});L([[-150,-10],[150,110]],22,'#c8321f',8);L([[150,-10],[-150,110]],22,'#c8321f',8)},.08)});
add('h20',(t,u)=>{cam(960,540,1.04+u*.03);AM(t);one('drv',700,480,1.55,t,{mood:'happy',look:[.7,.1]});at(1500,960,1.0,0,()=>ice(t));notes(t,1300,340,3,300)});
add('h21',(t,u)=>{cam(960,540,1.03+u*.03);AM(t);one('eli',640,500,1.5,t,{...EB,mood:t>fr('h21',.55)?'happy':'tired',look:[t>fr('h21',.55)?.7:0,.1]});at(640,225,1,.2,()=>{P('M-70,20 C-90,-40 -20,-60 0,-30 C20,-70 90,-40 70,20Z','#8fc45a',9);E(40,8,22,22,'#e34b5f',7)});at(1370,680,1.25,0,()=>frog({}));for(let i=0;i<2;i++){const f=t*3+i*3;E(640+cos(f)*260,330+sin(f*1.4)*90,9,7,INK,0)}});

// ===== number four =====
const chK=(t,o={})=>{nK(t);table();at(o.x||960,900-230*1.35,1.35,0,()=>frog(o.c||{}))};
add('i1',(t,u)=>{cam(960,540,1.0+u*.02);nK(t);const a=u*.9;const px=960+cos(a+2.6)*620;D.who('dad',px,480,1.25,{mood:'flat',t,look:[px<960?.8:-.8,.3]});table();at(960,900-300,1.3,0,()=>frog({}))});
addAt(fr('i1',.55),'i1',(t,u)=>{cam(960,540,1.04+u*.02);nK(t);D.who('dad',1330+u*40,470,1.35,{mood:'shock',t,look:[-.8,.3]});D.who('mom',300,500,.95,{mood:'worry',t,look:[.8,.1]});D.who('junie',150,680,.8,{mood:'flat',t,look:[.8,0]});table();at(800,600,1.3,0,()=>frog({}))});
add('i2',talk(nK,'dad','flat',{s:1.65,look:[.4,.1],f:'ots',w:'eli'}));
addAt(fr('i2',.4),'i2',(t,u)=>{cam(960,540,1.03+u*.03);X().save();X().filter='sepia(.55)';fill(G(0,1080,'#e8e0d0','#b9aa90'));for(const a of[200,1500])R(a,-60,190,1000,10,'#f4ecdc',12);x0('#8a7a64',-600,900,3200,900);full('dad',900,1000,.95,{body:'young',mood:'cool',t,walk:t*4,stride:50,look:[.6,.1],arms:[[-220,330,-74,430],[230,330,168,430]],aw:80,sleeve:'#2f6fd0'});at(945,740,.8,0,()=>frog({clean:1,leg:2}));for(const [a,b] of[[830,832],[1060,832]])hand(a,b,42,'#fff');X().restore();if(t>fr('i2',.75))big('GLOVES',t,fr('i2',.75),1530,300,110,'#fff')});
add('i3',(t,u)=>{cam(960,540,1.02+u*.02);burst(t,'#2f6a55','#38785f',960,560);const f=t>fr('i3',.62);for(let i=0;i<6;i++){const px=430+(i%3)*530,py=330+floor(i/3)*440;if(t>fr('i3',.3)+i*.12||f)at(px,py,.72,0,()=>{if(i===3&&f){X().globalAlpha=.25;frog({clean:1,leg:2});X().globalAlpha=1;T('?',0,-40,330,'#ffe21f')}else frog({clean:1,leg:2})})}if(!f&&t<fr('i3',.3))T('ARLO FINCH',960,540,190,'#ffe21f')});
add('i4',talk(nK,'eli','worry',{...EB,s:1.7,look:[-.5,.2],g:'palm'}));
add('i5',(t,u)=>{cam(960,540,1.1+u*.07);nK(t);one('dad',960,480,1.85,t,{mood:'shock',look:[0,0]})});
add('i6',(t,u)=>{cam(960,540,1.04+u*.03);nK(t);one('junie',700,560,1.5,t,{mood:'flat',look:[.7,.1]});at(1380,620,1.1,0,()=>frog({}))});
add('i7',(t,u)=>{cam(1100,680,1.3+u*.05);chK(t);pop(t,A('i7')+.7,1130,770,()=>E(0,0,110,150,0,14,'#ffe21f'))});
add('i8',talk(nK,'dad','cool',{s:1.8,look:[.3,0],z:.05}));
const carve=(t,sh)=>{fill(G(0,1080,'#7a4b30','#5f3822'));fill(RG(960,440,820,'rgba(255,226,140,.55)','rgba(255,226,140,0)'));const j=sh*sin(t*38)*9;at(960,560,1.5,PI/2,()=>P('M-46,-330 C-80,-150 -30,60 -54,330 L40,336 C50,60 70,-160 46,-330Z','#e0a04a',12));L([[-200,1300],[300,1050],[620,640]],190,'#8b3140');hand(630,620,130,C.dad.skin);const s=sin(t*3)*170;L([[2100,1300],[1650,1000],[1240+s+j,560+j]],190,'#8b3140');at(1170+s+j,500+j,1.2,.5,()=>{R(-30,-190,60,150,16,'#8a5230',9);P('M-22,-40 H22 L0,60Z','#dfe5ee',8)});hand(1240+s+j,470+j,128,C.dad.skin)};
add('i9',(t,u)=>{cam(960,540,1.03+u*.02);nK(t);const d=1+min(3,floor(u/.55));D.who('dad',800,480,1.45,{mood:'flat',t,look:[.6,.7]});table();at(1330,900-250,1.1,0,()=>frog({clean:d>2}));T('DAY '+(44+d),960,140,130,'#ffe21f')});
addAt(fr('i9',.55),'i9',(t,u)=>{cam(960,540,1.08+u*.04);carve(t,1)});
add('i10',(t,u)=>{const s=u>1.5;cam(960,540,1.06+u*.04);if(!s)carve(t,0);else{burst(t,'#ffb52e','#ffc654',960,560);at(960,560,1.55,0,()=>frog({clean:1,leg:1}));for(let i=0;i<4;i++)pop(t,A('i10')+1.5+i*.12,[560,1380,1420,540][i],[260,220,760,800][i],()=>P('M0,-46 L12,-12 L46,0 L12,12 L0,46 L-12,12 L-46,0 L-12,-12Z','#fff',7))}});
const dealS=t=>{fill(G(0,1080,'#4a5a48','#2f3a30'));for(let i=0;i<4;i++)at(180+i*520,330,.7,0,()=>i%2?clockF(0,0,150,4,20):radio());x0('#5a3a26',-600,880,3200,900);x0('#7a5236',-600,880,3200,18)};
add('i11',(t,u)=>{cam(960,540,1.04+u*.02);dealS(t);D.who('deal',1300,480,1.4,{mood:'smug',t,look:[-.5,.4],open:u>1.6?.4*abs(sin(t*9)):0});at(560,690,1.05,0,()=>frog({clean:1,leg:1}));if(t>fr('i11',.36))big('$50',t,fr('i11',.36),900,170,150,'#fff');if(t>fr('i11',.72))big('“nice”',t,fr('i11',.72),1300,930,100,'#ffe21f')});
add('i12',talk(dealS,'eli','cool',{...EB,s:1.7,mute:1,look:[.5,0],g:'cross',z:.05}));

// ===== the bell (day 50) =====
add('j1',(t,u)=>{cam(150,2230,1.08+u*.03);SH(t,{hy:mix(1948,1880,ez((u-1)/1.2)),mood:'angry',sw:0,look:[-.6,.4]});dayCard(t,A('j1'),'DAY 50')});
add('j2',(t,u)=>{const h=mix(1700,480,ez(u/(B('j2')-A('j2')+.2)));cam(160,h+240,1.0);SH(t,{hy:h,mood:'strain',step:u*11,w:0})});
add('j3',(t,u)=>{cam(-20,680,1.45+u*.05);SH(t,{hy:440,mood:'worry',step:.4,look:[0,u>1.4?.1:-.5],w:0})});
addAt(fr('j3',.5),'j3',(t,u)=>{cam(-400,2330,1.7+u*.04);SH(t,{wm:'flat'})});
add('j4',(t,u)=>{cam(60,mix(520,260,ez(u/1.4)),1.35);SH(t,{hy:mix(420,150,ez(u/1.4)),mood:'shock',w:0,step:u*7})});
add('j5',(t,u)=>{const s=fr('j5',.36);if(t<s){cam(130,160,2.0+u*.1);SH(t,{hy:150,w:0,mood:'shock',step:0,look:[.8,-.4]})}else{cam(960,mix(560,470,ez(t-s)),1.0+(t-s)*.03);carved(t)}});
add('j6',(t,u)=>{const q=t>fr('j6',.86)?2:t>fr('j6',.76)?1:0;cam(mix(330,[330,760,1190][q],1),260,2.0+u*.03);carved(t)});
add('j7',(t,u)=>{cam(mix(1190,330,ez(u/.7)),mix(260,470,ez(u/.7)),2.0);carved(t);if(t>fr('j7',.6))pop(t,fr('j7',.6),330,490,()=>E(0,0,170,95,0,11,'#ffe21f'))});
add('j8',(t,u)=>{const v=ez((u-1)/1.6);cam(mix(700,1440,v),mix(500,850,v),mix(1.2,1.7,v)+u*.02);carved(t)});
add('j9',(t,u)=>{cam(1440,850,1.8+u*.07);carved(t);fill(RG(1500,890,420,'rgba(255,230,120,.3)','rgba(255,230,120,0)'))});
add('j10',(t,u)=>{const s=fr('j10',.48);if(t<s){cam(0,400,2.1+u*.1);SH(t,{hy:150,w:0,mood:'shock',step:0,sw:0,look:[.3,-.6]})}else{cam(960,540,1.04+(t-s)*.04);X().save();X().filter='sepia(.6)';gym(t,{});full('dad',760,1010,.95,{body:'strong',mood:'happy',t,look:[.4,0],arms:[[-220,330,-180,470],[260,250,330,150]],aw:86,sleeve:'#2f6fd0'});key(1100,480,.8,.2);X().restore();T('364',1480,520,240,'#ffe21f');if(t>s+1)big('/ 365',t,s+1,1500,730,120,'#ff6a50')}});
const RB=A('j11')+.7;
add('j11',(t,u)=>{cam(110,190,1.9-u*.1);SH(t,{hy:150,w:0,mood:'flat',step:0,sw:0,look:[.8,-.4],ring:t>RB?RB:0});if(t>RB)pop(t,RB,420,250,()=>T('DING!',0,0,100,'#ffe21f'),-.08)});
add('j12',talk(gymN,'walt','cool',{s:1.75,look:[-.4,0]}));
add('j13',talk(gymN,'eli',(t)=>t>fr('j13',.6)?'worry':'flat',{...EB,s:1.7,mute:1,look:[.4,.2],z:.05,f:'ots',w:'walt'}));
add('j14',talk(gymN,'eli','angry',{...EB,s:1.85,look:[.4,0],z:.06}));
add('j15',(t,u)=>{cam(960,540,1.1+u*.06);gym(t,{night:1,dk:.4});D.who('walt',960,470,1.9,{mood:'sad',t,look:[mix(-.4,.9,ez((u-.2)/.5)),.1]})});
add('j16',(t,u)=>{const s=B('j16')+.15;if(t<s){cam(960,540,1.16+u*.05);gym(t,{night:1,dk:.45});one('walt',960,470,1.95,t,{mood:'sad',look:[.9,.1]})}else{cam(960,540,1.05);x0('#33242a',-600,-600,3200,2400);R(700,130,520,880,8,'#4a3a3a',14);R(740,170,440,840,4,'#33424f',11);T('?',960,560,1,'#fff',{st:0});clockF(1500,330,140,5,0);x0('#241a24',-600,1010,3200,500);fill(RG(960,560,700,'rgba(255,220,140,.25)','rgba(255,220,140,0)'))}});
add('j17',talk(gymN,'eli','worry',{...EB,s:1.8,look:[.4,0]}));
add('j18',(t,u)=>{cam(960,540,1.08+u*.03);gym(t,{night:1,dk:.3});one('walt',960,480,1.75,t,{mood:u>1.5?'sad':'flat',look:[-.4,0]});L([[1240,560],[1330,1000]],24,'#a8683c',9)});
add('j19',(t,u)=>{cam(960,540,1.05+u*.05);gymN(t);D.who('eli',960,500,1.6,{...EB,mood:'sad',t,look:[0,-.4]});for(const [a,q] of[[480,.3],[1440,.45]])pop(t,fr('j19',q),a,420,()=>T('?',0,0,340,'#ffe21f'),a<960?-.1:.1)});

// ===== the auction (day 51) =====
add('k1',(t,u)=>{cam(960,mix(260,540,ez(u/2.6)),1.03);stage(t,{});heads(t);dayCard(t,A('k1'),'DAY 51')});
const row=(t,o={})=>{hall(t);D.who('dad',620,480,1.25,{mood:o.dm||'worry',t,look:o.dl||[.5,-.1],open:say('dad',t)});D.who('junie',1420,600,1.1,{mood:o.jm||'flat',t,look:o.jl||[-.3,-.1],open:say('junie',t)});D.who('eli',1020,520,1.25,{...EB,mood:o.em||'worry',t,look:o.el||[0,-.1],open:o.sp?say('eli',t):0});at(1020,680,1,0,()=>{P('M-22,0 H22 L34,190 L0,230 L-34,190Z','#c8321f',8)});for(let i=0;i<4;i++)R(i*560-160,960,500,300,60,'#5a1f2c',12)};
addAt(fr('k1',.64),'k1',(t,u)=>{cam(960,560,1.1+u*.04);row(t);});
const pem=(t,m,o={})=>{hall(t);if(o.ch!==0)at(1500,640,1.0,0,()=>frog({clean:1,leg:1}));one('pem',o.x||760,460,1.5,t,{mood:m,look:o.look||[.2,.1]});R(o.x?o.x-330:430,860,660,400,14,'#6b4128',13);R(o.x?o.x-360:400,820,720,64,10,'#8a5a34',12);if(o.ham!==undefined)at((o.x||760)+240,790,1,-.9*(1-o.ham),()=>{L([[0,0],[150,0]],22,'#a8683c',8);R(110,-60,70,120,14,'#8a5230',10)})};
add('k2',(t,u)=>{cam(960,540,1.03+u*.03);pem(t,'flat')});
add('k3',(t,u)=>{cam(mix(960,1400,ez(u/1.6)),mix(540,680,ez(u/1.6)),mix(1.03,1.7,ez(u/1.6)));pem(t,'flat');if(u>1.4)fill(RG(1560,760,300,'rgba(255,240,150,.35)','rgba(255,240,150,0)'))});
add('k4',(t,u)=>{cam(720,500,1.45+u*.04);row(t,{dm:'shock',dl:[0,0]})});
addAt(fr('k4',.5),'k4',(t,u)=>{cam(660,470,1.5+u*.05);hall(t);D.who('eli',1100,560,1.15,{...EB,mood:'happy',t,look:[-.8,0]});D.who('dad',620,mix(520,450,ez(u/1)),1.4,{mood:u>.8?'happy':'flat',t,look:[.4,-.1]});for(let i=0;i<4;i++)R(i*560-160,960,500,300,60,'#5a1f2c',12)});
add('k5',(t,u)=>{cam(880,520,1.12+u*.04);pem(t,'flat',{look:[-.2,.2]})});
add('k6',(t,u)=>{const s=fr('k6',.3);if(t<s){cam(960,540,1.05);stage(t);heads(t)}else{const v=(t-s)*.4;cam(960+v*30,mix(300,40,ez(v*2)),1.25+v*.05);hall(t);for(let i=0;i<5;i++)if(t>s+.3+i*.24)0;for(let i=0;i<5;i++){const a=360+i*300,b=60+(i%2)*50;L([[a,-600],[a,b]],8,INK,0);P(`M${a-74},${b+70} L${a-34},${b} H${a+34} L${a+74},${b+70}Z`,'#c8622b',10);E(a,b+82,28,24,'#fff3a8',7);fill(RG(a,b+100,190,'rgba(255,240,160,.4)','rgba(255,240,160,0)'));if(t>s+.3+i*.24)pop(t,s+.3+i*.24,a,b+215,()=>T(String(i+1),0,0,130,'#ffe21f'));const t2=s+1.95+i*.2;if(t>t2)pop(t,t2,a,b+215,()=>T(String(i+1),0,0,150,'#8ed08a'))}}});
const paddle=(px,py,n,s=1)=>at(px,py,s,.05,()=>{L([[0,60],[0,220]],26,'#a8683c',9);E(0,0,100,100,'#fff',12);T(n,0,6,90,'#c8321f',{st:0})});
const bid=(id,q,s,c)=>(t)=>{if(t>fr(id,q))big(s,t,fr(id,q),1420,250,c||190,'#8ed08a')};
add('k7',(t,u)=>{cam(960,540,1.05+u*.03);hall(t);heads(t);at(620,520,1.35,0,()=>lady(t,{smile:1}));paddle(980,mix(700,360,back(u/.4)),'7',1.1);bid('k7',.1,'$500')(t)});
add('k8',(t,u)=>{cam(960,540,1.04+u*.03);stage(t,{pod:0});heads(t);paddle([1180,300,1560][floor(u/.9)%3],mix(900,620,back((u%.9)/.3)),['12','7','31'][floor(u/.9)%3],.9);if(t<fr('k8',.4))bid('k8',.05,'$1,000')(t);else if(t<fr('k8',.75))bid('k8',.4,'$2,000')(t);else bid('k8',.75,'$3,000')(t)});
add('k9',(t,u)=>{cam(820,540,1.25+u*.04);row(t,{em:u>1.6?'strain':'shock',dm:'shock'});L([[640,960],[760,860],[880,800]],80,'#8b3140');hand(890,796,52,C.dad.skin)});
add('k10',(t,u)=>{cam(900,520,1.1+u*.04);pem(t,'happy',{look:[.1,.1]});bid('k10',.05,'$4,000')(t)});
add('k11',(t,u)=>{cam(960,540,1.08+u*.07);hall(t);fill('rgba(16,6,30,.35)');one('voss',960,480,1.75,t,{mood:'smug',look:[-.2,.1]});L([[1500,1200],[1520,900],[1480,640]],120,'#f3e6c8');paddle(1480,400,'1',1.0);hand(1480,600,60,C.voss.skin);if(u>.3)screen(()=>big('$6,000',t,A('k11')+.4,400,250,170,'#8ed08a'))});
add('k12',(t,u)=>{cam(1020,520,1.35+u*.06);row(t,{em:'angry',el:[-.8,-.1],dm:'angry',dl:[.8,0]})});
add('k13',(t,u)=>{cam(960,540,1.04+u*.03);hall(t);D.who('voss',1450,420,1.0,{mood:'smug',t,look:[-.6,.2]});heads(t);at(640,560,1.45,0,()=>lady(t,{lx:u>1.6?1.6:0}))});
addAt(fr('k13',.72),'k13',(t,u)=>{cam(960,540,1.1+u*.05);burst(t,'#6a3f88','#7a4a98',960,560);at(660,620,1.6,0,()=>lady(t,{lx:1.4,smile:1}));const y=mix(1100,420,back(u/.4));L([[1220,1400],[1220,y+240]],130,'#7a5aa8');L([[1220,y+120],[1220,y-60]],46,'#f0c8a8');E(1220,y+170,80,76,'#f0c8a8',11)});
add('k14',(t,u)=>{cam(960,540,1.06+u*.03);const s=fr('k14',.6);if(t<s){pem(t,'shock',{look:[-.2,.2]});bid('k14',.05,'$6,400')(t)}else{hall(t);D.who('voss',960,480,1.75,{mood:'flat',t,look:[.3,.2]});}});
add('k15',(t,u)=>{cam(860,520,1.15+u*.06);const h=t<fr('k15',.5)?0:0;pem(t,'flat',{ham:0+.15*sin(t*5),ch:0});big(t<fr('k15',.5)?'ONCE':'TWICE',t,t<fr('k15',.5)?fr('k15',.18):fr('k15',.68),1640,300,120,'#fff')});
const HM=A('k16')+.12;
add('k16',(t,u)=>{shake(t,HM,.5,26);cam(960,540,1.06+u*.02);if(u<.9)pem(t,'happy',{ham:t>HM?1:(u/.26),ch:0});else{hall(t);full('eli',980,1180-abs(sin(t*8))*40,1.1,{...EB,mood:'happy',t,open:.7,arms:[[-260,60,-190,-220],[260,60,190,-220]],aw:78});full('dad',480,1160-abs(sin(t*8+1))*22,1.1,{mood:'happy',t,open:.7,arms:[[-240,60,-200,-180],[240,60,200,-180]],aw:86});D.who('junie',1520,620,1.2,{mood:'flat',t:1,look:[-.2,-.3]})}big('SOLD!',t,HM,1460,230,200)});
add('k17',(t,u)=>{cam(1300,560,1.25+u*.05);hall(t);one('junie',1300,540,1.55,t,{mood:'worry',look:[-.4,-.2]})});
add('k18',talk(t=>hall(t),'eli','happy',{...EB,s:1.7,look:[.5,.3]}));
add('k19',(t,u)=>{cam(960,540,1.12+u*.07);hall(t);fill('rgba(16,8,40,.35)');one('junie',960,500,1.8,t,{mood:'sad',look:[0,0]})});
addAt(B('k19')+.15,'k19',(t,u)=>{cam(960,540,1.05+u*.08);fill(G(0,1080,'#1b1240','#3a1a3c'));at(960,700,1.05,0,()=>house());at(1250,mix(120,300,ez((u-.25)/.2)),1.5,mix(-.9,0,ez((u-.25)/.2)),()=>{L([[0,0],[320,-10]],30,'#a8683c',9);R(-100,-110,130,220,22,'#8a5230',13)});shake(t,B('k19')+.6,.4,20)});
add('k20',(t,u)=>{cam(960,540,1.03+u*.02);nstreet(t,200);at(960,960,1.0,0,()=>ice(t,{go:1,dr:()=>D.who('eli',298,-236,.4,{...EB,mood:'sad',t,look:[.5,.2]})}))});

// ===== ten thousand =====
const pile=(t,n)=>{for(let i=0;i<n;i++){const r=floor(i/6);at(960+((i%6)-2.5)*180+(r%2)*40,872-r*44,1,(rnd(i)-.5)*.08,()=>{R(-86,-26,172,52,6,'#8ed08a',8);R(-16,-26,32,52,2,'#f4ead0',5)})}};
add('l1',(t,u)=>{cam(960,540,1.02+u*.02);nK(t);table();pile(t,floor(cl(u/3)*30));big('$6,400',t,A('l1')+.2,560,320,150,'#8ed08a');if(t>fr('l1',.5)){T('+',960,330,140,'#fff');big('$3,600',t,fr('l1',.52),1380,320,150,'#8ed08a',.05)}});
add('l2',(t,u)=>{cam(960,540,1.04+u*.04);nK(t);one('junie',960,480,1.5,t,{mood:u>.8?'shock':'flat',look:[0,.4]});table();pile(t,18);big('$10,000',t,A('l2')+.3,1460,200,170,'#8ed08a')});
add('l3',(t,u)=>{cam(960,540,1.0+u*.03);nK(t);for(const [k,a,b,s] of[['dad',400,470,1.1],['mom',790,480,1.05],['eli',1180,480,1.1],['junie',1560,590,1.0]])D.who(k,a,b,s,{mood:k==='junie'?'flat':'shock',body:k==='eli'?'big':undefined,t:t+a,look:[(960-a)/900,.7]});table();pile(t,30);eliH(t,'DAY 51','$10,000')});
add('l4',(t,u)=>{cam(960,540,1.06+u*.03);const v=ez((u-.4)/.5)-ez((u-1.3)/.2)*.7,y=mix(500,640,v);nK(t);D.who('mom',820,470,1.55,{mood:u>1?'happy':'worry',t,look:[.4,.5]});L([[1000,900],[1300,820],[1260,y]],84,'#2aa79b');table();pile(t,24);L([[1250,y],[1215,y+78]],26,C.mom.skin,8);hand(1258,y,48,C.mom.skin)});
addAt(fr('l4',.52),'l4',(t,u)=>{cam(960,540,1.06+u*.04);nK(t);D.who('dad',960,470+sin(t*14)*8,1.7,{mood:'happy',t,open:.45+.35*abs(sin(t*7)),tilt:sin(t*7)*.04,look:[0,0]});table();pile(t,12)});
add('l5',(t,u)=>{const s=fr('l5',.42);if(t<s){cam(960,540,1.05+u*.04);nK(t);D.who('eli',960,480,1.6,{...EB,mood:'happy',t,look:[0,.4]});table();pile(t,18)}else{cam(960,540,1.04+(t-s)*.03);X().save();X().filter='grayscale(1)';stairBG(t,1);at(1120,520,.95,-.32,()=>fridge());D.who('eli',700,620,1.1,{...EB,mood:'shock',t,sweat:1,look:[.8,-.5]});X().restore();fill('rgba(60,70,110,.25)');label('DAY 1',t,s)}});
add('l6',(t,u)=>{cam(960,540,1.04+u*.04);const s=B('l6')+.05;nK(t);for(const [k,a,b,sc] of[['dad',400,470,1.1],['mom',790,480,1.05],['eli',1180,480,1.1],['junie',1560,590,1.0]])D.who(k,a,b,sc,{mood:t>s?'worry':'happy',body:k==='eli'?'big':undefined,t:t+a,look:[t>s?.9:0,0]});table();pile(t,24);for(let i=0;i<3;i++)if(t>s+i*.22)pop(t,s+i*.22,1560-i*30,150+i*85,()=>T('KNOCK',0,0,64,'#ffe21f'),.1)});
add('l7',(t,u)=>{cam(960,540,1.06+u*.06);kitchen(t,.4);one('eli',960,480,1.75,t,{...EB,mood:'angry',mute:1,look:[.7,0]})});

// ===== the offer =====
add('m1',(t,u)=>{cam(960,540,1.02+u*.03);porch(t);full('voss',1400,1010,1.0,{mood:'smug',t,look:[-.7,0],arms:AC.REST,open:say('voss',t)});at(400,0,.95,0,()=>AC.backOf('eli',-1,t))});
add('m2',talk(porch,'voss','smug',{s:1.65,look:[-.5,.1],f:'ots',w:'eli',g:'palm'}));
addAt(fr('m2',.45),'m2',talk(porch,'voss','cool',{s:1.8,look:[-.4,.1],z:.04}));
add('m3',talk(porch,'voss','smug',{s:1.7,look:[-.4,0],g:'chest',ov:t=>{if(t>fr('m3',.62))big('$1,000 / WEEK',t,fr('m3',.62),1350,900,120,'#8ed08a')}}));
add('m4',talk(porch,'eli','angry',{...EB,s:1.85,look:[.5,0]}));
add('m5',talk(porch,'voss','smug',{s:1.75,look:[-.4,0],z:.05}));
addAt(fr('m5',.42),'m5',(t,u)=>{cam(960,540,1.02+u*.03);letter(t,A('m5')-9);if(t>fr('m5',.62))pop(t,fr('m5',.62),960,600,()=>{R(-420,-130,840,260,24,'rgba(255,255,255,.85)',20,'#2f8a4a');T('PAID',0,10,240,'#2f8a4a',{st:0})},-.12)});
add('m6',(t,u)=>{const s=fr('m6',.5);cam(960,540,1.04+u*.02);if(t<s){room(t);R(240,760,1440,300,50,'#6b4128',13);R(260,620,560,230,80,'#e8edf7',12);at(600,640,1,-1.25,()=>D.who('mom',0,0,1.1,{mood:'tired',t,blink:1,body:'none'}));P('M700,900 C760,620 1500,640 1640,860 V1200 H600Z','#a85a7a',12)}else{kitchen(t);D.who('junie',620,560,1.35,{mood:'happy',t,look:[.7,.2]});table();for(let i=0;i<12;i++)egg(960+(i%6)*130,860-floor(i/6)*90,1.1)}});
add('m7',(t,u)=>{cam(960,540,1.12+u*.12);porch(t);fill('rgba(10,6,30,.35)');D.who('eli',1000,480,1.85,{...EB,mood:'shock',t:1,look:[.4,0]})});
add('m8',talk(porch,'eli','worry',{...EB,s:1.7,look:[.6,0],f:'ots',w:'voss'}));
add('m9',talk(porch,'voss','smug',{s:1.75,look:[-.4,0],g:'palm'}));
addAt(fr('m9',.2),'m9',(t,u)=>{cam(960,540,1.04+u*.03);fill(G(0,1080,'#1b1240','#3a2a5c'));fill(RG(960,540,700,'rgba(255,220,130,.5)','rgba(255,220,130,0)'));key(960,470,1.9,sin(t*2.4)*.12);dust(t,30)});
addAt(fr('m9',.52),'m9',talk(porch,'voss','cool',{s:1.95,look:[-.3,.05],z:.06}));
add('m10',talk(porch,'eli','worry',{...EB,s:1.8,look:[.5,0]}));
add('m11',talk(porch,'voss','smug',{s:1.9,look:[-.35,0],z:.05}));
add('m12',(t,u)=>{cam(960,540,1.05+u*.04);fill('#2f6fd0');for(let i=0;i<7;i++)L([[-100,i*200-60],[2020,i*200-100]],5,'rgba(20,50,120,.25)',0);const v=ez(u/1.2),y=mix(140,470,v);at(960,y,1,.03,()=>{R(-250,-330,500,660,8,'#fffdf4',12);T('CONTRACT',0,-240,76,'#2a2f5e',{st:0});for(let i=0;i<4;i++)x0('#c9c6d8',-190,-150+i*44,380,12)});if(u<1.6){L([[1900,-200],[1600,40],[1200,y-150]],130,'#f3e6c8');hand(1190,y-160,84,C.voss.skin)}R(500,480,920,640,30,'#2a63bd',14);L([[540,530],[1380,530]],8,'#1f4c9a',0);at(960,760,3,0,()=>D.patch(0,0))});
add('m13',talk(porch,'voss','smug',{s:1.8,look:[-.4,.1],z:.04}));
addAt(fr('m13',.6),'m13',(t,u)=>{cam(1440,850,1.7+u*.08);carved(t);fill('rgba(16,8,40,.3)')});
add('m14',talk(porch,'eli','shock',{...EB,s:1.9,look:[.4,0],z:.08}));
add('m15',(t,u)=>{cam(960,540,1.12+u*.06);porch(t);fill('rgba(10,6,30,.3)');one('voss',1000,480,1.9,t,{mood:'smug',look:[-.2,0]})});
addAt(B('m15')+.35,'m15',(t,u)=>{cam(960,540,1.02+u*.02);porch(t);full('eli',420,1010,.95,{...EB,mood:'worry',t,look:[.8,.1],arms:AC.REST,aw:72});at(1240+u*150,0,1,0,()=>AC.backOf('voss',-1,t))});

// ===== 4:51 =====
const edge=(t,o={})=>{room(t);R(200,800,1520,300,50,'#6b4128',13);R(220,740,1480,170,60,'#5a6fb8',12);D.who('eli',960,480,1.3,{body:'tee',mood:'worry',t,...o});for(const s of[-1,1]){L([[960+s*130,740],[960+s*250,860],[960+s*250,790]],62,C.eli.skin)}at(700,700,.55,-.08,()=>{R(-250,-330,500,660,8,'#fffdf4',14);T('CONTRACT',0,-240,76,'#2a2f5e',{st:0});for(let i=0;i<5;i++)x0('#c9c6d8',-190,-150+i*50,380,14);L([[-190,220],[190,220]],7,INK,0)});key(1220,670,.72,.15+sin(t*2)*.03);hand(710,800,40,C.eli.skin);hand(1214,770,40,C.eli.skin)};
add('q1',(t,u)=>{cam(960,430,1.02+u*.02);clockD('4:51');dayCard(t,A('q1'),'DAY 52')});
add('q2',(t,u)=>{cam(960,540,1.0+u*.02);edge(t,{look:[-.7,.6]})});
addAt(fr('q2',.45),'q2',(t,u)=>{cam(720,660,1.7+u*.05);edge(t,{look:[-.7,.6]})});
add('q3',(t,u)=>{cam(1200,640,1.75+u*.05);edge(t,{look:[.7,.6]})});
add('q4',(t,u)=>{cam(960,540,1.04+u*.03);fill(G(0,1080,'#1c2148','#12152f'));R(620,100,680,960,8,'#3a2c40',14);x0('#2a3060',660,140,600,920);R(690,640,560,260,50,'#6b4128',11);at(870,600,1,-1.2,()=>D.who('mom',0,0,.72,{mood:'tired',t,blink:1,body:'none'}));P('M900,780 C940,600 1200,620 1260,760 V960 H860Z','#a85a7a',10);x0('#1c2148',1306,-600,1500,2400);x0('#1c2148',-600,-600,1212,2400);R(620,100,680,960,8,0,14);for(let i=0;i<2;i++){const v=(t*.45+i*.5)%1;X().globalAlpha=sin(v*PI);T('z',1020+v*90,480-v*180,60+v*50,'#fff');X().globalAlpha=1}});
add('q5',(t,u)=>{cam(960,480,1.3+u*.06);const s=fr('q5',.75);edge(t,{look:[0,.3],blink:t>s+.3?1:0,mood:t>s?'tired':'worry'});if(t>s)fill(`rgba(6,4,20,${.55*ez((t-s)/1.4)})`)});
add('q6',(t,u)=>{cam(960,540,1.04+u*.04);clockD('4:56')});
add('q7',(t,u)=>{cam(960,540,1.0+u*.02);gymFront(t,{night:1});full('walt',760,1010,.85,{mood:'flat',t,look:[.8,-.2],arms:[[-210,330,-130,450],[210,330,130,450]],aw:80});});
addAt(fr('q7',.6),'q7',(t,u)=>{cam(960,540,1.04+u*.04);gym(t,{night:1,dk:.35,nobench:1});clockF(1400,380,230,4,57+cl(u/2)*1.5);D.who('walt',640,520,1.5,{mood:'flat',t,look:[.8,-.4]})});
add('q8',(t,u)=>{cam(960,540,1.08+u*.06);clockD('4:59')});
add('q9',(t,u)=>{cam(960,540,1.12+u*.06);gym(t,{night:1,dk:.4,nobench:1});one('walt',960,470,1.95,t,{mood:'worry',look:[.4,.1]})});
addAt(B('q9')+.25,'q9',(t,u)=>{cam(960,540,1.0+u*.05);fill('#1a1420');R(660,60,600,980,8,'#4a3a3a',16);R(710,110,500,930,4,'#33424f',12);E(1140,600,22,22,'#ffd54a',8);fill(RG(960,540,640,'rgba(255,220,140,.22)','rgba(255,220,140,0)'));digi('4:59')});
const BL=B('q9')+2.1;addAt(BL,'q9',()=>fill('#0a0514'));
const next=()=>screen(()=>{R(48,44,420,90,18,INK,0);T('NEXT TIME',258,92,58,'#ffe21f',{st:0})});
add('n1',(t,u)=>{cam(960,540,1.02+u*.03);fill(G(0,900,'#5a2c6e','#f08a4b'));x0('#3f6b46',-600,820,3200,900);at(960,600,1.0,0,()=>house());for(const [k,a] of[['dad',300],['mom',520]])D.who(k,a,700,.75,{mood:'sad',t,look:[.8,-.2]});D.who('junie',1560,760,.7,{mood:'sad',t,look:[-.8,-.2]});if(t>A('n1')+1.4)at(960,440,back((t-A('n1')-1.4)/.3)||.01,-.1,()=>{R(-330,-90,660,180,18,'#fff',14,'#c8321f');T('AUCTION',0,6,130,'#c8321f',{st:0})});next()},.3);
addAt(fr('n1',.5),'n1',(t,u)=>{cam(960,540,1.03+u*.03);burst(t,'#c8321f','#d8432c',960,560);D.who('eli',960,560,1.35,{...EB,mood:'shock',t,sweat:1,look:[0,0]});big('24 HOURS',t,fr('n1',.52),420,300,120);if(t>fr('n1',.74))big('$19,000',t,fr('n1',.74),1510,300,140,'#8ed08a',.05);next()});
const E0=B('n2')+.5;
add('n2',(t,u)=>{if(t<E0){cam(960,540,1.06+u*.03);blue(t,'#1f6f5a','#268068');one('eli',960,540,1.6,t,{...EB,mood:'sad',look:[0,0]});for(let i=0;i<2;i++){const f=t*3+i*3;E(960+cos(f)*300,300+sin(f*1.4)*90,9,7,INK,0)}}
 else{const w=t-E0;burst(t,'#1b1240','#261a54',960,420);cam(960,540,1);T('TO BE CONTINUED',960,150,130,'#ffe21f');D.who('eli',960,560,1.25,{...EB,mood:'cool',t});D.who('junie',250,980,.5,{mood:'flat',t});for(const [a,s] of[[330,'NEXT EPISODE'],[1590,'EPISODE 2']]){R(a-280,390,560,320,18,'rgba(255,255,255,.08)',10,'#ffe21f');T(s,a,770,44,'#fff')}if(w<.3)fill(`rgba(10,5,20,${1-w/.3})`);const f=ez((t-cues.total+.6)/.5);if(f)fill(`rgba(10,5,20,${f})`)}});

const ST=N.map(s=>s[0]);ST.forEach((s,i)=>{if(i&&s<=ST[i-1])throw Error('shot order '+i+' '+s+' '+ST[i-1])});
function frame(c,t){Lb.setX(c);c.save();let i=0;while(i+1<ST.length&&t>=ST[i+1])i++;N[i][1](t,t-ST[i]);c.restore();c.globalAlpha=1;c.filter='none';c.save();vig(.42);c.restore()}
module.exports={frame,ST,total:cues.total,createCanvas:D.createCanvas,Q,EV:{TI,BL,RB,HM}};
