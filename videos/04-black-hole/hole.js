// Colours the ray-traced black hole. hole(name, t) -> 960x540 canvas: black shadow, hot spinning disk, transparent sky.
const fs=require('fs'),{createCanvas}=require('@napi-rs/canvas'),W=960,H=540,N=W*H,A=1024,B=128,IN=2.6,OUT=9,Q={};
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
// gas texture: soft streaks along the orbit
const tex=new Float32Array(A*B);{const nz=(s,n,m)=>{const g=Array.from({length:n*m},(_,i)=>rnd(i+s));return(x,y)=>{const a=x*n,b=y*(m-1),i=Math.floor(a),j=Math.min(m-2,Math.floor(b)),f=a-i,h=b-j,u=f*f*(3-2*f),v=h*h*(3-2*h),q=(p,r)=>g[r*n+((p%n)+n)%n];return(q(i,j)*(1-u)+q(i+1,j)*u)*(1-v)+(q(i,j+1)*(1-u)+q(i+1,j+1)*u)*v}};
const n1=nz(1,9,26),n2=nz(999,26,70),n3=nz(5000,5,9);for(let j=0;j<B;j++)for(let i=0;i<A;i++){const y=j/(B-1),x=(i/A+y*.55)%1;tex[j*A+i]=.5*n1(x,y)+.3*n2(x,y)+.35*n3(x,y)}}
function load(name){if(Q[name])return Q[name];const b=fs.readFileSync(__dirname+`/build/bh-${name}.bin`),f=new Float32Array(b.buffer,b.byteOffset,N*6),r=[0,1].map(()=>new Int16Array(N).fill(-1)),p=[0,1].map(()=>new Int16Array(N)),g=[0,1].map(()=>new Float32Array(N)),hole=new Uint8Array(N),ring=new Float32Array(N);
for(let i=0;i<N;i++){hole[i]=f[i*6+4];ring[i]=f[i*6+5];for(let k=0;k<2;k++){const R=f[i*6+k*2],P=f[i*6+k*2+1];if(R<=0)continue;const y=(R-IN)/(OUT-IN);r[k][i]=Math.min(B-1,Math.floor(y*B));p[k][i]=Math.floor((P/6.28318+1)*A)%A;const v=Math.sqrt(.5/(R-1)),dop=1/(1+v*.62*Math.cos(P));g[k][i]=Math.pow(dop,2.4)*Math.pow(IN/R,1.15)*Math.min(1,y*9)*Math.min(1,(1-y)*3.2)}}
const cv=createCanvas(W,H),x=cv.getContext('2d');return Q[name]={r,p,g,hole,ring,cv,x,im:x.createImageData(W,H)}}
function hole(name,t){const q=load(name),d=q.im.data,rot=[...Array(B)].map((_,j)=>Math.floor(t*A*.16*1)%A);
for(let i=0;i<N;i++){let L=q.ring[i]*.9;for(let k=0;k<2;k++){const j=q.r[k][i];if(j<0)continue;const n=tex[j*A+((q.p[k][i]-rot[j]+A*4)%A)];L+=q.g[k][i]*(.25+1.9*n*n)*1.25*(k?.8:1)}
const o=i*4,a=q.hole[i]?1:Math.min(1,L*1.5);if(L>0){const e=1-Math.exp(-L*1.7);d[o]=255*Math.min(1,e*1.75);d[o+1]=255*Math.min(1,e*e*1.25+e*.22);d[o+2]=255*Math.min(1,e*e*e*.95+.03)}else d[o]=d[o+1]=d[o+2]=0;d[o+3]=255*a}
q.x.putImageData(q.im,0,0);return q.cv}
module.exports={hole};
if(require.main===module){const o=createCanvas(1920,540),g=o.getContext('2d');g.fillStyle='#070414';g.fillRect(0,0,1920,540);let s=Date.now();g.drawImage(hole('low',1),0,0);g.drawImage(hole('high',1),960,0);for(let i=0;i<20;i++)hole('low',i);console.log((Date.now()-s)/22,'ms');fs.writeFileSync('build/hole.png',o.toBuffer('image/png'))}
