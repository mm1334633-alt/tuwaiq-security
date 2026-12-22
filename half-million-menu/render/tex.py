"""خامات: ملصق الكوب، وأوجه القهوة"""
import numpy as np, re, sys, os, math
from PIL import Image, ImageDraw, ImageFilter
D=os.path.dirname(os.path.abspath(__file__))
def noise(h,w,cell,seed,oct=4):
    r=np.random.default_rng(seed);o=np.zeros((h,w));a=1;t=0
    for k in range(oct):
        c=max(2,int(cell/2**k));g=r.random((h//c+3,w//c+3)).astype('f4')
        o+=a*np.asarray(Image.fromarray(g).resize((w+2*c,h+2*c),Image.BICUBIC))[c:c+h,c:c+w];t+=a;a*=.5
    return o/t
def logo(w,col):
    s=w/177*4;W=int(177*s);H=int(80*s);im=Image.new('L',(W,H),0);d=ImageDraw.Draw(im)
    P=lambda pts:[(x*s,y*s) for x,y in pts]
    d.polygon(P([(169,0),(153,0),(136.5,60.5),(120,0),(96.5,0),(96.5,80),(112.5,80),(112.5,33.9),(124.3,80),(148.8,80),(160.5,33.9),(160.5,80),(176.5,80),(176.5,0)]),fill=255)
    d.polygon(P([(18.6,53),(18.6,0),(8.4,0),(.5,3.7),(.5,13.9),(6.5,11),(6.6,11),(6.6,53)]),fill=255)
    d.polygon(P([(37.1,0),(15.3,80),(28.3,80),(48.7,0)]),fill=255)
    def bez(a,b,c,e,n=14):return [tuple((1-t)**3*a[i]+3*(1-t)**2*t*b[i]+3*(1-t)*t*t*c[i]+t**3*e[i] for i in (0,1)) for t in np.linspace(0,1,n)]
    p=[(60.4,69.6),(65.3,65.6)]+bez((65.3,65.6),(73,58.7),(79.4,51.6),(79.4,42.6))+bez((79.4,42.6),(79.4,33.1),(72.9,26.1),(60.8,26.1))+bez((60.8,26.1),(53.7,26.1),(47.4,28.5),(43.5,31.5))+[(47,40.3)]+bez((47,40.3),(49.8,38.3),(53.8,36),(58.4,36))+bez((58.4,36),(64.5,36),(67,39.4),(67,43.8))+bez((67,43.8),(66.9,50),(61.3,55.9),(49.6,66.4))+[(42.9,72.5),(42.9,80),(80.5,80),(80.5,69.8),(60.4,69.8)]
    d.polygon(P(p),fill=255)
    im=im.resize((int(w),int(w*80/177)),Image.LANCZOS);o=Image.new('RGBA',im.size,col+(0,));o.putalpha(im);return o
def wrap(name,base,band=None,mint=True,ink=(28,20,16),lw=430,y=.42,extra=None):
    W,H=2048,900;im=Image.new('RGB',(W,H),base);d=ImageDraw.Draw(im)
    for cx in (W//4,3*W//4):
        if mint:d.ellipse((cx-640,40,cx-250,560),fill=(132,198,178))
        if band:d.rectangle((cx-W//4,int(H*.70),cx+W//4,int(H*.90)),fill=band)
    if extra:extra(d,W,H)
    for cx in (W//4,3*W//4):
        l=logo(lw,ink);im.paste(l,(cx-lw//2,int(H*y)),l)
    im.save(f'{D}/{name}.png')
def top(name,dark,mid,light,art,seed=1):
    N=900;yy,xx=np.mgrid[0:N,0:N];x=(xx-N/2)/(N/2);y=(yy-N/2)/(N/2)
    w1=noise(N,N,240,seed)-.5;w2=noise(N,N,240,seed+9)-.5;u=x+.10*w1;v=y+.10*w2;r=np.hypot(x,y)
    m=np.zeros((N,N))
    sm=lambda e,k=.02:1/(1+np.exp(np.clip(e/k,-50,50)))
    def heart(u,v,s,cy):
        X=u/s;Y=-(v-cy)/s;return (X*X+Y*Y-1)**3-X*X*Y**3
    if art=='heart':
        m=sm(heart(u,v,.44,.04),.02)
        ring=sm(np.abs(np.hypot(u,v*1.02)-.74)-.022-.02*w1,.012)*.55*(v<.45);m=np.maximum(m,ring)
        ring=sm(np.abs(np.hypot(u,v)-.62)-.012,.01)*.4*(v<.3);m=np.maximum(m,ring)
    if art=='leaf':
        for cy,s in((.42,.50),(.10,.42),(-.20,.33),(-.47,.22)):
            e=heart(u,v*1.35,s,cy*1.35);m=np.where(heart(u,v*1.35,s*1.16,cy*1.35)<0,0,m);m=np.maximum(m,sm(e,.03))
    if art=='foam':
        m=sm(np.hypot(u,v)-.66,.03);m*=.86+.3*(noise(N,N,26,seed+3)-.5)
    if art=='crema':m=np.clip((noise(N,N,150,seed+4)-.45)*2.2,0,1)*.75
    if art=='black':m=sm(.93-r-.1*w1,.02)*.5+np.clip(noise(N,N,170,seed+5)-.66,0,1)*1.2
    if art=='choc':m=sm(np.hypot(u,v)-.62,.09)*.5
    g=noise(N,N,60,seed+2);b=np.clip(.55+.75*(g-.5)-.35*np.clip(r-.72,0,1)*3,0,1)
    A=lambda c:np.array(c,'f4')
    c=A(dark)*(1-b[...,None])+A(mid)*b[...,None];c=c*(1-m[...,None])+A(light)*m[...,None]
    im=Image.fromarray(np.clip(c+ (noise(N,N,4,seed+7,2)-.5)[...,None]*14,0,255).astype('u1'))
    d=ImageDraw.Draw(im,'RGBA');R=np.random.default_rng(seed)
    if art in('foam','heart','leaf','crema','black'):
        for _ in range(130 if art!='black' else 90):
            a=R.random()*6.28;q=(.90+.07*R.random()) if R.random()<.8 else R.random()*.85;s=R.random()**2*7+1.5
            X=N/2+q*N/2*math.cos(a);Y=N/2+q*N/2*math.sin(a);d.ellipse((X-s,Y-s,X+s,Y+s),fill=(60,28,10,60),outline=(255,235,205,130))
    if art=='choc':
        for _ in range(420):
            a=R.random()*6.28;q=R.random()**.6*.62;X=N/2+q*N/2*math.cos(a);Y=N/2+q*N/2*math.sin(a);t=R.random()*6.28;l=R.random()*22+8;h=R.random()*5+3
            p=[(X+math.cos(t)*l,Y+math.sin(t)*l),(X-math.sin(t)*h,Y+math.cos(t)*h),(X-math.cos(t)*l,Y-math.sin(t)*l),(X+math.sin(t)*h,Y-math.cos(t)*h)];k=int(R.random()*28);d.polygon(p,fill=(44+k,22+k//2,12+k//3,255))
    im.filter(ImageFilter.GaussianBlur(.8)).save(f'{D}/{name}.png')
wrap('cup',(246,236,220),(205,146,78),y=.36)
MILK=(255,244,224);A1=((138,74,30),(196,122,60))
for a in('heart','leaf','foam'):top('t_'+a,*A1,MILK,a,seed=len(a))
top('t_crema',(74,34,12),(150,84,34),(214,150,84),'crema');top('t_black',(18,8,4),(34,16,8),(150,92,44),'black');top('t_black2',(30,12,6),(52,24,10),(168,104,52),'black',4);top('t_choc',(62,30,16),(96,52,30),(238,218,196),'choc')

top('t_matcha',(98,128,40),(140,168,62),(206,222,140),'crema',6);top('t_choc2',(48,20,10),(80,40,24),(160,104,74),'crema',8)
def boxtex(name,band):
    im=Image.new('RGB',(1200,560),(243,231,212));d=ImageDraw.Draw(im);d.rectangle((0,400,1200,560),fill=band);l=logo(480,(28,20,16));im.paste(l,(360,110),l);im.save(f'{D}/{name}.png')
for n,c in dict(bmix=(212,179,139),bmatcha=(150,178,72),bchoc=(120,62,36),bcold=(62,30,16),bcet=(84,164,200),bcbr=(132,198,178),bhet=(166,34,40),bhbr=(236,180,64)).items():boxtex('b_'+n,c)
im=Image.new('RGB',(900,600),(132,198,178));l=logo(620,(28,20,16));im.paste(l,(140,160),l);im.save(D+'/label2.png')
