# Music (run inside audio.py)
frq=lambda i,q:A(i)+(B(i)-A(i))*q
TI=B('o9')+.25
def S(a,b,*r):
    if b-a>.6:sec(a,b,*r)
# from line a to the end of line b
def M(a,b,*r,e=.25):S(A(a)-.12,B(b)+e,*r)
up=[F,C,G,Am];mi=[Am,F,C,G];dk=[Dm,Am,F,E]
M('o1','o1',dk,84,'dark',1.1);M('o2','o3',[C,G],96,'pizz',.75);M('o4','o4',[C,F],104,'pizz',.9);M('o5','o5',dk,72,'dark',1.1);M('o6','o7',[F,C,Am,E],62,'keys',1.15);S(A('o8')-.1,frq('o8',.62),[Am,F],120,'train',1.1);S(frq('o8',.62),B('o8')+.25,[Dm,E],66,'dark',1.1);M('o9','o9',dk,64,'low',1.1);S(TI,A('a1')-.25,[F,G],132,'bright',1.3)
M('a1','a1',[Dm,Am,F,E],76,'dark',1.05);M('a2','a4',[C,F],100,'pizz',.75);M('a5','a6',[Am,E],108,'pizz',.9);M('a7','a8',up,74,'warm',1.2);M('a9','a11',[C,F,G,C],96,'pizz',.85);M('a12','a13',[Dm,E],76,'dark',.95);M('a14','a15',[C,G],92,'pizz',.6);M('a16','a18',[Am,F,Dm,E],84,'dark',.95);M('a19','a20',dk,58,'low',1.15,e=.45)
M('b1','b1',dk,62,'dark',1.2,e=.45);S(A('b2')-.1,frq('b2',.82),up,116,'bright',1.0);S(frq('b2',.82),B('b2')+.25,[Dm,E],60,'low',1);M('b3','b3',[C,F,G,C],112,'pizz',.85);M('b4','b7',[Am,F,C,G],66,'keys',1.1);M('b8','b9',mi,120,'train',1.2);M('b10','b10',up,72,'warm',1.25);M('b11','b12',dk,58,'low',1.1,e=.4);M('b12a','b12d',[Am,F,Dm,E],60,'keys',1.05);M('b12e','b12e',dk,56,'low',1.05,e=.4);M('b13','b13',up,118,'bright',1.15);M('b14','b15',[F,C,G,C],92,'pizz',.9,e=.4)
M('c1','c2',dk,74,'dark',1.1);M('c3','c3',mi,108,'train',1.05);M('c4','c5',[C,F],96,'pizz',.75);M('c6','c9',dk,62,'low',1.15,e=.4);M('c10','c11',[C,F,G,C],104,'pizz',.85);S(A('c12')-.1,frq('c12',.76),[Dm,Am,Dm,E],84,'dark',1.2);S(frq('c12',.76),B('c12')+.4,[Dm,E],60,'low',1.2)
M('d1','d1',[C,G],96,'pizz',.8);M('d2','d6',dk,70,'dark',1.0);M('d7','d8',[Am,F,Dm,E],56,'keys',1.2,e=.5);M('d9','d10',dk,56,'low',1.1);M('d11','d13',dk,58,'dark',1.05,e=.5)
M('e1','e1',[Dm,E],60,'low',1.0,e=.05);M('e2','e3',up,126,'bright',1.3);M('e4','e5',[C,F],92,'pizz',.75);M('e6','e7',[Am,F,Dm,E],56,'keys',1.2,e=.4);M('e8','e9',[Dm,Am,Dm,E],72,'dark',1.2,e=.5);M('e10','e11',dk,64,'dark',1.1);S(A('e12')-.1,frq('e12',.2),[Am],156,'chase',1.25);S(frq('e12',.2),B('e12')+.3,dk,56,'low',1.2);M('e13','e14',dk,60,'keys',1.15,e=.5)
M('f1','f6',dk,62,'low',1.0);S(A('f7')-.1,frq('f7',.5),[C,F],88,'pizz',.7);S(frq('f7',.5),B('f8')+.4,[Am,F,C,E],58,'keys',1.15);M('f9','f12',up,74,'warm',1.25,e=.35);M('f13','f14',[C,F,G,C],104,'pizz',.85);M('f15','f17',mi,108,'train',1.05,e=.4)
M('g8','g10',[C,F],84,'pizz',.45);S(frq('g11',.27),B('g11')+.45,[Am,F,C,E],66,'keys',1.0)
S(frq('h1',.8),B('h2')+.45,up,66,'warm',1.6);M('h3','h4',[Am,F,C,E],58,'keys',1.1);M('h5','h7',dk,60,'dark',1.1,e=.5);S(A('h8')-.1,frq('h9',.68),[Dm,Am,Dm,E],72,'dark',1.1);S(frq('h9',.68),B('h10')+.4,[Am,F,C,G],58,'keys',1.2);M('h11','h12',dk,62,'dark',1.05,e=.4);M('h13','h13',[F,C,Am,E],56,'keys',1.2,e=.45);M('h14','h14',mi,62,'low',1.1);M('h15','h16',up,68,'warm',1.4,e=.6);M('h17','h20',up,74,'warm',1.35,e=.5);M('h21','h23',[C,F],88,'pizz',.75);S(A('h24')-.1,frq('h24',.5),[F,G],70,'warm',1.1);S(frq('h24',.5),A('m1')-.15,up,126,'bright',1.3)
M('m1','m1',[C,G],92,'pizz',.7);M('m2','m3',[Am,E],132,'chase',1.05);M('m4','m5',mi,116,'train',1.15);M('m6','m6',dk,62,'low',1.15);M('m7','m7',[F,G],66,'keys',1.1,e=.3);S(A('m8')-.1,frq('m9',.5),[Am,E],150,'chase',1.25);S(frq('m9',.5),B('m10')+.5,up,124,'bright',1.3)
M('i1','i3',[Am,F,C,G],64,'keys',1.05);M('i5','i6',dk,66,'dark',1.1);M('i7','i7',dk,58,'low',1.35,e=.7);M('i8','i9',[Am,F,Dm,E],58,'keys',1.2,e=.4)
M('j1','j1',[Am,F,C,G],66,'warm',1);M('j2','j3',dk,58,'low',1.15);S(A('j6')-.1,B('j7')+1.5,[Dm,E],56,'dark',1.4);S(A('k1')-.25,D['total'],mi,126,'bright',1.15)
