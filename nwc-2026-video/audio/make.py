# مزج الموسيقى (audio/src/music.mp3) والتلبية (audio/src/talbiyah.mp3) مع مؤثرات مولّدة برمجيًا متزامنة مع src/timeline.js
import numpy as np, os, re, json, subprocess
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
HERE=os.path.dirname(os.path.abspath(__file__));src=open(HERE+'/../src/timeline.js',encoding='utf8').read()
BAR=float(re.search(r'BAR=([\d.]+)',src)[1]);TL=json.loads(re.search(r'TL=(\[.*\]);',src,re.S)[1]);ST={};bar=0
for n,b,tr in TL:ST[n]=bar;bar+=b
BARS=bar;SR=48000;B=BAR/4;N=int(BARS*BAR*SR);R=np.random.default_rng(11);at=lambda n,t=0:ST[n]*BAR+t
bus={k:np.zeros((N+SR*5,2),np.float32) for k in('drum','fx','voice')}
def flt(x,f,k='low',o=2):return sosfilt(butter(o,f,k,fs=SR,output='sos'),x,axis=0)
def put(b,x,t,g=1,p=0):
  i=int(t*SR)
  if i<0:x=x[-i:];i=0
  if x.ndim==1:x=np.stack([x*np.cos((p+1)*np.pi/4),x*np.sin((p+1)*np.pi/4)],1)*1.414
  n=min(len(x),len(bus[b])-i)
  if n>0:bus[b][i:i+n]+=(x[:n]*g).astype(np.float32)
C={}
def memo(f):
  def w(*a):
    k=(f.__name__,)+a
    if k not in C:C[k]=f(*a)
    return C[k]
  return w
def T(d):return np.arange(int(d*SR))/SR
ns=lambda t:R.standard_normal(len(t))
m=lambda n:440*2**((n-69)/12)
@memo
def kick():t=T(.42);return np.tanh(2.6*np.sin(2*np.pi*(50*t+115*(1-np.exp(-t*32))/32*1.6))*np.exp(-t*8))*.95+flt(ns(t),3500,'high')*np.exp(-t*150)*.35
@memo
def taiko(f,d):t=T(1.3);return np.tanh(2.4*np.sin(2*np.pi*(f*t+f*.024*(1-np.exp(-t*24))*8))*np.exp(-t/d*2))*.8+flt(ns(t),1300)*np.exp(-t*34)*.8
@memo
def snare():t=T(.3);return flt(ns(t),[700,9000],'band')*np.exp(-t*17)*.9+np.sin(2*np.pi*195*t)*np.exp(-t*24)*.6
@memo
def clap(i):t=T(.4);return flt(ns(t),[900,6500],'band')*sum(np.where(t>=o,np.exp(-(t-o)*(90 if o<.03 else 17)),0) for o in(0,.011,.023,.034))*.65
@memo
def hat(o):t=T(.25);return flt(ns(t),7500,'high')*np.exp(-t*(14 if o else 55))*.4
@memo
def duff(h):t=T(.35);return np.sin(2*np.pi*(240 if h else 128)*t*(1+.25*np.exp(-t*50)))*np.exp(-t*(22 if h else 13))*.8+flt(ns(t),4200 if h else 1500)*np.exp(-t*55)*.55
@memo
def crash():t=T(2.6);x=np.stack([ns(t),ns(t)],1);return flt(x,[3000,14000],'band')*np.exp(-t*1.9)[:,None]*.5
@memo
def imp():t=T(3.2);x=np.sin(2*np.pi*(36*t+62*(1-np.exp(-t*9))/9))*np.exp(-t*1.6);return np.tanh(2*x)+flt(ns(t),500)*np.exp(-t*4)*1.5+flt(ns(t),1800,'high')*np.exp(-t*13)*.7
@memo
def saw(n,d,cut,a,r,det,k):
  t=T(d+r);o=[]
  for s in(0,1):o.append(sum(2*((m(n)*(1+det*(j-k//2)/(k//2 or 1))*t+R.random())%1)-1 for j in range(k))/k)
  return flt(np.stack(o,1),cut)*(np.minimum(1,t/a)*np.where(t<d,1,np.exp(-(t-d)/(r/4))))[:,None]
@memo
def spic(n):t=T(.3);x=sum(2*((m(n)*q*t+R.random())%1)-1 for q in(.996,1,1.004))/3;return flt(x,[180,min(9000,m(n)*9)],'band')*np.minimum(1,t*220)*np.exp(-t*15)+flt(ns(t),[2000,6000],'band')*np.exp(-t*90)*.12
@memo
def braam(n):
  t=T(2.4);x=sum(2*((m(q)*(1+e)*t+R.random())%1)-1 for q in(n,n+12,n+7,n-12) for e in(-.005,0,.005))/8;c=np.exp(-t*2.2);lo,hi=flt(x,500),flt(x,3200);return np.tanh((lo*(1-c)+hi*c)*3.2)*np.minimum(1,t*40)*np.exp(-t*1.15)
@memo
def bell(n,d):t=T(d*2);return sum(a*np.sin(2*np.pi*m(n)*r*t)*np.exp(-t/d*q) for r,a,q in((1,1,2.5),(2.01,.5,4),(3.02,.25,7),(5.4,.12,12)))*np.minimum(1,t*400)
@memo
def heart():t=T(.45);return np.tanh(2.5*np.sin(2*np.pi*(52*t+3.2*(1-np.exp(-t*30))))*np.exp(-t*13))+flt(ns(t),700)*np.exp(-t*50)*.5
def whoosh(d=.8,pk=.6,lo=300,hi=6500):t=T(d);u=t/d;e=np.where(u<pk,(u/pk)**2.4,((1-u)/(1-pk))**1.6);x=np.stack([ns(t),ns(t)],1);return(flt(x,[lo,lo*4],'band')*(1-e)[:,None]+flt(x,[hi*.35,hi],'band')*e[:,None])*e[:,None]
def riser(d):t=T(d);u=t/d;f=160*2**(u*2.6);return flt(np.stack([ns(t),ns(t)],1),[2200,10000],'band')*(u**2.4)[:,None]*.7+(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*u**2.5*.12)[:,None]
def tick():t=T(.03);return np.sin(2*np.pi*2300*t)*np.exp(-t*180)
def ping(f):t=T(1.1);return np.sin(2*np.pi*f*t)*np.exp(-t*5)*np.minimum(1,t*300)

def load(f):return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',HERE+'/src/'+f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).copy()
SKIP=.72   # أول ضربة في الموسيقى تقع عند بداية الفيديو، والضربة الأخيرة عند 114ث بعد التمديد
mus=load('music.mp3')[int(SKIP*SR):]
# تمديد الموسيقى: إعادة 9 مازورات (56–65) بوصلة ناعمة تقع عند بداية مشهد المؤشر
_b=int(BAR*SR);_x=int(.03*SR);_e,_s=65*_b,56*_b;_k=np.linspace(0,1,2*_x)[:,None];_j=mus[_e-_x:_e+_x]*np.cos(_k*np.pi/2)+mus[_s-_x:_s+_x]*np.sin(_k*np.pi/2)
mus=np.concatenate([mus[:_e-_x],_j,mus[_s+_x:]])
# «لبيك اللهم لبيك» بلا موسيقى: مازورة صمت داخل العبارة ثم تكمل الموسيقى من موضعها
_c0,_c1=4*_b,7*_b;_j=mus[_c0-_x:_c0+_x]*np.cos(_k*np.pi/2)+mus[_c1-_x:_c1+_x]*np.sin(_k*np.pi/2);mus=np.concatenate([mus[:_c0-_x],_j,mus[_c1+_x:]])  # حذف 3 مازورات من التمهيد قبل الانطلاقة
_l=int((ST['labb']+2)*_b);mus=np.concatenate([mus[:_l],np.zeros((_b,2),np.float32),mus[_l-_b:]]);mus=np.pad(mus,((0,max(0,N-len(mus))),(0,0)))[:N]
tt=np.arange(N)/SR
def env(pts):return np.interp(tt,[p[0] for p in pts],[p[1] for p in pts])
L=at('labb');HJ=at('hajj');DR=HJ;VO=L+.35;ZT=at('ztai')
# أثناء التلبية تنزل الموسيقى من «ري» إلى «دو» لتطابق مقام القارئ، ثم تعود عند الطائف
a0,a1=int((HJ-1)*SR),int((ZT+1)*SR);seg=mus[a0:a1];_o=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af',f'rubberband=pitch={2**(-1.9/12)}','-f','f32le','-'],input=seg.astype(np.float32).tobytes(),capture_output=True,check=True).stdout
low=np.frombuffer(_o,np.float32).reshape(-1,2).copy();low=np.pad(low,((0,max(0,len(seg)-len(low))),(0,0)))[:len(seg)]
_h=lambda x:np.abs(x.mean(1))[:len(x)//480*480].reshape(-1,480).mean(1);_p,_q=_h(seg),_h(low);_c=[(float(np.dot(_p[20:-20],np.roll(_q,s)[20:-20])),s) for s in range(-15,16)];print('pitch lag (x10ms)',max(_c)[1]);low=np.roll(low,max(_c)[1]*480,axis=0)
w=env([(HJ-1,0),(HJ-.98,1),(ZT-.03,1),(ZT+.03,0)])[a0:a1,None];mus=mus.copy();mus[a0:a1]=seg*(1-w)+low*w
MV=.74
lvl=env([(0,1.5),(4,1.7),(7.5,1.15),(L-.32,1.15),(L+.15,0),(DR-.03,0),(DR,MV),(VO+15.6,MV),(VO+17,1),(ZT,1),(BARS*BAR,1)]);mus*=lvl[:,None]
# التلبية: تسجيل حقيقي، قراءة واحدة كاملة دون تعديل في الطبقة أو السرعة (تنقية خفيفة، وتنخفض قليلًا مع دخول الموسيقى)
v=flt(load('talbiyah.mp3'),75,'high');v*=.2/np.sqrt((v**2).mean())
i0=int((VO-.07+.2)*SR);v*=np.interp(np.arange(len(v))/SR+i0/SR-VO,[0,3.9,4.2],[1,1,.78])[:,None];bus['voice'][i0:i0+len(v)]+=v
_m,_v=mus[int((DR+.2)*SR):int((VO+16)*SR)],bus['voice'][int((DR+.2)*SR):int((VO+16)*SR)];print('talbiyah/music dB',round(float(10*np.log10((_v**2).mean()/(_m**2).mean())),1))
put('drum',imp(),L+.02,.5);put('fx',whoosh(.9,.6,200,4000),L-.45,.4)
for i in range(4):put('fx',bell([72,79,84,91][i],1.6),L+.05+i*.09,.16)
put('fx',riser(.3),DR-.3,.3);put('drum',imp(),DR,1.1);put('drum',crash(),DR,.6);put('drum',braam(24),DR,.45)
# الافتتاح: التقاء اللوحتين ثم انطلاقهما إلى الزوايا
put('fx',whoosh(1.0,.55,200,6000),.3,.5);put('fx',riser(1.35),.9,.45);put('fx',whoosh(1.5,.75,300,7500),.85,.6)
for i in range(6):put('fx',bell([74,77,81,84,86,89][i],.7),.95+i*.12,.12)
put('fx',whoosh(.8,.5,900,9000),1.65,.45)
put('drum',imp(),2.25,1);put('drum',braam(26),2.25,.7);put('drum',crash(),2.25,.5);put('fx',ping(880),2.27,.25)
for i in range(8):put('drum',taiko(60+i*4,.4),3+i*.1875,.2+.06*i)
put('fx',whoosh(.9,.6,300,8000),2.85,.75);put('fx',whoosh(.8,.7,500,9000),3.1,.6);put('drum',imp(),3.75,.85);put('fx',riser(.7),3.7,.4);put('fx',whoosh(1.0,.7,200,7000),3.9,.85)
for i in range(5):put('fx',bell([74,81,86,90,93][i],1.4),3.7+i*.05,.24)
# نبض القطاع الغربي
put('fx',heart(),at('kmap',2.2),1.1);put('fx',heart(),at('kmap',2.35),.7)
put('fx',whoosh(1.1,.8,200,5000),at('kmap',1.2),.7);put('fx',riser(.9),at('kmap',2.1),.7)
put('drum',imp(),at('kmap',3),1);put('drum',braam(26),at('kmap',3),.6);put('drum',crash(),at('kmap',3),.6)
for i in range(3):put('fx',ping([1174,1318,1568][i]),at('zjed',.25+i*.28),.25)
# فاصل الخريطة قبل التصاريح: دوران التوهج ثم انطباقه على القطاع
put('fx',whoosh(1.1,.8,300,7500),at('kz',-.1),.6);put('fx',riser(.9),at('kz',.05),.35);put('drum',imp(),at('kz',.95),.8);put('fx',ping(880),at('kz',.95),.25)
for n,_,tr in TL[1:]:
  t=at(n);big=tr=='dive' and n!='hajj';put('fx',whoosh(1.0 if big else .8,.6),t-(.6 if big else .45),.3 if tr=='dip' or n=='hajj' else .6)
  if tr!='dip' and n!='hajj':put('drum',imp(),t+.03,.55 if big else .32)
for n in('zjed','zmak','ztai'):
  o=1.5 if n=='zjed' else 0;put('fx',whoosh(1.2,.8,250,5500),at(n,.35+o),.5);put('drum',imp(),at(n,1+o),.6);put('fx',ping(1318),at(n,1.35+o),.22)
# صوت تصاعد لكل رقم يظهر: نبضات ونغمة صاعدتان مع دوران الخانات ثم رنة عند ثبات الرقم
# (المشهد، مدة الدوران، بدايات الأرقام داخل المشهد) — مطابقة لاستدعاءات odo في scenes.js و wide.js
NUM=[('kpi',1,[.5,.7,.9,1.1,1.3,1.5]),('jed',.9,[.15]),('jed',.75,[2.55,2.71,2.87,3.03]),('mak',.9,[.15]),('mak',.75,[1.85,2.01,2.17,2.33]),
 ('hajj',.85,[.25]),('hajj',.85,[3.63]),('hajj',.85,[7.0]),('hajj',.85,[10.38]),('tai',.9,[.15]),('tai',.75,[1.85,2.01,2.17,2.33]),
 ('permits',1,[10.9,11.05,11.2]),('donut',1.6,[.4]),('donut',.8,[1.6,1.9,2.2]),*[('types',.5,[1.68+i*1.35]) for i in range(5)],('types',.45,[8.27]),
 ('index',.9,[1.95]),('harvest',.75,[.4+i*.375 for i in range(6)])]
duck=np.ones(N,np.float32)
def blip(f):t=T(.05);return(np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)+.18*np.sin(6*np.pi*f*t))*np.exp(-t*75)*np.minimum(1,t*1500)
def countup(t,d,lands,g=1):
  n=max(10,int(d*24));z=T(d);u=z/d;f=330*2**(u*2)
  for j in range(n):v=j/n;put('fx',blip(700*2**(v*1.75)),t+d*v,g*(.3+.3*v),.35*np.sin(j*1.3))
  put('fx',(np.sin(2*np.pi*np.cumsum(f)/SR)+.35*np.sin(4*np.pi*np.cumsum(f)/SR))*(.25+.75*u)*np.minimum(1,(d-z)*40),t,.17*g)
  for k,l in enumerate(lands):
    q=[74,77,81,84,86,89][-len(lands):][k];put('fx',bell(q+12,.7),l,.34*g);put('fx',bell(q,.7),l,.22*g)
  a,b=int((t-.06)*SR),min(N,int((lands[-1]+.35)*SR));e=np.ones(b-a);r=int(.06*SR);h=int(.35*SR);e[:r]=np.linspace(0,1,r);e[-h:]=np.linspace(1,0,h);duck[a:b]=np.minimum(duck[a:b],1-.42*e)
# المستوى يتبع قوة الموسيقى حول الرقم ليُسمع بوضوح نفسه في كل المشاهد
_sos=butter(2,[600,3200],'band',fs=SR,output='sos');_mb=sosfilt(_sos,mus.mean(1))
_lv=lambda a,b:float(_mb[int(a*SR):int(b*SR)].std())
_rf=_lv(at('kpi',.5),at('kpi',2.5))
for n,d,s in NUM:
  t0=at(n,s[0]);z=at(n,s[-1])+d;k=float(np.clip(_lv(t0-.2,z)/_rf,1.3,1.85));countup(t0,z-t0,[at(n,q)+d for q in s],k)
for n,u in(('jed',2.1),('mak',1.4),('tai',1.4)):put('fx',whoosh(.6,.6,300,6000),at(n,u),.4)
for a in(3.375,6.75,10.125):put('fx',whoosh(.6,.6),at('hajj',a-.3),.35);put('drum',imp(),at('hajj',a+.03),.3)
def beep(f,d=.12):t=T(d);return np.sin(2*np.pi*f*t)*np.minimum(1,t*400)*np.minimum(1,(d-t)*200)
put('fx',beep(2100),at('permits',.75),.22)
for i in range(4):put('fx',beep(1650),at('permits',2.2+i*.32),.12)
for a,ok in((3.3,1),(7.1,0)):
  put('fx',whoosh(.6,.6),at('permits',a-.35),.45);put('fx',whoosh(.6,.5,900,9000),at('permits',a+.2),.25)
  for i in range(3):put('fx',beep(1900),at('permits',a+.65+i*.4),.13)
  if ok:
    for i in range(3):put('fx',bell([79,83,86][i],.8),at('permits',a+1.45+i*.09),.3)
    put('fx',whoosh(.8,.6,200,3000),at('permits',a+1.55),.4)
  else:
    for i in range(3):put('fx',np.sign(beep(185,.26))*.5+np.sign(beep(139,.26))*.4,at('permits',a+1.45+i*.36),.3)
  put('drum',imp(),at('permits',a+1.45),.6 if ok else .9)
put('fx',whoosh(.7,.6),at('permits',10.2),.4);put('drum',imp(),at('permits',10.9),.5)
for i in range(3):put('drum',taiko(80,.4),at('donut',1.6+i*.3),.4)
for i in range(3):put('fx',heart(),at('types',.05+i*.5),.9)
put('fx',riser(1.2),at('types',.35),.45)
for i in range(5):
  a=1.5+i*1.35;put('fx',whoosh(.6,.7,400,8000),at('types',a-.2),.4);put('drum',imp(),at('types',a+.05),.35);put('fx',whoosh(.5,.8,900,9000),at('types',a+.42),.25);put('fx',bell(86,.7),at('types',a+.84),.24);put('drum',taiko(76,.4),at('types',a+.84),.35)
put('drum',imp(),at('types',8.25),.8)
for i in range(5):put('fx',bell([74,77,81,84,86][i],.5),at('types',8.43+i*.09),.16)
for i in range(12):put('fx',bell(74+[0,2,3,5,7,8,10,12,14,15,17,19][i],.4),at('index',.35+i*.1),.12)
for i in range(6):put('fx',bell([74,77,79,81,84,86][i]+12,.5),at('harvest',.4+i*.375),.15);put('drum',taiko(76,.4),at('harvest',.4+i*.375),.3)
put('fx',whoosh(2.7,.9,150,4500),at('pride',.2),.7);put('drum',imp(),at('pride',2.8),.6)
put('fx',riser(1.4),at('end')-1.4,.35);put('fx',whoosh(1.1,.8),at('end',.3),.6);put('drum',imp(),at('end',1.25),.7);put('drum',imp(),at('end',3),.8);put('drum',crash(),at('end',3),.5)
def ir(d,k):t=T(d);x=flt(np.stack([ns(t),ns(t)],1)*np.exp(-t*k)[:,None],5500);return x/np.sqrt((x**2).sum(0))
def rev(x,g,h):return x+g*np.stack([fftconvolve(x[:,c],h[:,c])[:len(x)] for c in(0,1)],1)
hall,mosque=ir(2,3.4),ir(4.2,1.5)
fx=(rev(bus['drum'],.12,hall)*.42+rev(bus['fx'],.28,hall)*.38)[:N];vo=rev(bus['voice'],.12,mosque)[:N]
fx=flt(fx,34,'high');fx-=.4*flt(fx,130,o=1)
mus=mus*duck[:len(mus),None];x=mus+fx+vo;x/=np.sqrt((x**2).mean())/.2;x=np.tanh(x*1.05);f=int(.5*SR);x[-f:]*=np.linspace(1,0,f)[:,None]
x*=.6/np.abs(x).max();wavfile.write(HERE+'/music.wav',SR,(x*32767).astype(np.int16))
print('ok',N/SR,'voice/bed dB',round(20*np.log10(np.sqrt((vo[int((L)*SR):int((HJ+5)*SR)]**2).mean()/((mus+fx)[int(L*SR):int((HJ+5)*SR)]**2).mean())),1))
y=x.mean(1);print([(n,round(20*np.log10(np.sqrt((y[int(ST[n]*BAR*SR):int((ST[n]+b)*BAR*SR)]**2).mean())),1)) for n,b,_ in TL])
