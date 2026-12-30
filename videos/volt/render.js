// node render.js from to out.mp4 : renders one slice of frames (60 fps) through ffmpeg
const {createCanvas}=require('@napi-rs/canvas'),{spawn}=require('child_process'),{draw,W,H}=require(require('path').resolve('draw.js'));
const [a,b,out]=process.argv.slice(2),C=createCanvas(W,H),c=C.getContext('2d');
const f=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',`${W}x${H}`,'-r','60','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',out],{stdio:['pipe','inherit','inherit']});
f.on('close',k=>process.exit(k));
(async()=>{for(let i=+a;i<+b;i++){draw(c,i/60);const d=Buffer.from(c.getImageData(0,0,W,H).data.buffer);if(!f.stdin.write(d))await new Promise(r=>f.stdin.once('drain',r))}f.stdin.end()})();
