"""shot.py item [still]  يصوّر صنفًا: إطارات في out/<item>/"""
from items import *
BG=dict(hot='#d4b38b',drip='#7d181e',iced='#2f62a3',fresh='#f4bf50',sweets='#38253b',share='#0f1626')
HOT=dict(signature=(1,'t_heart'),latte=(1,'t_leaf'),cappuccino=(1,'t_foam'),flatwhite=(.9,'t_heart'),cortado=(.8,'t_heart'),piccolo=(.74,'t_leaf'),espresso=(.66,'t_crema'),americano=(1,'t_black'),hotchoc=(1,'t_choc'),dripbr=(1,'t_black'),dripet=(1,'t_black2'))
M='#f7e9d3';E_='#2f150a'
ICED=dict(isignature=([(0,'#f0d3a6'),(.45,'#e0b27c'),(.7,'#8c4d22'),(.92,E_)],E_,'iced'),cereal=([(0,'#f6dfb4'),(.5,'#eec88c'),(.72,'#955324'),(.92,E_)],E_,'iced'),ilatte=([(0,M),(.45,'#ecd3b0'),(.68,'#a5672f'),(.9,E_)],E_,'iced'),
 iamericano=([(0,'#4a210c'),(.6,'#35160a'),(1,'#1d0a04')],E_,'iced'),fredo=([(0,'#2a1008'),(.62,'#3d1b0c'),(.8,'#9a5c2c'),(.95,'#c98f58')],E_,'iced'),coldbr=([(0,'#4f220c'),(.5,'#37170a'),(1,'#200b05')],'#30130a','drip'),coldet=([(0,'#7a3512'),(.5,'#5a240d'),(1,'#3a1508')],'#5a240d','drip'),
 imatcha=([(0,'#f8f3e0'),(.42,'#e6ebc0'),(.62,'#a3bd55'),(.88,'#6f9330')],'#6f9330','fresh'),hibiscus=([(0,'#c01a3c'),(.5,'#9c0f2f'),(1,'#6d0820')],'#a01030','fresh'),loomi=([(0,'#e0b13c'),(.5,'#c98f26'),(1,'#a86a18')],'#c98f26','fresh'))
BOX=dict(bmix=(['t_heart','t_foam','t_black','t_leaf','t_choc','t_crema'],0,0),bmatcha=(['t_matcha'],1,0),bchoc=(['t_choc','t_choc2'],0,0),bcold=([],0,1),bcet=(['t_black2'],1,0),bcbr=(['t_black'],1,0),bhet=(['t_black2'],0,0),bhbr=(['t_black'],0,0))
def build(k):
    turn=None;at=None;n=1
    if k in HOT:
        s,t=HOT[k];reset(BG['drip' if k.startswith('drip') else 'hot'],spp=110,res=(576,696),look=(0,0,.80),elev=29,dist=5.5);hotcup(s,t);return 1,lambda t:None
    if k in ICED:
        r,c,b=ICED[k];reset(BG[b],look=(0,0,.93),elev=13,dist=6.1);return 24,iced(r,c,k=='cereal',seed=len(k))
    if k in BOX:
        t,i,b=BOX[k];reset(BG['share'],look=(0,0,.62),elev=31,dist=7.4);return 22,carton('b_'+k,t,i,b)
    if k=='coldbrew':
        reset(BG['drip'],look=(0,0,.86),elev=10,dist=5.3);e=bottle()
        return 24,lambda t:setattr(e.rotation_euler,'z',t*TAU/3)
    reset(BG['sweets'],look=(0,0,.52),elev=25,dist=5.7);f=None
    if k=='brownies':e=brownie();f=sauce(.60,.47,.47,base=.06)
    if k=='caramelbites':
        e=bites();q=dict(col='#8f4208',trans=1,res=.024);L=[sauce(.775,.12,.12,cx=-.02,cy=.07,base=.56,nd=11,name='sa',**q)]
        for n,(x,y,z,dl) in enumerate([(-.09,-.09,.54,.16),(.31,.05,.54,.2),(-.33,-.20,.30,.32),(.30,-.27,.30,.36),(.42,.24,.30,.4),(-.44,.26,.30,.42),(-.02,.30,.30,.38)]):L.append(sauce(z,.10,.10,cx=x,cy=y,base=z-.2,nd=8,seed=n+3,stream=False,delay=dl,name='s'+'bcdefgh'[n],**q))
        f=lambda t:[g(t) for g in L]
    if k=='cookies':
        c=dough();h=mat('ch','#1a0803',.38,coat=.15);P=[parent(cookie(0,c,h,i+1)) for i in range(4)];e=parent([plate()]+P)
        def f(t):
            for i,p in enumerate(P):u=min(1,max(0,(t-.02-i*.09)/.13));w=max(0,t-.15-i*.09);p.location=(0,0,.05+.185*i+2.2*(1-u*u)+(.07*abs(math.sin(w*32))*math.exp(-w*20) if u>=1 else 0));p.rotation_euler=(0,0,i*1.3)
    if k=='hotcookie':
        c=dough();h=mat('ch','#1a0803',.38,coat=.15);e=parent([plate()]+cookie(.05,c,h,3,.8));f=drape(swirl(.20,mat('soft','#fff3dc',.35,sss=.4,coat=.2)))
    if k in('tiramisu','datepudding','chocpudding'):
        reset(BG['sweets'],look=(0,0,.50),elev=27,dist=4.8)
    if k=='tiramisu':
        cr=('#f6e6c8',.13,.4,None);sp=('#7a4722',.15,.85,(26,.8,.04));z=tubcup([sp,cr,sp,('#f6e6c8',.17,.4,None),('#3b1c0e',.03,.95,(70,.9,.02))]);m=mat('pec','#7a3f18',.45,bump=(40,.4,.01));random.seed(2);O=[pecan(.24*math.cos(a),.24*math.sin(a),z+.06,a,m) for a in[i/5*TAU for i in range(5)]]+[pecan(0,0,z+.09,.6,m)]
        for o in list(bpy.data.objects):
            pass
        e=parent(O)
    if k=='datepudding':
        z=tubcup([('#6b3412',.26,.7,(18,.9,.05)),('#efd3a0',.12,.4,None),('#6b3412',.24,.7,(18,.9,.05)),('#f3dcb2',.09,.35,None)]);f=sauce(z+.02,.36,.36,col='#7a3508',sq=False,nd=0,trans=1);e=parent([])
    if k=='chocpudding':
        z=tubcup([('#2b1108',.24,.35,None),('#6b3a22',.14,.4,None),('#2b1108',.24,.35,None),('#54291a',.09,.35,None)]);f=sauce(z+.02,.36,.36,sq=False,nd=0);e=parent([])
    tub=k in('tiramisu','datepudding','chocpudding')
    if tub:e=parent([o for o in bpy.data.objects if o.type in('MESH',) and o.name.split('.')[0] in('pet','lip','l') ]+([] if k!='tiramisu' else O))
    S=[o for o in bpy.data.objects if o.type=='META']
    def at(t):
        if f:f(t)
        a=t*TAU;e.rotation_euler.z=a
        for o in S:o.rotation_euler.z=a
    return 36,at
if __name__=='__main__':
    still='still' in sys.argv;T=.75;ks=[a for a in sys.argv[1:] if a!='still']
    for k in ks:
        t0=time.time();n,at=build(k);n*=1 if still or k in ('brownies',) or not (k=='cookies' or k in BOX) else 2
        if still:
            bpy.context.scene.render.resolution_percentage=60 if n>1 else 45;bpy.context.scene.cycles.samples=24;at(T);shoot(f'{D}/st/{k}.png')
        else:
            for i in range(n):
                p=f'{D}/out/{k}/{i:03d}.png'
                if os.path.exists(p):continue
                at(i/n);shoot(p)
        print('DONE',k,n,round(time.time()-t0,1),flush=True)
