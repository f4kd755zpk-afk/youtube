// Rocco (raccoon robber) and Penny (bloodhound accountant). Origin = between the feet, y goes up as negative.
const path=require('path'),N=path.join(__dirname,'../node_modules/');
const {createCanvas,GlobalFonts}=require(N+'@napi-rs/canvas');
GlobalFonts.registerFromPath(N+'@fontsource/bowlby-one/files/bowlby-one-latin-400-normal.woff2','Bowl');
GlobalFonts.registerFromPath(N+'@fontsource/courier-prime/files/courier-prime-latin-700-normal.woff2','Mono');
const P={ink:'#1A1828',night:'#123A42',deep:'#0B252C',cream:'#F7ECD5',red:'#E2432F',cash:'#7FC79B',cashD:'#3F8F66',must:'#EDA437',fur:'#8E95A8',furD:'#666D82',mask:'#2D2D43',tan:'#EBDDC3',hound:'#B5713F',houndD:'#7E4726',white:'#FFFDF6'};
const LW=11;
function shape(c,f,fill,lw=LW){c.beginPath();f();if(fill){c.fillStyle=fill;c.fill()}if(lw){c.strokeStyle=P.ink;c.lineWidth=lw;c.lineJoin='round';c.lineCap='round';c.stroke()}}
const ell=(c,x,y,rx,ry,fill,lw=LW,r=0)=>shape(c,()=>c.ellipse(x,y,rx,ry,r,0,7),fill,lw);
function limb(c,x0,y0,x1,y1,bend,w,col){const mx=(x0+x1)/2+bend,my=(y0+y1)/2+Math.abs(bend)*.35;c.lineCap='round';c.lineJoin='round';for(const [W,C] of [[w+LW*2,P.ink],[w,col]]){c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(mx,my,x1,y1);c.strokeStyle=C;c.lineWidth=W;c.stroke()}}
const blink=(t,o)=>{const p=(t+o)%3.7;return p<.13?.08:1};
function eye(c,x,y,r,mood,look,b,dir){
  if(mood==='sad')b*=.62;if(mood==='smug')b*=.62;
  c.save();c.beginPath();c.ellipse(x,y,r,r*Math.max(.08,b)*(mood==='shock'?1.15:1),0,0,7);c.fillStyle=P.white;c.fill();c.clip();
  const pr=mood==='shock'?r*.3:r*.52;c.fillStyle=P.ink;c.beginPath();c.arc(x+look[0]*r*.42,y+look[1]*r*.42,pr,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+look[0]*r*.42-pr*.32,y+look[1]*r*.42-pr*.35,pr*.3,0,7);c.fill();c.restore();
  c.beginPath();c.ellipse(x,y,r,r*Math.max(.08,b)*(mood==='shock'?1.15:1),0,0,7);c.strokeStyle=P.ink;c.lineWidth=8;c.stroke();
}
function mouth(c,x,y,w,mood){c.lineCap='round';c.strokeStyle=P.ink;c.lineWidth=9;c.beginPath();
  if(mood==='shock'){c.ellipse(x,y+10,w*.32,w*.42,0,0,7);c.fillStyle='#7A1F22';c.fill();c.stroke();return}
  if(mood==='happy'){c.moveTo(x-w*.6,y-4);c.quadraticCurveTo(x,y+w*.95,x+w*.6,y-4);c.closePath();c.fillStyle='#7A1F22';c.fill();c.lineJoin='round';c.stroke();c.save();c.clip();c.fillStyle='#EE7B77';c.beginPath();c.ellipse(x,y+w*.5,w*.34,w*.2,0,0,7);c.fill();c.restore();return}
  if(mood==='sad'){c.moveTo(x-w*.42,y+16);c.quadraticCurveTo(x,y-14,x+w*.42,y+16)}
  else if(mood==='smug'){c.moveTo(x-w*.42,y+6);c.quadraticCurveTo(x+w*.15,y+26,x+w*.55,y-14)}
  else {c.moveTo(x-w*.32,y+4);c.quadraticCurveTo(x,y+14,x+w*.32,y+4)}c.stroke()}
function roccoHead(c,o={}){const {mood='smug',look=[.4,0],t=9,jail}=o;
  for(const d of [-1,1]){ell(c,d*118,-104,46,52,P.fur,LW,d*.5);ell(c,d*118,-100,22,27,P.mask,0,d*.5)}
  shape(c,()=>{c.moveTo(0,-140);c.bezierCurveTo(105,-140,150,-80,158,-8);c.lineTo(196,26);c.lineTo(158,44);c.lineTo(172,80);c.lineTo(120,82);c.bezierCurveTo(80,126,-80,126,-120,82);c.lineTo(-172,80);c.lineTo(-158,44);c.lineTo(-196,26);c.lineTo(-158,-8);c.bezierCurveTo(-150,-80,-105,-140,0,-140)},P.fur);
  for(const d of [-1,1]){c.save();c.scale(d,1);shape(c,()=>{c.moveTo(14,-34);c.bezierCurveTo(60,-66,140,-40,150,22);c.bezierCurveTo(150,66,96,76,58,48);c.bezierCurveTo(34,30,18,20,10,2)},P.mask,0);c.strokeStyle=P.tan;c.lineWidth=15;c.lineCap='round';const u=mood==='smug'?(d<0?14:-10):mood==='shock'?-22:0,v=mood==='sad'?-20:mood==='smug'&&d<0?14:0;c.beginPath();c.moveTo(24,-54+u*.6+v);c.bezierCurveTo(70,-80+u,132,-58+u*.4,154,-14);c.stroke();c.restore()}
  shape(c,()=>c.ellipse(0,58,66,48,0,0,7),P.tan,0);
  const b=blink(t,0);eye(c,-66,-4,33,mood,look,b,-1);eye(c,66,-4,33,mood,look,b,1);
  ell(c,0,34,25,18,P.ink,0);ell(c,-7,28,7,4,'#fff',0);mouth(c,0,72,62,mood);
  // beanie
  if(!o.noHat){shape(c,()=>{c.moveTo(-100,-104);c.bezierCurveTo(-98,-222,98,-222,100,-104);c.closePath()},jail?'#F08A2C':P.red);shape(c,()=>c.roundRect(-116,-128,232,42,18),jail?'#D46F18':'#B72F22');c.lineWidth=6;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(i*30,-117);c.lineTo(i*30,-97);c.stroke()}}
}
function bag(c,x,y,s=1,open=0){c.save();c.translate(x,y);c.scale(s,s);
  shape(c,()=>{c.moveTo(-34,-70);c.bezierCurveTo(-130,-20,-120,110,-60,118);c.lineTo(60,118);c.bezierCurveTo(120,110,130,-20,34,-70);c.closePath()},'#C9A66B');
  shape(c,()=>{c.moveTo(-34,-70);c.lineTo(-56,-112);c.lineTo(-14,-98);c.lineTo(14,-116);c.lineTo(52,-108);c.lineTo(34,-70);c.closePath()},'#C9A66B');c.strokeStyle=P.red;c.lineWidth=14;c.beginPath();c.moveTo(-36,-70);c.lineTo(36,-70);c.stroke();
  c.font='110px Bowl';c.textAlign='center';c.textBaseline='middle';c.fillStyle=P.ink;c.fillText('$',0,34);c.restore()}
function bill(c,x,y,r,s=1){c.save();c.translate(x,y);c.rotate(r);c.scale(s,s);shape(c,()=>c.roundRect(-52,-27,104,54,6),P.cash,7);ell(c,0,0,17,17,P.cream,5);c.fillStyle=P.cashD;c.font='24px Bowl';c.textAlign='center';c.textBaseline='middle';c.fillText('$',0,1);c.restore()}
// o: x,y,s,t, mood, look, L/R = hand positions, walk = cycle phase or null, jail, carry
function rocco(c,o){const t=o.t||0,br=Math.sin(t*2.4)*3,w=o.walk;c.save();c.translate(o.x,o.y);c.scale(o.s*(o.flip?-1:1),o.s);
  if(w!=null)c.translate(0,-Math.abs(Math.sin(w))*26);c.rotate((o.tilt||0));
  const suit=o.jail?'#F08A2C':'#38425F',top=-262-br;
  // tail
  const tw=Math.sin(t*2)*18;const tail=k=>[ -70-190*k+10*Math.sin(k*3), -90-40*k-210*k*k+tw*k ];
  c.lineCap='round';for(const [ww,col] of [[96,P.ink],[74,P.fur]]){c.beginPath();for(let i=0;i<=20;i++){const p=tail(i/20);i?c.lineTo(...p):c.moveTo(...p)}c.strokeStyle=col;c.lineWidth=ww;c.stroke()}
  c.lineCap='butt';for(const k of [.34,.58,.82]){const a=tail(k),b=tail(k+.1);c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=P.mask;c.lineWidth=74;c.stroke()}
  // legs
  const s1=w!=null?Math.sin(w)*80:0,l1=w!=null?Math.max(0,Math.cos(w))*46:0,l2=w!=null?Math.max(0,-Math.cos(w))*46:0;
  limb(c,-50,-110,-58+s1,-24-l1,0,46,suit);limb(c,50,-110,58-s1,-24-l2,0,46,suit);
  ell(c,-50+s1,-16-l1,50,24,P.ink,0);ell(c,70-s1,-16-l2,50,24,P.ink,0);
  const L=o.L||[-150,-120],R=o.R||[150,-120];
  if(o.behind)o.behind(c);
  limb(c,-92,top+34,L[0],L[1],-46,44,suit);
  shape(c,()=>{c.moveTo(-86,top);c.bezierCurveTo(-160,-190,-150,-70,-84,-66);c.lineTo(84,-66);c.bezierCurveTo(150,-70,160,-190,86,top);c.closePath()},suit);
  if(!o.jail){shape(c,()=>c.roundRect(-70,top-26,140,52,24),'#2A3149',8)}else{c.save();c.font='40px Mono';c.fillStyle=P.ink;c.textAlign='center';c.fillText('4213',0,top+92);c.restore()}
  if(o.hold)o.hold(c,R);
  limb(c,92,top+34,R[0],R[1],46,44,suit);ell(c,L[0],L[1],29,29,P.furD,9);ell(c,R[0],R[1],29,29,P.furD,9);
  c.save();c.translate(0,top-116);c.rotate(o.head||0);roccoHead(c,o);c.restore();c.restore()}
function pennyHead(c,o={}){const {mood='calm',look=[-.3,.1],t=9}=o,sw=Math.sin(t*2.2)*.05;
  shape(c,()=>{c.moveTo(0,-150);c.bezierCurveTo(100,-150,128,-70,116,0);c.bezierCurveTo(122,60,100,116,0,118);c.bezierCurveTo(-100,116,-122,60,-116,0);c.bezierCurveTo(-128,-70,-100,-150,0,-150)},P.hound);
  shape(c,()=>{c.moveTo(0,-20);c.bezierCurveTo(46,-10,98,24,96,82);c.bezierCurveTo(92,132,26,128,0,104);c.bezierCurveTo(-26,128,-92,132,-96,82);c.bezierCurveTo(-98,24,-46,-10,0,-20)},P.tan,8);
  mouth(c,0,78,42,mood==='shock'?'calm':mood);
  ell(c,0,30,38,27,P.ink,0);ell(c,-11,20,10,6,'#fff',0);
  for(const d of [-1,1]){c.save();c.translate(d*92,-112);c.rotate(-d*sw);c.scale(d,1);shape(c,()=>{c.moveTo(-14,-8);c.bezierCurveTo(60,-30,104,60,96,170);c.bezierCurveTo(92,236,24,232,14,160);c.bezierCurveTo(8,100,-2,60,-14,-8)},P.houndD);c.restore()}
  const b=blink(t,1.4);for(const d of [-1,1]){ell(c,d*50,-46,46,46,'rgba(255,253,246,.35)',0);eye(c,d*50,-44,27,mood==='smug'?'smug':mood,look,b,d);c.beginPath();c.arc(d*50,-46,46,0,7);c.strokeStyle=P.must;c.lineWidth=11;c.stroke()}
  c.beginPath();c.moveTo(-6,-52);c.quadraticCurveTo(0,-60,6,-52);c.stroke();
  c.strokeStyle=P.houndD;c.lineWidth=13;for(const d of [-1,1]){const u=mood==='smug'&&d>0?-20:0;c.beginPath();c.moveTo(d*72,-104+u);c.lineTo(d*30,-112+u*.6);c.stroke()}}
function calc(c,x,y,s=1,txt='0.05'){c.save();c.translate(x,y);c.scale(s,s);c.rotate(-.06);shape(c,()=>c.roundRect(-62,-92,124,184,14),'#4E7C86',9);shape(c,()=>c.roundRect(-46,-76,92,42,6),'#CFE8C6',5);c.fillStyle=P.ink;c.font='32px Mono';c.textAlign='right';c.textBaseline='middle';c.fillText(txt,40,-53);for(let i=0;i<9;i++){c.fillStyle=i===8?P.red:P.cream;c.beginPath();c.roundRect(-46+(i%3)*33,-20+Math.floor(i/3)*34,26,26,6);c.fill()}c.restore()}
function penny(c,o){const t=o.t||0,br=Math.sin(t*2)*3;c.save();c.translate(o.x,o.y);c.scale(o.s*(o.flip?-1:1),o.s);c.rotate(o.tilt||0);const top=-392-br;
  limb(c,-38,-190,-44,-26,0,40,P.ink);limb(c,38,-190,44,-26,0,40,P.ink);ell(c,-56,-16,46,20,P.houndD,9);ell(c,56,-16,46,20,P.houndD,9);
  const L=o.L||[-150,-210],R=o.R||[150,-210];
  limb(c,-82,top+44,L[0],L[1],-40,40,P.must);
  shape(c,()=>{c.moveTo(-70,top);c.bezierCurveTo(-120,top+10,-112,-250,-104,-160);c.lineTo(104,-160);c.bezierCurveTo(112,-250,120,top+10,70,top);c.closePath()},P.must);
  shape(c,()=>{c.moveTo(-44,top-6);c.lineTo(0,top+120);c.lineTo(44,top-6);c.closePath()},P.white,8);
  shape(c,()=>{c.moveTo(-13,top+4);c.lineTo(13,top+4);c.lineTo(19,top+82);c.lineTo(0,top+106);c.lineTo(-19,top+82);c.closePath()},P.red,7);
  ell(c,0,-196,8,8,P.ink,0);
  limb(c,82,top+44,R[0],R[1],40,40,P.must);if(o.hold)o.hold(c,L,R);ell(c,L[0],L[1],27,27,P.hound,9);ell(c,R[0],R[1],27,27,P.hound,9);
  c.save();c.translate(0,top-96);c.rotate(o.head||0);pennyHead(c,o);c.restore();c.restore()}
// receipt: rows=[label,value,color]
function receipt(c,x,y,w,h,s=1){c.save();c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=40;c.shadowOffsetY=18;c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y);c.lineTo(x+w,y+h);const n=Math.round(w/36),d=w/n;for(let i=0;i<n;i++){c.lineTo(x+w-d*(i+.5),y+h+18);c.lineTo(x+w-d*(i+1),y+h)}c.closePath();c.fillStyle=P.cream;c.fill();c.restore()}
function tx(c,s,x,y,sz,col=P.cream,f='Bowl',al='center'){c.font=`${sz}px ${f}`;c.fillStyle=col;c.textAlign=al;c.textBaseline='middle';c.fillText(s,x,y)}
function ot(c,s,x,y,sz,col=P.cream,lw=sz*.2){c.font=`${sz}px Bowl`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.strokeStyle=P.ink;c.lineWidth=lw;c.strokeText(s,x,y);c.fillStyle=col;c.fillText(s,x,y)}
function barcode(c,x,y,w,h){c.fillStyle=P.ink;let p=0,i=0;while(p<w){const b=3+((i*7)%5)*2;c.fillRect(x+p,y,Math.min(b,w-p),h);p+=b+4+((i*5)%3)*3;i++}}
module.exports={createCanvas,P,rocco,penny,roccoHead,pennyHead,bag,bill,calc,receipt,tx,ot,barcode,shape,ell,limb};
// Supporting cast: one body, different ears and clothes. o: x,y,s,t,col,ear,shirt,hat,glasses,mood,look,L,R,mask
function npcHead(c,o){const {mood='calm',look=[0,0],t=9,col='#fff',ear='round'}=o,dk=o.dark||P.ink;
  for(const d of [-1,1]){c.save();c.scale(d,1);
    if(ear==='long'){ell(c,52,-205,30,96,col,LW,.18);ell(c,52,-200,14,68,'#F0B7AE',0,.18)}
    if(ear==='round')ell(c,86,-104,38,38,col);
    if(ear==='point'){shape(c,()=>{c.moveTo(30,-108);c.lineTo(104,-196);c.lineTo(122,-60);c.closePath()},col);shape(c,()=>{c.moveTo(66,-118);c.lineTo(98,-160);c.lineTo(106,-92);c.closePath()},dk,0)}
    if(ear==='tuft')shape(c,()=>{c.moveTo(40,-116);c.lineTo(116,-168);c.lineTo(110,-60);c.closePath()},col);c.restore()}
  shape(c,()=>{c.moveTo(0,-132);c.bezierCurveTo(92,-132,132,-74,128,-6);c.bezierCurveTo(124,70,70,100,0,100);c.bezierCurveTo(-70,100,-124,70,-128,-6);c.bezierCurveTo(-132,-74,-92,-132,0,-132)},col);
  if(o.stripe){for(const d of [-1,1]){c.save();c.scale(d,1);shape(c,()=>{c.moveTo(20,-124);c.bezierCurveTo(70,-110,88,-50,84,30);c.lineTo(34,34);c.bezierCurveTo(30,-30,30,-80,20,-124)},P.mask,0);c.restore()}}
  if(ear==='tuft')for(const d of [-1,1])ell(c,d*50,-14,50,54,P.tan,0);
  if(ear!=='tuft')shape(c,()=>c.ellipse(0,44,58,42,0,0,7),o.muz||P.white,0);
  const b=blink(t,o.seed||2);for(const d of [-1,1]){eye(c,d*50,-18,27,mood,look,b,d);if(o.glasses){c.beginPath();c.arc(d*50,-18,42,0,7);c.strokeStyle=P.ink;c.lineWidth=9;c.stroke()}}
  if(ear==='tuft')shape(c,()=>{c.moveTo(-18,12);c.lineTo(18,12);c.lineTo(0,46);c.closePath()},P.must,7);else{ell(c,0,20,18,13,P.ink,0);mouth(c,0,50,50,mood)}
  if(o.hat==='cop'){shape(c,()=>{c.moveTo(-124,-92);c.bezierCurveTo(-160,-190,160,-190,124,-92);c.closePath()},'#27457A');shape(c,()=>c.roundRect(-118,-104,236,30,10),P.ink,6);ell(c,0,-132,18,18,P.must,7)}
  if(o.hat==='fedora'){shape(c,()=>{c.moveTo(-92,-100);c.bezierCurveTo(-96,-220,-20,-196,0,-190);c.bezierCurveTo(20,-196,96,-220,92,-100);c.closePath()},'#5B4A42');shape(c,()=>c.rect(-93,-128,186,28),P.red,7);shape(c,()=>c.ellipse(0,-98,172,24,0,0,7),'#5B4A42')}}
function npc(c,o){const t=o.t||0,br=Math.sin(t*2.1+(o.seed||0))*3,top=-300-br,sh=o.shirt||'#5B8FB0';c.save();c.translate(o.x,o.y);c.scale(o.s*(o.flip?-1:1),o.s);
  limb(c,-36,-110,-40,-24,0,40,P.ink);limb(c,36,-110,40,-24,0,40,P.ink);ell(c,-48,-14,42,18,P.ink,0);ell(c,48,-14,42,18,P.ink,0);
  const L=o.L||[-130,-130],R=o.R||[130,-130];limb(c,-72,top+38,L[0],L[1],-36,38,sh);
  shape(c,()=>{c.moveTo(-66,top);c.bezierCurveTo(-116,top+30,-112,-150,-96,-92);c.lineTo(96,-92);c.bezierCurveTo(112,-150,116,top+30,66,top);c.closePath()},sh);
  if(o.tie)shape(c,()=>{c.moveTo(-12,top);c.lineTo(12,top);c.lineTo(16,top+80);c.lineTo(0,top+100);c.lineTo(-16,top+80);c.closePath()},o.tie,6);
  limb(c,72,top+38,R[0],R[1],36,38,sh);ell(c,L[0],L[1],25,25,o.col,9);ell(c,R[0],R[1],25,25,o.col,9);
  c.save();c.translate(0,top-84);c.rotate(o.head||0);npcHead(c,o);c.restore();c.restore()}
const CAST={teller:{col:'#F4F0E8',ear:'long',shirt:'#5B8FB0',tie:P.red},cop:{col:'#9A6B45',ear:'round',shirt:'#27457A',hat:'cop',tie:P.ink},owl:{col:'#A98660',ear:'tuft',shirt:'#6B4E71',glasses:1},fox:{col:'#E0813A',ear:'point',shirt:'#2A2A3E'},badger:{col:'#E9E6E0',ear:'round',stripe:1,shirt:'#6E5A4C',hat:'fedora',tie:P.ink},kid:{col:'#C9A27A',ear:'long',shirt:P.must}};
module.exports.npc=(c,k,o)=>npc(c,Object.assign({t:0},CAST[k],o));module.exports.npcHead=(c,k,o)=>npcHead(c,Object.assign({},CAST[k],o));
