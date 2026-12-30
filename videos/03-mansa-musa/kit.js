// Desert, Cairo and Mali drawings on top of the shared kit of video 02, plus real-world maps.
const A=require('../02-vanderbilt/art.js'),path=require('path'),fs=require('fs'),N=path.join(__dirname,'../../node_modules/');
const {Path2D}=require(N+'@napi-rs/canvas'),d3=require('../01-100k-in-america/d3geo.js'),topo=require(N+'topojson-client');
const {INK,YEL,WH,RED,GOLD,sp,circ,ell,rr,poly,line,at,al,sky,ground,cl,rnd,man,guest,HAT,WHO,grad,coin}=A;const c=()=>A.ctx(),T=()=>A.now();
// ---- clothes and people
const turban=(col,gem)=>()=>{sp('M-104 -38 Q-136 -112 -70 -146 Q0 -186 70 -146 Q136 -112 104 -38 Q0 -84 -104 -38 Z',col,9);sp('M-106 -74 Q-10 -96 74 -146 M-60 -58 Q40 -84 112 -100',null,6);if(gem)circ(0,-104,18,gem,7)};
Object.assign(HAT,{tw:turban('#FFFFFF'),tg:turban('#3C8C5A'),tr:turban('#C8503C'),tb:turban('#5F86C9'),ts:turban('#FFFFFF',RED),kufi:()=>sp('M-96 -46 Q-92 -140 0 -142 Q92 -140 96 -46 Q0 -82 -96 -46 Z','#F2E3C4',9),
 crown:()=>{sp('M-86 -92 L-106 -186 L-54 -142 L0 -212 L54 -142 L106 -186 L86 -92 Q0 -124 -86 -92 Z',GOLD,9);circ(0,-138,13,RED,6);sp('M-104 -44 L-98 -98 Q0 -130 98 -98 L104 -44 Q0 -82 -104 -44 Z','#fff',9)}});
const BR='#7A4526',TAN='#D9A066';
Object.assign(WHO,{king:{skin:BR,hair:'short',hc:'#1B1330',hat:'crown',coat:'#1F6E8C',vest:GOLD,pants:'#17506A'},
 old:{skin:BR,hair:'short',hc:'#1B1330',hat:'crown',beard:'full',coat:'#8A3A5E',vest:GOLD,pants:'#5E2540'},
 sultan:{skin:TAN,hair:'short',hc:'#1E1626',hat:'ts',beard:'full',dress:'#5A3A9A'},
 emir:{skin:TAN,hair:'short',hc:'#3A2A22',hat:'tg',beard:'stache',dress:'#D98A3D'},
 umari:{skin:TAN,hair:'short',hc:'#8A8494',hat:'tw',beard:'full',dress:'#4A6B8A'},
 merch:{skin:TAN,hair:'short',hc:'#3A2A22',hat:'tr',beard:'stache',dress:'#3C8C84'},
 aide:{skin:BR,hair:'short',hc:'#1B1330',hat:'kufi',dress:'#D9A93D'},
 captain2:{skin:BR,hair:'short',hc:'#1B1330',hat:'tb',beard:'full',dress:'#8C6A4A'},
 poet:{skin:'#E8B48A',hair:'short',hc:'#3A2A22',hat:'tb',beard:'stache',dress:'#7A2438'},
 griot:{skin:BR,hair:'short',hc:'#EDEDF2',hat:'kufi',beard:'full',dress:'#B5672E'},
 prof:{hair:'bald',hc:'#EDEDF2',beard:'stache',coat:'#5E4A38',tie:RED,f:'calm'},
 mapman:{hair:'short',hc:'#8A8494',hat:'cap',beard:'full',coat:'#6B4A3E'},
 walker:{skin:'#8A5230',hair:'updo',hc:'#241019',dress:'#C2338B',necklace:1}});
const ROBE=['#E9E2D0','#C96A6A','#5FA8D3','#81B29A','#E0A04A','#9A6FB0'],TB=['tw','tr','tg','tb','kufi'];
// townspeople: people of Cairo (k=0) or Mali (k=1)
const folk=(i,x,g,s,o={},k=0)=>i%3==1?man(x,g,s,{skin:k?BR:TAN,hair:'long',hc:ROBE[(i*2+1)%6],dress:ROBE[(i+3)%6],...o}):man(x,g,s,{skin:k?BR:TAN,hair:'short',hc:'#1B1330',hat:TB[i%5],beard:i%2?null:'stache',dress:ROBE[i%6],...o});
// ---- places
const dunes=(y=760,k=0)=>{const S=[['#F2C46B','#E0A04A','#C98434'],['#8A6BA8','#5E4486','#3E2C66'],['#D9B98A','#BF9A66','#9A7648']][k];S.forEach((col,i)=>{const yy=y+i*95,x=c();x.fillStyle=col;x.beginPath();x.moveTo(-100,1300);for(let q=-100;q<=2020;q+=30)x.lineTo(q,yy+34*Math.sin(q*.0042+i*2.1)+18*Math.sin(q*.011+i));x.lineTo(2020,1300);x.fill();x.strokeStyle=INK;x.lineWidth=i?4:9;x.beginPath();for(let q=-100;q<=2020;q+=30)q>-100?x.lineTo(q,yy+34*Math.sin(q*.0042+i*2.1)+18*Math.sin(q*.011+i)):x.moveTo(q,yy+34*Math.sin(q*.0042+i*2.1)+18*Math.sin(q*.011+i));x.stroke()})};
const sun=(x=1580,y=190,r=95)=>{al(.3,()=>circ(x,y,r*1.5+6*Math.sin(T()*2),'#FFF3B0',0));circ(x,y,r,'#FFE36B',0)};
const desert=(k='day',y=760)=>{const x=c();if(k=='day'){x.fillStyle=grad('#58B7E8','#FFE9B8',0,820);x.fillRect(-100,-100,2120,1280);sun()}else sky(k);dunes(y,k=='night'?1:k=='grey'?2:0)};
const pyr=(x,g,w,h)=>{poly([[x-w/2,g],[x,g-h],[x+w/2,g]],'#E3B45C',10);poly([[x+w*.12,g],[x,g-h],[x+w/2,g]],'#B98436',7);for(let i=1;i<6;i++){const k=i/6;poly([[x-w/2*k,g-h*(1-k)],[x+w*.12*k,g-h*(1-k)]],null,4,'rgba(18,8,46,.35)',false)}};
const giza=(g=790)=>{pyr(420,g,520,360);pyr(980,g+10,680,480);pyr(1500,g,420,280)};
const dome=(x,g,w,h,col='#E9D3A0',dc='#4FA39A')=>{rr(x-w/2,g-h,w,h,3,col,8);sp(`M${x-w*.4} ${g-h} Q${x-w*.46} ${g-h-w*.5} ${x} ${g-h-w*.68} Q${x+w*.46} ${g-h-w*.5} ${x+w*.4} ${g-h} Z`,dc,8);poly([[x,g-h-w*.68],[x,g-h-w*.68-26]],null,7,INK,false);for(const q of[-.27,0,.27])A.win(x+q*w,g-h*.72,w*.13,h*.3,0)};
const minaret=(x,g,h,col='#F2DFB2')=>{rr(x-24,g-h,48,h,3,col,8);rr(x-38,g-h*.72,76,18,3,'#C99A5B',7);rr(x-17,g-h-58,34,58,3,col,7);sp(`M${x-21} ${g-h-58} Q${x-20} ${g-h-104} ${x} ${g-h-118} Q${x+20} ${g-h-104} ${x+21} ${g-h-58} Z`,'#4FA39A',7);A.win(x,g-h+30,16,40,0)};
const hut=(x,g,w,h,col)=>{rr(x-w/2,g-h,w,h,3,col,8);for(let i=0;i<Math.max(1,w/75|0);i++)for(let j=0;j<Math.max(1,(h-20)/85|0);j++)A.win(x-w/2+(i+.5)*w/Math.max(1,w/75|0),g-h+34+j*85,26,40,(i+j)%3==0)};
const cairo=(g=800,k='day')=>{if(k=='day'){const x=c();x.fillStyle=grad('#4FB3F2','#FFF0CC',0,g);x.fillRect(-100,-100,2120,1280);sun(1700,150,75)}else sky(k);const C=['#E8CF9A','#D9B57C','#F0DDB0'];for(let i=0;i<13;i++)hut(i*165-20,g,170,170+rnd(i+3)*150,C[i%3]);minaret(330,g,470);minaret(1490,g,520);dome(560,g,250,220);dome(1240,g,290,250,'#F0DDB0','#D98A3D');ground(g,'#D9B57C')};
const stall=(x,g,s,col=RED,goods=1)=>at(x,g,s,0,()=>{for(const q of[-150,150])line([[q,0],[q,-330]],'#8A5A3B',14,7);for(let i=0;i<6;i++)sp(`M${-180+i*60} -390 h60 v70 q-30 34 -60 0 Z`,i%2?'#fff':col,7);rr(-170,-120,340,120,6,'#A5703E',9);if(goods)for(let i=0;i<5;i++)rr(-150+i*62,-160,50,42,8,ROBE[(i+1)%6],7)});
const mud=(x,g,s)=>at(x,g,s,0,()=>{const M='#D9A05E';const st=(x0,x1,y0,n,m)=>{for(let j=0;j<m;j++)for(let i=0;i<n;i++)line([[x0+(x1-x0)*(i+.5)/n,y0+j*62],[x0+(x1-x0)*(i+.5)/n+15,y0+j*62+5]],'#6B4526',8,4)};
 rr(-520,-230,1040,230,6,M,10);for(let i=0;i<11;i++)sp(`M${-520+i*95} -226 L${-500+i*95} -292 L${-480+i*95} -226 Z`,M,8);sp('M-90 0 L-66 -520 Q0 -590 66 -520 L90 0 Z',M,10);st(-54,54,-470,3,6);sp('M-500 -226 L-486 -400 Q-440 -440 -394 -400 L-380 -226 Z',M,10);sp('M500 -226 L486 -400 Q440 -440 394 -400 L380 -226 Z',M,10);st(-480,-400,-370,2,2);st(400,480,-370,2,2);st(-360,-110,-180,6,1);st(110,360,-180,6,1);for(const q of[-330,-200,200,330]){rr(q-26,-110,52,110,[24,24,0,0],'#5A3420',7)}rr(-36,-130,72,130,[34,34,0,0],'#5A3420',8)});
const saltHouse=(x,g,s)=>at(x,g,s,0,()=>{rr(-170,-190,340,190,3,'#F3F8FF',10);for(let j=0;j<4;j++)for(let i=0;i<5;i++)rr(-168+i*70-(j%2)*18+(j%2?18:0),-188+j*47,67,44,2,(i+j)%3?'#E4EEFB':'#FFFFFF',4,'#8FA6C4');rr(-34,-116,68,116,2,'#2A1748',8);sp('M-205 -186 Q-160 -262 -60 -240 Q20 -276 90 -240 Q170 -262 205 -186 Q100 -168 0 -184 Q-100 -168 -205 -186 Z','#B07A45',9)});
const palaceIn=()=>{A.room('#2F6B73','#B5673E',850);const x=c();for(let i=0;i<5;i++){const q=i*430+100;sp(`M${q-130} 850 V420 Q${q-130} 230 ${q} 170 Q${q+130} 230 ${q+130} 420 V850 Z`,'#1D4A54',9);circ(q,330,34,GOLD,7)}x.fillStyle='rgba(0,0,0,.12)';x.fillRect(-100,790,2120,60)};
const throne=(x,g,s)=>at(x,g,s,0,()=>{sp('M-150 0 V-420 Q-150 -560 0 -600 Q150 -560 150 -420 V0 Z',GOLD,11);sp('M-112 -40 V-410 Q-112 -510 0 -545 Q112 -510 112 -410 V-40 Z','#A83250',8);circ(0,-600,24,RED,8);rr(-180,-60,360,60,8,'#B5832A',10)});
// ---- animals and things
const camel=(x,g,s,{load=1,walk=1,i=0,col='#D9A25C'}={})=>at(x,g+(walk?-Math.abs(Math.sin(T()*4+i))*5:0),s,0,()=>{const k=walk?Math.sin(T()*4+i)*26:0;for(const [q,m] of[[-92,-1],[92,1],[-66,1],[68,-1]])line([[q,-170],[q+k*m*.5,-84],[q+k*m,-4]],m<0?'#B9803E':col,24,7);
 sp('M-150 -210 Q-190 -200 -186 -130',null,14,'#8A5A2C');sp('M-150 -170 Q-160 -262 -80 -262 Q-40 -340 10 -340 Q50 -330 74 -262 Q124 -262 150 -226 Q186 -240 196 -330 Q204 -396 262 -396 Q318 -394 330 -360 Q326 -330 268 -334 Q250 -330 246 -280 Q236 -170 150 -140 Q0 -120 -126 -138 Q-148 -146 -150 -170 Z',col,10);circ(266,-370,8,INK,0);sp('M222 -388 L212 -424 L240 -396',col,7);sp('M300 -350 L326 -352',null,5);
 if(load){sp('M-74 -274 Q0 -372 82 -274 L96 -196 H-90 Z','#A83250',8);for(const q of[-46,48])A.bag(q,-196,.62);}});
const elephant=(x,g,s)=>at(x,g,s,0,()=>{const G='#9AA3B5';for(const q of[-170,-80,70,150])rr(q-34,-150,68,150,12,q%20?'#8089A0':G,9);sp('M-240 -240 Q-250 -420 0 -430 Q230 -430 236 -250 Q236 -120 0 -120 Q-230 -120 -240 -240 Z',G,11);sp('M150 -390 Q300 -470 360 -350 Q386 -300 378 -200 Q374 -90 400 -60 Q360 -30 338 -80 Q330 -170 312 -220 Q200 -190 150 -260 Z',G,11);ell(178,-310,74,100,'#B4BCCB',9);circ(296,-340,12,INK,0);sp('M322 -236 Q380 -210 420 -250 Q400 -200 330 -206 Z','#fff',7);sp('M-238 -270 Q-280 -240 -274 -170',null,10)});
const bar=(x,y,s,rot=0)=>at(x,y,s,rot,()=>{poly([[-90,34],[-66,-34],[66,-34],[90,34]],GOLD,9);poly([[-52,-22],[52,-22],[60,2],[-60,2]],'#FFE36B',0)});
const saltBlock=(x,y,s)=>at(x,y,s,0,()=>{rr(-80,-50,160,100,6,'#F3F8FF',9);sp('M-60 -30 L-20 -34 M10 20 L56 12 M-50 24 L-30 28',null,6,'#A9BEDA')});
const silver=(x,y,r)=>{circ(x,y,r,'#C9D2E0',r*.16);circ(x,y,r*.7,'#EDF1F8',r*.08,'#8C98AE')};
const ship=(x,y,s,i=0)=>at(x,y+7*Math.sin(T()*2+i),s,.03*Math.sin(T()*1.6+i),()=>{line([[0,-20],[0,-250]],'#8A5A3B',12,6);sp('M6 -240 Q110 -160 66 -40 L6 -40 Z',i%2?'#FFF6E0':'#F0C98A',8);sp('M-150 -26 Q0 10 150 -40 Q130 46 60 50 H-70 Q-130 46 -150 -26 Z','#8A4A26',9)});
const scale=(x,y,s,k)=>at(x,y,s,0,()=>{const a=k*.3;line([[0,0],[0,-520]],'#8A5A3B',26,8);rr(-120,-10,240,34,8,'#8A5A3B',9);const X=300*Math.cos(a),Y=300*Math.sin(a);line([[-X,-510-Y],[X,-510+Y]],GOLD,18,8);return[X,Y]});
const calcu=(x,y,s,t,sub)=>at(x,y,s,0,()=>{rr(-250,-330,500,660,36,'#3A3266',12);rr(-205,-285,410,150,14,'#CFF3D8',9);A.tx(t,185,-215,84,INK,'right',370);if(sub)A.tx(sub,185,-160,30,'#3A6B4A','right',370);for(let i=0;i<12;i++)rr(-200+(i%3)*140,-100+(i/3|0)*100,120,78,14,i%3==2?YEL:'#EDE7F7',7)});
const phone=(x,y,s,f)=>at(x,y,s,0,()=>{rr(-230,-400,460,800,54,'#1B1330',12);rr(-200,-350,400,700,26,'#fff',6);f()});
const book=(x,y,s,f)=>at(x,y,s,0,()=>{sp('M0 -150 Q-150 -210 -330 -160 V190 Q-150 140 0 200 Q150 140 330 190 V-160 Q150 -210 0 -150 Z','#FFF6E0',11);poly([[0,-150],[0,200]],null,7,INK,false);for(let i=0;i<5;i++){sp(`M-290 ${-100+i*52} Q-150 ${-140+i*52} -40 ${-96+i*52}`,null,8,'#C9BFA6');sp(`M290 ${-100+i*52} Q150 ${-140+i*52} 40 ${-96+i*52}`,null,8,'#C9BFA6')}if(f)f()});
const plant=(x,g,s,k)=>at(x,g,s,0,()=>{ell(0,6,110,30,'#8A5A3B',9);if(k>0){const h=230*k;line([[0,0],[0,-h]],'#2E8B57',14,7);sp(`M0 ${-h*.4} q60 -60 96 -20 q-30 46 -96 20 Z M0 ${-h*.6} q-60 -60 -96 -20 q30 46 96 20 Z`,'#4CAF6A',7);coin(0,-h-34*k,52*k)}});
// ---- maps: real coastlines
const land=JSON.parse(fs.readFileSync(N+'world-atlas/land-50m.json')),LAND=topo.feature(land,land.objects.land),us=JSON.parse(fs.readFileSync(N+'us-atlas/states-10m.json')),USA=topo.merge(us,us.objects.states.geometries.filter(g=>!['02','15','72','78','66','60','69'].includes(g.id))),TX=topo.feature(us,us.objects.states.geometries.find(g=>g.id=='48'));
const mk=(lon,lat,k,x=960,y=540)=>{const p=d3.geoMercator().center([lon,lat]).scale(k).translate([x,y]).clipExtent([[-200,-200],[2120,1280]]),g=d3.geoPath(p);return{p,land:new Path2D(g(LAND)||''),path:o=>new Path2D(g(o)||'')}};
const M={af:mk(10,21,1180),west:mk(-3,19,1900),atl:mk(-32,14,1000),usa:mk(-97,38.5,1950)};
const MALI=[[-17.2,14.8],[-16,16.8],[-11,17.6],[-6,18.2],[-2,18],[1,17],[1.2,15],[-2,13.5],[-5,11.5],[-8,10],[-11.5,10.2],[-14,11],[-16.6,12.4]];
const map=(m,seaCol='#2C7FB8',landCol='#EBCB8B')=>{const x=c();x.fillStyle=seaCol;x.fillRect(-100,-100,2120,1280);for(let i=0;i<24;i++)al(.28,()=>sp(`M${(i*211)%1900} ${(i*137)%1060} q18 -12 36 0 q18 12 36 0`,null,6,'#BFE4FF'));sp(m.land,landCol,8)};
const mali=(m,o=1)=>al(o,()=>{const P=MALI.map(q=>m.p(q)),x=c();x.beginPath();P.forEach((p,i)=>{const n=P[(i+1)%P.length],q=[(p[0]+n[0])/2,(p[1]+n[1])/2];i?x.quadraticCurveTo(p[0],p[1],q[0],q[1]):x.moveTo(q[0],q[1])});const p=P[0],n=P[1];x.quadraticCurveTo(p[0],p[1],(p[0]+n[0])/2,(p[1]+n[1])/2);x.closePath();x.fillStyle='rgba(31,179,107,.8)';x.fill();x.strokeStyle=INK;x.lineWidth=8;x.stroke()});
const route=(m,pts,k,col=RED)=>{const P=pts.map(q=>m.p(q)),L=[];for(let i=0;i<P.length-1;i++)for(let j=0;j<20;j++)L.push([A.lerp(P[i][0],P[i+1][0],j/20),A.lerp(P[i][1],P[i+1][1],j/20)]);L.push(P[P.length-1]);const n=Math.max(2,Math.ceil(L.length*cl(k)));const Q=L.slice(0,n);poly(Q,null,26,INK,false);poly(Q,null,13,col,false);return Q[Q.length-1]};
module.exports=Object.assign(A,{folk,dunes,sun,desert,pyr,giza,cairo,stall,mud,saltHouse,palaceIn,throne,camel,elephant,bar,saltBlock,silver,ship,scale,calcu,phone,book,plant,map,mali,route,M,USA,TX,mk,ROBE,dome,minaret});
