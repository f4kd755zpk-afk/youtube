const K=require('../characters.js'),fs=require('fs'),{P,tx,ot,shape,ell}=K;const C=JSON.parse(fs.readFileSync(__dirname+'/cues.json'));
const cl=x=>Math.max(0,Math.min(1,x)),eo=x=>1-Math.pow(1-cl(x),3),io=x=>{x=cl(x);return x*x*(3-2*x)},back=x=>{x=cl(x);return 1+2.6*Math.pow(x-1,3)+1.6*Math.pow(x-1,2)},lerp=(a,b,k)=>a+(b-a)*k;
let c,T;const L=i=>T-C.lines[i][0],E=i=>T-C.lines[i][1];
const pop=(t,x,y,f,d=.4)=>{if(t<=0)return;const k=back(t/d);c.save();c.globalAlpha*=cl(t/.12);c.translate(x,y);c.scale(.5+.5*k,.5+.5*k);c.translate(-x,-y);f();c.restore()};
const src=(s,t)=>{if(t>0){c.save();c.globalAlpha=cl(t/.4);c.fillStyle='rgba(11,37,44,.75)';c.font='28px Mono';const w=c.measureText('Source: '+s).width;c.fillRect(40,1010,w+40,48);tx(c,'Source: '+s,60,1036,28,P.cream,'Mono','left');c.restore()}};
function city(t,cam=0){const g=c.createLinearGradient(0,0,0,900);g.addColorStop(0,'#0E2A36');g.addColorStop(1,'#1F5A5F');c.fillStyle=g;c.fillRect(0,0,1920,1080);
 ell(c,1600,190,74,74,P.cream,0);ell(c,1572,174,66,66,'#12333e',0);
 for(let l=0;l<2;l++){c.fillStyle=l?'#12404A':'#164B54';for(let i=0;i<16;i++){const w=170,x=((i*w-cam*(l?.35:.15))%(16*w)+16*w)%(16*w)-w,h=220+((i*73+l*50)%5)*60-l*70;c.fillRect(x,880-h,w-12,h);c.save();c.fillStyle='rgba(237,164,55,.55)';for(let a=0;a<3;a++)for(let b=0;b<4;b++)if((i*7+a*3+b*5+l)%4==0)c.fillRect(x+24+a*42,900-h+b*46,20,26);c.restore();c.fillStyle=l?'#12404A':'#164B54'}}
 c.fillStyle='#0B252C';c.fillRect(0,880,1920,200);c.fillStyle='#17404A';c.fillRect(0,880,1920,14);c.fillStyle='rgba(247,236,213,.35)';for(let i=-1;i<9;i++)c.fillRect(((i*260-cam)%2340+2340)%2340-200,985,130,12)}
function bank(x,t){c.save();c.translate(x,0);shape(c,()=>c.rect(-360,470,720,420),'#D9C9A6');for(const d of [-270,-140,140,270]){shape(c,()=>c.rect(d-30,520,60,340),P.cream);shape(c,()=>c.rect(d-44,500,88,28),P.cream);shape(c,()=>c.rect(d-44,846,88,34),P.cream)}
 shape(c,()=>c.rect(-85,590,170,290),'#3A2A2A');shape(c,()=>{c.moveTo(-410,480);c.lineTo(0,270);c.lineTo(410,480);c.closePath()},'#EADBB8');shape(c,()=>c.rect(-400,440,800,56),'#C9B68E');tx(c,'BANK',0,400,82,P.ink);
 const on=Math.sin(t*14)>0;if(on){const g=c.createRadialGradient(0,250,10,0,250,300);g.addColorStop(0,'rgba(226,67,47,.65)');g.addColorStop(1,'rgba(226,67,47,0)');c.fillStyle=g;c.fillRect(-300,-50,600,600)}shape(c,()=>{c.arc(0,262,34,Math.PI,0);c.closePath()},on?'#FF6B55':'#8A2A20');c.restore()}
function rays(a,b,t){c.fillStyle=a;c.fillRect(0,0,1920,1080);c.fillStyle=b;for(let i=0;i<14;i++){const q=i*Math.PI/7+t*.12;c.beginPath();c.moveTo(960,620);c.arc(960,620,1500,q,q+Math.PI/14);c.fill()}}
function rain(t,n){for(let i=0;i<n;i++){const y=((i*197+t*(330+i%5*60))%1300)-110;K.bill(c,(i*283)%1920+Math.sin(t*2+i)*40,y,Math.sin(t*2.4+i)*.9+i,1.25)}}
function sunglasses(x,y,s){c.save();c.translate(x,y);c.scale(s,s);for(const d of [-1,1])shape(c,()=>c.roundRect(d*66-56,-40,112,72,[12,12,34,34]),'#0d0d16',10);c.strokeStyle=P.ink;c.lineWidth=16;c.beginPath();c.moveTo(-14,-24);c.lineTo(14,-24);c.stroke();c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=8;for(const d of [-1,1]){c.beginPath();c.moveTo(d*66-30,-20);c.lineTo(d*66-10,10);c.stroke()}c.restore()}
const nm=(n,s,x,y,t,col)=>pop(t,x,y,()=>{c.save();c.translate(x,y);c.rotate(-.04);ot(c,n,0,0,190,col);c.restore();c.fillStyle=P.ink;c.fillRect(x-330,y+120,660,74);tx(c,s,x,y+160,42,P.cream,'Mono')});
function rec(t6,t7,x=960){ // the bill
 const w=760,full=790,h=lerp(150,full,io(t6/2.6)),y=Math.max(90,1080-h*1.35*eo(t6/1.0)-0);const x0=x-w/2;K.receipt(c,x0,100,w,h);c.save();c.beginPath();c.rect(x0,100,w,h);c.clip();
 tx(c,'THE CRIME RECEIPT',x,175,54,P.ink);tx(c,'--------------------------',x,232,40,P.ink,'Mono');const row=(l,v,yy,col=P.ink)=>{tx(c,l,x0+50,yy,46,P.ink,'Mono','left');tx(c,v,x0+w-50,yy,46,col,'Mono','right')};
 row('BANK ROBBERY','x1',290);row('LOOT','$4,213',360,P.cashD);row('PRISON','9 YEARS',430,P.red);row('HOURS INSIDE','78,840',500);tx(c,'--------------------------',x,560,40,P.ink,'Mono');
 tx(c,'PAY PER HOUR',x,618,48,P.ink,'Mono');c.restore();
 if(t7>1.1)pop(t7-1.1,x,730,()=>ot(c,'$0.05',x,768,150,P.red));
}
const S=[ // [start line, draw]
[0,()=>{const t=T,x=lerp(520,2250,io((t-.1)/2.7)),cam=0;city(t,cam);bank(430,t);for(let i=0;i<9;i++){const b=t-.5-i*.2;if(b>0){const bx=lerp(520,2250,io((.4+i*.2)/2.7))-120;K.bill(c,bx-b*40,Math.min(860+i%3*30,480+b*b*420),b*2+i,1)}}
  K.rocco(c,{x,y:960,s:1.05,t,walk:t*13,mood:'happy',look:[.8,0],tilt:.1,L:[-150,-330],R:[165,-280],behind:()=>K.bag(c,-205,-400,1)})}],
[1,()=>{const t=L(1),z=1+t*.03;rays('#3F8F66','#4DA177',T);rain(T,26);c.save();c.translate(960,1000);c.scale(z,z);const hp=Math.sin(T*7);K.rocco(c,{x:0,y:90-Math.abs(hp)*18,s:1.75,t:T,mood:'happy',L:[-190,-330+hp*20],R:[190,-330-hp*20],head:hp*.05});const br=Math.sin(T*2.4)*3;
  if(t>.7){const k=eo((t-.7)/.35);sunglasses(0,lerp(-1100,90-Math.abs(hp)*18-(262+br+116)*1.75-6,k),1.75)}c.restore()}],
[2,()=>{const t=L(2);rays('#2A2A3E','#30304a',0);K.rocco(c,{x:960,y:1090,s:1.75,t:T,mood:t<.35?'shock':'sad',look:[0,t<.35?0:.5],L:[-150,-110],R:[150,-110],head:.06*eo(t*2)});K.bill(c,1330+Math.sin(T*3)*60,120+t*330,Math.sin(T*3)*.5,1.6)}],
[3,()=>{const t=L(3);rays(P.night,'#17464F',T*.4);const o=t-2.6;K.rocco(c,{x:430,y:1010,s:1.25,t:T,mood:o>0?'shock':'smug',look:[.9,.2],L:[-150,-120],R:[190,-230]});
  K.bag(c,830,850,1.3);tx(c,'AVERAGE BANK ROBBERY',1330,240,62,P.must);tx(c,'FBI, 2019',1330,315,46,P.cream,'Mono');
  const n=Math.round(lerp(0,4213,eo((t-3.3)/2.6)));if(t>3.2)pop(t-3.2,1330,520,()=>ot(c,'$'+n.toLocaleString('en-US'),1330,520,230,P.cash));
  for(let i=0;i<8;i++)if(t>3.6+i*.22){const k=back((t-3.6-i*.22)/.4);K.bill(c,lerp(830,1130+i%4*135,k),lerp(700,760+(i>>2)*85,k),(i%3-1)*.12,1.15)}src('FBI, Crime in the United States 2019',t-1)}],
[4,()=>{const t=L(4),f=Math.sin(T*9)>0;c.fillStyle=f?'#3A1F33':'#16304F';c.fillRect(0,0,1920,1080);c.fillStyle='rgba(255,255,255,.05)';for(let r=0;r<9;r++)for(let i=0;i<9;i++)c.fillRect(i*240-(r%2)*120+6,r*120+6,228,108);
  const cell=t>1.15;K.rocco(c,{x:520,y:1040,s:1.35,t:T,jail:cell,mood:cell?'sad':'shock',look:[cell?.3:0,.2],L:cell?[-165,-300]:[-190,-420],R:cell?[165,-300]:[190,-420]});
  const d=eo((t-.9)/.25);if(t>.9){for(let i=0;i<6;i++){const x=140+i*150;shape(c,()=>c.rect(x,-1100+1100*d,34,1090),'#A9B1BF',9)}shape(c,()=>c.rect(60,-1000+1100*d,940,40),'#8790A2',9)}
  tx(c,'IF HE GETS CAUGHT',1440,270,60,P.cream);if(t>3.7)pop(t-3.7,1440,520,()=>{ot(c,'9 YEARS',1440,520,160,P.red)});if(t>1.6)tx(c,'average federal robbery sentence',1440,700,36,P.cream,'Mono');src('U.S. Sentencing Commission, FY2025 (108 months)',t-1.6)}],
[5,()=>{const t=L(5);rays('#2C6E73','#347B80',T);K.penny(c,{x:lerp(2300,960,back(t/.5)),y:1200,s:1.7,t:T,mood:'smug',look:[0,.1],L:[-205,-300],R:[165,-190],hold:(c,L)=>K.calc(c,L[0]-40,L[1]-50,1.1,'GO!')})}],
[6,()=>{const t=L(6),u=L(7);rays(P.night,'#17464F',T*.4);rec(t+.4,u);K.penny(c,{x:1640,y:1030,s:1.12,t:T,mood:u>1.1?'smug':'calm',look:[-.9,0],L:[-190,-330+Math.sin(T*5)*8],R:[150,-215],hold:(c,L)=>K.calc(c,L[0]-20,L[1]-55,1,u>1.1?'0.05':'...')});K.rocco(c,{x:270,y:1030,s:1.05,t:T,jail:1,mood:u>1.1?'shock':'smug',look:[.9,0],L:u>1.1?[-170,-400]:[-150,-120],R:u>1.1?[180,-400]:[150,-120]})}],
[8,()=>{const t=L(8);rays('#2C6E73','#347B80',T);K.penny(c,{x:640,y:1150,s:1.6,t:T,mood:t>2?'smug':'happy',look:[.5,0],head:Math.sin(T*3)*.04,L:[-205,-300],R:[160,-200],hold:(c,L)=>K.calc(c,L[0]-40,L[1]-50,1)});nm('PENNY','Forensic accountant',1400,470,t-.15,P.must);}],
[9,()=>{const t=L(9);c.fillStyle='#D9CDB4';c.fillRect(0,0,1920,1080);c.fillStyle='rgba(26,24,40,.16)';for(let i=0;i<9;i++)c.fillRect(0,120+i*110,1920,6);K.rocco(c,{x:560,y:1130,s:1.6,t:T,mood:'smug',look:[.6,0],L:[-120,-150],R:[120,-150],hold:()=>{}});
  c.save();c.translate(560,890);shape(c,()=>c.rect(-210,-62,420,130),P.ink,8);tx(c,'ROCCO',0,-18,54,P.cream);tx(c,'No. 000004213',0,38,34,P.cream,'Mono');c.restore();ell(c,350,890,42,42,P.furD,10);ell(c,770,890,42,42,P.furD,10);
  nm('ROCCO','Professional bad idea',1330,470,t-.15,P.red);if(t<.12){c.fillStyle=`rgba(255,255,255,${1-t/.12})`;c.fillRect(0,0,1920,1080)}}],
[10,()=>{const t=L(10);rays(P.night,'#17464F',T);rain(T*.5,9);const y=lerp(-700,150,back(t/.55));K.receipt(c,480,y,960,600);tx(c,'THE CRIME',960,y+140,140,P.ink);tx(c,'RECEIPT',960,y+300,178,P.red);if(t>1.7)tx(c,'Every crime gets a bill.',960,y+430,46,P.ink,'Mono');K.barcode(c,680,y+490,560,64);
  K.rocco(c,{x:240,y:1010,s:1.08,t:T,mood:t>3.8?'shock':'smug',look:[.9,0],L:[-150,-120],R:[165,-300]});K.penny(c,{x:1735,y:1010,s:1.02,t:T,mood:'smug',look:[-.8,0],L:[-190,-300],R:[150,-215],hold:(c,L)=>K.calc(c,L[0]-20,L[1]-55,1)})}]
];
function frame(ctx,t){c=ctx;T=t;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;let i=0;S.forEach((s,j)=>{if(j&&t>=C.lines[s[0]][0]-.12)i=j});const st=i?C.lines[S[i][0]][0]-.12:0;c.save();
 const hit=[[2,0],[4,.9],[7,1.1]].map(([l,d])=>L(l)-d).filter(x=>x>0&&x<.35)[0];if(hit)c.translate(Math.sin(hit*90)*16*(1-hit/.35),Math.cos(hit*70)*12*(1-hit/.35));
 S[i][1]();c.restore();const f=t-st;if(i&&i!==2&&i!==8&&f<.2){c.fillStyle=P.red;c.beginPath();const x=lerp(0,2300,f/.2);c.moveTo(x,0);c.lineTo(2400,0);c.lineTo(2400,1080);c.lineTo(x-250,1080);c.fill()}
 const e=C.total-t;if(e<.4){c.fillStyle=`rgba(11,37,44,${1-e/.4})`;c.fillRect(0,0,1920,1080)}}
module.exports={frame,C,createCanvas:K.createCanvas};
