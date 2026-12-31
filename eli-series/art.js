// Draws Eli's character sheet and the episode 1 cover. Run: node eli-series/art.js
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const font=fs.readFileSync(path.join(__dirname,'../node_modules/@fontsource/montserrat/files/montserrat-latin-900-normal.woff2')).toString('base64');
const INK='#17101f',SKIN='#f2b27e',SHADE='#d98d5b',HAIR='#c8432b',HAIRL='#ec6b3d',BLUE='#2f6fd0',BLUED='#1f4c9a';
const st=(w=9)=>`stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const HAIRP='M-118,-20 C-150,-70 -128,-120 -104,-128 C-112,-160 -84,-178 -62,-166 C-58,-214 -10,-232 22,-236 C8,-214 16,-204 28,-200 C52,-222 84,-216 104,-200 C86,-192 84,-180 90,-168 C126,-164 140,-128 126,-102 C146,-80 136,-40 118,-18 C112,-50 98,-66 82,-76 C60,-60 40,-62 24,-80 C0,-56 -30,-56 -46,-78 C-66,-60 -104,-60 -118,-20Z';
function head(mood){
 const worry=mood==='worry';
 const eye=(x,s)=>`<ellipse cx="${x}" cy="2" rx="${worry?37:34}" ry="${worry?43:30}" fill="#fff" ${st(7)}/>
  <circle cx="${x+(worry?5:7)}" cy="${worry?6:5}" r="${worry?11:15}" fill="${INK}"/><circle cx="${x+(worry?9:12)}" cy="${worry?1:-1}" r="4.5" fill="#fff"/>
  ${worry?'':`<path d="M${x-36},-6 Q${x},-24 ${x+36},-6 L${x+36},-34 L${x-36},-34Z" fill="${SKIN}"/><path d="M${x-36},-6 Q${x},-20 ${x+36},-6" fill="none" ${st(7)}/>`}`;
 return `<g>
 <ellipse cx="-122" cy="16" rx="27" ry="34" fill="${SKIN}" ${st()}/><ellipse cx="122" cy="16" rx="27" ry="34" fill="${SKIN}" ${st()}/>
 <path d="M-128,12 q12,-6 12,14 M128,12 q-12,-6 -12,14" fill="none" stroke="${SHADE}" stroke-width="7" stroke-linecap="round"/>
 <path d="M-116,-40 C-120,60 -84,124 0,126 C84,124 120,60 116,-40 C100,-130 -100,-130 -116,-40Z" fill="${SKIN}" ${st()}/>
 <path d="M112,0 C108,70 76,116 14,121 C60,100 84,60 88,0Z" fill="${SHADE}" opacity=".55"/>
 ${eye(-46)}${eye(46)}
 <path d="M-9,40 Q8,56 20,40" fill="none" ${st(7)}/>
 <g transform="translate(4,32) rotate(-8)"><rect x="-30" y="-10" width="60" height="20" rx="9" fill="#fff3dc" ${st(5)}/><rect x="-9" y="-7" width="18" height="14" fill="#f0c9a0"/></g>
 ${worry?`<path d="M-44,88 Q-34,66 0,68 Q36,66 44,88 Q30,102 0,100 Q-32,102 -44,88Z" fill="#fff" ${st(7)}/><path d="M-22,70 V100 M0,68 V100 M22,70 V100 M-42,86 H42" ${st(4)}/>`
 :`<path d="M-30,80 Q14,104 54,68" fill="none" ${st(9)}/><path d="M50,62 q10,4 8,14" fill="none" ${st(7)}/>`}
 <g fill="${SHADE}"><circle cx="-80" cy="52" r="5"/><circle cx="-66" cy="62" r="5"/><circle cx="-88" cy="68" r="4"/><circle cx="72" cy="54" r="5"/><circle cx="86" cy="64" r="5"/></g>
 <path d="${HAIRP}" fill="${HAIR}" ${st()}/><path d="M-84,-118 C-70,-150 -40,-150 -26,-190 M14,-130 C20,-164 44,-176 66,-184 M94,-120 C104,-130 104,-142 98,-148" fill="none" stroke="${HAIRL}" stroke-width="13" stroke-linecap="round"/>
 <path d="${worry?'M-92,-40 Q-66,-62 -26,-62 M92,-40 Q66,-62 26,-62':'M-88,-46 Q-52,-56 -18,-34 M88,-60 Q54,-66 20,-40'}" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>
 ${worry?`<path d="M150,-70 q22,34 0,42 q-22,-8 0,-42Z M-158,-30 q18,28 0,35 q-18,-7 0,-35Z" fill="#8fe0ff" ${st(6)}/>`:''}</g>`;
}
// Skinny body in dad's oversized jacket. Origin = chin.
const skinny=(bill)=>`
 <path d="M-30,-20 V60 H30 V-20Z" fill="${SHADE}" ${st()}/>
 <path d="M-62,30 C-126,44 -150,90 -156,170 L-172,420 H172 L156,170 C150,90 126,44 62,30 L0,80Z" fill="${BLUE}" ${st()}/>
 <path d="M-62,30 L0,80 L62,30 L52,420 H-52Z" fill="#f4efe6" ${st()}/><path d="M-34,110 Q0,132 34,110" fill="none" stroke="#c9c0b2" stroke-width="7"/>
 <path d="M-62,30 L-92,110 L-44,190 L-20,70Z M62,30 L92,110 L44,190 L20,70Z" fill="${BLUED}" ${st()}/>
 ${bill?'':`<g transform="translate(98,180)"><rect x="-42" y="-20" width="84" height="40" rx="20" fill="#fff" ${st(6)}/><text y="8" text-anchor="middle" font-size="18" fill="#c8321f">FRANK</text></g>`}
 <path d="M-146,120 C-196,180 -206,260 -166,316 L-86,300 C-108,262 -108,230 -96,200" fill="${BLUE}" ${st()}/>
 ${bill?`<g transform="translate(20,152) rotate(-8)"><rect x="-100" y="-46" width="170" height="84" rx="8" fill="#8ed08a" ${st(8)}/><rect x="-86" y="-32" width="142" height="56" rx="6" fill="none" stroke="#3f8a4a" stroke-width="5"/><text x="-15" y="14" text-anchor="middle" font-size="44" fill="#1f5c30">$12</text></g>
 <path transform="translate(38,-108)" d="M-176,300 C-176,260 -140,238 -110,246 C-90,252 -92,272 -110,274 C-92,276 -90,296 -108,298 C-94,302 -96,320 -114,320 C-130,342 -172,340 -176,300Z" fill="${SKIN}" ${st()}/>`:''}
 `;
const strong=()=>`
 <path d="M-58,-34 C-60,20 -90,36 -120,46 L0,130 L120,46 C90,36 60,20 58,-34Z" fill="${SHADE}" ${st()}/>
 <path d="M-110,34 C-190,40 -222,90 -214,150 L-150,420 H150 L214,150 C222,90 190,40 110,34 L0,84Z" fill="#f4efe6" ${st()}/>
 <path d="M-128,176 Q-60,216 -4,172 Q60,216 128,176 M0,96 V176" fill="none" stroke="#b9ae9d" stroke-width="9" stroke-linecap="round"/>
 <path d="M-40,250 Q0,264 40,250 M-38,310 Q0,324 38,310 M0,230 V400" fill="none" stroke="#cfc5b6" stroke-width="7" stroke-linecap="round"/>
 <path d="M-110,34 C-216,34 -262,90 -262,170 C-290,230 -276,300 -250,350 L-150,420 L-118,420 L-134,240 C-166,180 -120,90 -70,56Z M110,34 C216,34 262,90 262,170 C290,230 276,300 250,350 L150,420 L118,420 L134,240 C166,180 120,90 70,56Z" fill="${BLUE}" ${st()}/>
 <path d="M-248,190 C-214,220 -178,214 -160,186 M248,190 C214,220 178,214 160,186 M-226,86 C-200,66 -178,64 -160,70 M226,86 C200,66 178,64 160,70" fill="none" stroke="${BLUED}" stroke-width="10" stroke-linecap="round"/>
 <path d="M-110,34 L-150,116 L-104,176 L-54,64Z M110,34 L150,116 L104,176 L54,64Z" fill="${BLUED}" ${st()}/>
 <g transform="translate(196,142) scale(.9)"><rect x="-42" y="-20" width="84" height="40" rx="20" fill="#fff" ${st(6)}/><text y="8" text-anchor="middle" font-size="18" fill="#c8321f">FRANK</text></g>`;
const wrap=(w,h,b)=>`<html><style>@font-face{font-family:M;src:url(data:font/woff2;base64,${font})}body{margin:0}text{font-family:M;font-weight:900}</style><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${b}</svg></html>`;
const big=(x,y,s,t,c)=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" stroke="#0d0812" stroke-width="${s*.2}" stroke-linejoin="round" paint-order="stroke" letter-spacing="-3">${t}</text>`;
// Shadow: same hair, giant double-biceps pose
const shadow=`<g transform="translate(905,208)" fill="#1a0f33">
 <g transform="scale(.72)"><ellipse cx="0" cy="10" rx="122" ry="122"/><path d="${HAIRP}"/><ellipse cx="-122" cy="16" rx="27" ry="34"/><ellipse cx="122" cy="16" rx="27" ry="34"/></g>
 <path id="hb" d="M0,40 H70 C118,52 126,34 140,4 C160,-30 196,-30 212,-4 C214,-34 204,-50 194,-62 C176,-84 186,-122 214,-134 C226,-146 244,-146 254,-136 C268,-142 284,-134 288,-122 C304,-116 306,-92 296,-82 C296,-64 284,-52 272,-46 C282,-6 286,50 276,84 C266,124 240,140 214,142 C224,184 200,214 172,226 C172,300 136,370 130,520 H0Z"/><path d="M0,40 H70 C118,52 126,34 140,4 C160,-30 196,-30 212,-4 C214,-34 204,-50 194,-62 C176,-84 186,-122 214,-134 C226,-146 244,-146 254,-136 C268,-142 284,-134 288,-122 C304,-116 306,-92 296,-82 C296,-64 284,-52 272,-46 C282,-6 286,50 276,84 C266,124 240,140 214,142 C224,184 200,214 172,226 C172,300 136,370 130,520 H0Z" transform="scale(-1,1)"/></g>`;
let bricks='';for(let r=0;r<13;r++)for(let c=-1;c<11;c++){const x=c*132+(r%2?66:0),y=r*58;bricks+=`<rect x="${x+3}" y="${y+3}" width="126" height="52" rx="5" fill="${['#e8793a','#ee8745','#e27034'][(r*7+c*5+20)%3]}"/>`}
const cover=wrap(1280,720,`<defs><radialGradient id="l" cx=".62" cy=".42" r=".75"><stop offset="0" stop-color="#ffe08a" stop-opacity=".85"/><stop offset=".45" stop-color="#ff9a3d" stop-opacity=".25"/><stop offset="1" stop-color="#1b0b3c" stop-opacity=".88"/></radialGradient></defs>
 <rect width="1280" height="720" fill="#a8481f"/>${bricks}<rect width="1280" height="720" fill="url(#l)"/>${shadow}
 <g transform="translate(318,318) scale(.98)"><g transform="translate(0,112)">${skinny(true)}</g>${head('worry')}</g>
 ${big(622,676,132,'$12 LEFT','#ffe21f')}`);
const sheet=wrap(1280,720,`<rect width="640" height="720" fill="#35507a"/><rect x="640" width="640" height="720" fill="#f0a429"/>
 <g transform="translate(320,340)"><g transform="translate(0,112)">${skinny(false)}</g>${head('worry')}</g>
 <g transform="translate(960,340)"><g transform="translate(0,112)">${strong()}</g>${head('cool')}</g>
 ${big(30,700,60,'DAY 1','#fff')}${big(670,700,60,'DAY 365','#ffe21f')}`);
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:720}});
 for(const [n,h] of [['cover-ep01',cover],['eli-day1-day365',sheet]]){await p.setContent(h);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(__dirname,n+'.png')})}
 await b.close()})();
