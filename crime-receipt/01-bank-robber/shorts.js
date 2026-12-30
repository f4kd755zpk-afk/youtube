// node shorts.js short1 (render into out/) | node shorts.js short1 sheet
const D=require('./draw.js'),fs=require('fs'),{spawn}=require('child_process'),W=1080,H=1920;
const {K,P,tx,ot,shape,ell,cl,eo,io,lerp,pop,R,PN,N,tag,stack,note,tracker,waves,dyed,splat,clock,bars,bank}=D.h;let c,T,J;
const l=i=>J.lines[i],L=i=>T-l(i).s,A=(i,k)=>T-l(i).s-(l(i).e-l(i).s)*k;
const rays=(a,b)=>{c.fillStyle=a;c.fillRect(0,0,W,H);c.fillStyle=b;for(let i=0;i<14;i++){const q=i*Math.PI/7+T*.12;c.beginPath();c.moveTo(540,850);c.arc(540,850,1700,q,q+Math.PI/14);c.fill()}};
const NIGHT=()=>rays(P.night,'#17464F'),TEAL=()=>rays('#2C6E73','#347B80'),RED=()=>rays('#A83224','#B73B2B'),MUST=()=>rays(P.must,'#F3B34F'),DARK=()=>rays('#2A2A3E','#30304a'),GREEN=()=>rays('#3F8F66','#4DA177'),BR=()=>rays('#7A3B1E','#87441F');
const rain=n=>{for(let i=0;i<n;i++)K.bill(c,(i*283)%W+Math.sin(T*2+i)*40,((i*197+T*(330+i%5*60))%2100)-110,Math.sin(T*2.4+i)*.9+i,1.4)};
const big=(s,y,sz,col,t=1)=>pop(t,540,y,()=>ot(c,s,540,y,sz,col));
const bar=(x,h,col,a,b,k)=>{h*=k;shape(c,()=>c.roundRect(x-150,1200-h,300,h,[16,16,0,0]),col);if(k>.5)ot(c,a,x,1200-h-60,76,P.cream);tag(b,x,1255,38)};
function cap(){let q;J.lines.forEach(x=>x.ch.forEach(h=>{if(T>=h[0])q=[h[0],h[1].replace(/[.,]$/,'')]}));if(!q)return;c.font='78px Bowl';const r=[''];for(const w of q[1].toUpperCase().split(' ')){const s=(r.at(-1)+' '+w).trim();if(r.at(-1)&&c.measureText(s).width>900)r.push(w);else r[r.length-1]=s}
 pop(T-q[0]+.08,520,1470,()=>r.forEach((s,i)=>ot(c,s,520,1470+(i-(r.length-1)/2)*96,78,/\d|DOLLAR|CENTS|PRISON|YEARS|RED|GPS|WORST/.test(s)?P.must:P.cream)))}
const V={short1:[
()=>{GREEN();rain(18);const h=Math.abs(Math.sin(T*7));R(540,1300-h*50,1.35,'happy',{L:[-190,-370],R:[190,-370]});big('RICH!',320,190,P.cream)},
()=>{NIGHT();R(540,1300,1.05,'smug',{L:[-150,-330],R:[150,-120],behind:()=>K.bag(c,-205,-400,1)});big('$4,213',370,230,P.cash,A(1,.55));tag('average, FBI 2019',540,530,42)},
()=>{NIGHT();R(540,1300,1.35,'shock');big('+ PRISON',330,150,P.red,A(2,.5))},
()=>{c.fillStyle='#16304F';c.fillRect(0,0,W,H);R(540,1300,1.3,'sad',{jail:1});c.save();c.translate(0,220);bars(160,760,7,eo(A(3,.55)/.3));c.restore();big('9 YEARS',290,190,P.red,A(3,.55));tag('federal robbery average, FY2025',540,460,36)},
()=>{TEAL();PN(560,1330,1.25,'smug',{type:1,txt:'...'});tx(c,'$4,213',540,260,140,P.cash);tx(c,'/ 78,840 hours',540,400,70,P.cream,'Mono')},
()=>{DARK();big('5¢',480,420,P.red,A(5,.45));tag('per hour',540,730,64);R(540,1330,.75,'shock',{L:[-170,-390],R:[180,-390]})},
()=>{TEAL();bar(330,12,P.red,'5¢','robber',1);bar(760,760,P.cashD,'$7.25','minimum wage',eo(L(6)/.7));R(320,1035,.75,'sad',{look:[.8,-.3]})},
()=>{RED();K.receipt(c,140,190,800,440);tx(c,'EMPLOYEE',540,290,88,P.ink);tx(c,'OF THE YEAR',540,390,88,P.ink);if(A(7,.5)>0)pop(A(7,.5),540,530,()=>tx(c,'(WORST PAID)',540,530,76,P.red));R(540,1310,1.0,'sad')},
()=>{GREEN();rain(18);const h=Math.abs(Math.sin(T*7));R(540,1300-h*50,1.35,'happy',{L:[-190,-370],R:[190,-370]});big('RICH!',320,190,P.cream)}],
short2:[
()=>{RED();stack(540,900,2.4);for(const d of [-1,1]){const y=700+Math.sin(T*9)*8;ell(c,540+d*110,y,62,68,P.white,12);ell(c,540+d*110+Math.sin(T*3)*18,y+10,26,28,P.ink,0);c.strokeStyle=P.ink;c.lineWidth=26;c.lineCap='round';c.beginPath();c.moveTo(540+d*190,y-140);c.lineTo(540+d*50,y-80);c.stroke()}big("DON'T TRUST IT",320,104,P.cream)},
()=>{TEAL();tag('1. BAIT MONEY',540,260,68,P.red);c.save();c.translate(540,620);c.rotate(-.05);shape(c,()=>c.roundRect(-440,-210,880,420,24),P.cash,14);ell(c,0,20,115,125,P.cream,10);tx(c,'$',0,26,150,P.cashD);c.fillStyle=P.must;c.fillRect(60,-180,350,72);tx(c,'MF 4213 0506',235,-141,44,P.ink,'Mono');c.restore();PN(560,1340,.75,'smug',{look:[0,-.8],txt:'0506'})},
()=>{DARK();tag('2. DYE PACK',540,260,68,P.red);const o=eo(A(2,.5)/.4);stack(540,1050,1.9);c.save();c.translate(0,-230*o);stack(540,930,1.9);c.restore();if(o>0){shape(c,()=>c.roundRect(280,895,520,130,18),'#3A3A52');shape(c,()=>c.roundRect(320,920,250,80,10),P.red,7);tx(c,'DYE',445,962,54,P.cream);ell(c,680,960,26,26,Math.sin(T*12)>0?P.red:'#5a1a14',6)}},
()=>{NIGHT();c.save();c.translate(270,240);bank(270,T);c.restore();R(lerp(480,640,cl(L(3)/2)),1310,1.0,'happy',{walk:T*12,look:[.8,0],L:[-150,-330],behind:()=>K.bag(c,-205,-400,1)});big('00:10',300,200,P.red,A(3,.55))},
()=>{const t=L(4),d=l(4).e-l(4).s,z=t-1.75;if(z<0){NIGHT();const n=t<d*.33?3:t<d*.66?2:1;R(540,1310,1.2,'shock',{look:[0,-.5]});ot(c,''+n,540,390,430,P.red)}else{c.fillStyle='#F7D9D3';c.fillRect(0,0,W,H);splat(540,850,lerp(60,1500,eo(z/.4)),15);pop(z,540,800,()=>ot(c,'POOF!',540,800,240,P.cream))}},
()=>{MUST();dyed(()=>R(540,1310,1.35,'sad',{look:[0,.2]}));splat(200,560,80);splat(880,480,60);splat(420,1100,60);splat(650,1170,45);big('RUINED',300,180,P.red,A(5,.3))},
()=>{DARK();tag('3. GPS TRACKER',540,260,68,P.red);K.bag(c,540,850,2.6);if(A(6,.45)>0){tracker(540,860,1.8);waves(540,860,L(6))}},
()=>{NIGHT();R(540,1310,1.3,'smug',{look:[.8,0],L:[-150,-330],behind:()=>K.bag(c,-205,-400,1)});big('EASY MONEY',320,130,P.cash)},
()=>{NIGHT();R(700,1310,1.05,A(8,.5)>0?'shock':'smug',{walk:T*8,look:[-.9,0]});const y=880+Math.sin(T*9)*16;K.bill(c,220,y,Math.sin(T*9)*.1,2.6);for(const d of [-1,1]){ell(c,220+d*42,y-66,32,34,P.white,8);ell(c,230+d*42,y-64,14,15,P.ink,0)}big('HELLO AGAIN',320,128,P.cream,A(8,.2))}],
short3:[
()=>{BR();N('fox',540,1310,1.45,{mood:'smug',look:[Math.sin(T*2)*.6,0]});big('THE BEST?',310,150,P.must)},
()=>{BR();const q=[['30 YEARS',.3],['50+ BANKS',.52],['$2,000,000',.78]];big('CARL GUGASIAN',240,100,P.must);q.forEach(([s,k],i)=>pop(A(1,k),540,400+i*140,()=>ot(c,s,540,400+i*140,120,i===2?P.cash:P.cream)));N('fox',540,1330,.95,{mood:'smug'})},
()=>{TEAL();PN(560,1330,1.35,'smug',{type:1,txt:'$2M'});big("LET'S CHECK",300,130,P.cream)},
()=>{TEAL();rain(8);big('$67,000',370,200,P.cash,A(3,.55));tag('per year',540,520,56);N('fox',540,1320,1.15,{mood:'happy'})},
()=>{c.fillStyle='#16304F';c.fillRect(0,0,W,H);N('fox',540,1310,1.25,{mood:'sad',shirt:'#F08A2C'});c.save();c.translate(0,220);bars(160,760,7,eo(A(4,.6)/.3));c.restore();big('+15 YEARS',300,160,P.red,A(4,.55))},
()=>{NIGHT();big('$67,000',250,110,'#8a8aa8');if(A(5,.2)>0){c.fillStyle=P.red;c.fillRect(250,242,580*eo(A(5,.2)/.3),18)}big('$44,000',480,200,P.red,A(5,.35));N('fox',540,1320,1.1,{mood:'shock'})},
()=>{TEAL();bar(310,500,P.red,'$44K','robber',1);bar(770,728,P.cashD,'$64K','worker, 2026',eo((L(6)-.4)/.8));big('PER YEAR',270,120,P.cream)},
()=>{DARK();N('fox',310,1310,1.05,{mood:'sad',look:[.8,0]});N('kid',780,1310,1.05,{shirt:'#4C7FA3',tie:P.red,mood:'happy',L:[-130,-130],R:[130,-330+Math.sin(T*9)*20]});big('GET A JOB',330,160,P.must,A(7,.7))}]};
const n=process.argv[2];J=JSON.parse(fs.readFileSync(`build/${n}.json`));const cv=D.createCanvas(W,H),x=cv.getContext('2d');c=x;
const fr=t=>{T=t;D.use(x,t);x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;let i=0;J.lines.forEach((q,j)=>{if(t>=q.s-.1)i=j});const f=t-(i?l(i).s-.1:-9);x.save();const z=1+.03*io(f/4);x.translate(540,850);x.scale(z,z);x.translate(-540,-850);V[n][i]();x.restore();if(f<.17){x.fillStyle=P.red;x.beginPath();const a=lerp(0,1400,f/.17);x.moveTo(a,0);x.lineTo(1500,0);x.lineTo(1500,H);x.lineTo(a-250,H);x.fill()}cap();
 if(n==='short3'&&i>=3&&i!==4)D.h.tx(x,'not adjusted for inflation',60,1660,30,P.cream,'Mono','left')};
(async()=>{if(process.argv[3]==='sheet'){const s=D.createCanvas(6*300,3*533),g=s.getContext('2d');J.lines.forEach((q,i)=>[.45,1].forEach((k,j)=>{const m=i*2+j;fr(lerp(q.s,q.e+(k===1?.05:0),k));g.drawImage(cv,(m%6)*300,Math.floor(m/6)*533,296,529)}));fs.writeFileSync(`build/${n}.png`,s.toBuffer('image/png'));return}
const p=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',`${W}x${H}`,'-r','30','-i','-','-i',`build/${n}-mix.wav`,'-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-threads','1','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',`../../out/crime-receipt-01-${n}.mp4`],{stdio:['pipe','inherit','inherit']});
for(let f=0;f<J.total*30;f++){fr(f/30);if(!p.stdin.write(Buffer.from(cv.data())))await new Promise(r=>p.stdin.once('drain',r))}p.stdin.end();await new Promise(r=>p.on('close',r))})();
