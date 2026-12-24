const D=require('./draw.js'),fs=require('fs'),{spawn}=require('child_process');const W=1080,H=1920,RED='#EF4444',GRN='#22C55E',YEL='#FACC15',WH='#F8FAFC',MUT='#94A3B8',PAN='#1E293B',BG='#0F172A';
const {house,pop,up,al,eo,io,cl,lerp,money,tx,rr,state,person,check}=D.api();let c,J,T;const L=i=>T-J.lines[i].s,C=(i,j)=>T-J.lines[i].ch[j][0];
function bg(){const g=c.createRadialGradient(540,700,60,540,900,1300);g.addColorStop(0,'#22355F');g.addColorStop(1,'#0B1120');c.fillStyle=g;c.fillRect(0,0,W,H);for(let i=0;i<30;i++){c.globalAlpha=.06+.04*(i%3);c.fillStyle='#93C5FD';c.beginPath();c.arc((i*397+T*(8+i%7))%W,(((i*311-T*(9+i%5)*2)%H)+H)%H,3+i%5,0,7);c.fill()}c.globalAlpha=1}
const src=s=>tx(s,60,1610,24,MUT,600,'left');
function cap(){for(const l of J.lines)for(let i=0;i<l.ch.length;i++){const [a,b,s]=l.ch[i],e=i<l.ch.length-1?b:l.e+.2;if(T>=a&&T<e){const words=s.split(' '),R=[''];c.font='74px M900';for(const w of words){const q=(R.at(-1)+' '+w).trim();if(c.measureText(q).width>820&&R.at(-1))R.push(w);else R[R.length-1]=q}
 pop(T-a+.06,520,1390,()=>{R.forEach((r,k)=>{const y=1390+(k-(R.length-1)/2)*92;c.font='74px M900';c.textAlign='center';c.textBaseline='middle';c.lineWidth=18;c.lineJoin='round';c.strokeStyle='#050914';c.strokeText(r,520,y);tx(r,520,y,74,/\$|%/.test(r)?YEL:WH,900)})},.22)}}}
const V={
1(){pop(T+.3,540,230,()=>{rr(110,160,860,150,40,YEL);tx('SAME SALARY',540,238,100,BG,900)});
 const col=(x,n,k,v,li,cl_)=>{pop(T+.2,x,560,()=>{if(L(2)>0&&C(2,k)>0)pop(C(2,k),x,510,()=>state(n,x,500,330,cl_));else person(x,530,1.7,'#93C5FD')});
  if(C(2,k)>0)up(C(2,k),()=>tx(n.toUpperCase(),x,725,54,cl_,900));
  pop(T,x,880,()=>check(x,880,.98,'$100,000','#334155'));
  if(L(li)>0)up(L(li),()=>{const q=io((C(li,1)-.1)/1);tx('FEELS LIKE',x,1040,38,MUT,700);tx(money(lerp(100000,v,q)),x,1130,96,cl_,900)})};
 col(285,'California',0,90334,3,RED);col(795,'Arkansas',1,115075,4,GRN);
 if(L(5)>.0)up(L(5)-.4,()=>src('Source: BEA regional price parities, 2024'))},
2(){const intro=1-cl(L(1)/.3);if(intro>0)al(intro,()=>{pop(T+.3,285,600,()=>{house(265,600,2.1,RED);tx('HAWAII',265,850,72,RED,900)});pop(T+.1,540,600,()=>tx('OR',530,600,70,YEL,900));for(let i=0;i<4;i++)pop(C(0,1)-i*.12,795,600,()=>house(715+(i%2)*200,530+(i>>1)*200,1,GRN));pop(C(0,1),795,850,()=>tx('MISSISSIPPI',805,850,62,GRN,900))});
 const o=1-cl(L(3)/.3);if(L(1)>0&&o>0)al(o,()=>{[[1,300,'HAWAII',830480,RED],[2,780,'MISSISSIPPI',194885,GRN]].forEach(([i,x,n,v,k])=>up(L(i),()=>{const q=eo((L(i)-.4)/1.4),h=v/830480*560*q;rr(x-170,1060-h,340,h,[24,24,0,0],k);house(x,1060-h-76,1.2,WH,k);tx(money(v*q),x,1060-h-272,76,WH,900);tx(n,x,1130,60,k,900)}))});
 const p=1-cl(L(5)/.3);if(L(3)>0&&p>0)al(p,()=>{pop(L(3),540,400,()=>{house(540,400,2.2,RED);tx('1 HOME IN HAWAII',540,585,60,WH,900)});pop(C(3,1)-.1,540,680,()=>tx('=',540,680,110,YEL,900));for(let i=0;i<4;i++)pop(C(3,1)-i*.22,170+i*246,860,()=>house(170+i*246,870,1.25,GRN));pop(C(3,1)-.9,540,1000,()=>tx('4 HOMES IN MISSISSIPPI',540,1005,60,GRN,900));pop(C(4,1),540,1130,()=>{rr(170,1070,740,120,60,YEL);tx('+ $50,940 LEFT',540,1132,72,BG,900)})});
 const r=1-cl(L(6)/.3);if(L(5)>0&&r>0)al(r,()=>{pop(L(5),540,300,()=>tx('THE CATCH',540,290,140,RED,900));up(C(5,1),()=>{state('Mississippi',540,740,560,GRN);tx('LOW PRICES',540,1090,72,GRN,900)});up(C(5,2),()=>tx('LOW INCOMES',540,1190,72,RED,900))});
 if(L(6)>0){pop(L(6),540,440,()=>{rr(110,220,860,440,50,PAN,RED,6);house(300,480,1.8,RED);tx('1 IN',660,390,80,WH,900);tx('HAWAII',660,490,90,RED,900)});pop(C(6,1),540,940,()=>{rr(110,730,860,440,50,PAN,GRN,6);for(let i=0;i<4;i++)house(230+(i%2)*160,900+(i>>1)*170,.85,GRN);tx('4 IN',700,900,80,WH,900);tx('MISSISSIPPI',700,1000,64,GRN,900)})}
 if(L(1)>0&&L(5)<0)src('Source: Zillow typical home values, Q3 2026')},
3(){pop(T+.3,540,250,()=>{rr(110,170,860,150,40,YEL);tx('SAME LIFESTYLE?',540,248,76,BG,900)});
 pop(T+.2,540,560,()=>{rr(90,390,900,330,44,PAN,RED,6);state('California',250,555,250,RED);tx('CALIFORNIA',670,480,60,RED,900);tx('$100,000',670,595,112,WH,900)});
 if(L(1)>0)pop(L(1),540,960,()=>{const ok=L(3)>0;rr(90,800,900,330,44,PAN,GRN,6);state('Arkansas',250,965,230,GRN);tx('ARKANSAS',670,890,60,GRN,900);
  if(L(2)<0)tx('$ ? ? ?',670,1005,112,WH,900);else if(!ok){const s=C(2,1)>0?'$90,000':'$100,000',u=C(2,1)>0?C(2,1):L(2);tx(s,670,1005,112,MUT,900);c.strokeStyle=RED;c.lineWidth=16;c.beginPath();c.moveTo(400,1005);c.lineTo(400+540*eo((u-.35)/.3),1005);if(u>.35)c.stroke()}else pop(L(3),670,1005,()=>tx('$78,500',670,1005,128,YEL,900))});
 const pill=(i,j,s,k)=>{const n=J.lines[i+1];const f=1-cl((T-n.s)/.2);if(C(i,j)>0&&f>0)al(f,()=>pop(C(i,j),540,1190,()=>{rr(170,1145,740,92,46,k);tx(s,540,1192,52,k==RED?WH:BG,900)}))};
 pill(4,1,'PRICES: -21.5%',GRN);pill(5,1,'= A RAISE',GRN);pill(6,1,'LESS = YOU LOSE',RED);
 if(L(3)>0)src('Calculated from BEA regional price parities, 2024')}};
(async()=>{await D.init();const [,,n,mode]=process.argv;J=JSON.parse(fs.readFileSync(`build/${n}.json`));const cv=D.createCanvas(W,H);c=cv.getContext('2d');D.setc(c);const fr=t=>{T=t;c.globalAlpha=1;bg();V[n]();cap()};
if(mode=='sheet'){const ts=J.lines.flatMap(l=>l.ch.map(h=>h[1]-.08)),o=D.createCanvas(6*320,Math.ceil(ts.length/6)*569),g=o.getContext('2d');ts.forEach((t,i)=>{fr(t);g.drawImage(cv,(i%6)*320,Math.floor(i/6)*569,316,565)});fs.writeFileSync(`build/sheet${n}.png`,o.toBuffer('image/png'));return}
const p=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s','1080x1920','-r','30','-i','-','-i',`build/${n}.wav`,'-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-af','loudnorm=I=-14:TP=-1.5','-ar','48000','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',mode],{stdio:['pipe','inherit','inherit']});
for(let f=0;f<J.total*30;f++){fr(f/30);if(!p.stdin.write(Buffer.from(cv.data())))await new Promise(r=>p.stdin.once('drain',r))}p.stdin.end();await new Promise(r=>p.on('close',r))})()
