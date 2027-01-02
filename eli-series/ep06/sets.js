// New sets and props for episode 6
const Lb=require('../ep02/lib.js'),{D,AC,cl,ez,back,mix,rnd,cam,G,RG,fill,pop,screen,X,x0,brick}=Lb,{INK,P,E,R,L,T,at,full,hand,C}=D;const {sin,cos,PI,min,max,abs,floor}=Math;
const clip=(f,g)=>{const x=X();x.save();x.beginPath();f(x);x.clip();g();x.restore()};
const OR='#ea5f2a',YE='#ffc62b';
// ---- the school bus, wheels on y 0, facing right, about 1330 long. o.name 1 = new name, o.dr() driver, o.go rolling, o.sp wheel angle, o.load seats on board, o.flat
function bus(t,o={}){const b=o.go?abs(sin(t*9))*6:0,f=o.flat?22:0;at(0,-b+f,1,o.r||0,()=>{
 P('M-640,-60 V-430 Q-640,-500 -560,-500 H400 Q460,-500 470,-440 L490,-280 H600 Q690,-276 696,-190 V-60Z',YE,14);x0('#f0ad14',-632,-118,1320,52);L([[-636,-236],[694,-236]],10,INK,0);L([[-636,-190],[694,-190]],7,INK,0);
 for(let i=0;i<7;i++){R(-600+i*130,-440,112,140,10,'#bfe9ff',10);if(o.load>i)clip(q=>q.rect(-596+i*130,-436,104,132),()=>{for(const k of[0,1])R(-590+i*130+k*48,-400+k*16,50,140,14,'#b5314a',7)})}
 P('M330,-440 H408 Q420,-440 424,-420 L440,-280 H330Z','#bfe9ff',10);if(o.dr)clip(q=>{q.moveTo(332,-438);q.lineTo(408,-438);q.lineTo(438,-284);q.lineTo(332,-284)},o.dr);
 if(o.name){R(-560,-232,860,128,10,OR,11);T('NOBODY’S MOVERS',-130,-166,74,'#fff',{st:0})}else T('SCHOOL BUS',-130,-172,76,INK,{st:0});
 R(-40,-528,90,30,8,'#e34b5f',8);R(-560,-528,90,30,8,'#e34b5f',8);R(660,-230,44,44,12,'#fff3a8',8);R(676,-96,44,40,8,'#59606f',9);R(-660,-96,44,40,8,'#59606f',9);
 if(!o.nost)at(470,-330,1,0,()=>{P('M-16,-40 H16 L40,-16 V16 L16,40 H-16 L-40,16 V-16Z','#d8352a',8);T('STOP',0,2,24,'#fff',{st:0})})});
 for(const a of[-420,460]){if(o.flat){E(a,-32,84,50,'#2b2438',12);E(a,-44,32,32,'#cfcfe0',8)}else{E(a,-60,78,78,'#2b2438',13);E(a,-60,34,34,'#cfcfe0',8);const q=o.go?t*9:o.sp||0;L([[a-cos(q)*26,-60-sin(q)*26],[a+cos(q)*26,-60+sin(q)*26]],7,INK,0)}}}
// inside, seen from the front: the driver sits in the middle, seats behind
function busIn(t,o={}){const off=(t*(o.sp||0))%700;fill(G(0,1080,'#f3dd9a','#cfae5c'));for(let i=0;i<4;i++){const a=i*520-40;R(a,110,440,360,24,'#a9dcf2',13);clip(q=>q.roundRect(a,110,440,360,24),()=>{for(let k=-1;k<4;k++){const c=a+k*350-off*.5+(i%2)*90;E(c,430,120,110,'#7fbf66',0);E(c+170,460,110,90,'#6fae5a',0)}});R(a,110,440,360,24,0,13);L([[a,300],[a+440,300]],9,INK,0)}
 R(-200,20,2400,54,10,'#e8e8ef',9);for(let i=0;i<5;i++){const a=60+i*450;if(i===2&&!o.mid)continue;R(a-130,560,260,420,40,'#3f8f6a',12);L([[a-90,600],[a-90,900]],8,'#2c6b4e',0)}x0('#6b7080',-600,960,3200,600)}
const wheel=(a,b,r=0)=>at(a,b,1,r,()=>{E(0,0,250,90,0,40);E(0,0,250,90,0,22,'#3b4254');L([[-236,0],[236,0]],22,'#3b4254',7);E(0,0,60,30,'#59647d',9)});
// ---- the grand piano from the side, about 620 wide, standing on y 0
function piano(o={}){const c='#2a2433',h='#4b4358';for(const a of[-250,-40,230]){P(`M${a-22},-150 H${a+22} L${a+12},-20 H${a-12}Z`,c,9);E(a,-14,16,16,'#d9a53a',6)}
 if(o.lid){P('M-180,-290 L250,-560 Q330,-520 300,-290Z',h,12);L([[190,-290],[214,-500]],9,'#d9a53a',5)}
 P('M-310,-160 V-236 H-190 V-300 H230 Q330,-300 330,-220 V-170 Q330,-140 290,-140 H-290 Q-310,-140 -310,-160Z',c,13);R(-306,-250,120,26,4,'#fff',8);for(let i=0;i<6;i++)x0(INK,-294+i*18,-248,8,14);L([[-170,-270],[210,-270]],9,h,0);T('GRAND',40,-214,48,'#d9a53a',{st:0});L([[250,-190],[250,-250]],8,'rgba(255,255,255,.3)',0)}
const sling=()=>{L([[-190,-140],[0,-470]],15,'#e3c78f',6);L([[210,-140],[0,-470]],15,'#e3c78f',6);L([[-190,-320],[-190,-136],[210,-136],[210,-320]].slice(0,2),15,'#e3c78f',6);L([[210,-320],[210,-136]],15,'#e3c78f',6);E(0,-478,24,24,'#c9cfd8',9)};
// keyboard from above with two hands. k: which keys are down
function keys(t,skin,go=1){fill(G(0,1080,'#2a2433','#17111f'));x0('#3b3346',-600,0,3200,250);T('THE GRAND',960,140,88,'#d9a53a',{st:0});const pat=[3,5,4,6,2,5,3,4],b=floor(t*3.2),a1=pat[b%8],a2=(pat[(b>>1)%8]+6);const dn=i=>go&&(i===a1-1||i===a2||i===a2-2);
 for(let i=-2;i<17;i++)R(i*140-60,260+(dn(i)?16:0),136,620,10,dn(i)?'#ffeec2':'#fffdf4',9);for(let i=-2;i<17;i++)if(![2,6].includes(((i%7)+7)%7))R(i*140+40,260,80,380,8,INK,8);
 for(const [k,s] of[[a1,-1],[a2,1]]){const px=min(1700,k*140+(s<0?-60:10)),y=720+(go?abs(sin(t*3.2*PI))*-36:0);L([[px+s*120,1300],[px+s*30,y+170]],190,OR,13);at(px,y,1,s*.06,()=>{for(let i=0;i<5;i++)L([[-90+i*46,60],[-112+i*56,i===0||i===4?-60:-120]],44,skin,9);R(-122,20,246,170,70,skin,11)})}}
// ---- the theater from the street. ground y 900, the big window is on the fourth floor. Crew stands at x 1750..3200
const WX=960,WT=-640,PY=-800,HK=1560,RY=712;
function sky(o){if(o.dawn){fill(G(-900,900,'#7a86c8','#ffc48a'),-2000,-2600,8000,3600);E(2600,700,170,170,'#ffe9a0',0);fill(RG(2600,700,900,'rgba(255,230,150,.5)','rgba(255,230,150,0)'),-2000,-2600,8000,3600)}else{fill(G(-1200,900,'#0e1334','#3f3a78'),-2000,-2600,8000,3600);for(let i=0;i<90;i++)E(rnd(i)*5600-1500,rnd(i+50)*1900-1700,4,4,'#fff',0);E(2450,-620,110,110,'#fff3c4',0)}
 for(let i=0;i<16;i++){const a=-1500+i*340,h=380+rnd(i+4)*620;if(a>-60&&a<1400)continue;x0(o.dawn?'#8f7fae':'#1a2150',a,900-h,300,h);for(let k=0;k<12;k++)if(rnd(i*13+k)>.55)x0(o.dawn?'#c9a8b8':'#ffdf7a',a+40+(k%3)*80,940-h+floor(k/3)*100,44,52)}}
function thea(t,o={}){sky(o);const c=o.dawn?'#a85a52':'#6a3648',d=o.dawn?'#8a443f':'#532a3c';
 R(300,-980,1180,1880,4,c,14);for(let b=0;b<30;b++)x0('rgba(20,0,20,.13)',308,-970+b*62,1164,5);P('M260,-980 L890,-1180 L1520,-980Z',d,14);R(250,-1000,1280,56,4,'#d9b98a',11);for(const a of[310,1400])R(a,-944,70,1840,0,d,9);
 for(let f=0;f<4;f++)for(const a of[430,1210]){const y=-620+f*290;R(a,y,140,200,70,o.dawn?'#5a4a6a':'#2a2044',10,'#d9b98a');L([[a+70,y+6],[a+70,y+196]],7,'#d9b98a',0)}
 R(640,WT,640,330,6,'#1d1428',16,'#d9b98a');if(o.in)clip(q=>q.rect(650,WT+8,620,316),o.in);if(o.cur!==0)for(const s of[-1,1])P(`M${WX+s*312},${WT+10} C${WX+s*200},${WT+110} ${WX+s*290},${WT+200} ${WX+s*262},${WT+322} H${WX+s*312}Z`,'#a3283f',8);
 for(const a of[660,900,1140])R(a,-240,120,240,10,o.dawn?'#5a4a6a':'#2a2044',10,'#d9b98a');
 // beam with the big wheel
 if(o.beam!==0){R(WX-40,-900,80,60,4,'#59647d',10);L([[WX,-860],[WX,PY]],22,'#59647d',8)}
 R(430,240,1060,250,20,'#33202e',14);R(460,268,1000,194,10,'#fff3d0',10);T('THE GRAND',960,336,120,'#c8321f',{st:0});T(o.sub||'LAST SHOW: 9 YEARS AGO',960,424,46,INK,{st:0});for(let i=0;i<17;i++)E(470+i*61,254,9,9,(!o.dawn&&!o.off&&(i+floor(t*4))%3===0)?'#ffe9a0':'#8a6a4a',0);
 for(const a of[600,820,1040])R(a,560,180,340,4,'#4a2a3a',11,'#d9b98a');
 x0(o.dawn?'#8a8698':'#2b2f50',-2000,900,8000,1400);x0(o.dawn?'#aaa4b2':'#3f4570',-2000,900,8000,16);for(let i=0;i<14;i++)x0(o.dawn?'#d9cba8':'#5a5f8c',-1800+i*420,1060,210,16)}
// rope over the wheel. y: bottom of the piano; o.r swing; x end of the rope
function rig(t,y,o={}){const r=o.sw||0;if(o.ball!==0){}L([[WX+34,PY],[HK,RY]],14,'#e3c78f',6);L([[HK,RY],[o.end||3300,RY+(o.sag||0)]],14,'#e3c78f',6);R(HK-30,RY+20,60,190,6,'#59647d',10);R(HK-70,870,140,34,6,'#3b4254',9);E(HK,RY,34,34,'#c8963c',9);
 L([[WX,PY],[WX,y-470*.8]],14,'#e3c78f',6);at(WX,PY,1.2,0,()=>{const q=o.spin||0;E(0,0,60,60,'#c8963c',9);E(0,0,40,40,'#a5732a',7);for(let i=0;i<4;i++){const a=q+i*PI/2;L([[0,0],[cos(a)*36,sin(a)*36]],7,INK,0)}E(0,0,12,12,'#e8ecf3',6)});
 if(o.p!==0)at(WX,y-380,.8,r,()=>at(0,478,1,0,()=>{piano();sling()}))}
// crane with the wrecking ball
const crane=(t,a,sw=.05)=>{at(a,900,1,0,()=>{R(-190,-60,380,60,26,'#3b4254',12);for(let i=0;i<4;i++)E(-130+i*88,-30,24,24,'#8f97a8',7);R(-130,-260,280,200,12,'#ffb52e',13);R(-110,-236,120,110,6,'#bfe9ff',9);L([[90,-230],[-330,-1180]],44,'#ffb52e',12);at(-330,-1180,1,sin(t*1.3)*sw,()=>{L([[0,0],[0,640]],12,'#59606f',6);E(0,740,120,120,'#3b4254',14);P('M-70,690 Q-40,650 10,646',0,14,'#7a8298')})})};
// ---- inside the theater: curtain, stage and rows of red seats. o.n rows
function house6(t,o={}){fill(G(0,1080,'#5a1e34','#2c0f20'));R(330,40,1260,640,10,'#d9a53a',14);R(366,76,1188,600,4,'#3a1630',9);for(let i=0;i<12;i++){const s=i<6?-1:1,k=i<6?i:11-i;P(`M${960+s*(594-k*(o.open?34:99))},80 q${s*-40},300 ${s*6},590 H${960+s*(594-(k+1)*(o.open?34:99))} q${s*-30},-300 0,-590Z`,i%2?'#b5314a':'#9a2740',7)}
 R(290,670,1340,60,6,'#8a5230',12);if(!o.dk)fill(RG(960,420,760,'rgba(255,226,150,.36)','rgba(255,226,150,0)'));if(o.stage)o.stage();
 const n=o.n===undefined?3:o.n;for(let b=0;b<n;b++){const y=790+b*110,s=1+b*.18;for(let i=-6;i<7;i++){const a=960+i*150*s+(b%2)*60;R(a-62*s,y,124*s,190*s,26,b%2?'#c23a55':'#a82f48',10);if(b===n-1&&o.who&&i===0)o.who(a,y)}}}
const seat=(a,b,s=1,r=0)=>at(a,b,s,r,()=>{R(-58,-190,116,150,26,'#c23a55',10);R(-66,-60,132,50,16,'#a82f48',10);L([[-70,-110],[-70,0]],14,'#d9a53a',6);L([[70,-110],[70,0]],14,'#d9a53a',6)});
const horse=(brk=0)=>{const c='#8fb6d6';R(-90,-26,180,26,6,'#8a5230',9);for(const a of[-50,-26,30,54])L([[a,-90],[a+(a<0?-6:6),-26]],15,c,7);P('M-70,-80 C-90,-140 -20,-150 20,-140 L50,-220 L92,-200 L96,-176 L70,-166 C66,-120 70,-90 60,-76Z',c,10);P('M50,-220 C30,-200 20,-170 16,-140',0,16,'#3f5f8a');P('M-72,-120 C-110,-110 -104,-60 -96,-50',0,14,'#3f5f8a');E(72,-196,5,5,INK,0);if(brk)at(0,0,1,0,()=>L([[-10,-160],[10,-120],[-12,-96]],8,'#fff',0))};
// knot: v 0 = tight, 1 = open
function knot(t,v){const c='#e3c78f';const d=v*260;L([[-1000,0],[-150-d,0]],70,c,12);L([[150+d,0],[1100,0]],70,c,12);if(v<1){const k=1-v;at(0,0,k*.5+.5,v*1.2,()=>{P('M-170,0 C-120,-170 90,-170 90,0 C90,150 -90,150 -100,10',0,92,INK);P('M-170,0 C-120,-170 90,-170 90,0 C90,150 -90,150 -100,10',0,70,c);P('M170,0 C120,170 -90,170 -60,-10 C-40,-120 90,-120 100,-10',0,92,INK);P('M170,0 C120,170 -90,170 -60,-10 C-40,-120 90,-120 100,-10',0,70,c)})}
 for(let i=0;i<14;i++)for(const s of[-1,1])L([[s*(190+d+i*60),-26],[s*(214+d+i*60),26]],7,'#b8975a',0)}
// one rope end: fr 1 = frayed like hair, 0 = clean
const ropeEnd=(a,b,fr,s=1)=>at(a,b,s,0,()=>{const c='#e3c78f';L([[0,620],[0,0]],110,c,13);for(let i=0;i<8;i++)L([[-46,40+i*70],[46,76+i*70]],9,'#b8975a',0);if(fr)for(let i=-5;i<6;i++)L([[i*9,10],[i*18,-70],[i*34,-120-rnd(i+9)*70]],12,c,5);else{R(-58,-26,116,44,12,'#f3dfb0',11);R(-60,30,120,34,8,'#c8321f',8)}});
// sheet with the jobs, on the refrigerator
const jobs=(t)=>{fill(G(0,1080,'#d9f3e6','#93c9b4'));L([[-100,930],[2100,930]],13,INK,0);at(960,520,1,-.02,()=>{R(-380,-430,760,860,8,'#fffbea',13);E(0,-410,34,34,'#e34b5f',9);T('JOBS',0,-310,120,'#c8321f',{st:0});[['MON  SOFA, 3RD FL','done'],['TUE  MRS. LANE','x'],['WED  TWO BEDS','done'],['THU  PIANO LAMP','x'],['FRI  4 WARDROBES','']].forEach(([s,k],i)=>{T(s,-320,-180+i*120,56,'#2a2f5e',{st:0,al:'left',b:1});if(k==='x'){L([[-330,-180+i*120],[330,-176+i*120]],12,'#c8321f',0)}})});at(1560,300,1,.1,()=>{R(-120,-120,240,220,4,'#fff',9);E(0,-16,50,50,'#ffd54a',8);for(let i=0;i<8;i++){const a=i*PI/4;L([[cos(a)*66,-16+sin(a)*66],[cos(a)*86,-16+sin(a)*86]],8,'#ffb01f',0)}})};
const hookKey=(a,b,s=1,r=0)=>at(a,b,s,r,()=>{Lb.key(0,0,1);L([[-44,-110],[-90,-60]],9,'#c8321f',4);R(-170,-70,110,70,8,'#c8321f',9);T('BUS',-115,-34,40,'#fff',{st:0})});
const pickle=()=>{P('M-150,20 C-170,-50 -60,-70 30,-60 C130,-60 180,-20 150,30 C120,70 -130,80 -150,20Z','#7fae3f',12);for(let i=0;i<7;i++)E(-100+i*36,-10+(i%2)*26,8,8,'#5f8a2a',0)};
const pencil=()=>{};
module.exports={WT,OR,YE,bus,busIn,wheel,piano,sling,keys,WX,PY,HK,RY,sky,thea,rig,crane,house6,seat,horse,knot,ropeEnd,jobs,hookKey,pickle};
