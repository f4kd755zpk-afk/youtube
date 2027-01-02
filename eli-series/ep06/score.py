# Music (run inside audio.py)
frq=lambda i,q:A(i)+(B(i)-A(i))*q
TI=B('o11')+.25;MU=B('h4')+.15
def S(a,b,*r):
    if b-a>.6:sec(a,b,*r)
# from line a to the end of line b
def M(a,b,*r,e=.25):S(A(a)-.12,B(b)+e,*r)
up=[F,C,G,Am];mi=[Am,F,C,G];dk=[Dm,Am,F,E]
M('o1','o2',[Am,F,Dm,E],112,'train',1.1);M('o3','o4',[C,G],104,'pizz',.9);M('o5','o5',[Dm,Am,Dm,E],84,'dark',1.1);M('o6','o7',[C,F],96,'pizz',.8);M('o8','o8',[Am,E],140,'chase',1.05);M('o9','o10',dk,64,'dark',1.2);S(A('o11')-.1,TI-.1,mi,120,'train',1.1);S(TI,A('a1')-.25,[F,G],132,'bright',1.3)
M('a1','a1',[C,Am],96,'pizz',.85);M('a2','a4',[C,F],100,'pizz',.75);M('a5','a7',dk,60,'low',1.15);M('a8','a8',[Am,F,Dm,E],60,'keys',1.05);M('a9','a12',dk,84,'dark',1.05);M('a13','a13',up,104,'train',1.1);M('a14','a15',up,72,'warm',1.25,e=.4)
M('b1','b3',[C,F,G,C],108,'pizz',.9);M('b4','b5',[C,G],96,'pizz',.75);M('b6','b8',[C,F,G,C],124,'pizz',.95);M('b9','b10',[Dm,E],70,'low',1.05);M('b11','b12',dk,84,'dark',1.05);M('b13','b15',dk,60,'keys',1.05);M('b16','b17',up,68,'warm',1.2,e=.45)
M('c1','c3',mi,100,'train',.95);M('c4','c7',[F,C,G,C],76,'warm',1.05);M('c8','c8',dk,72,'keys',1.0);M('c9','c11',[C,F,G,C],112,'pizz',.95);M('c12','c16',[Am,F,C,G],108,'pizz',.9);M('c16a','c16c',[C,G],112,'pizz',.8);M('c17','c18',[C,F],92,'pizz',.65);M('c19','c20',[F,G],104,'train',1.05);M('c21','c21',up,128,'bright',1.3,e=.35)
M('d1','d2',up,116,'bright',1.05);M('d2a','d2f',up,76,'warm',1.15);M('d2g','d2g',dk,60,'keys',1.15);M('d3','d4',dk,66,'low',1.0);M('d5','d6',[C,F],96,'pizz',.75);M('d7','d8',mi,116,'train',1.1);M('d9','d9',[C,G],108,'pizz',.85);M('d10','d15',[F,C,Am,G],66,'keys',1.1,e=.5)
M('e1','e2',dk,76,'dark',1.1);M('e3','e3',[Dm,Am,Dm,E],92,'dark',1.15);M('e3a','e3b',dk,64,'low',1.15);M('e3c','e3e',[C,F],100,'pizz',.7);S(A('e3f')-.1,frq('e3f',.42),[C,G],112,'pizz',.9);S(frq('e3f',.42),B('e3f')+.3,[Dm,E],60,'dark',1.2);M('e4','e6',dk,72,'dark',1.1);M('e7','e9',[Dm,Am,Dm,E],84,'dark',1.1);M('e10','e11',dk,58,'low',1.2,e=.5)
M('f1','f2',mi,84,'warm',1);M('f3','f6',[C,F,Dm,E],88,'pizz',.75);M('f7','f10',up,62,'keys',1.15);M('f11','f11',[Dm,E],66,'dark',1.2,e=.3)
M('g1','g2',mi,112,'train',1.1);M('g2a','g2c',[C,F],88,'pizz',.6);M('g3','g3a',dk,62,'low',1.1);M('g4','g5',[Am,F,C,E],96,'train',1);M('g6','g8',dk,72,'dark',1.1);S(A('g9')-.1,frq('g9',.72),[Dm],60,'low',1.1);M('g11','g11',[Dm,E],60,'dark',1.15);S(A('g12')-.1,A('g14')-.1,[Am,E],160,'chase',1.35);M('g15','g16',[Am,F,C,E],108,'train',1.2);M('g17','g18',[F,G],112,'train',1.25);M('g19','g20',[F,C],60,'keys',1.0);M('g21','g21',up,76,'warm',1.35);S(A('g22')-.1,A('g24')-.1,mi,150,'chase',1.15);M('g24','g25',[F,C],128,'bright',1.35,e=.3)
M('h1','h1',[Dm,Am,F,C],66,'warm',1);M('h3','h3',[Dm],60,'low',.7)
# Bo at the piano: a small tune, played only on the piano
_x=open('../ep02/sfx.py').read();_x=_x[_x.index('def pno'):];exec(_x[:_x.index('\ndef ',5)])
_t=MU;_bt=.42
for _i,(_n,_l) in enumerate([(69,1),(72,1),(76,2),(74,1),(72,1),(69,2),(67,1),(69,1),(72,2),(71,1),(69,1),(69,2.6)]):
    add(m,_t,pno(_n,2.2),1.5)
    if _l>=2 or _i%3==0:
        for _k in((45,52,57),(41,48,57),(48,55,60),(45,52,57))[min(3,_i//3)]:add(m,_t,pno(_k,2.6),.7)
    _t+=_l*_bt
M('h6','h6',up,70,'keys',1.05);M('h7','h7',[C],70,'keys',.9);M('h8','h8',up,118,'bright',1.15);M('h9','h9',up,80,'warm',1.35);M('h10','h13',[Dm,Am,Dm,E],60,'dark',1.15);M('h14','h14',dk,66,'dark',1.25);M('h15','h15',[F,C,Dm,E],62,'keys',1.1);M('h16','h16',dk,72,'dark',1.3);M('h17','h18',[Dm,Am,Dm,E],60,'dark',1.35,e=.5);S(A('n1')-.25,D['total'],mi,126,'bright',1.15)
