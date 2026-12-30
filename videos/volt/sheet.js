// Preview sheet: node sheet.js out.png t1 t2 ...   (or start:end:step)
const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs'),{draw,W,H}=require(require('path').resolve('draw.js'));
const [out,...a]=process.argv.slice(2);let ts=[];for(const q of a){if(q.includes(':')){const[s,e,d]=q.split(':').map(Number);for(let t=s;t<e-1e-6;t+=d)ts.push(t)}else ts.push(+q)}
const P=H>W,n=P?9:4,w=P?210:480,h=Math.round(w*H/W),S=createCanvas(n*w,Math.ceil(ts.length/n)*h),s=S.getContext('2d'),C=createCanvas(W,H),c=C.getContext('2d');
ts.forEach((t,i)=>{draw(c,t);const x=i%n*w,y=Math.floor(i/n)*h;s.drawImage(C,x,y,w,h);s.fillStyle='#000';s.fillRect(x,y,58,20);s.fillStyle='#fff';s.font='15px sans-serif';s.fillText(t.toFixed(2),x+4,y+15)});
fs.writeFileSync(out,S.toBuffer('image/png'));
