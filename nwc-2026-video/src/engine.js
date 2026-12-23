// ?wide ← النسخة العرضية 1920×1080 (تخطيطها في wide.js)
const WD=/wide/.test(location.search),W=WD?1920:1080,H=WD?1080:1920,FPS=30;
const C={night:'#021424',navy:'#04263F',deep:'#07507A',aqua:'#35BDEB',foam:'#E3F5F9',sand:'#1FC4AE',green:'#0B7A43',mint:'#58D68D',rose:'#FF7FA5',red:'#FF4B3E',white:'#fff'};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k,TAU=Math.PI*2;
const E={lin:x=>x,out:x=>1-(1-x)**3,out5:x=>1-(1-x)**5,in:x=>x**3,io:x=>x<.5?4*x**3:1-(-2*x+2)**3/2,back:x=>x<=0?0:1+2.2*(x-1)**3+1.2*(x-1)**2,expo:x=>x>=1?1:1-2**(-10*x)};
const P=(t,a,d,e='out')=>E[e](cl((t-a)/d));
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const AR=s=>String(s).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]).replace(/([٠-٩]),(?=[٠-٩])/g,'$1،').replace(/([٠-٩])\.(?=[٠-٩])/g,'$1٫').replace(/%/g,'٪');
const mk=(w=W,h=H)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d',{alpha:true})};
const rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`};
const paths={};const ip=n=>paths[n]||(paths[n]=new Path2D(ICONS[n]));
function icon(g,n,x,y,s,col,rot=0){if(s<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(s/256,s/256);g.translate(-128,-128);g.fillStyle=col;g.fill(ip(n));g.restore()}
// حروف Arial العربية صغيرة: تكبير تدريجي للمقاسات دون 90
const FZ=z=>z*(1+.14*Math.max(0,Math.min(1,(90-z)/40)));
function txt(g,s,x,y,z,col,o={}){g.save();g.font=`${o.w||700} ${FZ(z)}px NWC`;g.direction='rtl';g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.fillStyle=col;if(o.al!=null)g.globalAlpha*=o.al;g.fillText(AR(s),x,y);g.restore()}
const tw=(g,s,z,w=700)=>{g.save();g.font=`${w} ${FZ(z)}px NWC`;g.direction='rtl';const m=g.measureText(AR(s)).width;g.restore();return m};
// سطر يصعد من خلف قناع
function rise(g,s,x,y,z,col,t,o={}){const k=P(t,o.at||0,o.d||.5,'out5');if(k<=0)return;g.save();g.beginPath();g.rect(0,y-z*1.15,W,z*1.75);g.clip();txt(g,s,x,y+(1-k)*z*1.7,z,col,o);g.restore()}
// كلمات متتابعة
function words(g,s,x,y,z,col,t,o={}){const ws=s.split(' '),sp=z*.27,wd=ws.map(w=>tw(g,w,z,o.w||900)),tot=wd.reduce((a,b)=>a+b)+sp*(ws.length-1);let cx=x+tot/2;
 ws.forEach((w,i)=>{const k=P(t,(o.at||0)+i*(o.st||.1),.45,'back'),a=cl((t-(o.at||0)-i*(o.st||.1))/.18);if(a>0){g.save();g.globalAlpha*=a;g.translate(cx-wd[i]/2,y+(1-k)*60);g.scale(.7+.3*k,.7+.3*k);txt(g,w,0,0,z,(o.hi||[]).includes(i)?(o.hc||C.sand):col,{w:o.w||900});g.restore()}cx-=wd[i]+sp})}
// عدّاد أسطواني
function odo(g,str,cx,y,z,col,t,o={}){const s=AR(str),at=o.at||0,d=o.d||1;g.save();g.font=`900 ${z=FZ(z)}px NWC`;g.textBaseline='alphabetic';g.textAlign='center';g.direction='ltr';
 const D='٠١٢٣٤٥٦٧٨٩',mw=Math.max(...[...D].map(c=>g.measureText(c).width));let chars=[...s];const pc=chars.at(-1)=='٪';if(pc){chars.pop();chars.unshift('٪')}
 const ws=chars.map(c=>{const w=g.measureText(c).width;return D.includes(c)?lerp(mw,mw*(c=='٠'?.68:c=='١'?.74:.95),P(t,at+d*.6,d*.5,'io')):w+z*.02});let x=cx-ws.reduce((a,b)=>a+b)/2;
 const pop=1+.09*Math.exp(-Math.max(0,t-at-d)*7)*(t>at+d?1:0);g.translate(cx,y-z*.36);g.scale(pop,pop);g.translate(-cx,-(y-z*.36));
 g.beginPath();g.rect(0,y-z*.98,W,z*1.26);g.clip();g.fillStyle=col;const n=chars.length;
 chars.forEach((c,i)=>{const X=x+ws[i]/2;x+=ws[i];const st=at+i*.05,a=cl((t-st)/.15);if(a<=0)return;
  if(!D.includes(c)){const k=P(t,st,.4,'back');g.globalAlpha=a;g.fillText(c,X,y+(1-k)*z*.5);return}
  const dg=D.indexOf(c),spin=10*(1+Math.ceil(i/2))+dg,p=spin*E.out5(cl((t-st)/(d-(n-1-i)*.03+.12))),v=spin-p,b=Math.floor(p),f=p-b;
  for(let j=-1;j<=1;j++){const q=b+j;if(q<0)continue;const yy=(q-p)*z*1.12;g.globalAlpha=a*cl(1-Math.abs(yy)/(z*1.05));g.fillText(D[q%10],X,y-yy*-1);if(v>2.5){g.globalAlpha*=.35;g.fillText(D[q%10],X,y+yy+z*.12);g.fillText(D[q%10],X,y+yy-z*.12)}}
 });g.restore()}
function glow(g,x,y,r,col,a=1){if(a<=0||r<=0)return;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,rgba(col,a));q.addColorStop(.4,rgba(col,a*.35));q.addColorStop(1,rgba(col,0));g.save();g.globalCompositeOperation='lighter';g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()}
function lin(g,x0,y0,x1,y1,...s){const q=g.createLinearGradient(x0,y0,x1,y1);s.forEach(([o,c])=>q.addColorStop(o,c));return q}
function ring(g,x,y,r,w,col,a=1,sy=1){if(r<=0||a<=0)return;g.save();g.globalAlpha*=a;g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.ellipse(x,y,r,r*sy,0,0,TAU);g.stroke();g.restore()}
function shock(g,x,y,t,at,col,R=700,sy=1){for(let i=0;i<3;i++){const k=(t-at-i*.09)/.9;if(k>0&&k<1)ring(g,x,y,R*E.out(k),16*(1-k)+1,col,(1-k)*(.8-.2*i),sy)}}
function rr(g,x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function shieldP(x,y,s){const p=new Path2D();p.moveTo(x,y-s*1.15);p.bezierCurveTo(x+s*.3,y-s*.9,x+s*.65,y-s*.82,x+s*.95,y-s*.8);p.bezierCurveTo(x+s*1.02,y+s*.1,x+s*.75,y+s*.8,x,y+s*1.2);p.bezierCurveTo(x-s*.75,y+s*.8,x-s*1.02,y+s*.1,x-s*.95,y-s*.8);p.bezierCurveTo(x-s*.65,y-s*.82,x-s*.3,y-s*.9,x,y-s*1.15);p.closePath();return p}
function burst(g,x,y,t,at,n,col,o={}){const q=t-at;if(q<0||q>(o.life||1.3))return;const L=o.life||1.3;for(let i=0;i<n;i++){const a=o.up?-Math.PI/2+(rnd(i+at*9)-.5)*2.2:rnd(i+at*9)*TAU,v=(o.v||900)*(.35+.65*rnd(i*3+5)),k=q/L;const X=x+Math.cos(a)*v*(1-Math.exp(-2.4*q))/2.4*1.6,Y=y+Math.sin(a)*v*(1-Math.exp(-2.4*q))/2.4*1.6+(o.gr??700)*q*q*.5;g.globalAlpha=cl(1-k)**.7;g.fillStyle=Array.isArray(col)?col[i%col.length]:col;const s=(o.s||9)*(.4+rnd(i*7))*(1-k*.5);g.beginPath();g.arc(X,Y,s,0,TAU);g.fill()}g.globalAlpha=1}
// الصور
const IM={};let GR;
function photo(g,n,x,y,w,h,z=1,px=.5,py=.5){const i=IM[n],s=Math.max(w/i.width,h/i.height)*z,sw=w/s,sh=h/s;g.imageSmoothingQuality='high';g.drawImage(i,(i.width-sw)*px,(i.height-sh)*py,sw,sh,x,y,w,h)}
function grade(img,tint,a){const g=mk(img.width,img.height);g.filter='contrast(1.12) saturate(.85)';g.drawImage(img,0,0);g.filter='none';g.globalCompositeOperation='color';g.globalAlpha=a;g.fillStyle=tint;g.fillRect(0,0,9999,9999);g.globalCompositeOperation='soft-light';g.globalAlpha=.5;g.fillRect(0,0,9999,9999);return g.canvas}
const TINT={g_tank:['#0a5f9a',.05],g_room:['#0a5f9a',.05],g_patrol:['#0a5f9a',.05],g_permit:['#0a5f9a',.03],g_cam:['#0a5f9a',.05],g_walk:['#0a5f9a',.03],g_mina:['#0a5f9a',.03],g_taif:['#0e8f83',.08],jed_night:['#1267a8',.1],jed_sunset:['#e0903a',.2],jed_old:['#c98a4e',.15],haram:['#1f7f9a',.2],haram_road:['#1f7f9a',.3],khaif:['#c9a25e',.25],haram_top:['#1f7f9a',.25],mountains:['#b0607e',.3],drill14:['#0a5f8a',.35],hat04:['#0a5f8a',.12],valve05:['#0a6f9a',.2]};
async function loadAll(){
 const names='jed_night jed_sunset haram haram_top warehouse treat07 g_tank g_room g_patrol g_permit g_cam g_walk g_mina g_taif'.split(' ');
 await Promise.all(names.map(async n=>{const i=new Image();i.src=`img/${n}.jpg`;await i.decode();IM[n]=grade(i,...(TINT[n]||['#0a6f9a',.45]))}));
 await Promise.all([400,700,900].map(w=>document.fonts.load(`${w} 60px NWC`,'أبجد ٠١٢٪٬ 0A')));
 const tint=(i,c)=>{const g=mk(i.width,i.height);g.drawImage(i,0,0);g.globalCompositeOperation='source-in';g.fillStyle=c;g.fillRect(0,0,9999,9999);return g.canvas};
 {const i=new Image();i.src='img/people.jpg';await i.decode();IM.people=i}
 await Promise.all(['mark','wordmark','squad_fg'].map(async n=>{const i=new Image();i.src=`img/${n}.png`;await i.decode();IM[n]=i;IM[n+'_d']=tint(i,'#0C2F63')}));
 GR=[0,1,2,3].map(k=>{const g=mk(540,960),d=g.createImageData(540,960);for(let i=0;i<d.data.length;i+=4){const v=rnd(i*.37+k*999)*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=16}g.putImageData(d,0,0);return g.canvas});
}
// خلفيات
const TH={night:{bg:['#021424','#063A5C'],ink:'#fff',sub:'#A9DCEB',ac:C.aqua,water:'#0D8FBF'},foam:{bg:['#F3FBFD','#BDE6F0'],ink:C.navy,sub:'#1C5B7C',ac:'#0788B8',water:'#17B1DA'},
 aqua:{bg:['#12B4DC','#0679A8'],ink:'#fff',sub:'#D9F6FD',ac:C.white,water:'#045078'},green:{bg:['#02301C','#0A6B3C'],ink:'#fff',sub:'#BFF0D2',ac:C.mint,water:'#14A05A'},gold:{bg:['#031B2E','#0A4A6E'],ink:'#fff',sub:'#FFE3A6',ac:C.sand,water:'#0FA3D4'},
 ember:{bg:['#0B1722','#123246'],ink:'#fff',sub:'#D6E6EE',ac:C.sand,water:'#0D7FAE'}};
function bg(g,th,t){const T=TH[th];g.fillStyle=lin(g,0,0,300,H,[0,T.bg[0]],[1,T.bg[1]]);g.fillRect(0,0,W,H);
 g.save();g.globalCompositeOperation=th=='foam'?'source-over':'lighter';for(let i=0;i<6;i++){const x=-200+i*260+Math.sin(t*.5+i)*70;g.fillStyle=lin(g,x,0,x+420,1500,[0,`rgba(255,255,255,${th=='foam'?.5:.045})`],[1,'rgba(255,255,255,0)']);g.beginPath();g.moveTo(x,-10);g.lineTo(x+90+i*14,-10);g.lineTo(x+640,1500);g.lineTo(x+380,1500);g.fill()}g.restore()}
let SM;function seam(g,th,t,y0,y1){SM=SM||mk();SM.globalCompositeOperation='source-over';bg(SM,th,t);SM.globalCompositeOperation='destination-in';SM.fillStyle=lin(SM,0,y0,0,y1,[0,'rgba(0,0,0,0)'],[1,'#000']);SM.fillRect(0,0,W,H);g.drawImage(SM.canvas,0,y0,W,H-y0,0,y0,W,H-y0)}
function chip(g,s,y,t,th,at=1.45,ic){const T=TH[th],k=P(t,at,.45,'back');if(t<at)return;const z=40,w=tw(g,s,z)+(ic?150:90);g.save();g.globalAlpha=cl((t-at)/.15);g.translate(W/2,y);g.scale(k,k);g.fillStyle=T.ink=='#fff'?'rgba(255,255,255,.16)':rgba(C.navy,1);rr(g,-w/2,-42,w,84,42);g.fill();txt(g,s,ic?-30:0,14,z,'#fff');if(ic)icon(g,ic,w/2-52,0,48,C.sand);g.restore()}
// انتقالات
let MK;const TR={
 zoom(g,a,b,k){const q=E.io(k);g.fillStyle=C.night;g.fillRect(0,0,W,H);for(let i=0;i<5;i++){const s=(.55+.45*q)*(1-i*.015*Math.sin(Math.PI*k));g.globalAlpha=(i?1/(i+1):1);g.save();g.translate(W/2,860);g.scale(s,s);g.drawImage(b,-W/2,-860);g.restore()}for(let i=0;i<5;i++){const s=1+q*2.6+i*.07*Math.sin(Math.PI*k);g.globalAlpha=(1-cl(q*1.35))/(i+1);g.save();g.translate(W/2,860);g.scale(s,s);g.drawImage(a,-W/2,-860);g.restore()}g.globalAlpha=1},
 none(g,a,b){g.drawImage(b,0,0)},
 dip(g,a,b,k){g.drawImage(k<.5?a:b,0,0);g.fillStyle=`rgba(1,8,16,${1-Math.abs(k*2-1)**1.5})`;g.fillRect(0,0,W,H)},
 sweep(g,a,b,k){const q=E.io(k),x=lerp(W+700,-700,q);g.drawImage(a,0,0);MK=MK||mk();MK.globalCompositeOperation='source-over';MK.clearRect(0,0,W,H);MK.drawImage(b,(1-q)*120,0);MK.globalCompositeOperation='destination-in';MK.fillStyle=lin(MK,x-260,900,x+260,1100,[0,'rgba(0,0,0,0)'],[1,'#000']);MK.fillRect(0,0,W,H);if(q>.5)g.drawImage(b,(1-q)*120,0,1,H,0,0,1,H);g.drawImage(MK.canvas,0,0);g.save();g.globalCompositeOperation='lighter';g.fillStyle=lin(g,x-260,900,x+260,1100,[0,'rgba(120,220,255,0)'],[.45,'rgba(150,230,255,.55)'],[.5,'rgba(255,255,255,.95)'],[.55,'rgba(150,230,255,.55)'],[1,'rgba(120,220,255,0)']);g.fillRect(0,0,W,H);g.restore()},
 slash(g,a,b,k){g.drawImage(a,0,0);['#0C2F63','#1FA8DC','#0E9384',null].forEach((c,j)=>{const q=E.io(cl(k*1.3-j*.08)),x=lerp(W+700,-700,q);g.save();g.beginPath();g.moveTo(x+350,0);g.lineTo(W+1500,0);g.lineTo(W+1500,H);g.lineTo(x-350,H);g.closePath();if(c){g.fillStyle=c;g.fill()}else{g.clip();g.drawImage(b,(1-q)*260,0)}g.restore()})},
 dive(g,a,b,k){const q=E.in(k),r=E.io(cl(k*1.25-.2));g.fillStyle='#021424';g.fillRect(0,0,W,H);for(let i=0;i<8;i++){const s=1+q*5+i*.12*k;g.globalAlpha=1/(i+1);g.save();g.translate(W/2,1010);g.scale(s,s);g.drawImage(a,-W/2,-1010);g.restore()}if(r>0)for(let i=0;i<8;i++){const s=1.7-.7*E.out(r)+i*.05*(1-r);g.globalAlpha=r/(i+1);g.save();g.translate(W/2,1010);g.scale(s,s);g.drawImage(b,-W/2,-1010);g.restore()}g.globalAlpha=1;glow(g,W/2,1010,1300,'#BFEFFF',.8*Math.sin(Math.PI*k)**3)},
};
const beat=T=>{const q=(T%(BAR/4))/(BAR/4);return Math.exp(-q*5)};
