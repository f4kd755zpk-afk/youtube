const D=require('./draw.js'),S=require('../lib/shorts-stage.js')(D);
const {K,P,tx,ot,shape,ell,cl,eo,lerp,pop,R,PN,N,tag,bars,cross,clock,worker,wall,cam,flag,fake,real,press,cup,shopkeeper,old,reis,agent,bub}=D.h,{L,A,NIGHT,TEAL,RED,MUST,DARK,GREEN,big,W,H}=S;
let c,T;S.set=(x,t)=>{c=x;T=t};
const G2=()=>S.rays('#2F5D4A','#386B56');
const file=(a,b,col)=>{shape(c,()=>c.roundRect(200,330,280,80,12),'#D9B66F');shape(c,()=>c.roundRect(200,380,680,420,16),'#D9B66F');tx(c,a,540,480,76,P.ink);tx(c,b,540,650,190,col)};
S.run({short1:[
()=>{TEAL();fake(540,470,2.4,Math.sin(T*2)*.04,{n:'1'});old(540,1320,1.15,{mood:'smug'})},
()=>{G2();press(420,620,1.15,T);old(540,1330,.95,{mood:'happy'});big('CHEAP PAPER',270,120,P.must,A(1,.45))},
()=>{RED();K.receipt(c,60,300,960,400);tx(c,'WAHSINGTON',540,470,116,P.ink);if(A(2,.5)>0){c.strokeStyle=P.red;c.lineWidth=16;c.lineCap='round';c.lineJoin='round';c.beginPath();for(let i=0;i<=16;i++)c.lineTo(330+i*14,565+(i%2?13:-13));c.stroke()}R(540,1310,.95,'shock',{look:[0,-.8]})},
()=>{DARK();file('CASE FILE','880',P.red);agent(290,1310,.95);agent(790,1310,.95,{seed:3});big('10 YEARS',240,130,P.must,A(3,.4))},
()=>{TEAL();big('$10 A WEEK',330,125,P.cash,A(4,.55));fake(540,560,1.1,.04,{n:'1'});old(540,1320,1.1,{mood:'smug'})},
()=>{MUST();big('HIS FINE?',290,150,P.cream);if(A(5,.45)>0){real(540,720,7,Math.sin(T*2)*.03);pop(A(5,.45),540,720,()=>ot(c,'$1',540,720,380,P.red))}},
()=>{c.fillStyle='#2A1420';c.fillRect(0,0,W,H);shape(c,()=>c.rect(110,290,860,480),P.cream,18);tx(c,'MISTER 880',540,440,112,P.ink);tx(c,'the movie, 1950',540,570,50,P.red,'Mono');old(540,1330,.9,{mood:'happy',L:[-150,-330],R:[150,-330]});big('PAID MORE!',230,110,P.must,A(6,.6))}],
short2:[
()=>{NIGHT();fake(540,650,2.5,Math.sin(T*5)*.05,{n:'100'});for(const d of [-1,1])shape(c,()=>{c.moveTo(540+d*120,890);c.lineTo(540+d*120+Math.sin(T*14+d)*60,1050)},null,28);big('FOLLOW IT',280,150,P.cream)},
()=>{S.rays('#6B4A3A','#76533F');R(540,1320,1.15,'happy',{L:[-190,-330],R:[200,-330]});cup(230,840,1.1);const w=A(1,.5);if(w>0)for(let i=0;i<4;i++)real(850+i*10,840-i*36,1.7,(i%2-.5)*.1);big('+$95 REAL',330,150,P.cash,w)},
()=>{S.rays('#33415A','#3B4A66');const w=A(2,.72);N('teller',800,1310,.95,{mood:w>0?'sad':'calm',look:[-.8,0]});shopkeeper(270,1310,1.05,{mood:w>0?'shock':'happy',look:[.8,0]});fake(540,480,1.9,.03,{n:'100',stamp:w>0})},
()=>{DARK();shopkeeper(540,1320,1.2,{mood:'sad'});[['BANK',.2],['SECRET SERVICE',.6]].forEach(([q,k],i)=>pop(A(3,k),540,310+i*190,()=>{shape(c,()=>c.roundRect(110,230+i*190,860,160,24),P.cream);tx(c,q,150,313+i*190,q.length>6?48:64,P.ink,'Bowl','left');tx(c,'$0',930,313+i*190,80,P.red,'Bowl','right')}))},
()=>{TEAL();big('200',430,340,P.red,A(4,.6));tag('more coffees',540,660,60);[230,540,850].forEach((x,i)=>cup(x,1060,1.25));tag('example: 10% profit',540,1240,38)},
()=>{NIGHT();const k=(L(5)*1.3)%3,i=Math.floor(k),f=k%1,X=[210,540,870];R(X[0],1310,.62,i===0?'shock':'smug');N('kid',X[1],1310,.72,{mood:i===1?'shock':'calm'});shopkeeper(X[2],1310,.78,{mood:i===2?'shock':'calm'});fake(lerp(X[i],X[Math.min(2,i+1)],f),690-Math.sin(f*3.14)*150,.8,f*6.28,{n:'100',red:1});big('HOT POTATO',300,130,P.must)},
()=>{RED();const w=A(6,.55);shopkeeper(540,1320,1.15,{mood:w>0?'smug':'shock'});fake(540,600,1.4,.03,{n:'100',red:1,stamp:w>0});big(w>0?'CHECK IT':'SHE LOSES',300,140,P.cream)}],
short3:[
()=>{G2();reis(540,1320,1.35,{mood:'smug',look:[Math.sin(T*2)*.6,0]});flag(540,340,1.2)},
()=>{G2();big('ALVES REIS',250,130,P.must);reis(300,1320,1.0,{mood:'smug',look:[.8,0]});c.save();c.translate(760,700);c.rotate(.05);shape(c,()=>c.rect(-210,-280,420,560),'#FFFDF6');tx(c,'CONTRACT',0,-205,60,P.ink);for(let i=0;i<5;i++){c.fillStyle='#B8B3A6';c.fillRect(-160,-130+i*46,320-(i*47)%90,13)}tx(c,'Bank of Portugal',0,145,32,P.ink,'Mono');ell(c,110,215,38,38,P.red,7);c.restore();pop(A(1,.7),760,1090,()=>tag('FORGED',760,1080,60,P.red))},
()=>{G2();press(400,600,1,T,2);press(400,1010,1,T+.4,2);big('200,000',270,190,P.must,A(2,.5))},
()=>{TEAL();reis(540,1320,1.15,{mood:'happy',L:[-150,-330],R:[150,-330]});big('PALACE',280,150,P.must,A(3,.2));big('+ OWN BANK',460,130,P.cream,A(3,.65))},
()=>{DARK();real(300,480,4,-.03);real(780,480,4,.03);tag('BANK',300,680,50);tag('REIS',780,680,50,P.red);N('teller',540,1320,.9,{mood:'shock',look:[Math.sin(T*4)*.9,-.4]});big('SAME PRINTER',250,108,P.must,A(4,.6))},
()=>{NIGHT();[300,780].forEach((x,i)=>{real(x,400,4,i?.04:-.04);c.fillStyle=P.cream;c.fillRect(x-150,560,300,76);tx(c,'1K 02201',x,600,52,P.ink,'Mono');if(A(5,.75)>0){c.strokeStyle=P.red;c.lineWidth=14;c.beginPath();c.ellipse(x,598,185,62,0,0,7);c.stroke()}});N('cop',540,1320,1.05,{hat:'fedora',shirt:'#4A3B30',mood:A(5,.75)>0?'shock':'calm'})},
()=>{c.fillStyle='#16304F';c.fillRect(0,0,W,H);reis(540,1310,1.2,{mood:'sad',shirt:'#F08A2C',tie:0});c.save();c.translate(0,220);bars(160,760,7,eo(A(6,.55)/.3));c.restore();big('20 YEARS',200,150,P.red,A(6,.5))},
()=>{MUST();PN(560,1330,1.2,'smug',{txt:'1K..'});K.receipt(c,190,260,700,260);tx(c,'1K 02201',540,350,96,P.ink,'Mono');tx(c,'x2',540,450,70,P.red)}]},{name:'crime-receipt-02'});
