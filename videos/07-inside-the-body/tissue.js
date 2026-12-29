// Seamless wet-tissue textures (folds lit from the top left), made once and scrolled behind Volt.
const {createCanvas}=require('../../node_modules/@napi-rs/canvas'),S=480;
const h=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const noise=(n,seed)=>{const g=Array.from({length:n*n},(_,i)=>h(i+seed*1000));return(x,y)=>{const u=x/S*n,v=y/S*n,i=Math.floor(u),j=Math.floor(v),f=u-i,e=v-j,a=f*f*f*(f*(f*6-15)+10),b=e*e*e*(e*(e*6-15)+10),G=(p,q)=>g[((q%n+n)%n)*n+((p%n+n)%n)];return(G(i,j)*(1-a)+G(i+1,j)*a)*(1-b)+(G(i,j+1)*(1-a)+G(i+1,j+1)*a)*b}};
// dark, mid, light, fold count, bump strength
const K={mouth:['#7A1F3A','#D9587A','#FFA9B8',3.2,2.2],stomach:['#7A2A18','#D9713F','#FFC08A',4.2,2.6],gut:['#8A2F4A','#E88A84','#FFD0B8',6,2.6],vessel:['#5A0A18','#B3202E','#F0605A',2.4,1.8],lung:['#8A3050','#F09AAE','#FFDCE2',7,2.4],brain:['#5B2F6E','#C98AC0','#FFD0E6',4.6,3.2],skin:['#4A2C1B','#8A5A3C','#B98058',9,1.4],heart:['#5A0A18','#C22A34','#FF7A6E',3,2.4]};
const hex=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)),C={};
module.exports=k=>{if(C[k])return C[k];const [A,B,D]=K[k].slice(0,3).map(hex),f=K[k][3],bm=K[k][4],n1=noise(3,1),n2=noise(7,2),n3=noise(16,3),n4=noise(60,4),H=new Float32Array(S*S);
for(let y=0;y<S;y++)for(let x=0;x<S;x++){const n=n1(x,y)*.62+n2(x,y)*.28+n3(x,y)*.1;H[y*S+x]=Math.pow(Math.abs(Math.sin(n*Math.PI*f*1.5)),.6)+.05*n4(x,y)}
const c=createCanvas(S,S),q=c.getContext('2d'),im=q.createImageData(S,S),d=im.data;for(let y=0;y<S;y++)for(let x=0;x<S;x++){const a=H[y*S+x],dx=H[y*S+(x+2)%S]-H[y*S+(x+S-2)%S],dy=H[((y+2)%S)*S+x]-H[((y+S-2)%S)*S+x],l=(-dx-dy)*bm,m=Math.max(0,Math.min(1,.16+a*.5+l*.32)),sp=Math.max(0,l-.42)*150,o=(y*S+x)*4;for(let i=0;i<3;i++)d[o+i]=Math.min(255,(m<.5?A[i]+(B[i]-A[i])*m*2:B[i]+(D[i]-B[i])*(m*2-1))+sp);d[o+3]=255}
q.putImageData(im,0,0);return C[k]=c};module.exports.K=K;
if(require.main===module){const o=createCanvas(1920,960),g=o.getContext('2d');Object.keys(K).forEach((k,i)=>g.drawImage(module.exports(k),(i%4)*480,(i>>2)*480));require('fs').writeFileSync('build/tissue.png',o.toBuffer('image/png'))}
