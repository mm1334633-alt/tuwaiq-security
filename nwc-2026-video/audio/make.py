# موسيقى حماسية (تريلر هجين، 160 نبضة) ومؤثرات أصلية مولّدة برمجيًا بلا حقوق لطرف ثالث، متزامنة مع src/timeline.js
import numpy as np, os, re, json
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
HERE=os.path.dirname(os.path.abspath(__file__));src=open(HERE+'/../src/timeline.js',encoding='utf8').read()
BAR=float(re.search(r'BAR=([\d.]+)',src)[1]);TL=json.loads(re.search(r'TL=(\[.*\]);',src,re.S)[1]);ST={};bar=0
for n,b,tr in TL:ST[n]=bar;bar+=b
BARS=bar;SR=48000;B=BAR/4;N=int(BARS*BAR*SR);R=np.random.default_rng(11);at=lambda n,t=0:ST[n]*BAR+t
bus={k:np.zeros((N+SR*5,2),np.float32) for k in('drum','mus','fx','pad','lead')}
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
CH={'Dm':(38,[62,65,69]),'Bb':(34,[62,65,70]),'F':(41,[60,65,69]),'C':(36,[60,64,67]),'Gm':(43,[62,67,70]),'A':(33,[61,64,69]),'D':(38,[62,66,69]),'G':(43,[62,67,71])}
def ch(b):
  if b>=ST['end']:return['D','G','A','D'][min(3,b-ST['end'])]
  if b>=ST['chart']:return['Bb','C','Dm','Bb','F','C','Bb','C','A'][(b-ST['chart'])%9]
  return['Dm','Dm','Bb','C','Dm','Dm','F','A'][b%8] if b<ST['donut'] else['Dm','Bb','F','C'][b%4]
sec=lambda b,*n:any(ST[x]<=b<ST[x]+dict((a,c) for a,c,_ in TL)[x] for x in n)
E1=[2,0,1,0,2,0,1,2,0,1,2,0,1,2,0,1]
for b in range(BARS):
  t0=b*BAR;root,c=CH[ch(b)];k=0
  intro=sec(b,'hook');tit=sec(b,'title');km=sec(b,'kmap');kb=b-ST['kmap'];brk=sec(b,'hajj') and b-ST['hajj']==0;pr=sec(b,'pride') and b-ST['pride']<1;fin=b>=ST['donut'];last=b==BARS-1;pulse=km and kb in(3,4)
  lev=0 if intro or last else 1 if tit or(km and kb<2) else 0 if km and kb<5 else 2 if not fin else 3
  if brk or pr:lev=.5
  for n in c:put('pad',saw(n-(12 if lev<1 else 0),BAR,600 if intro else 1300 if lev<2 else 2400,.03,.3,.007,5),t0,.13)
  if lev>=1:
    for j in range(16):   # أوستيناتو وتري
      n=[c[0]-12,c[0],c[1]][0 if E1[j]==0 else E1[j]]+(12 if lev>=3 and j%4==2 else 0);put('mus',spic(n),t0+j*B/4,.5 if j%4==0 else .3,(-.45 if j%2 else .45))
    for j in(0,3,6,8,11,14):put('mus',saw(root,B*.42,520 if lev<3 else 900,.006,.08,.004,3),t0+j*B/4,.55)
  if lev>=2:
    for j in range(4):put('drum',kick(),t0+j*B,.75)
    for j in(1,3):put('drum',clap(b%3),t0+j*B,.62);put('drum',snare(),t0+j*B,.4)
    for j in range(8):put('drum',hat(j%2),t0+j*B/2,.42 if j%2 else .2,.3)
    for j,h,g in((0,0,.6),(1.5,1,.4),(2,0,.35),(2.5,1,.45),(3,1,.3),(3.5,1,.45),(3.75,1,.25)):put('drum',duff(h),t0+j*B,g,-.35)
    for j in(0,1.5,3):put('drum',taiko(66,.5),t0+j*B,.5)
  elif lev==1:
    for j in(0,.75,1.5,2,2.75,3.5):put('drum',taiko(70,.4),t0+j*B,.55);put('drum',duff(1),t0+j*B,.25)
  if lev>=3:
    for j in(0,1.5,2.5):
      for n in(c[0]-12,c[0],c[2]):put('mus',saw(n,B*.55,2600,.02,.15,.006,3),t0+j*B,.13)
  if lev>=2 and b%4==3:
    for j in range(8):put('drum',snare(),t0+2*B+j*B/4,.12+.05*j);put('drum',taiko(90+j*5,.3),t0+2*B+j*B/4,.25)
# لحن بطولي
MOT=[(0,74,1.5),(1.5,77,.5),(2,76,1),(3,74,1),(4,81,3),(7,79,1),(8,77,1.5),(9.5,79,.5),(10,77,1),(11,74,1),(12,76,4)]
def mel(b0,tr=0,g=.15,oc=(0,-12)):
  for q,n,d in MOT:
    for o in oc:put('lead',saw(n+tr+o,d*B*.94,3600,.04,.35,.008,5),b0*BAR+q*B,g)
for n in('jed','taif','donut'):mel(ST[n])
mel(ST['chart']);mel(ST['harvest'],0,.16)
for q,n,d in((0,74,2),(2,78,2),(4,79,2),(6,83,2),(8,81,2),(10,85,2),(12,86,6)):
  for o in(0,-12,-5 if n==86 else -12):put('lead',saw(n+o,d*B*.95,3600,.04,.6,.008,5),at('end')+q*B,.15)
# نبضات القلب مع نبض القطاع الغربي
q=2.1
while q<7.4:put('fx',heart(),at('kmap',q),.95);put('fx',heart(),at('kmap',q+.2),.6);q+=.75
put('fx',whoosh(1.5,.85,200,5000),at('kmap',2.65),.8);put('drum',braam(26),at('kmap',4.1),.85);put('drum',imp(),at('kmap',4.1),1);put('fx',riser(1.5),at('kmap',6.0),.6)
for q in(6.75,7.125,7.5):put('fx',ping(1174*(1+(q-6.75)*.35)),at('kmap',q),.35);put('drum',taiko(80,.5),at('kmap',q),.7)
# الافتتاح
put('drum',imp(),.18,.7);put('fx',ping(880),.8,.2);put('fx',whoosh(.9,.85,200,6000),1.75,.8)
for i,q in enumerate((3,3.375,3.75)):put('drum',imp(),q,.75);put('drum',braam(26+[0,3,7][i]),q,.35)
put('fx',riser(1.2),3.3,.4)
cuts=[ST[n]*BAR for n,_,_ in TL[1:]]
for n,_,tr in TL[1:]:
  t=at(n)
  if tr!='none':put('fx',whoosh(),t-.45,.65)
  put('drum',imp(),t+.02,.6);put('drum',crash(),t+.02,.5)
for n in('title','jed','mak','taif','donut','types','chart','pride','end'):put('drum',braam(26),at(n),.5)
for n,d in(('donut',1.5),('chart',1.5),('end',1.5),('jfly',1.2),('hajj',.9),('types',.75)):put('fx',riser(d),at(n)-d,.6)
for n in('jfly','mfly','tfly'):put('fx',whoosh(1.1,.8,250,5500),at(n,.1),.6);put('drum',imp(),at(n,1.125),.7);put('fx',ping(1318),at(n,1.125),.3)
def count(t,d=.95):
  for j in range(20):put('fx',tick(),t+(1-(1-j/20)**.5)*d,.16,.3*np.sin(j))
  for i,n in enumerate((86,93)):put('fx',bell(n,1.0),t+d+i*.06,.22,.3)
for n in('jed','mak','taif','cams','gate','resp','drill'):count(at(n,.2))
count(at('donut',.35),1.5)
for n,a,s in(('jed',3,.375),('mak',2.625,.28),('taif',3,.375)):
  for i in range(4):put('fx',bell(81+[0,3,5,8][i],.6),at(n,a+i*s),.25);put('drum',taiko(85,.4),at(n,a+i*s),.5)
for i in range(1,4):put('drum',imp(),at('hajj',i*BAR),.55);put('fx',bell(86,1.2),at('hajj',i*BAR+.7),.2)
for i in range(5):put('drum',imp(),at('types',.75+i*.75),.55);put('fx',whoosh(.35,.8,500,8000),at('types',.45+i*.75),.5)
for i in range(6):put('fx',bell([74,77,79,81,84,86][i]+12,.6),at('harvest',.375+i*.375),.22)
t=T(2.8);put('fx',flt(np.sin(2*np.pi*np.cumsum(640+260*np.sin(2*np.pi*.8*t))/SR)*np.minimum(1,t*3)*np.minimum(1,(2.8-t)*2),1800),at('drill',.1),.08)
put('drum',imp(),at('end',3*BAR),.6)
t=T(2.2);ir=flt(np.stack([ns(t),ns(t)],1)*np.exp(-t*3.1)[:,None],6000);ir/=np.sqrt((ir**2).sum(0))
def rev(x,g):return x+g*np.stack([fftconvolve(x[:,c],ir[:,c])[:len(x)] for c in(0,1)],1)
duck=np.zeros(N+SR*5)
for c in cuts+[at('kmap',4.1)]:
  i=int(c*SR);k=np.exp(-np.arange(int(.5*SR))/SR/.13);duck[i:i+len(k)]=np.maximum(duck[i:i+len(k)],k[:len(duck)-i])
mus=rev(bus['mus'],.22)*1.25+rev(bus['pad'],.5)*.9+rev(bus['lead'],.4)*1.45;mus*=(1-.5*duck)[:,None]
x=(rev(bus['drum'],.12)*.92+mus+rev(bus['fx'],.28)*.95)[:N]
x=flt(x,32,'high');x=x-.5*flt(x,130,o=1)+.75*flt(x,1200,'high',1)+.7*flt(x,4000,'high',1)  # توازن لسماعات الجوال
x/=np.sqrt((x**2).mean())/.2;x=np.tanh(x*1.1);f=int(.6*SR);x[-f:]*=np.linspace(1,0,f)[:,None]**1.5
x*=.6/np.abs(x).max();wavfile.write(HERE+'/music.wav',SR,(x*32767).astype(np.int16));print('ok',N/SR,BARS)
y=x.mean(1);F=np.fft.rfftfreq(len(y),1/SR);p=abs(np.fft.rfft(y))**2
print([(a,round(10*np.log10(p[(F>=a)&(F<b)].sum()/p.sum()),1)) for a,b in((30,120),(120,500),(500,2000),(2000,6000),(6000,16000))]);print('RMS/scene',[(n,round(20*np.log10(np.sqrt((y[int(ST[n]*BAR*SR):int((ST[n]+b)*BAR*SR)]**2).mean())),1)) for n,b,_ in TL])
