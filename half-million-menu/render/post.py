"""إطارات الرندر -> فيديو متكرر + بخار/ضباب بارد. post.py id..."""
import numpy as np,subprocess,sys,glob,os
from PIL import Image
W,H,F=432,522,20;D=os.path.dirname(os.path.abspath(__file__));R3=D+'/out/';OUT=D+'/../assets/p/';os.makedirs(OUT,exist_ok=True)
def field(seed,h=512,w=432,b=2.6):
    r=np.random.default_rng(seed);f=np.fft.fft2(r.standard_normal((h,w)));y=np.fft.fftfreq(h)[:,None]*h/1.0;x=np.fft.fftfreq(w)[None]*w*1.6;k=np.hypot(x*1.0,y*1.7);k[0,0]=1
    g=np.real(np.fft.ifft2(f*k**(-b/1.35)*(k>1.5)));g=(g-g.mean())/g.std();return g
N1,N2,N3=field(1),field(2),field(3)
YY,XX=np.mgrid[0:H,0:W].astype('f4')
def samp(n,x,y):
    h,w=n.shape;x0=np.floor(x).astype(int);y0=np.floor(y).astype(int);fx=x-x0;fy=y-y0
    g=lambda a,b:n[b%h,a%w];return (g(x0,y0)*(1-fx)+g(x0+1,y0)*fx)*(1-fy)+(g(x0,y0+1)*(1-fx)+g(x0+1,y0+1)*fx)*fy
def steam(u,cx,y0,rx,amp=.62,up=1,height=330):
    """بخار يتصاعد (up=1) أو ضباب بارد ينزل (up=-1)، u من 0 إلى 1 ويتكرر بلا قطع"""
    d=(y0-YY)*up;t=np.clip(d/height,0,1);wx=22*samp(N2,XX*.8,YY+up*512*u)*(.25+t*1.3)
    q=samp(N1,(XX-wx)*1.5,YY*.8+up*512*u);q2=samp(N3,(XX+wx)*1.1+90,YY*.7+up*1024*u)
    a=np.clip(.62+.33*q+.26*q2,0,1.5)**1.2;wid=rx*(.62+.75*t);m=np.exp(-((XX-cx-wx*.8)/wid)**2*1.5)*(np.clip(d/26,0,1) if up>0 else np.clip(d/170,0,1)**1.4)*(1-t)**1.1*(1 if up>0 else .25+.9*np.clip(np.abs(XX-cx)/rx,0,1))
    return np.clip(a*m*amp,0,.86)[...,None]
def read(k,fps,n):
    if k=='cookies' or (k[0]=='b' and k!='brownies'):
        a=np.stack([np.asarray(Image.open(p).convert('RGB').resize((W,H),Image.LANCZOS)) for p in sorted(glob.glob(f'{R3}{k}/*.png'))]).astype('f4');return a[(np.arange(int(len(a)*F/(2*fps)))*2*fps/F).astype(int)]
    p=subprocess.run(['ffmpeg','-v','error','-framerate',str(fps),'-i',f'{R3}{k}/%03d.png','-vf',f'minterpolate=fps={F}:mi_mode=mci:mc_mode=aobmc:vsbmc=1:scd=none,scale={W}:{H}','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True,check=True).stdout
    return np.frombuffer(p,'u1').reshape(-1,H,W,3).astype('f4')
def fit(im,z=1,cx=.5,cy=.5):
    w,h=im.size;s=max(W/w,H/h)*z;bw,bh=W/s,H/s;x=(w-bw)*cx;y=(h-bh)*cy;return np.asarray(im.resize((W,H),Image.LANCZOS,box=(x,y,x+bw,y+bh))).astype('f4')
def save(k,fr,poster):
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(F),'-i','-','-an','-c:v','libx264','-crf','26','-preset','slow','-pix_fmt','yuv420p','-profile:v','main','-movflags','+faststart',f'{OUT}{k}.mp4'],stdin=subprocess.PIPE)
    fr=np.clip(fr,0,255).astype('u1');p.stdin.write(fr.tobytes());p.stdin.close();p.wait();Image.fromarray(fr[poster]).save(f'{OUT}{k}.jpg',quality=82,progressive=True)
def loop(f,n=9):
    f=f.copy();a=np.linspace(0,1,n+2)[1:-1][:,None,None,None];f[-n:]=f[-n:]*(1-a)+f[:n]*a;return f[n:] if False else np.concatenate([f[n:-n],f[-n:]])
over=lambda f,s,c=(255,252,247):f*(1-s)+np.array(c,'f4')*s
SMALL=dict(flatwhite=.9,cortado=.8,piccolo=.74,espresso=.66)
PHOTO=dict(cheesecake='c-cheesecake',strawberry='c-strawberry',passion='c-passion',vanilla='c-vanilla',taif='c-taif')
HOT='signature latte cappuccino flatwhite cortado piccolo espresso americano hotchoc dripbr dripet'.split()
def make(k):
    if k in HOT:
        b=np.asarray(Image.open(f'{R3}{k}/000.png').convert('RGB').resize((W,H),Image.LANCZOS)).astype('f4');s=SMALL.get(k,1);y=H*(.5-.0)+ (0.80-1.24*s)*H*.36
        f=np.stack([over(b,steam(i/90,W/2,y+8,105*s,1.0,1,370),(255,255,255)) for i in range(90)]);return save(k,f,20)
    if k in PHOTO:
        im=Image.open(f'{D}/../assets/{PHOTO[k]}.jpg').convert('RGB');n=100;f=[]
        for i in range(n):
            u=i/n;z=1.09-.09*np.cos(u*2*np.pi);b=fit(im,z,.5+.25*np.sin(u*2*np.pi),.45)
            if k!='cheesecake':b=over(b,steam(u,W/2,H*(.34 if k!='taif' else .22),210,.8,-1,400),(255,255,255))
            f.append(b)
        return save(k,np.stack(f),0)
    box=k[0]=='b' and k!='brownies'
    fps,hold,cold=(5,0,1) if k=='coldbrew' else (8,26,0) if box else (7,8,0) if k in('brownies','caramelbites','cookies','hotcookie','tiramisu','datepudding','chocpudding') else (8,14,1)
    f=read(k,fps,0)
    if hold:f=np.concatenate([f,np.repeat(f[-1:],hold,0)])
    if k!='coldbrew':f=loop(f)
    n=len(f)
    if cold:f=np.stack([over(f[i],steam(i/n,W/2,H*.36,200,.7,-1,400),(255,255,255)) for i in range(n)])
    save(k,f,int(n*.62) if k!='coldbrew' else 0)
if __name__=='__main__':
    for k in sys.argv[1:]:make(k);print(k,os.path.getsize(OUT+k+'.mp4')//1024,'KB',flush=True)
