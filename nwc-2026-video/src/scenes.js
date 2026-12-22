const S={},M=DATA.months;
// ————— الشعار الرمزي (قطرة داخل درع) — ليس الشعار الرسمي
function emblem(g,x,y,s,t,fill=1,gold=false){const sh=shieldP(x,y,s);g.save();glow(g,x,y,s*2.3,gold?C.sand:C.aqua,.45);g.fillStyle=lin(g,x,y-s,x,y+s,[0,'#0B5C88'],[1,C.navy]);g.fill(sh);g.save();g.clip(sh);const ly=lerp(y+s*1.3,y-s*.25,fill);g.fillStyle=lin(g,0,ly,0,y+s*1.2,[0,C.aqua],[1,'#0568A0']);g.beginPath();g.moveTo(x-s*1.2,y+s*1.4);for(let i=-12;i<=12;i++)g.lineTo(x+i*s*.1,ly+Math.sin(i*.5+t*4)*s*.05);g.lineTo(x+s*1.2,y+s*1.4);g.fill();g.restore();
 g.lineWidth=s*.075;g.strokeStyle=gold?C.sand:'#fff';g.stroke(sh);g.fillStyle='#fff';g.fill(dropP(x,y+s*.02,s*.42*cl(fill*1.4)));g.strokeStyle='#0788B8';g.lineCap='round';g.lineJoin='round';g.lineWidth=s*.1;const k=P(fill,.6,.4);if(k>0){g.setLineDash([s*k,s*2]);g.beginPath();g.moveTo(x-s*.19,y+s*.13);g.lineTo(x-s*.04,y+s*.29);g.lineTo(x+s*.21,y);g.stroke()}g.restore()}

S.hook=(g,t)=>{bg(g,'night',t);const sy=1130,hit=1.25,z=1+.5*P(t,3.6,1.6,'in');g.save();g.translate(W/2,sy);g.scale(z,z);g.translate(-W/2,-sy);
 g.fillStyle=lin(g,0,sy-60,0,H,[0,'#0B6E9E'],[.12,'#06395C'],[1,C.night]);g.fillRect(-300,sy-60,W+600,H);g.fillStyle=lin(g,0,sy-62,0,sy-20,[0,'rgba(255,255,255,.35)'],[1,'rgba(255,255,255,0)']);g.fillRect(-300,sy-60,W+600,40);
 for(let i=0;i<7;i++){const k=(t-hit-i*.32)/2.6;if(k>0&&k<1)ring(g,W/2,sy+90,80+1000*E.out(k),12*(1-k)+2,i%2?C.aqua:'#fff',(1-k)*.8,.22)}
 if(t<hit){const q=t/hit,y=lerp(-150,sy+60,q**2.4);g.fillStyle=lin(g,0,y-500*q,0,y,[0,'rgba(28,197,232,0)'],[1,'rgba(28,197,232,.5)']);g.fillRect(W/2-7,y-500*q,14,500*q);glow(g,W/2,y,260,C.aqua,.6);const st=1+.35*q;g.save();g.translate(W/2,y);g.scale(1/st,st);const d=dropP(0,0,62);g.fillStyle=lin(g,0,-70,0,80,[0,'#fff'],[1,C.aqua]);g.fill(d);g.restore()}
 glow(g,W/2,sy+60,900*P(t,hit,.25),C.aqua,.75*Math.exp(-Math.max(0,t-hit)*1.6)*(t>hit));burst(g,W/2,sy+60,t,hit,46,['#fff',C.aqua],{up:1,v:1500,gr:1700,s:13});
 // رادار
 const r=P(t,2.9,.7,'back');if(t>2.9){g.save();g.translate(W/2,sy+90);g.scale(r,r*.42);const a=t*3.4;for(let i=0;i<40;i++){g.fillStyle=rgba(C.aqua,.45*(1-i/40));g.beginPath();g.moveTo(0,0);g.arc(0,0,470,a-i*.03-.035,a-i*.03);g.fill()}[150,310,470].forEach(q=>ring(g,0,0,q,5,C.aqua,.9));g.restore();for(let i=0;i<9;i++){const an=rnd(i+2)*TAU,R=130+rnd(i+20)*300,ph=((a-an)%TAU+TAU)%TAU;const X=W/2+Math.cos(an)*R,Y=sy+90+Math.sin(an)*R*.42;icon(g,'map-pin',X,Y-22,54*r,rgba(C.sand,.35+.65*(1-ph/TAU)))}}
 g.restore();
 const o=1-P(t,2.75,.25);if(o>0){g.save();g.globalAlpha=o;words(g,'خلف كل قطرة ماء',W/2,540,98,'#fff',t,{at:.2,st:.14,hi:[2]});words(g,'عينٌ لا تنام',W/2,710,136,C.sand,t,{at:1.3,st:.12});g.restore()}
 if(t>2.85){odo(g,'365',W/2,600,300,'#fff',t,{at:2.9,d:.8});words(g,'يومًا من اليقظة',W/2,760,96,C.sand,t,{at:3.35,st:.1})}
};
const pts=(()=>{const p=[];for(let i=0;i<260;i++){const a=i/260;p.push([rnd(i),rnd(i+400),a])}return p})();
S.title=(g,t)=>{bg(g,'night',t);photo(g,'valve12',0,0,W,760,1.15-.03*t,.5,.4);g.fillStyle=lin(g,0,0,0,770,[0,'rgba(2,20,36,.55)'],[1,'#032036']);g.fillRect(0,0,W,771);seam(g,'night',t,480,755);
 const x=W/2,y=600,s=210,f=P(t,.75,.9,'io');const sp=svgPts(x,y,s);
 if(t<1.05)for(let i=0;i<260;i++){const k=P(t,rnd(i+7)*.35,.6,'io'),[tx,ty]=sp[i],a=rnd(i)*TAU,R=700+500*rnd(i+3);const X=lerp(x+Math.cos(a+k*2)*R,tx,k),Y=lerp(y+Math.sin(a+k*2)*R,ty,k);g.fillStyle=i%5?C.aqua:C.sand;g.beginPath();g.arc(X,Y,4+rnd(i)*6,0,TAU);g.fill()}
 if(t>.75){const k=P(t,.75,.45,'back');g.save();g.translate(x,y);g.scale(k,k);g.translate(-x,-y);emblem(g,x,y,s,t,f);g.restore();shock(g,x,y,t,.83,'#fff',900);burst(g,x,y,t,.83,40,['#fff',C.aqua,C.sand],{v:1300,gr:500})}
 rise(g,DATA.company,W/2,290,66,'#fff',t,{at:1.2,w:700});
 words(g,'إنجازات',W/2,1040,170,'#fff',t,{at:1.65});words(g,DATA.dept,W/2,1205,116,C.sand,t,{at:1.9,st:.14});
 odo(g,DATA.year,W/2,1480,240,C.aqua,t,{at:2.2,d:1.1});water(g,1690,t,'#0D8FBF');
 const k=P(t,3.2,.6);if(k>0){g.save();g.globalAlpha=k;txt(g,'من يناير إلى ديسمبر',W/2,1600,52,'#fff');g.restore()}
};
function svgPts(x,y,s){const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',`M${x} ${y-s*1.15}C${x+s*.3} ${y-s*.9} ${x+s*.65} ${y-s*.82} ${x+s*.95} ${y-s*.8}C${x+s*1.02} ${y+s*.1} ${x+s*.75} ${y+s*.8} ${x} ${y+s*1.2}C${x-s*.75} ${y+s*.8} ${x-s*1.02} ${y+s*.1} ${x-s*.95} ${y-s*.8}C${x-s*.65} ${y-s*.82} ${x-s*.3} ${y-s*.9} ${x} ${y-s*1.15}Z`);const L=e.getTotalLength(),o=[];for(let i=0;i<260;i++){const p=e.getPointAtLength(L*i/260);o.push([p.x,p.y])}return(svgPts=()=>o)()}

// يناير — خريطة
const GEO=(()=>{const sx=43.5,x0=80,y0=415,pj=([a,b])=>[x0+(a-34.4)*sx,y0+(32.4-b)*sx*.99];const inside=(x,y)=>{let c=false;for(let i=0,j=KSA.length-1;i<KSA.length;j=i++){const[a,b]=KSA[i],[d,e]=KSA[j];if(b>y!=e>y&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};const dots=[];for(let la=16.4;la<32.4;la+=.52)for(let lo=34.6;lo<55.8;lo+=.56)if(inside(lo,la))dots.push([...pj([lo,la]),Math.hypot(lo-46.7,la-24.7)]);return{pj,dots}})();
const CITY=[['الرياض',46.7,24.7],['جدة',39.2,21.5],['الدمام',50.1,26.4],['تبوك',36.6,28.4],['المدينة',39.6,24.5],['أبها',42.5,18.2],['حائل',41.7,27.5]];
S.m1=(g,t)=>{bg(g,'night',t);water(g,lvl(1,t),t,TH.night.water);const k=P(t,-.1,.9),R=P(t,.15,1.2,'io')*13;g.save();g.translate(W/2,770);g.scale(lerp(1.25,1,k),lerp(.6,1,k));g.translate(-W/2,-770);glow(g,GEO.pj([46.7,24.7])[0],GEO.pj([46.7,24.7])[1],560,C.aqua,.35);
 for(const[x,y,d]of GEO.dots){const on=cl((R-d)*1.6),e=Math.exp(-Math.abs(R-d)*1.4)*(R<12.9?1:0);g.fillStyle=on?rgba(e>.4?'#FFFFFF':C.aqua,.35+.65*Math.max(on*.55,e)):'rgba(255,255,255,.14)';g.beginPath();g.arc(x,y,5+on*1.5+e*7,0,TAU);g.fill()}
 const[rx,ry]=GEO.pj([46.7,24.7]);CITY.forEach(([n,lo,la],i)=>{const[x,y]=GEO.pj([lo,la]),a=.35+i*.12;if(i){const q=P(t,a,.45,'io');if(q>0){const mx=(x+rx)/2,my=Math.min(y,ry)-110;g.strokeStyle=C.sand;g.lineWidth=4;g.beginPath();for(let u=0;u<=q+.001;u+=.04)g.lineTo((1-u)**2*rx+2*u*(1-u)*mx+u*u*x,(1-u)**2*ry+2*u*(1-u)*my+u*u*y);g.stroke()}}
  const p=P(t,a+.3,.4,'back');if(t>a+.3){const pu=(t*1.1+i*.3)%1;ring(g,x,y,60*pu,4,C.sand,1-pu);icon(g,'map-pin',x,y-30*p,78*p,C.sand);txt(g,n,x,y+48,i?32:38,'#fff',{al:cl(p)})}});g.restore();
 header(g,1,t,'night');numB(g,1,t,'night',{ic:'trend-up'})};

// فبراير — الجولات
const RT=[[960,1080],[700,1020],[820,930],[520,900],[600,820],[330,800],[430,735],[250,700]];
S.m2=(g,t)=>{bg(g,'ember',t);photo(g,'riy39',0,0,W,1140,1.12+.05*t,.46,.6);g.fillStyle=lin(g,0,0,0,1142,[0,'rgba(4,20,34,.72)'],[.35,'rgba(4,20,34,.12)'],[.65,'rgba(4,20,34,.35)'],[1,'#0C1E2C']);g.fillRect(0,0,W,1142);seam(g,'ember',t,860,1140);water(g,lvl(2,t),t,TH.ember.water);
 const q=P(t,.2,1.5,'io')*(RT.length-1);const at=u=>{const i=Math.min(RT.length-2,Math.floor(u)),f=E.io(u-i);return[lerp(RT[i][0],RT[i+1][0],u-i),lerp(RT[i][1],RT[i+1][1],f)]};g.save();g.lineCap='round';g.lineJoin='round';[[34,.18],[16,.5],[7,1]].forEach(([w,a])=>{g.strokeStyle=w==7?'#fff':rgba(C.aqua,a);g.lineWidth=w;g.beginPath();for(let u=0;u<=q+1e-6;u+=.06)g.lineTo(...at(Math.min(u,q)));g.stroke()});
 RT.forEach(([x,y],i)=>{const e=t-(.2+1.5*invIO(i/(RT.length-1)));if(e>0){const k=P(e,0,.35,'back');shock(g,x,y,e,0,C.sand,120);icon(g,'check-circle',x,y,82*k,C.sand)}});const[hx,hy]=at(q);glow(g,hx,hy,200,C.aqua,.8);g.fillStyle=C.navy;g.beginPath();g.arc(hx,hy,58,0,TAU);g.fill();g.lineWidth=5;g.strokeStyle='#fff';g.stroke();icon(g,'car-profile',hx,hy,76,'#fff');
 const fl=Math.floor(t*7)%2;glow(g,hx-30,hy-50,130,fl?C.red:'#2F7BFF',.9);g.restore();
 header(g,2,t,'ember');numB(g,2,t,'ember',{ic:'trend-up'})};
const invIO=y=>y<.5?Math.cbrt(y/4):1-Math.cbrt(2*(1-y))/2;

// مارس — جدار الكاميرات
const WALL='cctv10 treat07 valve01 pipe21 tank18 drill07 valve02 tank24 treat02 valve04 drill03 cctv16'.split(' ');
S.m3=(g,t)=>{bg(g,'night',t);photo(g,'ctrl23',0,300,W,900,1.2,.5,.3);g.fillStyle='rgba(2,20,36,.8)';g.fillRect(0,300,W,900);g.fillStyle=lin(g,0,300,0,520,[0,'#031F35'],[1,'rgba(3,31,53,0)']);g.fillRect(0,300,W,220);g.fillStyle=lin(g,0,1000,0,1202,[0,'rgba(4,46,74,0)'],[1,'#042B46']);g.fillRect(0,1000,W,202);seam(g,'night',t,1000,1190);water(g,lvl(3,t),t,TH.night.water);
 const z=lerp(3.4,1,P(t,-.1,1.15,'io')),fx=246,fy=512;g.save();g.beginPath();g.rect(0,z>1.02?0:400,W,1100);g.clip();const cx=lerp(W/2,W/2,1);g.translate(lerp(fx,cx,1),lerp(770,770,1));g.scale(z,z);const zz=(z-1)/2.4;g.translate(-lerp(cx,fx,zz),-lerp(770,fy,zz));
 WALL.forEach((n,i)=>{const w=280,h=156,x=108+(i%3)*292,y=432+Math.floor(i/3)*168,on=t>i*.06-.15;g.save();rr(g,x,y,w,h,10);g.clip();if(on)photo(g,n,x,y,w,h,1.15+.05*Math.sin(t+i),.5+.4*Math.sin(t*.7+i*2),.5);else{g.fillStyle='#0b2a40';g.fillRect(x,y,w,h)}g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x,y+((t*.6+i*.13)%1)*h,w,10);g.fillStyle='rgba(2,20,36,.55)';g.fillRect(x,y,w,30);txt(g,`كاميرا ${String(i+1).padStart(2,'0')}`,x+w-10,y+22,18,'#fff',{a:'right'});if(Math.floor(t*2+i*.4)%2){g.fillStyle=C.red;g.beginPath();g.arc(x+18,y+15,7,0,TAU);g.fill()}g.restore();g.lineWidth=2;g.strokeStyle=rgba(C.aqua,.6);rr(g,x,y,w,h,10);g.stroke();
  if(i%4==1){const bx=x+100+50*Math.sin(t*1.7+i),by=y+60,k=16;g.strokeStyle=C.sand;g.lineWidth=4;[[0,0,1,1],[80,0,-1,1],[0,62,1,-1],[80,62,-1,-1]].forEach(([a,b,c,d])=>{g.beginPath();g.moveTo(bx+a+c*k,by+b);g.lineTo(bx+a,by+b);g.lineTo(bx+a,by+b+d*k);g.stroke()})}});g.restore();
 if(z<1.6){}header(g,3,t,'night');numB(g,3,t,'night',{ic:'eye',lz:54})};

// أبريل — المتدربون
S.m4=(g,t)=>{bg(g,'foam',t);water(g,lvl(4,t),t,TH.foam.water);const k=P(t,-.05,.7,'back');
 g.save();g.beginPath();g.arc(330,680,262*k,0,TAU);g.fillStyle=C.sand;g.fill();g.beginPath();g.arc(350,672,254*k,0,TAU);g.clip();photo(g,'hat04',70,400,560,560,1.12+.04*t,.5,.55);g.restore();
 const n=77;for(let i=0;i<n;i++){const c=i%11,r=Math.floor(i/11),x=148+c*78.5,y=1085-r*76;if(Math.hypot(x-345,y-676)<305)continue;const a=.15+r*.11+Math.abs(c-5)*.03,p=P(t,a,.4,'back');if(t>a)icon(g,'hard-hat',x,y-Math.abs(Math.sin(t*4+c*.5))*5,70*p,(c+r)%4==0?C.sand:(c+r)%3?'#0788B8':C.navy)}
 header(g,4,t,'foam');numB(g,4,t,'foam',{lz:54,ic:'hard-hat'})};

// مايو — الحج
S.m5=(g,t)=>{bg(g,'gold',t);photo(g,'kaabanight',0,0,W,1240,1.05+.045*t,.24,.35);g.fillStyle=lin(g,0,0,0,1242,[0,'rgba(3,27,46,.8)'],[.32,'rgba(3,27,46,.05)'],[.7,'rgba(3,27,46,.15)'],[1,'#052B45']);g.fillRect(0,0,W,1242);seam(g,'gold',t,960,1235);water(g,lvl(5,t),t,TH.gold.water);
 for(let i=0;i<60;i++){const p=(rnd(i)+t*(.1+.14*rnd(i+8)))%1;glow(g,rnd(i+30)*W+Math.sin(t+i)*20,1150-p*760,8+14*rnd(i+4),C.sand,.9*Math.sin(p*Math.PI))}
 const k=P(t,.2,1.2,'io');g.save();g.lineCap='round';g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=20;g.beginPath();g.arc(W/2,1215,430,Math.PI*1.08,Math.PI*1.92);g.stroke();g.strokeStyle=C.sand;g.beginPath();g.arc(W/2,1215,430,Math.PI*1.92-k*Math.PI*.84,Math.PI*1.92);g.stroke();const a=Math.PI*1.92-k*Math.PI*.84;glow(g,W/2+430*Math.cos(a),1215+430*Math.sin(a),110,C.sand,.9);g.restore();
 icon(g,'mosque',W/2,935,150*P(t,.5,.5,'back')*(t>.5),C.sand);
 header(g,5,t,'gold');numB(g,5,t,'gold',{lz:54,ic:'star'})};

// يونيو — ساعات آمنة
S.m6=(g,t)=>{bg(g,'aqua',t);water(g,lvl(6,t),t,TH.aqua.water);const k=P(t,-.05,.6,'back');g.save();g.translate(W/2,720);g.rotate((1-k)*-.25);g.scale(k,k);g.fillStyle=C.sand;g.fill(shieldP(-14,16,306));g.save();g.clip(shieldP(0,0,300));photo(g,'valve05',-300,-360,600,730,1.02+.06*t,.35,.7);g.fillStyle='rgba(4,60,94,.18)';g.fillRect(-300,-360,600,730);g.restore();g.lineWidth=12;g.strokeStyle='#fff';g.stroke(shieldP(0,0,300));g.restore();
 const s=M[5].series,q=P(t,.3,1.2,'io'),X=i=>960-i*168,Y=i=>1090-s[i]/5.2*470;const pt=u=>{const i=Math.min(s.length-2,Math.floor(u)),f=u-i;return[lerp(X(i),X(i+1),f),lerp(Y(i),Y(i+1),f*f*(3-2*f))]};const U=q*(s.length-1);g.save();const pa=new Path2D();for(let u=0;u<=U+1e-6;u+=.05)pa.lineTo(...pt(Math.min(u,U)));const fl=new Path2D(pa);const[hx,hy]=pt(U);fl.lineTo(hx,hy);fl.lineTo(hx,1100);fl.lineTo(X(0),1100);g.fillStyle=lin(g,0,620,0,1100,[0,rgba(C.navy,.78)],[1,rgba(C.navy,.15)]);g.fill(fl);g.lineCap='round';g.lineJoin='round';g.strokeStyle='#fff';g.lineWidth=12;g.stroke(pa);
 s.forEach((v,i)=>{if(U>=i-.3){const e=P(U,i-.3,.28,'back');g.fillStyle=C.sand;g.beginPath();g.arc(X(i),Y(i),16*e,0,TAU);g.fill();txt(g,v.toFixed(1),X(i),Y(i)-34,38,'#fff',{al:e})}});glow(g,hx,hy,150,'#FFFFFF',.7*(1-P(t,1.5,.3)));g.restore();
 header(g,6,t,'aqua');numB(g,6,t,'aqua',{ic:'shield-check'})};

// يوليو — زمن الاستجابة
S.m7=(g,t)=>{bg(g,'night',t);photo(g,'ctrl15',0,300,W,1000,1.15,.5,.3);g.fillStyle=lin(g,0,300,0,1302,[0,'#031F35'],[.3,'rgba(3,31,53,.72)'],[1,'#053250']);g.fillRect(0,299,W,1004);seam(g,'night',t,1050,1290);water(g,lvl(7,t),t,TH.night.water);
 const x=W/2,y=745,r=300,k=P(t,-.05,.55,'back'),q=P(t,.3,1.2,'io'),v=lerp(M[6].from,+M[6].value,q);g.save();g.translate(x,y);g.scale(k,k);g.fillStyle='#fff';rr(g,-45,-r-86,90,70,16);g.fill();g.fillStyle=rgba(C.night,.9);g.beginPath();g.arc(0,0,r+22,0,TAU);g.fill();g.lineWidth=22;g.strokeStyle='#fff';g.stroke();
 for(let i=0;i<60;i++){const a=i/60*TAU;g.strokeStyle=i%5?'rgba(255,255,255,.35)':'#fff';g.lineWidth=i%5?3:7;g.beginPath();g.moveTo(Math.cos(a)*(r-14),Math.sin(a)*(r-14));g.lineTo(Math.cos(a)*(r-(i%5?34:48)),Math.sin(a)*(r-(i%5?34:48)));g.stroke()}
 const A=-Math.PI/2+v/12*TAU;g.lineWidth=34;g.lineCap='round';g.strokeStyle=v>6.5?C.red:v>5?C.sand:C.mint;g.beginPath();g.arc(0,0,r-78,-Math.PI/2,A);g.stroke();for(let i=5;i>=0;i--){const b=A+i*.06*(1-q)*3;g.globalAlpha=i?.13:1;g.strokeStyle=C.aqua;g.lineWidth=9;g.beginPath();g.moveTo(Math.cos(b)*(r-104),Math.sin(b)*(r-104));g.lineTo(Math.cos(b)*(r-6),Math.sin(b)*(r-6));g.stroke()}g.globalAlpha=1;
 g.restore();txt(g,v.toFixed(1),x,y+50,190*k,'#fff',{w:900});txt(g,M[6].unit,x,y+130,58*k,C.aqua,{w:700});shock(g,x,y,t,1.45,C.mint,620);
 header(g,7,t,'night');rise(g,M[6].label,W/2,1190,58,'#fff',t,{at:.6});
 [['2025',M[6].from,C.red,.75],['2026',+M[6].value,C.mint,1.05]].forEach(([n,val,c,a],i)=>{const Y=1270+i*120,p=P(t,a,.6),w=620*val/M[6].from*p;if(p<=0)return;txt(g,n,965,Y+52,46,'#fff',{a:'right'});g.fillStyle='rgba(255,255,255,.12)';rr(g,200,Y,620,72,14);g.fill();g.fillStyle=c;rr(g,820-w,Y,w,72,14);g.fill();txt(g,(val*p).toFixed(1),820-w+(w>140?70:-50),Y+53,48,i?C.navy:'#fff',{w:900})})};

// أغسطس — البوابة
S.m8=(g,t)=>{bg(g,'foam',t);g.save();g.beginPath();g.moveTo(0,440);g.lineTo(W,400);g.lineTo(W,1080);g.lineTo(0,1080);g.clip();photo(g,'treat02',0,400,W,700,1.1+.04*t,.5,.5);g.fillStyle='rgba(4,38,63,.28)';g.fillRect(0,400,W,700);g.restore();g.fillStyle=C.navy;g.fillRect(0,1072,W,18);water(g,lvl(8,t),t,TH.foam.water);
 for(let i=0;i<7;i++){const x=((i*300+t*430)%2100)-420,y=640,ok=x+125>540;g.save();g.translate(x+125,y);g.rotate(Math.sin(t*3+i)*.03);g.fillStyle='rgba(2,20,36,.25)';rr(g,-119,-72,250,156,20);g.fill();g.fillStyle='#fff';rr(g,-125,-80,250,156,20);g.fill();g.fillStyle=ok?'#17A35C':'#0788B8';rr(g,-125,-80,250,34,[20,20,0,0]);g.fill();icon(g,'identification-badge',70,18,86,C.navy);g.fillStyle='#B8D9E4';[0,24,48].forEach((d,j)=>{rr(g,-100+(j==2?40:0),-20+d,120-(j==2?40:0),12,6);g.fill()});if(ok){const e=cl((x+125-540)/70);icon(g,'check-circle',-92,64,92*E.back(e),'#17A35C')}g.restore()}
 g.save();g.globalCompositeOperation='lighter';g.fillStyle=lin(g,480,0,600,0,[0,'rgba(88,214,141,0)'],[.5,'rgba(88,214,141,.75)'],[1,'rgba(88,214,141,0)']);g.fillRect(480,520,120,240);g.restore();g.fillStyle='#fff';g.fillRect(537,510,6,260);
 // الحاجز
 const a=P(t,.75,.8,'back')*1.12;g.save();g.translate(925,960);g.rotate(a);g.beginPath();g.roundRect(-540,-24,560,48,14);g.clip();g.fillStyle='#fff';g.fillRect(-840,-24,900,48);g.fillStyle=C.red;for(let i=0;i<10;i++){g.beginPath();g.moveTo(-830+i*90,-24);g.lineTo(-785+i*90,-24);g.lineTo(-805+i*90,24);g.lineTo(-850+i*90,24);g.fill()}g.restore();g.fillStyle=C.navy;rr(g,870,890,110,185,16);g.fill();const on=t>.75;g.fillStyle=on?C.mint:C.red;g.beginPath();g.arc(925,935,20,0,TAU);g.fill();glow(g,925,935,120,on?C.mint:C.red,.9);
 header(g,8,t,'foam');numB(g,8,t,'foam',{z:210,ic:'check-circle'})};

// سبتمبر — اليوم الوطني
S.m9=(g,t)=>{bg(g,'green',t);const k=P(t,-.15,.7,'out5');g.save();g.beginPath();g.moveTo(470,0);g.lineTo(W,0);g.lineTo(W,1180);g.lineTo(610,1180);g.clip();photo(g,'riy38',440,(1-k)*-900,640,1180,1.03+.04*t,.5,.1);g.restore();g.save();g.beginPath();g.moveTo(0,0);g.lineTo(450,0);g.lineTo(590,1180);g.lineTo(0,1180);g.clip();photo(g,'riy12',0,(1-k)*900,600,1180,1.02+.04*t,.72,.5);g.fillStyle='rgba(2,48,28,.1)';g.fillRect(0,0,W,1180);g.restore();
 g.fillStyle=lin(g,0,0,0,1182,[0,'rgba(2,40,24,.7)'],[.34,'rgba(2,40,24,0)'],[.6,'rgba(2,40,24,.1)'],[1,'#064A2A']);g.fillRect(0,0,W,1182);seam(g,'green',t,880,1175);water(g,lvl(9,t),t,TH.green.water);
 [[300,520,.35],[800,600,.75],[520,450,1.25],[230,700,1.75],[850,470,2.2]].forEach(([x,y,a],i)=>{glow(g,x,y,420,i%2?C.sand:C.mint,.6*Math.exp(-Math.max(0,t-a)*4)*(t>a));for(let r=0;r<2;r++)burst(g,x,y,t,a+r*.04,46,i%2?[C.sand,'#fff']:[C.mint,'#fff'],{v:760,gr:190,s:8,life:1.3})});
 header(g,9,t,'green');g.save();glow(g,W/2,980,520,C.mint,.35);odo(g,'96',W/2,1130,440,'#fff',t,{at:.2,d:1});g.restore();rise(g,M[8].label,W/2,1290,80,'#fff',t,{at:.75,w:900});rise(g,'عزٌّ يتجدد.. ونحن حُرّاسه',W/2,1385,54,TH.green.sub,t,{at:1});chip(g,M[8].delta,1480,t,'green',1.4)};

// أكتوبر — الفرضيات
S.m10=(g,t)=>{bg(g,'ember',t);photo(g,'drill14',0,0,W,1150,1.08+.05*t,.55,.5);g.fillStyle=lin(g,0,0,0,1152,[0,'rgba(8,20,32,.85)'],[.35,'rgba(8,20,32,.3)'],[.65,'rgba(8,20,32,.5)'],[1,'#0D2331']);g.fillRect(0,0,W,1152);
 g.save();g.globalCompositeOperation='lighter';g.translate(W/2,520);for(let i=0;i<2;i++){g.save();g.rotate(t*4.2+i*Math.PI);const q=g.createRadialGradient(0,0,0,0,0,1000);q.addColorStop(0,rgba(C.red,.75));q.addColorStop(1,rgba(C.red,0));g.fillStyle=q;g.beginPath();g.moveTo(0,0);g.arc(0,0,1000,-.3,.3);g.fill();g.restore()}g.restore();const p=P(t,0,.5,'back');glow(g,W/2,520,300,C.red,.6);icon(g,'siren',W/2,520,(210+10*Math.sin(t*16))*p,'#fff');seam(g,'ember',t,850,1145);water(g,lvl(10,t),t,TH.ember.water);
 const s=M[9].series,mx=Math.max(...s);s.forEach((v,i)=>{const h=v/mx*400*P(t,.3+i*.06,.6,'back'),x=904-i*83.5,w=62;if(h<=0)return;g.fillStyle=lin(g,0,1090-h,0,1090,[0,i==9?C.sand:C.aqua],[1,i==9?'#C67E10':'#0A6B98']);rr(g,x,1090-h,w,h,[12,12,0,0]);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x+8,1096-h,7,Math.max(0,h-14));txt(g,Math.round(v*P(t,.3+i*.06,.6)),x+w/2,1074-h,34,'#fff',{w:700})});
 header(g,10,t,'ember');numB(g,10,t,'ember',{ic:'trend-up'})};

// نوفمبر — الانخفاض
S.m11=(g,t)=>{bg(g,'foam',t);water(g,lvl(11,t),t,TH.foam.water);const s=M[10].series,n=s.length;const X=i=>930-i*78,Y=v=>1085-(v-30)/70*600;
 s.forEach((v,i)=>{const a=.02+i*.035,h0=1085-Y(100),f=P(t,a,.4,'back'),d=P(t,.55+i*.04,.6,'io'),h=lerp(h0,1085-Y(v),d)*f,x=X(i)-31;if(h<=0)return;g.fillStyle=rgba(C.navy,.07);rr(g,x,1085-h0,62,h0,12);g.fill();g.fillStyle=lin(g,0,1085-h,0,1085,[0,lerpC(C.red,'#17A35C',i/(n-1))],[1,lerpC('#B92A20','#0B7A43',i/(n-1))]);rr(g,x,1085-h,62,h,[12,12,0,0]);g.fill()});
 const q=P(t,.75,.8,'io');if(q>0){g.save();g.strokeStyle=C.navy;g.lineWidth=14;g.lineCap='round';g.lineJoin='round';g.beginPath();let e;for(let u=0;u<=q+1e-6;u+=.02){const i=u*(n-1),v=lerp(s[Math.floor(i)],s[Math.min(n-1,Math.floor(i)+1)],i%1);e=[lerp(X(0),X(n-1),u),Y(v)-70];g.lineTo(...e)}g.stroke();g.translate(...e);g.rotate(Math.atan2(1.0,-1.95));g.fillStyle=C.navy;g.beginPath();g.moveTo(44,0);g.lineTo(-22,-34);g.lineTo(-22,34);g.fill();g.restore()}
 header(g,11,t,'foam');numB(g,11,t,'foam',{z:215,y:1318,col:'#0B7A43'});chip(g,'أمانٌ أكثر.. بلاغاتٌ أقل',1530,t,'foam',1.4,'trend-down')};
const lerpC=(a,b,k)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b);return`rgb(${A.map((v,i)=>Math.round(lerp(v,B[i],k)))})`};

// ديسمبر — الذروة
S.m12=(g,t)=>{bg(g,'gold',t);g.save();g.translate(W/2,790);g.globalCompositeOperation='lighter';for(let i=0;i<18;i++){g.save();g.rotate(i/18*TAU+t*.18);g.fillStyle=lin(g,0,0,0,-1200,[0,rgba(C.sand,.32)],[1,rgba(C.sand,0)]);g.beginPath();g.moveTo(0,0);g.lineTo(-70,-1200);g.lineTo(70,-1200);g.fill();g.restore()}g.restore();water(g,lvl(12,t),t,TH.gold.water);
 const x=W/2,y=790,s=300,k=P(t,-.05,.6,'back'),f=P(t,.25,1.2,'io')*.986,ly=lerp(y+s*1.3,y-s*1.25,f*.93);g.save();g.translate(x,y);g.scale(k,k);g.translate(-x,-y);const d=dropP(x,y,s);glow(g,x,y,620,C.sand,.5);g.fillStyle=C.night;g.fill(d);g.save();g.clip(d);photo(g,'drill03',x-s,y-s*1.3,s*2,s*2.6,1.1,.35+.05*t,.5);g.fillStyle='rgba(3,27,46,.62)';g.fillRect(0,0,W,H);[[.5,0],[.85,1.6]].forEach(([a,p])=>{g.globalAlpha=a;g.fillStyle=lin(g,0,ly,0,y+s*1.3,[0,'#22D0F2'],[1,'#0568A0']);g.beginPath();g.moveTo(x-s,y+s*1.4);for(let X=x-s;X<=x+s;X+=15)g.lineTo(X,ly+Math.sin(X*.018+t*5+p)*16*(1.3-f)+p*8);g.lineTo(x+s,y+s*1.4);g.fill()});g.globalAlpha=1;for(let i=0;i<16;i++){const p=(rnd(i)+t*.5)%1,Y=lerp(y+s*1.3,ly,p);ring(g,x-s*.8+rnd(i+5)*s*1.6,Y,5+9*rnd(i+2),3,'#fff',.5)}g.restore();g.lineWidth=16;g.strokeStyle=C.sand;g.stroke(d);g.restore();
 shock(g,x,y,t,1.3,C.sand,900);burst(g,x,y,t,1.3,70,[C.sand,'#fff',C.aqua],{v:1500,gr:500,s:12,life:1.7});
 odo(g,M[11].value,x,y+125,150,'#fff',t,{at:.25,d:1});icon(g,'trophy',x,y-110,120*P(t,.9,.5,'back')*(t>.9),C.sand);header(g,12,t,'gold');rise(g,M[11].label,W/2,1330,62,'#fff',t,{at:.7,w:900});chip(g,M[11].delta,1430,t,'gold',1.5,'star')};

// المؤشر السنوي ثلاثي الأبعاد
S.chart=(g,t)=>{bg(g,'night',t);glow(g,W/2,1000,900,'#0D8FBF',.5);const D=DATA.index,th=lerp(-.6,.13,P(t,-.2,4.6,'io')),ph=.42,cs=Math.cos(th),sn=Math.sin(th),zm=lerp(.98,.88,P(t,0,2,'io'));const pr=(x,y,z)=>{const X=x*cs-z*sn,Z=x*sn+z*cs,Y=y*Math.cos(ph)-Z*Math.sin(ph),d=2800/(2800+Z*Math.cos(ph)+y*Math.sin(ph)*-1);return[W/2+X*d*zm,1210-Y*d*zm,Z]};
 const poly=(ps,c)=>{g.fillStyle=c;g.beginPath();ps.forEach(p=>g.lineTo(p[0],p[1]));g.closePath();g.fill()};
 g.strokeStyle='rgba(120,220,245,.22)';g.lineWidth=2;for(let i=-6;i<=6;i++){for(const[a,b]of[[[i*85,0,-330],[i*85,0,330]],[[-510,0,i*55],[510,0,i*55]]]){const A=pr(...a),B=pr(...b);g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke()}}
 const bars=D.map((v,i)=>({v,i,x:467-i*85})).sort((a,b)=>pr(b.x,0,0)[2]-pr(a.x,0,0)[2]);const tops=[];
 bars.forEach(({v,i,x})=>{const k=P(t,.25+i*.14,.7,'back'),h=(v-45)/53*600*k,w=31;if(h<=1)return;const c=[[x-w,-w],[x+w,-w],[x+w,w],[x-w,w]],b=c.map(p=>pr(p[0],0,p[1])),u=c.map(p=>pr(p[0],h,p[1])),L=i==11;const base=L?[246,185,65]:[lerp(10,28,i/11),lerp(110,197,i/11),lerp(165,232,i/11)];const col=m=>`rgb(${base.map(q=>Math.round(Math.min(255,q*m)))})`;
  [[0,1],[1,2],[2,3],[3,0]].map(([p,q],f)=>({p,q,f,z:(b[p][2]+b[q][2])/2})).sort((a,b)=>b.z-a.z).slice(2).forEach(({p,q,f})=>{const gr=lin(g,0,u[p][1],0,b[p][1],[0,col(f%2?.68:.95)],[1,col(f%2?.3:.42)]);poly([b[p],b[q],u[q],u[p]],gr)});poly(u,col(1.25));tops[i]=pr(x,h,0);if(L)glow(g,...pr(x,h,0).slice(0,2),260,C.sand,.7*cl(k));if(k>.5){const m=pr(x,h+45,0);txt(g,Math.round(v*cl(k)),m[0],m[1],L?56:32,L?C.sand:'#fff',{w:900})}const n=pr(x,0,-w-52);txt(g,i+1,n[0],n[1]+12,28,'#A9DCEB',{al:cl(k)})});
 g.fillStyle=lin(g,0,0,0,470,[0,C.night],[.75,'rgba(2,20,36,.8)'],[1,'rgba(2,20,36,0)']);g.fillRect(0,0,W,470);words(g,'عامٌ من الصعود',W/2,290,120,'#fff',t,{at:.1,st:.12,hi:[2]});rise(g,'مؤشر الأداء الأمني الشهري',W/2,380,50,TH.night.sub,t,{at:.5});
 if(t>2.2){shock(g,...(tops[11]||[540,600]).slice(0,2),t,2.5,C.sand,600);odo(g,DATA.growth,W/2-20,1590,210,C.sand,t,{at:2.3,d:.8});icon(g,'trend-up',900,1520,150*P(t,2.9,.5,'back')*(t>2.9),C.mint);rise(g,'نمو المؤشر منذ يناير',W/2,1700,56,'#fff',t,{at:2.7})}};

// الحصاد
S.harvest=(g,t)=>{bg(g,'aqua',t);water(g,1740,t,TH.aqua.water);words(g,'حصاد 2026',W/2,300,140,'#fff',t,{at:0,st:.12});DATA.harvest.forEach(([ic,n,l],i)=>{const a=.4+i*.417,y=480+i*196;if(t<a)return;const k=P(t,a,.5,'out5'),pulse=Math.exp(-(t-a)*5);g.save();g.translate((1-k)*(i%2?-1:1)*900,0);g.fillStyle='rgba(4,38,63,.34)';g.fillRect(110,y+62,860*k,4);g.fillStyle='#fff';g.beginPath();g.arc(900,y-14,64+18*pulse,0,TAU);g.fill();icon(g,ic,900,y-14,78,'#0679A8',(1-k)*-3);txt(g,l,812,y+4,48,'#fff',{a:'right'});const w=tw(g,n,88,900);odo(g,n,125+w/2,y+18,88,i==5?'#FFE08A':'#fff',t,{at:a,d:.7});g.restore();if(pulse>.02)glow(g,900,y-14,260,'#FFFFFF',pulse*.6)})};

// الفخر — ظلال رجال الأمن أمام الشروق
function guard(g,x,y,s,al=1){g.save();g.translate(x,y);g.scale(s,s);g.globalAlpha=al;const c='#021019';g.fillStyle=c;
 g.beginPath();g.moveTo(-26,-318);g.bezierCurveTo(-28,-350,28,-350,26,-318);g.lineTo(40,-311);g.bezierCurveTo(36,-303,20,-305,10,-306);g.lineTo(-26,-306);g.fill();g.beginPath();g.ellipse(0,-294,21,27,0,0,TAU);g.fill();g.fillRect(-12,-276,24,26);
 g.beginPath();g.moveTo(-14,-262);g.bezierCurveTo(-40,-254,-62,-250,-66,-226);g.bezierCurveTo(-74,-190,-80,-165,-72,-140);g.bezierCurveTo(-66,-126,-50,-122,-40,-122);g.lineTo(-40,-128);g.lineTo(-41,-112);g.lineTo(-48,-8);g.lineTo(-62,0);g.lineTo(-14,0);g.lineTo(-6,-98);g.lineTo(6,-98);g.lineTo(14,0);g.lineTo(62,0);g.lineTo(48,-8);g.lineTo(41,-112);g.lineTo(40,-122);g.bezierCurveTo(50,-122,66,-126,72,-140);g.bezierCurveTo(80,-165,74,-190,66,-226);g.bezierCurveTo(62,-250,40,-254,14,-262);g.closePath();g.fill();
 g.globalAlpha=al*.9;g.lineCap='round';g.lineWidth=3;g.strokeStyle='#FFD98A';g.beginPath();g.moveTo(17,-262);g.bezierCurveTo(42,-254,62,-250,66,-226);g.bezierCurveTo(74,-190,80,-165,72,-140);g.stroke();g.beginPath();g.moveTo(24,-322);g.bezierCurveTo(22,-346,-20,-346,-24,-322);g.stroke();g.fillStyle='#FFD98A';g.beginPath();g.arc(-26,-214,5,0,TAU);g.fill();g.restore()}
S.pride=(g,t)=>{const sun=lerp(1230,980,P(t,-.2,4.5));g.fillStyle=lin(g,0,0,0,1500,[0,'#04213A'],[.4,'#1E5C7E'],[.68,'#F0A83C'],[.86,'#FFE2A0'],[1,'#FFB84D']);g.fillRect(0,0,W,H);
 g.save();g.translate(W/2,sun);g.globalCompositeOperation='lighter';for(let i=0;i<22;i++){g.save();g.rotate(i/22*TAU+t*.07);g.fillStyle=lin(g,0,0,0,-1500,[0,'rgba(255,220,140,.3)'],[1,'rgba(255,220,140,0)']);g.beginPath();g.moveTo(0,0);g.lineTo(-60-20*(i%3),-1500);g.lineTo(60,-1500);g.fill();g.restore()}g.restore();glow(g,W/2,sun,700,'#FFD070',.9);g.fillStyle='#FFF6DC';g.beginPath();g.arc(W/2,sun,170,0,TAU);g.fill();
 const z=1+.028*t;const L=(d,f)=>{g.save();g.translate(W/2,1330);g.scale(1+(z-1)*d,1+(z-1)*d);g.translate(-W/2,-1330);f();g.restore()};
 L(.6,()=>{g.fillStyle='#8A5A2A';g.globalAlpha=.75;[[90,150],[260,110],[840,160],[1010,120]].forEach(([x,w])=>{g.fillRect(x-w/2,1330-w*.95,w,w);g.beginPath();g.ellipse(x,1330-w*.95,w/2,w*.16,0,0,TAU);g.fill()});[[400,330],[700,290]].forEach(([x,h])=>{g.fillRect(x-9,1330-h,18,h);g.fillRect(x-34,1330-h,7,h);g.fillRect(x+27,1330-h,7,h);rr(g,x-62,1330-h-44,124,80,[4,4,26,26]);g.fill();g.beginPath();g.moveTo(x-70,1330-h-44);g.lineTo(x,1330-h-88);g.lineTo(x+70,1330-h-44);g.fill()});g.globalAlpha=1;g.fillStyle='#5B3C22';g.beginPath();g.moveTo(-200,1500);for(let x=-200;x<=1280;x+=40)g.lineTo(x,1320+Math.sin(x*.008)*22);g.lineTo(1280,1500);g.fill()});
 L(2,()=>{g.fillStyle='#021019';g.beginPath();g.moveTo(-300,2100);for(let x=-300;x<=1380;x+=40)g.lineTo(x,1452+Math.sin(x*.0035+1)*16);g.lineTo(1380,2100);g.fill();[[540,1.5],[300,1.28],[780,1.28],[96,1.12],[984,1.12]].forEach(([x,s],i)=>{const k=P(t,.05+i*.16,.6);if(k>0)guard(g,x,1470+(1-k)*60,s,k)})});
 g.save();g.globalAlpha=.9;water(g,1690,t,'#0D8FBF');g.restore();for(let i=0;i<50;i++){const p=(rnd(i)+t*.09)%1;glow(g,rnd(i+60)*W,1500-p*1300,6+12*rnd(i+4),'#FFE2A0',.9*Math.sin(p*Math.PI))}
 words(g,'خلف كل رقم',W/2,360,128,'#fff',t,{at:.35,st:.13});words(g,'رجالٌ صنعوا الفرق',W/2,520,100,C.sand,t,{at:1.2,st:.14});rise(g,'شكرًا لكل من سهر ليأمن الماء',W/2,655,56,'#fff',t,{at:2.3})};

S.end=(g,t)=>{bg(g,'gold',t);photo(g,'riy38',0,0,W,H,1.05+.012*t,.5,.1);g.fillStyle='rgba(3,27,46,.84)';g.fillRect(0,0,W,H);const x=W/2,y=640;g.save();g.translate(x,y);g.globalCompositeOperation='lighter';for(let i=0;i<16;i++){g.save();g.rotate(i/16*TAU+t*.12);g.fillStyle=lin(g,0,0,0,-1300,[0,rgba(C.sand,.3)],[1,rgba(C.sand,0)]);g.beginPath();g.moveTo(0,0);g.lineTo(-80,-1300);g.lineTo(80,-1300);g.fill();g.restore()}g.restore();
 water(g,lerp(H+60,1600,P(t,0,1.2,'io')),t,TH.gold.water,{amp:22});const k=P(t,0,.6,'back');g.save();g.translate(x,y);g.scale(k*(1+.012*Math.sin(t*3)),k);g.translate(-x,-y);emblem(g,x,y,230,t,P(t,.2,1),true);g.restore();shock(g,x,y,t,.1,C.sand,1000);
 for(let i=0;i<110;i++){const a=.1+rnd(i)*.5,q=t-a;if(q<0)continue;const X=(i%2?-20:W+20)+(i%2?1:-1)*(200+900*rnd(i+3))*(1-Math.exp(-1.7*q)),Y=1150-(900+700*rnd(i+9))*(1-Math.exp(-1.7*q))/1.25+190*q*q*(.6+rnd(i+1)*.5);if(Y>H)continue;g.save();g.translate(X,Y);g.rotate(q*4*(rnd(i+4)-.5)+i);g.scale(1,Math.cos(q*7+i));g.fillStyle=[C.sand,'#fff',C.aqua,C.mint][i%4];g.fillRect(-9,-14,18,28);g.restore()}
 words(g,DATA.company,W/2,1080,86,'#fff',t,{at:.8,st:.13});rise(g,DATA.dept,W/2,1190,74,C.sand,t,{at:1.25,w:900});
 const q=P(t,1.6,.6);g.fillStyle=C.sand;g.fillRect(W/2-120*q,1240,240*q,6);rise(g,'ماءٌ آمن.. ووطنٌ مطمئن',W/2,1345,68,'#fff',t,{at:1.8});rise(g,'فخورون بما تحقق.. وماضون إلى 2027',W/2,1450,48,TH.gold.sub,t,{at:2.4});
 const f=P(t,6.1,.55,'lin');if(f>0){g.fillStyle=`rgba(2,20,36,${f})`;g.fillRect(0,0,W,H)}};

const TL=[['hook',3],['title',3,'drop'],['m1',2,'zoom'],['m2',2,'wave'],['m3',2,'slash'],['m4',2,'shield'],['m5',2,'wave'],['m6',2,'drop'],['m7',2,'whip'],['m8',2,'gate'],['m9',2,'slash'],['m10',2,'zoom'],['m11',2,'wave'],['m12',2,'shield'],['chart',3,'zoom'],['harvest',3,'slash'],['pride',3,'wave'],['end',4,'drop']];
let acc=0;const SC=TL.map(([n,b,tr])=>{const o={n,s:acc*BAR,tr};acc+=b;o.e=acc*BAR;return o});const DUR=acc*BAR,PRE=.22,POST=.3;
const A=mk(),B=mk(),O=mk(),main=document.getElementById('c').getContext('2d',{alpha:false});
const draw=(g,s,T)=>{g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';S[s.n](g,T-s.s);g.restore()};
function renderFrame(T){let i=SC.findIndex(s=>T<s.e);if(i<0)i=SC.length-1;const n=SC[i+1],g=O;let k=-1,a,b;if(n&&T>=n.s-PRE){a=SC[i];b=n}else if(i&&T<SC[i].s+POST){a=SC[i-1];b=SC[i]}
 g.globalAlpha=1;if(b){k=cl((T-b.s+PRE)/(PRE+POST));draw(A,a,T);draw(B,b,T);g.save();TR[b.tr](g,A.canvas,B.canvas,k,T);g.restore()}else draw(g,SC[i],T);
 // اهتزاز عند هبوط الرقم
 const s=SC[i],lt=T-s.s,hit=s.n[0]=='m'?1.25:s.n=='hook'?1.25:s.n=='title'?.83:s.n=='chart'?3.1:0,q=lt-hit,sh=q>0&&q<.4?14*Math.exp(-q*11):0;const m=main;m.globalAlpha=1;m.globalCompositeOperation='source-over';const zz=1.0+sh/500;m.save();m.translate(W/2+Math.sin(q*90)*sh,H/2+Math.cos(q*73)*sh);m.scale(zz+.012,zz+.012);m.drawImage(O.canvas,-W/2,-H/2);m.restore();
 const v=m.createRadialGradient(W/2,H*.45,700,W/2,H*.45,1350);v.addColorStop(0,'rgba(0,10,20,0)');v.addColorStop(1,'rgba(0,10,20,.38)');m.fillStyle=v;m.fillRect(0,0,W,H);
 m.globalCompositeOperation='overlay';m.imageSmoothingEnabled=true;m.drawImage(GR[Math.floor(T*FPS)%4],0,0,W,H);m.globalCompositeOperation='source-over'}
window.ready=loadAll().then(()=>{renderFrame(0);if(location.hash=='#play'){const t0=performance.now();(function f(){renderFrame(((performance.now()-t0)/1000)%DUR);requestAnimationFrame(f)})()}return DUR});
