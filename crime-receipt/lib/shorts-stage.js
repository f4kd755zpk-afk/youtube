// Shared Shorts stage. In a video folder: node shorts.js short1 (render into out/) | node shorts.js short1 sheet
const fs=require('fs'),{spawn}=require('child_process'),W=1080,H=1920;
module.exports=D=>{const {K,P,tx,ot,shape,ell,cl,eo,io,lerp,pop,tag}=D.h,n=process.argv[2],J=JSON.parse(fs.readFileSync(`build/${n}.json`));let c,T;
const l=i=>J.lines[i],L=i=>T-l(i).s,A=(i,k)=>T-l(i).s-(l(i).e-l(i).s)*k;
const rays=(a,b)=>{c.fillStyle=a;c.fillRect(0,0,W,H);c.fillStyle=b;for(let i=0;i<14;i++){const q=i*Math.PI/7+T*.12;c.beginPath();c.moveTo(540,850);c.arc(540,850,1700,q,q+Math.PI/14);c.fill()}};
const NIGHT=()=>rays(P.night,'#17464F'),TEAL=()=>rays('#2C6E73','#347B80'),RED=()=>rays('#A83224','#B73B2B'),MUST=()=>rays(P.must,'#F3B34F'),DARK=()=>rays('#2A2A3E','#30304a'),GREEN=()=>rays('#3F8F66','#4DA177'),BR=()=>rays('#7A3B1E','#87441F');
const rain=n=>{for(let i=0;i<n;i++)K.bill(c,(i*283)%W+Math.sin(T*2+i)*40,((i*197+T*(330+i%5*60))%2100)-110,Math.sin(T*2.4+i)*.9+i,1.4)};
const big=(s,y,sz,col,t=1)=>pop(t,540,y,()=>ot(c,s,540,y,sz,col));
const bar=(x,h,col,a,b,k)=>{h*=k;shape(c,()=>c.roundRect(x-150,1200-h,300,h,[16,16,0,0]),col);if(k>.5)ot(c,a,x,1200-h-60,76,P.cream);tag(b,x,1255,38)};
function cap(){let q;J.lines.forEach(x=>x.ch.forEach(h=>{if(T>=h[0])q=[h[0],h[1].replace(/[.,]$/,'')]}));if(!q)return;c.font='78px Bowl';const r=[''];for(const w of q[1].toUpperCase().split(' ')){const s=(r.at(-1)+' '+w).trim();if(r.at(-1)&&c.measureText(s).width>900)r.push(w);else r[r.length-1]=s}
 pop(T-q[0]+.08,520,1470,()=>r.forEach((s,i)=>ot(c,s,520,1470+(i-(r.length-1)/2)*96,78,/\d|DOLLAR|CENTS|PRISON|YEARS|RED|GPS|WORST/.test(s)?P.must:P.cream)))}
const G={W,H,l,L,A,rays,NIGHT,TEAL,RED,MUST,DARK,GREEN,BR,rain,big,bar,set(){}};
G.run=(V,{name,foot={}})=>{const cv=D.createCanvas(W,H),x=cv.getContext('2d');c=x;
const fr=t=>{T=t;D.use(x,t);G.set(x,t);x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;let i=0;J.lines.forEach((q,j)=>{if(t>=q.s-.1)i=j});const f=t-(i?l(i).s-.1:-9);x.save();const z=1+.03*io(f/4);x.translate(540,850);x.scale(z,z);x.translate(-540,-850);V[n][i]();x.restore();if(f<.17){x.fillStyle=P.red;x.beginPath();const a=lerp(0,1400,f/.17);x.moveTo(a,0);x.lineTo(1500,0);x.lineTo(1500,H);x.lineTo(a-250,H);x.fill()}cap();
 const m=(foot[n]||{})[i];if(m)tx(x,m,60,1660,30,P.cream,'Mono','left')};
(async()=>{if(process.argv[3]==='sheet'){const s=D.createCanvas(6*300,3*533),g=s.getContext('2d');J.lines.forEach((q,i)=>[.45,1].forEach((k,j)=>{const m=i*2+j;fr(lerp(q.s,q.e+(k===1?.05:0),k));g.drawImage(cv,(m%6)*300,Math.floor(m/6)*533,296,529)}));fs.writeFileSync(`build/${n}.png`,s.toBuffer('image/png'));return}
const p=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',`${W}x${H}`,'-r','30','-i','-','-i',`build/${n}-mix.wav`,'-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-threads','1','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',`../../out/${name}-${n}.mp4`],{stdio:['pipe','inherit','inherit']});
for(let f=0;f<J.total*30;f++){fr(f/30);if(!p.stdin.write(Buffer.from(cv.data())))await new Promise(r=>p.stdin.once('drain',r))}p.stdin.end();await new Promise(r=>p.on('close',r))})();};
return G};
