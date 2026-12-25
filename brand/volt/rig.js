// Volt and friends: one stick-figure skeleton for every character. const R=require('rig.js')(ctxGetter,timeGetter)
// Angles in degrees: 0 = down, + = to the right. Scale 1 = 840 px from feet to top of Volt's hair.
const path=require('path'),{Path2D}=require(path.join(__dirname,'../../node_modules/@napi-rs/canvas'));
const INK='#12082E',YEL='#FFD91A',CY='#7DF9FF',WH='#fff',D=Math.PI/180;
const HEAD=new Path2D('M-138 -60 L-150 -178 L-84 -146 L-52 -244 L2 -170 L104 -286 L88 -176 L190 -196 L138 -60 A150 150 0 1 1 -138 -60 Z');
const p=(lean,la,ra,ll,rl,m=0,eye=1)=>({lean,la,ra,ll,rl,m,eye});
const P={stand:p(2,[-26,-12],[28,14],[-12,-8],[14,8]),hold:p(0,[-50,-120],[95,140],[-12,-8],[14,8],1,1.1),point:p(-4,[-95,-100],[40,130],[-10,-6],[16,8],1),pointR:p(4,[-40,-130],[95,100],[-16,-8],[10,6],1),
 cheer:p(0,[-140,-165],[140,165],[-16,-8],[16,8],1),shock:p(0,[-120,-170],[120,170],[-24,-10],[24,10],3,1.45),sad:p(14,[-10,4],[22,10],[-8,-6],[12,6],2,.75),think:p(4,[-30,60],[50,170],[-12,-8],[14,8],0),
 fly:p(6,[-172,-176],[34,70],[-6,-14],[30,-30],1),crouch:p(16,[-60,20],[62,-10],[-62,30],[66,-24],2,.7),cross:p(-3,[-40,60],[40,-60],[-14,-8],[14,8],0),wash:p(24,[20,50],[50,30],[-14,-6],[18,4]),write:p(8,[-20,50],[40,80],[-12,-8],[14,8]),dive:p(0,[-145,-165],[145,165],[-6,-8],[6,8],1)};
const mix=(a,b,k)=>{const l=(x,y)=>x+(y-x)*k,o={eye:l(a.eye,b.eye),lean:l(a.lean,b.lean),m:k>.5?b.m:a.m};for(const q of ['la','ra','ll','rl'])o[q]=[0,1].map(i=>l(a[q][i],b[q][i]));return o};
const walk=(t,sp=6,amp=30,m=0,lean=6)=>{const s=Math.sin(t*sp)*amp,b=x=>-Math.max(0,x)*.9;return p(lean,[-s,-s*.6-8],[s,s*.6+14],[s,s+b(-Math.cos(t*sp)*amp)],[-s,-s+b(Math.cos(t*sp)*amp)],m)};
// clothes: skin, suit (body colour), legs, robe, dress, hat, hair, beard
const WHO={volt:{volt:1},
 musa:{skin:'#7B4A2C',suit:'#F4EBD9',robe:'#F4EBD9',trim:'#F5B70A',hat:'crown',hair:'#1A120D',beard:'#1A120D'},
 rockboy:{skin:'#F1C8A2',suit:'#7A5B3E',legs:'#4A3A2C',hat:'cap',hatc:'#5B4632',hair:'#6B4423'},rock:{skin:'#F1C8A2',suit:'#262B38',hat:'top',hatc:'#1B1F29',hair:'#7A5A3A',stache:'#7A5A3A'},
 carnboy:{skin:'#F6D2B0',suit:'#4F6B57',legs:'#3B3B45',hat:'cap',hatc:'#3E5546',hair:'#D9C08A'},carn:{skin:'#F6D2B0',suit:'#5A4632',hair:'#F1F1EE',beard:'#F1F1EE'},
 girl:{skin:'#8A5A3B',suit:'#C98A5B',dress:'#D99A5F',hair:'#1D130E',bun:1},wash:{skin:'#8A5A3B',suit:'#5B83B5',dress:'#5B83B5',apron:'#F4F1EA',hair:'#1D130E',bun:1},walker:{skin:'#8A5A3B',suit:'#7B2D8B',dress:'#7B2D8B',trim:'#F5B70A',hair:'#1D130E',bun:2},
 vandboy:{skin:'#F1C8A2',suit:'#3C6E9E',legs:'#D8C7A0',hat:'straw',hair:'#A9793F'},vand:{skin:'#F1C8A2',suit:'#1E2430',hair:'#ECECEC',side:'#ECECEC'},mom:{skin:'#F1C8A2',suit:'#6E8B5E',dress:'#6E8B5E',apron:'#F4F1EA',hair:'#8A6A48',bun:1}};
const SK=['#F1C8A2','#8A5A3B','#D9A57A','#5E3B25','#F6D2B0'],CL=['#B4533C','#3C6E9E','#5D7F4E','#8C6BB1','#C98A2B','#4B5563','#A83E63'];
const crowd=i=>({skin:SK[i*7%5],suit:CL[i*5%7],legs:'#3A3A48',hair:['#1D130E','#6B4423','#D9C08A','#3A2A1E'][i%4],...(i%3==1?{dress:CL[i*5%7],bun:1}:i%3==2?{hat:'cap',hatc:'#4A4038'}:{})});
module.exports=(C,TM)=>{
const glow=(x,y,r,col,a=1)=>{const c=C();c.save();c.globalAlpha*=a;c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()};
const rnd=i=>{const x=Math.sin(i*127.1+3.7)*43758.5453;return x-Math.floor(x)};
function bolt(x1,y1,x2,y2,w=7,sd=0,j=.16){const c=C(),f=Math.floor(TM()*18)+sd*31,l=Math.hypot(x2-x1,y2-y1)||1;c.save();c.lineJoin=c.lineCap='round';c.beginPath();c.moveTo(x1,y1);for(let i=1;i<8;i++){const k=i/8,o=(rnd(f+i*7)-.5)*2*j*l;c.lineTo(x1+(x2-x1)*k-(y2-y1)/l*o,y1+(y2-y1)*k+(x2-x1)/l*o)}c.lineTo(x2,y2);const a=c.globalAlpha;for(const [m,col,q] of [[3.4,CY,.3],[1.5,CY,1],[.6,WH,1]]){c.globalAlpha=a*q;c.lineWidth=w*m;c.strokeStyle=col;c.stroke()}c.restore()}
// x = centre, y = ground under the feet. o: flip, rot, look, lookY, glow, sparks. Returns hand positions.
function who(id,x,y,s,q=P.stand,o={}){const c=C(),k=typeof id=='string'?WHO[id]:id,v=k.volt,T=TM(),go=(a,g,l)=>[a[0]+Math.sin(g*D)*l,a[1]+Math.cos(g*D)*l],hip=[0,0],nk=go(hip,180-q.lean,205),sh=go(hip,180-q.lean,165),J=(a,g,l1,l2)=>{const e=go(a,g[0],l1);return[e,go(e,g[1],l2)]};
 const l=J(sh,q.la,125,130),r=J(sh,q.ra,125,130),a=J(hip,q.ll,145,145),b=J(hip,q.rl,145,145),drop=o.air?0:Math.max(a[1][1],b[1][1])+25;y-=drop*s;
 if(v)glow(x,y-180*s,620*s,'rgba(255,200,30,.5)',o.glow??.5);
 c.save();c.translate(x,y);c.rotate((o.rot||0)*D);c.scale(s*(o.flip?-1:1),s);c.lineJoin=c.lineCap='round';
 const seg=(pts,col,w)=>{c.beginPath();for(const g of pts){c.moveTo(...g[0]);g.slice(1).forEach(z=>c.lineTo(...z))}c.strokeStyle=INK;c.lineWidth=w+24;c.stroke();c.strokeStyle=col;c.lineWidth=w;c.stroke()};
 const body=v?YEL:k.suit;
 if(v)seg([[hip,...a],[hip,...b],[nk,hip],[sh,...l],[sh,...r]],YEL,50);
 else{seg([[hip,...a],[hip,...b]],k.legs||(k.dress||k.robe?k.skin:body),44);
  if(!k.robe&&!k.dress)seg([[nk,hip]],body,70);
  else{const len=k.robe?250:205,ww=k.robe?120:130,sw=(a[1][0]+b[1][0])*.18;c.beginPath();c.moveTo(nk[0]-34,nk[1]+10);c.lineTo(nk[0]+34,nk[1]+10);c.quadraticCurveTo(46,-20,ww+sw,len);c.lineTo(-ww+sw,len);c.quadraticCurveTo(-46,-20,nk[0]-34,nk[1]+10);c.closePath();c.strokeStyle=INK;c.lineWidth=24;c.stroke();c.fillStyle=body;c.fill();
   if(k.trim){c.strokeStyle=k.trim;c.lineWidth=16;c.beginPath();c.moveTo(-ww+sw+8,len-14);c.lineTo(ww+sw-8,len-14);c.moveTo(nk[0],nk[1]+20);c.lineTo(sw*.5,len-14);c.stroke()}
   if(k.apron){c.fillStyle=k.apron;c.beginPath();c.moveTo(-38,-50);c.lineTo(38,-50);c.lineTo(70+sw,len-40);c.lineTo(-70+sw,len-40);c.fill()}}
  seg([[sh,...l],[sh,...r]],body,42);c.fillStyle=k.skin;c.strokeStyle=INK;c.lineWidth=10;for(const h of[l[1],r[1]]){c.beginPath();c.arc(h[0],h[1],27,0,7);c.stroke();c.fill()}
  if(!k.robe&&!k.dress&&!k.sil){c.fillStyle='#F8FAFC';c.beginPath();c.moveTo(nk[0]-16,nk[1]+8);c.lineTo(nk[0]+16,nk[1]+8);c.lineTo(nk[0]*.6,nk[1]+72);c.fill()}}
 const hd=go(nk,180-q.lean*1.2,100);c.save();c.translate(...hd);c.rotate(q.lean*.6*D);c.scale(.86,.86);c.lineWidth=28;c.strokeStyle=INK;
 if(v){c.stroke(HEAD);const g=c.createLinearGradient(0,-240,0,150);g.addColorStop(0,'#FFF69A');g.addColorStop(1,'#FFC400');c.fillStyle=g;c.fill(HEAD)}
 else{const C1=(X,Y,R,col,ry=R)=>{c.beginPath();c.ellipse(X,Y,R,ry,0,0,7);c.stroke();c.fillStyle=col;c.fill()};
  if(k.bun){C1(0,-128,k.bun==2?84:56,k.hair,k.bun==2?66:50);C1(0,-22,160,k.hair,150)}if(k.side){C1(-128,30,44,k.side,66);C1(128,30,44,k.side,66)}
  C1(0,0,150,k.skin);
  c.save();c.beginPath();c.arc(0,0,150,0,7);c.clip();if(k.hair&&!k.robe){c.fillStyle=k.hair;c.beginPath();c.moveTo(-170,-40);c.quadraticCurveTo(-60,k.bun?-150:-110,20,-78);c.quadraticCurveTo(100,-62,170,-20);c.lineTo(170,-200);c.lineTo(-170,-200);c.fill()}
  if(k.beard){c.fillStyle=k.beard;c.beginPath();c.moveTo(-160,20);c.quadraticCurveTo(-90,46,-60,58);c.quadraticCurveTo(0,40,60,58);c.quadraticCurveTo(90,46,160,20);c.lineTo(160,200);c.lineTo(-160,200);c.fill()}c.restore();
  if(k.hat=='crown'){c.fillStyle='#FACC15';c.beginPath();c.moveTo(-132,-84);c.lineTo(-146,-206);c.lineTo(-72,-146);c.lineTo(0,-232);c.lineTo(72,-146);c.lineTo(146,-206);c.lineTo(132,-84);c.closePath();c.stroke();c.fill();c.fillStyle='#EF4444';c.beginPath();c.arc(0,-126,17,0,7);c.fill()}
  if(k.hat=='top'){c.fillStyle=k.hatc;c.beginPath();c.roundRect(-108,-290,216,210,12);c.stroke();c.fill();c.fillStyle='#7F1D1D';c.fillRect(-108,-130,216,34);c.fillStyle=k.hatc;c.beginPath();c.roundRect(-176,-98,352,28,14);c.stroke();c.fill()}
  if(k.hat=='cap'||k.hat=='straw'){c.fillStyle=k.hatc||'#E8CF8A';c.beginPath();c.ellipse(0,-84,k.hat=='cap'?152:112,k.hat=='cap'?78:84,0,Math.PI,0);c.closePath();c.stroke();c.fill();c.beginPath();k.hat=='cap'?c.roundRect(10,-98,184,26,13):c.roundRect(-190,-98,380,26,13);c.stroke();c.fill()}}
 if(k.sil){c.restore();c.restore();return}
 const bl=((T+(v?1:rnd(x|0)*2))%2.9)<.1?.12:1,ang=v||o.angry;c.save();c.translate(0,14);c.scale(1.2,1.2*q.eye*bl);
 for(const z of[-1,1]){c.fillStyle=INK;c.beginPath();if(q.m==3)c.ellipse(z*46,6,32,34,0,0,7);else if(ang){c.moveTo(z*78,-34);c.lineTo(z*18,-10);c.lineTo(z*18,34);c.quadraticCurveTo(z*48,52,z*74,28)}else c.ellipse(z*46,2,17,25,0,0,7);c.fill();c.fillStyle=WH;c.beginPath();c.arc(z*(ang?42:44)+(o.look||0)*(ang?9:5),(ang?8:-5)+(o.lookY||0)*8,ang?10:7,0,7);c.fill()}c.restore();
 if(k.stache){c.strokeStyle=k.stache;c.lineWidth=22;c.beginPath();c.moveTo(-52,66);c.quadraticCurveTo(0,44,52,66);c.stroke()}
 const mc=k.beard&&k.beard!='#F1F1EE'?'#F3D9C4':INK;c.strokeStyle=mc;c.lineWidth=13;c.beginPath();if(q.m==0){c.moveTo(-34,86);c.quadraticCurveTo(14,110,50,76);c.stroke()}else if(q.m==1){c.moveTo(-46,76);c.quadraticCurveTo(4,84,54,72);c.quadraticCurveTo(44,128,4,126);c.quadraticCurveTo(-34,122,-46,76);c.fillStyle=INK;c.fill();c.fillStyle='#FF5A6E';c.beginPath();c.ellipse(6,113,22,8,0,0,7);c.fill()}else if(q.m==2){c.moveTo(-34,98);c.quadraticCurveTo(4,72,42,98);c.stroke()}else{c.ellipse(4,104,22,30,0,0,7);c.fillStyle=INK;c.fill()}
 c.restore();c.restore();
 const wp=h=>{const X=h[0]*s*(o.flip?-1:1),Y=h[1]*s,R=(o.rot||0)*D;return[x+X*Math.cos(R)-Y*Math.sin(R),y+X*Math.sin(R)+Y*Math.cos(R)]},H={l:wp(l[1]),r:wp(r[1]),top:[x,y-560*s]};if(o.flip)[H.l,H.r]=[H.r,H.l];
 if(o.sparks)for(const h of[H.l,H.r]){glow(h[0],h[1],90*s,'rgba(125,249,255,.9)');c.fillStyle=WH;c.beginPath();c.arc(h[0],h[1],20*s,0,7);c.fill();bolt(h[0],h[1],h[0]+(rnd(h[0]|0)-.5)*300*s,h[1]-170*s,8*s,h[0]|0)}
 return H}
return{who,bolt,glow,rnd}};
Object.assign(module.exports,{P,mix,walk,WHO,crowd,INK,YEL,CY});
