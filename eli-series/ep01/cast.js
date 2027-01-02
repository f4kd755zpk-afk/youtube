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
worn:[34,34,.42,14,-46,-58,'flat'],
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
  front:'M-118,0 C-140,-90 -90,-140 0,-140 C90,-140 140,-90 118,0 C110,-50 70,-84 0,-84 C-70,-84 -110,-50 -118,0Z',curl:1},
 walt:{skin:'#8f5d3f',shade:'#6f4329',hair:'#8f2f2a',hi:'#b8453d',brow:'#f0ede6',mous:'#f0ede6',cap:1,bags:1,face:'M-114,-50 C-120,40 -104,96 -64,126 C-36,144 36,144 64,126 C104,96 120,40 114,-50 C98,-134 -98,-134 -114,-50Z',
  back:'M-118,-40 C-140,-10 -140,30 -112,44Z M118,-40 C140,-10 140,30 112,44Z',front:'M-124,-66 C-134,-200 134,-200 124,-66Z',shine:'M-74,-128 C-50,-156 -20,-162 6,-162'},
 waltY:{skin:'#8f5d3f',shade:'#6f4329',hair:'#1f1a20',hi:'#40353f',brow:'#1f1a20',mous:'#1f1a20',face:'M-114,-50 C-120,40 -104,96 -64,126 C-36,144 36,144 64,126 C104,96 120,40 114,-50 C98,-134 -98,-134 -114,-50Z',
  front:'M-120,-20 C-150,-100 -120,-176 0,-178 C120,-176 150,-100 120,-20 C112,-60 90,-84 0,-88 C-90,-84 -112,-60 -120,-20Z',shine:'M-74,-128 C-50,-150 -20,-154 6,-154'},
 oka:{skin:'#7a4a31',shade:'#5c3420',hair:'#e8862e',hi:'#ffd05a',brow:'#c9c4be',fem:1,bags:1,rings:1,face:'M-106,-40 C-112,56 -70,126 0,128 C70,126 112,56 106,-40 C92,-130 -92,-130 -106,-40Z',
  back:'M-30,-160 C-120,-250 -60,-280 0,-220 C60,-280 120,-250 30,-160Z',front:'M-114,-24 C-150,-130 -90,-200 0,-200 C90,-200 150,-130 114,-24 C90,-74 50,-92 0,-92 C-50,-92 -90,-74 -114,-24Z',shine:'M-96,-90 C-60,-130 40,-140 96,-90 M-84,-130 C-40,-168 40,-168 84,-130'},
 neigh:{skin:'#f0bd95',shade:'#d0956c',hair:'#6b5140',hi:'#8d6f5a',brow:'#5a4334',stub:1,face:'M-122,-50 C-128,30 -124,92 -84,124 C-50,146 50,146 84,124 C124,92 128,30 122,-50 C104,-134 -104,-134 -122,-50Z',
  back:'M-118,-50 C-146,-30 -146,30 -114,40Z M118,-50 C146,-30 146,30 114,40Z',shine:'M-20,-116 C-10,-150 10,-150 20,-120 M0,-116 V-146'},
 fore:{skin:'#d99a6c',shade:'#b97a4e',hair:'#7b7470',hi:'#a39c96',brow:'#6a625e',stub:1,bags:1,hat:1,body:'fore',mous:'#7b7470',face:'M-118,-50 C-124,40 -112,110 -70,134 C-40,146 40,146 70,134 C112,110 124,40 118,-50 C98,-134 -98,-134 -118,-50Z',back:'M-118,-40 C-138,-10 -136,30 -112,40Z M118,-40 C138,-10 136,30 112,40Z'},
 mov1:{skin:'#e8ab7b',shade:'#c98556',hair:'#f4f1ea',hi:'#fff',brow:'#4a2c1c',stub:1,vcap:1,body:'mover',face:'M-126,-50 C-132,40 -128,100 -90,130 C-50,150 50,150 90,130 C128,100 132,40 126,-50 C104,-134 -104,-134 -126,-50Z',front:'M-126,-56 C-134,-180 134,-180 126,-56 L170,-46 C150,-26 -60,-40 -126,-56Z'}};
C.mov2={...C.mov1,skin:'#a56d49',shade:'#845233',brow:'#241510'};C.mov3={...C.mov1,skin:'#f6cba6',shade:'#d8a077',brow:'#c98f35'};
C.pem={skin:'#eec3a4',shade:'#cf9a7c',hair:'#5c5668',hi:'#8a849a',brow:'#3a3546',fem:1,lips:1,face:C.mom.face,back:'M-112,-60 C-150,0 -146,70 -120,96 L-76,90 V-60Z M112,-60 C150,0 146,70 120,96 L76,90 V-60Z',front:C.mom.front,shine:C.mom.shine,rings:1};
C.drv={...C.mov1,skin:'#b98058',shade:'#95623f',hair:'#3f7a5a',hi:'#5c9a78',brow:'#2a1a12',vcap:0,body:'fore',phones:1};C.deal={...C.neigh,hair:'#3a3340',hi:'#5a5264',brow:'#2a2430',body:'voss',mous:'#3a3340'};
C.clk={skin:'#e9bd9b',shade:'#c9946f',hair:'#c9c9d6',hi:'#f2f2f8',brow:'#8f8fa0',glass:1,bags:1,face:C.voss.face,back:C.neigh.back,shine:C.neigh.shine};C.tel={...C.pem,skin:'#8f5d3f',shade:'#6f4329',hair:'#2a1a20',hi:'#4a303a',brow:'#1f1a20',body:'pem'};
C.gus={...C.mov1,skin:'#dfa678',shade:'#bb7f54',brow:'#d9d6d0',mous:'#e6e3dc',bags:1,stub:0};
C.doc={...C.tel,skin:'#b87a50',shade:'#935a38',hair:'#1f1a28',hi:'#463c58',brow:'#1f1a28',glass:1,rings:0,body:'coat'};
// people of episode 6. CREW.on: everybody wears the orange company shirt
const CREW={on:0};
C.nico={skin:'#d79c68',shade:'#b27a48',hair:'#2a1c2c',hi:'#5a4260',brow:'#1d1420',face:C.eli.face,shine:'M-70,-150 q14,-22 36,-16 M10,-176 q22,-10 36,8 M70,-140 q20,0 26,20',
 front:'M-116,-10 C-150,-20 -156,-66 -130,-84 C-150,-120 -116,-160 -84,-150 C-78,-192 -22,-204 0,-176 C22,-206 80,-192 84,-152 C120,-160 148,-120 130,-86 C156,-66 148,-22 116,-10 C116,-36 108,-54 96,-62 C84,-44 56,-46 48,-66 C34,-48 6,-50 -2,-68 C-16,-48 -46,-50 -54,-68 C-66,-46 -92,-50 -98,-62 C-108,-52 -114,-36 -116,-10Z'};
C.ruth={skin:'#eebf9a',shade:'#cb9570',hair:'#e6e4ee',hi:'#ffffff',brow:'#a5a2b2',fem:1,bags:1,glass:1,face:C.mom.face,back:'M-110,-60 C-152,-20 -148,50 -118,66 L-76,60 V-60Z M110,-60 C152,-20 148,50 118,66 L76,60 V-60Z',front:C.junie.front,shine:C.junie.shine,rings:1};
C.bo={skin:'#8a5a3c',shade:'#694026',hair:'#1d1820',hi:'#453b4a',brow:'#1d1820',mous:'#1d1820',stub:1,body:'bo',face:C.mov1.face,front:'M-128,-30 C-140,-110 -104,-160 0,-160 C104,-160 140,-110 128,-30 C122,-70 104,-96 0,-100 C-104,-96 -122,-70 -128,-30Z',shine:'M-70,-126 C-40,-142 0,-144 30,-140'};
C.boy={...C.bo,mous:0,stub:0,body:'nico'};C.bell={...C.tel,skin:'#8f5d3f',shade:'#6f4329',hair:'#efe9e2',hi:'#ffffff',brow:'#bdb4ac',bags:1,body:'bell'};
const WID=(c,d,t,u)=>{P('M-56,-10 V150 H56 V-10Z',u);P('M-90,34 C-240,40 -276,120 -280,210 L-250,520 H250 L280,210 C276,120 240,40 90,34 Q0,110 -90,34Z',c);P('M-90,34 Q0,110 90,34',0,18,d);if(t){T('NOBODY’S',0,226,82,'#fff',{st:0});T('MOVERS',0,296,64,'#ffe08a',{st:0})}P('M-214,300 V520 M214,300 V520',0,7,d)};
const MID=(c,d,t,u)=>{P('M-32,-20 V150 H32 V-20Z',u);P('M-62,32 C-150,42 -176,104 -184,186 L-190,520 H190 L184,186 C176,104 150,42 62,32 Q0,96 -62,32Z',c);P('M-62,32 Q0,96 62,32',0,14,d);if(t){T('NOBODY’S',0,206,60,'#fff',{st:0});T('MOVERS',0,258,48,'#ffe08a',{st:0})}};
const HOOD=(who)=>({none(){},
 wk(){CREW.on?WID('#ea5f2a','#b8431a',1,'#b98056'):WID('#7c8798','#5d6778',0,'#b98056')},
 bo(){CREW.on?WID('#ea5f2a','#b8431a',1,C.bo.shade):WID('#4d6b52','#37503c',0,C.bo.shade)},
 nico(){if(CREW.on)return MID('#ea5f2a','#b8431a',1,C.nico.shade);MID('#3f8f6a','#2c6b4e',0,C.nico.shade);P('M-70,30 C-110,60 -60,130 0,140 C60,130 110,60 70,30 Q0,110 -70,30Z','#358060',8);for(const s of[-1,1])L([[s*26,128],[s*30,220]],8,'#e9f2ee',0)},
 ruth(){if(CREW.on)return MID('#ea5f2a','#b8431a',1,C.ruth.shade);P('M-28,-20 V150 H28 V-20Z',C.ruth.shade);P('M-58,34 C-136,46 -156,100 -160,176 L-172,520 H172 L160,176 C156,100 136,46 58,34 L0,110Z','#4f74b8');P('M-58,34 L0,110 L58,34 L84,74 L0,170 L-84,74Z','#6f92d0');R(40,190,92,40,8,'#fff',6);T('RUTH',86,211,24,'#2a3f78',{st:0});L([[0,170],[0,520]],6,'#35528c',0)},
 bell(){P('M-26,-10 V160 H26 V-10Z',C.bell.shade);P('M-60,36 C-140,48 -156,104 -160,180 L-172,520 H172 L160,180 C156,104 140,48 60,36 Q0,130 -60,36Z','#8a2f52');for(let i=-3;i<4;i++)E(i*18,84+(9-i*i)*3,9,9,'#fff',4);P('M-60,36 C-130,30 -170,80 -150,150 C-110,140 -80,110 -40,96Z M60,36 C130,30 170,80 150,150 C110,140 80,110 40,96Z','#e9d3a8',8)},
 coat(){P('M-26,-10 V160 H26 V-10Z',C.doc.shade);P('M-60,36 C-150,48 -168,104 -174,184 L-186,520 H186 L174,184 C168,104 150,48 60,36 L0,150Z','#fbfcff');P('M-56,36 L0,170 L56,36 L0,120Z','#4fb6c4');P('M-60,36 L-104,130 L-14,330 L0,170Z M60,36 L104,130 L14,330 L0,170Z','#e6ebf5');P('M-70,60 C-90,190 -40,250 -46,300 M70,60 C90,160 70,200 66,236',0,9,'#59606f');E(-46,312,18,18,'#c9cfd8',7)},
 vu(){P('M-30,-20 V150 H30 V-20Z',C.eli.shade);P('M-62,30 C-170,40 -206,110 -212,190 L-226,520 H226 L212,190 C206,110 170,40 62,30 L0,92Z','#f7f4ec');P('M-62,30 L0,92 L62,30 L88,84 L0,172 L-88,84Z','#d9d2c2');T('VOSS',0,262,84,'#d99a1e',{st:0});P('M-150,240 V520 M150,240 V520',0,7,'#cfc8b6')},
 gray(){P('M-32,-20 V150 H32 V-20Z',C.eli.shade);P('M-62,32 C-166,42 -196,104 -204,186 L-206,520 H206 L204,186 C196,104 166,42 62,32 Q0,96 -62,32Z','#aeb6c6');P('M-62,32 Q0,96 62,32',0,14,'#8991a3');P('M-90,110 Q-70,210 -96,330 M90,110 Q70,210 96,330',0,7,'#8f97a9');P('M-40,170 Q0,210 40,170 L26,250 Q0,266 -26,250Z','#98a1b4',0)},
 gown(){P('M-32,-20 V150 H32 V-20Z',C.eli.shade);P('M-58,34 C-166,44 -200,108 -210,190 L-230,520 H230 L210,190 C200,108 166,44 58,34 Q0,110 -58,34Z','#bfe3ea');for(let i=-4;i<5;i++)for(let k=0;k<5;k++)E(i*46+(k%2)*22,150+k*84,7,7,'#5aa7b8',0);HOOD('sling')()},
 sling(){L([[70,60],[-60,250]],26,'#3f5f8a',7);P('M-96,210 C-90,330 60,370 190,300 L200,220 L150,190 L-60,196Z','#4f74a6',9);P('M-80,230 Q40,270 180,236',0,6,'#3f5f8a')},
 jk(){P('M-32,-20 V150 H32 V-20Z',C.eli.shade);P('M-58,34 L-150,80 L-170,520 H170 L150,80 L58,34 Q0,110 -58,34Z','#bfe3ea');for(let i=-3;i<4;i++)for(let k=0;k<5;k++)E(i*40+(k%2)*20,150+k*84,7,7,'#5aa7b8',0);HOOD('sling')();for(const q of[-1,1])P(`M${q*62},26 C${q*180},36 ${q*218},110 ${q*226},190 L${q*240},520 H${q*128} L${q*106},170Z`,'#2f6fd0');for(const q of[-1,1])P(`M${q*62},26 L${q*126},120 L${q*92},200 L${q*40},80Z`,'#1f4c9a');patch(176,230)},
 clk(){P('M-28,-10 V160 H28 V-10Z',C.clk.shade);P('M-60,40 C-146,54 -166,104 -172,184 L-184,520 H184 L172,184 C166,104 146,54 60,40 L0,120Z','#2a2a38');P('M-56,40 L0,210 L56,40 L0,76Z','#fff');P('M-60,40 L-100,130 L-16,330 L0,210Z M60,40 L100,130 L16,330 L0,210Z','#3a3a4c');P('M-52,84 L0,108 L-52,136Z M52,84 L0,108 L52,136Z','#c8321f',7);E(0,109,11,13,'#c8321f',6);for(const b of[370,430])E(0,b,9,9,'#d9a53a',5)},
 pem(){P('M-26,-10 V160 H26 V-10Z',C.pem.shade);P('M-60,36 C-140,48 -156,104 -160,180 L-172,520 H172 L160,180 C156,104 140,48 60,36 Q0,130 -60,36Z','#23324f');for(let i=-3;i<4;i++)E(i*18,84+(9-i*i)*3,9,9,'#fff',4);P('M-60,36 L-104,120 L-30,250 M60,36 L104,120 L30,250',0,8,'#16213a')},
 tee(){P('M-30,-20 V150 H30 V-20Z',C.eli.shade);P('M-54,34 C-104,44 -124,80 -132,150 L-146,520 H146 L132,150 C124,80 104,44 54,34 Q0,92 -54,34Z','#e9d9a8');P('M-54,34 Q0,92 54,34',0,14,'#c9a94e');T('PIZZA',0,190,40,'#c8321f',{st:0});T('I TRIED',0,232,30,'#8a5230',{st:0});P('M-112,150 L-118,520 M112,150 L118,520',0,6,'#cdb97e')},
 big(){P('M-30,-20 V150 H30 V-20Z',C.eli.shade);P('M-62,30 C-170,40 -206,110 -212,190 L-226,520 H226 L212,190 C206,110 170,40 62,30 L0,80Z','#2f6fd0');P('M-62,30 L0,80 L62,30 L52,520 H-52Z','#e9d9a8');P('M-62,30 L-112,120 L-52,200 L-20,70Z M62,30 L112,120 L52,200 L20,70Z','#1f4c9a');P('M-170,250 L-120,270 M-176,330 L-130,346 M170,250 L120,270',0,8,'#1f4c9a');patch(130,200)},
 walt(){P('M-40,-10 V150 H40 V-10Z',C.walt.shade);P('M-74,34 C-166,48 -190,104 -194,180 L-204,520 H204 L194,180 C190,104 166,48 74,34 Q0,96 -74,34Z','#8b91a0');P('M-74,34 Q0,96 74,34',0,18,'#6c7282');T('MILL ST.',0,210,46,'#3c4252',{st:0});T('GYM',0,264,58,'#3c4252',{st:0});P('M-60,60 Q-10,170 10,140 M60,60 Q30,150 14,140',0,6,'#c8321f');E(12,152,18,18,'#ffd54a',7)},
 waltY(){P('M-46,-10 V150 H46 V-10Z',C.walt.shade);P('M-84,34 C-206,40 -236,110 -240,190 L-190,520 H190 L240,190 C236,110 206,40 84,34 Q0,96 -84,34Z','#c8321f');T('MILL ST.',0,200,46,'#fff',{st:0});T('GYM',0,254,58,'#fff',{st:0})},
 oka(){P('M-26,-20 V160 H26 V-20Z',C.oka.shade);P('M-58,34 C-136,46 -156,100 -160,176 L-172,520 H172 L160,176 C156,100 136,46 58,34 Q0,120 -58,34Z','#6a3fa0');for(let i=-3;i<4;i++)for(let k=0;k<4;k++)E(i*44+(k%2)*20,170+k*90,10,10,'#ffd05a',0);for(let i=-3;i<4;i++)E(i*20,82+(9-i*i)*2.4,9,9,'#fff',4)},
 neigh(){P('M-50,-10 V150 H50 V-10Z',C.neigh.shade);P('M-80,34 C-180,46 -200,110 -204,190 L-206,520 H206 L204,190 C200,110 180,46 80,34Z',C.neigh.skin);P('M-96,40 L-120,200 L-150,520 H150 L120,200 L96,40 L62,36 Q0,170 -62,36Z','#fff');P('M20,250 q30,20 10,46',0,14,'#e8a23a')},
 fore(){P('M-50,-10 V150 H50 V-10Z',C.fore.shade);P('M-80,34 C-190,46 -216,110 -222,190 L-226,520 H226 L222,190 C216,110 190,46 80,34 L0,92Z','#6d7f94');P('M-90,40 L-150,90 L-140,520 H140 L150,90 L90,40 L30,170 V520 H-30 V170Z','#ff8a2b');for(const s of[-1,1]){L([[s*106,60],[s*96,520]],24,'#ffe98a',0)}L([[-142,330],[-30,330]],24,'#ffe98a',0);L([[30,330],[142,330]],24,'#ffe98a',0)},
 iron(){HOOD('big')();for(const s of[-1,1]){P(`M${s*70},262 C${s*60},420 ${s*250},430 ${s*236},262Z`,'#2a63bd',9);for(let i=0;i<3;i++)R(s*150-58+i*34,226-(i%2)*12,26,60,8,'#3b4254',7);P(`M${s*70},262 C${s*60},420 ${s*250},430 ${s*236},262Z`,'#2a63bd',9);L([[s*84,286],[s*222,286]],5,'#1f4c9a',0)}patch(130,190)},
 rip(){HOOD('big')();P('M70,262 C60,420 250,430 236,262Z','#2a63bd',9);P('M-70,262 L-84,330 L-100,300 L-120,372 L-140,310 L-168,380 L-180,310 L-214,350 L-236,262Z','#1a3f80',9);patch(130,190)},
 mover(){P('M-56,-10 V150 H56 V-10Z','#c98556');P('M-90,34 C-240,40 -276,120 -280,210 L-250,520 H250 L280,210 C276,120 240,40 90,34 L0,96Z','#f7f4ec');P('M-90,34 L0,96 L90,34 L110,90 L0,180 L-110,90Z','#d9d2c2');T('VOSS',0,262,96,'#d99a1e',{st:0});P('M-190,220 V520 M190,220 V520',0,7,'#cfc8b6')},
 arm(){HOOD('big')();HOOD('sling')();patch(140,150)},
 eli(){P('M-30,-20 V150 H30 V-20Z',C.eli.shade);P('M-62,30 C-126,44 -150,90 -156,170 L-172,520 H172 L156,170 C150,90 126,44 62,30 L0,80Z','#2f6fd0');P('M-62,30 L0,80 L62,30 L52,520 H-52Z','#f4efe6');P('M-34,110 Q0,132 34,110',0,7,'#c9c0b2');P('M-62,30 L-92,110 L-44,190 L-20,70Z M62,30 L92,110 L44,190 L20,70Z','#1f4c9a');patch(98,190)},
 strong(){P('M-58,-34 C-60,20 -90,36 -120,46 L0,130 L120,46 C90,36 60,20 58,-34Z',C.eli.shade);P('M-110,34 C-190,40 -222,90 -214,150 L-150,520 H150 L214,150 C222,90 190,40 110,34 L0,84Z','#f4efe6');P('M-128,176 Q-60,216 -4,172 Q60,216 128,176 M0,96 V176',0,9,'#b9ae9d');P('M-40,250 Q0,264 40,250 M-38,310 Q0,324 38,310 M0,230 V400',0,7,'#cfc5b6');
  P('M-110,34 C-216,34 -262,90 -262,170 C-290,230 -276,300 -250,350 L-170,520 L-118,520 L-134,240 C-166,180 -120,90 -70,56Z M110,34 C216,34 262,90 262,170 C290,230 276,300 250,350 L170,520 L118,520 L134,240 C166,180 120,90 70,56Z','#2f6fd0');P('M-248,190 C-214,220 -178,214 -160,186 M248,190 C214,220 178,214 160,186',0,10,'#1f4c9a');P('M-110,34 L-150,116 L-104,176 L-54,64Z M110,34 L150,116 L104,176 L54,64Z','#1f4c9a');patch(196,142)},
 junie(){P('M-24,-20 V105 H24 V-20Z',C.junie.shade);P('M-50,36 C-110,46 -124,90 -130,150 L-140,520 H140 L130,150 C124,90 110,46 50,36 Q0,66 -50,36Z','#fff');x.save();x.clip(p2('M-50,36 C-110,46 -124,90 -130,150 L-140,520 H140 L130,150 C124,90 110,46 50,36 Q0,66 -50,36Z'));for(let i=0;i<8;i++){x.fillStyle='#f06a8a';x.fillRect(-160,70+i*56,320,26)}x.restore();P('M-50,36 C-110,46 -124,90 -130,150 L-140,520 H140 L130,150 C124,90 110,46 50,36 Q0,66 -50,36Z',0);P('M-84,160 H84 V520 H-84Z M-84,164 L-66,50 M84,164 L66,50','#f3b526');L([[-78,165],[-66,56]],18,'#f3b526',7);L([[78,165],[66,56]],18,'#f3b526',7);E(-74,176,9,9,'#fff',5);E(74,176,9,9,'#fff',5)},
 mom(){P('M-26,-20 V150 H26 V-20Z',C.mom.shade);P('M-56,34 C-126,46 -146,96 -150,170 L-160,520 H160 L150,170 C146,96 126,46 56,34 L0,96Z','#2aa79b');P('M-56,34 L0,96 L56,34 L84,70 L0,160 L-84,70Z','#fff');R(-118,190,92,40,8,'#fff',6);T('ROSA',-72,211,24,'#17705f',{st:0})},
 dad(){P('M-54,-10 V125 H54 V-10Z',C.dad.shade);P('M-80,34 C-190,50 -214,110 -220,190 L-226,520 H226 L220,190 C214,110 190,50 80,34 L0,92Z','#8b3140');for(const k of[-170,-110,110,170])L([[k,100],[k,520]],12,'#6a2030',0);for(const k of[180,280,380])L([[-214,k],[214,k]],10,'#a9505c',0);P('M-80,34 C-190,50 -214,110 -220,190 L-226,520 H226 L220,190 C214,110 190,50 80,34',0);P('M-80,34 L0,92 L80,34 L64,520 H-64Z','#d9d4cb')},
 young(){this.dad();P('M-80,34 C-230,30 -270,120 -262,200 L-190,520 H190 L262,200 C270,120 230,30 80,34 L0,90Z','#2f6fd0');P('M-80,34 L0,90 L80,34 L70,520 H-70Z','#f4efe6');P('M-80,34 L-118,116 L-64,180 L-28,76Z M80,34 L118,116 L64,180 L28,76Z','#1f4c9a');patch(160,180)},
 voss(){P('M-30,10 V160 H30 V10Z',C.voss.shade);P('M-60,44 C-156,62 -178,110 -186,190 L-204,520 H204 L186,190 C178,110 156,62 60,44 L0,110Z','#f3e6c8');P('M-60,44 L0,150 L60,44 L40,520 H-40Z','#fff');P('M-18,100 H18 L30,300 L0,340 L-30,300Z','#7a2bb0',7);P('M-60,44 L-124,140 L-74,170 L-96,206 L-24,420 L0,150Z M60,44 L124,140 L74,170 L96,206 L24,420 L0,150Z','#e2cfa2')},
 cust(){P('M-28,-20 V165 H28 V-20Z',C.cust.shade);P('M-60,34 C-140,46 -160,100 -164,180 L-176,520 H176 L164,180 C160,100 140,46 60,34 L0,130Z','#ff7fb0');P('M-60,34 L-90,70 L0,250 L90,70 L60,34 L0,150Z','#ffc2da')}}[who]);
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
 const my=k==='voss'?94:c.mous?90:84;x.save();if(c.mous)x.translate(0,14);
 if(op>.1){const w=26+op*12,h=7+op*26;x.save();x.beginPath();x.ellipse(2,my,w,h,0,0,7);x.fillStyle='#5b1220';x.fill();x.clip();x.fillStyle='#fff';x.fillRect(-60,my-h-2,120,h*.55);E(2,my+h*.9,w*.7,h*.6,'#e8646c',0);x.restore();E(2,my,w,h,0,c.lips?11:8,c.lips?'#c22d4e':INK)}
 else if(mo==='grit'){P('M-44,88 Q-34,66 0,68 Q36,66 44,88 Q30,102 0,100 Q-32,102 -44,88Z','#fff',7);P('M-22,70 V100 M0,68 V100 M22,70 V100 M-42,86 H42',0,4)}
 else if(mo==='o')E(2,90,20,25,'#5b1220',8);
 else P({smile:'M-36,78 Q0,108 38,78',flat:'M-30,86 H32',frown:'M-32,96 Q0,72 34,96',smirk:k==='voss'?'M-32,98 Q14,108 42,84':'M-30,80 Q14,104 54,68'}[mo],0,9,c.lips?'#c22d4e':INK);x.restore();
 if(c.mous)P('M-70,76 C-58,44 -14,48 0,60 C14,48 58,44 70,76 C50,86 18,84 0,74 C-18,84 -50,86 -70,76Z',c.mous,7);if(c.rings)for(const s of[-1,1])E(s*126,54,12,16,'#ffd05a',6);
 if(c.front)P(c.front,c.hair);if(c.shine)P(c.shine,0,12,c.hi);if(c.grey){P('M-104,4 C-108,-30 -100,-60 -90,-72 L-84,-40Z M104,4 C108,-30 100,-60 90,-72 L84,-40Z','#b9bccd',5)}
 if(c.curl)for(const [a,b] of[[-84,-96],[-28,-122],[28,-122],[84,-96]])at(a,b,1,a/200,()=>{R(-24,-20,48,40,14,'#ff7fb0',7);L([[-10,-14],[-10,14]],5,'#fff',0);L([[10,-14],[10,14]],5,'#fff',0)});
 if(c.phones){P('M-132,0 C-150,-210 150,-210 132,0',0,34);P('M-132,0 C-150,-210 150,-210 132,0',0,16,'#59606f');for(const s of[-1,1])R(s*132-26,-36,52,84,20,'#c8321f',9)}
 if(c.hat){P('M-128,-70 C-134,-210 134,-210 128,-70Z','#ffc928',11);P('M-28,-174 C-30,-200 30,-200 28,-174 L24,-76 H-24Z','#ffdb66',7);R(-160,-88,320,34,16,'#eead10',10)}
 if(c.cap)R(-134,-92,268,52,22,'#6f211e',9);if(c.vcap)T('V',0,-104,64,'#d99a1e',{st:0});
 for(const s of[-1,1])L([[s*90,bo],[s*56,Math.min(bo,bi)-8],[s*20,o.mood==='cool'&&s>0?-56:bi]],k==='dad'||c.mous||c.body?20:14,c.brow,0);
 if(c.glass){for(const s of[-1,1])E(s*47,2,48,48,'rgba(190,235,255,.16)',9,'#3a2350');L([[-4,-4],[4,-4]],9,'#3a2350',0)}
 if(o.sweat)for(const [a,b,s] of[[150,-60,1],[-150,-20,.85]]){const d=((o.t||0)*60+a)%50;at(a,b+d,s,0,()=>P('M0,-14 q22,34 0,42 q-22,-8 0,-42Z','#8fe0ff',6))}}
// Full bust: head centre at px,py
function who(k,px,py,s,o={}){const t=o.t||0,ph=k.length*1.7,b=Math.sin(t*2.1+ph)*3;const cyc=(t+ph)%3.4;const blink=cyc<.12&&o.mood!=='shock'?1:0;
 at(px,py,s,0,()=>{at(0,112+b*.4,1,0,()=>HOOD(o.body||C[k].body||k).call({dad(){}}));at(0,b+(o.open||0)*-5,1,(o.tilt||0)+Math.sin(t*1.3+ph)*.012,()=>head(k,{blink,...o}))})}
const SL={eli:'#2f6fd0',walt:'#8b91a0',waltY:'#8f5d3f',dad:'#8b3140',mom:'#2aa79b',junie:'#fff',cust:'#ff7fb0',voss:'#f3e6c8',oka:'#6a3fa0',mov1:'#f7f4ec',mov2:'#f7f4ec',mov3:'#f7f4ec',neigh:'#f0bd95',fore:'#6d7f94',drv:'#6d7f94',pem:'#23324f',deal:'#f3e6c8',clk:'#2a2a38',tel:'#23324f',gus:'#f7f4ec',doc:'#fbfcff',nico:'#3f8f6a',ruth:'#4f74b8',bo:'#4d6b52',boy:'#3f8f6a',bell:'#8a2f52'};
const HEM={eli:160,walt:196,dad:221,voss:195,junie:136,mom:156,cust:171,oka:166,neigh:204,fore:226,drv:226,pem:166,deal:195,clk:180,tel:166,gus:262,doc:180,nico:186,ruth:166,bo:262,bell:166};
// Whole figure standing on (px,py). arms: [[elbow x,y, hand x,y, noHand],...] in body units, head at 0,0, feet at 600
function full(k,px,py,s,o={}){at(px,py-606*s,s,o.rot||0,()=>{const wk=o.walk||0,mv=o.walk!==undefined,sl=o.sleeve||({tee:C.eli.skin,gray:C.eli.skin,gown:C.eli.skin,vu:'#f7f4ec'}[o.body]||SL[k]);
 for(const d of[-1,1]){const q=mv?Math.sin(wk+(d<0?0:Math.PI)):0,l=mv?Math.max(0,Math.cos(wk+(d<0?0:Math.PI)))*70:0;const fx=d*62+q*(o.stride||120),fy=572-l;L([[d*55,370],[d*62+q*70+(mv?26:0),480-l*.4],[fx,fy]],72,o.pant||'#39405e');const c=o.shoes?o.shoes[d<0?0:1]:'#e84b3c';if(c==='heel'){P(`M${fx-34},${fy+2} Q${fx+20},${fy-14} ${fx+74},${fy+30} H${fx-6} L${fx-20},${fy+34} H${fx-34}Z`,'#c22d8e',8)}else{R(fx-44,fy-14,112,42,20,c,8);R(fx-48,fy+18,120,16,8,'#fff',6)}}
 const cw=CREW.on&&C[k].body&&/wk|bo$|nico|ruth/.test(C[k].body)&&!o.body?(/wk|bo$/.test(C[k].body)?252:178):0;const A=(o.arms||[]).map(a=>cw>200&&Math.abs(a[2])<200&&a[3]>440?[a[0]+(a[0]<0?-85:85),a[1],a[2]+(a[2]<0?-95:95),a[3],a[4],a[5]]:cw&&Math.abs(a[2])<200&&a[3]>440?[a[0]+(a[0]<0?-22:22),a[1],a[2]+(a[2]<0?-35:35),a[3],a[4],a[5]]:a);const arm=(a,i)=>{const sd=a[0]<0?-1:1;L([[a[5]||sd*(cw?cw:o.body==='mover'||C[k].body?200:['big','arm','iron','rip','vu','gray','gown','jk'].includes(o.body)?160:122),210],[a[0],a[1]],[a[2],a[3]]],o.aw||60,sl);if(o.noHand)L([[a[2],a[3]],[a[2]+.1,a[3]+(o.noHand>1?46:.1)]],o.aw||60,'#1f4c9a');else hand(a[2],a[3],o.glove?42:36,o.glove||C[k].skin)};
 if(o.armsBack)A.forEach(arm);x.save();x.beginPath();x.rect(-460,-440,920,840);x.clip();who(k,0,0,1,o);x.restore();const h=['big','arm','iron','rip','vu'].includes(o.body)?220:o.body==='gray'?206:['gown','jk'].includes(o.body)?232:o.body==='tee'?141:o.body==='mover'||C[k].body?262:HEM[k]||170;L([[-h,400],[h,400]],9,INK,0);if(!o.armsBack)A.forEach(arm)})}
function hand(a,b,r,col){E(a,b,r,r*.92,col);L([[a-r*.2,b-r*.4],[a+r*.45,b-r*.35]],5,INK,0);L([[a-r*.1,b+r*.05],[a+r*.5,b+r*.1]],5,INK,0)}
module.exports={CREW,SL,HEM,createCanvas,setCtx,INK,P,E,R,L,T,at,who,full,head,hand,C,patch,p2,ctx:()=>x};
