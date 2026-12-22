import sys,os,math,random,time
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from kit import *
TAU=2*math.pi
def hotcup(k=1,top='t_heart',at=(0,0),fill=.93):
    H=1.32;r0,r1=.40,.575
    o=[lathe('cup',[(r0-.02,.0),(r0,.02)]+[(r0+(r1-r0)*t,H*t) for t in(.04,.3,.6,.99)],mat('paper','#f6ecdc',.42,img='cup',coat=.15),uv=True),
       lathe('in',[(r0-.03,.03),(r1-.02,H)],mat('inner','#fbf6ec',.5)),
       lathe('rim',[(r1-.005+.024*math.cos(a),H+.024*math.sin(a)) for a in[i/12*TAU for i in range(13)]],mat('rim','#fdf9f1',.35,coat=.3))]
    z=H*fill;R=r0+(r1-r0)*fill-.022
    o.append(disc('liq',R,z,mat('liq','#ffffff',.22,img=top,coat=.6,bump=(26,.05,.02))))
    e=parent(o);e.scale=(k,)*3;e.location=(at[0],at[1],0);return e
def iced(ramp,stream='#2a120a',cereal=False,H=1.5,fill=.86,seed=3):
    """يُرجع دالة زمن: صبّ، ارتفاع المستوى، دوامة، قطرات تنزلق"""
    random.seed(seed);r0,r1=.385,.565;R=lambda z:r0+(r1-r0)*z/H;TOP=H*fill
    pet=mat('pet','#ffffff',.03,trans=1,thin=True)
    lathe('pet',[(0,.0),(r0-.03,0),(r0,.03)]+[(R(z),z) for z in(.3,.8,1.2,H)],pet);lathe('lip',[(r1+.02*math.cos(a),H+.02*math.sin(a)) for a in[i/12*TAU for i in range(13)]],mat('lip','#ffffff',.1,coat=1,trans=.5))
    mx=mat('mix','#000000',.1,ramp=ramp,coat=.6);st=[]
    ice=mat('ice','#f7fcff',.05,trans=1,ior=1.25,bump=(5,.3,.04));cubes=[]
    for k in range(9):
        a=k/6*TAU+random.random()*.5;q=0 if k==6 else .26 if k<6 else .3
        c=rbox('ice',(.25,.25,.23),(0,0,0),ice,.05,(random.random()*.9,random.random()*.9,random.random()*3));cubes.append((c,q,a,random.random()*.05+(.07 if k==6 else 0)-(.20 if k>6 else 0)))
    ces=[]
    if cereal:
        cm=mat('ce','#d08430',.7,bump=(60,.4,.01))
        for _ in range(18):
            a=random.random()*TAU;q=random.random()**.5*.43;bpy.ops.mesh.primitive_torus_add(major_radius=.055,minor_radius=.024,rotation=(random.random()*.8,random.random()*.8,0));c=bpy.context.object;smooth(c);c.data.materials.append(cm);ces.append((c,q,a,.07+random.random()*.08))
    A=.72;n=30;v=[]
    for h in(.40,.94):
        for k in range(n+1):
            a=-A+2*A*k/n;v.append(((R(h)+.006)*math.sin(a),-(R(h)+.006)*math.cos(a),h))
    smooth(mesh('label',v,[(k,k+1,n+2+k,n+1+k) for k in range(n)],mat('lab','#fbf3e7',.4,img='label',coat=.2),lambda p,vi,me:((vi%(n+1))/n,float(vi>n))))
    s=lathe('straw',[(.034,0),(.034,1.15)],mat('straw','#6cc3aa',.25,coat=.5));s.location=(.17,.12,.95);s.rotation_euler=(math.radians(-9),math.radians(13),0)
    dm=mat('drop','#ffffff',.0,trans=1,ior=1.33);drops(R,H,dm,seed,label=(.40,.94,A))
    run=[]
    for k in range(9):
        a=random.choice([-1,1])*random.uniform(A+.1,1.35) if k<6 else random.uniform(-.6,.6)
        z0=random.uniform(.9,1.35) if k<6 else .36;bpy.ops.mesh.primitive_uv_sphere_add(radius=1,segments=16,ring_count=10);o=smooth(bpy.context.object);o.data.materials.append(dm);run.append((o,a-math.pi/2,z0,random.uniform(.35,.75) if k<6 else .3,random.uniform(0,.45),random.uniform(.017,.026)))
    sm=meta('st',mat('stm',stream,.08,coat=1),.02);sw=mx.node_tree.nodes['swirl']
    ease=lambda u:u*u*(3-2*u)
    def at(t):
        g=ease(min(1,max(0,(t-.05)/.6)));zf=TOP*(.42+.58*g)
        for o in st:bpy.data.objects.remove(o)
        st[:]=[lathe('liquid',[(0,.045),(r0-.05,.045),(R(.09)-.014,.09)]+[(R(z)-.012,z) for z in[.09+(zf-.12)*q for q in(.25,.5,.75,1)]]+[(R(zf)-.03,zf),(0,zf)],mx)]
        sw.inputs['W'].default_value=t*2.6;sw.inputs['Distortion'].default_value=2.4-1.2*t
        for c,q,a,h in cubes+ces:
            k=R(zf)/R(TOP);b=.015*math.sin(t*14+a*3)*(1-t);c.location=(q*k*math.cos(a+t*.5),q*k*math.sin(a+t*.5),zf+.015+h+b)
        for o,a,z0,L,d,s_ in run:
            u=min(1,max(0,(t-d)/(1-d)));u=u*u;z=z0-L*u;gr=min(1,.3+t*2);r=R(z)+.002;o.location=(r*math.cos(a),r*math.sin(a),z);o.scale=(s_*gr*.7,s_*gr,s_*gr*(1.25+.8*u));o.rotation_euler=(0,0,a)
        sm.elements.clear()
        if .02<t<.68:
            zt=2.9 if t<.6 else 2.9-(t-.6)/.08*(2.9-zf);z=zf-.02
            while z<zt:ball(sm,-.10+.012*math.sin(z*6+t*40),-.13+.01*math.cos(z*5+t*31),z,.05+.008*(z-zf));z+=.03
    return at
def drops(R,H,dm,seed,n=420,label=None):
    random.seed(seed);vs=[];fs=[];M=7;K=4
    for i in range(n):
        a=random.random()*TAU;z=random.uniform(.05,H*.97);s=.008+.026*random.random()**2.4;st=1.15+random.random()*.5
        if label and label[0]-.02<z<label[1]+.02 and abs(((a+math.pi/2+math.pi)%TAU)-math.pi)<label[2]+.03:continue
        r=R(z);b=len(vs);nx,ny=math.cos(a),math.sin(a)
        vs.append((nx*(r+s*.62),ny*(r+s*.62),z))
        for k in range(1,K+1):
            q=k/K*math.pi/2;h=s*.62*math.cos(q);w=s*math.sin(q)
            for j in range(M*2):
                t=j/(M*2)*TAU;tx=w*math.cos(t);tz=w*math.sin(t)*st;vs.append((nx*(r+h)-ny*tx,ny*(r+h)+nx*tx,z+tz))
        m=M*2
        fs+=[(b,b+1+j,b+1+(j+1)%m) for j in range(m)]
        fs+=[(b+1+(k-1)*m+j,b+1+k*m+j,b+1+k*m+(j+1)%m,b+1+(k-1)*m+(j+1)%m) for k in range(1,K) for j in range(m)]
    return [smooth(mesh('drops',vs,fs,dm))]
def sauce(topz,rx,ry,cx=0,cy=0,col='#2a0f06',seed=2,nd=11,base=0,sq=True,trans=0,res=.03,slope=0,stream=True,delay=0,name='sauce'):
    """صوص ينسكب: بقعة تكبر ثم خيوط تسيل على الجوانب. يُرجع دالة زمن 0..1"""
    random.seed(seed);d=meta(name,mat(name,col,.09,coat=1,sss=0 if not trans else .3),res)
    pool=[(k*2.39996,((k+.5)/90)**.5) for k in range(90)];drip=[(i/nd*TAU+random.uniform(-.2,.2),random.uniform(.25,1),random.uniform(.045,.075)) for i in range(nd)]
    sc=max(.42,min(1,rx/.33))
    def edge(a):
        c,s=math.cos(a),math.sin(a)
        if sq:k=1/max(abs(c),abs(s));k=min(k,1.22);return c*k,s*k
        return c,s
    def at(t):
        d.elements.clear();t=(t-delay)/(1-delay)
        if t<=0:return
        g=min(1,t/.45);g=1-(1-g)**2
        for a,q in pool:
            ex,ey=edge(a);ball(d,cx+ex*rx*q*g*.95,cy+ey*ry*q*g*.95,topz+.004,.15*sc*(.5+.5*g),(1*sc,1*sc,.42*sc**.5))
        for a,l,w in drip:
            u=max(0,min(1,(t-.36)/.5));u=u*u*(3-2*u);L=l*(topz-base)*.92*u
            if u<=0:continue
            ex,ey=edge(a);n=max(2,int(L/.035))
            ball(d,cx+ex*rx*.96,cy+ey*ry*.96,topz-.0,w*1.5)
            for i in range(n+1):ball(d,cx+ex*(rx+.012+slope*L*i/n),cy+ey*(ry+.012+slope*L*i/n),topz-L*i/n,w*(.92+(.45 if i==n else 0)))
        if stream and t<.80:
            z0=topz+.03 if t>.04 else topz+1.6*(1-t/.04);z1=topz+2.2
            if t>.68:z1=topz+2.2*(1-(t-.68)/.12)
            n=int((z1-z0)/.035)
            for i in range(max(0,n)):
                z=z0+i*.035;ball(d,cx+.02*math.sin(z*5+t*30),cy+.015*math.cos(z*4+t*24),z,.062+.012*(z-topz)/2)
    return at
def plate(r=.95):
    return lathe('plate',[(0,.02),(r*.6,.02),(r*.92,.05),(r,.10),(r*1.0,.115),(r*.97,.115),(r*.9,.075),(r*.6,.05),(0,.05)],mat('plate','#efe6d8',.25,coat=.5))
def crumbs(n,rad,cols,z=.055,s=(.012,.035),seed=5,rmin=.6):
    random.seed(seed);o=[]
    ms=[mat('cr',c,.85) for c in cols]
    for i in range(n):
        a=random.random()*TAU;q=random.uniform(rmin,1)*rad;k=random.uniform(*s);bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=k,location=(q*math.cos(a),q*math.sin(a),z+k*.6));c=bpy.context.object;displace(c,.03,.03);c.data.materials.append(random.choice(ms));o.append(c)
    return o
def brownie():
    m=mat('brown','#34160b',.7,bump=(22,.9,.05),sss=.05);b=rbox('b',(1.0,1.0,.52),(0,0,.33),m,.06,(0,0,math.radians(28)),.018,(.16,.09));b2=0
    t=rbox('t',(.99,.99,.06),(0,0,.585),mat('crust','#4a2110',.38,bump=(9,.8,.06),coat=.25),.028,(0,0,math.radians(28)),.016,(.22,.06))
    return parent([plate(),b,t]+crumbs(16,.85,['#3a190c','#2c1208']))
def cookie(z,m,chip,seed,r=.62,rot=0):
    random.seed(seed);pr=[(0,.0),(r*.8,.0),(r*.97,.03),(r,.075),(r*.95,.13),(r*.75,.165),(r*.4,.18),(0,.185)]
    o=lathe('ck',pr,m,72);q=o.modifiers.new('r','REMESH');q.mode='VOXEL';q.voxel_size=.014;q.use_smooth_shade=True;displace(o,.13,.085);displace(o,.035,.022);o.location=(random.uniform(-.05,.05),random.uniform(-.05,.05),z);out=[o]
    for i in range(17):
        a=i*2.4+random.random()*.5;d=math.sqrt((i+.5)/17)*r*.86;h=.17-.05*(d/r)**3;c=rbox('chip',(random.uniform(.09,.15),random.uniform(.09,.14),.09),(o.location.x+d*math.cos(a),o.location.y+d*math.sin(a),z+h),chip,.042,(random.uniform(-.4,.4),random.uniform(-.4,.4),random.random()*3));out.append(c)
    return out
def dough():return mat('dough','#a9632a',.72,bump=(30,.55,.03),sss=.12)

def swirl(z,m,r=.42,turns=3.6,h=.78):
    d=meta('soft',m,.022);n=230
    for k in range(n):
        u=k/n;a=u*turns*TAU;q=r*(1-u)**.85*.72
        ball(d,q*math.cos(a),q*math.sin(a),z+.10+h*u**1.05,.26*(1-u*.72))
    for k in range(5):ball(d,.012*k,0,z+.1+h+.03*k,.08-.013*k)
    return d
def tubcup(layers,H=.95,r0=.42,r1=.58):
    R=lambda z:r0+(r1-r0)*z/H;lathe('pet',[(0,0),(r0-.03,0),(r0,.03),(R(.5),.5),(r1,H)],mat('pet','#ffffff',.04,trans=1,thin=True));lathe('lip',[(r1+.022*math.cos(a),H+.022*math.sin(a)) for a in[i/12*TAU for i in range(13)]],mat('lip','#ffffff',.12,coat=1))
    z=.04
    for k,(c,h,ro,bp) in enumerate(layers):
        o=lathe('l',[(0,z),(R(z)-.015,z)]+[(R(z+h*q)-.012,z+h*q) for q in(.3,.6,.9)]+[(R(z+h)-.03,z+h),(0,z+h+.02)],mat('l%d'%k,c,ro,bump=bp,sss=.08));z+=h
    return z
def bites():
    m=mat('car','#b5651a',.22,coat=.7,sss=.35,bump=(7,.25,.03));o=[plate()];random.seed(4)
    P=[(-.33,-.20,0),(.30,-.27,0),(-.02,.30,0),(.42,.24,0),(-.44,.26,0),(-.06,-.02,1),(.27,.06,1),(-.02,.07,2)]
    for x,y,l in P:o.append(rbox('b',(.32,.32,.24),(x,y,.17+l*.235),m,.045,(random.uniform(-.05,.05),random.uniform(-.05,.05),random.random()*3),.014,(.12,.025)))
    return parent(o)
def pecan(x,y,z,rot,m):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=1,segments=32,ring_count=20,location=(x,y,z),rotation=(random.uniform(-.3,.3),random.uniform(-.3,.3),rot));o=bpy.context.object;o.scale=(.155,.078,.05);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    for v in o.data.vertices:
        f=abs(math.sin(v.co.y*95));v.co.z*=.72+.5*f;v.co.z*=.45+.55*min(1,abs(v.co.y)/.018)
    o.data.materials.append(m);smooth(o);return o
def bottle():
    pr=[(0,0),(.30,0),(.34,.03),(.345,.10),(.345,.95),(.31,1.12),(.18,1.30),(.145,1.38),(.145,1.52)]
    R=lambda z:.345 if z<=.95 else .345-(z-.95)*.42
    o=[lathe('b',pr,mat('bt','#1c0a04',.05,coat=1)),lathe('cap',[(0,1.68),(.15,1.68),(.165,1.665),(.165,1.52),(.14,1.51)],mat('cap','#15100d',.35))]
    n=60;v=[]
    for h in(.28,.82):
        for k in range(n+1):a=TAU*k/n;v.append((.349*math.sin(a),-.349*math.cos(a),h))
    o.append(smooth(mesh('lab',v,[(k,k+1,n+2+k,n+1+k) for k in range(n)],mat('lab','#84c6b2',.45,img='label2'),lambda p,vi,me:(((vi%(n+1))/n*3+1)%3 if False else (vi%(n+1))/n*3-1,float(vi>n)))))
    o+=drops(R,1.12,mat('drop','#ffffff',0,trans=1,ior=1.33),5,260);return parent(o)
def carton(tex,tops,ice=False,bottles=False):
    """علبة مفتوحة، والقطع تنزل وتترتب داخلها"""
    kr=mat('kr','#d9c3a0',.7);cr=mat('crm','#f3e7d4',.6);W,Dp,Hh=2.0,1.36,.78
    fr=mesh('front',[(-W/2,-Dp/2-.002,.0),(W/2,-Dp/2-.002,0),(W/2,-Dp/2-.002,Hh),(-W/2,-Dp/2-.002,Hh)],[(0,1,2,3)],mat('fr','#ffffff',.55,img=tex),lambda p,vi,me:((vi in(1,2))*1.0,(vi>1)*1.0))
    for s,l in[((W,.03,Hh),(0,-Dp/2+.015,Hh/2)),((W,.03,Hh),(0,Dp/2,Hh/2)),((.03,Dp,Hh),(-W/2,0,Hh/2)),((.03,Dp,Hh),(W/2,0,Hh/2)),((W,Dp,.03),(0,0,.015))]:rbox('w',s,l,cr if s[0]!=W or l[1]>0 else kr,.006)
    for x in(-.33,.33):rbox('d',(.02,Dp-.04,Hh*.7),(x,0,Hh*.36),kr,.004)
    rbox('d',(W-.04,.02,Hh*.7),(0,0,Hh*.36),kr,.004);C=[]
    for k in range(6):
        x,y=(-.65+.65*(k%3),.33 if k<3 else -.33)
        if bottles:e=bottle();e.scale=(.78,)*3
        else:
            e=hotcup(1,tops[k%len(tops)]);e.scale=(.52,.52,.82)
            if ice:
                random.seed(k);im=bpy.data.materials.get('ice') or mat('ice','#f7fcff',.05,trans=1,ior=1.25)
                for j in range(4):c=rbox('i',(.24,.24,.22),(.24*math.cos(j*1.57+k),.24*math.sin(j*1.57+k),1.25),im,.05,(random.random(),random.random(),random.random()*3));c.parent=e
        C.append((e,x,y,k))
    def at(t):
        for e,x,y,k in C:
            u=min(1,max(0,(t-.06-k*.10)/.17));z=2.6*(1-u*u)
            if u>=1:
                w=t-.06-k*.10-.17;z=.10*abs(math.sin(w*30))*math.exp(-w*22)
            e.location=(x,y,z+.035);e.rotation_euler=(0,0,(1-u)*2.2+(0 if not bottles else 0))
    return at

def drape(soft,col='#1f0a04',top=1.0,seed=4,nd=11):
    """شوكولاتة تمشي على سطح الآيسكريم نفسه"""
    random.seed(seed);d=meta('choco',mat('choco',col,.09,coat=1),.022);B=[(tuple(e.co),e.radius*.80) for e in soft.elements]
    def surf(a,z):
        c,s=math.cos(a),math.sin(a);m=0
        for (x,y,bz),r in B:
            q=r*r-(z-bz)**2-(-x*s+y*c)**2
            if q>0:m=max(m,x*c+y*s+math.sqrt(q))
        return m
    paths=[]
    for i in range(nd):
        a=i/nd*TAU+random.uniform(-.15,.15);L=random.uniform(.28,.68);w=random.uniform(.040,.056);k=random.uniform(-.5,.5);n=int(L/.022);P=[]
        for j in range(n):
            z=top-.02-L*j/n;b=a+k*(j/n);r=surf(b,z)
            if r>0:P.append((r*math.cos(b),r*math.sin(b),z))
        paths.append((P,w,random.uniform(0,.15)))
    def at(t):
        d.elements.clear()
        if t<=.03:return
        for P,w,dl in paths:
            u=max(0,min(1,(t-.12-dl)/.6));u=u*(2-u);n=int(len(P)*u)
            for j,p in enumerate(P[:n]):ball(d,*p,w*(1.35 if j>=n-2 else 1.0+.25*(1-j/len(P))))
        g=min(1,t/.2);ball(d,0,0,top+.02,.10*g)
        if t<.80:
            z=top+.02;z1=top+2.2 if t<.68 else top+2.2*(1-(t-.68)/.12)
            while z<z1:ball(d,.02*math.sin(z*5+t*30),.015*math.cos(z*4+t*24),z,.058+.012*(z-top)/2);z+=.035
    return at
