// Renders the YouTube thumbnails for the Volt long videos at 1920x1080. Run: node thumbs.js [name ...]
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const font=fs.readFileSync(path.join(__dirname,'../../../node_modules/@fontsource/montserrat/files/montserrat-latin-900-normal.woff2')).toString('base64');
let seed=11;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
const INK='#12082E';
const text=(s,x,y,size,fill='#fff',{anchor='start',rot=0,sw=.2}={})=>`<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${fill}" stroke="${INK}" stroke-width="${size*sw}" paint-order="stroke" stroke-linejoin="round" transform="rotate(${rot} ${x} ${y})" letter-spacing="${-size*.02}">${s}</text>`;
const limbs=(d,w)=>`<path d="${d}" stroke="#FFD400" stroke-width="${w+26}" opacity=".45" filter="url(#G)"/><path d="${d}" stroke="${INK}" stroke-width="${w+20}"/><path d="${d}" stroke="#FFD91A" stroke-width="${w}"/>`;
const eye=(x,y,px,py,rx=50,ry=60)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" stroke="${INK}" stroke-width="13"/><circle cx="${x+px}" cy="${y+py}" r="17" fill="${INK}"/>`;
const faces={
 scared:(px,py)=>`${eye(-58,-14,px,py)}${eye(58,-14,px,py)}<path d="M-112 -92 L-52 -112 M112 -92 L52 -112" fill="none" stroke="${INK}" stroke-width="17"/><path d="M-50 78 Q0 48 50 78 Q58 134 0 136 Q-58 134 -50 78 Z" fill="${INK}"/><path d="M-26 118 Q0 98 26 118 Q0 132 -26 118 Z" fill="#FF5A6E"/>`,
 rich:()=>`${[-58,58].map(x=>`<circle cx="${x}" cy="-14" r="54" fill="#fff" stroke="${INK}" stroke-width="13"/><text x="${x}" y="19" font-size="92" text-anchor="middle" fill="#12A150">$</text>`).join('')}<path d="M-72 60 Q0 82 72 60 Q62 134 0 134 Q-62 134 -72 60 Z" fill="${INK}"/><path d="M-60 67 Q0 86 60 67 L56 82 Q0 98 -56 82 Z" fill="#fff"/>`};
const head=(x,y,r,face,rot=0)=>{const h=`<path d="M-138 -60 L-150 -178 L-84 -146 L-52 -244 L2 -170 L104 -286 L88 -176 L190 -196 L138 -60 Z"/><circle r="150"/>`;return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${r/150})"><g fill="#FFD400" opacity=".6" filter="url(#G)">${h}</g><g fill="${INK}" stroke="${INK}" stroke-width="28">${h}</g><g fill="url(#volt)">${h}</g>${face}</g>`};
const drop=(x,y,s,rot=0)=>`<path transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" d="M0 -30 Q22 4 0 18 Q-22 4 0 -30 Z" fill="#8FE9FF" stroke="${INK}" stroke-width="7"/>`;
const stars=(n,x0=0,x1=1280)=>Array.from({length:n},()=>`<circle cx="${x0+R()*(x1-x0)}" cy="${R()*720}" r="${.8+R()*2.2}" fill="#fff" opacity="${.35+R()*.6}"/>`).join('');
const rad=(id,stops,extra='')=>`<radialGradient id="${id}" ${extra}>${stops.map(([o,c,a=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
const coin=(x,y,r,rot=0,sq=1)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(1 ${sq})"><circle r="${r}" fill="#FFC400" stroke="${INK}" stroke-width="${r*.13}"/><circle r="${r*.74}" fill="#FFE36B" stroke="#D98E00" stroke-width="${r*.07}"/><text y="${r*.36}" font-size="${r}" text-anchor="middle" fill="#C77700">$</text></g>`;
// tapered ribbon along a cubic curve, used for the stretched body
const ribbon=(p,w0,w1,n=60)=>{const B=(t,i)=>{const u=1-t;return u*u*u*p[0][i]+3*u*u*t*p[1][i]+3*u*t*t*p[2][i]+t*t*t*p[3][i]},L=[],Q=[];for(let k=0;k<=n;k++){const t=k/n,e=.001,x=B(t,0),y=B(t,1),dx=B(Math.min(1,t+e),0)-B(Math.max(0,t-e),0),dy=B(Math.min(1,t+e),1)-B(Math.max(0,t-e),1),l=Math.hypot(dx,dy),w=(w0+(w1-w0)*Math.pow(t,.6))/2;L.push(`${x-dy/l*w} ${y+dx/l*w}`);Q.unshift(`${x+dy/l*w} ${y-dx/l*w}`)}return `M${L.join(' L')} L${Q.join(' L')} Z`};

const V={
 richest:()=>{const pile=[];for(let row=0;row<7;row++){const w=640-row*82,n=Math.max(1,Math.round(w/92));for(let i=0;i<n;i++)pile.push([870-w/2+w*(i+.5)/n+(R()-.5)*26,712-row*48+(R()-.5)*14,56,(R()-.5)*50])}
  return {defs:rad('bg',[[0,'#1FB36B'],[1,'#04301F']],'cx="68%" cy="42%" r="80%"'),body:`<rect width="1280" height="720" fill="url(#bg)"/>${Array.from({length:18},(_,i)=>`<path d="M870 330 L${870+1400*Math.cos(i*Math.PI/9)} ${330+1400*Math.sin(i*Math.PI/9)} L${870+1400*Math.cos(i*Math.PI/9+.17)} ${330+1400*Math.sin(i*Math.PI/9+.17)} Z" fill="#fff" opacity=".07"/>`).join('')}
  ${limbs('M870 360 L870 560 M870 420 L740 400 L660 290 M870 420 L1000 400 L1080 290',46)}${pile.map(c=>coin(...c,.86)).join('')}${head(870,262,146,faces.rich())}
  ${coin(652,268,54,-14)}${coin(1090,268,54,14)}
  ${text('$1.20',52,250,150,'#fff')}<path d="M190 300 L190 408 M140 366 L190 420 L240 366" fill="none" stroke="${INK}" stroke-width="58"/><path d="M190 300 L190 408 M140 366 L190 420 L240 366" fill="none" stroke="#fff" stroke-width="28"/>${text('$480M',44,610,176,'#FFD91A')}`}},
 ocean:()=>({defs:rad('bg',[[0,'#0C3A63'],[.55,'#051B36'],[1,'#01060F']],'cx="24%" cy="60%" r="85%"')+rad('red',[[0,'#fff'],[.16,'#FFD0C8'],[.34,'#FF2B2B'],[1,'#7A0000']])+rad('beam',[[0,'#FF2B2B',.75],[1,'#FF2B2B',0]])+rad('lure',[[0,'#fff'],[.3,'#9CFFF2'],[1,'#19E3C8',0]]),
  body:`<rect width="1280" height="720" fill="url(#bg)"/>${stars(70).replace(/#fff/g,'#9CD8FF')}
  <path d="M1300 -20 L1010 -20 Q720 40 590 250 Q560 300 640 318 Q900 300 1010 420 Q900 560 660 575 Q600 590 650 640 Q760 740 1300 740 Z" fill="#1B4C6B" stroke="#7FD4F0" stroke-width="9"/>
  <path d="M640 318 Q900 300 1010 420 Q900 560 660 575 Q800 450 640 318 Z" fill="#5E0A1C" stroke="#12082E" stroke-width="8"/>
  ${[[640,312,34,120],[720,306,30,86],[790,310,32,128],[868,324,28,80],[934,350,24,66]].map(([x,y,w,h])=>`<path d="M${x-w/2} ${y} L${x+w/2} ${y+3} L${x-8} ${y+h} Z" fill="#E9F7F4" stroke="${INK}" stroke-width="5"/>`).join('')}
  ${[[690,574,32,108],[768,560,28,80],[840,540,30,96],[910,508,24,64]].map(([x,y,w,h])=>`<path d="M${x-w/2} ${y+3} L${x+w/2} ${y-4} L${x-6} ${y-h} Z" fill="#E9F7F4" stroke="${INK}" stroke-width="5"/>`).join('')}
  <circle cx="985" cy="180" r="210" fill="url(#beam)"/><circle cx="985" cy="180" r="90" fill="url(#red)" stroke="#010409" stroke-width="12"/><ellipse cx="966" cy="188" rx="17" ry="56" fill="#150004"/>
  <circle cx="330" cy="470" r="270" fill="#FFE14A" opacity=".2" filter="url(#G)"/>${limbs('M330 500 L318 650 M322 580 L222 560 L170 470 M322 580 L430 590 L486 510 M318 650 L250 760 M318 650 L396 760',38)}${head(330,455,116,faces.scared(20,-22),-7)}${drop(176,356,1.2,-30)}${drop(470,344,1.1,30)}
  ${text('IT SEES YOU',44,150,108,'#fff')}`}),
 blackhole:()=>{const p=[[322,560],[340,745],[800,775],[872,372]],b=ribbon(p,62,8);const disk=(rx,ry,w,c,o)=>`<ellipse cx="880" cy="350" rx="${rx}" ry="${ry}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}"/>`;
  const front=(rx,ry,w,c,o)=>`<path d="M${880-rx} 350 A${rx} ${ry} 0 0 0 ${880+rx} 350" fill="none" stroke="${c}" stroke-width="${w}" opacity="${o}"/>`;
  return {defs:rad('bg',[[0,'#5A1E8A'],[.5,'#1B0B45'],[1,'#05020F']],'cx="69%" cy="48%" r="75%"'),body:`<rect width="1280" height="720" fill="url(#bg)"/>${stars(170)}
  <g transform="rotate(-14 880 350)">${disk(250,250,70,'#FF7A00',.55).replace('/>',' filter="url(#G)"/>')}${disk(212,212,34,'#FF9D1E',1)}${disk(204,204,12,'#FFF3C4',1)}${disk(400,86,70,'#FF7A00',.5).replace('/>',' filter="url(#G)"/>')}${disk(390,78,46,'#FF9D1E',1)}${disk(350,62,14,'#FFF3C4',.95)}<circle cx="880" cy="350" r="190" fill="#000"/>${front(390,78,50,'#FF9D1E',1)}${front(372,66,18,'#FFE9A8',1)}${front(420,96,12,'#FF5A00',.9)}</g>
  <path d="${b}" fill="#FFD400" opacity=".6" filter="url(#G)"/><path d="${b}" fill="#FFD91A" stroke="${INK}" stroke-width="11" paint-order="stroke"/>
  ${limbs('M92 550 L190 640 L330 636 L470 620 L560 524',36)}${head(310,478,124,faces.scared(22,8),-10)}${drop(146,372,1.2,-40)}${drop(462,366,1.1,40)}
  ${text('13 SECONDS',44,148,108,'#fff')}`}},
 sun:()=>({defs:rad('bg',[[0,'#FF7A1A'],[.6,'#8E1B1B'],[1,'#1D0420']],'cx="100%" cy="65%" r="105%"')+rad('sun',[[0,'#FFFBE0'],[.55,'#FFD23C'],[.85,'#FF8A00'],[1,'#F24B00']])+`<filter id="plasma" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".014 .02" numOctaves="4" seed="5"/><feColorMatrix values="0 0 0 0 .85  0 0 0 0 .18  0 0 0 0 0  2.6 0 0 0 -1.15"/></filter><clipPath id="disc"><circle cx="1010" cy="500" r="430"/></clipPath>`,
  body:`<rect width="1280" height="720" fill="url(#bg)"/>${stars(60,0,560)}<circle cx="1010" cy="500" r="480" fill="#FFB02E" opacity=".75" filter="url(#G)"/>
  <path d="M640 330 C560 190 700 90 760 215 C770 250 740 270 722 290" fill="none" stroke="#FF5A00" stroke-width="44"/><path d="M640 330 C560 190 700 90 760 215 C770 250 740 270 722 290" fill="none" stroke="#FFD23C" stroke-width="17"/>
  <circle cx="1010" cy="500" r="430" fill="url(#sun)"/><g clip-path="url(#disc)"><rect x="560" y="40" width="720" height="680" filter="url(#plasma)" opacity=".62"/></g>
  ${limbs('M390 520 L240 660 M345 562 L220 480 L110 520 M345 562 L470 640 L590 600 M240 660 L100 640 M240 660 L200 780',42)}${head(420,452,130,faces.scared(22,10),8)}${drop(250,350,1.25,-50)}${drop(236,420,1,-70)}
  ${text('TOO CLOSE',44,150,122,'#fff')}`}),
 earth:()=>{const cx=880,cy=372,r=330;const L=[[r,'#2F7DE0'],[r-20,'#8A5230'],[r-62,'#C8501E'],[r-140,'#F07A12'],[r-210,'#FFC32B'],[r-262,'#FFF6CF']];
  return {defs:rad('bg',[[0,'#3A2A9C'],[1,'#080420']],'cx="68%" cy="50%" r="80%"')+rad('core',[[0,'#fff'],[.4,'#FFF0A8',.9],[1,'#FFC32B',0]])+`<linearGradient id="tun" x1="0" x2="1"><stop offset="0" stop-color="#05020F"/><stop offset=".5" stop-color="#23123F"/><stop offset="1" stop-color="#05020F"/></linearGradient><clipPath id="glb"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath>`,
  body:`<rect width="1280" height="720" fill="url(#bg)"/>${stars(120)}<circle cx="${cx}" cy="${cy}" r="${r+12}" fill="#5DB4FF" opacity=".6" filter="url(#G)"/>${L.map(([q,c],i)=>`<circle cx="${cx}" cy="${cy}" r="${q}" fill="${c}" ${i==0?`stroke="${INK}" stroke-width="12"`:''}/>`).join('')}
  <g fill="none" stroke="#3FC46B" stroke-width="22" stroke-linecap="butt">${[[-150,-112],[-60,-20],[25,70],[128,165],[190,205]].map(([a,b])=>{const P=t=>`${cx+(r-10)*Math.cos(t*Math.PI/180)} ${cy+(r-10)*Math.sin(t*Math.PI/180)}`;return `<path d="M${P(a)} A${r-10} ${r-10} 0 0 1 ${P(b)}"/>`}).join('')}</g>
  <circle cx="${cx}" cy="${cy}" r="170" fill="url(#core)"/>
  <rect x="${cx-88}" y="-20" width="176" height="780" fill="url(#tun)" clip-path="url(#glb)"/><path d="M${cx-88} 58 L${cx-88} 686 M${cx+88} 58 L${cx+88} 686" stroke="${INK}" stroke-width="12"/>
  <path d="M${cx} 560 L${cx} 640 M${cx-34} 612 L${cx} 650 L${cx+34} 612" fill="none" stroke="#fff" stroke-width="20"/>
  ${limbs(`M${cx} 270 L${cx} 420 M${cx} 330 L${cx-120} 250 L${cx-170} 120 M${cx} 330 L${cx+120} 250 L${cx+170} 120 M${cx} 420 L${cx-46} 530 M${cx} 420 L${cx+46} 530`,40)}${head(cx,236,122,faces.scared(0,22))}${drop(cx-150,330,1.1,20)}${drop(cx+152,336,1.1,-20)}
  ${text('38',44,330,300,'#FFD91A',{sw:.14})}${text('MINUTES',46,470,104,'#fff')}`}},
};
(async()=>{const want=process.argv.slice(2),b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1.5}),files=[];
for(const k of Object.keys(V)){const f=path.join(__dirname,k+'.png');files.push(f);if(want.length&&!want.includes(k))continue;const {defs,body}=V[k]();
await p.setContent(`<style>@font-face{font-family:M;src:url(data:font/woff2;base64,${font})}body{margin:0}svg{display:block;font-family:M}</style><svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720" stroke-linecap="round" stroke-linejoin="round"><defs><linearGradient id="volt" gradientUnits="userSpaceOnUse" x1="0" y1="-230" x2="0" y2="150"><stop offset="0" stop-color="#FFF27A"/><stop offset="1" stop-color="#FFC400"/></linearGradient><filter id="G" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="26"/></filter>${defs}</defs><g fill="none">${body}</g></svg>`);
await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:f})}
// preview sheet: phone size, with the video-length badge that YouTube draws
if(process.env.PREVIEW){await p.setViewportSize({width:1100,height:480});await p.setContent(`<style>body{margin:0;background:#0f0f0f;display:flex;flex-wrap:wrap;align-items:flex-start;gap:16px;padding:16px}div{position:relative}img{width:336px;border-radius:10px;display:block}b{position:absolute;right:6px;bottom:6px;background:#000c;color:#fff;font:600 12px Arial;padding:2px 5px;border-radius:4px}</style>${files.map(f=>`<div><img src="data:image/png;base64,${fs.readFileSync(f).toString('base64')}"><b>5:18</b></div>`).join('')}`);await p.screenshot({path:process.env.PREVIEW})}
await b.close()})();
