// Seamless rock textures (cracked blocks, fine grain, colour per layer), made once and scrolled past the falling Volt.
const {createCanvas}=require('../../node_modules/@napi-rs/canvas'),S=480;
const h=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const noise=(n,seed)=>{const g=Array.from({length:n*n},(_,i)=>h(i+seed*1000));return(x,y)=>{const u=x/S*n,v=y/S*n,i=Math.floor(u),j=Math.floor(v),f=u-i,e=v-j,a=f*f*(3-2*f),b=e*e*(3-2*e),G=(p,q)=>g[((q%n+n)%n)*n+((p%n+n)%n)];return(G(i,j)*(1-a)+G(i+1,j)*a)*(1-b)+(G(i,j+1)*(1-a)+G(i+1,j+1)*a)*b}};
const K={ // dark, mid, light, crack, cells across, strata strength
ice:['#7FB4DC','#BFE0F5','#F2FBFF','#5C93C4',5,.1],crust:['#3E3029','#6E5444','#9A7A5E','#1E1512',7,.55],deep:['#4A2320','#7A3A2A','#A9553A','#1F0B0B',6,.3],
mantle:['#6B1D12','#A83A1A','#D9662B','#3A0A08',6,.12],wet:['#123B66','#1F6CA8','#58B6E8','#08203F',6,.15],blob:['#33104F','#6A2596','#A24FD0','#17052B',4,.1],metal:['#8A8FA3','#C9CFDD','#FFFFFF','#5A6078',4,.0]};
const hex=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)),C={};
module.exports=k=>{if(C[k])return C[k];const [A,B,D,E]=K[k].slice(0,4).map(hex),n=K[k][4],st=K[k][5],c=createCanvas(S,S),x=c.getContext('2d'),im=x.createImageData(S,S),d=im.data,n1=noise(4,1),n2=noise(12,2),n3=noise(48,3),n4=noise(140,4),w=S/n,P=[];
for(let j=0;j<n;j++)for(let i=0;i<n;i++)P.push([(i+.15+.7*h(i*7+j*31))*w,(j+.15+.7*h(i*17+j*13+5))*w,h(i*3+j*57+9)]);
for(let y=0;y<S;y++)for(let X=0;X<S;X++){const qx=X+(n2(X,y)-.5)*w*.55+(n3(X,y)-.5)*9,qy=y+(n2(y,X)-.5)*w*.55+(n3(y,X)-.5)*9;let a=1e9,b=1e9,v=0;for(const p of P){let dx=Math.abs(p[0]-qx)%S,dy=Math.abs(p[1]-qy)%S;dx=Math.min(dx,S-dx);dy=Math.min(dy,S-dy);const r=dx*dx+dy*dy;if(r<a){b=a;a=r;v=p[2]}else if(r<b)b=r}
const g=Math.sqrt(b)-Math.sqrt(a),cr=Math.max(0,1-g/5),band=.5+.5*Math.sin((y/S*6+n1(X,y)*1.2)*6.2832);let m=.26*v+.3*n2(X,y)+.2*n3(X,y)+.2*n4(X,y)+st*.28*(band-.5)+.06+.1*Math.min(1,g/40);m=Math.max(0,Math.min(1,(m-.2)*1.55));const o=(y*S+X)*4;for(let q=0;q<3;q++){const z=m<.5?A[q]+(B[q]-A[q])*m*2:B[q]+(D[q]-B[q])*(m*2-1);d[o+q]=z*(1-cr*.75)+E[q]*cr*.75}d[o+3]=255}
x.putImageData(im,0,0);return C[k]=c};
if(require.main===module){const o=createCanvas(480*4,960),g=o.getContext('2d');Object.keys(K).forEach((k,i)=>g.drawImage(module.exports(k),(i%4)*480,(i>>2)*480));require('fs').writeFileSync('build/rock.png',o.toBuffer('image/png'))}
