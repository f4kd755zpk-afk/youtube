// node cards.js I out.mp4 : renders chapter card I (0-4). node cards.js sheet out.png : preview. node cards.js thumb : thumbnail.png
const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs'),{spawn}=require('child_process');
const {clamp,E,rnd,PINK,CYAN,INK,txt,bolt}=require('../volt/rig'),{parts}=require('./parts.json'),W=1920,H=1080;
function draw(c,i,t){const p=parts[i],D=p.card,y0=i?0:90;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle=INK;c.fillRect(0,0,W,H);const k=E.b(clamp((t-.05)/.25)),gl=t<.4||t>D-.12,f=Math.floor(t*30),o=gl?22:5;c.globalAlpha=clamp((D-t)/.12);
 const word=(s,y,z)=>{c.save();c.translate(W/2,y);c.scale(Math.max(.01,k),Math.max(.01,k));for(const[d,col]of[[-o,PINK],[o,CYAN],[0,'#ffd63c']])txt(c,s,d+(gl?(rnd(f+d)-.5)*26:0),0,z,col,'center',900);c.restore()};
 if(!i){word('VOLT',H/2-190,290);txt(c,'SEASON ONE',W/2,H/2-10,50,'#8d84b5','center',800)}
 txt(c,'CHAPTER '+(i+1),W/2,H/2-150+y0*2.35,44,'#fff','center',800);if(i)word(p.name,H/2-20,p.name.length>8?170:210);else txt(c,p.name,W/2,H/2+150,110,'#ffd63c','center',900);
 // a battery that gains one bar per chapter
 const x=W/2-190,y=H/2+(i?135:265);c.strokeStyle='#fff';c.lineWidth=8;c.beginPath();c.roundRect(x,y,380,92,26);c.stroke();c.fillStyle='#fff';c.beginPath();c.roundRect(x+390,y+30,14,32,6);c.fill();
 for(let j=0;j<=i;j++){const q=j<i?1:E.b(clamp((t-(D-1.1))/.25));if(q<=0)continue;c.fillStyle=j===i?'#ffd63c':'#3ee07a';const h=62*q;c.beginPath();c.roundRect(x+16+j*71,y+46-h/2,62,h,12);c.fill()}
 c.globalAlpha=1}
const[a,out]=process.argv.slice(2),C=createCanvas(W,H),c=C.getContext('2d');
if(a==='sheet'){const S=createCanvas(1920,216),s=S.getContext('2d');parts.forEach((p,i)=>{draw(c,i,p.card-.3);s.drawImage(C,i*384,0,384,216)});fs.writeFileSync(out,S.toBuffer('image/png'))}
else if(a==='thumb'){const F=require('../06-volt-finale/draw');F.draw(c,38.2);const O=createCanvas(1280,720),q=O.getContext('2d');q.filter='brightness(1.12) saturate(1.35)';q.drawImage(C,130,0,1600,900,0,-0,1280,720);q.filter='none';q.fillStyle='rgba(11,7,20,.88)';q.fillRect(0,560,1280,160);q.fillStyle='#ffd63c';q.fillRect(0,552,1280,10);txt(q,'FULL SEASON',640,643,132,'#ffd63c','center',900);fs.writeFileSync('thumbnail.png',O.toBuffer('image/png'))}
else{const f=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',`${W}x${H}`,'-r','60','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv','-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-threads','2','-video_track_timescale','15360','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',out],{stdio:['pipe','inherit','inherit']});f.on('close',k=>process.exit(k));
 (async()=>{for(let i=0,n=Math.round(parts[+a].card*60);i<n;i++){draw(c,+a,i/60);if(!f.stdin.write(Buffer.from(c.getImageData(0,0,W,H).data.buffer)))await new Promise(r=>f.stdin.once('drain',r))}f.stdin.end()})()}
