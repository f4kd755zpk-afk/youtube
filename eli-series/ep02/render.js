const F=require('./film.js'),{spawn}=require('child_process');const [,,a,b,o]=process.argv;(async()=>{const cv=F.createCanvas(1920,1080),x=cv.getContext('2d');
const p=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-threads','1',o],{stdio:['pipe','inherit','inherit']});
for(let f=+a;f<+b;f++){F.frame(x,f/30);if(!p.stdin.write(Buffer.from(cv.data())))await new Promise(r=>p.stdin.once('drain',r))}p.stdin.end();await new Promise(r=>p.on('close',r))})()
