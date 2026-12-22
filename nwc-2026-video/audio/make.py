# موسيقى ومؤثرات أصلية مولّدة برمجيًا (بلا حقوق لطرف ثالث) متزامنة مع القطعات
import numpy as np, os
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
SR=48000;BAR=5/3;B=BAR/4;R=np.random.default_rng(7);BARS=43;N=int(BARS*BAR*SR)
bus={k:np.zeros((N+SR*4,2)) for k in('drum','mus','fx','pad')}
def flt(x,f,k='low',o=2):return sosfilt(butter(o,f,k,fs=SR,output='sos'),x,axis=0)
def put(b,x,t,g=1,p=0):
  i=int(t*SR)
  if i<0:x=x[-i:];i=0
  if x.ndim==1:x=np.stack([x*np.cos((p+1)*np.pi/4),x*np.sin((p+1)*np.pi/4)],1)*1.414
  n=min(len(x),len(bus[b])-i)
  if n>0:bus[b][i:i+n]+=x[:n]*g
def T(d):return np.arange(int(d*SR))/SR
def env(t,a,d):return np.minimum(1,t/a)*np.exp(-t/d)
def taiko(f=62,d=.5):t=T(1.4);return np.tanh(2.2*np.sin(2*np.pi*(f*t+f*.55*(1-np.exp(-t*24))/2.4*.9))*np.exp(-t/d*2))*.8+flt(R.standard_normal(len(t)),900)*np.exp(-t*38)*.6
def clap():t=T(.35);x=flt(R.standard_normal(len(t)),[900,5200],'band');e=sum(np.where(t>=o,np.exp(-(t-o)*(90 if o<.03 else 22)),0) for o in(0,.012,.024,.034));return x*e*.6
def duff(hi=0):t=T(.4);return np.sin(2*np.pi*(235 if hi else 125)*t*(1+.25*np.exp(-t*50)))*np.exp(-t*(20 if hi else 12))*.7+flt(R.standard_normal(len(t)),3000 if hi else 1200)*np.exp(-t*60)*.4
def hat(d=.03):t=T(.15);return flt(R.standard_normal(len(t)),8000,'high')*np.exp(-t/d)*.35
def imp():t=T(3.2);x=np.sin(2*np.pi*(38*t+55*(1-np.exp(-t*9))/9))*np.exp(-t*1.5);return np.tanh(1.8*x)+flt(R.standard_normal(len(t)),420)*np.exp(-t*4)*1.6+flt(R.standard_normal(len(t)),2500)*np.exp(-t*16)*.5
def whoosh(d=.9,pk=.55,lo=300,hi=5000):
  t=T(d);u=t/d;e=np.where(u<pk,(u/pk)**2.4,((1-u)/(1-pk))**1.6);x=R.standard_normal((len(t),2));a=flt(x,[lo,lo*4],'band');b=flt(x,[hi*.4,hi],'band');return (a*(1-e)[:,None]+b*e[:,None])*e[:,None]
def splash():t=T(1.3);x=flt(R.standard_normal((len(t),2)),[500,6500],'band')*np.exp(-t*4.5)[:,None]*.7;
def drop(f=700):t=T(.3);return np.sin(2*np.pi*(f*t+f*3.2*t*t))*np.exp(-t*15)*np.minimum(1,t*300)
def bell(f,d=1.2):t=T(d*2);return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-t/d*q) for r,a,q in((1,1,2.5),(2.01,.5,4),(3.02,.25,7),(5.4,.12,12)))*np.minimum(1,t*400)
def tick():t=T(.03);return np.sin(2*np.pi*2100*t)*np.exp(-t*190)
def riser(d):t=T(d);u=t/d;x=R.standard_normal((len(t),2));y=flt(x,[2500,9000],'band')*(u**2.6)[:,None]*.6;f=180*2**(u*2.2);return y+(np.sin(2*np.pi*np.cumsum(f)/SR)*u**2.5*.25)[:,None]
def saw(f,d,det=.006,n=5,cut=2200,a=.02,r=.25):
  t=T(d+r);o=[]
  for s in(0,1):
    x=sum(2*((f*(1+det*(k-n//2)/(n//2 or 1))*t+R.random())%1)-1 for k in range(n))/n;o.append(x)
  x=flt(np.stack(o,1),cut);e=np.minimum(1,t/a)*np.where(t<d,1,np.exp(-(t-d)/(r/4)));return x*e[:,None]
def pluck(f,d=.35):t=T(d*2);x=flt(2*((f*t)%1)-1,min(9000,f*7));return x*np.exp(-t/d*2.6)*np.minimum(1,t*500)
m=lambda n:440*2**((n-69)/12)
# مقامية ري صغير ← فا/ري كبير في الخاتمة
CH={'Dm':(38,[62,65,69]),'Bb':(34,[62,65,70]),'F':(41,[60,65,69]),'C':(36,[60,64,67]),'Gm':(43,[62,67,70]),'A':(33,[61,64,69]),'D':(38,[62,66,69]),'G':(43,[62,67,71])}
prog=['Dm']*3+['Bb','C','C']+['Dm','Dm','Bb','Bb','F','F','C','C']+['Dm','Dm','Bb','Bb','Gm','Gm','A','A']+['Dm','Dm','Bb','Bb','F','F','C','C']+['Bb','C','Dm']+['Bb','F','C']+['Bb','C','A']+['D','G','D','D']
assert len(prog)==BARS,len(prog)
MON=lambda b:6<=b<30
for b,c in enumerate(prog):
  t0=b*BAR;root,ch=CH[c];big=b>=18
  for n in ch:put('pad',saw(m(n-12 if b<6 else n),BAR,cut=700 if b<3 else 1500 if b<18 else 2300),t0,.13 if b<3 else .12)
  if b>=4:
    for k,s in enumerate([1,0,0,1,0,0,1,0]):
      if s and b<42:put('mus',saw(m(root),B*.8,n=3,cut=420,r=.1),t0+k*B/2,.42)
    if b<42:
      for k in range(8):
        n=(ch+[ch[0]+12])[[0,1,2,3,2,1,2,3][k]]+(12 if big and k%2 else 0);put('mus',pluck(m(n)),t0+k*B/2,.13,(-.5 if k%2 else .5))
  if MON(b) or 30<=b<36 or 39<=b<42:
    for k,g in((0,1),(1.5,.55),(2.5,.7)):put('drum',taiko(),t0+k*B,.62*g)
    put('drum',clap(),t0+2*B,.5);put('drum',taiko(95,.3),t0+3.5*B,.3)
    for k in range(8):put('drum',duff(k in(3,6)),t0+k*B/2,.34 if k in(0,3,4,6) else .13,.3*(-1)**k)
    if b>=12:
      for k in range(16):put('drum',hat(),t0+k*B/4,.22 if k%4==2 else .1,.4)
  if b>=18 and b<42 and not 36<=b<38:   # نحاسيات انتصارية
    for n in(ch[0]-12,ch[2]-12,ch[0]):put('mus',saw(m(n),B*1.4,n=3,cut=1900,a=.03),t0,.13)
    put('mus',saw(m(ch[1]),B*.8,n=3,cut=2100),t0+2.5*B,.13)
mel=[(30,0,74,2),(30,2,77,2),(31,0,79,3),(31,3,76,1),(32,0,81,4),(33,0,82,2),(33,2,81,2),(34,0,77,3),(34,3,79,1),(35,0,79,4),(36,0,74,2),(36,2,77,2),(37,0,79,2),(37,2,76,2),(38,0,81,4),(39,0,86,3),(39,3,81,1),(40,0,83,2),(40,2,79,2),(41,0,81,2),(41,2,78,2),(42,0,86,4)]
for b,k,n,d in mel:
  for o in(0,-12):put('mus',saw(m(n+o),d*B*.95,n=5,cut=3000,a=.05,r=.4),b*BAR+k*B,.15)
# المؤثرات على القطعات
cuts=np.cumsum([3,3]+[2]*12+[3,3,3]);
for i,c in enumerate(cuts):
  t=c*BAR;put('fx',whoosh(.95,.6),t-.5,.5);put('drum',imp(),t+.03,.55 if i%2==0 else .4)
for i in range(12):
  t=(6+i*2)*BAR
  for j in range(22):u=(j/22)**.55 if i!=6 else j/22;put('fx',tick(),t+.25+(1-(1-j/22)**.5)*1.0,.12,.3*np.sin(j))
  for q,n in enumerate((74,81)):put('fx',bell(m(n+12)),t+1.25+q*.07,.17,.3)
  put('fx',drop(500+i*45),t+1.42,.2,-.3)
put('fx',drop(420),1.25,.7);put('drum',imp(),1.25,.8);t=T(1.4);put('fx',flt(R.standard_normal((len(t),2)),[500,6000],'band')*np.exp(-t*4.2)[:,None],1.25,.5)
put('fx',whoosh(1.2,.95,200,3000),.1,.35)
for q in(2.95,3.6,4.3):put('fx',bell(m(86),.8),q,.12)
put('fx',riser(1.6),3.4,.5);put('drum',imp(),5+.83,.7);put('fx',riser(1.6),8.35,.5);put('fx',riser(3.2),(30*BAR)-3.2,.45);put('fx',riser(1.7),39*BAR-1.7,.6)
t=T(3.0);s=np.sin(2*np.pi*np.cumsum(620+260*np.sin(2*np.pi*.8*t))/SR)*np.minimum(1,t*3)*np.minimum(1,(3-t)*2);put('fx',flt(s,1600),24*BAR+.1,.07)
for q in(.35,.75,1.25,1.75,2.2):t=T(1);put('fx',flt(R.standard_normal(len(t)),1800)*np.exp(-t*7)+0,22*BAR+q,.5,np.sin(q*9)*.6)
for i in range(6):put('fx',bell(m([74,76,77,79,81,86][i]+12),.7),33*BAR+.4+i*.417,.2);put('drum',taiko(80),33*BAR+.4+i*.417,.45)
put('drum',imp(),39*BAR,.9);put('drum',imp(),42*BAR,.8)
# ريفيرب
t=T(2.4);ir=flt(R.standard_normal((len(t),2))*np.exp(-t*2.9)[:,None],5000);ir/=np.sqrt((ir**2).sum(0))
def rev(x,g):return x+g*np.stack([fftconvolve(x[:,c],ir[:,c])[:len(x)] for c in(0,1)],1)
hits=np.zeros(N+SR*4);
for c in list(cuts*BAR)+[1.25]:
  i=int(c*SR);k=np.exp(-np.arange(int(.5*SR))/SR/.16);hits[i:i+len(k)]=np.maximum(hits[i:i+len(k)],k[:len(hits)-i])
mus=rev(bus['mus'],.35)+rev(bus['pad'],.6);mus*=(1-.55*hits)[:,None]
x=(rev(bus['drum'],.16)*1.0+mus*1.15+rev(bus['fx'],.3)*.9)[:N]
x=flt(x,32,'high');x=x-.55*flt(x,140,o=1)+1.1*flt(x,900,'high',1)+1.3*flt(x,3500,'high',1)  # توازن لسماعات الجوال
x/=np.sqrt((x**2).mean())/.2;x=np.tanh(x*1.05)
f=int(.5*SR);x[-f:]*=np.linspace(1,0,f)[:,None]**1.5
x*=.70/np.abs(x).max();wavfile.write(os.path.join(os.path.dirname(os.path.abspath(__file__)),'music.wav'),SR,(x*32767).astype(np.int16));print('ok',N/SR)
