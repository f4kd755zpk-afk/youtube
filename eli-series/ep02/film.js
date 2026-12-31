// Episode 2, every shot. frame(ctx,t) draws the picture at time t.
const Lb=require('./lib.js'),St=require('./sets.js');
const {D,AC,cues,Q,A,B,cl,ez,back,mix,rnd,say,cam,G,RG,fill,pop,vig,screen,shake,dust,hud,label,burst,kitchen,table,egg,night,notebook,stairBG,door,note,letter,X,barbell,bucket,gym,clockF,gymFront,key,phone,sandwich,safe,photo,desk,broom,x0,hall,sweep,gymN,backP,dayCard,dip,couch,house}=Lb;
const {INK,P,E,R,L,T,at,full,hand,C}=D,{sin,cos,PI,min,max,abs,floor}=Math;
const {F3,BEAM,JAM,EX,SX,ES,hang,pulley,block,hydrant,iron,dock,loft,harbor,yard,openSafe,envelope,report,beans,rig}=St;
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
const SY=F3-178,OUT=SY-14; // safe resting on the sill / hanging just clear of it
const arrow=(px,py,s,r,c)=>at(px,py,s,r,()=>P('M-34,120 V-20 H-90 L0,-130 L90,-20 H34 V120Z',c,14));
const strainLines=(t,cx,cy,r)=>{for(let i=0;i<10;i++){const a=i*PI/5+floor(t*12)*.7;L([[cx+cos(a)*r,cy+sin(a)*r],[cx+cos(a)*(r+90),cy+sin(a)*(r+90)]],12,'#fff',0)}};

// ===== cold open =====
const cy=t=>mix(-760,-1330,cl((t-A('o4'))/(A('o14')-A('o4'))));                 // Eli's hands while he is flying up
const cs=t=>({y:OUT+20+(cy(t)+760)*-.12,out:1,sw:.03}),CO=(t,o={})=>dock(t,{hy:cy(t),safe:cs(t),body:'rip',kick:1,crowd:'shock',...o});
add('o1',(t,u)=>{const y=cs(t).y;cam(SX,y-10,1.75-u*.08,-.03);CO(t)},.35);
add('o2',(t,u)=>{cam(SX+130,cs(t).y+20,1.25-u*.03,.02);CO(t);big('1,100 LB',t,A('o2')+.5,SX+440,cs(t).y+20,150)});
add('o3',(t,u)=>{const v=ez(u/1.6);cam(mix(SX,860,v),mix(-1500,-1020,v),mix(1.1,.47,v));CO(t)});
add('o4',(t,u)=>{const v=ez(u/1.3);cam(mix(SX,EX,v),mix(-1500,cy(t)+250,v),mix(1,1.45,v));CO(t,{mood:u>1.5?'shock':'strain',look:u>1.5?[0,0]:[-.6,-.6]})});
add('o5',(t,u)=>{cam(SX+90,cs(t).y,1.35+u*.05);CO(t);pop(t,A('o5')+.4,SX+330,cs(t).y+20,()=>arrow(0,sin(t*9)*16,1,PI,'#c8321f'))});
add('o6',(t,u)=>{cam(EX+60,cy(t)+230,1.35+u*.05);CO(t,{mood:'shock',look:[0,.9]});pop(t,A('o6')+.5,EX+330,cy(t)+260,()=>arrow(0,sin(t*9)*-16,1,0,'#ffe21f'))});
add('o7',(t,u)=>{cam(EX,cy(t)+190,2.7+u*.1,.04);CO(t,{mood:u>.9?'sad':'flat',look:[0,0]})});
const movWin=(t,u,z=1.75)=>{cam(760,-1570,z+u*.04);CO(t,{mov:'flat',safe:{y:-1190,out:1},movL:[.9,.6]})};
add('o8',(t,u)=>{cam(960,540,1.03+u*.03);fill(G(0,1080,'#6b4b40','#a06f52'));x0('#d8b98a',-600,900,3200,90);x0('#8d5744',-600,990,3200,500);one('mov1',560,480,1.35,t,{mood:'flat',look:[.9,mix(.6,-.6,ez(u/2))]});one('mov2',1330,480,1.35,t,{mood:'flat',look:[.6,mix(.6,-.6,ez(u/2))]});L([[1740,-100],[1740,1200]],22,'#e3c78f',8);const y=mix(1500,500,ez(u/2.1));at(1740,y,.62,0,()=>D.who('eli',0,0,1,{body:'rip',mood:'worry',t,sweat:1,look:[-.9,0]}));L([[1700,y+90],[1660,y-160],[1734,y-230]],46,'#2f6fd0');hand(1740,y-240,30,C.eli.skin)});
add('o9',(t,u)=>{cam(960,540,1.06+u*.03);fill(G(0,1080,'#6b4b40','#a06f52'));x0('#d8b98a',-600,900,3200,90);x0('#8d5744',-600,990,3200,500);one('mov1',560,480,1.35,t,{mood:'flat',look:[u>1?.6:.8,-.6]});one('mov2',1330,480,1.35,t,{mood:'worry',look:[-.4,u>.8?-.9:0]});L([[1740,-100],[1740,1200]],22,'#e3c78f',8)});
add('o10',(t,u)=>{cam(960,540,1.03+u*.03);burst(t,'#1f6f5a','#268068',960,560);one('eli',560,520,1.2,t,{body:'rip',mood:'sad',look:[.7,.2]});for(let i=0;i<2;i++)pop(t,A('o10')+1.1+i*.2,1290+i*70,520+i*80,()=>{R(-230,-110,460,220,12,'#8ed08a',11);R(-208,-88,416,176,8,0,6,'#3f8a4a');T('$1',0,6,130,'#1f5c30',{st:0})},-.1+i*.14);if(t>A('o10')+1.6)big('$2',t,A('o10')+1.6,1330,860,170)});
const pocketShot=(t,u,rip)=>{fill('#2f6fd0');for(let i=0;i<7;i++)L([[-100,i*200-60],[2020,i*200-100]],5,'rgba(20,50,120,.25)',0);at(960,230,3,0,()=>D.patch(0,0));const j=rip>0?0:sin(t*50)*3;R(520,440,880,620,30,'#2a63bd',14);for(let i=0;i<3;i++){const v=max(0,rip*2-.3-i*.28);if(v<1.4)iron(720+i*230+j,620+i%2*30+v*v*900,2.1,v*3)}
 if(rip>0){const w=min(1,rip*2.4);P(`M560,${1030-10*w} L700,${880-120*w} L820,${1010} L940,${860-90*w} L1080,${1010} L1220,${880-140*w} L1360,1040 V1300 H560Z`,'#1a3f80',11)}else{P('M520,440 H1400 V760 H520Z','#2a63bd',14);L([[550,480],[1370,480]],8,'#1f4c9a',0)}for(let i=0;i<9;i++)L([[545+i*96,1020],[590+i*96,1020]],8,rip>0?'#1a3f80':'#ffd23a',0)};
add('o11',(t,u)=>{cam(960,600,1.0+u*.03);pocketShot(t,u,3)});
add('o12',(t,u)=>{cam(960,540,1.05+u*.06);fill(G(0,1080,'#7cc4ea','#f3e8c4'));const j=sin(t*44)*5;L([[960,-200],[960,1300]],70,'#e3c78f',13);for(let i=0;i<22;i++)L([[930,i*60-60],[990,i*60-20]],7,'#b8975a',0);for(const [a,b,s] of[[430,1000,-1],[620,1300,1]]){}L([[380,1400],[560,900],[880,560+j]],170,'#2f6fd0');L([[1540,1400],[1380,980],[1040,760-j]],170,'#2f6fd0');hand(930+j,520,130,C.eli.skin);hand(990-j,740,130,C.eli.skin);const n=60-floor(cl(u/2.6)*4);screen(()=>{at(1580,260,1,0,()=>{E(0,0,150,150,'#fff',16);x0; T(String(n),0,8,150,'#c8321f',{st:0})})})});
const boysStrain=(t,u,o={})=>{loft(t,{safe:0});const j=sin(t*40)*4;at(960+j,660,1,0,()=>safe(1));for(const [k,a,s] of[['mov2',520,-1],['mov3',1400,1]]){D.who(k,a,480,1.05,{mood:o.m||'strain',t,sweat:1,look:[-s*.8,.4]});L([[a+s*150,720],[a+s*120,860],[960+s*236,740+j]],92,'#f7f4ec');hand(960+s*240,738+j,48,C[k].skin)}D.who('mov1',960,250,.95,{mood:o.m||'strain',t,sweat:1,look:[0,.8]});for(const s of[-1,1]){L([[960+s*170,430],[960+s*150,480]],80,'#f7f4ec');hand(960+s*130,420+j,44,C.mov1.skin)}};
add('o13',(t,u)=>{cam(960,540,1.03+u*.03);boysStrain(t,u)});
addAt(A('o13')+3.1,'o13',(t,u)=>{cam(960,540,1.02+u*.04);burst(t,'#c8622b','#d8733a',960,560);one('mov1',620,500,1.35,t,{mood:'cool',look:[0,0]});for(let i=0;i<5;i++){const a=[[380,760],[880,770],[430,640],[830,650],[620,860]][i];pop(t,A('o13')+3.5+i*.22,a[0],a[1],()=>{E(0,0,44,44,0,10,'#ffe21f')})}one('eli',1420,640,1.0,t,{body:'tee',mood:'sad',look:[-.8,-.2]});if(t>A('o13')+5.2)big('0 PLACES',t,A('o13')+5.2,1420,960,96,'#fff',.03)});
add('o14',(t,u)=>{cam(960,540,1.04+u*.04);loft(t,{safe:0});at(960,650,1,0,()=>safe(1));for(const [k,a,r] of[['mov2',430,-.25],['mov1',960,0],['mov3',1500,.25]])if(k!=='mov1')at(a,800,1,r,()=>D.who(k,0,-60,1.05,{mood:'sad',t,sweat:1,look:[0,.7]}))});
add('o15',(t,u)=>{cam(EX,cy(t)+200,2.4+u*.12,-.03);CO(t,{mood:u>1.1?'strain':'cool',look:[0,0]})});
const envSafe=(t,u,o={})=>{fill(G(0,1080,'#1b1240','#3a1a3c'));fill(RG(960,560,820,'rgba(255,210,110,.6)','rgba(255,210,110,0)'));at(960,560,1.6,-.05+sin(t)*.01,()=>envelope(o.n||'Frank Brooks',o.s||0));dust(t,40)};
add('o16',(t,u)=>{cam(960,540,1.02+u*.02);fill('#26223a');fill(RG(960,540,900,'rgba(255,220,140,.35)','rgba(255,220,140,0)'));at(960,560,1.75,0,()=>openSafe(ez((u-.4)/1),()=>{at(20,-120,.36,-.06,()=>envelope('Frank Brooks'))}))});
addAt(A('o16')+2.3,'o16',(t,u)=>{cam(960,540,1+u*.05);envSafe(t,u)});
add('o17',(t,u)=>{cam(960,540,1.04+u*.05);fill(G(0,1080,'#141030','#2c1c3c'));at(960,560,1.6,0,()=>openSafe(1-ez((u-.7)/.8),()=>{at(20,-100,.36,-.06,()=>envelope('Frank Brooks'))}));const v=1-ez((u-.9)/.7);L([[1960,700],[1500,680],[1090+200*(1-v),470]],110,'#3b3550');hand(1080+210*(1-v),466,60,'#6a5a6a');big('11 YEARS AGO',t,A('o17')+.9,960,950,110,'#fff',-.02)});
add('o18',(t,u)=>{cam(960,540,1+u*.03);x0('#e2cfa2',-600,-600,1560,2400);x0('#6b7080',960,-600,1700,2400);L([[960,-600],[960,1700]],14,INK,0);at(480,560,1.25,0,()=>D.who('voss',0,0,1,{mood:'shock',t:1,look:[.6,.2]}));at(1440,560,1.25,0,()=>D.who('walt',0,0,1,{mood:'worry',t:1,look:[-.6,.2]}));fill('rgba(16,8,40,.55)');for(const a of[480,1440])pop(t,A('o18')+(a<900?1.2:1.5),a,520,()=>T('?',0,0,420,'#ffe21f'));if(t>A('o18')+2.9)big('DON’T OPEN IT',t,A('o18')+2.9,960,930,150,'#fff')});
add('o19',(t,u)=>{cam(EX-60,cy(t)+260,1.5-u*.25);CO(t,{mood:'strain',look:[0,.9]});});
const TI=B('o19')+.55;
addAt(TI,'o19',(t,u)=>{burst(t,'#c8321f','#d8432c',960,540);cam(960,540,1+u*.03);for(const a of[300,1620])at(a,720,.62,a<960?-.12:.12,()=>safe(1));pop(t,TI+.05,960,400,()=>T('TOO HEAVY',0,0,250,'#ffe21f'),-.03);pop(t,TI+.6,960,680,()=>T('80 DAYS LEFT',0,0,140,'#fff'),.02);pop(t,TI+1.0,960,890,()=>{R(-230,-50,460,100,20,INK,0);T('EPISODE 2',0,2,60,'#fff',{st:0})})});

// ===== the picture (day 10) =====
add('a1',(t,u)=>{cam(960,540,1.04+u*.03);gymN(t);one('eli',960,430,1.45,t,{...EB,mood:'shock',look:[0,.8]});at(960,860,.42,0,()=>{X().translate(-960,-540);photo(t)});hand(690,880,58,C.eli.skin);hand(1230,880,58,C.eli.skin);label('9 DAYS EARLIER',t,A('a1'));dip(u)});
add('a2',(t,u)=>{const f=A('a2')+1.7;fill('#2c2230');if(t<f){cam(mix(1010,800,ez(u/1.6)),470,1.35);photo(t)}else{const v=cl((t-f)/.35);cam(960,540,1.02);at(960,540,[max(.03,abs(cos((1-v)*PI/2+PI/2))),1],0,()=>{X().translate(-960,-540);backP(t,0)})}hand(300,900,80,C.eli.skin);hand(1620,900,80,C.eli.skin)});
add('a3',(t,u)=>{cam(960,540,1.06+u*.05);fill('#2c2230');backP(t,cl((t-A('a3'))/1.5+.05));hand(300,900,80,C.eli.skin);hand(1620,900,80,C.eli.skin)});
add('a4',talk(g({night:1,dk:.4}),'walt','angry',{s:1.9,z:.06,look:[-.3,.4]}));
add('a5',talk(g({night:1,dk:.2}),'eli','worry',{...EB,s:1.6,f:'ots',w:'walt',look:[.6,0],g:'chest'}));
add('a6',talk(g({night:1,dk:.3}),'walt','sad',{s:1.7,look:[-.5,.5],z:.05}));
add('a7',talk(g({night:1,dk:.2}),'eli','angry',{...EB,s:1.75,f:'ots',w:'walt',look:[.6,0],g:'point'}));
addAt(B('a7')+.35,'a7',(t,u)=>{cam(960,540,1.1+u*.06);gym(t,{night:1,dk:.4});D.who('walt',960,470,1.95,{mood:'flat',t,look:[mix(-.6,.6,ez((u-.3)/.7)),.3]})});
add('a8',(t,u)=>{cam(960,540,1.03+u*.02);gym(t,{night:1,dk:.25});one('walt',760,470,1.6,t,{mood:'flat',look:[.2,0]});if(t>A('a8')+2.6){const v=back((t-A('a8')-2.6)/.4);L([[1500,1200],[1520,960],[1430,mix(1000,640,v)]],110,'#8b91a0');hand(1430,mix(980,620,v),66,C.walt.skin);pop(t,A('a8')+3.2,1430,340,()=>key(0,0,1.0,sin(t*3)*.06))}});
add('a9',(t,u)=>{const v=ez((t-A('a9')-.9)/.5);cam(960,540,1.04+u*.03);Lb.brick('#7a4a42','#54302f',1300);at(960,520,[max(.03,abs(cos(v*PI))),1],0,()=>{at(-640,-360,.67,0,()=>{v<.5?photo(t):backP(t,0)})});L([[2000,1100],[1700,900],[1410,760]],130,'#8b91a0');hand(1400,750,76,C.walt.skin);if(v===1)big('NO QUESTIONS',t,A('a9')+1.6,960,950,110,'#fff')});
add('a10',(t,u)=>{cam(960,540,1.02+u*.04);burst(t,'#27517a','#2f5f8d',960,560);one('eli',960,500,1.2,t,{...EB,mood:'flat',mute:1,look:[t>A('a10')+1.6?.8:-.8,0]});big('80',t,A('a10')+.5,400,440,300);if(t>A('a10')+.6)big('DAYS',t,A('a10')+.6,400,660,110,'#fff',.02);big('$152',t,A('a10')+1.6,1530,480,220,'#8ed08a',.05)});
add('a11',(t,u)=>{cam(960,540,1.05+u*.06);gym(t,{night:1,dk:.5});D.who('eli',640,540,1.5,{...EB,mood:'worry',t,look:[.8,-.1]});sweepBack(t)});
function sweepBack(t){const s=sin(t*2.4)*40;at(1420,0,.8,0,()=>{AC.backOf('walt',1,t);});}

// ===== hanging (days 11-15) =====
const barSet=(t,o={})=>{gym(t,{night:1,nobench:1,mouse:o.mouse});for(const a of[620,1300]){R(a-18,150,36,730,4,'#5b6072',9);R(a-60,866,120,24,6,'#3b4254',8)}R(590,180,740,26,12,'#a9adba',9)};
const hangS=(t,o={})=>{hang(t,960,192,.72,{sweat:1,mood:'strain',g:170,...o})};
add('b1',(t,u)=>{const v=ez((u-1.1)/.9);cam(mix(960,960,v),mix(640,360,v),mix(1.02,1.3,v));barSet(t);if(v<1)full('walt',560,1010,.95,{mood:'flat',t,look:[.6,-.7],arms:[[-210,330,-160,450],[230,80,330,-120]],aw:78});full('eli',1010,1010,.8,{...EB,mood:'worry',t,look:[-.2,-.9],arms:AC.REST,aw:72});dayCard(t,A('b1'),'DAY 11')});
add('b2',talk(g({night:1}),'walt','flat',{s:1.9,z:.05,look:[.3,0],p:0}));
add('b3',talk(g({night:1}),'eli','worry',{...EB,s:1.55,look:[-.6,0],f:'ots',w:'walt',g:'shrug'}));
add('b4',talk(g({night:1}),'walt','flat',{s:1.75,look:[.3,0]}));
const clockN=(t,n,c='#ffe21f',a=1500)=>screen(()=>{R(a,60,340,150,24,'#17101f',0);T(n+' s',a+170,138,110,c,{st:0})});
add('b5',(t,u)=>{cam(960,600,1.05);barSet(t);const n=min(9,floor(u*6)),f=u>1.75?(u-1.75)**2*2600:0;if(!f)hangS(t,{kick:.8});else if(f<450)full('eli',960,810+f,.72,{...EB,mood:'shock',t,arms:[[-220,60,-240,-160],[220,60,240,-160]],aw:78});else at(960,930,1,0,()=>{shake(t,A('b5')+2.0,.3,14);at(0,0,1,1.45,()=>D.who('eli',-60,0,.72,{...EB,mood:'sad',t}))});clockN(t,n);eliH(t,'DAY 11','$152')});
add('b6',(t,u)=>{cam(960,540,1.04+u*.03);gym(t,{night:1,nobench:1});L([[900,300],[1960,240]],9,'#e8e2d0',5);for(const [a,c] of[[1040,'#8b91a0'],[1310,'#fff'],[1580,'#c8321f']])at(a,296-(a-900)*.057,1,sin(t*1.6+a)*.05,()=>{P('M-90,0 H90 L130,80 L90,110 L84,250 H-84 L-90,110 L-130,80Z',c,9);R(-70,-20,16,40,3,'#d9a566',5);R(54,-20,16,40,3,'#d9a566',5)});one('walt',520,480,1.55,t,{mood:'flat',look:[u>1.2?.8:.1,u>1.2?-.3:0]})});
add('b7',talk(g({night:1}),'eli','worry',{...EB,s:1.6,mute:1,look:[0,-.9],ov:t=>{big('PULL-UPS',t,A('b7')+.8,1500,330,100,'#fff');pop(t,A('b7')+1.4,1500,540,()=>T('1',0,0,260,'#ffe21f'))}}));
add('b8',(t,u)=>{cam(960,480,1.15+u*.06);barSet(t);const p=.10*ez(u/.8);shake(t,A('b8')+.3,2.2,5);hangS(t,{p,mood:'strain',look:[0,-.6],kick:1.2});if(u>.8)strainLines(t,960,420,250)});
add('b9',(t,u)=>{cam(960,480,1.3);barSet(t);hangS(t,{p:.1*max(0,1-u*1.4),mood:u>1?'sad':'strain',look:[0,0]});if(t>A('b9')+1.2)pop(t,A('b9')+1.2,1430,420,()=>{L([[0,-26],[0,26]],8,'#ffe21f',5);L([[-40,-26],[40,-26]],8,'#ffe21f',5);L([[-40,26],[40,26]],8,'#ffe21f',5);T('2 IN',150,0,80,'#ffe21f')})});
add('b10',talk(g({night:1,dk:.1}),'walt','flat',{s:1.65,look:[-.4,0],f:'two',w:'eli',wm:'sad',g:'palm'}));
add('b11',(t,u)=>{cam(960,560,1.1+u*.02);barSet(t);hangS(t,{mood:'strain'});clockN(t,min(14,9+floor(u*3)));dayCard(t,A('b11'),'DAY 12')});
add('b12',(t,u)=>{cam(960,540,1.02+u*.02);const w=u>2.4;hall(t);if(!w){const b=abs(sin(t*7))*10;full('eli',760,1010-b,.95,{...EB,mood:'strain',t,walk:t*7,stride:90,sweat:1,look:[.7,0],arms:[[-230,120,-150,-250],[230,120,150,-250]]});at(760,250-b,1,-.03,()=>{R(-330,-190,660,280,8,'#8a5230',12);for(let i=0;i<11;i++)R(-300+i*54,-160+(i%3)*14,44,210-(i%3)*14,3,['#c8321f','#2aa79b','#f3b526','#6a3fa0'][i%4],6);R(-330,56,660,34,4,'#6b4128',8)})}else{one('oka',620,520,1.45,t,{mood:'happy',look:[.7,.2]});pop(t,A('b12')+2.5,1380,600,()=>sandwich(1.5),-.05)}dayCard(t,A('b12'),'DAY 13')});
add('b13',(t,u)=>{cam(960,540,1.03+u*.03);fill(G(0,1080,'#3a2a78','#5a3f98'));dust(t,30);one('eli',620,560,1.2,t,{body:'tee',mood:u>2.4?'shock':'happy',look:[.8,0]});const v=cl((t-A('b13')-.4)/1.2);at(mix(1500,1360,v),mix(300,560,v),1-.25*v,0,()=>sandwich(1.2,0));const q=back((t-A('b13')-1.6)/.4);if(t>A('b13')+1.6)at(1360,560,q,sin(t*3)*.03,()=>{fill(RG(0,0,340,'rgba(255,226,120,.9)','rgba(255,226,120,0)'),-400,-400,800,800);P('M-190,150 C-230,60 -170,10 -120,40 C-130,-60 -110,-150 -40,-190 C10,-220 70,-190 60,-140 C40,-110 0,-120 -20,-100 C0,-40 20,-10 50,-10 C140,-30 210,40 190,130 C160,200 -120,220 -190,150Z',C.eli.skin,13);P('M50,-10 C20,0 0,20 -6,50',0,9)})});
add('b14',(t,u)=>{cam(960,560,1.08+u*.02);barSet(t,{mouse:'lift'});hangS(t,{mood:u>2?'cool':'strain',kick:.2});clockN(t,min(38,14+floor(u*16)),'#ffe21f',80);dayCard(t,A('b14'),'DAY 15');if(t>A('b14')+2.6)big('+3 LB',t,A('b14')+2.6,1560,640,150,'#8ed08a')});
add('b15',(t,u)=>{cam(960,540,1.02+u*.02);kitchen(t);full('eli',1300,1010,.9,{body:'tee',mood:'flat',t,look:[-.8,.4],arms:AC.REST});R(1130,1000,340,50,12,'#8f97a8',9);one('junie',640,600,1.35,t,{mood:'flat',look:[.7,-.2]});at(880,900,1,-.1,()=>{R(-150,-110,300,220,12,'#d8344f',10);T('EVIDENCE',14,-10,44,'#fff',{st:0})});big('131 LB',t,A('b15')+.5,1640,360,110);if(t>B('b15')-1)pop(t,B('b15')-1,1300,190,()=>L([[-90,0],[90,0],[70,-20],[90,0],[70,20]],9,'#ffe21f',5))});
add('b16',(t,u)=>{cam(960,540,1.05+u*.03);barSet(t,{mouse:'watch'});full('eli',960,1010,.85,{...EB,mood:'angry',t,look:[0,-.9],arms:[[-230,350,-120,270],[230,350,120,270]],aw:72});if(u>1.4){D.L([[930,150],[930,166]],12,INK,0);L([[990,150],[990,166]],12,INK,0);for(const s of[-1,1])L([[960+s*52,128+(s*0)],[960+s*18,140]],9,INK,0)}pop(t,A('b16')+.4,1540,420,()=>T('0',0,0,300,'#c8321f'));eliH(t,'DAY 15','$152')});

// ===== the job (day 16) =====
add('c1',(t,u)=>{cam(960,540,1.03+u*.03);gym(t,{});one('walt',620,480,1.5,t,{mood:'flat',look:[.7,.2]});const r=u>.9?sin(t*60)*5:0;at(1390+r,790,1.2,r*.004,()=>{R(-190,-70,380,160,30,'#c8321f',11);R(-210,-150,420,70,34,'#d8432c',10);E(0,10,62,62,'#fff',9);for(let i=0;i<8;i++){const a=i*PI/4;E(cos(a)*40,10+sin(a)*40,9,9,INK,0)}});dayCard(t,A('c1'),'DAY 16')});
add('c2',(t,u)=>{cam(860,mix(-500,-1050,ez(u/2.6)),mix(.8,.5,ez(u/2.6)));dock(t,{safe:{y:SY},rope:0});if(t>A('c2')+2.4)screen(()=>big('3 DAYS LEFT',t,A('c2')+2.4,1480,880,120,'#ffe21f'))});
add('c3',(t,u)=>{cam(mix(860,SX,ez(u/2)),mix(-1050,-1570,ez(u/2)),mix(.5,1.6,ez(u/2)));dock(t,{safe:{y:SY},rope:0})});
add('c4',(t,u)=>{const F=A('c4')+2.4;if(t<F)talk(loft_,'fore','flat',{s:1.55,look:[-.4,0],g:'palm'})(t,u);else{const v=cl((t-F)/2.9);cam(960,540,1);fill('#c9a878');const y=mix(-150,2050,v*v);X().save();X().translate(0,-max(0,y-560));for(let i=0;i<4;i++){const fy=300+i*560;x0(['#8d5744','#7a5a68','#5a7068','#6b5140'][i],160,fy-540,1600,520);if(y>fy-150){P(`M160,${fy} H760 L830,${fy+60} L800,${fy+20} H160Z`,'#6b4128',8);P(`M1760,${fy} H1170 L1090,${fy+70} L1130,${fy+20} H1760Z`,'#6b4128',8)}else R(160,fy-10,1600,34,2,'#6b4128',9)}x0('#6b4b30',-600,2000,3200,900);L([[-300,2260],[2300,2260]],70,'#ffd23a',13);T('GAS',500,2262,48,INK,{st:0});at(960,min(y,2050),.8,v*.25,()=>safe(1));X().restore()}});
const loft_=t=>loft(t,{safe:0});
add('c5',talk(loft_,'eli','worry',{...EB,s:1.6,f:'ots',w:'fore',look:[.6,0]}));
add('c6',talk(loft_,'fore','flat',{s:1.85,look:[-.2,0],z:.05}));
addAt(B('c6')+.35,'c6',(t,u)=>{cam(960,540,1);fill(G(0,1080,'#ff9a3d','#c8321f'));burst(t,'#ff9a3d','#ffb45a',960,900);const v=ez(u/.5);for(let i=0;i<7;i++){const a=(i-3)*.42;at(960+sin(a)*900*v,900-cos(a)*620*v,1,t*2+i,()=>{R(-90,-40,180,80,6,'#59606f',10);if(i%2)x0('#e8d9a0',-50,-8,100,16)})}T('BOOM',960,560,260*v+1,'#ffe21f')});
add('c7',talk(loft_,'fore','sad',{s:1.6,mute:1,look:[0,.5],ov:t=>{big('PRUITT',t,A('c7')+.5,1550,330,110);if(t>A('c7')+.8)big('FOREMAN',t,A('c7')+.8,1550,440,60,'#fff',-.05)}}));
add('c8',(t,u)=>{cam(960,540,1.02+u*.03);loft(t,{sx:1060});for(const [k,a,m] of[['mov2',360,'sad'],['mov1',760,'sad'],['mov3',1420,'sad']]){at(a,830,1,k==='mov2'?-.15:k==='mov3'?.2:0,()=>D.who(k,0,-40,.9,{mood:m,t:t+a,sweat:1,look:[0,.6]}))}});
add('c9',(t,u)=>{cam(960,540,1.04+u*.04);loft(t,{safe:0});one('mov1',960,480,1.6,t,{mood:'happy',look:[-.6,.2],g:'point'})});
add('c10',(t,u)=>{cam(960,540,1.02+u*.02);boysStrain(t,u);const a=A('c10');big('3 MEN',t,a+.1,330,190,110,'#fff');big('3 HOURS',t,a+.8,1580,190,110,'#fff',.04);if(t>a+2.0)big('4 INCHES',t,a+2.0,960,930,150)});
addAt(A('c10')+2.9,'c10',(t,u)=>{cam(960,560,1.05+u*.04);stairBG(t,1);for(const i of[4,6]){const a=120+i*140,b=1040-i*76;P(`M${a},${b} H${a+140} V${b+76} L${a+100},${b+60} L${a+80},${b+110} L${a+40},${b+70} L${a},${b+90}Z`,'#2a1a1c',8);at(a+40,b+10,1,.4,()=>R(-60,-10,90,24,3,'#e9b077',7));at(a+120,b-6,1,-.5,()=>R(-30,-10,80,24,3,'#e9b077',7))}big('CRACK',t,A('c10')+3.1,1330,320,150)});
add('c11',(t,u)=>{cam(960,540,1.05+u*.04);loft(t,{safe:0});one('mov2',960,520,1.55,t,{mood:'worry',look:[.8,.4],tilt:.15});if(u>.4)strainLines(t,1330,840,60)});
add('c12',(t,u)=>{cam(900,600,1.05+u*.04);stairBG(t,1);for(const i of[4,6]){const a=120+i*140,b=1040-i*76;P(`M${a},${b} H${a+140} V${b+76} L${a+100},${b+60} L${a+80},${b+110} L${a+40},${b+70} L${a},${b+90}Z`,'#2a1a1c',8)}pop(t,A('c12')+.5,960,420,()=>{L([[-190,-190],[190,190]],70,'#c8321f',14);L([[190,-190],[-190,190]],70,'#c8321f',14)})});
add('c13',(t,u)=>{cam(960,540,1.03+u*.04);loft(t,{safe:0});x0('#59647d',560,90,800,800);const v=ez((t-A('c13')-1.2)/.5);R(620,150,680,740,4,'#0c0818',14);for(const s of[-1,1])R(s<0?620-340*v:960+340*v,150,340,740,2,'#98a5bf',11);x0('#74807c',160,120,430,745);x0('#74807c',1330,120,430,745);if(v>.9){L([[960,-100],[960,mix(300,620,cl(u-2.4))]],10,'#59647d',5);const w=t-A('c13')-2.1;if(w>0&&w<1.2)E(960+w*60,420+w*w*900,14,14,'#cfd5e2',6);full('eli',360,1010,.85,{...EB,mood:'worry',t,look:[.8,.5],arms:AC.REST,aw:72})}R(900,60,120,60,8,'#17101f',8);T('3',960,92,46,'#ff4a3c',{st:0})});
add('c14',(t,u)=>{cam(960,540,1.04+u*.04);loft(t,{safe:0});one('mov2',480,540,1.1,t,{mood:'flat',look:[.4,0]});D.who('mov3',1440,540,1.1,{mood:'cool',t,look:[-.5,.1]});one('mov1',960,480,1.45,t,{mood:'cool',look:[-.4,.4]})});
add('c15',(t,u)=>{cam(960,540,1.05+u*.1);loft(t,{safe:0});D.who('eli',960,480,1.65,{...EB,mood:'flat',t,look:[-.9,.5]})});
add('c16',(t,u)=>{cam(960,540,1.12+u*.1);loft(t,{safe:0});D.who('eli',960,480,1.65,{...EB,mood:'flat',t,look:[mix(-.9,.9,ez(u/.4)),mix(.5,-.2,ez(u/.4))]})});
add('c17',(t,u)=>{cam(mix(960,1420,ez(u/1.6)),mix(540,410,ez(u/1.6)),mix(1.0,1.5,ez(u/1.6)));loft(t,{});if(u>1)fill(RG(1450,400,620,'rgba(255,240,150,.5)','rgba(255,240,150,0)'))});
add('c18',talk(loft_,'eli','cool',{...EB,s:1.6,f:'ots',w:'fore',look:[.6,0],g:'chin'}));
add('c19',talk(loft_,'fore',(t)=>t>A('c19')+1.8?'cool':'flat',{s:1.6,look:[-.4,0],g:'count',ov:t=>{big('$1,500',t,A('c19')+.4,1500,240,170,'#8ed08a')}}));
addAt(A('c19')+2.0,'c19',(t,u)=>{cam(760,600,1.35+u*.05);loft(t,{});fill(RG(760,640,620,'rgba(255,230,130,.1)','rgba(255,230,130,0)'));big('+ WHAT’S INSIDE',t,A('c19')+2.3,760,960,120,'#fff');if(t>B('c19')-1.3)big('?',t,B('c19')-1.3,1190,560,300)});
add('c20',(t,u)=>{cam(960,540,1.02+u*.03);burst(t,'#1f6f5a','#268068',960,620);for(let i=0;i<15;i++)pop(t,A('c20')+.1+i*.05,1330+(i%3)*22-20,900-i*42,()=>{R(-200,-34,400,64,6,'#8ed08a',8);R(-40,-34,80,64,2,'#f4ead0',6)});full('eli',620,1010,1.05,{...EB,mood:'shock',t,look:[.9,-.4],arms:AC.REST,aw:72})});
add('c21',talk(loft_,'eli','cool',{...EB,s:1.75,mute:1,look:[.4,0],g:'point',z:.06}));
add('c22',(t,u)=>{cam(960,560,1.04+u*.03);X().save();X().translate(200,860);dock(t,{safe:{y:SY},rope:0,zone:0});X().restore();const v=ez((u-.7)/.4);full('eli',960,1030+v*190,1.15,{...EB,mood:v>.5?'shock':'worry',t,look:[0,.5],arms:[[-210,330,-120,470],[210,330,120,470]],aw:72,rot:0});if(v>.6)R(560,1000,800,90,10,'#c9a878',11);eliH(t,'DAY 16','$152')});

// ===== the kitchen table =====
const nK=t=>{kitchen(t,.32);fill(RG(960,420,820,'rgba(255,220,130,.28)','rgba(255,220,130,0)'))};
const cow=(t,v)=>at(960,560,1.05,-.03,()=>{R(-620,-430,1240,860,8,'#fffdf4',11);x0('#223a6b',-614,-424,1228,70);T('CITY BANK',-440,-388,44,'#fff',{st:0});const S=(p,w=11)=>{const n=max(2,floor(p.length*cl(v)));if(v>0)L(p.slice(0,n),w,'#2a2f5e',0)};S([[-300,330],[-300,-160],[0,-310],[300,-160],[300,330],[-300,330]]);S([[-110,60],[-110,-120],[110,-120],[110,60],[-110,60]]);S([[60,-30],[330,-40],[340,90],[70,100],[60,-30]],13);for(const k of[110,170,240,300])S([[k,96],[k+4,170]],11);S([[330,-30],[420,-60],[430,10],[340,30]]);S([[370,-60],[380,-96]]);S([[410,-58],[424,-92]]);S([[200,-36],[200,-240],[0,-240]],7);if(v>=1)E(392,-26,7,7,'#2a2f5e',0)});
add('d1',(t,u)=>{cam(960,540,1.0+u*.03);desk('#7a4b30','#5f3822');const v=(t-A('d1')-.3)/2.6;cow(t,v);const q=cl(v);at(960+sin(q*19)*300,560+cos(q*13)*240,1,.5,()=>{R(-16,-260,32,220,4,'#ffb01f',8);P('M-16,-40 L0,0 L16,-40Z','#f2d3a4',8);L([[300,300],[140,40],[10,-110]],80,'#2f6fd0');hand(8,-116,52,C.eli.skin)})});
add('d2',talk(nK,'dad','flat',{s:1.6,look:[.5,.6],f:'ots',w:'eli'}));
add('d3',talk(nK,'eli','happy',{...EB,s:1.6,look:[-.6,0],f:'ots',w:'dad',g:'palm'}));
add('d4',(t,u)=>{cam(1080,560,1.1+u*.05);desk('#7a4b30','#5f3822');cow(t,2);if(t>A('d4')+.7)big('MOO',t,A('d4')+.7,1560,330,110,'#ffe21f',.1)});
add('d5',(t,u)=>{cam(960,540,1.02+u*.03);nK(t);const v=ez((u-.3)/.7);D.who('eli',640,560,1.2,{...EB,mood:'worry',t,look:[.8,-.1]});D.who('dad',mix(1500,1240,v),mix(420,520,v),1.25,{mood:v<1&&v>0?'strain':'flat',t,look:[-.4,.4]});table()});
add('d6',(t,u)=>{cam(960,560,1.12+u*.04);nK(t);D.who('eli',640,560,1.2,{...EB,mood:'happy',t,look:[.8,0]});D.who('dad',1240,520,1.25,{mood:'flat',t,look:[-.2,.6]});table();at(960,900,.4,0,()=>{X().translate(-960,-560);cow(t,2)})});
add('d7',talk(nK,'dad','flat',{s:1.65,look:[.5,0],f:'ots',w:'eli'}));
add('d8',talk(nK,'eli','flat',{...EB,s:1.6,look:[-.6,0],f:'ots',w:'dad',g:'chest'}));
add('d9',talk(nK,'dad','flat',{s:1.8,look:[.4,0]}));
add('d10',talk(nK,'eli','worry',{...EB,s:1.75,look:[-.5,.2]}));
add('d11',talk(nK,'dad','cool',{s:1.95,look:[.4,0],z:.06,p:.0}));
const bp=(t)=>{fill(G(0,1080,'#1f4a7a','#173a62'));for(let i=-4;i<30;i++){x0('rgba(255,255,255,.06)',i*80,-600,3,2400);x0('rgba(255,255,255,.06)',-600,i*80-200,3200,3)}};
add('d12',(t,u)=>{cam(960,540,1.03+u*.03);nK(t);D.who('dad',560,500,1.45,{mood:'flat',t,look:[.8,.2]});L([[760,900],[1000,760],[1240,250]],96,'#8b3140');hand(1250,236,56,C.dad.skin);const s=sin(t*2)*.08;at(1250,250,1,s,()=>{L([[0,0],[0,330]],6,'#fff',4);at(0,440,1.05,0,beans)});table()});
const rigS=(t,n,l,id,at0)=>{bp(t);rig(n,t,620);const w=1360;big(n===1?'1 LINE':n+' LINES',t,at0,w,330,130,'#fff',-.03);big(l,t,at0+.5,w,600,n===1?230:300,'#ffe21f',.02)};
add('d13',(t,u)=>{cam(960,540,1+u*.02);rigS(t,1,'100%','d13',A('d13')+.1)});
add('d14',(t,u)=>{const s=A('d14')+2.2;cam(960,540,1+u*.02);if(t<s){bp(t);rig(2,t,620);pop(t,A('d14')+.9,1360,560,()=>pulley(0,0,230,t*2));if(t>A('d14')+.9)big('PULLEY',t,A('d14')+1.1,1360,880,110,'#fff')}else rigS(t,2,'1/2','d14',s)});
add('d15',(t,u)=>{const s=A('d15')+1.7;cam(960,540,1+u*.02);if(t<s)rigS(t,4,'1/4','d15',A('d15')+.05);else rigS(t,8,'?','d15',s)});
add('d16',talk(nK,'eli','happy',{...EB,s:1.7,look:[-.4,-.2],g:'point'}));
add('d17',(t,u)=>{const s=A('d17')+2.2;cam(960,540,1+u*.02);bp(t);if(t<s){at(960,560,1.3,0,()=>safe(1));big('1,100 LB',t,A('d17')+.8,960,960,130,'#fff')}else{for(let i=0;i<8;i++)L([[676+i*24,-200],[676+i*24,420]],9,'#ffe9b8',5);at(760,640,.8,0,()=>safe(1));hand(1360,470+sin(t*3)*8,130,C.eli.skin);L([[1360,-200],[1360,470]],20,'#ffe9b8',8);hand(1360,470+sin(t*3)*8,130,C.eli.skin);big('138 LB',t,A('d17')+3.6,1390,800,190)}});
add('d18',talk(nK,'junie','flat',{s:1.6,look:[.4,0],ov:(t)=>{table();at(1180,860,1,-.1,()=>{R(-170,-120,340,250,12,'#d8344f',10);T('EVIDENCE',24,-10,48,'#fff',{st:0})});big('131',t,A('d18')+.5,1560,360,200)}}));
add('d19',(t,u)=>{cam(960,540,1.02+u*.05);nK(t);D.who('dad',330,500,1.15,{mood:'worry',t,look:[.9,.2]});D.who('junie',1600,600,1.05,{mood:'flat',t,look:[-.9,0]});D.who('mom',1290,500,1.0,{mood:'worry',t,look:[-.9,.2]});D.who('eli',800,520,1.25,{...EB,mood:u>.8?'worry':'happy',t,look:[u>1?.6:0,0]});table()});
add('d20',(t,u)=>{cam(960,540,1.04+u*.05);burst(t,'#27517a','#2f5f8d',960,560);one('eli',520,620,1.0,t,{...EB,mood:'sad',look:[.7,-.2],mute:1});at(1330,560,1,mix(0,.1,ez(u)),()=>{L([[-380,0],[380,0]],26,'#cfd5e2',10);L([[0,0],[0,380]],30,'#8d95a5',10);for(const [s,l] of[[-1,'131'],[1,'138']]){L([[s*360,0],[s*360,130]],8,'#cfd5e2',4);R(s*360-130,130,260,110,16,s<0?'#2f6fd0':'#59647d',10);T(l,s*360,188,92,'#fff',{st:0})}});big('-7 LB',t,A('d20')+.7,1330,260,170,'#ff6a50')});
add('d21',talk(nK,'dad','worry',{s:1.7,look:[.4,.1],g:'stop'}));
add('d22',talk(nK,'dad',(t)=>t>A('d22')+1.5?'worry':'flat',{s:1.55,look:[.5,0],f:'ots',w:'eli',g:'point'}));
addAt(A('d22')+2.6,'d22',talk(nK,'dad','sad',{s:1.95,look:[.3,.1],z:.05}));
add('d23',talk(nK,'eli','worry',{...EB,s:1.75,look:[-.5,.1],z:.05}));
addAt(B('d23')+.3,'d23',(t,u)=>{cam(960,540,1.05+u*.04);nK(t);D.who('dad',960,500,1.8,{mood:'sad',t,look:[-.6,.7]});table()});
add('d24',talk(nK,'dad','flat',{s:1.85,look:[-.4,.4],z:.04}));
add('d25',(t,u)=>{cam(960,540,1.04+u*.04);nK(t);one('eli',620,520,1.35,t,{...EB,mood:'worry',mute:1,look:[.8,.1]});at(1420,0,.92,0,()=>AC.backOf('dad',1,t))});

// ===== two dollars =====
add('e1',(t,u)=>{cam(960,540,1.02+u*.02);harbor(t);one('neigh',1330,470,1.25,t,{mood:'cool',look:[-.7,.1]});x0('#6b4128',-600,860,3200,900);R(-600,840,3200,44,8,'#a8683c',10);for(let i=0;i<4;i++)pop(t,A('e1')+1.3+i*.18,420+i*190,740,()=>pulley(0,0,84,t));if(t>A('e1')+2.9)pop(t,A('e1')+2.9,1520,760,()=>{for(let i=0;i<5;i++)E(0,-i*26,170-i*4,44,'#e3c78f',9)});dayCard(t,A('e1'),'DAY 17')});
add('e2',(t,u)=>{cam(960,540,1.03+u*.03);desk();const v=ez((t-A('e2')-.7)/.7);for(let i=0;i<6;i++)at(mix(760,1500,v)+i*16,mix(620,380,v)-i*12,1,-.2+i*.07,()=>Lb.bill(i%2?'$20':'$50',1.3));L([[100,1300],[400,1000],[mix(620,1360,v),mix(700,460,v)]],130,'#2f6fd0');hand(mix(620,1370,v),mix(690,450,v),78,C.eli.skin);big('$150',t,A('e2')+1.0,520,300,210,'#fff')});
add('e3',(t,u)=>{cam(960,540,1.05+u*.06);harbor(t);one('eli',960,480,1.6,t,{...EB,mood:u>1.4?'worry':'flat',mute:1,look:[0,u>1.4?0:.6]});const v=t>B('e3')+.1;eliH(t,'DAY 17',v?'$2':'$152');if(v)big('$2 LEFT',t,B('e3')+.1,1480,850,150,'#ff6a50')});
add('e4',(t,u)=>{cam(960,540,1.05+u*.04);kitchen(t);D.who('junie',960,500,1.6,{mood:'flat',t,look:[u>2?0:.1,u>2?0:.8]});P('M560,860 L960,900 L1360,860 L1390,1180 H530Z','#d8344f',12);L([[960,900],[960,1200]],9,INK,0);T('$2',760,960,90,'#fff',{st:0});at(1130+sin(t*22)*(u<1.7?26:0),930,1,.5,()=>{R(-12,-170,24,150,4,'#ffb01f',7);P('M-12,-20 L0,8 L12,-20Z','#f2d3a4',6);hand(4,-90,40,C.junie.skin)})});
add('e5',(t,u)=>{cam(960,540,1.04+u*.03);desk('#6a5a58','#544745');const a=t*160%200;for(let k=0;k<3;k++){L([[-200,330+k*230],[2120,300+k*230]],64,'#e3c78f',12);for(let i=-2;i<14;i++)L([[i*190+a*(k%2?-1:1),310+k*230],[i*190+44+a*(k%2?-1:1),350+k*230]],8,'#b8975a',0)}at(1100+sin(t*1.3)*300,520,1,0,()=>{L([[120,120],[330,330]],54,'#8a5230',12);E(0,0,180,180,'rgba(200,235,255,.35)',26);E(0,0,180,180,0,8,'#cfd5e2')});L([[1900,1300],[1650,1050],[1430+sin(t*1.3)*300,860]],130,'#2f6fd0');hand(1420+sin(t*1.3)*300,840,80,C.eli.skin);if(t>B('e5')-.9)big('x2',t,B('e5')-.9,360,900,200);dayCard(t,A('e5'),'DAY 18')});
add('e6',(t,u)=>{cam(960,560,1.08+u*.02);barSet(t,{mouse:'cheer'});hangS(t,{mood:'strain',kick:.15});const n=min(61,floor(u*28));clockN(t,n,n===61?'#8ed08a':'#ffe21f',80);if(n===61)big('RECORD!',t,A('e6')+2.2,330,345,90,'#8ed08a')});
add('e7',(t,u)=>{cam(960,470,1.3+u*.05);barSet(t,{mouse:'shock'});hangS(t,{p:.14*sin(cl(u/1.1)*PI/2)*(u<1.1?1:max(0,1-(u-1.1)*4)),mood:'strain',look:[0,-.6]})});
add('e8',talk(g({night:1}),'eli','sad',{...EB,s:1.6,look:[.6,0],f:'ots',w:'walt',g:'chest'}));
add('e9',talk(g({night:1}),'walt','flat',{s:1.8,look:[-.3,0]}));
add('e10',talk(g({night:1}),'eli','worry',{...EB,s:1.7,look:[.5,0],g:'shrug'}));
add('e11',(t,u)=>{cam(960,540,1.04+u*.03);gym(t,{night:1});full('eli',1330,1130,1.12,{...EB,mood:'worry',t,look:[-.8,.2],arms:[[-280,300,-330,120],[280,300,330,120]],noHand:1,aw:78});D.who('walt',600,480,1.5,{mood:'flat',t,look:[.8,mix(-.1,.5,ez(u/1.4))]});if(u>2)for(const s of[-1,1])pop(t,A('e11')+2,1330+s*150,760,()=>L([[-60,0],[60,0],[40,-18],[60,0],[40,18]],8,'#ffe21f',5),s<0?PI:0)});
add('e12',(t,u)=>{const v=ez((u-.7)/1);cam(mix(960,1180,v),mix(540,640,v),mix(1.05,1.5,v));gym(t,{night:1,nobench:1});R(980,700,460,30,6,'#5b6072',9);R(1000,860,420,30,6,'#5b6072',9);for(const a of[990,1410])R(a,640,24,280,4,'#5b6072',8);for(let i=0;i<5;i++)iron(1050+i*80,650,1.05);for(let i=0;i<5;i++)iron(1050+i*80,810,1.05);if(v<1)D.who('walt',560,480,1.5,{mood:u>.8?'cool':'flat',t,look:[.9,.3]});if(v>.9)fill(RG(1200,730,420,'rgba(255,230,130,.4)','rgba(255,230,130,0)'))});

// ===== the lift (day 19) =====
const S0={y:SY,out:0};const stand=(t,o={})=>dock(t,{safe:S0,hy:-470,mood:'worry',crowd:'flat',mov:'cool',kick:0,movL:[.8,.9],...o});
add('f1',(t,u)=>{cam(960,540,1.04+u*.03);fill(G(0,1080,'#7cc4ea','#f3e8c4'));fill(RG(960,500,900,'rgba(255,255,255,.5)','rgba(255,255,255,0)'));const n=floor(cl((u-.3)/1.8)*6);full('eli',960,1180,1.35,{body:n>0?'iron':'big',mood:'flat',t,look:[0,.8],arms:[[-250,330,-190,250],[250,330,190,250]],aw:78});const v=(u*3)%1;if(u<2.2)iron(780+floor(u*3)%2*360,mix(500,860,v),.8,v*2);dayCard(t,A('f1'),'DAY 19')});
add('f2',(t,u)=>{cam(960,540,1.02+u*.04);burst(t,'#ffb52e','#ffc654',960,560);full('eli',960,1120,1.25,{body:'iron',mood:'cool',t,look:[0,0],arms:[[-260,350,-170,430],[260,350,170,430]],aw:78});big('131 + 10',t,A('f2')+.3,440,330,120,'#fff');if(t>A('f2')+1.5)big('141 LB',t,A('f2')+1.5,1500,360,170);eliH(t,'DAY 19','$2')});
add('f3',(t,u)=>{cam(mix(SX,760,ez(u/3)),mix(-1300,-420,ez(u/2)),mix(.8,.75,ez(u/2)));stand(t);if(t>A('f3')+2.8)screen(()=>big('RULE #1: NOBODY UNDER IT',t,A('f3')+2.6,960,940,100,'#fff',-.02))});
add('f4',(t,u)=>{const v=ez((u-1.9)/.5);cam(mix(1300,760,v),mix(-150,-1500,v),mix(.62,1.35,v));stand(t,{crowd:'happy',cl:0})});
add('f5',(t,u)=>{cam(960,540,1.04+u*.03);fill(G(0,1080,'#6b4b40','#a06f52'));x0('#d8b98a',-600,900,3200,90);x0('#8d5744',-600,990,3200,500);one('mov1',620,480,1.4,t,{mood:'cool',look:[.6,.5]});D.who('mov2',1370,500,1.3,{mood:'happy',t,look:[-.7,0]});pop(t,A('f5')+.1,960,820,()=>{R(-190,-84,380,170,10,'#8ed08a',10);T('$5',0,4,110,'#1f5c30',{st:0})},-.08)});
const plan=(t,o)=>{bp(t);const x=X(),lw=9,c='#fff';R(200,80,900,40,4,0,8,c);R(300,240,420,300,2,0,8,c);const y=o.y||400,sx=o.sx||510;at(sx,y,.42,0,()=>safe(1));for(let i=0;i<4;i++)L([[sx-30+i*20,120],[sx-30+i*20,y-115]],5,'#ffe9b8',0);L([[510,120],[1010,150]],8,'#ffe9b8',0);E(1010,150,32,32,0,8,'#ffe9b8');L([[-300,960],[2300,960]],8,c,0);
 const ex=o.ex||1010;L([[1010,180],[ex,o.hy||640]],8,'#ffe9b8',0);at(ex,(o.hy||640)+110,.34,0,()=>D.who('eli',0,0,1,{body:'iron',mood:o.m||'cool',t}));hydrant(1560,960,1.0,o.w||0)};
add('f6',(t,u)=>{cam(960,540,1+u*.02);plan(t,{});pop(t,A('f6')+1.4,1010,150,()=>E(0,0,70,70,0,10,'#ffe21f'));big('THE PLAN',t,A('f6')+.2,1480,330,130,'#ffe21f')});
add('f7',(t,u)=>{cam(960,540,1.02+u*.02);const v=ez((u-.6)/.6),w=ez((u-2)/.7);plan(t,{y:400-v*26+w*10,hy:mix(560,700,v),sx:510});if(w)for(let i=0;i<3;i++)L([[330+i*12,360+i*50],[390+i*12,360+i*50]],8,'#ffe21f',0);if(t>A('f7')+.8)big('1 IN',t,A('f7')+.8,760,260,80);big('1',t,A('f7')+.1,1480,300,220)});
add('f8',(t,u)=>{cam(960,540,1.02+u*.01);const v=ez((u-.4)/1.4),w=floor(cl((u-1.9)/1.3)*3),d=ez((u-3.6)/2.2);plan(t,{y:mix(384,850,d),hy:mix(700,740,v),ex:mix(1010,1430,v),w,m:u>3.6?'happy':'cool'});big(u<3.6?'2':'3',t,A('f8')+(u<3.6?.05:3.5),1500,300,220)});
add('f9',talk(t=>{fill(G(0,1080,'#7cc4ea','#f3e8c4'))},'eli','cool',{body:'iron',s:1.65,look:[.3,0],g:'palm'}));
add('f10',(t,u)=>{const L0=B('f10')+.1,v=ez((t-L0)/.8);cam(EX,mix(-250,-300,v),mix(1.3,1.55,ez(u/3)));stand(t,{hy:-470-v*50,mood:v?'strain':'worry',look:[-.4,-.7],kick:v?.5:0,crowd:'worry'})});
const upV=t=>ez((t-A('f11')-.2)/1.0);
add('f11',(t,u)=>{cam(SX,SY-20,1.7+u*.05);stand(t,{safe:{y:SY-14*upV(t),out:0},hy:-470,mov:0,pr:'shock'});if(upV(t)>.8)big('1 INCH',t,A('f11')+1.1,SX+380,SY+60,90)});
add('f12',talk(t=>loft(t,{safe:0}),'fore','shock',{s:1.7,look:[-.5,.5],z:.06}));
add('f13',(t,u)=>{cam(mix(EX,1000,ez(u/2.7)),mix(-260,-900,ez(u/2.7)),mix(1.5,.5,ez(u/2.7)));stand(t,{safe:{y:OUT,out:0},hy:-500,mood:'happy',look:[-.7,-.8],crowd:'shock',mov:'shock',kick:.3})});
const outV=t=>ez((t-A('f14')-.8)/1.6);
add('f14',(t,u)=>{cam(SX+60,OUT+10,1.35-u*.06);stand(t,{safe:{y:OUT,out:outV(t),sw:.05*outV(t)},hy:-500,mov:0,pr:'strain',crowd:'shock'})});
const S1=t=>({y:OUT,out:1,sw:.03});const stepX=n=>EX+[0,130,260,390][n];
add('f15',(t,u)=>{cam(mix(1230,1520,ez(u/1.4)),-220,.95);dock(t,{safe:S1(t),walk:EX,mood:'strain',crowd:'shock',mov:'shock'});for(let i=0;i<4;i++)pop(t,A('f15')+.5+i*.2,1330+i*120,60,()=>T(String(i+1),0,0,80,'#ffe21f'))});
[1,2,3].forEach(n=>add(['f16','f17','f18'][n-1],(t,u)=>{const v=ez(u/.45);cam(stepX(n)+60,-230+n*6,1.15+n*.16+u*.03,n*.012);dock(t,{safe:S1(t),walk:mix(stepX(n-1),stepX(n),v),step:v<1?t*9:0,mood:'strain',look:[.8,.1],crowd:'shock'});if(v===1)big(String(n),t,A(['f16','f17','f18'][n-1])+.35,stepX(n)+300,-430,190)}));
add('f19',(t,u)=>{cam(stepX(3),-330,2.2+u*.12);dock(t,{safe:S1(t),walk:stepX(3),mood:u>1.6?'shock':'worry',look:u>1.6?[0,1]:[.8,0],crowd:0});if(t>A('f19')+1.5)pop(t,A('f19')+1.5,stepX(3)+230,-330,()=>T('rrrip',0,0,56,'#fff'),-.1)});
const RIP=B('f20')+.35;
add('f20',(t,u)=>{cam(960,600,1.0+u*.03);shake(t,RIP,.5,18);pocketShot(t,u,t<RIP?0:t-RIP)});
addAt(RIP+1.2,'f20',(t,u)=>{cam(stepX(3),-130,1.7);dock(t,{safe:S1(t),walk:stepX(3),body:'rip',mood:'shock',look:[0,1]});for(let i=0;i<4;i++){const v=cl(u*2-i*.2);iron(stepX(3)-90+i*56+v*(i-1.5)*50,mix(-260,40,v*v)-abs(sin(v*9))*20*(1-v),.55,v*4+i)}});
add('f21',(t,u)=>{cam(960,540,1.05+u*.05);fill(G(0,1080,'#6b4b40','#a06f52'));x0('#d8b98a',-600,900,3200,90);x0('#8d5744',-600,990,3200,500);one('mov2',960,480,1.6,t,{mood:'worry',look:[.6,.7]})});
addAt(B('f21')+.15,'f21',(t,u)=>{cam(EX,-560,1.05);const v=ez(u/1);dock(t,{safe:S1(t),hy:mix(-520,-760,v*v),body:'rip',mood:'shock',look:[0,0],kick:1.3,crowd:'shock'});big('131 < 138',t,B('f21')+.3,EX-420,-560,130,'#fff')});

// ===== going up =====
const fly=t=>mix(-760,JAM+40,cl((t-A('g1'))/(A('g9')+1-A('g1')))),fs=t=>({y:OUT+(fly(t)+760)*-.19,out:1,sw:.03}),FL=(t,o={})=>dock(t,{hy:fly(t),safe:fs(t),body:'rip',kick:1.1,crowd:'shock',...o});
add('g1',(t,u)=>{cam(EX-20,fly(t)+200,1.9-u*.06,-.02);FL(t,{mood:'flat',look:[0,0]})});
add('g2',(t,u)=>{cam(EX-20,fly(t)+190,2.3+u*.05,.03);FL(t,{mood:'worry',look:[0,0]})});
add('g3',(t,u)=>{cam(960,540,1.02);bp(t);const v=ez((u-1.9)/.8);for(let i=0;i<8;i++)L([[676+i*24,-200],[676+i*24,300+v*70]],9,'#ffe9b8',5);at(760,540+v*70,.8,0,()=>safe(1));pop(t,A('g3')+1.9,1130,560,()=>{arrow(0,0,.7,PI,'#c8321f');T('1 FT',190,0,110,'#fff')})});
add('g4',(t,u)=>{cam(960,540,1.02);bp(t);for(let i=0;i<8;i++)L([[376+i*24,-200],[376+i*24,370]],9,'#ffe9b8',5);at(460,610,.8,0,()=>safe(1));const v=ez((u-.1)/.7);L([[1200,-200],[1200,1300]],12,'#ffe9b8',5);hang(t,1200,mix(860,120,v),.6,{body:'rip',mood:'shock',g:16,dh:40,look:[0,0],kick:1.4});pop(t,A('g4')+.4,1560,560,()=>{arrow(0,-60,1,0,'#ffe21f');T('8 FT',0,170,130,'#ffe21f')})});
add('g5',(t,u)=>{cam(1120,fly(t)+240,1.0);FL(t,{mood:'shock',look:[-.5,.8]});screen(()=>big('FLOOR 1',t,A('g5'),420,860,150))});
add('g6',(t,u)=>{cam(1120,fly(t)+240,1.0);FL(t,{mood:'shock',look:[-.5,.8]});screen(()=>big('FLOOR 2',t,A('g6'),420,860,150))});
add('g7',(t,u)=>{cam(960,-1420,1.15+u*.03);FL(t,{mov:'flat',mood:'worry',look:[-.9,0],movL:[.9,.5]})});
add('g8',(t,u)=>{cam(800,-1500,1.55+u*.03);FL(t,{mov:'flat',mood:'worry',look:[-.9,0],movL:[.9,.3]})});
const HS={y:OUT+128,out:1,sw:.04},HG=(t,o={})=>dock(t,{hy:JAM+30,safe:HS,body:'rip',mood:'strain',kick:.5,crowd:'shock',...o});
add('g9',(t,u)=>{const J=A('g9')+1;shake(t,J,.5,26);cam(EX-40,mix(fly(t)+200,JAM+150,cl(u)),1.7+u*.03);t<J?FL(t,{mood:'shock',look:[0,-.9]}):HG(t,{mood:'strain',look:[0,-.7]});if(t>J)pop(t,J,EX-260,JAM-20,()=>T('CLANK!',0,0,110,'#ffe21f'),-.1)});
add('g10',(t,u)=>{cam(1000,mix(-1400,-1000,ez(u/2.4)),mix(1.1,.55,ez(u/2.4)));HG(t,{look:[-.6,.8]})});
add('g11',(t,u)=>{const s=A('g11')+1.5;if(t<s){cam(EX,JAM+160,2.0+u*.1);HG(t,{mood:'worry',look:[-.7,.9]})}else{const v=cl((t-s)/2.6);cam(960,540,1);fill(G(0,420,'#7cc4ea','#f3e8c4'));x0('#59606f',-600,420,3200,130);x0('#7a5a40',-600,550,3200,900);for(let i=0;i<20;i++)E(rnd(i)*1920,600+rnd(i+5)*440,14+rnd(i)*20,10+rnd(i)*12,'rgba(40,20,10,.3)',0);L([[-300,860],[2300,860]],100,'#ffd23a',14);T('GAS',420,864,70,INK,{st:0});T('GAS',1500,864,70,INK,{st:0});const y=mix(-300,760,v*v);X().globalAlpha=.55;at(960,y,.95,.1*v,()=>safe(1));X().globalAlpha=1;if(y>300)for(let i=0;i<6;i++)L([[960,430],[960+(i-2.5)*150,540-(i%2)*30]],9,INK,0);if(v>=1){burst(t,'#ff9a3d','#ffb45a',960,800);T('BOOM',960,520,300,'#c8321f')}}});
const tm=(n)=>screen(()=>{const c=n>=40?'#ff4a3c':'#ffe21f';R(1470,50,400,170,26,'#17101f',0);T(n+' / 61',1670,138,96,c,{st:0})});
const sec=t=>{const K=[['g12',0],['g13',10],['g14',20],['g16',30],['g25',40],['g28',47],['g29',50]];let v=0;for(let i=0;i<K.length;i++)if(t>=A(K[i][0]))v=i+1<K.length?mix(K[i][1],K[i+1][1],cl((t-A(K[i][0]))/(A(K[i+1][0])-A(K[i][0]))))*.999:50+min(9,(t-A('g29'))*3);return floor(v+.02)};
const hands=(t,u,sw=0)=>{fill(G(0,1080,'#7cc4ea','#f3e8c4'));const j=sin(t*46)*6,s=sw*40;L([[960,-200],[960,1300]],70,'#e3c78f',13);for(let i=0;i<22;i++)L([[930,i*60-60],[990,i*60-20]],7,'#b8975a',0);pulley(960,130,210,.4);L([[380,1500],[560,1000],[880,560+j+s]],170,'#2f6fd0');L([[1540,1500],[1380,1060],[1040,760-j+s]],170,'#2f6fd0');for(const [a,b] of[[930+j,520+s],[990-j,740+s]]){hand(a,b,130,C.eli.skin);if(sw)for(let i=0;i<3;i++)E(a-70+i*50,b+20+i*8,14,11,'#e8646c',5,'#b03a48')}};
add('g12',(t,u)=>{cam(EX-20,JAM+170,1.8+u*.05);HG(t,{mood:u>2?'worry':'flat',look:[0,0]});tm(sec(t))});
add('g13',(t,u)=>{cam(960,540,1.02+u*.05);hands(t,u);tm(sec(t))});
add('g14',(t,u)=>{cam(960,560,1.12+u*.05,.03);hands(t,u,.6);fill(`rgba(200,50,31,${.14+.08*sin(t*9)})`);tm(sec(t))});
add('g15',(t,u)=>{const v=ez((u-.3)/1.2);cam(mix(EX,1700,v),mix(JAM+200,-150,v),mix(1.7,1.0,v));HG(t,{mood:'worry',look:[.8,.9]});tm(sec(t))});
add('g16',(t,u)=>{shake(t,A('g16'),2.4,7);cam(EX,JAM+185,2.5+u*.15,sin(t*3)*.04);HG(t,{mood:'shock',look:[sin(t*7)*.8,.3],kick:1.5});tm(sec(t))});
add('g17',(t,u)=>{cam(960,540,1.05+u*.04);fill(G(0,1080,'#1b1240','#2a1c4c'));fill(RG(960,500,800,'rgba(255,220,140,.4)','rgba(255,220,140,0)'));one('walt',960,470,1.7,t,{mood:'flat',look:[0,0],g:'count'});dust(t,40);tm(sec(t))});
const think=(t,u,z=2.2)=>{cam(EX-10,JAM+180,z+u*.05)};
add('g18',(t,u)=>{think(t,u);HG(t,{mood:'flat',look:[u>.9?-.7:0,u>.9?.9:0],kick:.1});if(t>A('g18')+.6)pop(t,A('g18')+.6,SX+240,JAM+330,()=>arrow(0,0,.5,PI*1.3,'#c8321f'));tm(sec(t))});
add('g19',(t,u)=>{cam(980,-1330,1.05);HG(t,{mood:'flat',look:[-.7,.9],kick:.1});pop(t,A('g19')+.5,SX,-1080,()=>arrow(0,sin(t*9)*10,.8,PI,'#c8321f'));tm(sec(t))});
add('g20',(t,u)=>{think(t,u,2.6);HG(t,{mood:'flat',look:[sin(t*4)*.9,-.2],kick:.1});tm(sec(t))});
const glow=(t)=>fill(RG(EX,-1620,330,`rgba(255,230,120,${.5+.15*sin(t*6)})`,'rgba(255,230,120,0)'),1080,-1800,300,360);
add('g21',(t,u)=>{const v=ez(u/1.1);cam(EX,mix(JAM+100,-1560,v),mix(1.7,2.1,v));HG(t,{mood:'shock',look:[0,-.9],kick:.1,inside:()=>glow(t)});if(t>A('g21')+2)big('IRON',t,A('g21')+2,EX+260,-1500,60);tm(sec(t))});
add('g22',(t,u)=>{cam(960,540,1.02+u*.03);bp(t);R(840,-100,240,1300,4,'#4a5468',14);x0('#6d7a96',880,-90,50,1290);for(let i=0;i<3;i++)if(u>.4+i*.4){L([[700,440+i*90],[840,430+i*90]],0,0,0);L([[836,470+i*80],[1084,440+i*80]],40,'#e3c78f',11)}L([[1950,900],[1084,600]],40,'#e3c78f',11);L([[-50,200],[836,470]],40,'#e3c78f',11);if(u>1.7)big('HOLDS ANYTHING',t,A('g22')+1.7,960,900,120)});
add('g23',(t,u)=>{cam(EX,JAM+60,1.75+u*.05);HG(t,{mood:'worry',look:[0,-.9],kick:.2,inside:()=>glow(t)});if(t>A('g23')+1.2){const a=EX+240;pop(t,A('g23')+1.2,a,-1330,()=>{L([[0,-90],[0,90]],9,'#ffe21f',5);L([[-34,-90],[34,-90]],9,'#ffe21f',5);L([[-34,90],[34,90]],9,'#ffe21f',5);T('?',70,0,80,'#ffe21f')})}tm(sec(t))});
add('g24',(t,u)=>{think(t,u,2.5);HG(t,{mood:u>1.4?'worry':'flat',look:[0,u>1.4?-.9:0],kick:.1});tm(sec(t));if(t>B('g24'))screen(()=>big('PULL-UPS: 0',t,B('g24'),430,900,120,'#fff'))});
add('g25',(t,u)=>{cam(960,540,1.15+u*.08);hands(t,u,1);fill(`rgba(200,50,31,${.2+.1*sin(t*12)})`);tm(sec(t))});
add('g26',(t,u)=>{const s=A('g26')+1.5;cam(960,480,1.2);if(t<s){barSet(t);hangS(t,{p:.1*abs(sin(u*3)),mood:'strain'});screen(()=>big('9 DAYS',t,A('g26')+.9,1560,860,130,'#fff'))}else{fill(G(0,1080,'#ffb52e','#e07a3a'));hang(t,960,60,.62,{body:'tee',sleeve:C.eli.skin,mood:'sad',look:[0,.8]});R(560,44,800,26,12,'#a9adba',9);screen(()=>big('19 YEARS',t,s+.1,1560,860,130,'#fff'))}tm(sec(t))});
add('g27',(t,u)=>{cam(960,540,1.12+u*.05);fill(G(0,1080,'#1b1240','#2a1c4c'));fill(RG(960,500,800,'rgba(255,220,140,.5)','rgba(255,220,140,0)'));one('walt',960,470,1.8,t,{mood:'cool',look:[0,0]});dust(t,40);tm(sec(t))});
add('g28',(t,u)=>{think(t,u,2.6);HG(t,{mood:'flat',look:[0,0],kick:0});screen(()=>{});tm(sec(t))});
const PU=A('g29')+.7,puv=t=>{const v=cl((t-PU)/2.9);return .12*ez(v/.18)+.33*ez((v-.25)/.3)+.55*ez((v-.62)/.38)};
add('g29',(t,u)=>{const p=puv(t);shake(t,PU,2.9,5);cam(EX,JAM+mix(150,40,p),2.1-p*.25);HG(t,{p,mood:p>.96?'shock':'strain',look:[0,-.8],kick:p>.9?.3:.9,crowd:0});if(p>.02&&p<.96)strainLines(t,EX,JAM+30+(330-390*p)*ES,150);tm(sec(t));if(p>.97)screen(()=>big('1',t,PU+2.85,430,760,420))});
const sill=(t,u,k)=>{const z=1;fill(G(0,1080,'#5b4038','#8a5d45'));R(-600,820,3200,60,4,'#e9cfa0',12);x0('#8d5744',-600,880,3200,900);for(let i=0;i<6;i++)x0('rgba(40,12,16,.2)',i*340,884,5,700)};
add('g30',(t,u)=>{cam(960,540,1.04+u*.03);const a=A('g30');sill(t);const v=ez(u/.6),w=ez((u-1.3)/.4),z=ez((u-2.2)/.5);const X0=X();X0.save();X0.beginPath();X0.rect(-600,-600,3200,1420+w*0);X0.clip();D.who('eli',860+z*60,mix(1000,620,v)-w*90-z*60,1.35,{body:'rip',mood:'strain',t,sweat:1,look:[.2,-.4],tilt:-.05});X0.restore();x0('#e9cfa0',-600,824,3200,52);L([[-600,820],[2500,820]],12,INK,0);L([[-600,880],[2500,880]],12,INK,0);if(w>0){L([[620,900],[500,760+20*(1-w)],[700,790]],120,'#2f6fd0');hand(720,790,64,C.eli.skin)}else hand(560,820,64,C.eli.skin);hand(1240,820,64,C.eli.skin);if(z>0){L([[1500,1200],[1620,760+(1-z)*300],[1860,800+(1-z)*200]],120,'#39405e');R(1790,770+(1-z)*200,190,80,30,'#e84b3c',11)}});
add('g31',(t,u)=>{const f=A('g31')+2.2;cam(960,540,1.0+u*.012);loft(t,{safe:0});const cx=960;if(t<f){const v=ez(u/.6);full('eli',mix(1450,1180,v),mix(700,1060,v*v),.8,{body:'rip',mood:'shock',t,rot:mix(-.8,-.2,v),sweat:1,arms:[[-230,200,-260,60],[230,200,260,60]],aw:78});L([[1500,500],[mix(1650,980,v),mix(660,900,v)]],16,'#e3c78f',7)}else{const n=(t-f)/(A('g32')-f)*3.0,a=n*2*PI-.4,back=sin(a)<0;const px=cx+cos(a)*330,run=()=>full('eli',px,1010+sin(a)*40,.72,{body:'rip',mood:'strain',t,walk:t*14,stride:150,sweat:1,look:[cos(a+.5)>cos(a)?.8:-.8,0],tilt:.1,arms:[[-60,330,40,300],[230,300,110,290]],aw:78});const col=()=>{L([[1500,440],[cx+80,570]],16,'#e3c78f',7);R(cx-85,-100,170,980,4,'#4a5468',13);x0('#6d7a96',cx-60,-94,38,966);for(let i=0;i<min(3,floor(n+.4));i++)L([[cx-90,560+i*52],[cx+90,540+i*52]],26,'#e3c78f',9)};if(back){run();col()}else{col();run()}[2.9,3.8,4.7].forEach((d,i)=>{const s=f+(A('g32')-f)*(i+.55)/3;if(t>s&&t<s+.9)big(['ONCE','TWICE','3 TIMES'][i],t,s,1560,860,140)})}});
const colS=(t,o={})=>{loft(t,{safe:0});R(875,-100,170,980,4,'#4a5468',13);x0('#6d7a96',900,-94,38,966);for(let i=0;i<3;i++)L([[870,540+i*46],[1050,520+i*46]],28,'#e3c78f',9);const j=o.j||0;L([[1560,430+j],[1046,540]],17,'#e3c78f',7)};
add('g32',(t,u)=>{const K=A('g32')+.8;shake(t,K,.5,24);cam(1100,560,1.25+u*.04);colS(t,{j:t>K?sin(t*60)*8*max(0,1-(t-K)*1.5):40*sin(t*8)});full('eli',560,1030,.85,{body:'rip',mood:'strain',t,sweat:1,rot:-.12,look:[.8,-.3],arms:[[60,330,200,330],[230,300,250,300]],aw:78});L([[776,540],[880,620]],17,'#e3c78f',7);if(t>K)big('TWANG',t,K,1400,300,130)});
add('g33',(t,u)=>{cam(mix(1000,860,ez(u/2)),-900,mix(.9,.48,ez(u/2)));dock(t,{safe:{...HS,sw:.05*max(0,1-u*.4)},tied:1,crowd:u>1.4?'joy':'shock',mov:u>1.4?'shock':'shock',inside:()=>D.who('eli',EX,-1530,.42,{body:'rip',mood:'shock',t,sweat:1,look:[-.5,.8]})})});
const mw=(t,u)=>{fill(G(0,1080,'#6b4b40','#a06f52'));x0('#d8b98a',-600,900,3200,90);x0('#8d5744',-600,990,3200,500)};
add('g34',(t,u)=>{cam(960,540,1.04+u*.02);mw();one('mov1',620,480,1.4,t,{mood:'flat',look:[.2,0]});one('mov2',1370,500,1.3,t,{mood:'sad',look:[-.6,.2]})});
add('g35',(t,u)=>{cam(1100,540,1.15+u*.03);mw();one('mov1',620,480,1.4,t,{mood:'flat',look:[.8,0]});one('mov2',1370,500,1.3,t,{mood:'sad',look:[0,.2]});const d=(t*.9)%1;at(1445,520+d*190,1.4,0,()=>P('M0,-14 q22,34 0,42 q-22,-8 0,-42Z','#8fe0ff',6))});
add('g36',(t,u)=>{const v=cl((u-.3)/3.2);cam(860,mix(-1000,-560,v),.58+v*.06);dock(t,{eve:v>.5,safe:{y:mix(HS.y,-230,v),out:1,sw:.02},tied:1,crowd:'flat',cl:-.4,inside:()=>D.who('eli',EX,-1530,.42,{body:'rip',mood:'strain',t,sweat:1,look:[-.5,.8]})});screen(()=>{at(1640,240,1,0,()=>clockF(0,0,140,12+v*2,v*120))})});
add('g37',(t,u)=>{const v=ez(u/1.7);cam(960,540,1.05+u*.04);fill(G(0,1080,'#ffb070','#f3d8a4'));x0('#59606f',-600,860,3200,900);x0('#7a8291',-600,860,3200,12);R(1180,820,190,40,6,'#c98a4a',8);const y=mix(300,590,v);for(let i=0;i<8;i++)L([[876+i*24,-200],[876+i*24,y-250]],8,'#e3c78f',5);at(960,y,.95,0,()=>safe(1));if(v>=1)for(const s of[-1,1])for(let i=0;i<3;i++){const w=cl((u-1.7)*2-i*.1);if(w<1&&w>0)E(960+s*(200+w*160+i*30),850-i*10,30*w,18*w,`rgba(255,240,215,${.7*(1-w)})`,0)}egg(1275,794,1.0)});
addAt(B('g37')+.35,'g37',(t,u)=>{cam(960,540,1.02+u*.04);burst(t,'#ffb52e','#ffc654',960,560);for(const [k,a,s,n] of[['oka',300,1.0,0],['junie',700,.95,1],['fore',1560,1.05,2]])full(k,a,1230-abs(sin(t*8+n))*40,s,{mood:'happy',t:t+n,open:.8,arms:[[-240,60,-210,-170],[240,60,210,-170]],aw:k==='fore'?84:60});full('eli',1130,1250-abs(sin(t*7))*20,1.1,{body:'rip',mood:'happy',t,open:.6,arms:[[-260,60,-190,-220],[260,60,190,-220]],aw:78})});

// ===== the clean coat =====
const str=t=>{X().save();X().translate(160,870);dock(t,{eve:1,rope:0,zone:0});X().restore()},st2=t=>{str(t);at(1560,700,.95,0,()=>safe(1))};
add('v1',(t,u)=>{const s=A('v1')+1.7;if(t<s){cam(960,540,1.03);str(t);full('eli',960,1120,1.05,{body:'rip',mood:'happy',t,arms:[[-260,60,-190,-220],[260,60,190,-220]],aw:78});for(const [k,a] of[['oka',360],['fore',1560]])full(k,a,1200-abs(sin(t*8+a))*30,1.05,{mood:'happy',t,open:.6,arms:[[-240,60,-210,-170],[240,60,210,-170]],aw:70})}else{const v=ez((t-s)/1.0);cam(960,540,1.03+(t-s)*.03);str(t);full('voss',960,1120,1.15,{mood:'smug',t,look:[0,0],arms:AC.REST});for(const [k,a,d] of[['oka',620,-1],['fore',1300,1]])full(k,a+d*v*420,1230,1.15,{mood:'worry',t,look:[-d*.8,0],arms:AC.REST,aw:70})}});
add('v2',talk(st2,'voss','smug',{s:1.6,look:[-.5,.2],f:'ots',w:'eli',g:'palm'}));
add('v3',talk(st2,'voss','smug',{s:1.65,look:[-.4,.2],g:'chest',ov:(t)=>{const s=A('v3')+1.7;if(t>s)big('$2,000',t,s,1500,300,170,'#8ed08a')}}));
add('v4',talk(st2,'eli','worry',{body:'rip',s:1.6,mute:1,look:[.4,.3],ov:t=>{big('$2',t,A('v4')+.5,1480,330,200,'#ff6a50')}}));
add('v5',talk(st2,'eli','flat',{body:'rip',s:1.6,look:[.6,0],f:'ots',w:'voss'}));
add('v6',talk(st2,'voss','smug',{s:1.7,look:[-.5,0],g:'chest'}));
add('v7',(t,u)=>{const s=A('v7')+1.8;cam(960,540,1.03+u*.03);if(t<s){fill(G(0,1080,'#8fd0ea','#fbe3a6'));one('voss',520,540,1.3,t,{mood:'cool',look:[.8,0]});at(1330,640,.95,0,()=>{sandwich(1.6)});at(1330,440,.5,0,()=>house())}else{st2(t);one('eli',960,480,1.75,t,{body:'rip',mood:'flat',mute:1,look:[0,0]})}});
add('v8',talk(st2,'eli','cool',{body:'rip',s:1.65,look:[.6,0],f:'ots',w:'voss',g:'point'}));
add('v9',(t,u)=>{cam(960,540,1.1+u*.09);str(t);D.who('voss',960,470,1.95,{mood:t>A('v9')+2.2?'flat':'smug',t:t>A('v9')+2.2?1:t,look:[-.2,0]});if(t>A('v9')+2.2)fill('rgba(20,10,50,.28)')});
add('v10',talk(st2,'voss','angry',{s:1.95,z:.06,look:[-.3,.1],ov:t=>{big('$3,000',t,A('v10')+.1,1540,860,130,'#8ed08a')}}));
add('v11',(t,u)=>{cam(960,540,1.03+u*.03);fill(G(0,1080,'#1b1240','#3a2a5c'));one('eli',960,520,1.35,t,{body:'rip',mood:'sad',mute:1,look:[u<1.2?-.8:.8,-.2]});pop(t,A('v11')+.5,400,480,()=>at(0,0,.75,0,()=>house()));pop(t,A('v11')+1.6,1500,520,()=>{for(let i=0;i<4;i++)egg(-150+i*100,(i%2)*20,1.4)});dust(t,30)});
add('v12',(t,u)=>{const s=A('v12')+2.6;cam(960,540,1.04+u*.02);if(t<s){st2(t);one('eli',960,480,1.7,t,{body:'rip',mood:'flat',mute:1,look:[.5,0]});big('$3,000 ?',t,A('v12')+.6,1480,280,120,'#fff')}else{fill(G(0,1080,'#0f0a22','#2a1a3c'));fill(RG(960,560,700,'rgba(255,210,110,.45)','rgba(255,210,110,0)'));at(960,560,1.5+u*.02,0,()=>safe(1));big('SECRETS',t,s+.7,960,930,150)}});
add('v13',talk(st2,'eli','angry',{body:'rip',s:1.8,look:[.4,0],g:'cross',z:.05}));
add('v14',talk(st2,'voss','flat',{s:1.8,look:[-.4,.1],z:.05}));
addAt(B('v14')+.2,'v14',(t,u)=>{cam(960,540,1.02+u*.03);str(t);full('eli',420,1150,1.1,{body:'rip',mood:'worry',t,look:[.8,0],arms:AC.REST,aw:72});at(1200+u*160,0,1,0,()=>AC.backOf('voss',-1,t))});

// ===== the debt =====
add('w1',(t,u)=>{cam(960,540,1.03+u*.03);str(t);one('fore',520,480,1.4,t,{mood:'happy',look:[.7,.3]});D.who('eli',1450,520,1.35,{body:'rip',mood:'shock',t,look:[-.6,.6]});const v=ez((u-.4)/.6);at(mix(760,1010,v),820,1,-.05,()=>{for(let i=0;i<5;i++)R(-190,-i*22,380,40,6,'#8ed08a',8);R(-40,-88,80,128,2,'#f4ead0',7)});hand(mix(620,840,v),850,60,C.fore.skin);if(t>A('w1')+1)big('$1,500',t,A('w1')+1,980,330,190,'#8ed08a')});
add('w2',(t,u)=>{cam(960,540,1.04+u*.04);str(t);D.who('eli',960,470,1.55,{body:'rip',mood:u>1.8?'happy':'shock',t,look:[sin(t*9)*.4,.8]});const j=(t*4)%1;for(let i=0;i<3;i++)at(960,900-i*10,1.2,-.05+i*.05,()=>Lb.bill('$100',1.1));at(960+j*220,880-j*60,1.2,j*.3,()=>Lb.bill('$100',1.1));hand(730,930,62,C.eli.skin);hand(1190,930,62,C.eli.skin);const n=min(3,1+floor(u*1.6));T('x'+n,1560,420,200,'#ffe21f');eliH(t,'DAY 19','$1,502')});
add('w3',(t,u)=>{cam(960,540,1.02+u*.02);const b=abs(sin(t*6))*8;Lb.street(t,'#5a2c6e','#f08a4b');full('eli',mix(500,900,cl(u/3)),1010-b,.95,{body:'rip',mood:'flat',t,walk:t*6,stride:100,look:[.7,0],arms:[[-220,310,-160+sin(t*6)*60,430],[220,310,160+sin(t*6)*60,430]],aw:72})});
add('w4',(t,u)=>{cam(960,540,1.04+u*.04);fill(G(0,1080,'#57a0a6','#2f6076'));L([[-200,900],[900,620],[1500,600]],330,'#2f6fd0',12);L([[1420,440],[1420,768]],30,'#1f4c9a',8);hand(1640,600,110,C.eli.skin);X().globalAlpha=.6;at(960,640,1,-.06,()=>T('555-0147',-240,0,110,'#fff',{st:0,al:'left',b:1}));X().globalAlpha=1});
addAt(B('w4')+.3,'w4',(t,u)=>{cam(960,540,1.04);hall(t);for(let i=0;i<3;i++)if(u>i*.25&&u<i*.25+.2)pop(t,B('w4')+.3+i*.25,[1150,1250,1180][i],[330,520,700][i],()=>T('KNOCK',0,0,80,'#ffe21f'),-.1);AC.backOf('eli',-1,t)});
add('w5',talk(hall,'cust','shock',{s:1.6,look:[-.5,.1],f:'ots',w:'eli'}));
add('w6',(t,u)=>{cam(960,540,1.04+u*.03);hall(t);const v=ez((u-.3)/.7);at(mix(700,980,v),620,1.5,-.04,()=>{for(let i=0;i<4;i++)at(i*8,-i*12,1,0,()=>Lb.bill('$100'))});L([[-200,1000],[300,800],[mix(480,720,v),700]],120,'#2f6fd0');hand(mix(480,730,v),700,80,C.eli.skin);L([[2100,500],[1700,560],[mix(1600,1290,v),610]],110,'#ff7fb0');hand(mix(1580,1270,v),610,72,C.cust.skin);if(u>1)big('$600',t,A('w6')+1,960,280,200,'#8ed08a');eliH(t,'DAY 19',u>1?'$902':'$1,502')});
add('w7',talk(hall,'cust',(t)=>t>A('w7')+1.5?'sad':'worry',{s:1.65,look:[-.4,.4],g:'chest'}));
add('w8',talk(hall,'eli','happy',{body:'rip',s:1.6,look:[.5,.2],f:'ots',w:'cust',g:'shrug'}));
add('w9',talk(hall,'cust','happy',{s:1.7,look:[-.4,0],z:.05}));
add('w10',talk(hall,'eli','cool',{body:'rip',s:1.7,look:[.5,0],g:'chest',p:1.2}));
add('w11',(t,u)=>{cam(960,540,1.03+u*.02);hall(t);X().filter='grayscale(1)';one('eli',560,520,1.25,t,{...EB,mood:'sad',mute:1,look:[.6,.6]});D.who('cust',1380,500,1.2,{mood:'sad',t,look:[-.6,.4]});X().filter='none';fill('rgba(60,70,110,.3)');label('DAY 1',t,A('w11'))});
add('w12',(t,u)=>{cam(960,540,1.04+u*.04);hall(t);L([[2100,900],[1500,820],[700,760]],280,'#ff7fb0',12);hand(560,750,100,C.cust.skin);const s='ELI  555-0162',n=floor(cl((t-A('w12')-.9)/1.5)*s.length);at(1180,760,1,.06,()=>T(s.slice(0,n),-330,0,96,'#7a1f4a',{st:0,al:'left',b:1}));const q=n;at(860+q*50,770+q*3+sin(t*40)*4,1,.5,()=>{R(-18,-280,36,250,8,INK,8);P('M-18,-30 L0,10 L18,-30Z','#e8e8f0',7);hand(10,-140,64,C.cust.skin)})});

// ===== please =====
add('x1',(t,u)=>{const s=A('x1')+2;cam(960,540,1.02+u*.02);yard(t);const y=mix(-300,700,back(u/.7));at(1250,y,.95,0,()=>safe(1));shake(t,A('x1')+.5,.4,20);if(t>s)full('walt',mix(200,520,ez((t-s)/.9)),1010,.95,{mood:'flat',t,walk:t<s+.9?t*6:0,stride:t<s+.9?60:0,look:[.7,.1],arms:[[-210,330,40,330],[210,360,90,420]],aw:78});if(t>s){const a=mix(200,520,ez((t-s)/.9));broom(a+30,600,a+110,960)}});
add('x2',(t,u)=>{cam(960,540,1.12+u*.06);yard(t);D.who('walt',960,470,1.85,{mood:u>.7?'worry':'flat',t:1,look:[.7,.3]});if(u>1.8)big('CLATTER',t,A('x2')+1.8,1540,900,80,'#fff')});
add('x3',talk(yard,'walt','angry',{s:1.7,look:[.6,.1],f:'ots',w:'eli'}));
add('x4',talk(yard,'eli','worry',{body:'rip',s:1.6,look:[-.6,0],f:'ots',w:'walt',g:'shrug'}));
add('x5',talk(yard,'walt','angry',{s:1.95,look:[.3,0],z:.05}));
add('x6',talk(yard,'eli','worry',{body:'rip',s:1.65,look:[-.6,0],g:'palm'}));
add('x7',talk(yard,'walt',(t)=>t>A('x7')+1.2?'sad':'worry',{s:1.9,look:[.3,.1],z:.05}));
addAt(B('x7')+.4,'x7',(t,u)=>{cam(960,540,1.0+u*.03);yard(t);at(1000,700,.9,0,()=>safe(1));full('eli',1480,1010,.9,{body:'rip',mood:'worry',t,look:[-.7,0],arms:AC.REST,aw:72});at(420,0,.9,0,()=>AC.backOf('walt',-1,t))});
add('x8',talk(yard,'eli','worry',{body:'rip',s:1.7,mute:1,look:[-.6,-.1]}));
add('x9',(t,u)=>{cam(960,540,1+u*.03);x0('#e2cfa2',-600,-600,1560,2400);x0('#6b7080',960,-600,1700,2400);L([[960,-600],[960,1700]],14,INK,0);D.who('voss',480,500,1.35,{mood:'flat',t,look:[.4,0]});D.who('walt',1440,500,1.35,{mood:'sad',t,look:[-.4,.2]});T('CLOSED',480,960,100,'#ffe21f');T('PLEASE',1440,960,100,'#ffe21f')});

// ===== the handle =====
const Yn=t=>yard(t,{night:1});
add('y1',(t,u)=>{cam(960,540,1.02+u*.03);Yn(t);at(1250,700,1,0,()=>safe(1));full('eli',620,1040,.95,{...EB,mood:'worry',t,look:[u%1.6<.8?.9:-.6,.1],arms:[[-230,340,70,300],[230,350,-70,335]],aw:72})});
add('y2',(t,u)=>{cam(960,540,1.05+u*.06);Yn(t);at(1250,700,1,0,()=>safe(1));full('eli',mix(620,920,ez(u/1.6)),1060,.95,{...EB,mood:'cool',t,look:[.9,.2],arms:AC.REST,aw:72});screen(()=>at(300,260,1,0,()=>clockF(0,0,150,7+cl(u/1.4)*2,cl(u/1.4)*120)))});
add('y3',(t,u)=>{cam(960,540,1.05+u*.02);fill(G(0,1080,'#2a2850','#3a3a70'));at(960,560,1.9,0,()=>{R(-230,-260,460,520,20,'#59647d',10);R(-190,-220,380,440,12,'#6d7a96',7);at(20,0,1,sin(t*2.6)*2,()=>{E(0,0,84,84,'#cfd5e2',8);for(let i=0;i<12;i++){const a=i*PI/6;L([[cos(a)*62,sin(a)*62],[cos(a)*74,sin(a)*74]],5,INK,0)}L([[0,0],[46,-34]],12,'#c8321f',4)});L([[-120,-60],[-120,60]],24,'#cfd5e2',7)});hand(1110+sin(t*2.6)*50,700+cos(t*2.6)*20,86,C.eli.skin);L([[1700,1300],[1500,1000],[1180+sin(t*2.6)*50,770]],130,'#2f6fd0');const K=[['04-12',0],['118',1.7],['1-2-3-4',3.2]];for(const [s,d] of K)if(u>=d+.2&&u<d+1.65){const w=u-d-.2;pop(t,A('y3')+d+.06,400,420,()=>T(s,0,0,130,'#fff'),-.05);if(w>.7)pop(t,A('y3')+d+.76,400,620,()=>T('NOPE',0,0,120,'#ff6a50'),.08)}});
add('y4',(t,u)=>{cam(960,540,1.05+u*.03);Yn(t);at(1500,760,1,0,()=>safe(1));one('junie',860,540,1.55,t,{mood:'flat',look:[u>1?.7:0,.1]});at(500,880,1,0,()=>sandwich(.8))});
addAt(B('y4')+.35,'y4',(t,u)=>{cam(960,540,1.1+u*.05);Yn(t);D.who('eli',960,480,1.75,{...EB,mood:u>.6?'shock':'flat',t:1,look:[u>.5?.5:0,u>.5?.5:0]})});
add('y5',(t,u)=>{cam(960,540,1.02+u*.02);burst(t,'#5a2c6e','#6a3a80',960,560);const a=A('y5');for(const [k,p,s] of[['mov2',220,.85],['mov1',560,.95],['mov3',900,.85]])if(t>a+.05)D.who(k,p,560,s,{mood:'sad',t});if(t>a+1.3)D.who('fore',1290,540,.95,{mood:'sad',t,look:[-.4,.4]});if(t>a+2.2)D.who('eli',1650,560,.95,{...EB,mood:'sad',t,look:[-.4,.5]})});
add('y6',(t,u)=>{const O=B('y6')+.5;cam(960,540,1.04+u*.04);fill(G(0,1080,'#2a2850','#3a3a70'));const v=ez((t-O)/1.4);if(v)fill(RG(960,560,900,`rgba(255,220,130,${.6*v})`,'rgba(255,220,130,0)'));at(960,560,1.7,0,()=>v?openSafe(v,()=>inside(0)):safe(1));if(t<O){const h=ez((u-.2)/.5);L([[-100,1300],[300,1000],[mix(500,740,h),600]],120,'#f06a8a');hand(mix(500,750,h),570+ez((t-O+.4)/.35)*70,76,C.junie.skin)}else big('CLICK',t,O,960,980,110)});
function inside(n){if(n<1||1){at(-70,-80,.9,0,()=>{P('M-70,50 V-20 C-40,-30 -20,-40 0,-10 C30,10 80,10 86,50Z','#7a4b30',8);R(-74,46,164,14,4,'#e8d9c0',6)});at(120,-70,.8,0,()=>{P('M-44,0 H44 L34,70 H-34Z','#c8622b',8);L([[0,0],[-10,-60],[-50,-80]],8,'#8a7a4a',5);L([[0,-20],[30,-70],[50,-50]],8,'#8a7a4a',5)});at(0,150,.62,0,()=>{at(20,70,.9,.03,()=>R(-250,-14,500,30,4,'#f0e2bd',7));at(0,-40,1,0,()=>{P('M-210,60 H210 L200,100 H-200Z','#8a9a5a',9);R(-220,30,440,30,12,'#6a7a4a',7);P('M-214,20 C-220,-90 220,-90 214,20Z','#9aa86a',9);for(const a of[-120,-20,90])E(a,-20,26,18,'#6f8a4a',5)})})}}
const openS=(t,u,z,cx,cy)=>{cam(cx,cy,z);fill(G(0,1080,'#2a2850','#3a3a70'));fill(RG(960,560,900,'rgba(255,220,130,.6)','rgba(255,220,130,0)'));at(960,560,1.7,0,()=>openSafe(1,inside))};
add('y7',(t,u)=>openS(t,u,2.3+u*.06,850,420));
add('y8',(t,u)=>openS(t,u,2.3+u*.05,1150,440));
add('y9',(t,u)=>{cam(960,540,1.04+u*.02);Yn(t);one('junie',640,520,1.4,t,{mood:u>1?'cool':'shock',look:[.8,.3]});at(1360,640,1.6,.04,()=>{P('M-210,60 H210 L200,100 H-200Z','#8a9a5a',9);R(-220,30,440,30,12,'#6a7a4a',7);P('M-214,20 C-220,-90 220,-90 214,20Z','#9aa86a',9);for(const a of[-120,-20,90])E(a,-20,26,18,'#6f8a4a',5);for(let i=0;i<3;i++)L([[-90+i*90,-90],[-80+i*90+sin(t*3+i)*14,-130],[-90+i*90,-170]],9,'#a9d45a',0)});const f=(t*2)%1;E(1360+cos(t*5)*190,480+sin(t*7)*60,10,8,INK,0)});
add('y10',(t,u)=>openS(t,u,1.6+u*.35,980,820-u*0));
add('y11',(t,u)=>{cam(960,540,1.03+u*.04);envSafe(t,u);hand(330,840,86,C.eli.skin);hand(1590,840,86,C.eli.skin)});
add('y12',(t,u)=>{cam(960,560,1.14+u*.04);envSafe(t,u,{s:cl((t-A('y12')-1.1)/.3)});hand(330,840,86,C.eli.skin);hand(1590,840,86,C.eli.skin);shake(t,A('y12')+1.2,.3,14)});
const rep=(t,v,nm,z,cy,cx=960)=>{cam(cx,cy,z);fill('#2c2744');fill(RG(960,540,900,'rgba(255,220,140,.3)','rgba(255,220,140,0)'));at(960,560,1.02,-.015,()=>report(v,nm));hand(470,900,80,C.eli.skin);hand(1450,900,80,C.eli.skin)};
add('y13',(t,u)=>{const s=A('y13')+2.6;if(t<s)rep(t,0,0,mix(1.0,1.3,ez(u/2)),mix(540,320,ez(u/2)));else{const v=t-s;cam(960,540,1.04);X().save();X().filter='sepia(.6)';stairBG(t,1);at(1130,330,1,-.4,()=>couch());full('dad',900,1000,.8,{body:'young',mood:'strain',t:1,tilt:.1,look:[.5,-.6],arms:[[-190,120,-60,-170],[230,150,250,-150]],aw:80,sleeve:'#2f6fd0'});L([[1250,250],[1560,-60],[1900,-200]],16,'#e3c78f',7);X().restore();if(v>1.6)big('THE ROPE',t,s+1.6,1500,560,110,'#fff')}});
add('y14',(t,u)=>{cam(960,540,1.04+u*.04);kitchen(t,.4);D.who('dad',960,500,1.65,{mood:'sad',t,look:[-.4,.6]});table();pop(t,A('y14')+.9,480,300,()=>{R(-300,-90,600,180,30,'#fff',10);T('“Ropes break.”',0,4,64,INK,{st:0})},-.04);label('11 YEARS',t,A('y14')+2)});
add('y15',(t,u)=>{cam(960,540,1.08+u*.05);Yn(t);D.who('eli',960,480,1.75,{...EB,mood:'worry',t,look:[0,.7]})});
add('y16',(t,u)=>{rep(t,cl((t-A('y16')-.6)/1.2),0,1.35+u*.04,590,900);});
add('y17',(t,u)=>{shake(t,A('y17')+.1,.35,18);rep(t,1+cl((t-A('y17'))/.6),0,1.45+u*.05,700)});
add('y18',talk(Yn,'junie','worry',{s:1.75,look:[-.4,.2],z:.05}));
add('y19',(t,u)=>{rep(t,2,0,mix(1.2,1.6,ez(u/2)),mix(640,860,ez(u/2)),mix(960,860,ez(u/2)));P('M520,900 H1400 V1300 H520Z','rgba(20,10,40,0)',0)});
add('y20',(t,u)=>{cam(960,540,1.1+u*.06);Yn(t);fill('rgba(16,8,40,.25)');D.who('eli',960,480,1.85,{...EB,mood:'shock',t:1,look:[sin(t*3)*.5,.8]});at(960,1040,1,0,()=>R(-420,-90,840,300,6,'#fffdf4',11));hand(560,980,70,C.eli.skin);hand(1360,980,70,C.eli.skin)});

// ===== home =====
add('z1',(t,u)=>{cam(960,540,1.04+u*.03);kitchen(t);D.who('mom',960,480,1.5,{mood:'happy',t,look:[.2,.4],open:.25+.25*abs(sin(t*7))});table();at(960,890,.9,0,()=>sandwich(1,0))});
add('z2',(t,u)=>{cam(960,540,1.03+u*.02);kitchen(t);const w=A('z2')+1.1;D.who('dad',760,500,1.6,{mood:'happy',t,tilt:t>w?sin(t*4)*.05:0,look:[.3,-.3],open:t>w?.14:0});for(let i=0;i<5;i++){const v=((t*.5+i*.2)%1);X().globalAlpha=sin(v*PI);note(1080+v*560,520-v*330+sin(v*9+i)*40,1.4+i*.06,['#ffe21f','#fff','#8fe0ff'][i%3]);X().globalAlpha=1}table()});
addAt(B('z2')+.5,'z2',(t,u)=>{cam(960,540,1.06+u*.05);kitchen(t,.1);D.who('eli',960,480,1.65,{...EB,mood:'sad',t,look:[-.6,.1]})});
add('z3',talk(k_(.05),'dad','happy',{s:1.65,look:[.5,0],f:'ots',w:'eli'}));
addAt(B('z3')+.35,'z3',(t,u)=>{cam(960,540,1.12+u*.06);kitchen(t,.1);D.who('eli',960,480,1.8,{...EB,mood:'worry',t:t,look:[-.4,mix(.1,.7,ez(u/.6))]})});
add('z4',talk(k_(.1),'eli',(t)=>t>B('z4')+.4?'sad':'happy',{...EB,s:1.75,look:[-.5,.1],z:.04}));
add('z5',(t,u)=>{cam(960,540,1.04+u*.03);kitchen(t);one('junie',960,500,1.6,t,{mood:'flat',look:[0,.4]});P('M560,860 L960,900 L1360,860 L1390,1180 H530Z','#d8344f',12);L([[960,900],[960,1200]],9,INK,0);hand(560,960,58,C.junie.skin);hand(1370,960,58,C.junie.skin);eliH(t,'DAY 19',t>A('z5')+1.5?'$900':'$902');if(t>A('z5')+1.5)big('$900',t,A('z5')+1.5,1540,380,190,'#8ed08a')});
add('z6',(t,u)=>{cam(960,540,1.08+u*.03);kitchen(t);one('junie',800,500,1.6,t,{mood:u>2?'cool':'flat',look:[0,0]});if(t>A('z6')+1.5)pop(t,A('z6')+1.5,1450,560,()=>{for(let i=0;i<2;i++)at(i*30,i*30,1,-.1+i*.12,()=>Lb.bill('$1',1.1))});eliH(t,'DAY 19','$900')});
add('z7',(t,u)=>{const v=ez((t-A('z7')-.6)/1.1);cam(960,540,1.04+u*.04);fill(G(0,1080,'#6a7a6e','#4a5a52'));x0('#5b4a3a',-600,860,3200,900);for(let i=0;i<7;i++)at(300+i*32,560-i*6,1,-.06+i*.02,()=>R(-120,-150,250,440,4,'#f4ead0',7));at(mix(1500,700,v),mix(300,560,v),.62,mix(.3,.04,v),()=>envelope('Frank Brooks',1));if(v<1){hand(mix(1500,700,v)+160,mix(300,560,v)+110,76,C.eli.skin);L([[2000,900],[1850,700],[mix(1500,700,v)+190,mix(300,560,v)+140]],120,'#2f6fd0')}const bx=mix(1300,620,ez((t-A('z7')-1.9)/.7));R(bx,240,520,640,10,'#f3b526',13);R(bx+40,300,440,170,14,'#c8321f',9);T('OATIES',bx+260,390,92,'#fff',{st:0});E(bx+260,670,150,90,'#fff',10);for(let i=0;i<5;i++)E(bx+180+i*40,650+(i%2)*24,20,20,0,9,'#c98a4a')});
add('z8',(t,u)=>{cam(960,540,1.06+u*.05);kitchen(t,.45);D.who('eli',960,480,1.75,{...EB,mood:'sad',t,look:[0,u>1?0:.5]})});

// ===== day 20 =====
const G2=t=>{gym(t,{night:1,nobench:1,dk:.18});L([[1180,-300],[1180,860]],22,'#e3c78f',8)};
add('q1',(t,u)=>{cam(960,540,1.0+u*.03);gymFront(t,{night:1});full('eli',300+u*150,1010,.8,{...EB,mood:'sad',t,walk:t*5,stride:70,look:[.7,.2],arms:AC.REST,aw:72});screen(()=>{R(1530,44,340,110,22,'#2b2438',10);T('5:00',1700,102,86,'#ff4a3c',{st:0})});dayCard(t,A('q1'),'DAY 20')});
const ropeW=(t,o={})=>{G2(t);const x=X();pulley(1180,-40,60);L([[1180,-60],[735,560]],18,'#e3c78f',7);full('walt',560,1010,1,{mood:o.m||'flat',t,look:[.8,0],arms:[[-190,330,150,165],[240,330,170,235]],aw:80,open:say('walt',t)});};
add('q2',(t,u)=>{cam(960,540,1.0+u*.03);ropeW(t);full('eli',1420,1010,.92,{...EB,mood:'worry',t,look:[-.7,-.2],arms:AC.REST,aw:72})});
add('q3',talk(t=>G2(t),'walt','cool',{s:1.65,look:[.5,0],f:'ots',w:'eli',g:'palm'}));
add('q4',(t,u)=>{const s=A('q4')+1.1;if(t<s){cam(960,540,1.05+u*.05);G2(t);D.who('eli',820,480,1.65,{...EB,mood:'worry',t,look:[.8,-.4]})}else{cam(960,540,1.05+(t-s)*.08);fill(G(0,1080,'#3a2c40','#241a30'));L([[-200,300],[2100,760]],70,'#e3c78f',13);for(let i=0;i<20;i++)L([[i*120-160,290+i*24],[i*120-110,350+i*24]],8,'#b8975a',0);L([[200,1400],[420,1000],[760,520]],190,'#8b91a0');L([[1800,1400],[1560,1100],[1220,620]],190,'#8b91a0');hand(770,500,150,C.walt.skin);hand(1210,590,150,C.walt.skin)}});
add('q5',(t,u)=>{rep(t,2,0,1.15+u*.1,680);fill(`rgba(10,5,30,${.45-min(.3,u*.15)})`)});
add('q6',(t,u)=>{rep(t,2,cl((t-A('q6')-.8)/1.1),1.65+u*.06,900,850)});
addAt(B('q6')+.7,'q6',(t,u)=>{cam(960,540,1.15+u*.08);G2(t);D.who('eli',820,480,1.85,{...EB,mood:'shock',t:1,look:[-.7,0]})});
add('q7',talk(t=>G2(t),'walt','flat',{s:1.75,look:[.4,0],z:.05}));
add('q8',(t,u)=>{cam(960,540,1.12+u*.07);gym(t,{night:1,dk:.4,nobench:1});one('walt',960,470,1.95,t,{mood:'flat',look:[.2,0]});L([[1700,-100],[1500,700],[1380,1200]],40,'#e3c78f',11)});
addAt(B('q8')+.9,'q8',(t,u)=>{cam(960,540,1.25+u*.09);gym(t,{night:1,dk:.35,nobench:1});D.who('eli',960,480,1.9,{...EB,mood:'worry',t,look:[mix(.5,0,ez((u-.6)/.3)),0]})});
const BL=B('q8')+2.35;addAt(BL,'q8',()=>fill('#0a0514'));
const next=()=>screen(()=>{R(48,44,420,90,18,INK,0);T('NEXT TIME',258,92,58,'#ffe21f',{st:0})});
add('n1',(t,u)=>{cam(960,540,1.02+u*.03);burst(t,'#1f6f5a','#268068',960,560);for(const [a,r,f] of[[330,-.1,()=>{R(-130,-190,260,380,20,'#8f97a8',11);R(-150,-220,300,46,14,'#5b6377',9);for(const k of[-60,0,60])L([[k,-130],[k,150]],10,'#5b6377',0)}],[1590,.1,()=>{R(-150,-110,300,220,20,'#8a5230',11);R(-120,-80,190,160,20,'#8fc9de',9);E(110,-50,18,18,'#ffd54a',6);L([[-40,-110],[-90,-210]],9,INK,0);L([[40,-110],[90,-210]],9,INK,0)}]])at(a,700,1,r+sin(t*2)*.03,f);D.who('eli',960,520,1.35,{...EB,mood:'cool',t,look:[0,0]});if(t>A('n1')+2.2)big('$10,000',t,A('n1')+2.2,960,950,190);next()},.3);
add('n2',(t,u)=>{const E0=B('n2')+.9;if(t<E0){cam(960,540,1.03+u*.04);fill(G(0,1080,'#1b1240','#6a2a5c'));D.who('voss',820,470,1.6,{mood:'smug',t,look:[.3,.2]});L([[1900,1200],[1700,900],[1450,740]],130,'#f3e6c8');at(1400,700,1,.08,()=>{R(-190,-120,380,240,14,'#fff',11);T('VOSS',0,-30,96,'#d99a1e',{st:0});T('YOU’RE HIRED?',0,60,40,INK,{st:0})});hand(1530,800,64,C.voss.skin);next()}
 else{const w=t-E0;burst(t,'#1b1240','#261a54',960,420);cam(960,540,1);T('TO BE CONTINUED',960,150,130,'#ffe21f');D.who('eli',960,560,1.25,{...EB,mood:'cool',t});D.who('junie',250,980,.5,{mood:'flat',t});for(const [a,s] of[[330,'NEXT EPISODE'],[1590,'EPISODE 1']]){R(a-280,390,560,320,18,'rgba(255,255,255,.08)',10,'#ffe21f');T(s,a,770,44,'#fff')}if(w<.3)fill(`rgba(10,5,20,${1-w/.3})`);const f=ez((t-cues.total+.6)/.5);if(f)fill(`rgba(10,5,20,${f})`)}});

const ST=N.map(s=>s[0]);ST.forEach((s,i)=>{if(i&&s<=ST[i-1])throw Error('shot order '+i+' '+s)});
function frame(c,t){Lb.setX(c);c.save();let i=0;while(i+1<ST.length&&t>=ST[i+1])i++;N[i][1](t,t-ST[i]);c.restore();c.globalAlpha=1;c.filter='none';c.save();vig(.42);c.restore()}
module.exports={frame,ST,total:cues.total,createCanvas:D.createCanvas,Q,EV:{TI,RIP,PU,BL}};
