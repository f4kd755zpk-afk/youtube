// node still.js outdir width t1 t2 ...   (t = seconds, or s<shot>+<sec>)
const fs=require('fs');(async()=>{const[,,o,w,...ts]=process.argv;fs.mkdirSync(o,{recursive:true});let n=0;const s=await require('./server').open(+w,24,()=>{},process.env.L||'ky');
if(ts[0]=='list'){console.log(await s.pg.evaluate(()=>SHOTS.map((s,i)=>i+' '+s.t0.toFixed(1)+' '+s.d+' '+s.n).join('\n')+'\n'+TOTAL));return s.close()}
if(ts[0]=='cues'){console.log(JSON.stringify(await s.pg.evaluate(()=>({total:TOTAL,shots:SHOTS.map(s=>({t:s.t0,d:s.d,n:s.n,slow:!!s.slow,s:s.s||[],cr:[0,.25,.5,.75,1].map(k=>typeof s.cr=='function'?s.cr(k*s.d):s.cr)}))}))));return s.close()}
if(ts[0]=='probe'){console.log(await s.pg.evaluate(()=>probe()));return s.close()}
for(const q of ts){const t0=Date.now();const d=await s.pg.evaluate(q=>{let t;if(q[0]=='s'){const[a,b]=q.slice(1).split('+');t=SHOTS[+a].t0+(b?(b[0]=='D'?+b.slice(1)*SHOTS[+a].d:+b):0)}else t=+q;draw(t);return document.getElementById('o').toDataURL('image/jpeg',.9)},q);fs.writeFileSync(`${o}/${String(n++).padStart(3,'0')}_${q}.jpg`,Buffer.from(d.split(',')[1],'base64'));if(n<4)console.log(q,Date.now()-t0,'ms')}await s.close()})()
