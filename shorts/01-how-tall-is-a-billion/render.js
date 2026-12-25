// node render.js sheet out.png t1 t2 ...   |   node render.js <first> <last> out.mp4
const D=require('./draw.js'),fs=require('fs'),{spawn}=require('child_process'),FPS=60;const a=process.argv.slice(2),cv=D.createCanvas(D.W,D.H),x=cv.getContext('2d');
(async()=>{if(a[0]=='sheet'){const t=a.slice(2).map(Number),n=6,o=D.createCanvas(n*330,Math.ceil(t.length/n)*584),g=o.getContext('2d');t.forEach((q,i)=>{D.frame(x,q);g.drawImage(cv,(i%n)*330,Math.floor(i/n)*584,326,580)});fs.writeFileSync(a[1],o.toBuffer('image/png'));return}
if(a[0]=='png'){D.frame(x,+a[2]);fs.writeFileSync(a[1],cv.toBuffer('image/png'));return}
const p=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',`${D.W}x${D.H}`,'-r',FPS,'-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-threads','1',a[2]],{stdio:['pipe','inherit','inherit']});
for(let f=+a[0];f<+a[1];f++){D.frame(x,f/FPS);if(!p.stdin.write(Buffer.from(cv.data())))await new Promise(r=>p.stdin.once('drain',r))}p.stdin.end();process.exitCode=await new Promise(r=>p.on('close',r))})()
