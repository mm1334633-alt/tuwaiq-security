const W=1080,H=1920,BAR=5/3,FPS=30;
const C={night:'#021424',navy:'#04263F',deep:'#07507A',aqua:'#1CC5E8',foam:'#E3F5F9',sand:'#F6B941',green:'#0B7A43',mint:'#58D68D',red:'#FF4B3E',white:'#fff'};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k,TAU=Math.PI*2;
const E={lin:x=>x,out:x=>1-(1-x)**3,out5:x=>1-(1-x)**5,in:x=>x**3,io:x=>x<.5?4*x**3:1-(-2*x+2)**3/2,back:x=>x<=0?0:1+2.2*(x-1)**3+1.2*(x-1)**2,expo:x=>x>=1?1:1-2**(-10*x)};
const P=(t,a,d,e='out')=>E[e](cl((t-a)/d));
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const AR=s=>String(s).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]).replace(/([٠-٩]),(?=[٠-٩])/g,'$1٬').replace(/([٠-٩])\.(?=[٠-٩])/g,'$1٫').replace(/%/g,'٪');
const mk=(w=W,h=H)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d',{alpha:true})};
const rgba=(h,a)=>{const n=parseInt(h.slice(1),16);return `rgba(${n>>16},${n>>8&255},${n&255},${a})`};
const paths={};const ip=n=>paths[n]||(paths[n]=new Path2D(ICONS[n]));
function icon(g,n,x,y,s,col,rot=0){if(s<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(s/256,s/256);g.translate(-128,-128);g.fillStyle=col;g.fill(ip(n),'evenodd');g.restore()}
function txt(g,s,x,y,z,col,o={}){g.save();g.font=`${o.w||700} ${z}px Alexandria`;g.direction='rtl';g.textAlign=o.a||'center';g.textBaseline='alphabetic';g.fillStyle=col;if(o.al!=null)g.globalAlpha*=o.al;g.fillText(AR(s),x,y);g.restore()}
const tw=(g,s,z,w=700)=>{g.save();g.font=`${w} ${z}px Alexandria`;g.direction='rtl';const m=g.measureText(AR(s)).width;g.restore();return m};
// سطر يصعد من خلف قناع
function rise(g,s,x,y,z,col,t,o={}){const k=P(t,o.at||0,o.d||.5,'out5');if(k<=0)return;g.save();g.beginPath();g.rect(0,y-z*1.15,W,z*1.75);g.clip();txt(g,s,x,y+(1-k)*z*1.7,z,col,o);g.restore()}
// كلمات متتابعة
function words(g,s,x,y,z,col,t,o={}){const ws=s.split(' '),sp=z*.27,wd=ws.map(w=>tw(g,w,z,o.w||900)),tot=wd.reduce((a,b)=>a+b)+sp*(ws.length-1);let cx=x+tot/2;
 ws.forEach((w,i)=>{const k=P(t,(o.at||0)+i*(o.st||.1),.45,'back'),a=cl((t-(o.at||0)-i*(o.st||.1))/.18);if(a>0){g.save();g.globalAlpha*=a;g.translate(cx-wd[i]/2,y+(1-k)*60);g.scale(.7+.3*k,.7+.3*k);txt(g,w,0,0,z,(o.hi||[]).includes(i)?(o.hc||C.sand):col,{w:o.w||900});g.restore()}cx-=wd[i]+sp})}
// عدّاد أسطواني
function odo(g,str,cx,y,z,col,t,o={}){const s=AR(str),at=o.at||0,d=o.d||1;g.save();g.font=`900 ${z}px Alexandria`;g.textBaseline='alphabetic';g.textAlign='center';g.direction='ltr';
 const D='٠١٢٣٤٥٦٧٨٩',mw=Math.max(...[...D].map(c=>g.measureText(c).width));let chars=[...s];const pc=chars.at(-1)=='٪';if(pc){chars.pop();chars.unshift('٪')}
 const ws=chars.map(c=>{const w=g.measureText(c).width;return D.includes(c)?lerp(mw,Math.max(w,mw*.62),P(t,at+d*.6,d*.5,'io')):w+z*.04});let x=cx-ws.reduce((a,b)=>a+b)/2;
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
function dropP(x,y,s){const p=new Path2D();p.moveTo(x,y-s*1.25);p.bezierCurveTo(x+s*.32,y-s*.72,x+s,y-s*.12,x+s,y+s*.3);p.bezierCurveTo(x+s,y+s*.92,x+s*.52,y+s*1.3,x,y+s*1.3);p.bezierCurveTo(x-s*.52,y+s*1.3,x-s,y+s*.92,x-s,y+s*.3);p.bezierCurveTo(x-s,y-s*.12,x-s*.32,y-s*.72,x,y-s*1.25);p.closePath();return p}
function shieldP(x,y,s){const p=new Path2D();p.moveTo(x,y-s*1.15);p.bezierCurveTo(x+s*.3,y-s*.9,x+s*.65,y-s*.82,x+s*.95,y-s*.8);p.bezierCurveTo(x+s*1.02,y+s*.1,x+s*.75,y+s*.8,x,y+s*1.2);p.bezierCurveTo(x-s*.75,y+s*.8,x-s*1.02,y+s*.1,x-s*.95,y-s*.8);p.bezierCurveTo(x-s*.65,y-s*.82,x-s*.3,y-s*.9,x,y-s*1.15);p.closePath();return p}
function burst(g,x,y,t,at,n,col,o={}){const q=t-at;if(q<0||q>(o.life||1.3))return;const L=o.life||1.3;for(let i=0;i<n;i++){const a=o.up?-Math.PI/2+(rnd(i+at*9)-.5)*2.2:rnd(i+at*9)*TAU,v=(o.v||900)*(.35+.65*rnd(i*3+5)),k=q/L;const X=x+Math.cos(a)*v*(1-Math.exp(-2.4*q))/2.4*1.6,Y=y+Math.sin(a)*v*(1-Math.exp(-2.4*q))/2.4*1.6+(o.gr??700)*q*q*.5;g.globalAlpha=cl(1-k)**.7;g.fillStyle=Array.isArray(col)?col[i%col.length]:col;const s=(o.s||9)*(.4+rnd(i*7))*(1-k*.5);g.beginPath();g.arc(X,Y,s,0,TAU);g.fill()}g.globalAlpha=1}
// الصور
const IM={};let GR;
function photo(g,n,x,y,w,h,z=1,px=.5,py=.5){const i=IM[n],s=Math.max(w/i.width,h/i.height)*z,sw=w/s,sh=h/s;g.imageSmoothingQuality='high';g.drawImage(i,(i.width-sw)*px,(i.height-sh)*py,sw,sh,x,y,w,h)}
function grade(img,tint,a){const g=mk(img.width,img.height);g.filter='contrast(1.12) saturate(.85)';g.drawImage(img,0,0);g.filter='none';g.globalCompositeOperation='color';g.globalAlpha=a;g.fillStyle=tint;g.fillRect(0,0,9999,9999);g.globalCompositeOperation='soft-light';g.globalAlpha=.5;g.fillRect(0,0,9999,9999);return g.canvas}
const TINT={kaabanight:['#1f7f9a',.25],riy38:['#0c8f5a',.2],riy12:['#c98a1e',.2],riy39:['#e08a3a',.25],drill14:['#0a5f8a',.35],hat04:['#0a5f8a',.12],valve05:['#0a6f9a',.2]};
async function loadAll(){
 const names='kaabanight riy38 riy39 riy12 ctrl23 ctrl15 cctv10 cctv16 tank24 tank18 valve01 valve02 valve04 valve05 valve12 drill03 drill07 drill14 treat02 treat07 hat04 pipe21'.split(' ');
 await Promise.all(names.map(async n=>{const i=new Image();i.src=`img/${n}.jpg`;await i.decode();IM[n]=grade(i,...(TINT[n]||['#0a6f9a',.45]))}));
 await Promise.all([400,700,900].map(w=>document.fonts.load(`${w} 60px Alexandria`,'أبجد ٠١٢٪ 0')));
 GR=[0,1,2,3].map(k=>{const g=mk(540,960),d=g.createImageData(540,960);for(let i=0;i<d.data.length;i+=4){const v=rnd(i*.37+k*999)*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=16}g.putImageData(d,0,0);return g.canvas});
}
// خلفيات
const TH={night:{bg:['#021424','#063A5C'],ink:'#fff',sub:'#A9DCEB',ac:C.aqua,water:'#0D8FBF'},foam:{bg:['#F3FBFD','#BDE6F0'],ink:C.navy,sub:'#1C5B7C',ac:'#0788B8',water:'#17B1DA'},
 aqua:{bg:['#12B4DC','#0679A8'],ink:'#fff',sub:'#D9F6FD',ac:C.white,water:'#045078'},green:{bg:['#02301C','#0A6B3C'],ink:'#fff',sub:'#BFF0D2',ac:C.mint,water:'#14A05A'},gold:{bg:['#031B2E','#0A4A6E'],ink:'#fff',sub:'#FFE3A6',ac:C.sand,water:'#0FA3D4'},
 ember:{bg:['#0B1722','#123246'],ink:'#fff',sub:'#D6E6EE',ac:C.sand,water:'#0D7FAE'}};
function bg(g,th,t){const T=TH[th];g.fillStyle=lin(g,0,0,300,H,[0,T.bg[0]],[1,T.bg[1]]);g.fillRect(0,0,W,H);
 g.save();g.globalCompositeOperation=th=='foam'?'source-over':'lighter';for(let i=0;i<6;i++){const x=-200+i*260+Math.sin(t*.5+i)*70;g.fillStyle=lin(g,x,0,x+420,1500,[0,`rgba(255,255,255,${th=='foam'?.5:.045})`],[1,'rgba(255,255,255,0)']);g.beginPath();g.moveTo(x,-10);g.lineTo(x+90+i*14,-10);g.lineTo(x+640,1500);g.lineTo(x+380,1500);g.fill()}g.restore()}
let SM;function seam(g,th,t,y0,y1){SM=SM||mk();SM.globalCompositeOperation='source-over';bg(SM,th,t);SM.globalCompositeOperation='destination-in';SM.fillStyle=lin(SM,0,y0,0,y1,[0,'rgba(0,0,0,0)'],[1,'#000']);SM.fillRect(0,0,W,H);g.drawImage(SM.canvas,0,y0,W,H-y0,0,y0,W,H-y0)}
const waveY=(x,T,a,k,ph)=>Math.sin(x*k+T*2.1+ph)*a+Math.sin(x*k*2.3-T*1.6+ph)*a*.4;
function water(g,y,T,col,o={}){const amp=o.amp||16;[[-34,.28,1.7],[-14,.42,.6],[8,.78,3]].forEach(([dy,al,ph],i)=>{g.save();g.globalAlpha*=al;g.fillStyle=lin(g,0,y,0,H,[0,col],[1,C.night]);g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=20)g.lineTo(x,y+dy+waveY(x,T+i,amp,.006,ph));g.lineTo(W,H);g.fill();if(i==2){g.globalAlpha=.75;g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();for(let x=0;x<=W;x+=20)g.lineTo(x,y+dy+waveY(x,T+i,amp,.006,ph));g.stroke()}g.restore()});
 for(let i=0;i<26;i++){const p=(rnd(i)+T*(.12+.2*rnd(i+50)))%1,Y=lerp(H+20,y+24,p),X=rnd(i+9)*W+Math.sin(T*2+i)*14;g.globalAlpha=.35*(1-p*.6);ring(g,X,Y,3+rnd(i+3)*11,2,'#fff');}g.globalAlpha=1}
// الترويسة: أنبوب السنة
function header(g,m,t,th){const T=TH[th],y=196,x0=110,x1=970,seg=(x1-x0)/12,f=(m-1+P(t,.1,.7,'io'))/12;
 g.save();g.lineCap='round';g.strokeStyle=rgba(T.ink=='#fff'?'#FFFFFF':C.navy,.2);g.lineWidth=18;g.beginPath();g.moveTo(x0,y);g.lineTo(x1,y);g.stroke();
 g.strokeStyle=T.ac;g.lineWidth=12;g.beginPath();g.moveTo(x1,y);g.lineTo(lerp(x1,x0,f),y);g.stroke();
 for(let i=0;i<=12;i++){const X=x1-i*seg;g.fillStyle=i<=f*12+.01?T.ac:rgba(T.ink=='#fff'?'#FFFFFF':C.navy,.35);g.fillRect(X-2,y-15,4,30)}
 const hx=lerp(x1,x0,f);if(T.ink=='#fff')glow(g,hx,y,70,C.aqua,.7);g.fillStyle=T.ink;g.beginPath();g.arc(hx,y,15+4*Math.sin(t*9),0,TAU);g.fill();g.restore();
 rise(g,DATA.months[m-1].name,974,365,124,T.ink,t,{a:'right',w:900,at:.02});
 rise(g,DATA.year,106,356,58,T.ac,t,{a:'left',w:700,at:.12})}
function chip(g,s,y,t,th,at=1.45,ic){const T=TH[th],k=P(t,at,.45,'back');if(t<at)return;const z=40,w=tw(g,s,z)+(ic?150:90);g.save();g.globalAlpha=cl((t-at)/.15);g.translate(W/2,y);g.scale(k,k);g.fillStyle=T.ink=='#fff'?'rgba(255,255,255,.16)':rgba(C.navy,1);rr(g,-w/2,-42,w,84,42);g.fill();txt(g,s,ic?-30:0,14,z,'#fff');if(ic)icon(g,ic,w/2-52,0,48,C.sand);g.restore()}
function numB(g,m,t,th,o={}){const d=DATA.months[m-1],T=TH[th],y=o.y||1312,z=o.z||200,L=y+108;if(d.unit){const uw=tw(g,d.unit,96,900),nw=tw(g,d.value,z,900)+30,S0=W/2+(uw+nw+30)/2;odo(g,d.value,S0-nw/2,y,z,o.col||T.ink,t,{at:.25,d:1});rise(g,d.unit,S0-nw-30-uw/2,y-8,96,T.ac,t,{w:900,at:.7})}else odo(g,d.value,W/2,y,z,o.col||T.ink,t,{at:.25,d:1});
 rise(g,d.label,W/2,L,o.lz||58,T.ink,t,{at:.75});if(d.delta)chip(g,d.delta,L+90,t,th,1.4,o.ic)}
function lvl(m,t){return lerp(1800-(m-1)*19,1800-m*19,P(t,.2,1.2,'io'))}
// انتقالات
const TR={
 wave(g,a,b,k,T){g.drawImage(a,0,0);const cols=[C.sand,C.aqua,'#fff'];for(let j=0;j<4;j++){const q=E.io(cl(k*1.35-j*.09)),y=lerp(H+140,-260,q);g.save();g.beginPath();g.moveTo(0,H+10);for(let x=0;x<=W;x+=20)g.lineTo(x,y+waveY(x,T*3+j,62*(1-Math.abs(q-.5)),.0065,j));g.lineTo(W,H+10);g.closePath();if(j<3){g.fillStyle=cols[j];g.fill()}else{g.clip();g.drawImage(b,0,(1-q)*180)}g.restore()}},
 shield(g,a,b,k){const s=E.in(cl(k*1.1))*2100;g.save();g.translate(W/2,900);g.scale(1+k*.25,1+k*.25);g.translate(-W/2,-900);g.drawImage(a,0,0);g.restore();[[1.22,C.sand],[1.1,C.aqua]].forEach(([m,c])=>{g.fillStyle=c;g.fill(shieldP(W/2,900,s*m))});g.save();g.clip(shieldP(W/2,900,s));const z=1.25-.25*E.out(k);g.translate(W/2,900);g.scale(z,z);g.drawImage(b,-W/2,-900);g.restore()},
 whip(g,a,b,k){const q=E.io(k),v=Math.sin(Math.PI*k);for(let i=0;i<7;i++){const o=(i-3)*v*42;g.globalAlpha=1/(i+1);g.drawImage(a,q*W+o,0);g.drawImage(b,(q-1)*W+o,0)}g.globalAlpha=1},
 gate(g,a,b,k){g.drawImage(b,0,0);const n=8,h=H/n;for(let i=0;i<n;i++){const q=E.io(cl(k*1.5-i*.06)),d=i%2?1:-1;g.drawImage(a,0,i*h,W,h,d*q*W*1.06,i*h,W,h);if(q>0&&q<1){g.fillStyle=i%2?C.sand:C.aqua;g.fillRect(d>0?q*W*1.06-14:W-q*W*1.06,i*h,14,h)}}},
 zoom(g,a,b,k){const q=E.io(k);g.fillStyle=C.night;g.fillRect(0,0,W,H);for(let i=0;i<5;i++){const s=(.55+.45*q)*(1-i*.015*Math.sin(Math.PI*k));g.globalAlpha=(i?1/(i+1):1);g.save();g.translate(W/2,860);g.scale(s,s);g.drawImage(b,-W/2,-860);g.restore()}for(let i=0;i<5;i++){const s=1+q*2.6+i*.07*Math.sin(Math.PI*k);g.globalAlpha=(1-cl(q*1.35))/(i+1);g.save();g.translate(W/2,860);g.scale(s,s);g.drawImage(a,-W/2,-860);g.restore()}g.globalAlpha=1},
 drop(g,a,b,k){g.drawImage(a,0,0);if(k<.35){const q=k/.35;g.fillStyle='#fff';g.fill(dropP(W/2,lerp(-80,900,q*q),46))}else{const q=E.io((k-.35)/.65),r=q*1250;[[1.16,'#fff'],[1.08,C.aqua]].forEach(([m,c])=>{g.fillStyle=c;g.beginPath();g.arc(W/2,900,r*m,0,TAU);g.fill()});g.save();g.beginPath();g.arc(W/2,900,r,0,TAU);g.clip();g.drawImage(b,0,0);g.restore()}},
 slash(g,a,b,k){g.drawImage(a,0,0);[C.sand,C.aqua,null].forEach((c,j)=>{const q=E.io(cl(k*1.25-j*.09)),x=lerp(W+700,-700,q);g.save();g.beginPath();g.moveTo(x+350,0);g.lineTo(W+1500,0);g.lineTo(W+1500,H);g.lineTo(x-350,H);g.closePath();if(c){g.fillStyle=c;g.fill()}else{g.clip();g.drawImage(b,(1-q)*260,0)}g.restore()})},
};
