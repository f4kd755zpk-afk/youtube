// Small animation toolkit: every value is a pure function of time, so frames can render in parallel.
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), lerp=(a,b,k)=>a+(b-a)*k, D=Math.PI/180;
const E={l:k=>k,i:k=>k*k*k,o:k=>1-(1-k)**3,io:k=>k<.5?4*k*k*k:1-(-2*k+2)**3/2,h:k=>k<1?0:1,
  b:k=>1+2.7*(k-1)**3+1.7*(k-1)**2,q:k=>k*k,
  bo:k=>{const n=7.5625,d=2.75;if(k<1/d)return n*k*k;if(k<2/d)return n*(k-=1.5/d)*k+.75;if(k<2.5/d)return n*(k-=2.25/d)*k+.9375;return n*(k-=2.625/d)*k+.984}};
// track: [[time, value, easeUsedToArrive], ...]
function seg(tr,t){if(t<=tr[0][0])return[tr[0],tr[0],0];for(let i=1;i<tr.length;i++)if(t<tr[i][0]){const a=tr[i-1],b=tr[i];return[a,b,E[b[2]||'io']((t-a[0])/(b[0]-a[0]))]}const z=tr[tr.length-1];return[z,z,0]}
const K=(tr,t)=>{const[a,b,k]=seg(tr,t);return lerp(a[1],b[1],k)};
const rnd=s=>{let x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
// poses: absolute limb angles in degrees, 0 = down, + = the way the figure faces. Lean/head: 0 = up.
const P=(lean,head,a,b,l,r)=>[lean,head,...a,...b,...l,...r];
const POSES={
 stand:P(2,2,[14,28],[-14,4],[9,5],[-9,-13]),
 stance:P(14,4,[48,128],[14,112],[42,2],[-18,-46]),
 punch:P(24,10,[88,90],[-40,60],[48,4],[-36,-46]),
 punch2:P(30,12,[-35,70],[92,92],[40,0],[-40,-48]),
 windup:P(-8,0,[-50,40],[40,120],[20,-10],[-14,-40]),
 kick:P(-30,-6,[30,110],[-60,-20],[98,96],[-4,-8]),
 kickwind:P(8,4,[50,110],[-20,40],[-40,-100],[10,2]),
 upper:P(-12,-20,[168,174],[-30,30],[34,0],[-14,-34]),
 hurt:P(-34,-30,[80,100],[60,96],[58,40],[34,4]),
 air:P(8,0,[130,150],[-110,-90],[70,-10],[-30,-80]),
 tuck:P(40,30,[60,100],[50,90],[110,-30],[100,-40]),
 sit:P(-20,18,[30,72],[-16,20],[98,82],[132,24]),
 sleep:P(-20,36,[26,60],[-8,30],[92,86],[128,28]),
 alarmed:P(-10,-6,[110,150],[-110,-140],[30,0],[-28,-36]),
 look:P(-6,-26,[20,40],[-16,0],[12,6],[-10,-16]),
 shade:P(-4,-20,[120,215],[-16,0],[12,6],[-10,-16]),
 scratch:P(4,8,[150,235],[-10,10],[10,4],[-10,-14]),
 knee:P(26,34,[50,40],[14,70],[92,4],[6,-88]),
 push:P(34,6,[84,92],[72,96],[30,-14],[-34,-54]),
 pull:P(-34,-4,[78,84],[62,86],[52,36],[24,2]),
 cheer:P(-6,-14,[160,172],[-160,-172],[16,8],[-16,-20]),
 fist:P(-4,-12,[150,178],[-40,50],[14,6],[-14,-18]),
 lunge:P(62,30,[92,92],[80,96],[-20,-50],[-46,-70]),
 peace:P(-4,-6,[60,168],[-36,46],[12,6],[-12,-16]),
 rockA:P(-14,-14,[60,120],[40,70],[34,4],[-20,-36]),
 rockB:P(16,18,[30,95],[56,86],[24,-14],[-26,-40]),
};
function runPose(p){const s=Math.sin(p),c=Math.cos(p),L=(s,c)=>{const th=12+46*s;return[th,th-18-52*clamp(.5+c*.75)]};
 return P(20,2,[-46*s-4,-46*s+82],[46*s-4,46*s+82],L(s,c),L(-s,-c))}
function joints(p,s,rot=0){ // relative to the hip, facing +x, y down
 const T=62*s,U=33*s,F=33*s,TH=42*s,SH=42*s,dn=(a,l)=>[Math.sin(a*D)*l,Math.cos(a*D)*l],ad=(a,b)=>[a[0]+b[0],a[1]+b[1]];
 const hip=[0,0],neck=[Math.sin(p[0]*D)*T,-Math.cos(p[0]*D)*T],sh=[neck[0]*.86,neck[1]*.86],ha=p[0]*.5+p[1];
 const j={hip,neck,sh,head:[neck[0]+Math.sin(ha*D)*27*s,neck[1]-Math.cos(ha*D)*27*s]};
 j.ae=ad(sh,dn(p[2],U));j.ah=ad(j.ae,dn(p[3],F));j.be=ad(sh,dn(p[4],U));j.bh=ad(j.be,dn(p[5],F));
 j.lk=ad(hip,dn(p[6],TH));j.lf=ad(j.lk,dn(p[7],SH));j.rk=ad(hip,dn(p[8],TH));j.rf=ad(j.rk,dn(p[9],SH));
 if(rot){const c=Math.cos(rot*D),n=Math.sin(rot*D),oy=-T*.35;for(const k in j){const[x,y]=j[k];j[k]=[x*c-(y-oy)*n,x*n+(y-oy)*c+oy]}}
 j.ang=ha+rot;return j}
module.exports={clamp,lerp,D,E,seg,K,rnd,POSES,runPose,joints};
