// Shared player: 12 fps painted frames, 30 fps camera and captions, paint-swipe cuts, frames piped to ffmpeg.
const fs=require('fs'),{spawn}=require('child_process'),A=require('./paint.js');const {W,H,K,WH,Y,B,R,createCanvas,cl,lerp,back,begin,st,rng}=A;
module.exports=({S,total,draw,noWipe=[],hits=[]})=>{let c,T,t,sc;
const Z=A.KY?70:82;
const Tr=[Y,R,B,WH,K];
function wipe(){const i=S.indexOf(sc),D=.2;const go=(k,col,sd)=>{for(let j=0;j<7;j++){const y=130+j*280,d=j%2;const a=k<.5?0:(k-.5)*2,b=k<.5?k*2:1;if(b-a<.02)continue;const x=u=>lerp(-120,1200,d?1-u:u);st([[x(a),y],[x((a+b)/2),y+20],[x(b),y-10]],310,col,{r:rng(sd+j),cap:'butt',dry:K})}};
 if(i&&T-sc.cut<D/2+.001&&!noWipe.includes(sc.id))go(.5+(T-sc.cut)/D,Tr[i%5],i*20);if(S[i+1]&&!noWipe.includes(S[i+1].id)&&sc.end-T<D/2)go(.5-(sc.end-T)/D,Tr[(i+1)%5],i*20+20)}
function caption(x){for(const s of S)for(let i=0;i<s.ch.length;i++){const[a,b,q]=s.ch[i],e=i<s.ch.length-1?b:Math.min(s.e+.25,s.end);if(T<a||T>=e)continue;begin(x,Math.floor(T*6)%3+7);c=x;const wd=q.split(' ');x.font=`${Z}px ${A.F}`;const rows=[[]];let w=0;for(const v of wd){const m=x.measureText(v+' ').width;if(w+m>(A.KY?880:820)&&rows.at(-1).length){rows.push([]);w=0}rows.at(-1).push(v);w+=m}
 const tot=q.length,pr=(T-a)/(b-a)*tot;let cum=0;const n=rows.length,sc_=.86+.14*back((T-a)/.16);x.save();x.translate(540,1475);x.scale(sc_,sc_);
 rows.forEach((r,j)=>{const y=(j-(n-1)/2)*Z*1.366,rw=x.measureText(r.join(' ')).width;st([[-rw/2-34,y+2],[0,y-3],[rw/2+34,y+3]],Z*1.317,K,{dry:'#3a332d',cap:'butt'})});
 rows.forEach((r,j)=>{const y=(j-(n-1)/2)*Z*1.366;x.font=`${Z}px ${A.F}`;let px=-x.measureText(r.join(' ')).width/2;for(const v of r){const on=pr>=cum-1;const act=on&&pr<cum+v.length+1;x.font=`${Z}px ${A.F}`;x.textBaseline='middle';x.textAlign='left';x.fillStyle=act?Y:WH;x.fillText(v,px,y+2);px+=x.measureText(v+' ').width;cum+=v.length+1}});x.restore();return}}
const art=createCanvas(W,H),ac=art.getContext('2d'),out=createCanvas(W,H),oc=out.getContext('2d'),gr=A.grain();let last=-1;
function frame(f){const tm=f/30,k=Math.floor(tm*12+1e-6);T=tm;
 sc=[...S].reverse().find(s=>tm>=s.cut-1e-6);const key=k+sc.id;
 if(key!==last){last=key;T=Math.max(k/12,sc.cut);t=T-sc.cut;ac.setTransform(1,0,0,1,0,0);ac.globalAlpha=1;begin(ac,Math.floor(T*6)%3);c=ac;draw(ac,T,t,sc);wipe();ac.save();ac.globalCompositeOperation='multiply';ac.drawImage(gr,0,0);ac.restore();T=tm}
 t=tm-sc.cut;let z=1.02+.035*cl(t/(sc.end-sc.cut)),dx=0,dy=0;for(const h of hits){const q=tm-h;if(q>=0&&q<.45){const m=(1-q/.45)**2;z+=.05*m;dx+=Math.sin(q*95)*20*m;dy+=Math.cos(q*80)*16*m}}
 oc.setTransform(1,0,0,1,0,0);oc.globalAlpha=1;oc.setTransform(z,0,0,z,540-540*z+dx*.7,850-850*z+dy*.7);oc.drawImage(art,0,0);oc.setTransform(1,0,0,1,0,0);caption(oc)}
(async()=>{const[,,m,a,b]=process.argv;
// one tile just before the end of every caption chunk; args: first and last scene index
if(m=='chunks'){const ts=S.slice(+a||0,b?+b:99).flatMap(s=>s.ch.map((q,i)=>i<s.ch.length-1?q[1]-.06:s.end-.16)),n=8,o=createCanvas(n*330,Math.ceil(ts.length/n)*587),g=o.getContext('2d');ts.forEach((q,i)=>{frame(Math.round(q*30));g.drawImage(out,(i%n)*330,(i/n|0)*587,326,583)});fs.writeFileSync(`${A.DIR}/chunks${+a||0}.png`,o.toBuffer('image/png'));return}
if(m=='sheet'){const ts=[];for(const s of S)for(const u of(a?a.split(','):['.12','.5','.93']))ts.push(lerp(s.cut,s.end,+u));const cw=300,ch=533,n=9,o=createCanvas(n*cw,Math.ceil(ts.length/n)*ch),g=o.getContext('2d');ts.forEach((q,i)=>{frame(Math.round(q*30));g.drawImage(out,(i%n)*cw,(i/n|0)*ch,cw-4,ch-4)});fs.writeFileSync(A.DIR+'/sheet.png',o.toBuffer('image/png'));return}
if(m=='still'){frame(Math.round(a*30));fs.writeFileSync(b,out.toBuffer('image/png'));return}
const p=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s','1080x1920','-r','30','-i','-','-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p','-threads','1',b],{stdio:['pipe','inherit','inherit']});
for(let f=+m;f<+a;f++){frame(f);if(!p.stdin.write(Buffer.from(out.data())))await new Promise(r=>p.stdin.once('drain',r))}p.stdin.end();await new Promise(r=>p.on('close',r))})();
};
