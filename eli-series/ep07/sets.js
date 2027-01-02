// New sets and props for episode 7
const Lb=require('../ep02/lib.js'),Y=require('../ep06/sets.js'),S=require('../ep03/sets.js'),{D,AC,cl,ez,back,mix,rnd,cam,G,RG,fill,pop,screen,X,x0,brick,say}=Lb,{INK,P,E,R,L,T,at,full,hand,C}=D;const {sin,cos,PI,min,max,abs,floor}=Math;
const clip=(f,g)=>{const x=X();x.save();x.beginPath();f(x);x.clip();g();x.restore()};
const OR='#ea5f2a',YE='#ffc62b',SIX=['ruth','mov1','gus','bo','mov2','nico'],NM=['RUTH','DALE','GUS','BO','TINY','NICO'];
// ---- the wall with six pictures and red string. o.x: crossed out, o.q: question marks, o.hot: one picture outlined
const WP=[[420,270],[960,230],[1500,270],[420,760],[960,800],[1500,760]];
function wall(t,o={}){fill(G(0,1080,'#8fa6c8','#6d86ac'));R(90,50,1740,980,14,'#8a5a34',18);R(122,82,1676,916,4,'#d9b07a',8);for(let i=0;i<60;i++)E(140+rnd(i)*1640,100+rnd(i+90)*880,5,4,'rgba(120,70,30,.28)',0);
 for(let i=0;i<5;i++)at(300+i*330,520+(i%2)*26,1,(rnd(i)-.5)*.3,()=>{R(-60,-44,120,84,3,i%2?'#fffbea':'#ffe98a',6);for(let k=0;k<3;k++)x0('#8a87a8',-42,-24+k*20,i%2?84:60,8)});
 WP.forEach(([a,b],i)=>at(a,b,1,(rnd(i+3)-.5)*.1,()=>{R(-150,-165,300,330,4,'#fff',11);R(-130,-145,260,240,2,['#7fc4dd','#e9b06a','#9a9ad0','#7cc79a','#e58a9a','#b79ad8'][i],7);clip(q=>q.rect(-126,-141,252,232),()=>D.who(SIX[i],0,0,.62,{mood:(o.m||['flat','worry','angry','flat','happy','cool'])[i],t:t+i}));T(NM[i],0,128,46,INK,{st:0});E(0,-160,15,15,'#e34b5f',6);
  if(o.x>i){L([[-130,-140],[130,90]],20,'#c8321f',0);L([[130,-140],[-130,90]],20,'#c8321f',0)}if(o.hot===i)R(-162,-177,324,354,10,0,16,'#ffe21f')}));
 if(o.str!==0){const s=[0,4,2,3,1,5,0];for(let i=0;i<6;i++){const a=WP[s[i]],b=WP[s[i+1]];L([[a[0],a[1]-160],[b[0],b[1]-160]],7,'#d8261a',0)}}}
// ---- swimming pool
const wing=(a,b,r,s=1)=>at(a,b,s,r,()=>{R(-46,-40,92,80,34,'#ff8a1e',10);L([[-26,-18],[-26,10]],8,'#ffd0a0',0);T('1',12,2,40,'#fff',{st:0})});
function pool(t,o={}){fill(G(0,620,'#d8f1f4','#a8d6e0'));for(let i=0;i<24;i++)x0('rgba(255,255,255,.35)',i*96-200,-200,5,900);for(let i=0;i<9;i++)x0('rgba(255,255,255,.35)',-300,i*80,2600,5);for(let i=0;i<4;i++)R(120+i*460,60,330,210,8,'#bfe9ff',11);R(700,300,520,90,10,'#fff',10);T('NO RUNNING',960,347,58,'#c8321f',{st:0});
 x0('#eef4f2',-600,560,3200,60);x0('#c9dad8',-600,604,3200,18);fill(G(620,1080,'#4fc0dd','#1f86b8'),-600,620,3200,1400);for(let i=0;i<5;i++){const c=['#e34b5f','#fff'];for(let k=0;k<26;k++)if(i<2)E(k*84-60,690+i*330+sin(t*2+k)*5,38,13,c[k%2],5)}for(let i=0;i<20;i++){const a=(rnd(i)*2200+t*20)%2200-150,b=660+rnd(i+30)*420;L([[a,b],[a+70,b-5],[a+130,b]],8,'rgba(255,255,255,.45)',0)}if(o.f)o.f();}
// Ruth in the water, water line at y
function swim(t,px,y,s,o={}){const b=sin(t*2.6)*10;clip(q=>q.rect(-600,-600,3200,600+y+14),()=>{at(px,y-150*s+b,s,sin(t*2.6)*.03,()=>{for(const d of[-1,1]){const q=sin(t*5+d)*34;L([[d*120,150],[d*250,80+q],[d*350,40+q*1.4]],56,C.ruth.skin,10);wing(d*212,102+q*.7,d*-.5,1.15);hand(d*352,40+q*1.4,36,C.ruth.skin)}D.who('ruth',0,0,1,{mood:o.m||'strain',t,look:o.look||[0,-.1],open:o.mute?0:say('ruth',t)})})});
 for(let i=0;i<3;i++)E(px,y+12+i*16,(330+i*70+sin(t*3+i)*16)*s,(20+i*8)*s,0,7,`rgba(255,255,255,${.75-i*.2})`)}
// ---- sunset beach. water line y 760
function beach(t,o={}){const n=o.n;fill(n?G(0,560,'#10163c','#3f3f80'):G(0,560,'#f0688a','#ffd98a'));if(!n){fill(RG(o.sx||1400,500,900,'rgba(255,240,170,.75)','rgba(255,240,170,0)'));E(o.sx||1400,500,130,130,'#fff3b8',0)}else for(let i=0;i<50;i++)E(rnd(i)*1920,rnd(i+50)*480,4,4,'#fff',0);
 for(let i=0;i<4;i++){const a=((i*620+t*9)%2700)-300;for(const [p,q,r]of[[0,0,70],[100,-24,90],[200,0,64]])E(a+p,150+(i%2)*120+q,r,r*.42,n?'rgba(90,90,150,.4)':'rgba(255,200,190,.55)',0)}
 fill(G(540,800,n?'#1c2a63':'#d8708a',n?'#2f4a88':'#3f9fc0'),-600,545,3200,900);for(let i=0;i<26;i++){const a=(rnd(i)*2400+t*(14+rnd(i+5)*20))%2400-200,b=565+rnd(i+30)*190,w=50+b*.12-50;L([[a,b],[a+w,b]],6,n?'rgba(160,180,255,.35)':'rgba(255,240,200,.6)',0)}
 const w=(o.w||770)+sin(t*.9)*14,pts=[];for(let i=0;i<=16;i++)pts.push([-400+i*170,w+sin(t*1.2+i*.9)*13]);const d='M'+pts.map(p=>p.join(',')).join(' L');P(d+' L2600,2200 L-600,2200Z',n?'#8a7a78':'#f2d296',0);P(d+` L2600,${w+60} L-600,${w+60}Z`,n?'rgba(70,60,80,.5)':'rgba(190,140,80,.35)',0);L(pts,17,'#fff',0);for(let i=0;i<22;i++)E(rnd(i+7)*1920,890+rnd(i+70)*260,7,4,'rgba(150,100,50,.35)',0)}
// ---- bus-shaped cake, standing on y 0, about 900 wide
const candle=(a,b,t,i=0)=>{R(a-9,b-76,18,76,4,i%2?'#8fd0ea':'#ff9ab8',6);P(`M${a},${b-122+sin(t*11+i)*5} q20,26 0,42 q-20,-16 0,-42Z`,'#ffb52e',6)};
function cakeB(t,o={}){E(0,0,560,60,'#fff',12);P('M-440,-20 V-250 Q-440,-310 -380,-310 H260 Q310,-310 320,-262 L340,-180 H400 Q450,-176 450,-120 V-20Z','#ffd23a',13);for(let i=0;i<5;i++)R(-410+i*130,-270,104,74,10,'#fffbea',8);R(246,-270,62,80,8,'#bfe9ff',8);P('M-440,-130 q36,46 74,0 q36,46 74,0 q36,46 74,0 q36,46 74,0 q36,46 74,0 q36,46 74,0 q36,46 74,0 q36,46 74,0 q36,46 74,0 q36,46 74,0 q36,46 74,0 q36,46 74,0 V-166 H-440Z','#ff9ab8',8);
 for(const a of[-290,290]){if(o.cut&&a>0)continue;E(a,-34,74,74,'#5b3322',12);E(a,-34,30,30,'#fff',8)}if(o.fl!==0)for(let i=0;i<6;i++)candle(-360+i*116,-308,t,i)}
// one slice with the wheel on it
const slice=(s=1)=>at(0,0,s,0,()=>{E(0,92,230,40,'#fff',11);P('M-160,84 V-90 H150 V84Z','#ffd23a',12);x0('#fff3cc',-152,-14,294,24);P('M-166,-90 H156 V-50 q-27,40 -54,0 q-27,40 -54,0 q-27,40 -54,0 q-27,40 -54,0 q-27,40 -54,0 q-27,40 -52,0Z','#ff9ab8',9);E(-6,24,62,62,'#5b3322',11);E(-6,24,25,25,'#fff',7)});
// writing on the cake from above. v: how many names are shown
function cakeTop(t,v=6){fill(G(0,1080,'#c98a4a','#a86f36'));E(960,560,900,500,'#fff',14);R(330,230,1260,660,90,'#ffd23a',16);R(380,280,1160,560,70,0,16,'#ff9ab8');T('HAPPY BIRTHDAY',960,390,112,'#c8321f',{st:0});T('BOSS',960,520,140,'#c8321f',{st:0});const z=[58,58,58,58,34,58],p=[[560,660],[960,660],[1360,660],[560,770],[960,772],[1360,770]];NM.forEach((n,i)=>{if(i<v)T(n,...p[i],z[i],'#5b3322',{st:0,b:1})})}
// ---- the gym with lamps, flags and balloons
function party(t,o={}){Lb.gym(t,{night:1,nobench:1});fill(RG(960,420,1000,'rgba(255,220,130,.45)','rgba(255,220,130,0)'));for(let r=0;r<2;r++){const q=i=>[i*160-60,40+r*36+sin(i*1.1+r)*30+60];const pt=[];for(let i=0;i<14;i++)pt.push(q(i));L(pt,6,'#fff',0);for(let i=0;i<14;i++){const [a,b]=q(i);P(`M${a-34},${b} H${a+34} L${a},${b+70}Z`,['#e34b5f','#2fa7e0','#ffe21f','#6fbf4a'][(i+r)%4],7)}}
 if(o.bal!==0)[[120,330],[250,240],[1690,250],[1810,350]].forEach(([a,b],i)=>at(a+sin(t*1.2+i)*10,b+sin(t*1.6+i)*14,1,0,()=>{L([[0,80],[10,260]],5,'#fff',0);E(0,0,66,80,['#e34b5f','#ffe21f','#2fa7e0','#ea5f2a'][i],10);L([[-26,-30],[-30,0]],9,'rgba(255,255,255,.7)',0)}))}
// ---- the old safe. o.v door angle 0..1; inside: o.in()
function safe(o={}){const v=o.v||0;R(-260,-290,520,580,20,'#59647d',15);R(-212,-242,424,484,10,v>.05?'#17101f':'#6d7a96',11);for(const a of[-190,190])R(a-40,284,80,30,6,'#3b4254',8);if(v>.05){for(const b of[-60])L([[-206,b+60],[206,b+60]],12,'#59647d',0);if(o.in)o.in();const w=mix(424,70,v);P(`M-212,-242 L${-212-w*.9},${-282} V${290} L-212,242Z`,'#7c89a6',13);const c=-212-w*.45;E(c,0,w*.15+8,70,'#cfd5e2',10);L([[c,-34],[c,34]],10,'#c8321f',5)}
 else{E(20,0,92,92,'#cfd5e2',12);for(let i=0;i<12;i++){const a=i*PI/6;L([[20+cos(a)*68,sin(a)*68],[20+cos(a)*82,sin(a)*82]],6,INK,0)}at(20,0,1,o.d||0,()=>L([[0,0],[0,-58]],13,'#c8321f',5));L([[-130,-70],[-130,70]],26,'#cfd5e2',9)}}
// half a pickle on a plate
const half=()=>{P('M-30,-58 C-110,-64 -160,-40 -152,16 C-146,66 -80,70 -24,66 Q-6,40 -20,22 Q0,0 -18,-20 Q-4,-40 -30,-58Z','#7fae3f',12);P('M-30,-58 Q-4,-40 -18,-20 Q0,0 -20,22 Q-6,40 -24,66 Q14,50 12,0 Q10,-48 -30,-58Z','#cfe39a',8);for(let i=0;i<4;i++)E(-122+i*26,-12+(i%2)*26,7,7,'#5f8a2a',0)};
const pot=(s=1)=>at(0,0,s,0,()=>{for(let i=-2;i<3;i++)P(`M0,-110 Q${i*64},${-220+abs(i)*16} ${i*84},${-270+abs(i)*56} Q${i*30},-200 0,-110Z`,i%2?'#4f9a5e':'#63b374',8);E(-50,-250,20,20,'#ff9ab8',7);E(66,-226,18,18,'#ff9ab8',7);P('M-76,-120 H76 L56,0 H-56Z','#c8643a',11);R(-88,-136,176,34,6,'#d97a4c',9)});
// ---- company paper with seven names. v names shown, o.hot: row with a yellow mark
const SEVEN=['ELI BROOKS','RUTH','DALE','GUS','TINY','BO','NICO'];
function cpaper(v=7,o={}){R(-470,-480,940,960,10,'#fffdf4',15);R(-440,-450,880,900,6,0,6,'#d9a53a');T('NOBODY’S MOVERS',0,-365,72,OR,{st:0});T('OWNERS',0,-270,64,'#2a2f5e',{st:0});if(o.hot!==undefined)R(-330,-226+o.hot*84,660,82,8,'#ffe98a',0);SEVEN.forEach((n,i)=>{if(i<v){T((i+1)+'.',-280,-182+i*84,52,'#8a87a8',{st:0});T(n,40,-182+i*84,62,'#2a2f5e',{st:0})}L([[-300,-144+i*84],[320,-144+i*84]],4,'#c9c6d8',0)})}
// ---- two open burned hands
const burned=(t,k='nico')=>{for(const s of[-1,1])at(960+s*330,640+sin(t*2)*6,1.3,s*.12,()=>{L([[0,620],[0,200]],150,OR,13);L([[0,300],[0,210]],120,C[k].skin,11);L([[s*-112,70],[s*-176,-20],[s*-180,-80]],58,C[k].skin,10);for(let i=0;i<4;i++)L([[-80+i*53,-60],[-88+i*59,-230+abs(i-1.5)*24]],50,C[k].skin,10);R(-122,-86,244,300,66,C[k].skin,12);P('M-120,10 Q0,-34 122,26 L120,86 Q0,30 -118,70Z','#c8503a',0);P('M-112,28 Q0,-10 116,44 L114,66 Q0,16 -110,52Z','#e0876a',0);for(let i=0;i<5;i++)L([[-92+i*44,14+i*3],[-76+i*44,62+i*2]],5,'#8f2f22',0)})};
// ---- envelopes
const env=(a,b,s,r,n,ad)=>at(a,b,s,r,()=>{R(-230,-140,460,280,8,'#fffdf4',12);L([[-222,-132],[0,20],[222,-132]],8,'#c9c2a8',0);if(n)T(n,0,30,70,'#c8321f',{st:0});if(ad)T(ad,0,96,38,'#2a2f5e',{st:0})});
// ---- bush with eyes
const bushF=(t,y=760)=>{for(let i=0;i<12;i++)E(i*190-60,y+110+(i%2)*40+sin(t*1.4+i)*5,180,170,i%2?'#4f9a4e':'#5fae5a',12);x0('#4f9a4e',-600,y+190,3200,900);for(let i=0;i<26;i++)P(`M${i*80-20},${y+140+(i%4)*50} q30,-40 60,0 q-30,16 -60,0Z`,'#7cc46a',0)};
// bicycle under a rider
const bike=(c='#e34b5f',t=0)=>{for(const a of[-110,110]){E(a,0,72,72,0,14,INK);for(let i=0;i<3;i++){const q=t*8+i*PI/3;L([[a-cos(q)*62,-sin(q)*62],[a+cos(q)*62,sin(q)*62]],4,'#8a8f9c',0)}}L([[-110,0],[-30,-100],[80,-100],[0,0],[-110,0]],14,c,6);L([[0,0],[-36,-124]],13,c,6);L([[110,0],[72,-140],[110,-150]],14,c,6);R(-76,-140,76,20,8,INK,0)};
// ---- road with the ice cream truck full of people. o.up: hill
const heads7=(t,o={})=>{clip(q=>q.rect(-344,-394,318,168),()=>{['gus','mov1','ruth'].forEach((k,i)=>D.who(k,-290+i*104,-292,.4,{mood:(o.m||{})[k]||'flat',t:t+i,look:[.2,0],open:say(k,t)}))})};
function road(t,o={}){const sp=o.sp===undefined?420:o.sp,off=t*sp;fill(G(0,800,'#7cc8ec','#fbe9b8'));for(let i=0;i<4;i++){const a=((i*680-off*.05)%2800+2800)%2800-400;for(const [p,q,r]of[[0,0,70],[100,-26,90],[200,0,64]])E(a+p,170+(i%2)*90+q,r,r*.55,'#fff',0)}
 for(let i=0;i<5;i++){const a=((i*760-off*.2)%3800+3800)%3800-700;E(a,860,520,260,i%2?'#8fcf7a':'#7fc26c',0)}x0('#9fd47e',-600,760,3200,200);for(let i=0;i<8;i++){const a=((i*400-off*.7)%3200+3200)%3200-400;L([[a,800],[a,700]],22,'#8a5a34',7);E(a,640,74,84,'#57a35a',9)}x0('#6b7080',-600,860,3200,900);for(let i=0;i<12;i++){const a=((i*320-off)%3840+3840)%3840-500;x0('#f0dfa0',a,985,170,16)}
 if(o.tr!==0)at(o.x||1000,950,o.s||1.15,0,()=>{S.ice(t,{go:sp?1:0,dr:()=>D.who('eli',298,-236,.4,{body:'big',mood:o.em||'flat',t,look:[.5,0]})});heads7(t,o)})}
// bus or ice truck sign in front of it: gas pump
const pump=()=>{R(-90,-360,180,360,14,'#e34b5f',13);R(-62,-320,124,90,8,'#fffbea',9);T('GAS',0,-274,46,INK,{st:0});P('M90,-250 C170,-240 130,-60 176,-60 C214,-60 200,-170 190,-210',0,16,INK);R(-110,-10,220,30,6,'#59606f',9)};
// ---- the second report. v 0..1 typing, hot row
function rep2(v,o={}){R(-440,-500,880,1000,8,'#f4ecd2',15);T('ACCIDENT REPORT',0,-410,74,'#3a3a52',{st:0});T(o.copy?'COPY':'ORIGINAL',0,-325,54,o.copy?'#6a7a9a':'#c8321f',{st:0});const r=o.copy?['ROOF, FIFTH FLOOR','','WALTER HAYES','LET GO OF THE ROPE.']:['ROOF, FIFTH FLOOR','G. VOSS LET GO FIRST.','W. HAYES HELD ALONE.','11 SECONDS.'];r.forEach((s,i)=>{const n=floor(cl(v*4-i)*s.length);if(n)T(s.slice(0,n),0,-200+i*120,i===3&&!o.copy?104:56,i===1?'#c8321f':'#2a2f5e',{st:0})});for(let i=0;i<3;i++)x0('#cbbf9a',-340,300+i*46,[680,620,420][i],13);if(!o.copy)L([[-400,-470],[-330,-400]],6,'#cbbf9a',0)}
// ---- gym after the accident: no light
function darkG(t,o={}){Lb.gym(t,{night:1,nobench:1});fill('rgba(8,8,34,.62)');if(o.lx!==undefined)fill(RG(o.lx,o.ly||620,o.lr||620,'rgba(190,205,255,.34)','rgba(190,205,255,0)'))}
module.exports={SIX,NM,wall,wing,pool,swim,beach,cakeB,slice,cakeTop,party,safe,half,pot,cpaper,burned,env,bushF,bike,road,pump,rep2,darkG,candle};
