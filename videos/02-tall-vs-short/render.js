// node render.js width fps firstFrame endFrame part : writes part.ky.mp4 and part.en.mp4 (one 3D render, two sets of captions)
const {spawn}=require('child_process'),fs=require('fs');const[,,w,fps,a,b,o]=process.argv,W=+w;(async()=>{
const P={};for(const l of['ky','en'])P[l]=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate',fps,'-i','-','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-threads','1','-r',fps,`${o}.${l}.tmp.mp4`],{stdio:['pipe','inherit','inherit']});
const s=await require('./server').open(W,+fps,(d,l)=>new Promise(r=>P[l].stdin.write(d,r)));await s.pg.evaluate(([a,b,u])=>run(a,b,u),[+a,+b,s.url]);await s.close();
for(const l in P){const e=new Promise(r=>P[l].on('close',r));P[l].stdin.end();if(await e)throw Error('ffmpeg '+l)}for(const l in P)fs.renameSync(`${o}.${l}.tmp.mp4`,`${o}.${l}.mp4`)})().catch(e=>{console.error(e);process.exit(1)})
