// Characters and drawing helpers. All characters share one face rig: mood, look direction, blink, mouth.
const {createCanvas,GlobalFonts,Path2D}=require('@napi-rs/canvas');const path=require('path');
GlobalFonts.registerFromPath(path.join(__dirname,'../../node_modules/@fontsource/montserrat/files/montserrat-latin-900-normal.woff2'),'M');
GlobalFonts.registerFromPath(path.join(__dirname,'../../node_modules/@fontsource/montserrat/files/montserrat-latin-700-normal.woff2'),'MB');
const INK='#17101f';let x;const cache={};
const p2=d=>cache[d]||(cache[d]=new Path2D(d));
const setCtx=c=>{x=c;x.lineJoin='round';x.lineCap='round'};
function P(d,fill,w=9,s=INK){const p=p2(d);if(fill){x.fillStyle=fill;x.fill(p)}if(w){x.lineWidth=w;x.strokeStyle=s;x.stroke(p)}}
function E(cx,cy,rx,ry,fill,w=9,s=INK){x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);if(fill){x.fillStyle=fill;x.fill()}if(w){x.lineWidth=w;x.strokeStyle=s;x.stroke()}}
function R(a,b,w,h,r,fill,lw=9,s=INK){x.beginPath();x.roundRect(a,b,w,h,r);if(fill){x.fillStyle=fill;x.fill()}if(lw){x.lineWidth=lw;x.strokeStyle=s;x.stroke()}}
function L(pts,w,col,ink=9){const go=()=>{x.beginPath();x.moveTo(...pts[0]);if(pts.length===3)x.quadraticCurveTo(...pts[1],...pts[2]);else for(const p of pts.slice(1))x.lineTo(...p);x.stroke()};if(ink){x.strokeStyle=INK;x.lineWidth=w+ink*2;go()}x.strokeStyle=col;x.lineWidth=w;go()}
function at(px,py,s,r,f){x.save();x.translate(px,py);x.rotate(r||0);Array.isArray(s)?x.scale(...s):x.scale(s,s);f();x.restore()}
function T(s,px,py,size,fill='#fff',o={}){x.save();x.font=`${size}px ${o.b?'MB':'M'}`;x.textAlign=o.al||'center';x.textBaseline='middle';if(o.st!==0){x.strokeStyle=o.sc||'#0d0812';x.lineWidth=o.st||size*.2;x.strokeText(s,px,py)}x.fillStyle=fill;x.fillText(s,px,py);x.restore()}

const MOOD={ // [eye rx,ry, lid 0..1, pupil r, brow outer y, brow inner y, closed mouth]
 worry:[37,42,0,11,-42,-64,'grit'],shock:[42,50,0,8,-62,-78,'o'],cool:[34,32,.3,15,-50,-38,'smirk'],happy:[34,37,.06,17,-62,-66,'smile'],
 sad:[34,34,.3,15,-40,-62,'frown'],angry:[35,32,.24,12,-64,-36,'frown'],flat:[34,32,.38,14,-54,-54,'flat'],tired:[34,34,.42,14,-48,-60,'smile'],
 smug:[29,22,.36,11,-60,-46,'smirk'],strain:[36,36,.12,10,-60,-36,'grit']};
const C={
 eli:{skin:'#f2b27e',shade:'#d98d5b',hair:'#c8432b',hi:'#ec6b3d',brow:INK,face:'M-116,-40 C-120,60 -84,124 0,126 C84,124 120,60 116,-40 C100,-130 -100,-130 -116,-40Z',freck:1,
  front:'M-118,-20 C-150,-70 -128,-120 -104,-128 C-112,-160 -84,-178 -62,-166 C-58,-214 -10,-232 22,-236 C8,-214 16,-204 28,-200 C52,-222 84,-216 104,-200 C86,-192 84,-180 90,-168 C126,-164 140,-128 126,-102 C146,-80 136,-40 118,-18 C112,-50 98,-66 82,-76 C60,-60 40,-62 24,-80 C0,-56 -30,-56 -46,-78 C-66,-60 -104,-60 -118,-20Z',
  shine:'M-84,-118 C-70,-150 -40,-150 -26,-190 M14,-130 C20,-164 44,-176 66,-184 M94,-120 C104,-130 104,-142 98,-148'},
 junie:{skin:'#f5bd8b',shade:'#df9a68',hair:'#d8522f',hi:'#f58049',brow:'#8d2c18',fem:1,freck:1,face:'M-112,-40 C-120,62 -80,116 0,118 C80,116 120,62 112,-40 C96,-130 -96,-130 -112,-40Z',
  back:'M-104,-70 C-190,-130 -240,-70 -214,-10 C-206,30 -230,50 -216,82 C-170,74 -146,20 -112,-10Z M104,-70 C190,-130 240,-70 214,-10 C206,30 230,50 216,82 C170,74 146,20 112,-10Z',
  front:'M-116,-14 C-140,-110 -70,-160 0,-158 C70,-160 140,-110 116,-14 C108,-46 100,-62 88,-74 C50,-58 -40,-60 -62,-96 C-70,-70 -104,-50 -116,-14Z',shine:'M-60,-122 C-36,-138 -10,-140 14,-138',glass:1,ties:1},
 mom:{skin:'#eead7c',shade:'#cf8656',hair:'#8e3020',hi:'#b94c30',brow:'#5e1d12',fem:1,bags:1,face:'M-106,-40 C-112,56 -70,126 0,128 C70,126 112,56 106,-40 C92,-130 -92,-130 -106,-40Z',
  back:'M-20,-150 C-70,-190 -50,-250 8,-246 C62,-248 82,-190 36,-150Z M-112,-40 C-140,20 -120,70 -96,72 L-80,-40Z M112,-40 C140,20 120,70 96,72 L80,-40Z',
  front:'M-112,6 C-146,-110 -80,-172 0,-170 C80,-172 146,-110 112,6 C106,-50 76,-86 20,-104 C-20,-78 -92,-62 -112,6Z',shine:'M-70,-122 C-50,-142 -24,-150 0,-148'},
 dad:{skin:'#e5a26e',shade:'#c67f4e',hair:'#a3452f',hi:'#c46a4c',brow:'#6f2a1b',stub:1,face:'M-122,-50 C-128,30 -124,92 -84,124 C-50,146 50,146 84,124 C124,92 128,30 122,-50 C104,-134 -104,-134 -122,-50Z',
  front:'M-124,-10 C-146,-90 -112,-160 -40,-160 C10,-184 112,-164 128,-100 C138,-70 132,-30 124,-10 C118,-40 112,-60 100,-78 C50,-96 -40,-100 -92,-84 C-108,-66 -118,-40 -124,-10Z',shine:'M-70,-126 C-40,-140 0,-142 40,-138'},
 voss:{skin:'#f0c3a0',shade:'#cf9a78',hair:'#2b2b3d',hi:'#5a5c78',brow:'#1d1d2b',face:'M-100,-50 C-104,40 -80,110 -34,146 C-14,156 14,156 34,146 C80,110 104,40 100,-50 C86,-134 -86,-134 -100,-50Z',
  front:'M-104,10 C-132,-90 -96,-176 -6,-176 C92,-184 132,-100 104,10 C104,-40 96,-74 78,-92 C30,-112 -44,-108 -78,-86 C-96,-64 -102,-30 -104,10Z',shine:'M-70,-116 C-34,-152 24,-152 66,-122 M-50,-140 C-20,-160 16,-160 44,-150',grey:1},
 cust:{skin:'#f6c39c',shade:'#dc9a72',hair:'#e9b93c',hi:'#ffdd74',brow:'#9a6a10',fem:1,lips:1,face:'M-114,-40 C-120,60 -80,126 0,128 C80,126 120,60 114,-40 C98,-130 -98,-130 -114,-40Z',
  front:'M-118,0 C-140,-90 -90,-140 0,-140 C90,-140 140,-90 118,0 C110,-50 70,-84 0,-84 C-70,-84 -110,-50 -118,0Z',curl:1}};
const HOOD=(who)=>({
 eli(){P('M-30,-20 V115 H30 V-20Z',C.eli.shade);P('M-62,30 C-126,44 -150,90 -156,170 L-172,520 H172 L156,170 C150,90 126,44 62,30 L0,80Z','#2f6fd0');P('M-62,30 L0,80 L62,30 L52,520 H-52Z','#f4efe6');P('M-34,110 Q0,132 34,110',0,7,'#c9c0b2');P('M-62,30 L-92,110 L-44,190 L-20,70Z M62,30 L92,110 L44,190 L20,70Z','#1f4c9a');patch(98,190)},
 strong(){P('M-58,-34 C-60,20 -90,36 -120,46 L0,130 L120,46 C90,36 60,20 58,-34Z',C.eli.shade);P('M-110,34 C-190,40 -222,90 -214,150 L-150,520 H150 L214,150 C222,90 190,40 110,34 L0,84Z','#f4efe6');P('M-128,176 Q-60,216 -4,172 Q60,216 128,176 M0,96 V176',0,9,'#b9ae9d');P('M-40,250 Q0,264 40,250 M-38,310 Q0,324 38,310 M0,230 V400',0,7,'#cfc5b6');
  P('M-110,34 C-216,34 -262,90 -262,170 C-290,230 -276,300 -250,350 L-170,520 L-118,520 L-134,240 C-166,180 -120,90 -70,56Z M110,34 C216,34 262,90 262,170 C290,230 276,300 250,350 L170,520 L118,520 L134,240 C166,180 120,90 70,56Z','#2f6fd0');P('M-248,190 C-214,220 -178,214 -160,186 M248,190 C214,220 178,214 160,186',0,10,'#1f4c9a');P('M-110,34 L-150,116 L-104,176 L-54,64Z M110,34 L150,116 L104,176 L54,64Z','#1f4c9a');patch(196,142)},
 junie(){P('M-24,-20 V105 H24 V-20Z',C.junie.shade);P('M-50,36 C-110,46 -124,90 -130,150 L-140,520 H140 L130,150 C124,90 110,46 50,36 Q0,66 -50,36Z','#fff');x.save();x.clip(p2('M-50,36 C-110,46 -124,90 -130,150 L-140,520 H140 L130,150 C124,90 110,46 50,36 Q0,66 -50,36Z'));for(let i=0;i<8;i++){x.fillStyle='#f06a8a';x.fillRect(-160,70+i*56,320,26)}x.restore();P('M-50,36 C-110,46 -124,90 -130,150 L-140,520 H140 L130,150 C124,90 110,46 50,36 Q0,66 -50,36Z',0);P('M-84,160 H84 V520 H-84Z M-84,164 L-66,50 M84,164 L66,50','#f3b526');L([[-78,165],[-66,56]],18,'#f3b526',7);L([[78,165],[66,56]],18,'#f3b526',7);E(-74,176,9,9,'#fff',5);E(74,176,9,9,'#fff',5)},
 mom(){P('M-26,-20 V115 H26 V-20Z',C.mom.shade);P('M-56,34 C-126,46 -146,96 -150,170 L-160,520 H160 L150,170 C146,96 126,46 56,34 L0,96Z','#2aa79b');P('M-56,34 L0,96 L56,34 L84,70 L0,160 L-84,70Z','#fff');R(-118,190,92,40,8,'#fff',6);T('ROSA',-72,211,24,'#17705f',{st:0})},
 dad(){P('M-54,-10 V125 H54 V-10Z',C.dad.shade);P('M-80,34 C-190,50 -214,110 -220,190 L-226,520 H226 L220,190 C214,110 190,50 80,34 L0,92Z','#8b3140');for(const k of[-170,-110,110,170])L([[k,100],[k,520]],12,'#6a2030',0);for(const k of[180,280,380])L([[-214,k],[214,k]],10,'#a9505c',0);P('M-80,34 C-190,50 -214,110 -220,190 L-226,520 H226 L220,190 C214,110 190,50 80,34',0);P('M-80,34 L0,92 L80,34 L64,520 H-64Z','#d9d4cb')},
 young(){this.dad();P('M-80,34 C-230,30 -270,120 -262,200 L-190,520 H190 L262,200 C270,120 230,30 80,34 L0,90Z','#2f6fd0');P('M-80,34 L0,90 L80,34 L70,520 H-70Z','#f4efe6');P('M-80,34 L-118,116 L-64,180 L-28,76Z M80,34 L118,116 L64,180 L28,76Z','#1f4c9a');patch(160,180)},
 voss(){P('M-30,10 V135 H30 V10Z',C.voss.shade);P('M-60,44 C-156,62 -178,110 -186,190 L-204,520 H204 L186,190 C178,110 156,62 60,44 L0,110Z','#f3e6c8');P('M-60,44 L0,150 L60,44 L40,520 H-40Z','#fff');P('M-18,100 H18 L30,300 L0,340 L-30,300Z','#7a2bb0',7);P('M-60,44 L-124,140 L-74,170 L-96,206 L-24,420 L0,150Z M60,44 L124,140 L74,170 L96,206 L24,420 L0,150Z','#e2cfa2')},
 cust(){P('M-28,-20 V115 H28 V-20Z',C.cust.shade);P('M-60,34 C-140,46 -160,100 -164,180 L-176,520 H176 L164,180 C160,100 140,46 60,34 L0,130Z','#ff7fb0');P('M-60,34 L-90,70 L0,250 L90,70 L60,34 L0,150Z','#ffc2da')}}[who]);
function patch(a,b){R(a-42,b-20,84,40,20,'#fff',6);T('FRANK',a,b+1,18,'#c8321f',{st:0})}
function head(k,o){const c=C[k],m=MOOD[o.mood||'flat'],[rx,ry,lid0,pr,bo,bi,mo]=m,lk=o.look||[0,0],op=o.open||0;
 if(c.back){P(c.back,c.hair)}if(c.ties){E(-128,-46,17,17,'#2fc1c9',7);E(128,-46,17,17,'#2fc1c9',7)}
 for(const s of[-1,1]){E(s*120,16,25,32,c.skin);L([[s*126,6],[s*118,14]],6,c.shade,0)}
 if(c.curl)for(const [a,b] of[[-110,-90],[110,-90],[-60,-140],[60,-140],[0,-160]])E(a,b,42,36,c.hair);
 P(c.face,c.skin);x.save();x.clip(p2(c.face));x.globalAlpha=.5;x.fillStyle=c.shade;x.beginPath();x.moveTo(140,-60);x.quadraticCurveTo(84,70,-10,140);x.lineTo(140,160);x.fill();if(c.stub){x.globalAlpha=.28;x.fillStyle='#5a3324';x.beginPath();x.moveTo(-130,50);x.quadraticCurveTo(-60,34,-40,62);x.quadraticCurveTo(0,44,40,62);x.quadraticCurveTo(60,34,130,50);x.lineTo(130,160);x.lineTo(-130,160);x.fill()}x.restore();
 P(c.face,0);
 for(const s of[-1,1]){const ex=s*46,lid=Math.min(1,Math.max(lid0,o.blink||0));
  if(c.bags)L([[ex-24,48],[ex,56],[ex+24,48]],6,c.shade,0);
  if(lid>.95){L([[ex-rx,4],[ex,18],[ex+rx,4]],9,INK,0);continue}
  x.save();x.beginPath();x.ellipse(ex,2,rx,ry,0,0,7);x.fillStyle='#fff';x.fill();x.clip();
  E(ex+lk[0]*rx*.5,4+lk[1]*ry*.5,pr,pr,INK,0);E(ex+lk[0]*rx*.5+pr*.35,4+lk[1]*ry*.5-pr*.35,pr*.32,pr*.32,'#fff',0);
  if(lid>0){x.fillStyle=c.skin;x.fillRect(ex-60,2-ry-6,120,(ry*2+6)*lid+6);L([[ex-60,2-ry+ry*2*lid],[ex+60,2-ry+ry*2*lid]],8,INK,0)}x.restore();E(ex,2,rx,ry,0,7);
  if(c.fem)L([[ex+s*(rx-4),-8],[ex+s*(rx+14),-20]],7,INK,0)}
 if(c.freck)for(const [a,b] of[[-80,52],[-66,62],[-88,68],[72,54],[86,64],[66,68]])E(a,b,5,5,c.shade,0);
 P('M-9,40 Q8,56 20,40',0,7);
 if(k==='eli')at(4,32,1,-.14,()=>{R(-30,-10,60,20,9,'#fff3dc',5);x.fillStyle='#f0c9a0';x.fillRect(-9,-7,18,14)});
 if(k==='voss')P('M-34,70 Q-14,58 0,66 Q14,58 34,70',0,7,'#2b2b3d');
 // mouth
 const my=k==='voss'?94:84;
 if(op>.1){const w=26+op*12,h=7+op*26;x.save();x.beginPath();x.ellipse(2,my,w,h,0,0,7);x.fillStyle='#5b1220';x.fill();x.clip();x.fillStyle='#fff';x.fillRect(-60,my-h-2,120,h*.55);E(2,my+h*.9,w*.7,h*.6,'#e8646c',0);x.restore();E(2,my,w,h,0,c.lips?11:8,c.lips?'#c22d4e':INK)}
 else if(mo==='grit'){P('M-44,88 Q-34,66 0,68 Q36,66 44,88 Q30,102 0,100 Q-32,102 -44,88Z','#fff',7);P('M-22,70 V100 M0,68 V100 M22,70 V100 M-42,86 H42',0,4)}
 else if(mo==='o')E(2,90,20,25,'#5b1220',8);
 else P({smile:'M-36,78 Q0,108 38,78',flat:'M-30,86 H32',frown:'M-32,96 Q0,72 34,96',smirk:k==='voss'?'M-32,98 Q14,108 42,84':'M-30,80 Q14,104 54,68'}[mo],0,9,c.lips?'#c22d4e':INK);
 if(c.front)P(c.front,c.hair);if(c.shine)P(c.shine,0,12,c.hi);if(c.grey){P('M-104,4 C-108,-30 -100,-60 -90,-72 L-84,-40Z M104,4 C108,-30 100,-60 90,-72 L84,-40Z','#b9bccd',5)}
 if(c.curl)for(const [a,b] of[[-84,-96],[-28,-122],[28,-122],[84,-96]])at(a,b,1,a/200,()=>{R(-24,-20,48,40,14,'#ff7fb0',7);L([[-10,-14],[-10,14]],5,'#fff',0);L([[10,-14],[10,14]],5,'#fff',0)});
 for(const s of[-1,1])L([[s*90,bo],[s*56,Math.min(bo,bi)-8],[s*20,o.mood==='cool'&&s>0?-56:bi]],k==='dad'?20:14,c.brow,0);
 if(c.glass){for(const s of[-1,1])E(s*47,2,48,48,'rgba(190,235,255,.16)',9,'#3a2350');L([[-4,-4],[4,-4]],9,'#3a2350',0)}
 if(o.sweat)for(const [a,b,s] of[[150,-60,1],[-150,-20,.85]]){const d=((o.t||0)*60+a)%50;at(a,b+d,s,0,()=>P('M0,-14 q22,34 0,42 q-22,-8 0,-42Z','#8fe0ff',6))}}
// Full bust: head centre at px,py
function who(k,px,py,s,o={}){const t=o.t||0,ph=k.length*1.7,b=Math.sin(t*2.1+ph)*3;const cyc=(t+ph)%3.4;const blink=cyc<.12&&o.mood!=='shock'?1:0;
 at(px,py,s,0,()=>{at(0,112+b*.4,1,0,()=>HOOD(o.body||k).call({dad(){}}));at(0,b+(o.open||0)*-5,1,(o.tilt||0)+Math.sin(t*1.3+ph)*.012,()=>head(k,{blink,...o}))})}
function hand(a,b,r,col){E(a,b,r,r*.92,col);L([[a-r*.2,b-r*.4],[a+r*.45,b-r*.35]],5,INK,0);L([[a-r*.1,b+r*.05],[a+r*.5,b+r*.1]],5,INK,0)}
module.exports={createCanvas,setCtx,INK,P,E,R,L,T,at,who,head,hand,C,patch,p2,ctx:()=>x};
