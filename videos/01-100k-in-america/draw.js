const path=require('path'),fs=require('fs');const N=path.join(__dirname,'../../node_modules/');
const {createCanvas,GlobalFonts,Path2D,loadImage}=require(N+'@napi-rs/canvas');
const topo=require(N+'topojson-client');
for(const w of [600,700,800,900])GlobalFonts.registerFromPath(N+`@fontsource/montserrat/files/montserrat-latin-${w}-normal.woff2`,'M'+w);
const C=JSON.parse(fs.readFileSync(__dirname+'/cues.json'));
const W=1920,H=1080,BG='#0F172A',RED='#EF4444',GRN='#22C55E',YEL='#FACC15',WH='#F8FAFC',MUT='#94A3B8',PAN='#1E293B',LN='#334155';
const cl=x=>Math.max(0,Math.min(1,x)),eo=x=>1-Math.pow(1-cl(x),3),io=x=>{x=cl(x);return x*x*(3-2*x)},back=x=>{x=cl(x);const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)},lerp=(a,b,k)=>a+(b-a)*k;
let c,T,S;const L=i=>T-S.lines[i][0];const E=i=>T-S.lines[i][1];
const money=n=>'$'+Math.round(n).toLocaleString('en-US');
async function init(){NEXT=await loadImage(path.join(__dirname,'../../brand/volt/thumbnails/next_vanderbilt.png'));const d3=require('./d3geo.js');const us=JSON.parse(fs.readFileSync(N+'us-atlas/states-10m.json'));
 const fc=topo.feature(us,us.objects.states);const pr=d3.geoAlbersUsa().fitExtent([[190,130],[1730,1000]],fc);const pa=d3.geoPath(pr);
 for(const f of fc.features){const d=pa(f);if(!d)continue;const b=pa.bounds(f);ST[f.properties.name]={p:new Path2D(d),b,c:pa.centroid(f)}}}
const ST={};let NEXT;
function al(a,f){c.save();c.globalAlpha*=cl(a);f();c.restore()}
function tx(s,x,y,sz,col=WH,w=800,al='center',max){c.font=`${sz}px M${w}`;c.fillStyle=col;c.textAlign=al;c.textBaseline='middle';if(max){const m=c.measureText(s).width;if(m>max){c.font=`${sz*max/m}px M${w}`}}c.fillText(s,x,y)}
function rr(x,y,w,h,r,col,st,lw=3){c.beginPath();c.roundRect(x,y,Math.max(0,w),Math.max(0,h),r);if(col){c.fillStyle=col;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=lw;c.stroke()}}
// pop-in: scale+alpha about a point
function pop(t,x,y,f,d=.45){if(t<=0)return;const k=back(t/d);c.save();c.globalAlpha*=cl(t/(d*.5));c.translate(x,y);c.scale(.6+.4*k,.6+.4*k);c.translate(-x,-y);f();c.restore()}
function up(t,f,d=.5,dy=40){if(t<=0)return;c.save();c.globalAlpha*=cl(t/d);c.translate(0,dy*(1-eo(t/d)));f();c.restore()}
function person(x,y,s,col){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=col;c.beginPath();c.arc(0,-62,38,0,7);c.fill();c.beginPath();c.roundRect(-66,-12,132,110,[60,60,14,14]);c.fill();c.restore()}
function house(x,y,s,col,roof='#CBD5E1'){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#64748B';c.fillRect(34,-104,20,44);c.fillStyle=col;c.fillRect(-62,-50,124,110);c.fillStyle=roof;c.beginPath();c.moveTo(-84,-46);c.lineTo(0,-120);c.lineTo(84,-46);c.closePath();c.fill();c.fillStyle=BG;c.beginPath();c.roundRect(-16,4,32,56,[8,8,0,0]);c.fill();c.fillStyle='#FDE68A';c.fillRect(-48,-28,28,26);c.fillRect(20,-28,28,26);c.restore()}
function laptop(x,y,s){c.save();c.translate(x,y);c.scale(s,s);rr(-120,-90,240,156,14,'#475569');rr(-108,-78,216,132,6,'#0B1220');c.strokeStyle=GRN;c.lineWidth=8;c.lineJoin='round';c.beginPath();c.moveTo(-84,30);c.lineTo(-30,-10);c.lineTo(14,14);c.lineTo(82,-52);c.stroke();c.fillStyle='#94A3B8';c.beginPath();c.roundRect(-154,66,308,20,[2,2,14,14]);c.fill();c.restore()}
function check(x,y,s,amt,col){c.save();c.translate(x,y);c.scale(s,s);rr(-230,-105,460,210,18,'#E2E8F0');rr(-230,-105,460,44,[18,18,0,0],col);tx('PAYCHECK',-206,-82,22,'#fff',800,'left');tx(amt,0,8,68,'#0F172A',900);c.strokeStyle='#94A3B8';c.lineWidth=4;c.beginPath();c.moveTo(-200,70);c.lineTo(-20,70);c.moveTo(80,70);c.lineTo(200,70);c.stroke();c.restore()}
function state(n,x,y,size,col){const s=ST[n],w=s.b[1][0]-s.b[0][0],h=s.b[1][1]-s.b[0][1],k=size/Math.max(w,h);c.save();c.translate(x,y);c.scale(k,k);c.translate(-(s.b[0][0]+w/2),-(s.b[0][1]+h/2));c.fillStyle=col;c.fill(s.p);c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=4/k;c.lineJoin='round';c.stroke(s.p);c.restore()}
function map(hi={},cam,a=1){al(a,()=>{c.save();if(cam){c.translate(cam.sx,cam.sy);c.scale(cam.k,cam.k);c.translate(-cam.x,-cam.y)}const k=cam?cam.k:1;for(const n in ST){c.fillStyle='#22304A';c.fill(ST[n].p);c.strokeStyle='#475C7D';c.lineWidth=1.6/k;c.stroke(ST[n].p)}for(const n in hi){const [col,t]=hi[n];if(t<=0)continue;al(t/.35,()=>{c.fillStyle=col;c.fill(ST[n].p);c.strokeStyle='#fff';c.lineWidth=3/k;c.lineJoin='round';c.stroke(ST[n].p)})}c.restore()})}
const src=(s,t)=>al(t/.4,()=>tx('Source: '+s,60,1036,24,MUT,600,'left'));
const chapter=(s,t,col=WH)=>up(t,()=>{rr(60,58,10,56,5,YEL);tx(s,90,87,44,col,800,'left')});
function bg(t){const g=c.createRadialGradient(960+300*Math.sin(t*.07),420+120*Math.cos(t*.09),80,960,540,1200);g.addColorStop(0,'#1B2A49');g.addColorStop(1,'#0B1120');c.fillStyle=g;c.fillRect(0,0,W,H);for(let i=0;i<46;i++){const x=(i*397+t*(6+i%7))%W,y=(i*211-t*(4+i%5)*1.5+99999*H)%H;c.globalAlpha=.05+.05*(i%3);c.fillStyle='#93C5FD';c.beginPath();c.arc(x,y,2+i%4,0,7);c.fill()}c.globalAlpha=1}

function card(s,j){if(L(j)<.1)al(1-(L(j)+.2)/.3,()=>pop(L(0),960,540,()=>tx(s,960,540,120,YEL,900)))}
const scenes={
hook(){const out=L(8);
 if(out<.4)al(1-out/.4,()=>{
  const A=L(6),y=0;
  const spl=(x,t,name,col,i)=>{pop(L(0)-.15*i,x,300,()=>person(x,300,1.35,L(3+i)>0?col:'#93C5FD'));
   pop(L(2)-.2*i,x,625,()=>check(x,625,1.05,'$100,000','#334155'));
   if(L(3+i)>0)up(L(3+i),()=>{state(name,x-285,310,210,col);tx(name.toUpperCase(),x,467,40,col,900)})};
  spl(500,0,'California',RED,0);spl(1420,0,'Arkansas',GRN,1);
  pop(L(5),960,625,()=>tx('=',960,625,150,YEL,900));
  c.fillStyle=LN;c.globalAlpha=.7;c.fillRect(958,120,4,360);c.globalAlpha=cl(1-out/.4);
  if(L(2)>0&&A<0)pop(L(2),960,880,()=>tx('SAME SALARY',960,880,96,YEL,900));
  if(A>0){const k=io(A/1.8);tx('FEELS LIKE',500,790,30,MUT,700);tx('FEELS LIKE',1420,790,30,MUT,700);tx(money(lerp(100000,90334,k)),500,880,112,RED,900);tx(money(lerp(100000,115075,k)),1420,880,112,GRN,900);src('BEA regional price parities, 2024',A)}
  if(L(7)>0)pop(L(7),960,790,()=>{rr(780,750,360,80,40,YEL);tx('EVERY YEAR',960,791,42,BG,900)});
 });
 if(out>.2){const t=out-.2;map({California:[RED,t-.6],Hawaii:[RED,t-.8],'New Jersey':[RED,t-1],Arkansas:[GRN,t-2.8],Mississippi:[GRN,t-3],Oklahoma:[GRN,t-3.2],Iowa:[GRN,t-3.4]},{sx:960,sy:560,x:960,y:565,k:1+.05*t/10},cl(t/.6)*.75);
  up(t,()=>{c.fillStyle='rgba(11,17,32,.72)';c.beginPath();c.roundRect(250,350,1420,340,40);c.fill();tx('WHAT',960,410,46,MUT,800);tx('$100,000',960,520,170,YEL,900);tx('IS REALLY WORTH IN AMERICA',960,634,62,WH,900)},.6)}
},
tax(){chapter('STEP 1: TAXES',L(0));card('FIRST, THE BAD NEWS',1);const x0=210,w=1500,y=470,h=170;
 const f=io(L(3)/1),g=io(L(4)/1),px=v=>v/100000*w;
 up(L(1),()=>{const left=100000-13170*f-7650*g;tx(L(3)>0?'TAKE-HOME PAY':'YOUR SALARY',960,220,38,MUT,700);tx(money(left),960,325,150,f>0?YEL:WH,900);
  rr(x0,y,w,h,24,PAN,LN);rr(x0,y,px(79180),h,[24,0,0,24],GRN);
  c.save();c.translate(0,150*f);rr(x0+px(79180+7650),y,px(13170),h,f<.05?[0,24,24,0]:16,lerp(0,1,f)>.02?RED:GRN);c.restore();
  c.save();c.translate(0,150*g);rr(x0+px(79180),y,px(7650),h,g<.05?0:16,g>.02?'#F97316':GRN);c.restore()});
 up(L(3)-.5,()=>{tx('-$13,170',x0+px(93415),850,44,RED,900);tx('FEDERAL TAX',x0+px(93415),900,25,WH,700)});
 up(L(4)-.5,()=>{const x=x0+px(80000);tx('-$7,650',x-40,850,44,'#FB923C',900);tx('SOCIAL SECURITY + MEDICARE',x-10,900,25,WH,700,'right');});
 if(L(2)>0&&L(3)<0)['SINGLE','NO KIDS','STANDARD DEDUCTION'].forEach((s,i)=>pop(L(2)-.7-i*.8,[480,860,1360][i],800,()=>{const X=[480,860,1360][i],ww=[260,300,540][i];rr(X-ww/2,755,ww,90,45,PAN,YEL);tx(s,X,801,36,WH,800)}));
 const fade=cl(1-(L(7))/.3);
 if(L(6)>0&&fade>0)al(fade,()=>pop(L(6),440,800,()=>{state('Texas',330,850,190,GRN);state('Florida',600,850,170,GRN);tx('NO TAX ON WAGES',465,980,32,GRN,800)}));
 if(L(7)>0&&L(8)<.3)al(1-L(8)/.3,()=>pop(L(7),450,840,()=>{state('California',330,850,220,RED);tx('+ STATE TAX',610,850,44,RED,900)}));
 pop(L(8)+0,460,850,()=>{c.fillStyle='#E2E8F0';c.beginPath();c.roundRect(250,800,110,120,[6,6,30,30]);c.fill();c.strokeStyle='#E2E8F0';c.lineWidth=14;c.beginPath();c.arc(365,850,28,-1.4,1.4);c.stroke();c.strokeStyle=MUT;c.lineWidth=6;for(const i of [0,1,2]){c.beginPath();for(let q=0;q<=20;q++){const yy=785-q*2.4;c.lineTo(278+i*27+6*Math.sin(q*.5+T*4),yy)}c.stroke()}tx('$20,000+ GONE',420,862,54,RED,900,'left')});
 src('2026 federal tax estimate, single filer',L(3))},
scale(){chapter('STEP 2: PRICES',L(0));
 if(L(1)<.3)al(1-L(1)/.3,()=>{pop(L(0)+.0,600,540,()=>{rr(300,390,600,300,30,PAN,LN);tx('TAXES',600,510,90,WH,900);tx('half the story',600,610,40,MUT,700)});pop(L(0)-2.2,1320,540,()=>{rr(1020,390,600,300,30,YEL);tx('PRICES',1320,510,90,BG,900);tx('the other half',1320,610,40,BG,700)})});
 if(L(1)>0){up(L(1),()=>{tx('REGIONAL PRICE PARITIES',960,270,82,WH,900);tx('How the government compares prices between states',960,350,38,MUT,700)});
 const t=L(3),x=v=>960+(v-100)*44,y=600;
 up(L(2),()=>{rr(300,y-22,1320,44,22,PAN);
  if(L(5)>0)rr(960-660*eo(L(5)/.8),y-22,660*eo(L(5)/.8),44,[22,0,0,22],GRN);if(L(4)>0)rr(960,y-22,660*eo(L(4)/.8),44,[0,22,22,0],RED);
  for(let v=86;v<=114;v+=2){c.fillStyle='#64748B';c.fillRect(x(v)-1.5,y+34,3,v%10?14:26)}
  for(const v of [90,110])tx(''+v,x(v),y+88,34,MUT,700)});
 pop(t,960,y,()=>{c.fillStyle=YEL;c.beginPath();c.arc(960,y,36,0,7);c.fill();tx('100',960,y+100,64,YEL,900);tx('U.S. AVERAGE',960,y-92,38,YEL,800)});
 pop(L(4),1390,y-100,()=>tx('MORE EXPENSIVE',1400,y-92,40,RED,900));pop(L(5),530,y-100,()=>tx('CHEAPER',520,y-92,40,GRN,900));
 up(L(7),()=>{tx('$100,000 BEFORE TAXES',960,860,66,WH,900);tx('What does it really buy?',960,935,42,YEL,700)});src('U.S. Bureau of Economic Analysis, 2024',L(1))}},
exp(){tour([['New Jersey',0,1,2,108.8,91912],['Hawaii',4,4,5,110,90909],['California',8,8,9,110.7,90334]],RED,'MOST EXPENSIVE');
 const cap=(i,j,a,b)=>{if(L(i)>0&&(j<0||L(j)<.3))al(j<0?1:1-L(j)/.3,()=>up(L(i),()=>{tx(a,1420,880,b||44,WH,800,'center',820)}))};
 cap(3,4,'Close to New York City');cap(6,7,'Goods arrive by ship or plane');cap(7,8,'"PARADISE HAS A DELIVERY FEE"',46);cap(10,11,'Same job. No pay cut.');cap(11,-1,'You just live there.',52)},
cheap(){tour([['Oklahoma',1,1,2,87.8,113895,'Iowa'],['Mississippi',3,3,4,87,114943],['Arkansas',5,5,6,86.9,115075]],GRN,'CHEAPEST')},
gap(){chapter('SAME SALARY, TWO REALITIES',L(0));card('CALIFORNIA vs ARKANSAS',1);const b=(i,x,n,v,col)=>up(L(i),()=>{const h=(v/115075)*560*eo(L(i)/.9);rr(x-170,880-h,340,h,[24,24,0,0],col);tx(money(v*eo(L(i)/.9)),x,880-h-60,74,WH,900);tx(n,x,930,44,col,900)});
 b(1,560,'CALIFORNIA',90334,RED);b(2,1160,'ARKANSAS',115075,GRN);up(L(1),()=>{c.fillStyle=LN;c.fillRect(280,880,1160,4)});
 if(L(3)>0){const y1=880-560*90334/115075,y2=320;al(L(3)/.4,()=>{c.setLineDash([14,12]);c.strokeStyle=YEL;c.lineWidth=5;c.beginPath();c.moveTo(740,y1);c.lineTo(1400,y1);c.moveTo(1330,y2);c.lineTo(1400,y2);c.stroke();c.setLineDash([]);c.beginPath();c.moveTo(1400,y1);c.lineTo(1400,y2);c.stroke()});pop(L(3)-1.2,1630,380,()=>{tx('$24,741',1640,360,92,YEL,900);tx('GAP EVERY YEAR',1640,430,36,WH,800)})}src('BEA, 2024 (feels-like value of $100,000)',L(1))},
house(){chapter('THE HOUSE TEST',L(0));
 if(L(1)<.2)al(1-L(1)/.2,()=>pop(L(0)-.4,960,540,()=>{house(960,520,2.6,YEL);tx('HOUSING',960,810,110,WH,900)}));
 const o=L(5);if(L(1)>0&&o<.4)al(1-o/.4,()=>{[[1,470,'HAWAII',830480,RED],[2,960,'CALIFORNIA',760208,'#F97316'],[3,1450,'MISSISSIPPI',194885,GRN]].forEach(([i,x,n,v,col])=>up(L(i),()=>{const k=eo(L(i)/1),h=v/830480*470*k;rr(x-140,880-h,280,h,[18,18,0,0],col);house(x,880-h-62,.9,'#F8FAFC',col);tx(money(v*k),x,880-h-212+ (0),58,WH,900);tx(n,x,930,42,col,900)}));c.fillStyle=LN;c.fillRect(260,880,1400,4)});
 if(o>.2){const t=o-.2;pop(t,460,520,()=>{house(460,500,2.6,RED);tx('1 HOME',460,730,64,WH,900);tx('HAWAII',460,800,46,RED,900)});pop(t-1.4,890,520,()=>tx('=',890,500,150,YEL,900));
  for(let i=0;i<4;i++)pop(t-2.2-i*.3,1240+(i%2)*330,380+(i>>1)*250,()=>house(1240+(i%2)*330,370+(i>>1)*235,1.15,GRN));
  pop(t-3.4,1405,800,()=>{tx('4 HOMES',1405,760,64,WH,900);tx('MISSISSIPPI',1405,828,46,GRN,900)});
  pop(L(6),960,930,()=>{rr(560,890,800,96,48,YEL);tx('+ $50,940 LEFT OVER',960,939,54,BG,900)})}
 src('Zillow, Q3 2026',L(1))},
pay(){chapter('MONTHLY PAYMENT',L(0));card('WHAT WOULD YOU PAY?',1);
 if(L(2)<.3)al(1-L(2)/.3,()=>{['20% DOWN','30 YEARS','6.5% RATE'].forEach((s,i)=>pop(L(1)-.3-i*1.3,460+i*500,520,()=>{const X=460+i*500;rr(X-215,410,430,220,30,PAN,YEL);tx(s,X,520,56,WH,900)}));up(L(1)-4.6,()=>tx('Example only. Your rate may be different.',960,760,40,MUT,700))});
 const pn=(i,x,n,v,p,col)=>pop(L(i),x,520,()=>{rr(x-390,190,780,640,40,PAN,col,4);tx(n,x,260,50,col,900);const k=eo(L(i)/1.2);tx(money(v*k),x,370,120,WH,900);tx('per month',x,455,36,MUT,700);
   const q=eo(L(i+1)/1);c.lineWidth=34;c.strokeStyle='#0B1220';c.beginPath();c.arc(x-170,650,105,0,7);c.stroke();if(q>0){c.strokeStyle=col;c.beginPath();c.arc(x-170,650,105,-Math.PI/2,-Math.PI/2+2*Math.PI*p/100*q);c.stroke()}tx(Math.round(p*q)+'%',x-170,652,58,WH,900);tx('of your salary',x-20,630,40,WH,700,'left',380);tx('before taxes',x-20,684,34,MUT,600,'left')});
 pn(2,520,'CALIFORNIA',3844,46,RED);pn(4,1400,'MISSISSIPPI',985,12,GRN);
 if(L(6)>0&&L(7)<.3)al(1-L(7)/.3,()=>['+ INSURANCE','+ PROPERTY TAX','+ REPAIRS'].forEach((s,i)=>pop(L(6)-1-i*.75,460+i*500,915,()=>tx(s,460+i*500,915,46,YEL,900))));
 pop(L(7),1400,915,()=>tx('A BILL',1400,915,72,GRN,900));pop(L(8),520,915,()=>tx('YOUR WHOLE LIFE',520,915,72,RED,900));
 al(L(2)/.4,()=>tx('Example: 20% down, 30 years, 6.5%. Home values: Zillow, Q3 2026. Loan payment only.',60,1036,24,MUT,600,'left'))},
catch(){if(L(1)<.0){al(1,()=>{map({Mississippi:[GRN,L(0)+.2]},{sx:960,sy:600,x:960,y:565,k:1.02});up(L(0),()=>{rr(260,110,1400,130,40,'rgba(11,17,32,.85)');tx("WHY DOESN'T EVERYONE MOVE?",960,177,76,WH,900)})});return}
 if(L(2)<0){c.fillStyle='#000';c.fillRect(0,0,W,H);pop(L(1)-.3,960,540,()=>tx('THE CATCH',960,540,190,RED,900),.3);return}
 chapter('THE CATCH',L(2),RED);
 if(L(3)<.3)al(1-L(3)/.3,()=>{pop(L(2),960,480,()=>check(960,470,1.8,'$100,000','#334155'));pop(L(2)-2.6,960,800,()=>tx('NOT GUARANTEED',960,800,90,RED,900))});
 if(L(3)>0&&L(5)<.3)al(1-L(5)/.3,()=>{up(L(3),()=>{rr(150,250,770,560,40,PAN,RED,4);tx('EXPENSIVE STATES',535,330,54,RED,900,'center',680);tx('More high-paying jobs',535,740,44,WH,800);for(let i=0;i<5;i++){const h=(60+i*45)*eo((L(3)-.3-i*.12)/.6);rr(270+i*110,660-h,80,h,[10,10,0,0],RED)}});
  up(L(4),()=>{rr(1000,250,770,560,40,PAN,GRN,4);tx('MISSISSIPPI',1385,330,54,GRN,900);tx('Low prices, low incomes',1385,740,44,WH,800);for(let i=0;i<5;i++){const h=(45+i*16)*eo((L(4)-.3-i*.12)/.6);rr(1120+i*110,660-h,80,h,[10,10,0,0],GRN)}})});
 if(L(5)>.2){const k=io((L(5)-2.4)/1.8);up(L(5)-.2,()=>{tx('YOUR NEW SALARY',960,270,48,MUT,700);tx(money(lerp(100000,70000,k)),960,460,230,k>.5?RED:WH,900);rr(360,640,1200,60,30,PAN);rr(360,640,1200*lerp(1,.7,k),60,30,k>.5?RED:GRN)});pop(E(5)+.9,960,850,()=>tx('YOU LOST',960,850,130,RED,900),.3)}},
even(){if(L(4)<.3)al(1-L(4)/.3,()=>{chapter('THE BREAK-EVEN SALARY',L(0));card('THE SIMPLE MATH',1);pop(L(1),460,430,()=>{state('California',460,400,330,RED);tx('$100,000',460,660,100,WH,900)});pop(L(1)-2.4,960,450,()=>tx('=',960,430,170,YEL,900));pop(L(1)-3,1460,430,()=>{state('Arkansas',1460,400,300,GRN);tx('$78,500',1460,660,100,YEL,900)});
  pop(L(2),1430,850,()=>{rr(1000,800,800,110,55,GRN);tx('EARN MORE: YOU WIN',1400,857,54,BG,900)});pop(L(3),520,850,()=>{rr(120,800,800,110,55,RED);tx('EARN LESS: STAY',520,857,54,WH,900)});src('calculated from BEA price parities, 2024',L(1))});
 if(L(4)>.2){up(L(4)-.2,()=>tx("MONEY ISN'T EVERYTHING",960,240,96,YEL,900));['FAMILY','WEATHER','SCHOOLS','HOSPITALS'].forEach((s,i)=>pop(L(5)-i*.55,560+(i%2)*800,480+(i>>1)*250,()=>{const X=560+(i%2)*800,Y=490+(i>>1)*250;rr(X-350,Y-95,700,190,36,PAN,['#F472B6','#38BDF8',YEL,GRN][i],4);tx(s,X,Y+2,72,WH,900)}))}},
win(){if(L(4)<.3)al(1-L(4)/.3,()=>{if(L(1)<.2)al(1-L(1)/.2,()=>pop(L(0),960,540,()=>tx('WHO REALLY WINS?',960,540,140,YEL,900)));
  if(L(1)>.1){pop(L(1)-.1,520,430,()=>{laptop(520,380,1.7);tx('BIG-CITY PAY',520,630,68,WH,900)});pop(L(1)-1.4,960,400,()=>tx('+',960,390,170,YEL,900));pop(L(1)-1.9,1400,430,()=>{house(1400,410,2,GRN);tx('SMALL-TOWN PRICES',1400,630,60,GRN,900)});
  if(L(3)<.3)al(1-L(3)/.3,()=>['REMOTE WORKER','FREELANCER','ONLINE BUSINESS'].forEach((s,i)=>pop(L(2)-.7-i*1.05,390+i*570,840,()=>{const X=390+i*570;rr(X-260,785,520,110,55,PAN,YEL);tx(s,X,842,44,WH,800)})));
  pop(L(3)-.8,960,850,()=>{rr(460,785,1000,130,65,GRN);tx('= A RAISE, NO BOSS NEEDED',960,852,56,BG,900,'center',900)})}});
 if(L(4)>.2)pop(L(4)-.2,960,520,()=>{c.fillStyle=YEL;c.beginPath();c.moveTo(960,180);c.lineTo(1130,470);c.lineTo(790,470);c.closePath();c.fill();tx('!',960,385,150,BG,900);tx('CHECK WITH YOUR COMPANY FIRST',960,610,84,WH,900);up(L(4)-1.4,()=>tx('Some employers cut pay when you move',960,720,48,MUT,700))})},
end(){const o=E(5);
 if(L(2)<.3)al(1-L(2)/.3,()=>{map({},{sx:960,sy:560,x:960,y:565,k:1.03},.45);up(L(0),()=>{tx('IS $100,000',960,300,110,WH,900);tx('A LOT OF MONEY?',960,430,110,WH,900)});pop(L(1)-1.2,960,700,()=>{rr(360,600,1200,190,50,YEL);tx('IT DEPENDS ON YOUR ZIP CODE',960,698,64,BG,900)})});
 if(L(2)>.2&&L(5)<.3)al(1-L(5)/.3,()=>{up(L(2)-.2,()=>tx('YOUR STATE + $100,000 =',960,260,92,WH,900));[['RICH',GRN,2.9],['NORMAL',YEL,3.6],['BROKE',RED,4.3]].forEach(([s,col,d],i)=>pop(L(3)-d,420+i*540,540,()=>{const X=420+i*540;rr(X-240,430,480,220,44,col);tx(s,X,543,84,BG,900)}));pop(L(4),960,850,()=>{rr(560,785,800,130,[65,65,65,10],PAN,WH,4);tx('COMMENT BELOW',960,852,64,WH,900)})});
 if(L(5)>.2&&o<.5)al(1-o/.5,()=>{up(L(5)-.2,()=>{tx('NEXT VIDEO',960,84,44,MUT,800);tx("HOW AMERICA'S RICHEST FAMILY",960,172,84,WH,900);tx('LOST EVERYTHING',960,276,104,YEL,900)});pop(L(5)-.7,960,670,()=>{c.save();c.beginPath();c.roundRect(480,365,960,540,28);c.clip();c.drawImage(NEXT,480,365,960,540);c.restore();rr(480,365,960,540,28,null,WH,6)});pop(L(5)-(S.lines[5][1]-S.lines[5][0])*.7,960,935,()=>{rr(700,880,520,110,55,RED,WH,4);tx('SUBSCRIBE',960,937,58,WH,900)})});
 if(o>.4){const t=o-.4;up(t,()=>{tx('THANKS FOR WATCHING',960,150,84,WH,900);tx('Subscribe for the next story',960,235,42,MUT,700);rr(130,360,770,433,24,PAN,LN,4);rr(1020,360,770,433,24,PAN,LN,4);tx('WATCH NEXT',515,850,40,YEL,800);tx('RECOMMENDED',1405,850,40,YEL,800)})}}
};
function tour(A,col,title){let i=0;A.forEach((a,j)=>{if(L(a[1])>0)i=j});const cam=a=>{const names=[a[0]].concat(a[6]||[]);const bs=names.map(n=>ST[n].b);const x0=Math.min(...bs.map(b=>b[0][0])),x1=Math.max(...bs.map(b=>b[1][0])),y0=Math.min(...bs.map(b=>b[0][1])),y1=Math.max(...bs.map(b=>b[1][1]));return{x:(x0+x1)/2,y:(y0+y1)/2,k:Math.min(5,480/Math.max(x1-x0,y1-y0))}};
 const wide={x:960,y:565,k:.72};const a=A[i],to=cam(a),fr=i?cam(A[i-1]):wide,k=io(L(a[1])/1.5),dip=i?Math.sin(Math.PI*k)*.45:0;
 const m={sx:500,sy:560,x:lerp(fr.x,to.x,k),y:lerp(fr.y,to.y,k),k:Math.exp(lerp(Math.log(fr.k),Math.log(to.k),k))*(1-dip)+Math.max(0,L(a[1])-1.5)*.012};
 const hi={};A.forEach((q,j)=>{if(j<=i){hi[q[0]]=[col,L(q[1])-.6];if(q[6])hi[q[6]]=[col,L(q[1])-.9]}});
 map(hi,m);const g=c.createLinearGradient(880,0,1120,0);g.addColorStop(0,'rgba(13,21,40,0)');g.addColorStop(1,'rgba(13,21,40,.97)');c.fillStyle=g;c.fillRect(880,0,1040,H);
 rr(40,44,title.length*29+130,84,20,'rgba(11,17,32,.8)');chapter(title,T-S.start);
 pop(L(a[1])-.2,1420,250,()=>tx((a[6]?a[0]+' & '+a[6]:a[0]).toUpperCase(),1420,250,84,col,900,'center',860));
 const p=L(a[2])-(a[1]==a[2]?1.2:.8);pop(p,1420,380,()=>{rr(1170,325,500,100,50,PAN,col);tx('PRICE INDEX  '+a[4].toFixed(1),1420,377,42,WH,800)});
 const f=L(a[3]);if(f>0)up(f,()=>{tx('$100,000 FEELS LIKE',1420,530,42,MUT,700);tx(money(lerp(100000,a[5],io(f/1.6))),1420,660,160,col,900)});
 src('U.S. Bureau of Economic Analysis, 2024',L(0))}
function frame(ctx,t){c=ctx;T=t;c.globalAlpha=1;bg(t);S=C.scenes.find(s=>t>=s.start&&t<s.end)||C.scenes.at(-1);const a=Math.min(cl((t-S.start)/.3),S.id=='end'?cl((C.total-t)/.8):cl((S.end-t)/.3));al(a,()=>scenes[S.id]());
 c.globalAlpha=1;c.fillStyle='rgba(255,255,255,.08)';c.fillRect(0,1074,W,6);c.fillStyle=YEL;c.fillRect(0,1074,W*t/C.total,6)}
module.exports={init,frame,C,createCanvas,W,H,api:()=>({house,pop,up,al,eo,io,cl,lerp,money,tx,rr,state,map,person,check,ST}),setc:x=>c=x};
