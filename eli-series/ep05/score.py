# Music (run inside audio.py)
frq=lambda i,q:A(i)+(B(i)-A(i))*q
TI=B('o12')+.3;HT=B('h10')+.25
def S(a,b,*r):
    if b-a>.6:sec(a,b,*r)
# from line a to the end of line b
def M(a,b,*r,e=.25):S(A(a)-.12,B(b)+e,*r)
up=[F,C,G,Am];mi=[Am,F,C,G];dk=[Dm,Am,F,E]
M('o1','o2',[Am,F],104,'pizz',.9);M('o3','o5',[Am,E],150,'chase',1.1);M('o6','o8',dk,88,'dark',1.1);M('o9','o10',[Dm,Am,Dm,E],72,'dark',1.1);S(A('o11')-.1,A('o12')-.1,mi,124,'train',1.15);M('o12','o12',[C,G],96,'pizz',.8,e=.05);S(TI,A('a1')-.25,[Am,F],132,'bright',1.3)
M('a1','a2',[Am,F],56,'low',1);M('a3','a6',dk,60,'low',1.15);M('a7','a8',[Am,F,Dm,E],58,'keys',1.1);M('a9','a10',dk,80,'dark',1.05);M('a11','a13',[Dm,Am,F,E],60,'keys',1.05,e=.6)
M('b1','b1',[Am,F],96,'pizz',.8);M('b2','b2',[C,F,G,C],108,'pizz',.9);M('b3','b7',[Dm,Am,Dm,E],72,'dark',1.05);M('b8','b8',dk,88,'dark',1.15);M('b9','b10',[Dm,E],64,'low',1.15);M('b11','b13',[C,F],92,'pizz',.7);M('b14','b14',[Am,F],110,'train',1,e=.1);M('b15','b17',dk,60,'low',1.1);M('b18','b18',up,70,'warm',1.2,e=.5)
M('c1','c2',mi,104,'train',.95);M('c3','c4',[C,F,G,C],88,'pizz',.75);M('c5','c6',dk,60,'keys',1.05);M('c7','c9',[C,F,G,C],108,'pizz',.9)
M('d1','d3',[C,Am,F,G],104,'pizz',.85);M('d4','d5',mi,80,'keys',1.1);M('d6','d6c',[C,F,G,C],112,'pizz',.9);M('d7','d8',[F,C,G,C],84,'warm',1);M('d9','d9',up,92,'warm',1.2);M('d10','d10',up,66,'keys',1.05);M('d11','d11',[C,G],124,'bright',1.15,e=.4)
M('e1','e2',[Dm,E],70,'dark',1.1);M('e3','e6',[Am,F],112,'pizz',.85);M('e7','e7',dk,100,'train',1.05);M('e8','e12',[Dm,Am,F,E],60,'low',1.05);M('e13','e15',[C,F],92,'pizz',.6);M('e16','e17',[F,C,Dm,E],60,'keys',1.1);M('e18','e18',dk,84,'dark',1.1);M('e19','e19',[Am,F,C,E],146,'chase',1.15);M('e20','e21',[C,F],96,'pizz',.7);M('e22','e22',[Dm,Am,Dm,E],68,'dark',1.15)
M('f1','f2',dk,76,'dark',1);M('f3','f4',up,66,'keys',1.05);M('f5','f6',[C,F],92,'pizz',.7);M('f7','f7',[F,C,G,Am],96,'warm',1.1);M('f8','f9',dk,58,'low',1.2)
M('g1','g1',dk,92,'dark',1.05);M('g2','g4',[C,F,G,C],104,'pizz',.85);M('g5','g9',[Am,E],80,'dark',1);M('g10','g11',dk,58,'low',1.15);M('g12','g12',[Dm,E],70,'dark',1.2)
M('h1','h1',mi,96,'pizz',.9);M('h2','h2',mi,112,'train',1.15);M('h3','h5',[C,F],84,'pizz',.6);M('h6','h7',dk,72,'dark',1.15);S(A('h8')-.1,A('h9')-.1,[Am,E],160,'chase',1.3);M('h9','h9',dk,66,'low',1.15);M('h10','h10',[Dm],56,'low',1.2,e=.1)
M('i1','i4',[Am,F,Dm,E],60,'low',1.05);M('i5','i7',[Dm,Am,Dm,E],68,'dark',1.15);S(A('i8')-.1,A('i9')-.1,[Am,F],120,'train',1.1);M('i9','i11',[C,F,G,C],108,'pizz',.95);M('i12','i12',[Dm,E],76,'dark',1);M('i13','i14',up,104,'train',1.15);M('i15','i17',[F,G],124,'bright',1.3,e=.1);M('i18','i18',mi,124,'bright',1.25);S(A('i19a')-.1,frq('i19a',.66),[Am,E],140,'chase',1.15);S(frq('i19a',.68),B('i19b')+.2,up,88,'warm',1.25);M('i19','i19',up,118,'bright',1.35);M('i20','i20',[C,G],92,'pizz',.8)
M('j1','j1',up,80,'warm',1.15);M('j2','j3',[Dm,Am,Dm,E],66,'dark',1.2,e=.5)
M('k1','k4',[Am,F],60,'keys',.95);M('k5','k6',dk,58,'low',1.15);S(A('k7')-.1,B('k9')+.3,[Am,F,C,E],148,'chase',1.15)
M('l1','l3',dk,62,'keys',1.05);M('l4','l4',dk,58,'low',1.15);M('l5','l6',up,70,'warm',1.15);M('l7','l7',[Dm,Am,F,E],60,'low',1.2);M('l8','l9',up,66,'warm',1.3,e=.7)
M('m1','m1',[C,F],96,'pizz',.8);M('m2','m6',[C,Am,F,G],92,'pizz',.75);M('m7','m10',[Dm,Am,Dm,E],66,'dark',1.25,e=.5);S(A('n1')-.25,D['total'],mi,126,'bright',1.15)
