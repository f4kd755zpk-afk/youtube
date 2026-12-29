// The whole film as shots. Each shot: s(seconds, name, draw(c,u), options). u = seconds inside the shot.
import {P,mix,V} from './rig.js';
import {RIM,RH,BR} from './arena.js';
const {sin,cos,abs,PI,min,max,atan2,hypot,floor,exp,sqrt}=Math;
const cl=(x,a=0,b=1)=>min(b,max(a,x)),lp=(a,b,k)=>a+(b-a)*k,ss=(a,b,x)=>{const k=cl((x-a)/(b-a));return k*k*(3-2*k)},l3=(a,b,k)=>a.map((v,i)=>lp(v,b[i],k));
// keyframes: K(u,[t,value],[t,value]...) for numbers, arrays and poses
const K=(u,...k)=>{if(u<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(u<k[i][0]){const e=ss(k[i-1][0],k[i][0],u),a=k[i-1][1],b=k[i][1];return typeof a=='number'?lp(a,b,e):Array.isArray(a)?l3(a,b,e):mix(a,b,e)}return k[k.length-1][1]};
const E=PI/2,Wd=-PI/2; // facing +x, -x
const wob=(u,p,f=1.7)=>({...p,cr:p.cr+.012*(1+sin(u*f)),hr:p.hr+.02*sin(u*f*.6),shr:p.shr+.12*sin(u*f)});
// faces
const F={calm:{},smile:{sm:.9,by:.2},grin:{sm:1,mo:.45,by:.4},joy:{sm:1,mo:.95,by:.8,eo:1.05},smirk:{sm:.6,br:.35,eo:.75},focus:{br:.65,sm:-.15,eo:.8},wow:{eo:1.35,by:1.1,br:-.45,mo:.85,mw:.62,sm:0},scared:{eo:1.35,by:.9,br:-.8,sm:-.7,mo:.3,mw:.8},sad:{br:-.95,by:.35,sm:-.9,eo:.75},angry:{br:1.1,sm:-.7,eo:.95,gr:.9,red:.75},yell:{br:1.1,sm:-.35,mo:1,mw:1.1,red:1,eo:1.15},tired:{eo:.5,br:-.5,by:.2,mo:.5,mw:.65,sm:-.1,red:.18},strain:{gr:1,br:.8,eo:.7,red:.35}};
// ---- body cycles
const run=(L,d,A=.55,k=1)=>{const f=PI*d/(2*A*L);const leg=q=>[.12,.03+max(0,-sin(q))*.52*k,A*cos(q)-.08,max(0,-sin(q))*.9*k+max(0,-cos(q))*.25];
  return{lf:leg(f),rf:leg(f+PI),lh:[.18,-.42+.12*cos(f),-.5*cos(f)+.08],rh:[.18,-.42-.12*cos(f),.5*cos(f)+.08],lean:.24*k,y:.035*abs(sin(f))*L,cr:.07+.05*abs(cos(f))*k,tw:.24*cos(f),side:.05*sin(f),hx:.04*sin(f),hr:-.04*sin(f),hp:-.06+.04*cos(2*f),cl:.7,cu:.7}};
const walk=(L,d)=>({...run(L,d,.36,.4),lean:.07,cr:.04});
const clapP=(u,hz=2.6,hi=0)=>{const g=.5+.5*sin(u*PI*2*hz),b=sin(u*PI*hz);return{lh:[-.2+.42*g,-.12+hi+.07*g,.62-.05*g],rh:[-.2+.42*g,-.12+hi+.07*g,.62-.05*g],cl:.05,cu:.05,...F.joy,mo:.6+.35*abs(sin(u*2.3)),cr:.06+.05*abs(b),side:.07*sin(u*PI*hz*.5),hx:.05*sin(u*PI*hz*.5),hr:.09*sin(u*PI*hz*.5+.7),hp:-.05+.07*b,shr:.35*g}};
// a jump with a crouch before it, tucked legs in the air and pumping fists
const jumpJoy=(u,H=.3,hz=1.7)=>{const n=floor(u*hz),q=(u*hz)%1,g0=.34,a=cl((q-g0)/(1-g0)),air=q>g0?4*a*(1-a):0,cu=q<g0?sin(q/g0*PI):0,k=n%2?1:-1,t=cl(air*1.4);return{y:air*H,cr:.04+.26*cu,lean:.16*cu-.1*air,side:.09*k*air,tw:.16*k*air,lh:[.3+.1*air,.38+.56*air-.1*cu,.32-.2*air],rh:[.3+.1*air,.38+.56*air-.1*cu,.32-.2*air],cl:1,cu:1,lf:[.2+.05*air,.1*t,-.16*t*k,.75*t],rf:[.2+.05*air,.1*t+.08*t,.16*t*k-.1*t,.85*t],hr:.1*k*air,hp:-.14*air+.12*cu,...F.joy,mo:.55+.42*air}};
const rage=(u)=>{const st=max(0,sin(u*9)),q=u*17,w=sin(u*2.1);return{lean:.2+.1*sin(u*9+1),cr:.08+.07*max(0,-sin(u*9)),tw:.28*w,side:.07*sin(u*4.5),lh:[.18+.12*max(0,w),-.02+.2*sin(q),.55],rh:[.18+.12*max(0,-w),-.02-.2*sin(q),.55],cl:1,cu:1,rf:[.2,st*.35,.1,0],hr:.07*sin(u*21),hp:.05+.08*sin(u*9),shr:.6,...(sin(u*3.3)>0?F.yell:F.angry)}};
const headHold={lh:[-.02,.5,.12],rh:[-.02,.5,.12],cl:.15,cu:.15};
const hips={lh:[.28,-.62,-.02],rh:[.28,-.62,-.02],cl:.8,cu:.8};
const cross={lh:[-.38,-.36,.4],rh:[-.42,-.42,.44],cl:.6,cu:.6};
const pant=u=>({cr:.2,lean:1.02+.05*sin(u*7),lf:[.32,0,.02,0],rf:[.32,0,.02,0],lh:[-.02,-.72,.12],rh:[-.02,-.72,.12],shr:.6*sin(u*7),hp:-.12+.06*sin(u*7),...F.tired});
const shout=u=>({lh:[-.12,.38,.42],rh:[.25,.75+.1*sin(u*8),.2],cu:1,cl:.1,...F.yell,red:.2,sm:.3,br:.2});
const dance=u=>{const b=u*7.4,s1=sin(b),st=max(0,s1),sr=max(0,-s1);return{lh:[.3,.25+.45*s1,.32],rh:[.3,.25-.45*s1,.32],cl:1,cu:1,side:.2*s1,hx:.13*s1,cr:.1+.08*abs(cos(b)),tw:.35*sin(b+.5),lf:[.24+.05*sr,.2*sr,.08*sr,.2*sr],rf:[.24+.05*st,.2*st,.08*st,.2*st],hr:-.16*s1,hp:.06*cos(b*2),shr:.3*s1,y:.03*abs(s1),...F.joy,mo:.55+.35*abs(s1)}};
// ---- ball
const arc=(t,a,b,D)=>{const k=t/D,vy=(b[1]-a[1])/D+4.9*D;return[lp(a[0],b[0],k),a[1]+vy*t-4.9*t*t,lp(a[2],b[2],k)]};
const dropB=(t,y0,v0=2)=>{let y=y0,v=-v0,x=0;while(true){const T=(v+sqrt(v*v+19.6*max(0,y-BR)))/9.8;if(t<=T||x>7)return max(BR,y+v*t-4.9*t*t);t-=T;v=(-(v-9.8*T))*.66;y=BR;x++}};
const through=(c,t,sd,z=0,v=2)=>c.ball(sd*(RIM-.02-min(1,max(0,t-.6))*.8*1),dropB(t,RH-.05,v),z+.25*max(0,t-.6),t*3);
const dY=(t,T,h)=>BR+(h-BR)*abs(cos(PI*t/T)); // dribble height, floor at T/2
const bnc=(a,b,T,g=.8)=>{const r=[];for(let t=T/2;t<b-a;t+=T)r.push([a+t,'bounce',g]);return r};
const onTop=b=>[b[0],b[1]+BR+.06,b[2],1];
const hold2=(b,yaw,o=.03)=>{const x=cos(yaw),z=-sin(yaw),fx=sin(yaw),fz=cos(yaw),R=BR+o;return{lw:[b[0]+x*R-fx*.05,b[1]-.05,b[2]+z*R-fz*.05,1],rw:[b[0]-x*R-fx*.05,b[1]-.05,b[2]-z*R-fz*.05,1],pb:1,cl:.3,cu:.3}};
const at=(p,b)=>[p[0],p[1],p[2],b];const look=(x,y,z,k=1)=>({lk:[x,y,z,k]});
const HT=2.12,HS=1.2; // head heights
const fwd=(x,z,yaw,f,s=0)=>[x+sin(yaw)*f-cos(yaw)*s,z+cos(yaw)*f+sin(yaw)*s]; // s>0 = right hand side
// dribbling runner
const dribRun=(c,ch,x,z,yaw,d,t,T,face,o={})=>{const L=ch.o.shin+ch.o.thigh,h=ch==c.T?1.02:.62,b=fwd(x,z,yaw,ch==c.T?.5:.34,ch==c.T?.42:.32),y=dY(t,T,h),p=P(run(L,d),face,{x,z,yaw,...o});const B=[b[0],y,b[1]];p.rw=[b[0],max(y,h*.72)+BR+.05,b[1],1];p.pb=0;p.cu=.25;c.ball(...B,-d*3);c.put(ch,p);return B};
// ---- reaction shots
const S=[];const s=(d,n,f,o={})=>S.push({d,n,f,sc,clk,cr:[.55,.05,0],...o});let sc=[0,0],clk='10:00';
const coachAt={CR:[4.2,-8.5],CB:[-4.2,-8.5]};
const coach=(d,who,pf,o={})=>s(d,who+' '+(o.t||''),(c,u)=>{const[x,z]=coachAt[who];const p=P(pf(u,c));c.put(c[who],{...p,x:x+p.x,z:z+p.z,yaw:p.yaw+(o.yaw??0)});if(o.steam)c.steam(c[who],u);if(o.sweat)c.sweat(c[who],u);const k=u/d,w=o.w??3.6;c.cam([x+(o.sx??.9)-(k*.35),1.55+(o.cy??0),z+w-k*.35],[x+(o.tx??0),(o.ty??1.42),z],o.fov??34,o.shake??0)},o);
const fans=(d,pf,o={})=>s(d,'fans',(c,u)=>{c.F.forEach((f,i)=>{const p=P(pf(u+i*.37,i));p.x+=-2.65+i*1.06;p.z=11.75;p.y+=.5;p.yaw=PI;c.put(f,p)});const k=u/d;c.cam([lp(1.6,-1.6,k)*(o.dir||1),1.9,7.1],[lp(.7,-.7,k)*(o.dir||1),1.55,11.7],31)},{dof:2.2,cr:[1,.2,0],...o});
const face=(d,who,pf,o={})=>s(d,'face '+who,(c,u)=>{const x=o.x??0,z=o.z??0,yaw=o.yaw??0;const p=P(pf(u,c),{x,z,yaw});c.put(c[who],p);if(o.sweat)c.sweat(c[who],u,o.sweat);const h=who=='T'?HT:HS,k=u/d,r=(who=='T'?1.75:1.5)*(o.far||1)*(1-.12*k),a=yaw+(o.a??.35);c.cam([x+sin(a)*r,h+(o.up??.05),z+cos(a)*r],[x,h-(o.dn??.1),z],o.fov??34)},o);

// ================= INTRO =================
const ref=(c,p)=>c.put(c.RF,P(p));
s(8,'arena',(c,u)=>{const k=ss(0,8,u);c.put(c.T,wob(u,P({x:1.1,yaw:Wd,...cross,...F.smirk})));c.put(c.S,wob(u,P({x:-1.1,yaw:E,...hips,...F.focus})));ref(c,{x:0,z:-1.3,...hips});c.ball(0,1.0,-1.0);c.put(c.CR,P({x:4.2,z:-8.5,...clapP(u,2)}));c.put(c.CB,P({x:-4.2,z:-8.5,...clapP(u+.2,2)}));
  c.cam([lp(-17,-3,k),lp(9.5,2.3,k),lp(15,8.5,k)],[lp(2,0,k),lp(3.2,1.2,k),0],lp(52,38,k));
  c.over=u=>{const a=ss(1.2,2,u)*(1-ss(6.4,7,u));if(a<=0)return;c.X.globalAlpha=a;const z=(1-ss(1.2,1.9,u))*400;c.text('УЗУН',400-z,560,104,'#ff4038');c.text('VS',640,560,64,'#ffc928');c.text('КЫСКА',905+z,560,104,'#4aa3ff');c.X.globalAlpha=1}},{nohud:1,cr:[1,.55,0],s:[[0,'cheerL',.8],[1.5,'whoosh',.8],[1.9,'slam',.5]]});
fans(5,(u,i)=>i%3==1?{...jumpJoy(u,.18)}:clapP(u,2.4),{nohud:1,cr:[1,.5,0],s:[[0,'claps',.9],[2.4,'claps',.9]]});
s(6.5,'introT',(c,u)=>{c.put(c.T,wob(u,P(K(u,[2.6,P(hips,F.focus)],[3.6,P(cross,F.smirk,{hp:-.1})]),{lk:[.6,1.9,4,ss(2,3,u)]})));const k=ss(.3,3.3,u);c.cam([.9,lp(.35,1.35,k),lp(2.3,3.5,k)],[0,lp(.2,1.75,k),0],36);
  c.over=u=>{const a=ss(3.2,3.7,u);if(a>0){c.X.globalAlpha=a;c.text('УЗУН',930,300,84,'#ff4038','left');c.text('БОЮ: 2,10 М',934,365,34,'#fff','left');c.X.globalAlpha=1}}},{nohud:1,cr:[.7,.3,1],s:[[.3,'whoosh',.7],[3.2,'slam',.8],[3.4,'cheerM',.7]]});
s(7,'introS',(c,u)=>{const q=ss(3.2,3.7,u)-ss(5.6,6.0,u);c.put(c.S,wob(u,P(K(u,[2.9,P(hips,F.smile)],[3.3,P(F.grin,{rh:[.3,.8,.2],cu:.05,lh:[.28,-.62,0],cl:.8})],[5.4,P(F.grin,{rh:[.3,.8,.2],cu:.05,lh:[.28,-.62,0],cl:.8})],[6,P(cross,F.focus)]),{rh:q>.5?[.3+.14*sin(u*13),.8,.2]:K(u,[5.4,[.3,.8,.2]],[6,cross.rh])},look(.4,1.5,4,ss(2,2.6,u)))));
  const k=ss(1.5,2.5,u);c.cam([.7,lp(2.1,1.05,k),lp(3.4,2.5,k)],[0,lp(2.1,.92,k),0],36);
  c.over=u=>{const w=ss(.4,.7,u)*(1-ss(1.4,1.7,u));if(w>0){c.X.globalAlpha=w;c.text('?',640,340,150,'#ffc928');c.X.globalAlpha=1}const a=ss(2.8,3.2,u);if(a>0){c.X.globalAlpha=a;c.text('КЫСКА',860,300,84,'#4aa3ff','left');c.text('БОЮ: 1,70 М',864,365,34,'#fff','left');c.X.globalAlpha=1}}},{nohud:1,cr:[.7,.3,-1],s:[[1.6,'whoosh',.8],[2.7,'awe',.9],[3.3,'cheerM',.6]]});
s(6,'faceoff',(c,u)=>{const k=ss(0,6,u),d=.72;c.put(c.T,wob(u,P({x:d,yaw:Wd,...hips,...K(u,[0,P(F.focus)],[2.5,P(F.focus)],[3.2,P(F.smirk)]),...hips,x:d,yaw:Wd,lean:.12},look(-d,1.2,0))));const pz=P(K(u,[1.4,P(F.focus,hips)],[2.4,P(F.wow,{lh:[.25,-.8,.1],rh:[.25,-.8,.1]})],[4.2,P(F.wow)],[4.9,P(F.focus,{lh:[.2,-.45,.45],rh:[.2,-.45,.45],cl:1,cu:1})]),{x:-d,yaw:E},look(d,2.15,0));c.put(c.S,wob(u,pz));c.cam([lp(-1,.9,k),1.25,lp(4.6,4.1,k)],[0,1.3,0],36)},{nohud:1,s:[[1.8,'gasp',.7],[4.4,'heart',.6]]});
face(3,'S',u=>P(F.wow,look(.7,2.0,1.6),{hr:.05*sin(u*2)}),{yaw:.0,a:.1,nohud:1,s:[[.2,'awe',.8]]});
face(3,'T',u=>P(F.grin,look(.9,1.2,1.0),{shr:.4*sin(u*14),mo:.4+.25*sin(u*14)}),{a:.2,up:-.35,nohud:1,s:[[.1,'laugh',.7]]});
// comparison card
s(8,'compare',(c,u)=>{c.put(c.T,wob(u,P({x:-.85,yaw:.25},cross,F.smirk)));c.put(c.S,wob(u,P({x:.75,yaw:-.25},hips,F.focus)));c.cam([0,1.35,6.4],[0,1.22,0],30);
  c.over=u=>{c.rect(0,0,1280,720,'rgba(5,8,25,.25)',0);c.text('САЛЫШТЫРУУ',640,60,44,'#ffc928');const R=[['БОЮ',10,5],['КҮЧҮ',9,5],['ЫЛДАМДЫГЫ',4,10],['ЧЫДАМЫ',5,9],['АЛЫСТАН ЫРГЫТУУ',5,10]];R.forEach(([n,a,b],i)=>{const k=ss(.7+i*.9,1.4+i*.9,u);if(k<=0)return;c.X.globalAlpha=k;const y=165+i*98;c.text(n,60,y,23,'#fff','left');c.text(n,1220,y,23,'#fff','right');for(let j=0;j<10;j++){const on=k*10>j;c.rect(60+j*32,y+20,27,20,on&&j<a?'#ff4038':'rgba(255,255,255,.18)',4);c.rect(1193-j*32,y+20,27,20,on&&j<b?'#4aa3ff':'rgba(255,255,255,.18)',4)}c.X.globalAlpha=1})}},{nohud:1,dof:5,s:[0,1,2,3,4].map(i=>[.7+i*.9,'whoosh',.55])});
s(4.8,'tipoff',(c,u)=>{const tb=.9,j=(t0,h,w)=>{const q=(u-t0)/w;return q>0&&q<1?4*q*(1-q)*h:0};const by=u<tb?1.35:u<1.85?min(3.0,1.35+5.6*(u-tb)-4.9*(u-tb)**2+0):0;const hit=1.75,by2=1.35+5.6*(hit-tb)-4.9*(hit-tb)**2;
  const B=u<hit?[0,by,0]:arc(u-hit,[0,by2,0],[5,1.2,1],.9);B[1]=max(BR,B[1]);ref(c,{x:0,z:-.75,yaw:0,...K(u,[.5,P({lh:[.2,-.5,.5],rh:[-.2,-.35,.6]})],[.95,P({lh:[.2,-.5,.4],rh:[-.2,.7,.6]})],[1.6,P({z:-.3})]),x:0,z:-.75-ss(1.2,2.2,u)*1.2,...look(0,2,0)});
  const yT=j(1.35,.42,.75),yS=j(1.2,.55,.7)+j(2.0,.45,.6);c.put(c.T,P(K(u,[1.1,P({cr:.16,lean:.15,...F.focus})],[1.6,P({rh:[-.12,.96,.3],lh:[.4,.1,.2],...F.strain})],[2.4,P(F.grin)]),{x:.62,yaw:Wd,y:yT,rf:[.17,0,yT>0?-.15:0,yT>0?.7:0],lf:[.17,0,yT>0?-.1:0,yT>0?.7:0]},look(...B)));
  c.put(c.S,P(K(u,[1.0,P({cr:.25,lean:.2,...F.focus})],[1.4,P({rh:[-.05,.97,.1],lh:[.05,.97,.1],...F.strain})],[2.7,P({rh:[-.05,.97,.1],lh:[.05,.97,.1],...F.strain})],[3.3,P(F.scared)]),{x:-.62,yaw:E,y:yS},look(...B)));c.ball(...B,u*4);c.cam([lp(-1.8,1.2,u/6),1.0,4.6],[lp(0,.4,u/6),1.75,0],42)},{s:[[.3,'whistle',.6],[1.75,'thud',.7],[1.9,'cheerM',.8]],cr:u=>[.6,.5*ss(1.7,2.2,u),0]});

// ---- dunk by the tall player towards +x
const dunk=(c,u,o={})=>{const tj=o.tj??2.2,x0=o.x0??3,xj=10.7,z0=o.z0??0,td=tj+.52,th=td+.75;let x,z,y=0;const kk=cl(u/tj);x=u<tj?lp(x0,xj,kk):lp(xj,11.72,ss(tj,td,u));z=lp(z0,0,ss(0,tj,u));if(u>tj)y=u<th?lp(0,.78,sin(cl((u-tj)/(td-tj))*E)):max(0,.78-4.9*(u-th)**2);const yaw=E;
  if(u<tj-.45){dribRun(c,c.T,x,z,yaw,x-x0,u,.5,F.focus)}
  else{const g=ss(tj-.45,tj-.1,u);const hi=K(u,[tj-.45,[.45,1.1,.3]],[tj,[.35,2.0,.15]],[td-.18,[-.05,3.75,.05]],[td,[RIM-11.72,RH+.12,0]]);const b=[x+hi[0]*(u<td-.18?1:1),hi[1],z+hi[2]*(1-0)];const r=run(1.12,x-x0);let p=P(u<tj?r:{},{x,z,y,yaw});
    if(u<td){c.ball(...b,u*3);Object.assign(p,F.strain,hold2(b,yaw));if(u>tj)Object.assign(p,{lf:[.15,.12,-.35,.8],rf:[.15,.42,.12,.5],lean:.05,cr:0,hp:-.3})}
    else{through(c,u-td,1,0,4);const hang=u<th;Object.assign(p,hang?{lw:[RIM-.02,RH+.03,.2,1],rw:[RIM-.02,RH+.03,-.2,1],cl:1,cu:1,lf:[.12,.25,-.3+.25*sin((u-td)*7),.7],rf:[.12,.4,-.1+.25*sin((u-td)*7),.7],...F.yell,red:0}:{...K(u,[th,P({lf:[.15,.1,0,.5],rf:[.15,.1,0,.5]})],[th+.45,P({cr:.28,lean:.3})],[th+.8,P({lh:[.35,.3,.1],rh:[.35,.3,.1],cl:1,cu:1,lean:-.08})]),...F.yell,red:0,sm:.6,br:.5,x,z,y,yaw:yaw+ss(th+.4,th+1,u)*-E})}
    c.put(c.T,p);c.rim(1,cl((u-td)*1.3),u>td?(u<th?-.5+.12*sin((u-td)*22)*exp(-(u-td)*2):-.4*exp(-(u-th)*6)*cos((u-th)*28)):0)}
  return{x,z,y,td,th}};
const defS=(c,u,x,z,yaw,f=F.focus,o={})=>c.put(c.S,P({cr:.2+.03*sin(u*9),lean:.2,lf:[.4,max(0,sin(u*11))*.08,.1,0],rf:[.4,max(0,-sin(u*11))*.08,-.05,0],lh:[.55,-.05+.1*sin(u*7),.4],rh:[.55,.1-.1*sin(u*7),.4],cl:.1,cu:.1,...f,...o,x,z,yaw}));

// ================= TALL: STRENGTH =================
const A1=['УЗУНДУН КҮЧҮ','БИЙИКТИК ЖАНА КҮЧ','#ff6a60',520];
sc=[0,0];clk='09:12';
s(6,'dunk1',(c,u)=>{const q=dunk(c,u,{x0:2.4,tj:2.6});const sx=lp(6.2,9.6,ss(.8,2.4,u));defS(c,u,sx,lp(.2,-.95,ss(.5,1.3,u)),Wd,u>2.2?F.wow:F.focus,{...look(q.x,2.2,0),y:u>2.5&&u<3?.25*sin((u-2.5)*2*PI):0,z:0});c.cam([lp(4.5,9.2,ss(0,3,u)),1.7,lp(6.4,5.2,ss(1,3,u))],[lp(3.6,11.4,ss(0,2.9,u)),lp(1.4,2.0,ss(2,3,u)),0],44,u>3.12&&u<3.5?.03:0)},{act:A1,sc:u=>u>3.15?[2,0]:[0,0],s:[...bnc(0,2.1,.5),[2.5,'squeak',.5],[2.65,'whoosh2',.6],[3.12,'slam',1],[3.12,'clang',.8],[3.3,'cheerL',1]],cr:u=>[.6,ss(3,3.4,u),1]});
sc=[2,0];
s(5,'dunk1 replay',(c,u)=>{const t=2.35+u*.23;dunk(c,t,{x0:2.4,tj:2.6});defS(c,t,9.7,1.0,Wd,F.wow,look(11.7,3,0));c.cam([lp(13.6,12.9,u/5),.55,lp(2.6,3.2,u/5)],[11.75,2.35,0],50)},{slow:1,s:[[0,'whoosh',.5],[3.35,'slam',.9],[3.5,'awe',.8]],cr:[.5,.8,1]});
fans(3.2,(u,i)=>i>3||i==2?jumpJoy(u,.25):i==0||i==1?{...F.sad,...cross}:{...F.sad,...headHold},{cr:[1,.7,1],s:[[0,'cheerM',1]]});
coach(4,'CR',u=>jumpJoy(u,.32,1.9),{t:'joy',s:[[0,'cheerS',.7],[1.6,'laugh',.5]],cr:[1,.7,1],w:4});
coach(4,'CB',u=>P(rage(u)),{t:'rage',steam:1,s:[[.1,'steam',.35],[.35,'thud',.7],[1.05,'thud',.7],[1.75,'thud',.7],[2.45,'thud',.7]],sx:-.9});
// block
const block=(c,u)=>{const ts=1.5,tb=ts+.33;const a=[5.1,1.62,0],pre=[5.0,.95,0];const j=(t0,h,w)=>{const q=(u-t0)/w;return q>0&&q<1?4*q*(1-q)*h:0};const yS=j(1.2,.35,.65),yT=j(1.45,.38,.75);
  let B;if(u<1.0)B=pre;else if(u<ts)B=K(u,[1.0,pre],[ts,a]);else if(u<tb)B=l3(a,[5.75,2.95,0],(u-ts)/(tb-ts));else B=arc(u-tb,[5.75,2.95,0],[-1,.14,3],.85);if(u>tb+.85){B=[-1-(u-tb-.85)*4,BR+.7*abs(sin((u-tb-.85)*5))*exp(-(u-tb-.85)),3+(u-tb-.85)*2]}
  const fS=u<tb?F.focus:F.wow;const pS=u<ts?P({cr:.15*(1-ss(1,1.3,u)),...fS,...hold2(B,E)}):P({lh:[-.1,.85,.35],rh:[-.1,.95,.35],...fS});c.put(c.S,P(u>2.4?mix(pS,P(F.wow),ss(2.4,2.9,u)):pS,{x:4.75,yaw:E,y:yS},look(...(u<tb?[6.2,2.2,0]:B))));
  const pT=P(K(u,[1.2,P({cr:.12,lh:[.5,.1,.3],rh:[.5,.1,.3],...F.smirk})],[1.7,P({rh:[-.15,.85,.55],lh:[.4,.2,.3],...F.strain})],[1.95,P({rh:[-.35,.3,.75],lh:[.4,.2,.2],...F.yell,red:0})],[2.9,P({rh:[-.2,.45,.5],lh:hips.lh,...F.smirk})]),{x:6.5,yaw:Wd,y:yT,cu:.05});if(u>2.7){pT.rh=[-.25+.1*sin(u*10),.42,.45]}c.put(c.T,pT);c.ball(...B,u*6)};
s(5,'block',(c,u)=>{block(c,u);c.cam([lp(5.0,5.6,u/5),1.25,5.2],[5.6,1.65,0],42,u>1.83&&u<2.1?.03:0)},{s:[[1.5,'whoosh2',.6],[1.83,'slam',.9],[2.0,'awe',.9],[2.68,'bounce',.7],[3.3,'bounce',.5]],cr:u=>[.6,.8*ss(1.8,2.2,u),1]});
face(3.2,'S',u=>P(F.wow,{eo:u%1.6<.12?0:1.35,rh:[.0,.35,.35],cu:.1},look(1.2,2.6,1)),{a:.45,s:[[.1,'gasp',.7]]});
// keep-away
s(7.5,'keepaway',(c,u)=>{const n=floor(u/.8),q=(u/.8)%1,hop=u<5.6?max(0,4*q*(1-q)*1.2-.2)*.42:0;const sw=u<5.6?.35*sin(u*2.2):0;const B=u<5.7?[11.5,2.8+.03*sin(u*3),sw]:u<6.0?l3([11.5,2.8,0],[RIM-.05,RH+.16,0],(u-5.7)/.3):null;
  const p=P({x:11.4+.45*ss(5.6,5.95,u),y:K(u,[5.6,0],[5.95,.42],[6.35,0]),yaw:Wd,...(sin(u*2)>0?F.grin:F.smirk),lh:hips.lh,cl:.8,hp:.35},look(10.7,1.2,sw));if(B){c.ball(...B,u);p.rw=[B[0]+.0,B[1]-BR-.05,B[2],1];p.pb=1;p.cu=.2}else{through(c,u-6,1);Object.assign(p,F.grin,{rw:K(u,[6,[RIM,RH,0,1]],[6.5,[RIM-.4,2.2,.3,0]])})}c.put(c.T,p);
  c.put(c.S,P({x:10.62,z:sw*.7,yaw:E,y:hop,cr:hop>0?0:.2,lh:[.0,.97,.12],rh:[.0,.97,.12],cl:.05,cu:.05,lf:[.17,hop>.1?.2:0,-.2,.6],...(u>5.8?F.sad:F.strain)},look(11.62,3,sw)));c.rim(1,cl((u-6)*1.3));c.cam([10.4,1.5,lp(5.4,4.6,u/7.5)],[11.3,1.75,0],42)},{sc:u=>u>6?[4,0]:[2,0],s:[...[0,1,2,3,4,5,6].map(i=>[.78+i*.8,'squeak',.45]),[6,'swish',.8],[6.2,'cheerM',.8],[2,'laugh',.5]],cr:u=>[.7,.6*ss(6,6.3,u),1]});
sc=[4,0];clk='07:40';
s(5.2,'dunk2',(c,u)=>{dunk(c,u,{x0:4.4,tj:2.0,z0:2.2});defS(c,u,lp(8,10,ss(.5,2,u)),lp(1,.7,u/5),Wd+.3,u>1.8?F.scared:F.focus);c.cam([14.2,2.9,lp(3.4,2.6,u/5)],[lp(8,11.6,ss(0,2.2,u)),lp(1.4,2.2,ss(1,2.4,u)),0],50,u>2.52&&u<2.9?.035:0)},{sc:u=>u>2.55?[6,0]:[4,0],s:[...bnc(0,1.5,.5),[2.05,'whoosh2',.6],[2.52,'slam',1],[2.52,'clang',.8],[2.7,'cheerL',.9]],cr:u=>[.6,ss(2.4,2.8,u),1]});
sc=[6,0];
// jump shot helper: shooter at sx facing hoop sd
const shoot=(c,ch,u,o)=>{const T=ch==c.T,h=T?1:.62,yaw=o.yaw??(o.sd>0?E:Wd),ts=o.ts??1.3,D=o.D??1.2,f=T?.34:.24,H=T?2.55:1.6,jh=o.jh??(T?.3:.38),f0=fwd(o.x,o.z,yaw,f),q=(u-ts+.33)/.7,y=q>0&&q<1?4*q*(1-q)*jh:0,rel=[f0[0],H+jh,f0[1]],rim=[o.sd*RIM,RH+.05,0];
  let B;const pre=[f0[0],T?1.35:.85,f0[1]];if(u<ts)B=K(u,[ts-.6,pre],[ts-.25,[lp(f0[0],o.x,.5),H*.97,lp(f0[1],o.z,.5)]],[ts,rel]);else if(u<ts+D)B=arc(u-ts,rel,rim,D);
  const fc=o.face||F.focus;let p=u<ts?P({cr:.2*ss(0,ts-.6,u)*(1-ss(ts-.5,ts-.2,u)),lean:.08,...fc},hold2(B,yaw)):P({rh:[-.08,.9,.42],lh:[.12,.78,.3],cu:.55,cl:.1,...fc});p=P(p,{x:o.x,z:o.z,yaw,y},look(rim[0],RH,0));if(y>0){p.lf=[.17,0,-.12,.8];p.rf=[.17,0,-.05,.8]}
  if(o.after&&u>ts+D){p=mix(p,P(o.after(u-ts-D),{x:o.x,z:o.z,yaw:o.ayaw??yaw}),ss(ts+D,ts+D+.4,u))}c.put(ch,p);if(B)c.ball(...B,-u*7);else through(c,u-ts-D,o.sd);c.rim(o.sd,cl((u-ts-D)*1.3));return{B:B||[rim[0],2.5,0],y,rel}};
s(5,'overshot',(c,u)=>{const r=shoot(c,c.T,u,{x:8.0,z:0,sd:1,ts:1.6,D:1.0,after:t=>P({...hips,...F.smirk})});const q=(u-1.35)/.7;c.put(c.S,P({x:8.95,z:0,yaw:Wd,y:q>0&&q<1?4*q*(1-q)*.5:0,cr:q>0&&q<1?0:.15,lh:u<2.3?[.05,.97,.1]:[.3,-.8,.1],rh:u<2.3?[.05,.97,.1]:[.3,-.8,.1],...(u<2.4?F.strain:F.sad)},look(...r.B)));c.cam([lp(7.2,9.2,u/5),1.3,5.4],[lp(8.6,10.2,ss(1.6,2.7,u)),1.95,0],44)},{sc:u=>u>2.65?[8,0]:[6,0],s:[[1.6,'whoosh2',.4],[2.6,'swish',.9],[2.8,'cheerM',.8]],cr:u=>[.6,.7*ss(2.5,2.8,u),1]});
sc=[8,0];
coach(5,'CB',u=>{const p=P(rage(u));if(u<1.3){return P(K(u,[0,P({rh:[.1,-.2,.5],...F.angry})],[.7,P({rh:[.2,.9,-.1],...F.angry,lean:-.1})],[.95,P({rh:[.0,-.5,.6],...F.yell,lean:.45})],[1.3,P({rh:[.0,-.5,.5],...F.yell,lean:.35})]),{lh:[.2,-.3,.3],cl:1,cu:1})}return u>3?P(headHold,F.yell,{side:.12*sin(u*8),hp:-.3}):p},{t:'throw',steam:1,s:[[.8,'whoosh2',.7],[1.05,'clang',.6],[1.1,'thud',.9],[1.4,'steam',.4],[1.8,'thud',.6],[2.5,'thud',.6]],clip:1,sx:-.7});
{const q=S[S.length-1],f=q.f;q.f=(c,u)=>{f(c,u);const[x,z]=coachAt.CB;c.clip.visible=true;if(u<.93){const h=c.CB.world('rh');c.clip.position.set(h.x,h.y+.1,h.z+.05);c.clip.rotation.set(-.4,0,0)}else{const t=u-.93,b=t<.12?0:.35*max(0,sin(min(PI,(t-.12)*7)));c.clip.position.set(x-.35-min(.5,t)*.8,max(.03,lp(.8,.03,cl(t/.12))+b),z+.7+min(.6,t)*.7);c.clip.rotation.set(-E+(t<.55?t*9:0),0,t<.55?t*6:.6)}}}
coach(3.4,'CR',u=>P({...hips,...F.joy,shr:.5*sin(u*16),lean:-.12+.05*sin(u*16),mo:.7+.25*sin(u*16),eo:.35,hp:-.15}),{t:'laugh',s:[[0,'laugh',.9]]});

// ================= SHORT: STRENGTH =================
const A2=['КЫСКАНЫН КҮЧҮ','ЫЛДАМДЫК ЖАНА ТАКТЫК','#63b0ff',560];clk='06:05';
face(4,'S',u=>P(K(u,[.6,P(F.sad)],[1.5,P(F.focus,{eo:.7})],[2.6,P(F.smirk)]),{hp:K(u,[.5,.35],[1.4,-.02])}),{a:.3,act:A2,s:[[.9,'whoosh',.6],[1.4,'heart',.7]],sweat:3});
// crossover: ball swings left-right while the tall one follows late
s(7,'crossover',(c,u)=>{const T=.52,n=u/T,sd=x=>cos(PI*x),b=sd(n),k=u<6?1:1;const hx=.42*b,sx=0,x=-1.0;const y=dY(u+T/2,T,.55);const B=[x-.42,y,hx];const near=b>0?1:0;const p=P({x,yaw:Wd,cr:.3,lean:.32,lf:[.42,0,.2,0],rf:[.42,0,-.15,0],hz:0,hx:.0,tw:-.35*b,side:-.12*b,...(u>4?F.smirk:F.focus)},look(-2.6,2,0));
  const w=[B[0],max(y,.42)+BR+.05,B[2],cl(abs(b)*1.6-.3)];const rest=[.3,-.45,.35];// yaw -90: left hand is +z? local +x -> world +z
  p.lh=rest;p.rh=rest;if(b>0)p.lw=w;else p.rw=w;c.ball(...B,u*8);c.put(c.S,p);
  const lag=sd(n-.75);c.put(c.T,P({x:-2.75,yaw:E,cr:.22,lean:.25,side:.3*lag,hx:-.12*lag,lf:[.42,0,0,0],rf:[.42,0,.1,0],lh:[.6,-.2+.2*lag,.4],rh:[.6,-.2-.2*lag,.4],cl:.1,cu:.1,...(u>3.4?{...F.wow,hr:.35*sin(u*6)}:F.focus),z:-.12*lag},look(...B)));
  c.cam([lp(-.1,-1.4,ss(0,7,u)),lp(1.0,1.2,u/7),lp(4.2,3.9,u/7)],[-1.85,1.2,0],38)},{s:[...bnc(0,7,.52,.75).map(e=>[e[0]-.26<0?0:e[0]-.26,e[1],e[2]]),[1.1,'squeak',.5],[2.6,'squeak',.5],[4.1,'squeak',.5],[3.5,'awe',.7]],cr:u=>[.8,.35*ss(3.4,4,u),-1]});
// nutmeg: runs between the legs. short moves -x, tall stands at x=-5
const nut=(c,u)=>{const x=u<1?lp(-1.6,-2.4,ss(0,1,u)):lp(-2.4,-8.6,cl((u-1)/2.2)),t1=1.62;const low=ss(1.2,1.7,u)*(1-ss(2.35,2.8,u));const z=0;
  const tx=-4.9;c.put(c.T,P(K(u,[1.1,P({cr:.2,lean:.3,lf:[.55,0,0,0],rf:[.55,0,0,0],lh:[.5,-.4,.45],rh:[.5,-.4,.45],...F.focus})],[1.7,P({cr:.2,lean:.75,lf:[.72,0,0,0],rf:[.72,0,0,0],lh:[-.1,-.85,.4],rh:[-.1,-.85,.4],...F.wow})],[2.1,P({cr:.24,lean:1.25,lf:[.75,0,0,0],rf:[.75,0,0,0],lh:[-.15,-.9,-.1],rh:[-.15,-.9,-.1],hp:.6,...F.wow})],[2.9,P({cr:.2,lean:1.3,lf:[.75,0,0,0],rf:[.75,0,0,0],lh:[-.15,-.8,-.4],rh:[-.15,-.8,-.4],hp:.7,...F.wow})],[3.6,P({cr:.05,tw:.9,lean:.1,...F.wow,hy:.5})]),{x:tx,yaw:E,cl:.1,cu:.1}));
  const p=P(run(.6,-1.6-x),F.grin,{x,z,yaw:Wd});p.lean+=.75*low;p.cr+=.3*low;p.hp=-.5*low;p.lean=min(1.05,p.lean);const h=lp(.58,.3,low),bx=x-.42,by=dY(u,.42,h);c.ball(bx,by,.14,u*9);p.rw=[bx,max(by,h*.75)+BR+.04,.14,1];p.cu=.2;c.put(c.S,p)};
s(5,'nutmeg',(c,u)=>{nut(c,u);c.cam([lp(-3.2,-6.6,ss(1,3.2,u)),1.15,5.0],[lp(-3,-6.6,ss(.9,3.2,u)),1.15,0],42)},{s:[...bnc(0,3.4,.42,.7),[1.4,'whoosh',.8],[2.2,'awe',1],[2.8,'cheerM',.8]],cr:u=>[.7,.8*ss(2.2,2.6,u),-1]});
s(5.5,'nutmeg replay',(c,u)=>{nut(c,1.35+u*.24);c.cam([lp(-7.7,-8.0,u/5.5),.55,lp(.9,-.9,u/5.5)],[-4.9,.95,0],44)},{slow:1,s:[[0,'whoosh',.5],[2,'gasp',.6]],cr:[.7,.6,-1]});
clk='05:20';
s(5.5,'three1',(c,u)=>{const r=shoot(c,c.S,u,{x:-5.4,z:1.2,sd:-1,yaw:Wd-.17,ts:1.4,D:1.45,after:t=>P({rh:[.2,.9,.1],cu:.6,...F.grin,...hips,rh:[.15,.92,.1]})});c.put(c.T,P({x:-3.2,z:.4,yaw:Wd,...K(u,[.2,P(run(1.12,u*1.5,.4,.5))],[1.6,P(F.wow,{rh:[.2,.7,.5]})],[3,P(F.wow)]),...{x:lp(-2.6,-3.6,ss(0,1.5,u)),z:.2,yaw:Wd}},look(...r.B)));const k=ss(1.4,2.7,u);c.cam([lp(-3.9,-7.8,k),lp(1.3,2.2,k),lp(5.2,5.0,k)],[lp(-5.2,-11.4,k),lp(1.4,2.4,k),lp(.8,0,k)],44)},{sc:u=>u>2.9?[8,3]:[8,0],s:[[1.4,'whoosh2',.4],[2.85,'swish',1],[3.0,'cheerL',.9]],cr:u=>[.6,ss(2.8,3.1,u),-1]});
sc=[8,3];
face(3,'T',u=>P(F.wow,{eo:1.35,hr:.06*sin(u*3),...headHold},look(.4,2.0,3)),{a:.25,s:[[0,'gasp',.8]],far:1.2});
s(6.5,'circles',(c,u)=>{const w=lp(3.2,5.6,u/6.5),a=u*w*.9,r=1.25,x=-3+cos(a)*r,z=sin(a)*r,yaw=atan2(-sin(a),cos(a));const p=P(run(.6,a*r),F.grin,{x,z,yaw,side:.0,roll:0});const b=fwd(x,z,yaw,.3,.28),y=dY(u,.4,.58);c.ball(b[0],y,b[1],u*8);p.rw=[b[0],max(y,.44)+BR+.04,b[1],1];c.put(c.S,p);const ta=a-1.1-ss(3,6,u)*2.0;c.put(c.T,P({x:-3+.05*sin(u*7),z:.05*cos(u*7),yaw:atan2(cos(ta),sin(ta)),cr:.12,lean:.25*(1-ss(3,5,u)),roll:.13*sin(u*5)*ss(3,5,u),lh:[.6,-.1+.2*sin(u*5),.35],rh:[.6,-.1-.2*sin(u*5),.35],lf:[.35,max(0,sin(u*9))*.12,0,0],rf:[.35,max(0,-sin(u*9))*.12,0,0],...(u>3?{...F.wow,hr:.3*sin(u*5)}:F.focus),cl:.1,cu:.1},{hp:.3}));c.cam([-3+2.2*sin(u*.25),2.1,4.9],[-3,1.15,0],44)},{s:[...bnc(0,6.5,.4,.6),[.8,'squeak',.5],[2.2,'squeak',.5],[3.4,'squeak',.5],[4.6,'squeak',.5],[3,'laugh',.45],[5.2,'awe',.7]],cr:[.9,.3,-1]});
s(4.8,'three2',(c,u)=>{const r=shoot(c,c.S,u,{x:-6.2,z:-3.2,sd:-1,yaw:Wd+.47,ts:1.1,D:1.4,after:()=>P({...jumpJoy(0),lh:[.15,.92,.1],rh:[.15,.92,.1]})});c.cam([lp(-4.4,-5.0,u/5),1.6,-5.2+0*u],[lp(-6.4,-10.6,ss(1.1,2.4,u)),lp(1.4,2.5,ss(1.1,2.2,u)),lp(-2.8,-.6,ss(1.1,2.4,u))],46)},{sc:u=>u>2.55?[8,6]:[8,3],s:[[1.1,'whoosh2',.4],[2.5,'swish',1],[2.6,'cheerM',1]],cr:u=>[.6,ss(2.4,2.8,u),-1]});
sc=[8,6];
coach(4.2,'CB',dance,{t:'dance',s:[[0,'claps',.8],[.5,'cheerS',.6]],cr:[1,.6,-1],w:4.1});
coach(4.2,'CR',rage,{t:'rage',steam:1,s:[[0,'steam',.4],[.35,'thud',.7],[1.05,'thud',.7],[1.75,'thud',.7],[2.45,'thud',.7],[3.15,'thud',.7]]});
clk='04:31';
s(8,'half',(c,u)=>{const D=2.3;const r=shoot(c,c.S,u,{x:0.4,z:0,sd:-1,ts:1.7,D,jh:.45,after:()=>P({...hips,...F.smirk}),ayaw:0});c.put(c.T,P({x:1.9,z:-.5,yaw:Wd,...(u<2?{...F.smirk,...cross}:{...F.wow}),x:1.9,z:-.5,yaw:Wd},look(...r.B)));const k=ss(1.7,2.0,u)*(1-ss(4.4,4.8,u)),B=r.B,fl=u>=1.7&&u<4;if(u<1.7)c.cam([-2.6,1.0,3.4],[.4,1.2,0],40);else if(u<4.9){const t=min(u,4);const b=u<4?B:[-RIM,RH,0];c.cam([lp(b[0]+3.2,b[0]+3.0,k),b[1]+lp(.0,.55,cl((t-1.7)/2)),lp(2.4,1.6,cl((t-1.7)/2.3))],[b[0]-.4,b[1]-.15,0],46)}else c.cam([-2.0,1.05,2.9],[.6,1.35,0],40)},{cut:[1.7,4.9],sc:u=>u>4.05?[8,9]:[8,6],s:[[.8,'droll',.7],[1.7,'whoosh',.6],[4.0,'swish',1],[4.15,'cheerL',1],[4.6,'cheerM',.8]],cr:u=>[.4,ss(4,4.3,u),0]});
sc=[8,9];
fans(4,(u,i)=>i%2?{...F.wow,...headHold,mo:1}:jumpJoy(u,.25),{cr:[1,.9,-1],dir:-1,s:[[0,'awe',.8],[.6,'cheerM',.9]]});

// ================= TALL: WEAKNESS =================
const A3=['УЗУНДУН АЛСЫЗ ЖАГЫ','ЖАЙ КЫЙМЫЛДАЙТ, ТЕЗ ЧАРЧАЙТ','#ff6a60',650];clk='03:20';
s(5.5,'pant',(c,u)=>{c.put(c.T,P(pant(u),{x:2,yaw:.5}));c.sweat(c.T,u,14);c.cam([3.6,1.25,lp(3.3,2.9,u/5.5)],[2.15,1.2,.2],38)},{act:A3,sc:[8,9],s:[[.2,'heart',.9],[3,'heart',.7]]});
sc=[8,9];
// sprint race towards -x
const race=(c,u,o)=>{const vS=o.vS??5.2,vT=o.vT??2.4,x0=o.x0,xs=x0-vS*u,xt=x0+(o.gap??.3)-vT*u;return[xs,xt]};
s(5.5,'race',(c,u)=>{const tl=2.55,x0=2.5;const x=u<tl?lp(x0,-10.9,u/tl):lp(-10.9,-12.0,cl((u-tl)/.5));const y=u>tl&&u<tl+.6?4*((u-tl)/.6)*(1-(u-tl)/.6)*.75:0;const tr=tl+.32;
  if(u<tl-.3)dribRun(c,c.S,x,0.6*(1-u/tl),Wd,x0-x,u,.4,F.grin);else{const p=P(u<tl?run(.6,x0-x):{lf:[.15,.35,.2,.4],rf:[.15,.05,-.3,.8]},F.grin,{x,z:.1,yaw:Wd,y});const B=u<tr?K(u,[tl-.3,[x-.34,.32,.3]],[tr,[-11.95,2.35,0]]):arc(u-tr,[-11.95,2.35,0],[-RIM,RH+.05,0],.55);if(u<tr+.55)c.ball(...B,u*5);else{through(c,u-tr-.55,-1);c.rim(-1,cl((u-tr-.55)*1.3))}if(u<tr){p.rw=[B[0]+.05,B[1]-BR-.05,B[2],1];p.lh=[.3,.3,.3]}else if(u>tl+.65){Object.assign(p,P(jumpJoy(u,.2)),{x,z:.1,yaw:Wd+ss(tl+.7,tl+1.1,u)*1.3})}c.put(c.S,p)}
  const xt=x0+.9-2.5*u;c.put(c.T,P(run(1.12,2.5*u,.42,.7),F.tired,{x:xt,z:-.8,yaw:Wd,lean:.4,hp:-.2,side:.1*sin(u*5)}));c.sweat(c.T,u,10);
  const k=u/5.5;c.cam([lp(1.5,-8.2,ss(0,2.8,u)),1.7,lp(5.6,5.6,k)],[lp(1.5,-10.2,ss(0,2.8,u)),lp(1.2,1.7,ss(1.5,3,u)),0],48)},{sc:u=>u>3.45?[8,11]:[8,9],s:[...bnc(0,2.2,.4,.7),[.1,'squeak',.5],[.2,'whoosh',.6],[3.42,'swish',.9],[3.6,'cheerM',.9]],cr:u=>[.8,.7*ss(3.3,3.7,u),-1]});
sc=[8,11];
s(5,'spin past',(c,u)=>{const x=lp(-2,-9.5,ss(.6,3.4,u)),sp=ss(1.35,1.95,u)*PI*2,z=.9*sin(PI*cl((u-1)/1.4))*1;const yaw=Wd+sp;const p=P(run(.6,-2-x),F.grin,{x,z,yaw});const b=fwd(x,z,yaw,.32,.26),y=dY(u,.4,.55);c.ball(b[0],y,b[1],u*8);p.rw=[b[0],max(y,.42)+BR+.04,b[1],1];c.put(c.S,p);const g=ss(1.2,1.7,u);c.put(c.T,P(mix(P({cr:.2,lean:.3,lh:[.5,-.1,.4],rh:[.5,-.1,.4],...F.tired,lf:[.4,0,0,0],rf:[.4,0,0,0]}),P({cr:.12,lean:.9,lh:[-.3,-.35,.6],rh:[-.2,-.4,.65],...F.wow,lf:[.3,0,.3,0],rf:[.3,0,-.4,.3],roll:0}),g*(1-ss(2.6,3.4,u)*.7)),{x:-5.0+.35*g,z:0,yaw:E,tw:-.9*ss(2,2.8,u)}));c.sweat(c.T,u,6);c.cam([lp(-3.4,-5.6,u/5),1.35,4.9],[lp(-3.6,-6.2,ss(.6,3.2,u)),1.15,0],42)},{s:[...bnc(0,3.6,.4,.7),[1.4,'squeak',.7],[1.5,'whoosh',.8],[2.0,'awe',.8]],cr:[.8,.35,-1]});
// ankle breaker fall
const fall=(c,u)=>{const t=u-1.7,k=t<0?0:cl(t/.62),e=k*k;const base=P({cr:.2,lean:.35,lh:[.5,-.1,.4],rh:[.5,-.1,.4],lf:[.4,0,.1,0],rf:[.4,0,-.1,0],side:.25*sin(u*7),...F.focus},look(-5.6,.6,.4*sin(u*7)));let p=t<0?base:mix(P(base,{lk:[0,0,0,0]}),P({cr:0,lean:-.05,lh:[.5,.6,.3],rh:[.6,.4,.3],lf:[.3,.25+.1*sin(u*9)*(t<1.4),.35,-.5],rf:[.3,.1,.1,-.3],...F.wow,hp:.2}),ss(0,.4,t));
  p=P(p,{x:-7.1-.0*e,z:-.2,yaw:E,pitch:-1.5*e});// pivot at the heels
  p.y=.14*e+.0;if(t>.62){const q=t-.62;p.y+=.12*max(0,sin(q*9))*exp(-q*4);if(q>.6)Object.assign(p,F.tired,{eo:q>1.4?.12:.5,hr:.1*sin(q*4)})}c.put(c.T,p);
  const xs=K(u,[0,-5.6],[1.6,-5.6],[2.4,-6.6],[3.2,-8.6]),zs=u<1.6?.35*sin(u*7):K(u,[1.6,.35*sin(11.2)],[2.2,-1.5],[3.2,-1.4]);const b=[xs-.38,dY(u,.45,.55),zs+.2];if(u<3.4){const q=P(run(.6,-5.6-xs),u>2.2?F.grin:F.smirk,{x:xs,z:zs,yaw:Wd,cr:.18});q.rw=[b[0],max(b[1],.42)+BR+.04,b[2],1];c.ball(...b,u*8);c.put(c.S,q)}else{c.put(c.S,P({x:-8.6,z:-1.4,yaw:.6,...F.grin,...hold2([-8.45,.85,-1.15],.6)}));c.ball(...K(u,[3.4,b],[3.65,[-8.45,.85,-1.15]]))}};
s(5.6,'fall',(c,u)=>{fall(c,u);c.cam([lp(-6,-7.6,u/5.6),1.5,5.4],[lp(-6.4,-7.9,ss(1,3,u)),1.0,.2],42,u>2.3&&u<2.6?.045:0)},{s:[...bnc(0,3.2,.45,.7),[.5,'squeak',.6],[1.0,'squeak',.6],[1.6,'squeak',.8],[1.75,'whoosh',.7],[2.3,'fall',1],[2.3,'slam',.7],[2.5,'gasp',1],[3.6,'laugh',.6]],cr:u=>[.6,.6*ss(2.6,3,u),-1]});
s(4,'fall replay',(c,u)=>{fall(c,1.6+u*.24);c.cam([-5.3,.7,lp(3.0,2.6,u/4)],[-7.6,1.15,0],42)},{slow:1,s:[[0,'whoosh',.5],[2.9,'slam',.8],[1.2,'trombone',.55]],cr:[.6,.5,-1]});
s(4.4,'layup2',(c,u)=>{const r=shoot(c,c.S,u,{x:-10.6,z:.9,sd:-1,yaw:Wd-.46,ts:1.2,D:.8,after:()=>P({...jumpJoy(0),lh:[.15,.92,.1],rh:[.15,.92,.1]})});c.put(c.T,P({x:-6.6,z:-1.4,yaw:E,pitch:-1.5,y:.14,...F.tired,lh:[.5,.5,.2],rh:[.5,.5,.2],lf:[.3,.02,0,-.1],rf:[.3,.02,0,-.1]}));c.cam([-8.4,1.5,5.0],[-10.4,1.75,0],46)},{sc:u=>u>2.05?[8,13]:[8,11],s:[[1.2,'whoosh2',.4],[2.0,'swish',.9],[2.2,'cheerM',1]],cr:u=>[.8,.7*ss(2,2.4,u),-1]});
sc=[8,13];
coach(5.5,'CR',u=>u<2.8?P(rage(u)):P({...headHold,...F.yell,lean:.3+.15*sin(u*7),side:.1*sin(u*5)}),{t:'rage2',steam:1,s:[[0,'steam',.5],[.35,'thud',.8],[1.05,'thud',.8],[1.75,'thud',.8],[2.45,'thud',.8],[1,'boo2',.35]],shake:.004,w:3.1});
coach(3.6,'CB',u=>P(clapP(u,3)),{t:'clap',s:[[0,'claps',.9],[.3,'laugh',.4]],cr:[1,.6,-1]});

// ================= SHORT: WEAKNESS =================
const A4=['КЫСКАНЫН АЛСЫЗ ЖАГЫ','БОЮ ЖЕТПЕЙТ, КҮЧҮ АЗ','#63b0ff',560];clk='02:10';
s(6.5,'rebound',(c,u)=>{const q=(u/.75)%1,hop=u<4.3&&u>.6?max(0,4*q*(1-q)*1.2-.2)*.45:0;const tg=1.9;const by=u<tg?3.0-.35*ss(1.2,tg,u)+.35*abs(sin(u*3.3))*(1-ss(1,tg,u)):0;const B=u<tg?[lp(11.9,11.6,ss(1,tg,u)),by+.05,0]:K(u,[tg,[11.6,2.7,0]],[2.6,[11.5,2.8,.1]],[4.6,[11.5,2.8,.1]],[5.1,[RIM-.05,RH+.16,0]]);const dn=u>5.15;if(!dn)c.ball(...B,u*2);else through(c,u-5.15,1);const p=P({x:11.35+.45*ss(4.7,5.1,u),y:K(u,[4.7,0],[5.08,.42],[5.5,0]),yaw:Wd,...(u<2?F.focus:F.smirk),lh:u<tg-.4?[.3,-.6,.2]:hips.lh},look(10.7,1.3,0));if(u>1.3&&!dn){p.rw=[B[0],B[1]-BR-.04,B[2],ss(1.3,1.8,u)];p.pb=1}if(dn)Object.assign(p,F.grin,{rh:[.2,.7,.3]});c.put(c.T,p);
  c.put(c.S,P({x:10.65,yaw:E,y:hop,cr:hop>0?0:.2,lh:[.02,.97,.12],rh:[.02,.97,.12],cl:.05,cu:.05,...(u>4.4?F.sad:F.strain),...(u>4.6?{lh:[.25,-.9,.1],rh:[.25,-.9,.1]}:{})},look(11.7,3,0)));c.rim(1,cl((u-5.15)*1.3));c.cam([9.6,1.0,lp(5,4.4,u/6.5)],[11.2,1.8,0],42)},{act:A4,sc:u=>u>5.2?[10,13]:[8,13],s:[[.3,'clang',.5],[1.35,'squeak',.5],[2.1,'squeak',.5],[2.85,'squeak',.5],[3.6,'squeak',.5],[5.15,'swish',.9],[5.3,'cheerM',.8]],cr:u=>[.6,.6*ss(5.1,5.4,u),1]});
sc=[10,13];
s(6.2,'post up',(c,u)=>{const push=[1,2,3].reduce((a,t)=>a+ss(t,t+.22,u),0),x=6.2+push*1.1,tj=4.3;const xs0=x+.95;const bump=[1,2,3].reduce((a,t)=>a+(u>t&&u<t+.6?exp(-(u-t)*6)*1:0),0);const flew=ss(3.05,3.6,u);
  if(u<3.9){const y=dY(u,.5,.85);const b=[x-.5,y,.35];const p=P({x,yaw:Wd,cr:.24,lean:.38-.3*bump,lf:[.42,0,.1,0],rf:[.42,0,-.2,0],lh:[.4,-.3,.2],...F.strain,red:0});p.lw=[b[0],max(y,.62)+BR+.06,b[2],1];c.ball(...b,u*5);c.put(c.T,p)}else{const yaw=Wd+PI*ss(3.9,4.3,u);const td=4.85;const xx=lp(x,11.5,ss(3.95,4.8,u)),yy=u<5.4?.6*ss(4.3,4.8,u):max(0,.6-4.9*(u-5.4)**2);const p=P({x:xx,yaw,y:yy,...F.yell,red:0,lf:[.15,.1,-.2,.6],rf:[.15,.4,.1,.5]});if(u<td){const B=K(u,[3.9,[x-.5,.71,.35]],[4.5,[lp(x,11.5,.7),3.2,.1]],[td,[RIM,RH+.12,0]]);c.ball(...B);Object.assign(p,hold2(B,yaw))}else{through(c,u-td,1,0,4);c.rim(1,cl((u-td)*1.3),u<5.4?-.4:0);if(u<5.4)Object.assign(p,{lw:[RIM-.02,RH+.03,.2,1],rw:[RIM-.02,RH+.03,-.2,1],cl:1,cu:1});else if(yy<=0)Object.assign(p,{lf:[.2,0,0,0],rf:[.2,0,0,0]})}c.put(c.T,p)}
  const sx=xs0+flew*1.4;c.put(c.S,P({x:sx,z:flew*.9,yaw:Wd,cr:.18+.1*bump,lean:lp(.45-.5*bump,-.1,flew),lh:[.02,.1,.8],rh:[.02,.1,.8],cl:.05,cu:.05,lf:[.3,0,.35,0],rf:[.3,0,-.45,.4],...(bump>.25||flew>.2?F.scared:F.strain),pitch:-1.45*ss(3.15,3.6,u),y:.1*flew}));c.cam([lp(6.6,9.4,ss(.5,4.6,u)),1.35,5.0],[lp(6.9,10.9,ss(.8,4.7,u)),lp(1.3,1.8,ss(4,4.8,u)),0],44,(bump>.4||(u>4.85&&u<5.1))?.03:0)},{sc:u=>u>4.9?[12,13]:[10,13],s:[...bnc(0,3.8,.5,.8),[1,'thud',1],[2,'thud',1],[3,'thud',1],[3.5,'fall',.8],[4.85,'slam',1],[4.85,'clang',.7],[5,'cheerM',.9]],cr:u=>[.6,.8*ss(4.8,5.2,u),1]});
sc=[12,13];
s(4.6,'freethrow',(c,u)=>{shoot(c,c.S,u,{x:-8.2,z:0,sd:-1,ts:1.6,D:1.15,jh:.12,face:{...F.focus},after:()=>P({...hips,...F.smile})});c.put(c.T,P({x:-10.6,z:-2.7,yaw:0,...hips,...F.tired}));ref(c,{x:-11.4,z:2.8,yaw:PI,...hips});c.cam([-6.4,1.35,1.9],[lp(-8.4,-10.8,ss(1.6,2.7,u)),lp(1.3,2.4,ss(1.6,2.7,u)),0],58)},{sc:u=>u>2.8?[12,14]:[12,13],s:[[.1,'whistle',.6],[2.75,'swish',1],[2.9,'cheerS',.8]],cr:u=>[.3,.5*ss(2.7,3,u),-1]});
sc=[12,14];
s(6,'fail dunk',(c,u)=>{const tj=1.6,q=(u-tj)/1.0,x=u<tj?lp(-6.8,-11.2,u/tj):lp(-11.2,-12.0,cl(q)),y=q>0&&q<1?4*q*(1-q)*.75:0;if(u<tj-.35)dribRun(c,c.S,x,0,Wd,-6.8-x,u,.4,F.focus);else{const p=P(u<tj?run(.6,-6.8-x):{lf:[.2,.2,.2,.3],rf:[.2,.05,-.4,.8]},F.strain,{x,yaw:Wd,y});const b=u<2.2?[x-.18,lp(.8,1.92,ss(tj-.35,2.0,u))+y,0]:arc(u-2.2,[x-.18+.0,2.6,0],[-10.2,.14,1.8],.8);if(u<2.2)Object.assign(p,hold2(b,Wd));else if(u<2.7)Object.assign(p,{lh:[.02,.97,.1],rh:[.02,.97,.1],...F.scared});else Object.assign(p,P(K(u,[2.6,P({cr:.3})],[3.3,P({hp:.55,lean:.25,...F.sad})]),{x,yaw:Wd+ss(3,3.8,u)*1.6}));c.ball(...(u<3?b:[-10.2+(u-3)*.8,BR+.3*abs(sin((u-3)*6))*exp(-(u-3)*1.5),1.8+(u-3)*.5]),u*5);c.put(c.S,p)}c.cam([-9.7,1.2,lp(4.9,4.3,u/6)],[lp(-9.6,-11.6,ss(.6,2,u)),1.85,0],44)},{s:[...bnc(0,1.2,.4,.7),[1.6,'whoosh2',.6],[2.2,'thud',.8],[3.0,'bounce',.6],[2.9,'trombone',.7],[2.5,'boo1',.4]],cr:[.3,0,-1]});
clk='01:15';
s(4.8,'dunk3',(c,u)=>{dunk(c,u,{x0:5,tj:1.8});defS(c,u,9.9,.9,Wd+.5,F.scared);c.cam([lp(8.4,9.5,u/5),.6,lp(3.6,3.9,u/5)],[lp(7,11.6,ss(0,2,u)),lp(1.4,2.3,ss(1,2.2,u)),0],52,u>2.32&&u<2.7?.035:0)},{sc:u=>u>2.35?[14,14]:[12,14],s:[...bnc(0,1.3,.5),[2.32,'slam',1],[2.32,'clang',.7],[2.5,'cheerL',.8]],cr:u=>[.6,ss(2.3,2.6,u),1]});
sc=[14,14];
s(4.4,'hook',(c,u)=>{const r=shoot(c,c.T,u,{x:10,z:1.4,sd:1,yaw:E+.52,ts:1.3,D:.85,after:()=>P({...hips,...F.smirk})});const q=(u-1.05)/.7;c.put(c.S,P({x:10.9,z:.75,yaw:Wd-.6,y:q>0&&q<1?4*q*(1-q)*.45:0,lh:u<2?[.05,.97,.1]:[.3,-.9,.1],rh:u<2?[.05,.97,.1]:[.3,-.9,.1],...(u<2?F.strain:F.sad)},look(...r.B)));c.cam([8.0,1.4,-3.9],[10.7,1.95,.5],46)},{sc:u=>u>2.2?[16,14]:[14,14],s:[[1.3,'whoosh2',.4],[2.15,'swish',.9],[2.3,'cheerM',.9]],cr:u=>[.6,.8*ss(2.1,2.4,u),1]});
sc=[16,14];
coach(5,'CB',u=>u<2?P({...headHold,...F.yell,side:.12*sin(u*9)}):P(rage(u)),{t:'rage2',steam:1,s:[[0,'steam',.5],[2.45,'thud',.8],[3.15,'thud',.8],[3.85,'thud',.8]],sx:-.8,w:3.1,shake:.004});
coach(3.6,'CR',dance,{t:'dance',s:[[0,'claps',.8],[.3,'laugh',.5]],cr:[1,.7,1],w:4.1});
s(5,'height',(c,u)=>{c.put(c.T,P({x:.42,yaw:-.2,...F.smirk,...hips,hp:.2},look(-.4,1.3,.3)));const up=ss(1.0,1.8,u)*(1-ss(3.3,3.9,u));c.put(c.S,P({x:-.42,yaw:.25,...(u<3.3?F.wow:F.sad),y:up*.05,lf:[.17,0,0,up*.4],rf:[.17,0,0,up*.4],hp:u>3.6?.4:0,rh:up>.05?[.0,lp(-.9,.8,up),.2]:[.25,-.92,.1],cu:.05},u<3.4?look(.4,2.2,0):{}));c.cam([-.2,1.35,lp(4.3,3.7,u/5)],[0,1.3,0],36)},{s:[[1.1,'squeak',.5],[3.4,'awe',.4]]});

// ================= TIMEOUT =================
clk='00:08';
const huddle=(who,pl,x,f1,f2)=>(c,u)=>{const a=c[who],b=c[pl];const z=-6.9;const g=sin(u*7),pt=sin(u*2.6)>0;c.put(a,P({x,z:z-.7,yaw:0,...f1(u),lh:pt?[-.1,-.1+.12*g,.7]:[.5,.1+.1*g,.4],rh:pt?[.4,-.1,.4]:[-.05,.1-.15*g,.65],cl:.15,cu:pt?.2:.9,lean:.18+.04*g,x,z:z-.7},look(x,pl=='T'?1.6:1.15,z+.3)));
  c.put(b,P({x,z:z+.55,yaw:PI,...f2(u),x,z:z+.55},look(x,1.65,z-.7)))};
s(5.5,'timeout T',(c,u)=>{const x=4.2;huddle('CR','T',x,u=>({...(sin(u*5)>0?F.yell:F.angry),red:.7}),u=>({...pant(u),lean:.55,hp:-.35,...F.tired}))(c,u);c.steam(c.CR,u);c.sweat(c.T,u,6);c.cam([x+3.3,1.5,-6.2+lp(1.2,.6,u/5.5)],[x,1.4,-7.0],36)},{s:[[0,'whistle',.9],[.8,'boo2',.25],[2,'thud',.5],[3,'heart',.6]]});
s(5.5,'timeout S',(c,u)=>{const x=-4.2;huddle('CB','S',x,u=>({...(sin(u*5)>0?F.yell:F.focus),red:.15}),u=>({...hips,...K(u,[1.5,P(F.sad)],[3,P(F.focus)]),...hips,hp:-.1+.12*max(0,sin(u*7))*(u>3?1:0)}))(c,u);c.sweat(c.S,u,4);c.cam([x-3.0,1.35,-6.2+lp(1.2,.6,u/5.5)],[x,1.2,-7.0],36)},{s:[[.4,'heart',.6],[3,'heart',.7]]});
fans(4,(u,i)=>({...clapP(u*1-i*.37,1.6,.25)}),{s:[[0,'claps',1],[2.2,'claps',1]],cr:[1,.3,0]});
s(4,'eyes',(c,u)=>{if(u<2){c.put(c.T,P(F.focus,{eo:.85,br:1,x:0},look(0,2.0,4)));c.sweat(c.T,u,3);c.cam([.05,HT,lp(1.0,.86,u/2)],[0,HT,0],32)}else{c.put(c.S,P(F.focus,{eo:.85,br:1},look(0,1.2,4)));c.sweat(c.S,u,3);c.cam([-.05,HS,lp(1.0,.86,(u-2)/2)],[0,HS-.02,0],36)}},{cut:[2],s:[[0,'heart',1],[2,'whoosh2',.5]],cr:[.2,0,0]});

// ================= FINAL =================
const fin=(c,u,o={})=>{ // short attacks -x hoop from x=-3; crossover, step back, shot at 3.6
  const ts=3.75;const xs=K(u,[0,-3.4],[1.6,-4.6],[2.3,-6.2],[2.55,-6.3],[3.05,-5.2]),zs=K(u,[0,0],[.7,.5],[1.3,-.5],[1.9,.35],[2.5,.1]);const xt=K(u,[0,-5.2],[1.6,-6.2],[2.4,-7.7],[2.9,-7.8],[3.6,-6.55]),zt=K(u,[.2,0],[1.0,.6],[1.7,-.6],[2.4,.4],[3.1,0]);
  const r={};const yj=(t0,h,w)=>{const q=(u-t0)/w;return q>0&&q<1?4*q*(1-q)*h:0};const yS=yj(3.35,.45,.8),yT=yj(3.5,.42,.8);
  if(u<3.0){const b=[xs-.4,dY(u,.42,.56),zs+(cos(PI*u/.84)>0?.22:-.22)];const p=P(run(.6,-3.4-xs+abs(zs)),F.focus,{x:xs,z:zs,yaw:Wd,cr:.18});p[b[2]>zs?'lw':'rw']=[b[0],max(b[1],.42)+BR+.04,b[2],1];c.ball(...b,u*8);c.put(c.S,p);r.B=b}
  else{const rel=[-5.42,2.0,0];const B=u<ts?K(u,[3.0,[-5.55,.85,.05]],[3.45,[-5.3,1.62,0]],[ts,rel]):null;let p=u<ts?P({cr:.18*(1-ss(3.1,3.35,u)),lean:-.1,...F.focus},hold2(B,Wd)):P({rh:[-.05,.92,.38],lh:[.1,.8,.25],cu:.6,...(F.focus),lean:-.12});p=P(p,{x:-5.2,z:zs*(1-ss(3,3.3,u)),yaw:Wd,y:yS},look(-RIM,3,0));if(yS>0){p.lf=[.17,.05,.15,.6];p.rf=[.17,0,-.15,.8]}c.put(c.S,p);r.B=B;r.rel=rel}
  c.put(c.T,P(u<3.3?{cr:.2,lean:.3,lf:[.4,max(0,sin(u*10))*.1,0,0],rf:[.4,max(0,-sin(u*10))*.1,0,0],lh:[.55,-.05,.4],rh:[.55,-.05,.4],...F.focus}:{rh:[-.08,.93,.4],lh:[.3,.5,.3],...F.strain,lf:[.17,0,-.1,.6],rf:[.17,0,-.05,.6]},{x:xt,z:zt,yaw:E,y:yT,cl:.1,cu:.1},look(...(r.B||[-8,4,0]))));return r};
const FL=2.6,flight=t=>{const a=[-5.42,2.0,0],b=[-RIM+.2,RH+.13,.0];return arc(t,a,b,FL*.62).slice()};
const F0=sc;
s(5,'final face',(c,u)=>{const k=u/5;c.put(c.S,P({x:-3.4,yaw:Wd,cr:.18,lean:.25,...F.focus,...{}},look(-5,2.1,0)));const b=[-3.8,dY(u,.62,.56),-.2];c.ball(...b,u*4);c.put(c.S,P({x:-3.4,yaw:Wd,cr:.18,lean:.25,lf:[.35,0,.2,0],rf:[.35,0,-.2,0],...F.focus,cu:.2,rw:[b[0],max(b[1],.42)+BR+.04,b[2],1]},look(-5,2.1,0)));c.put(c.T,wob(u,P({x:-5.2,yaw:E,cr:.18,lean:.28,lf:[.4,0,0,0],rf:[.4,0,0,0],lh:[.6,-.05,.35],rh:[.6,-.05,.35],cl:.1,cu:.1,...F.focus},look(-3.4,1.1,0)),4));const a=lp(.5,-.35,k);c.cam([-4.3+sin(a)*4.4,lp(.8,1.3,k),cos(a)*4.4],[-4.3,1.2,0],38)},{clk:'00:08',act:['ЧЕЧҮҮЧҮ УЧУР','АКЫРКЫ 8 СЕКУНД','#ffc928',430],s:[...bnc(0,5,.62,.9),[.2,'heart',1],[3.2,'heart',1]],cr:[.15,0,0]});
coach(2.6,'CR',u=>P({lh:[-.3,-.05,.6],rh:[-.3,-.05,.6],cl:.6,cu:.6,...F.scared,shr:.8,cr:.1,side:.03*sin(u*20)}),{t:'nerv',clk:'00:06',sweat:1,s:[[.1,'heart',.8]],w:2.7,cr:[.1,0,0]});
coach(2.6,'CB',u=>P({lh:[-.27,.16,.5],rh:[-.27,.16,.5],cl:.75,cu:.75,...F.scared,mo:.1,shr:.8,side:.03*sin(u*22)}),{t:'nerv',clk:'00:05',sweat:1,s:[[.1,'heart',.8]],w:2.7,sx:-.8,cr:[.1,0,0]});
s(3.7,'final drive',(c,u)=>{fin(c,u);c.cam([lp(-3.6,-5.6,u/3.7),1.05,lp(4.6,4.0,u/3.7)],[lp(-4.4,-6.0,u/3.7),1.35,0],42)},{clk:'00:03',s:[...bnc(0,3,.42,.9),[1,'squeak',.7],[1.8,'squeak',.7],[2.55,'squeak',.9],[2.6,'whoosh',.6],[3.0,'gasp',.7]],cr:[.3,.1,0]});
s(4.2,'final shot',(c,u)=>{const t=3.3+u*.2;fin(c,t);if(t>=3.75){const b=flight((t-3.75)*1);c.ball(...b,-u*2)}c.cam([lp(-6.1,-5.7,u/4.2),.75,lp(3.1,2.8,u/4.2)],[-5.8,1.95,0],46)},{clk:'00:01',nohud:0,s:[[0,'whoosh',.6],[.3,'heart',1],[2.25,'whoosh2',.6]],cr:[.05,0,0]});
s(5,'flight',(c,u)=>{const T=1.612,t=.5+(u/5)*(T-.5)*1.0;const b=flight(min(t,T));c.ball(...b,-u*3);c.put(c.S,P({x:-5.2,yaw:Wd,...F.scared},look(...b)));c.put(c.T,P({x:-6.5,yaw:Wd,...F.wow},look(...b)));const k=u/5;c.cam([b[0]+lp(1.7,1.5,k),b[1]+lp(-.35,.35,k),lp(1.5,1.1,k)],[b[0]-.35,b[1]-.02,0],lp(48,44,k))},{clk:u=>1,s:[[0,'heart',1],[2.6,'heart',.8],[3.4,'buzzer',.7]],cr:[.0,0,0]});S[S.length-1].clk='00:00';
s(5.2,'rim',(c,u)=>{const cx=-RIM;let b;const R=.235;if(u<3.2){const a=u*lp(5.2,2.4,u/3.2),w=.02+.03*abs(sin(u*6))*(1-u/3.2);b=[cx+cos(a)*R,RH+BR+w,sin(a)*R]}else if(u<3.6){const a=3.2*2.4+.0;const k=ss(3.2,3.6,u);b=[cx+cos(a)*R*(1-k),RH+BR+.02-k*.1,sin(a)*R*(1-k)]}else b=[cx,dropB(u-3.6,RH+.05,.4),0];c.ball(...b,u*5,u*2);c.rim(-1,cl((u-3.75)*1.2));const k=ss(3.4,4.2,u);c.cam([cx+1.5,lp(3.9,3.0,k),lp(1.2,1.7,k)],[cx,lp(3.1,2.75,k),0],42)},{clk:'00:00',sc:u=>u>3.8?[16,17]:[16,14],s:[[0,'clang',.7],[.2,'droll',.8],[3.75,'swish',1],[3.9,'cheerL',1],[4,'cheerM',1]],cr:u=>[0,ss(3.8,4.1,u),-1]});
sc=[16,17];clk='00:00';
const cf=(o,f)=>[o,(c,u)=>{f(c,u)}];
s(5.5,'explosion',(c,u)=>{c.A.confetti(u+.3);c.put(c.S,P(jumpJoy(u,.55,1.4),{x:-5.2,yaw:.3}));c.put(c.T,P(headHold,F.wow,{x:-7.2,z:-.6,yaw:.9,cr:.12}));c.put(c.CB,P(jumpJoy(u+.3,.35),{x:-4.2,z:-8.5}));c.put(c.CR,P(headHold,F.yell,{x:4.2,z:-8.5}));const k=u/5.5;c.cam([lp(-3.5,3,k),lp(1.4,4.6,k),lp(3.8,9,k)],[lp(-5.2,-4,k),lp(1.2,1.6,k),0],lp(42,50,k))},{s:[[0,'cheerL',1],[1,'cheerM',1],[2.5,'claps',1],[3,'cheerS',1]],cr:[1,1,-1]});
fans(4,(u,i)=>jumpJoy(u,.3,1.8),{cr:[1,1,0],s:[[0,'cheerM',1],[1.5,'cheerS',.9]]});
coach(5,'CB',u=>P(u<2.6?jumpJoy(u,.5,1.7):dance(u)),{t:'win',s:[[0,'cheerM',1],[2.6,'claps',.9]],cr:[1,1,-1],w:4.3});{const q=S[S.length-1],f=q.f;q.f=(c,u)=>{f(c,u);c.A.confetti(u+2)}}
coach(5.4,'CR',u=>u<2.7?P(rage(u*1.1)):K(u,[2.7,P(headHold,F.yell)],[3.6,P({lh:[-.25,.25,.35],rh:[.2,-.9,.1],lean:.35,hp:.5,...F.sad,red:.3})]),{t:'lose',steam:1,s:[[0,'steam',.5],[.3,'thud',.9],[.95,'thud',.9],[1.6,'thud',.9],[2.9,'trombone',.6]],cr:[.7,.6,-1]});
face(4,'T',u=>P(K(u,[1.6,P(F.sad,{hp:.45})],[2.6,P(F.smile,{hp:.12})]),look(.8,1.2,1.2,ss(1.8,2.6,u))),{a:.3,s:[[2,'awe',.4]],cr:[.9,.5,-1],sweat:3});
s(6.2,'handshake',(c,u)=>{c.A.confetti(u+3);const w=ss(0,1.8,u),xt=lp(-2.8,-.62,w),xs=.55,g=ss(1.6,2.3,u);const sh=u>2.3?.05*sin((u-2.3)*9)*(1-ss(4,4.4,u)):0,hp=[-.02,1.0+sh,.05];const p=P(u<1.8?walk(1.12,xt+2.8):{},F.smile,{x:xt,yaw:E,lean:.07+.3*g},look(xs,1.2,0));p.rw=[hp[0]-.05,hp[1],hp[2],g];p.cu=.35;c.put(c.T,p);const q=P(K(u,[.8,P(F.wow)],[2.2,P(F.grin)]),{x:xs,yaw:Wd},look(xt,2.0,0));q.rw=[hp[0]+.06,hp[1],hp[2]-.02,g];c.put(c.S,q);c.cam([lp(-1.1,.6,u/6.2),1.3,lp(4.4,3.7,u/6.2)],[-.1,1.35,0],38)},{s:[[2.3,'claps',1],[2.6,'cheerM',.8],[4.4,'claps',1]],cr:[1,.4,0]});
s(9,'lift',(c,u)=>{c.A.confetti(u+1);const sw=.05*sin(u*2.4);const T=P(F.joy,{mo:.6+.2*sin(u*5),yaw:sw*2,cr:.05+.02*sin(u*4.8),lh:[.25,.85+.05*sin(u*8),.1],cl:1});T.rh=[.1,.12,.42];c.put(c.T,T);const h=1.86-.03*sin(u*4.8);c.put(c.S,P(F.joy,{x:-.36,z:.02,y:h-.66,yaw:sw*2,lf:[.14,.5,.5,0],rf:[.16,.5,.5,0],lh:[.1,.92,.05],rh:[.25+.1*sin(u*8),.85,.1],cl:1,cu:1}));
  c.put(c.CB,P(clapP(u,2.4),{x:-1.9,z:-.5,yaw:.4}));c.put(c.CR,P(clapP(u+.2,2),{x:1.75,z:-.5,yaw:-.4,...K(u,[2,P(F.sad)],[3.6,P(F.smile)]),...{x:1.75,z:-.5,yaw:-.4,lh:clapP(u+.2,2).lh,rh:clapP(u+.2,2).rh}}));const k=ss(0,9,u);c.cam([lp(1.4,-.8,k),lp(1.3,1.9,k),lp(4.8,7.0,k)],[0,lp(1.75,1.7,k),0],lp(40,38,k));
  c.over=u=>{const a=ss(4.2,5,u);if(a>0){c.X.globalAlpha=a;c.rect(0,585,1280,135,'rgba(5,8,25,.72)',0);c.text('БОЙ ЭМЕС, ЭРК ЖЕҢЕТ!',640,652,54,'#ffc928');c.X.globalAlpha=1}}},{nohud:0,s:[[0,'cheerL',1],[1,'claps',1],[4,'claps',1],[6.5,'cheerM',.7]],cr:[1,.7,0]});
export const SHOTS=S;
