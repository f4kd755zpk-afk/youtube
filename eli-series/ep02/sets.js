// New sets and props for episode 2
const Lb=require('./lib.js'),{D,AC,cl,ez,back,mix,rnd,cam,G,RG,fill,pop,screen,X,brick,safe,x0}=Lb,{INK,P,E,R,L,T,at,full,hand,C}=D;const {sin,cos,PI,min,max,abs,floor}=Math;
const F3=-1380,BEAM=-1890,JAM=-1400,EX=1230,SX=750,ES=.5; // world of the Dock Street building: ground is y 0, up is negative
const isBig=b=>['big','iron','rip'].includes(b);
// Eli hanging by both hands from (px,py). p: 0 = arms straight, 1 = chin over the bar
function hang(t,px,py,s,o={}){const p=o.p||0,hy=mix(-330,60,p),ey=mix(-60,250,p),g=o.g===undefined?110:o.g;const w=o.kick===undefined?.35:o.kick;
 full('eli',px,py-hy*s+606*s,s,{body:'big',t,walk:t*(w>.6?9:2.6),stride:110*w,rot:(o.rot||0)+sin(t*1.8)*.02,...o,aw:78,arms:[[-mix(200,280,p),ey,-g,hy],[mix(200,280,p),ey,g,hy+(o.dh||0)]]})}
function pulley(px,py,r,a=0){at(px,py,r/60,0,()=>{E(0,0,60,60,'#c8963c',9);E(0,0,40,40,'#a5732a',7);for(let i=0;i<4;i++){const q=a+i*PI/2;L([[0,0],[cos(q)*36,sin(q)*36]],7,INK,0)}E(0,0,12,12,'#e8ecf3',6)})}
function block(px,py,s,a=0){at(px,py,s,0,()=>{R(-120,-46,240,92,26,'#3f4a5c',10);for(const k of[-60,60])pulley(k,0,38,a*(k<0?1:-1))})}
function hydrant(px,py,s,w=0){at(px,py,s,0,()=>{R(-70,-24,140,30,8,'#a3261c',9);R(-48,-190,96,170,14,'#d8402f',10);P('M-54,-186 C-50,-260 50,-260 54,-186Z','#e85a45',10);E(0,-250,16,14,'#e85a45',8);for(const k of[-1,1])R(k*62-20,-150,40,44,8,'#e85a45',8);E(0,-124,24,24,'#f6b0a4',8);for(let i=0;i<w;i++)L([[-60,-60+i*20],[60,-68+i*20]],15,'#e3c78f',6)})}
const plate=(px,py,s,r=0,n='2')=>at(px,py,s,r,()=>{E(0,0,50,50,'#3b4254',9);E(0,0,33,33,'#4f586e',5);E(0,0,11,11,'#cfd5e2',6)});
// o: hy (Eli's hands), safe {y,out}, p, mood, body, crowd, pr, mov, walk (Eli on the ground at x), rope 0/1, tied
function dock(t,o={}){const x=X(),sunset=o.eve;
 fill(G(-2600,0,sunset?'#5a4a8c':'#5fb0de',sunset?'#ffb070':'#f3e8c4'),-3000,-3600,8000,3700);
 for(let i=0;i<5;i++){const a=((i*900+t*22)%4600)-1400;for(const [p,q,r] of[[0,0,90],[110,-40,120],[240,0,90]])E(a+p,-2250+i*430+q,r,r*.6,'rgba(255,255,255,.75)',0)}
 for(let i=0;i<13;i++){const h=520+rnd(i+3)*900,a=-1700+i*400;if(a>0&&a<1450)continue;x0(sunset?'rgba(70,40,90,.5)':'rgba(70,110,150,.42)',a,-h,330,h);for(let k=0;k<14;k++)if(rnd(i*17+k)>.4)x0('rgba(255,240,180,.4)',a+40+(k%3)*90,-h+60+floor(k/3)*110,44,60)}
 // facade
 x0('#8d5744',300,-2020,1160,2020);x.fillStyle='rgba(40,12,16,.2)';for(let b=0;b<37;b++){x.fillRect(300,-2020+b*55,1160,4);for(let i=0;i<10;i++)x.fillRect(300+i*120+(b&1?60:0),-2020+b*55,4,55)}
 for(let i=0;i<40;i++)x0(rnd(i)>.5?'rgba(255,220,190,.08)':'rgba(20,0,20,.1)',300+floor(rnd(i+9)*9)*120,-2016+floor(rnd(i+50)*36)*55,116,51);
 R(300,-2020,1160,2020,2,0,13);for(const y of[-2060,-1300,-690])R(270,y,1220,44,6,'#c9a878',10);R(250,-2110,1260,60,8,'#d8b98a',11);
 const win=(a,b,w,h,brd)=>{R(a-16,b-16,w+32,h+32,6,'#d8b98a',9);R(a,b,w,h,2,'#4c6c86',8);P(`M${a+14},${b+h*.6} L${a+w*.6},${b+14} H${a+w*.85} L${a+14},${b+h*.85}Z`,'rgba(255,255,255,.18)',0);L([[a+w/2,b],[a+w/2,b+h]],8,'#d8b98a',4);if(brd){at(a+w/2,b+h*.35,1,.12,()=>R(-w*.62,-22,w*1.24,44,4,'#b98a52',8));at(a+w/2,b+h*.7,1,-.1,()=>R(-w*.62,-22,w*1.24,44,4,'#a87a46',8))}};
 for(const a of[380,640,1120])win(a,-1190,200,330,a!==1120);win(380,-560,200,330,1);win(1120,-560,200,330,0);
 R(660,-430,260,430,4,'#4b3a36',11);R(680,-410,108,410,2,'#6b4b3c',7);R(792,-410,108,410,2,'#6b4b3c',7);at(790,-250,1,-.06,()=>{R(-150,-46,300,92,6,'#ffd23a',9);T('DANGER',0,3,60,INK,{st:0})});
 T('DOCK STREET FREIGHT CO.',880,-616,58,'rgba(255,238,205,.75)',{st:0});
 // big window on floor 3 and the small one with the column
 const hole=(a,b,w,h,f)=>{R(a-18,b-18,w+36,h+36,6,'#d8b98a',9);x.save();x.beginPath();x.rect(a,b,w,h);x.clip();fill(G(b,b+h,'#5b4038','#8a5d45'),a,b,w,h);f&&f();x.restore();R(a,b,w,h,2,0,9)};
 const sf=o.safe,sin1=sf&&(sf.out||0)<.5;
 hole(500,-1800,500,420,()=>{if(o.mov)for(const [k,a,m] of[['mov1',600,0],['mov2',900,1]])D.who(k,a,-1560,.52,{mood:o.mov,t:t+m,open:Lb.say(k,t),look:o.movL||[.8,.5]});if(o.pr&&!o.mov)D.who('fore',900,-1580,.5,{mood:o.pr,t,look:[-.7,.6],open:Lb.say('fore',t)});if(sin1)at(SX,sf.y,.62,0,()=>safe(1))});
 hole(1080,-1800,300,360,()=>{x0('#3b4254',1150,-1810,70,400);x0('#59647d',1160,-1810,18,400);if(o.inside)o.inside()});
 R(480,F3,540,30,4,'#e9cfa0',9);R(1060,-1440,340,30,4,'#e9cfa0',9);
 // beam and pulleys
 for(const a of[640,1300])P(`M${a-20},-1960 H${a+20} V${BEAM} H${a-20}Z`,'#59647d',8);R(590,BEAM-26,800,52,4,'#6d7a96',11);L([[600,BEAM-8],[1380,BEAM-8]],7,'#98a5bf',0);
 const ry=sf?sf.y:0;
 if(o.rope!==0){L([[EX,BEAM],[EX,JAM-60]],9,'#cfd5e2',5);L([[SX+70,BEAM+56],[EX-26,JAM-40]],11,'#e3c78f',5)}
 if(sf){const ty=sf.y-215;for(let i=0;i<8;i++){const a=SX-84+i*24;L([[a,BEAM+60],[a,ty]],7,'#e3c78f',4)}
  if(!sin1)at(SX,sf.y,mix(.62,.68,sf.out),sf.sw?sin(t*2.1)*sf.sw:0,()=>{safe(1)});
  L([[SX-118,sf.y-150],[SX,ty],[SX+118,sf.y-150]],10,'#c8321f',5);block(SX,ty,.62,-ry*.03);block(SX,BEAM+62,.72,ry*.03)}
 // street
 x0('#8f97a5',-3000,0,8000,70);x0('#aab2bf',-3000,0,8000,12);x0('#59606f',-3000,70,8000,1800);x0('#7a8291',-3000,66,8000,10);for(let i=0;i<14;i++)x0('#e8d9a0',-2600+i*420,330,210,16);
 hydrant(1800,22,.8,o.tied===2?3:0);
 if(o.zone!==0){for(const a of[420,1080])P(`M${a-34},60 L${a-10},-40 H${a+10} L${a+34},60Z`,'#ff7a2b',8);L([[420,-14],[1080,-14]],16,'#ffd23a',6)}
 // Eli and his rope
 const m=o.mood||'worry',b=o.body||'iron';if(o.hy!==undefined){const hy=o.hy;L([[EX,JAM],[EX,hy]],11,'#e3c78f',5);
  const e=hy+470*1.02;x.strokeStyle=INK;for(const [w,c] of[[17,INK],[9,'#e3c78f']]){x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(EX+10,hy);x.bezierCurveTo(EX+80,hy+300,EX+30+sin(t*4)*50,min(-60,hy+700),EX+130,20);x.stroke()}
  pulley(EX,JAM-22,44,hy*.02);hang(t,EX,hy,ES,{mood:m,body:b,g:o.g||16,dh:40,p:o.p,kick:o.kick,sweat:1,look:o.look||[-.6,.5],rot:o.rot,open:Lb.say('eli',t)*(o.sp?1:0)})}
 else if(o.walk!==undefined){const a=o.walk;L([[EX,JAM],[a-90,-306]],11,'#e3c78f',5);pulley(EX,JAM-22,44,a*.02);full('eli',a,16,ES,{body:b,mood:m,t,walk:o.step||0,stride:o.step?90:0,sweat:1,look:o.look||[.7,.1],tilt:.1,arms:[[-270,170,-180,-40],[40,330,-176,56]]})}
 else if(o.rope!==0)pulley(EX,JAM-22,44,0);
 if(o.tied===1){L([[EX,JAM-22],[1190,-1560]],11,'#e3c78f',5)}
 // people
 if(o.crowd){const cm=o.crowd;for(const [k,a,s,n] of[['oka',60,.5,0],['junie',235,.42,1],['neigh',1990,.5,2],['mov3',2240,.5,3]]){const hop=cm==='joy'?abs(sin(t*8+n))*34:0;full(k,a,150-hop,s,{mood:cm==='joy'?'happy':cm,t:t+n,look:[(a<800?.7:-.7),o.cl===undefined?-.8:o.cl],arms:cm==='joy'?[[-230,60,-200,-160],[230,60,200,-160]]:AC.REST,open:cm==='joy'?.7:0,pant:['#5a4a6e','#4a6a8c','#6b5140','#d9d2c2'][n]})}}
 if(o.front)o.front()}
// third floor, inside
function loft(t,o={}){brick('#74807c','#4e5658');x0('#7a5a40',-600,860,3200,900);for(let i=0;i<9;i++){x0('rgba(30,10,10,.25)',-600,880+i*26+i*i*3,3200,4)}
 R(1130,120,640,560,4,G(120,680,'#7cc4ea','#f3e8c4'),16,'#d8b98a');for(let i=0;i<5;i++){const h=120+rnd(i+4)*220;x0('rgba(70,110,150,.5)',1140+i*126,672-h,110,h)}R(1100,672,700,34,4,'#e9cfa0',10);fill(RG(1450,420,900,'rgba(255,240,190,.32)','rgba(255,240,190,0)'));
 R(150,-100,150,980,4,'#4a5468',13);x0('#6d7a96',172,-94,34,966);R(120,820,210,50,6,'#59647d',10);for(let i=0;i<6;i++)E(140+i*34,846,6,6,'#cfd5e2',4);
 for(let i=0;i<5;i++)at(420+i*70+rnd(i)*40,890+rnd(i+2)*90,1,rnd(i)*3,()=>R(-26,-6,52,12,2,'#d9c8a0',5));if(o.safe!==0)at(o.sx||760,650,1.0,0,()=>safe(1));Lb.dust(t,18)}
function harbor(t){fill(G(0,860,'#7cc9f0','#f2ead0'));x0('#3f86a8',-600,560,3200,500);for(let i=0;i<16;i++){const a=((i*190+t*30)%2600)-300;L([[a,620+(i%4)*56],[a+80,620+(i%4)*56]],7,'rgba(255,255,255,.5)',0)}
 at(420,560+sin(t*1.4)*8,1,sin(t*1.1)*.03,()=>{P('M-260,-30 H260 L200,90 H-200Z','#c8321f',11);R(-90,-150,180,120,8,'#fff',10);L([[0,-150],[0,-360]],14,'#8a5230',6);R(-60,-124,44,44,6,'#7cc4ea',7);R(16,-124,44,44,6,'#7cc4ea',7)});
 for(let i=0;i<2;i++){const a=900+i*330+sin(t+i)*60;P(`M${a-44},${190+i*60} Q${a-18},${160+i*60} ${a},${190+i*60} Q${a+18},${160+i*60} ${a+44},${190+i*60}`,0,8)}
 x0('#9a6a42',-600,880,3200,900);for(let i=0;i<14;i++)x0('rgba(40,16,8,.3)',i*230-500,884,8,900);x0('#c08a56',-600,880,3200,14)}
function yard(t,o={}){const n=o.night;fill(G(0,860,n?'#141a3e':'#e88a5a',n?'#3a3a70':'#ffd9a0'));if(n)E(1600,150,56,56,'#fff3c4',0);x0(n?'#2c2444':'#8a5546',-600,130,1000,760);const x=X();x.fillStyle='rgba(20,6,14,.22)';for(let b=0;b<13;b++){x.fillRect(-600,130+b*60,1000,5);for(let i=0;i<8;i++)x.fillRect(-600+i*130+(b&1?65:0),130+b*60,5,60)}L([[400,130],[400,890]],10,INK,0);
 R(90,420,230,470,4,'#33424f',12);E(286,660,11,11,'#ffd54a',6);T('GYM',205,520,64,n?'#ff8a70':'#d9cfb8',{st:0});R(150,250,110,60,10,'#3f4a5c',8);fill(RG(205,330,n?700:420,`rgba(255,220,140,${n?.4:.2})`,'rgba(255,220,140,0)'));
 for(let i=0;i<16;i++){const a=440+i*110;P(`M${a},890 V440 L${a+48},400 L${a+96},440 V890Z`,n?'#4a4468':'#b98a5e',8)}x0(n?'#2b2d50':'#7a7480',-600,880,3200,900);x0(n?'#3d4070':'#98919c',-600,880,3200,14)}
// open: 0..1 door swing; f draws what is inside
function openSafe(v,f){R(-230,-260,460,520,20,'#59647d',14);R(-190,-220,380,440,12,'#1c1a2c',10);x0('#2b2840',-184,-20,368,14);f&&f();
 R(-210,254,70,34,4,'#3b4254',9);R(140,254,70,34,4,'#3b4254',9);const w=cos(v*PI*.62);at(-190,0,[w,1],0,()=>{R(0,-220,380,440,12,w>0?'#6d7a96':'#59647d',10/Math.max(.35,abs(w)));if(w>0){E(210,0,84,84,'#cfd5e2',11);for(let i=0;i<12;i++){const a=i*PI/6;L([[210+cos(a)*62,sin(a)*62],[210+cos(a)*74,sin(a)*74]],6,INK,0)}L([[210,0],[256,-34]],12,'#c8321f',5);L([[70,-60],[70,60]],24,'#cfd5e2',8)}else{R(60,-160,260,320,8,'#4a5468',8)}})}
const envelope=(s1,v2)=>{R(-330,-200,660,410,10,'#f0e2bd',12);L([[-330,-196],[0,40],[330,-196]],8,'#b79c62',0);R(210,-170,90,100,4,'#d9694f',6);T(s1,0,40,82,'#2a2f5e',{st:0,b:1});if(v2>0)at(0,140,max(.01,back(v2)),-.05,()=>{R(-240,-40,480,80,8,0,9,'#c8321f');T('DO NOT SEND',0,3,58,'#c8321f',{st:0})})};
// v lines revealed 0..3 of the report; name revealed 0..1
function report(v,nm=0){R(-430,-520,860,1060,8,'#fffdf4',12);x0('#33424f',-424,-514,848,120);T('ACCIDENT REPORT',0,-452,72,'#fff',{st:0});const y0=-340;[['WHO','Frank Brooks'],['WHAT','Couch, fifth floor']].forEach(([a,b],i)=>{T(a,-370,y0+i*84,38,'#8a8478',{st:0,al:'left'});T(b,-190,y0+i*84,56,'#2a2f5e',{st:0,al:'left',b:1})});for(let i=0;i<3;i++)x0('#d5d0de',-370,-160+i*40,[740,700,520][i],14);
 T('ROPE',-370,20,38,'#8a8478',{st:0,al:'left'});const k=s=>s.slice(0,floor(cl(v)*s.length));if(v>0)T('Did not break.',-190,20,70,'#c8321f',{st:0,al:'left',b:1});if(v>1)at(0,150,back((v-1)*2.5)||.01,-.03,()=>{R(-370,-60,740,120,10,'rgba(200,50,31,.1)',9,'#c8321f');T('SOMEBODY LET GO',0,4,62,'#c8321f',{st:0})});
 T('HELD THE ROPE',-370,300,38,'#8a8478',{st:0,al:'left'});L([[-370,430],[370,430]],6,'#8a8478',0);if(nm)T('Walter Hayes'.slice(0,floor(nm*12+.01)),-330,380,96,'#2a2f5e',{st:0,al:'left',b:1})}
function beans(){R(-80,-110,160,220,16,'#b9c0cc',10);x0('#d9694f',-75,-66,150,130);T('BEANS',0,0,44,'#fff',{st:0});L([[-74,-88],[74,-88]],6,'#8d95a5',0);L([[-74,88],[74,88]],6,'#8d95a5',0)}
// n rope lines sharing the load
function rig(n,t,px=960){const x=X();R(px-420,120,840,46,6,'#6d7a96',11);block(px,190,1,t*2);const w=n>4?34:60;for(let i=0;i<n;i++){const a=px+(i-(n-1)/2)*w;L([[a,220],[a,n>1?600:712]],13,'#ffe9b8',6)}if(n>1)block(px,610,1,-t*2);at(px,820,1.15,sin(t*1.5)*.03,beans)}
module.exports={F3,BEAM,JAM,EX,SX,ES,hang,pulley,block,hydrant,iron:plate,dock,loft,harbor,yard,openSafe,envelope,report,beans,rig};
