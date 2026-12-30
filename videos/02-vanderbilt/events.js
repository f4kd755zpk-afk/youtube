// Finds when shots start and when stamps and labels appear, for the sound effects. Run: node events.js
const A=require('./art.js');let T=0;const ev=[],seen=new Set();
for(const k of['pop','stamp']){const f=A[k];A[k]=(t,...a)=>{if(t>0&&t<=.11&&cur){const id=cur.id+cur.i+k+(k=='pop'?a[0]+','+a[1]:a[0]);if(!seen.has(id)){seen.add(id);ev.push({t:+(T-t).toFixed(3),k})}}return f(t,...a)}}
const D=require('./draw.js');let cur=null;(async()=>{await D.init();const x=D.createCanvas(1920,1080).getContext('2d');
D.SH.forEach((s,j)=>{if(j&&D.SH[j-1].id==s.id)ev.push({t:s.a,k:'shot'})});
for(let f=0;f<D.C.total*10;f++){T=f/10;cur=D.SH.find(s=>T>=s.a&&T<s.b);D.frame(x,T)}
require('fs').writeFileSync('build/events.json',JSON.stringify(ev));console.log(ev.length,'events')})()
