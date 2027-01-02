// Acting layer: gestures, over-the-shoulder and two-shot framings, and the gym mouse (a running background joke)
const D=require('./cast.js'),{INK,P,E,R,L,at,full,hand,C}=D;const {sin,cos,abs,PI,min,max}=Math;
const ez=v=>{v=min(1,max(0,v));return v*v*(3-2*v)},mix=(a,b,v)=>a+(b-a)*v;
const REST=[[-190,330,-165,480],[190,330,165,480]];
const G={ // target pose of both arms in body units: elbow x,y, hand x,y
 stop:[REST[0],[250,300,250,120]],point:[REST[0],[260,290,330,190]],palm:[REST[0],[240,340,270,235]],shrug:[[-260,310,-290,190],[260,310,290,190]],
 count:[REST[0],[235,330,215,150]],chest:[REST[0],[225,350,40,265]],cross:[[-230,340,70,300],[230,350,-70,335]],fists:[[-230,350,-120,270],[230,350,120,270]],chin:[[-230,350,60,330],[210,350,50,165]],door:[REST[0],[270,250,400,170]]};
// framing (ots = over the listener's shoulder, two = both people), listener, gesture, punch-in time after the line starts
const M={k4:{f:'ots',w:'dad'},k16:{f:'ots',w:'eli',g:'point'},k17:{g:'shrug',nh:2},f13:{f:'ots',w:'eli',g:'palm'},f14:{f:'ots',w:'cust',g:'shrug'},f15:{g:'chest'},
 g6:{f:'two',w:'eli',g:'stop'},g7:{f:'ots',w:'walt',g:'point'},g8:{g:'door'},g11:{g:'fists'},g14:{f:'two',w:'eli',g:'palm'},g16:{f:'ots',w:'walt',g:'chest'},g17:{p:.0},g19:{g:'palm'},g22:{p:.9},g23:{f:'ots',w:'walt',g:'chest'},g24:{f:'ots',w:'eli',g:'palm'},g25:{g:'count',p:1.9},
 h2:{g:'count'},h3:{g:'palm'},h4:{f:'ots',w:'walt',g:'shrug'},h5:{g:'point',p:.9},h9:{f:'two',w:'eli',g:'chest'},h10:{f:'ots',w:'walt',g:'fists'},h13:{p:1.6},h14:{f:'ots',w:'walt'},
 a7:{g:'palm'},a13:{g:'shrug'},b9:{f:'ots',w:'eli',g:'palm'},b10:{g:'shrug'},b16:{f:'ots',w:'eli',g:'point',p:1.1},c12:{g:'chin'},
 e4:{f:'ots',w:'eli',g:'palm'},e5:{f:'ots',w:'dad',g:'shrug'},e6:{p:.0},e7:{g:'palm'},e13:{f:'ots',w:'eli',g:'count'},e14:{f:'ots',w:'dad'},
 p4:{g:'stop'},p5:{f:'two',w:'walt',g:'cross'},p6:{f:'ots',w:'eli',g:'palm'},p7:{g:'cross'},q7:{g:'chest'},q13:{g:'count'},z14:{g:'point',p:.0}};
function arms(g,t,a,b,beat){const q=G[g];if(!q)return REST;const v=ez((t-a+.15)/.28)*(1-ez((t-b-.25)/.4));return q.map((p,i)=>REST[i].map((r,k)=>mix(r,p[k],v)+(p!==REST[i]&&k>1&&g!=='cross'?(k===3?-1:.4)*(beat*26+sin(t*5.2+i)*7)*v:0)))}
function figure(k,px,py,s,o,g,t,a,b,nh){full(k,px,py+606*s,s,{...o,arms:arms(g,t,a,b,o.open||0),noHand:nh,aw:C[k].body?90:['big','iron','rip','vu','gray'].includes(o.body)?72:62})}
const hairOf={mom:'#5e2420',mov1:'#9a968e',mov2:'#9a968e',gus:'#9a968e',junie:'#8f3a22',walt:'#5c2230',eli:'#7d2c2c',dad:'#66302f',cust:'#91733a',voss:'#1f2033',fore:'#8d7020',nico:'#1c1220',ruth:'#a5a2b2',bo:'#15101a',bell:'#aaa49e'},coat={mom:'#1f6f68',mov1:'#9f9a90',mov2:'#9f9a90',gus:'#9f9a90',junie:'#a8798a',walt:'#565b72',eli:'#214680',dad:'#552236',cust:'#9c5078',voss:'#9d9584',fore:'#9b5a2c',nico:'#a3421c',ruth:'#a3421c',bo:'#a3421c',bell:'#5e2038'},skinB={mom:'#96705f',mov1:'#96705f',mov2:'#6b4733',gus:'#90694c',junie:'#a07a60',walt:'#573a37',eli:'#96705f',dad:'#8d6655',cust:'#987b6e',voss:'#967c70',fore:'#8a6650',nico:'#8f6743',ruth:'#9c7c64',bo:'#5c3c28',bell:'#573a37'};
function backOf(k,side,t,body){const px=side<0?250:1670,b=sin(t*1.7+1)*7;at(px,820+b,2.25,side*-.05,()=>{const sh='M-60,40 C-200,60 -250,140 -260,420 H260 C250,140 200,60 60,40Z';
  P(sh,({tee:'#908670',vu:'#b9b4a8',gray:'#79809a'})[body]||coat[k]||'#8a8678',10);R(-46,-10,92,90,20,skinB[k],9);for(const s of[-1,1])E(s*118,-10,24,32,skinB[k]);
  P('M-116,-40 C-126,60 -90,96 0,98 C90,96 126,60 116,-40 C104,-170 -104,-170 -116,-40Z',k==='walt'?skinB[k]:hairOf[k],10);
  if(k==='eli')P('M-112,-60 C-150,-110 -110,-180 -62,-166 C-58,-214 -10,-232 22,-236 C8,-214 16,-204 28,-200 C52,-222 84,-216 104,-200 C86,-192 140,-150 112,-60Z',hairOf.eli,10),P('M-110,-44 C-120,56 -88,90 0,92 C88,90 120,56 110,-44 C100,-150 -100,-150 -110,-44Z',hairOf.eli,0),L([[-62,-120],[-50,-170],[-20,-190]],11,'#a03f35',0),L([[30,-110],[46,-150],[74,-168]],11,'#a03f35',0);
  if(k==='walt'){P('M-124,-30 C-134,-200 134,-200 124,-30Z',hairOf.walt,10);R(-134,-60,268,56,22,'#451a26',9)}
  if(k==='cust')for(const [a,c] of[[-80,-90],[0,-120],[80,-90],[-50,-20],[50,-20]])R(a-34,c-26,68,52,18,'#9c5078',8);
  if(!['tee','vu','gray'].includes(body)&&k==='eli')P('M-90,46 L0,96 L90,46',0,16,'#16305f');})}
// small mouse, feet at 0,0
function mouse(mode,t){const lift=mode==='lift'?(1-cos(t*3))/2:0,b=mode==='cheer'?-abs(sin(t*9))*22:0;at(0,b,1,0,()=>{L([[34,-14],[80,0],[104,-34+sin(t*3)*8]],7,'#e79aa6',4);
  E(0,-34,36,38,'#a7a3b8',7);E(0,-26,20,24,'#d9d6e4',0);for(const s of[-1,1]){E(s*16,-2,16,8,'#e79aa6',5);E(s*32,-98,21,22,'#a7a3b8',7);E(s*32,-98,11,12,'#e79aa6',0)}
  E(0,-78,35,30,'#a7a3b8',7);const bl=(t%2.9)<.1;for(const s of[-1,1])bl?L([[s*13-6,-80],[s*13+6,-80]],4,INK,0):E(s*13,-81,5.5,mode==='shock'?9:7,INK,0);E(0,-68,6,5,'#e34b5f',3);R(-34,-103,68,12,5,'#c8321f',5);
  const hy=mode==='lift'?mix(-36,-136,lift):mode==='cheer'?-116:mode==='shock'?-62:-36;for(const s of[-1,1]){L([[s*28,-46],[s*46,(hy-46)/2],[s*(mode==='shock'?20:36),hy]],9,'#a7a3b8',4)}
  if(mode==='lift'){L([[-74,hy],[74,hy]],6,'#e8c98a',4);for(const s of[-1,1])E(s*74,hy,10,17,'#c8321f',5)}})}
module.exports={hairOf,coat,M,G,figure,backOf,mouse,REST};
