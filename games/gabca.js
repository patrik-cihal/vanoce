(()=>{
/* Noční směna: dva hráči, jedno prkýnko, jedno miminko.
   Každý drží svůj konec prkýnka a druhou rukou má vlastní práci (svítit / houpat). */
const XL=20,XR=380,SPAN=XR-XL,REST=520,TOP=172,PAD=546,R=15,TH=6,HR=20,MAXT=92,GAIN=1.55,CALM=.25; /* úplně klidné miminko neexistuje, takže se nedá uhoupat do zásoby */
const MINT='#7fe0c3',CORAL='#ff9e87',GOLD='#ffd27a',CREAM='#fff8e7',FONT='"Avenir Next","Segoe UI",Roboto,sans-serif';
const TUNE=[330,330,392,0,330,330,392,0,330,392,523,494,440,440,392,0,294,330,349,294,0,294,330,349,0,294,349,494,440,392,494,523];
/* díry [x,y,u]: u=1 zmizí při první úlevě, u=2 až při druhé. roles: kdo je vlevo a vpravo při 1. a 2. doručení */
const LV=[
 {kinds:['dudlik','dudlik'],targets:[[292,190],[104,190]],roles:['LR','LR'],fric:.75,fuss:.115,dim:.15,wall:['#1c2850','#2f4078'],clock:[120,220],
  holes:[[200,432],[92,372],[306,362],[200,300,1],[62,274,2],[338,266,2],[200,214]],
  msg:['Dudlík vypadl. Samozřejmě.','Ještě jednou, tentokrát doleva.']},
 {kinds:['lahvicka','lahvicka'],targets:[[74,186],[326,186]],roles:['RL','RL'],fric:.45,fuss:.115,dim:.17,wall:['#1d3352','#3b3f7c'],clock:[220,320],
  holes:[[108,448],[292,446],[202,394],[52,384,2],[348,380,2],[120,334],[284,330],[200,282],[46,278,1],[354,274,1],[126,232],[276,228],[200,186]],
  msg:['Snědeno. A prý by to chtělo přídavek.','Druhá lahvička míří doprava.']},
 {kinds:['medved','zajic'],targets:[[112,184],[290,184]],roles:['LR','RL'],fric:.6,fuss:.12,dim:.18,wall:['#33305f','#6a4470'],clock:[320,420],cat:1,
  holes:[[70,452,1],[200,450],[332,452,1],[134,404],[268,404],[56,360,2],[200,360],[344,358,2],[108,244],[204,246],[300,244],[44,202,2],[168,200],[236,200],[356,202,2]],
  msg:['Medvídek už chrápe.','Prohoďte si práci! Kdo svítil, houpe.']}];
let L,holes,target,phase,pt,yL,yR,tL,tR,bx,vx,rot,lives,wake,deliv,clock,grip,job,off,seen,floats,item,cat,noteT,noteI,rollD,near,nearCd,slosh,sloshV,jig,cheer,tense,endP,light,fuss,rockA,rockV,pump,warnT,swings,taps,trail;

const barY=x=>yL+(yR-yL)*(x-XL)/SPAN,ballY=()=>barY(bx)-(TH+R)*Math.hypot(1,(yR-yL)/SPAN);
const fallR=()=>HR*(.76-.05*G.ease),role=s=>L.roles[Math.min(deliv,1)][s==='L'?0:1]==='L'?'lamp':'rock';
const say=(s,x,y,col=CREAM,sz=18)=>floats.push({s,x,y,col,sz,t:1.3});
const ease=k=>k<.5?2*k*k:1-2*(1-k)*(1-k),out=k=>1-(1-k)**3,back=k=>1+2.7*(k-1)**3+1.7*(k-1)**2;
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),mixC={};
const mix=(a,b,k)=>{k=Math.round(clamp(k,0,1)*40);const q=a+b+k;if(mixC[q])return mixC[q];const A=hx(a),B=hx(b);return mixC[q]='#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k/40).toString(16).padStart(2,'0')).join('')};
const oval=(x,y,a,b,col,r=0,st,lw=1.5)=>{ctx.beginPath();ctx.ellipse(x,y,Math.max(0,a),Math.max(0,b),r,0,7);if(col){ctx.fillStyle=col;ctx.fill()}if(st){ctx.strokeStyle=st;ctx.lineWidth=lw;ctx.stroke()}};
const arc=(x,y,r,a,b,col,lw=2)=>{ctx.beginPath();ctx.arc(x,y,r,a,b);ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineCap='round';ctx.stroke()};
/* záře jako předkreslené obrázky, ať to na mobilu běží hladce */
const glowC={};
const glow=(x,y,r,col,al)=>{let c=glowC[col];if(!c){c=glowC[col]=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d'),g=q.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,col);g.addColorStop(.45,col+'66');g.addColorStop(1,col+'00');q.fillStyle=g;q.fillRect(0,0,128,128)}const o=ctx.globalAlpha;ctx.globalAlpha=o*clamp(al,0,1);ctx.drawImage(c,x-r,y-r,2*r,2*r);ctx.globalAlpha=o};
const at=(x,y,s,r,f)=>{ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.scale(s,s);f();ctx.restore()};
const fade=(a,f)=>{if(a<=0)return;ctx.save();ctx.globalAlpha*=Math.min(1,a);f();ctx.restore()};
const tri=(a,b,c,d,e,f,col)=>{ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.lineTo(e,f);ctx.closePath();ctx.fillStyle=col;ctx.fill()};
function star(x,y,r,col,ro=0){ctx.beginPath();for(let i=0;i<10;i++){const a=ro-Math.PI/2+i*Math.PI/5,q=i%2?r*.48:r;ctx.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}ctx.closePath();ctx.fillStyle=col;ctx.fill()}
function heart(x,y,s,col){ctx.beginPath();ctx.moveTo(x,y+s*.8);ctx.bezierCurveTo(x-s*1.5,y-s*.2,x-s*.7,y-s*1.1,x,y-s*.35);ctx.bezierCurveTo(x+s*.7,y-s*1.1,x+s*1.5,y-s*.2,x,y+s*.8);ctx.fillStyle=col;ctx.fill()}

/* ---- věci, které se kutálejí ---- */
function thing(kind,x,y,s,r,sl=0){at(x,y,s,r,()=>{
 if(kind==='dudlik'){
  circ(0,0,15,'#58c9b4');circ(0,0,15,null,'#2f8f80',1.5);oval(-5,-7,5,3,'#ffffff66',-.6);
  for(const a of[2.1,4.2,6.28])circ(Math.cos(a)*10,Math.sin(a)*10,1.9,'#1f6d62');
  circ(0,0,7,'#ffe7a8','#d8a63f',1.5);arc(0,3,8,.1,Math.PI-.1,'#fff3cf',3.4);circ(-2,-2,2,'#fff')}
 else if(kind==='lahvicka'){
  oval(0,-20,3.6,5,'#f3b98c');rr(-7.5,-18,15,6,2.5,'#ff9e87');
  circ(0,0,15,'#dff1ff');ctx.save();ctx.beginPath();ctx.arc(0,0,13,0,7);ctx.clip();ctx.rotate(-r+sl);ctx.fillStyle='#fffdf4';ctx.fillRect(-20,-4,40,30);ctx.fillStyle='#e9dfc4';ctx.fillRect(-20,-4,40,2);ctx.restore();
  circ(0,0,14.2,null,'#8fbfe6',1.8);for(const q of[-4,1,6])line(6,q,11,q,'#5d93c4',1.6);heart(-3,3,5,'#ff9e87');oval(-7,-6,2.5,5,'#ffffffcc',.6)}
 else if(kind==='medved'){
  for(const q of[-1,1]){circ(q*10.5,-10.5,6,'#a86f3d');circ(q*10.5,-10.5,3.2,'#e9b987')}
  circ(0,0,15,'#c08a50');oval(-4,-8,7,4,'#ffffff2a',-.4);oval(0,5.5,7.5,5.8,'#f0cfa0');oval(0,2.6,2.8,2,'#3a2416');arc(-2,5.6,2.2,.2,2.6,'#3a2416',1.4);arc(2,5.6,2.2,.5,2.9,'#3a2416',1.4);
  circ(-5.5,-2.5,1.9,'#2a1810');circ(5.5,-2.5,1.9,'#2a1810');circ(-4.9,-3.1,.6,'#fff');circ(6.1,-3.1,.6,'#fff');oval(-10,3,2.6,1.8,'#f0907a88');oval(10,3,2.6,1.8,'#f0907a88')}
 else{
  for(const q of[-1,1]){oval(q*6,-17,4,9.5,'#e8e2ee',q*.25);oval(q*6,-17,2,6.5,'#f6b3b8',q*.25)}
  circ(0,0,15,'#f6f1f8');arc(0,0,13.5,.4,2.7,'#d9cfe4',2);oval(0,6,6.5,4.6,'#fff');oval(0,2.8,2.2,1.6,'#e8798a');arc(-2,5,2,.2,2.6,'#6b5566',1.3);arc(2,5,2,.5,2.9,'#6b5566',1.3);
  circ(-5.5,-2,1.9,'#3b2b3a');circ(5.5,-2,1.9,'#3b2b3a');circ(-4.9,-2.6,.6,'#fff');circ(6.1,-2.6,.6,'#fff');oval(-10,3.5,2.8,1.9,'#f6a5ad99');oval(10,3.5,2.8,1.9,'#f6a5ad99')}
})}

/* ---- kolébka s miminkem; počátek dole uprostřed, šířka 130 ---- */
function crib(x,y,s,o){const t=o.t,w=o.wake,cry=o.cry;oval(x,y+1,70*s,5*s,'#0004');at(x,y,s,0,()=>{ctx.translate(0,-4);ctx.rotate(o.rock||0);ctx.translate(0,4);
 ctx.beginPath();ctx.arc(0,-62,66,.72,Math.PI-.72);ctx.strokeStyle='#7a4a30';ctx.lineWidth=6;ctx.lineCap='round';ctx.stroke();
 ctx.translate(0,-7);
 rr(-66,-70,9,66,4,'#8a5a3a');rr(57,-58,9,54,4,'#8a5a3a');circ(-61.5,-72,6,'#b27a4e');circ(61.5,-60,6,'#b27a4e');circ(-63,-74,2,'#e0ab78');circ(60,-62,2,'#e0ab78');
 rr(-58,-58,116,30,6,'#6f4730');for(let i=-46;i<54;i+=15)rr(i,-56,4,28,2,'#a06d47');
 rr(-57,-34,114,20,5,'#e9edf8');oval(-32,-36,23,9,'#fff');
 const wig=w>.3||cry?Math.sin(t*(4+w*9))*w*2.2:0,br=Math.sin(t*1.9)*1.2;
 ctx.beginPath();ctx.moveTo(-24,-30);ctx.bezierCurveTo(-16,-56-br+wig,20,-54-br,30,-44-br);ctx.bezierCurveTo(42,-40-wig,50,-38,54,-28);ctx.lineTo(54,-16);ctx.lineTo(-24,-16);ctx.closePath();const g=ctx.createLinearGradient(0,-56,0,-16);g.addColorStop(0,'#a9ccf6');g.addColorStop(1,'#5f83c4');ctx.fillStyle=g;ctx.fill();
 for(const[a,b]of[[-6,-38],[10,-44],[24,-34],[40,-30]])star(a,b-br*.6,3.4,'#ffe7a8aa',a);
 if(w>.6||cry)for(const q of[0,1])circ(-12+q*9,-50-Math.abs(Math.sin(t*9+q*2))*6*w,4,'#fbd0b0');
 at(-32,-46+br*.4,1,wig*.05-.08,()=>{
  circ(-13.5,2,3.6,'#f0b594');circ(13.5,2,3.6,'#f0b594');circ(0,0,14.5,cry?'#f7a996':'#fbd0b0');oval(-4,-7,8,4,'#ffffff3d',-.3);
  arc(1,-14,3.6,2.2,6.2,'#8a5a34',2);arc(-3,-13,3,3.2,6,'#8a5a34',1.8);
  oval(-8.5,4,3.2,2.2,'#f58f7f77');oval(8.5,4,3.2,2.2,'#f58f7f77');
  if(cry){for(const q of[-1,1]){line(q*8.5,-4,q*4,-1.5,'#6b3f2a',1.8);line(q*8.5,1,q*4,-1.5,'#6b3f2a',1.8);const k=(t*2.2+(q+1)/3)%1;oval(q*(10+k*9),-1+k*k*16-k*7,1.7,2.4,'#9fd8ffdd')}oval(0,7,5.5,4.6+Math.sin(t*22)*1.2,'#8f2c33');oval(0,9.6,3,1.6,'#e8798a');return}
  if(w<.45){arc(-5.5,-1,3,.25,2.9,'#6b3f2a',1.7);arc(5.5,-1,3,.25,2.9,'#6b3f2a',1.7)}
  else{const op=clamp((w-.35)*1.7,.35,1),bl=Math.sin(t*1.7)>.985?.1:1;for(const q of[-5.5,5.5]){oval(q,-1.5,2.7,3.2*op*bl,'#33222a');circ(q+.9,-2.6*op,.9*bl,'#fff')}if(w>.75){line(-9,-7,-4,-6,'#a5714d',1.5);line(9,-7,4,-6,'#a5714d',1.5)}}
  if(o.mouth==='dudlik')at(0,6,.42,0,()=>thing('dudlik',0,Math.sin(t*5)*1.5,1,0));
  else if(o.mouth==='lahvicka')at(6,9,.72,2.3,()=>thing('lahvicka',0,14,1,Math.PI));
  else if(w>.78)oval(0,7.5,4,2.4+Math.sin(t*9)*.8,'#a03a3a');
  else if(w>.45)arc(0,10,3,3.6,5.8,'#8a4a3a',1.7);
  else arc(0,5,3,.4,2.7,'#8a4a3a',1.7)});
 if(o.bear)thing('medved',-6,-36,.62,.12);if(o.bunny)thing('zajic',14,-39,.6,-.1);
 rr(-62,-26,124,6,3,'#c78d5c');for(let i=-52;i<56;i+=13)rr(i,-22,5,20,2,'#b27a4e');rr(-62,-4,124,6,3,'#c78d5c');rr(-62,-26,124,2,1,'#ffffff44');
 if(w<.45&&!cry&&!o.quiet)for(let i=0;i<3;i++){const k=(t*.33+i/3)%1;fade(Math.sin(k*Math.PI)*.9,()=>txt('z',-14+k*20+Math.sin(k*6)*3,-60-k*24,9+k*7,'#cfe0ff'))}
 })}

function sky(x,y,w,h,k,t){/* k 0 noc .. 1 východ */
 ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,mix('#0b1233','#5f8fd0',k));g.addColorStop(.6,mix('#1a2757','#f7b27e',k));g.addColorStop(1,mix('#2c3b74','#ffe0a0',k));ctx.fillStyle=g;ctx.fillRect(x,y,w,h);
 const u=w/90;fade(1-k*1.5,()=>{for(let i=0;i<14;i++)circ(x+(i*37%89)*u,y+(i*23%61)/96*h,(.7+Math.sin(t*2+i)*.35)*u,'#fff');
 circ(x+w*.74,y+h*(.24+k*.4),10*u,'#fff3cf');circ(x+w*.74-4.5*u,y+h*(.24+k*.4)-2*u,8.6*u,mix('#101a45','#5f8fd0',k))});
 if(k>.35){const sy=y+h*(1.12-.62*clamp((k-.35)/.65,0,1));glow(x+w*.36,sy,w*.6,'#fff0b0',.9);circ(x+w*.36,sy,11*u,'#fff2b8')}
 const hill=(o,a,c)=>{ctx.beginPath();ctx.moveTo(x,y+h);for(let i=0;i<=20;i++)ctx.lineTo(x+w*i/20,y+h*(o+a*Math.sin(i*.5+o*9)));ctx.lineTo(x+w,y+h);ctx.fillStyle=c;ctx.fill()};
 hill(.76,.05,mix('#2b3a6e','#e8a6a0',k));for(const[a,b,c]of[[.1,.84,1],[.19,.86,.8],[.88,.85,1.1]])for(let i=0;i<3;i++)tri(x+w*a-(7-i*1.6)*u*c,y+h*b-i*6*u*c,x+w*a+(7-i*1.6)*u*c,y+h*b-i*6*u*c,x+w*a,y+h*b-(i*6+9)*u*c,mix('#1f2d58','#a8788c',k));
 hill(.88,.035,mix('#53669c','#fff0e2',k));
 /* chaloupka se světlem */
 const cx=x+w*.62,cy=y+h*.86;rr(cx-6*u,cy-7*u,12*u,9*u,.6*u,mix('#2a2040','#8a5a5a',k));tri(cx-8*u,cy-6.5*u,cx+8*u,cy-6.5*u,cx,cy-13*u,mix('#c9d4f2','#fff6ee',k));ctx.fillStyle='#ffd27a';ctx.fillRect(cx-2*u,cy-4.5*u,4*u,3.4*u);glow(cx,cy-3*u,12*u,'#ffd27a',.5);
 for(let i=0;i<16;i++)circ(x+((i*31+Math.sin(t*.7+i)*5+90)%90)*u,y+((i*17+t*(7+i%4*2))%96)/96*h,(.7+i%3*.35)*u,'#ffffffb0');ctx.restore()}
function windowFrame(x,y,w,h,k,t,u=1){glow(x+w/2,y+h/2,w,mix('#6f8fe0','#ffc98a',k),.35);rr(x-6*u,y-6*u,w+12*u,h+12*u,5*u,'#dfe4f5');sky(x,y,w,h,k,t);ctx.fillStyle='#dfe4f5';ctx.fillRect(x+w/2-2*u,y,4*u,h);ctx.fillRect(x,y+h*.45,w,4*u);rr(x-10*u,y+h+4*u,w+20*u,7*u,3*u,'#f4f6ff');
 for(const q of[-1,1]){const a=q<0?x-9*u:x+w+9*u,sw=Math.sin(t*.8+q)*1.5*u;ctx.beginPath();ctx.moveTo(a,y-9*u);ctx.lineTo(a-q*24*u,y-9*u);ctx.quadraticCurveTo(a-q*16*u+sw,y+h*.55,a+q*u,y+h*.72);ctx.lineTo(a+q*3*u+sw,y+h+2*u);ctx.lineTo(a,y+h+2*u);ctx.closePath();ctx.fillStyle=mix('#6d5fa8','#ef9c8c',k);ctx.fill();line(a-q*8*u,y-7*u,a-q*4*u+sw*.5,y+h*.6,'#ffffff22',1.5*u);circ(a-q*u,y+h*.72,2.6*u,GOLD)}rr(x-16*u,y-13*u,w+32*u,5*u,2.5*u,'#b27a4e')}
const dayK=c=>clamp((c-325)/95,0,1);
const hhmm=c=>{c=Math.floor(c+.01);return String(Math.floor(c/60)).padStart(2,'0')+':'+String(c%60).padStart(2,'0')};

/* ---- nehybné pozadí do paměti ---- */
let bg=null,bgKey='';
function paintStatic(q){const k=q*.75;let g=ctx.createLinearGradient(0,0,0,152);g.addColorStop(0,mix('#141a38','#7a5a78',k));g.addColorStop(1,mix('#262f5c','#b98078',k));ctx.fillStyle=g;ctx.fillRect(0,0,W,152);
 for(let i=0;i<17;i++){ctx.fillStyle='#ffffff07';ctx.fillRect(i*24,0,12,150)}
 g=ctx.createLinearGradient(0,150,0,H);g.addColorStop(0,mix(L.wall[1],'#c98a80',q*.45));g.addColorStop(1,mix(L.wall[0],'#5a4468',q*.45));ctx.fillStyle=g;ctx.fillRect(0,150,W,H-150);
 fade(.11,()=>{for(let r=0;r<7;r++)for(let c=0;c<7;c++){const x=c*62+(r%2)*31,y=184+r*54,m=(r+c+S.lv)%3;m===0?star(x,y,8,'#fff',.3):m===1?heart(x,y,8,'#fff'):(circ(x-6,y,4.5,'#fff'),circ(x+1,y-3,6.5,'#fff'),circ(x+8,y,4.5,'#fff'),rr(x-9,y,20,5,2.5,'#fff'))}});
 for(const h of holes){const[x,y]=h;circ(x,y+4,HR+5,'#0005');g=ctx.createLinearGradient(0,y-HR,0,y+HR);g.addColorStop(0,'#d39a66');g.addColorStop(1,'#7d5030');circ(x,y,HR+4,g);arc(x,y,HR+2.6,3.5,5.9,'#f0c594',1.6);
  g=ctx.createRadialGradient(x,y+7,2,x,y,HR);g.addColorStop(0,'#1a1332');g.addColorStop(1,'#05040c');circ(x,y,HR,g);arc(x,y+1,HR-1.5,3.6,5.8,'#000a',3)}
 for(const x of[0,W-14]){const h=ctx.createLinearGradient(x,0,x+14,0);h.addColorStop(0,'#7a4f33');h.addColorStop(.5,'#b27a4e');h.addColorStop(1,'#6b432b');ctx.fillStyle=h;ctx.fillRect(x,150,14,H-150)}
 if(L.cat){ctx.fillStyle='#0004';ctx.fillRect(14,325,W-28,5);const h=ctx.createLinearGradient(0,318,0,326);h.addColorStop(0,'#d39a66');h.addColorStop(1,'#7a4f33');ctx.fillStyle=h;ctx.fillRect(14,318,W-28,7)}
 ctx.fillStyle='#0004';ctx.fillRect(14,156,W-28,7);rr(-6,145,W+12,11,4,'#c78d5c');rr(-6,145,W+12,3,1,'#ffffff44');
 g=ctx.createLinearGradient(0,PAD-6,0,H);g.addColorStop(0,'#3a2a3c');g.addColorStop(1,'#1c1626');ctx.fillStyle=g;ctx.fillRect(0,PAD-6,W,H);rr(-6,PAD-9,W+12,7,3,'#c78d5c');rr(-6,PAD-9,W+12,2,1,'#ffffff44')}
function backdrop(){const q=Math.round(dayK(clock)*14)/14,key=[S.lv,q,holes.length,cv.width].join();
 if(key!==bgKey){bgKey=key;ctx.save();ctx.setTransform(cv._k,0,0,cv._k,0,0);paintStatic(q);ctx.restore();bg=bg||document.createElement('canvas');bg.width=cv.width;bg.height=cv.height;bg.getContext('2d').drawImage(cv,0,0)}
 ctx.drawImage(bg,0,0,W,H)}

function room(){const k=dayK(clock)*.75,t=G.t;windowFrame(24,24,76,78,k,t);
 glow(196,96,105,GOLD,.3+.05*Math.sin(t*1.3));if(fuss>.6)glow(166,90,70,'#ff6f79',(fuss-.6)*1.2*(.6+.4*Math.sin(t*9)));
 line(196,0,196,14,'#c9d2f5',1.5);oval(196,15,26,4,null,0,'#c9d2f5',2);for(let i=0;i<4;i++){const a=t*.6+i*Math.PI/2,x=196+Math.cos(a)*26,y=15+Math.sin(a)*4;line(x,y,x,y+10,'#c9d2f588',1);i%2?star(x,y+14,5.5,GOLD,a):circ(x,y+14,4,i?MINT:CORAL)}
 const mouth=cheer>0&&!L.cat?L.kinds[0]:0;
 crib(196,146,1,{t,wake:clamp(wake+jig*.3,0,1),mouth,rock:rockA,cry:phase==='cry',bear:L.cat&&deliv>0,bunny:L.cat&&deliv>1});
 rr(286,16,98,40,10,'#0c1024','#4b5894',2);rr(290,20,90,32,7,'#151b36');glow(335,36,46,'#8effc8',.16);txt(hhmm(clock),335,37,25,'#8effc8');circ(298,58,3,'#0c1024');circ(372,58,3,'#0c1024');
 for(let i=0;i<5;i++){const on=i<lives,p=on?1+.06*Math.sin(t*3+i):.9;heart(293+i*21,77,8*p,on?'#ff6f79':'#ffffff24');if(on)circ(290+i*21,74,1.6,'#ffffffaa')}
 L.kinds.forEach((q,i)=>{const x=315+i*42;circ(x,112,17,i<deliv?'#7fe0c344':'#0003',i<deliv?MINT:i===deliv?GOLD:'#ffffff33',2);fade(i<deliv?1:.55,()=>thing(q,x,q==='zajic'||q==='lahvicka'?116:112,.72,0));if(i<deliv){circ(x+13,101,7.5,'#2c9c7c');line(x+9.6,101,x+12,104,'#fff',2.2);line(x+12,104,x+16.6,98,'#fff',2.2)}});
 if(phase==='cry')for(let i=0;i<3;i++){const q=(pt*1.4+i/3)%1;circ(164,96,18+q*70,null,`rgba(255,150,150,${(1-q)*.7})`,3)}}

/* obyvatelé děr: svítí jim oči i potmě */
function eyes(h,i){const[x,y]=h,d=dist(bx,ballY(),x,y),a=(G.t*.32+i*.37)%1;if(phase==='fall'&&item.h===h&&pt<.5)return;const surprised=phase==='fall'&&item.h===h;
 if(!(surprised||(phase==='roll'&&d<62)||(a>.72&&a<.95)))return;const lx=clamp((bx-x)/40,-1,1)*1.6,ly=clamp((ballY()-y)/40,-1,1)*1.6,b=Math.sin(G.t*2.3+i*2)>.96?.15:1,s=surprised?1.3:1;for(const q of[-5.5,5.5]){oval(x+q*s,y+2,4*s,4.4*b*s,'#ffe9a6');if(b===1)circ(x+q*s+lx,y+2+ly,1.9,'#1a1024')}}
function goal(){const[x,y]=target,p=.5+.5*Math.sin(G.t*3.4);glow(x,y,64+p*12,'#fff0b0',.85);circ(x,y+3,28,'#0004');circ(x,y,27,'#c78d5c');for(let i=0;i<10;i++){const a=i*Math.PI/5+G.t*.5;circ(x+Math.cos(a)*24.5,y+Math.sin(a)*24.5,2.4,(i+Math.floor(G.t*4))%2?'#fff8d8':GOLD)}
 circ(x,y,20.5,'#ffcf6e');glow(x,y,21,'#fffbe6',1);fade(.55,()=>thing(L.kinds[Math.min(deliv,1)],x,y+1,.75,0));circ(x,y,30+p*8,null,`rgba(255,226,150,${.55-.5*p})`,2.5);circ(x,y,30+((p+.5)%1)*8,null,'#ffe29622',2)}
function catHead(c){for(const q of[-1,1]){tri(q*10,-4,q*8.5,-16,q*1.5,-9,c);tri(q*8.5,-6,q*7.8,-12.5,q*4,-8,'#f6b3a0')}
 circ(0,0,11,c);for(const q of[-3,0,3])line(q,-10,q*.8,-6.5,'#b9702f',1.6);oval(2,4,6.5,4.6,'#f7d3a4')}
const catEyes=()=>{for(const q of[-3.5,5.5])cat.push>0?arc(q,0,2.6,3.5,5.9,'#d8f58a',1.8):(oval(q,-1,2.5,3,'#d8f58a'),oval(q+.5,-1,1,2.6,'#1c1a10'))};
const inCat=f=>{if(!cat||cat.wait>0)return;ctx.save();ctx.beginPath();ctx.rect(14,150,W-28,PAD-160);ctx.clip();ctx.translate(cat.x,318);ctx.scale(cat.d,1);f(cat.walk,Math.sin(cat.walk*2)*.8);ctx.restore()};
const kitty=()=>inCat((w,b)=>{const c='#e39a52',dk='#b9702f';oval(0,1,32,3,'#0006');
 for(const[a,o]of[[-15,0],[-9,2.6],[11,3.4],[17,.8]]){const q=Math.sin(w+o)*5,l=Math.max(0,Math.cos(w+o))*3;line(a,-13,a+q,-3-l,o===2.6||o===3.4?dk:c,6);oval(a+q+1.5,-2.5-l,4,2.6,'#fdeedd')}
 ctx.beginPath();ctx.moveTo(-19,-20);ctx.bezierCurveTo(-34,-22,-30,-40,-38+Math.sin(w*.4)*4,-42);ctx.strokeStyle=c;ctx.lineWidth=5.5;ctx.lineCap='round';ctx.stroke();
 oval(0,-18+b,22,10,c);for(const q of[-10,-3,4])arc(q,-25+b,5,.7,2.4,dk,2.6);oval(4,-12+b,12,4,'#f7d3a4');rr(12,-24+b,5,9,2,'#d8465a');circ(17,-15+b,2.6,GOLD);
 at(22,-28+b,1,cat.push>0?.18:Math.sin(w*.5)*.05,()=>{catHead(c);oval(2,2.6,1.6,1.1,'#d8606a');for(const q of[-1,1]){line(2+q*5,4,2+q*14,3,'#fff9',.9);line(2+q*5,5.5,2+q*13,7,'#fff9',.9)}})});
function dark(){const l=clamp(light*2.6,0,1),x=bx,y=clamp(ballY(),180,500),r=95+l*270,g=ctx.createRadialGradient(x,y,18,x,y,r);g.addColorStop(0,`rgba(5,7,22,${.8*(1-l)})`);g.addColorStop(l<1?.5:.6,`rgba(5,7,22,${.95*(1-l)+.03})`);g.addColorStop(1,`rgba(5,7,22,${.965-.58*l})`);ctx.fillStyle=g;ctx.fillRect(14,156,W-28,PAD-165);if(l>0)glow(x,y,150,'#ffdf9a',.17*l)}
function plank(){const a=Math.atan2(yR-yL,SPAN),len=Math.hypot(yR-yL,SPAN);
 for(const[x,y,c]of[[XL,yL,MINT],[XR,yR,CORAL]]){line(x,156,x,y,'#0004',4);line(x,156,x,y,'#e9d9b5aa',2);for(let q=164+(y%12);q<y-14;q+=12)line(x-1.6,q,x+1.6,q+3,'#8a6f4a',1.2)}
 ctx.save();ctx.translate((XL+XR)/2,(yL+yR)/2);ctx.rotate(a);rr(-len/2,-TH+6,len,2*TH+1,6,'#0005');const g=ctx.createLinearGradient(0,-TH,0,TH);g.addColorStop(0,'#ffe9c2');g.addColorStop(.3,'#e6b277');g.addColorStop(1,'#a0683a');rr(-len/2,-TH,len,2*TH,6,g);for(let i=0;i<7;i++)line(-len/2+30+i*48,1+i%2*2,-len/2+52+i*48,1+i%2*2,'#8a5a3a55',1.2);if(tense>0)fade(tense,()=>rr(-len/2,-TH,len,2*TH,6,null,'#ff8f7a',3));ctx.restore();
 for(const[x,y,c,s]of[[XL,yL,MINT,'L'],[XR,yR,CORAL,'R']]){const h=grip[s]!=null,al=!h&&phase==='roll'&&y<REST-4,r=(h?18:15)+(al?2*Math.sin(G.t*14):0);if(h)glow(x,y,38,c,.8);if(al)glow(x,y,46,'#ff4f5e',.8);circ(x,y+3,r,'#0006');circ(x,y,r,al?'#ff6f79':c,CREAM,2.5);oval(x-4,y-7,5,3,'#ffffff77',-.5);for(const q of[-1,1])tri(x-5,y+q*3,x+5,y+q*3,x,y+q*9,'#2a2440');
  if(al){const w=clamp(x,46,354);rr(w-32,y-46,64,25,10,'#ff6f79');txt('Držte!',w,y-33,16,'#2a1020')}}}

/* ---- dvě pracoviště dole ---- */
function pad(s){const x=s==='L'?6:206,c=s==='L'?MINT:CORAL,q=role(s),on=job[s]!=null,urgent=phase==='roll'&&(q==='lamp'?light<.33:fuss>.62),pul=urgent?.5+.5*Math.sin(G.t*11):0,y=PAD+(on?2:0),h=H-PAD-6;
 rr(x,PAD+4,188,h,16,'#0007');const g=ctx.createLinearGradient(0,y,0,y+h);g.addColorStop(0,on?'#3f4a85':'#313a6c');g.addColorStop(1,'#1f2549');rr(x,y,188,h,16,g,urgent?`rgba(255,${111+80*pul|0},121,1)`:c,urgent?3+pul*2:2);rr(x+10,y+3,168,2,1,'#ffffff22');
 const v=q==='lamp'?clamp(light,0,1):1-clamp((fuss-CALM)/(1-CALM),0,1);bar(x+14,y+9,160,8,v,v<.35?'#ff6f79':q==='lamp'?GOLD:'#a9c7ff','#0007');
 const ix=x+46,iy=y+51;
 if(q==='lamp'){const p=pump;if(light>.05){glow(ix+20,iy-6,46,'#ffe9a0',light);fade(light*.5,()=>{ctx.beginPath();ctx.moveTo(ix+15,iy-12);ctx.lineTo(ix+46,iy-24);ctx.lineTo(ix+46,iy+12);ctx.lineTo(ix+15,iy);ctx.fillStyle='#fff0b0';ctx.fill()})}
  at(ix,iy,1,-.06,()=>{at(-20,7,1,.5-.42*p,()=>rr(0,0,31,6,3,'#c9d2f5'));rr(-26,-12,32,17,7,'#d8465a');rr(-23,-10,26,4,2,'#ffffff55');rr(5,-14,13,21,4,'#e9edf8');rr(15,-15,4,23,2,light>.1?'#fff6c8':'#8a93b8');circ(-14,-3,3.5,'#ffe7a8')})}
 else{at(ix,iy+16,.42,0,()=>{at(0,0,1,rockA*1.6,()=>{arc(0,-52,58,.7,Math.PI-.7,'#c78d5c',8);rr(-44,-42,88,34,10,'#b27a4e');rr(-44,-42,88,7,3,'#e0ab78');oval(-20,-46,14,13,'#fbd0b0');rr(-6,-54,46,16,8,'#8fb6ee')})});for(const z of[-1,1])tri(ix+z*29,iy-5,ix+z*29,iy+7,ix+z*37,iy+1,urgent?'#ffb3a8':'#ffffff77')}
 txt(q==='lamp'?'Svítit':'Houpat',x+130,y+40,19,CREAM,'center',700);txt(q==='lamp'?'ťukejte':'sem a tam',x+130,y+62,15,c)
 ;if(phase==='roll'&&!seen[s]&&!on){const m=q==='lamp'?0:Math.sin(G.t*5)*26,d=q==='lamp'?Math.abs(Math.sin(G.t*5))*9:0;circ(x+46+m,y+64-d,13,'#fff8e755',CREAM,2.5)}}
function ready(){for(const[s,x,c,l]of[['L',104,MINT,'Levý hráč'],['R',296,CORAL,'Pravý hráč']]){const h=grip[s]!=null,p=Math.sin(G.t*4);rr(x-88,306,176,150,20,'#0d1230ee',h?c:'#ffffff44',h?3:2);txt(l,x,331,18,c,'center',700);
  if(h){circ(x,378,20,c);line(x-8,379,x-2,386,'#1a2040',4);line(x-2,386,x+9,371,'#1a2040',4);txt('Drží!',x,428,18,CREAM)}
  else{circ(x,374,17+p*2,null,c,2.5);circ(x,374,10,CREAM);for(const q of[-1,1])tri(x-7,374+q*24,x+7,374+q*24,x,374+q*32,c);txt('Přiložte prst',x,424,17,CREAM);txt('a už nepouštějte',x,443,15,'#c9d2f5')}}}
function banner(a,b,k){ctx.save();const s=k<.12?back(k/.12):k>.92?1-(k-.92)/.08:1;ctx.globalAlpha=clamp(s,0,1);ctx.translate(200,330);ctx.scale(.8+.2*s,.8+.2*s);rr(-160,-58,320,124,20,'#0006');rr(-160,-62,320,124,20,'#0d1230f2',GOLD,2);wrap(a,0,-26,290,19,GOLD);wrap(b,0,24,280,17,CREAM);ctx.restore()}

/* ---- ráno ---- */
function morning(p,t){const k=.25+.75*ease(clamp(p,0,1));let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,mix('#3a3560','#f3b994',k));g.addColorStop(.7,mix('#6a4c70','#ffdcb4',k));g.addColorStop(1,mix('#4a3850','#e9b48c',k));ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 fade(.14,()=>{for(let r=0;r<8;r++)for(let c=0;c<7;c++)star(c*66+(r%2)*33,30+r*58,6,'#fff',.3)});
 windowFrame(92,86,216,186,k,t,1.9);
 g=ctx.createLinearGradient(0,498,0,H);g.addColorStop(0,mix('#5a3d38','#c98f60',k));g.addColorStop(1,mix('#3d2a30','#a56c44',k));ctx.fillStyle=g;ctx.fillRect(0,498,W,H-498);rr(-5,492,W+10,9,3,'#fff3e0');for(let i=0;i<4;i++)line(0,528+i*32,W,528+i*32,'#0000001c',2);
 fade(.3*k,()=>{ctx.fillStyle='#fff2b8';for(const[a,b]of[[96,196],[204,304]]){ctx.beginPath();ctx.moveTo(a,290);ctx.lineTo(b,290);ctx.lineTo(b+(b-200)*.8,H);ctx.lineTo(a+(a-200)*.8,H);ctx.fill()}});
 for(const[x,c]of[[138,MINT],[262,CORAL]]){arc(x+11,268,5.5,-1.5,1.6,c,3.5);rr(x-10,257,21,23,5,c);rr(x-10,257,21,4,2,'#5b3a28');for(let i=0;i<2;i++){const q=(t*.4+i*.5)%1;fade(Math.sin(q*3.14)*.6,()=>arc(x-3+i*6+Math.sin(q*7)*3,251-q*24,4,1.6,4.6,'#fff',2.2))}}
 oval(200,560,170,34,mix('#5d4a86','#b98bb0',k));oval(200,560,150,27,null,0,'#ffffff55',3);
 crib(200,556,1.95,{t,wake:0,bear:1,bunny:1,mouth:'dudlik',quiet:phase==='end'&&pt>2.5&&state!=='won',rock:Math.sin(t*1.3)*.02});
 for(let i=0;i<14;i++)fade(k*(.35+.3*Math.sin(t+i*2)),()=>circ(80+(i*53+t*6)%250,300+(i*71+t*4)%250,1.6,'#fff8d0'));
 at(318,604,1.25,0,()=>{oval(0,3,33,6,'#0003');oval(0,-9,29,14+Math.sin(t*2)*.7,'#e39a52');for(const q of[-4,5,14])arc(q,-17,6,.7,2.4,'#b9702f',2.6);at(-20,-6,1,0,()=>catHead('#e39a52'));arc(-24.5,-7,2.5,.3,2.8,'#33201a',1.6);arc(-15.5,-7,2.5,.3,2.8,'#33201a',1.6);oval(-18,-3.5,1.6,1.1,'#d8606a');ctx.beginPath();ctx.ellipse(4,-5,25,9,0,.1,2.2);ctx.strokeStyle='#c9833f';ctx.lineWidth=6;ctx.lineCap='round';ctx.stroke()});
 fade(1-(k-.25)*3,()=>{ctx.fillStyle='#262f5c';ctx.fillRect(0,0,W,H)})}

/* ---- pravidla ---- */
function dropIn(){phase='ready';pt=0;item=null;near=0;bx=200;vx=0;rot=0;slosh=sloshV=0;yL=yR=tL=tR=REST;target=L.targets[deliv];light=.8;fuss=.42;trail=[]}
const lower=k=>{yL=item.a+(REST-item.a)*k;yR=item.b+(REST-item.b)*k};
function heartOut(){lives--;jig=1;shake();burst(293+lives*21,77,'#ff6f79',14)}
function swing(){if(swings.cd>0)return;swings.cd=.15;swings.n++;fuss=Math.max(CALM,fuss-(.085+.012*G.ease));beep(swings.n%2?294:247,.12,'sine',.07);if(swings.n%4===0&&phase==='roll')say('ššš',164+rnd(-14,14),62,'#cfe0ff',15)}

GAMES.gabca={icon:'🍼',to:'Pro Gábču a Ondru',title:'Noční směna',part:'směna',loseIcon:'👶',
 intro:'Hra jen pro dva, sami ji nezvládnete. Jsou dvě ráno, miminko spí. Zatím. Máte jedno prkýnko, čtyři ruce a spoustu děr ve zdi.',
 theme:['#141a33','#232c52','#ffd27a'],
 levels:[
  {name:'Dudlík',icon:'🌙',hint:'Položte telefon mezi sebe, každý má svou půlku a obě ruce. Jedním prstem držte a tahejte svůj konec prkýnka (když pustíte, spadne). Druhou rukou pracujte dole: vlevo ťukáním svítíte, vpravo houpete kolébku. Dudlík patří do svítícího kruhu.'},
  {name:'Lahvička',icon:'🍼',hint:'Práce se prohodila: teď se houpe vlevo a svítí vpravo. Děr přibylo a lahvička se rozjede mnohem snáz než dudlík. Domlouvejte se. Šeptem.'},
  {name:'Plyšák',icon:'🧸',hint:'Vlevo se svítí, vpravo houpe. Po římse se prochází kočka a do všeho šťouchá. Počkejte pod římsou, až přejde. Medvídkem to nekončí, zajíček chce taky domů.'}],
 init(lv){L=LV[lv];holes=L.holes.filter(h=>!h[2]||h[2]>G.ease);grip={L:null,R:null};job={L:null,R:null};off={L:0,R:0};seen={L:0,R:0};lives=5;wake=0;deliv=0;clock=L.clock[0];floats=[];noteT=0;noteI=0;rollD=0;nearCd=0;jig=0;cheer=0;tense=0;endP=0;fuss=.1;rockA=rockV=0;pump=0;warnT=0;swings={n:0,cd:0};cat=L.cat?{x:-120,d:1,walk:0,push:0,wait:2.5,mrr:0}:null;dropIn()},
 down(x,y,p){const s=x<W/2?'L':'R';
  if(y>=PAD-4){const r=role(s);job[s]={id:p,x,a:x,d:0};if(r==='lamp'){pump=1;light=Math.min(1,light+.25+.03*G.ease);burst(x,y-8,GOLD,4);beep(150,.05,'square',.035);beep(420+light*300,.06,'triangle',.05,.03);if(phase==='roll')seen[s]=1}}
  else{if(!grip[s])beep(s==='L'?392:494,.08,'sine',.08);grip[s]={id:p,y}}},
 move(x,y,p){for(const s of['L','R']){
  const j=job[s];if(j&&j.id===p){if(role(s)==='rock'){rockV+=clamp(x-j.x,-20,20)*.045;if(j.d>=0&&x<j.a-20||j.d<=0&&x>j.a+20){j.d=x>j.a?1:-1;j.a=x;swing();burst(x,y-6,'#a9c7ff',2);if(phase==='roll')seen[s]=1}else if(j.d>0)j.a=Math.max(j.a,x);else if(j.d<0)j.a=Math.min(j.a,x)}j.x=x;continue}
  const q=grip[s];if(!q||q.id!==p)continue;const d=(y-q.y)*GAIN;q.y=y;if(phase!=='roll')continue;
  const o=s==='L'?tR:tL,v=clamp((s==='L'?tL:tR)+d,TOP,REST),w=clamp(v,o-MAXT,o+MAXT);if(Math.abs(w-v)>1)tense=1;if(s==='L')tL=w;else tR=w}},
 up(x,y,p){for(const s of['L','R']){if(grip[s]&&grip[s].id===p)grip[s]=null;if(job[s]&&job[s].id===p)job[s]=null}},
 update(dt){pt+=dt;
  wake+=(clamp(fuss*1.02,0,1)-wake)*Math.min(1,dt*4);jig=Math.max(0,jig-dt*.8);cheer=Math.max(0,cheer-dt);tense=Math.max(0,tense-dt*3);nearCd-=dt;swings.cd-=dt;pump=Math.max(0,pump-dt*6);
  rockV+=(-rockA*46-rockV*2.6)*dt;rockV=clamp(rockV,-1.1,1.1);rockA=clamp(rockA+rockV*dt,-.15,.15);
  const cT=L.clock[0]+(L.clock[1]-L.clock[0])*(deliv/2+(deliv<2?Math.min(.3,G.t/400):0));clock+=Math.max(0,cT-clock)*Math.min(1,dt*1.6);
  for(const f of floats){f.t-=dt;f.y-=26*dt}floats=floats.filter(f=>f.t>0);
  noteT-=dt;if(noteT<=0&&phase!=='end'&&phase!=='cry'){const n=TUNE[noteI++%TUNE.length];if(n)beep(n*2,.5,'sine',.022);noteT=.42}
  if(cat&&phase!=='ready'){cat.push=Math.max(0,cat.push-dt);cat.mrr-=dt;if(cat.wait>0){cat.wait-=dt;if(cat.wait<=0){cat.d=cat.x<200?1:-1;beep(700,.1,'sine',.05);beep(560,.18,'sine',.05,.09)}}else{const v=(60-7*G.ease)*(cat.push>0?.35:1);cat.x+=cat.d*v*dt;cat.walk+=v*dt*.16;if(cat.x>440&&cat.d>0||cat.x<-40&&cat.d<0)cat.wait=3+G.ease}}
  if(phase==='ready'){if(pt>.25&&grip.L&&grip.R){phase='enter';pt=0;beep(520,.08,'sine',.1)}return}
  if(phase==='enter'){if(pt>.55){phase='roll';pt=0;off.L=off.R=0;beep(240,.07,'triangle',.1)}return}
  if(phase==='roll'){
   light=Math.max(0,light-(L.dim-.015*G.ease)*dt);fuss+=(L.fuss-.006*G.ease)*dt;
   warnT-=dt;if(warnT<=0){if(fuss>.7){warnT=.9;beep(520,.14,'sine',.07);beep(430,.2,'sine',.07,.12);say(pick(['ehe...','mňe...','e-e...']),160,66,'#ffc2b5',16)}else if(light<.28){warnT=.7;beep(190,.05,'square',.03)}}
   if(fuss>=1){phase='cry';pt=0;item={x:bx,y:ballY(),a:yL,b:yR};heartOut();for(let i=0;i<4;i++){beep(620,.2,'sawtooth',.05,i*.27);beep(470,.18,'sawtooth',.05,i*.27+.13)}say('UÁÁÁ!',188,150,'#ffc2b5',26);return}
   /* kdo pustí, tomu konec spadne */
   for(const s of['L','R']){off[s]=grip[s]?0:off[s]+dt;if(off[s]>.22){const v=150*dt;if(s==='L')tL=Math.min(REST,tL+v,tR+MAXT);else tR=Math.min(REST,tR+v,tL+MAXT)}}
   const vm=250*dt;yL+=clamp((tL-yL)*Math.min(1,dt*16),-vm,vm);yR+=clamp((tR-yR)*Math.min(1,dt*16),-vm,vm);
   const sin=(yR-yL)/Math.hypot(SPAN,yR-yL),acc=700*sin;vx+=acc*dt;vx*=Math.exp(-(L.fric+.12*G.ease)*dt);if(Math.abs(yR-yL)<4)vx*=Math.exp(-1.6*dt);
   sloshV+=(-slosh*90-sloshV*3.5+acc*.12)*dt;slosh+=sloshV*dt;
   const x0=bx;bx+=vx*dt;if(bx<37||bx>363){bx=clamp(bx,37,363);if(Math.abs(vx)>25){beep(200+Math.abs(vx),.06,'triangle',.08);burst(bx,ballY(),'#e9d9b5',4);sloshV+=vx*.03}vx*=-.32}
   rot+=(bx-x0)/R;rollD+=Math.abs(bx-x0);if(rollD>26){rollD=0;beep(120+rnd(0,25),.03,'triangle',.05)}
   const by=ballY();trail.push([bx,by]);if(trail.length>9)trail.shift();
   if(cat&&cat.wait<=0&&Math.abs(by-299)<27&&Math.abs(bx-cat.x-cat.d*4)<40){const s=bx>=cat.x+cat.d*4?1:-1;vx+=s*420*dt;if(vx*s<30)vx=s*30;if(cat.mrr<=0){cat.mrr=2.5;say('Mňau?',clamp(cat.x,60,340),262,'#ffd9a8');beep(620,.12,'sine',.1);beep(480,.2,'sine',.1,.11)}cat.push=.5}
   if(dist(bx,by,target[0],target[1])<21){phase='give';pt=0;item={x:bx,y:by};vx=0;fuss*=.3;good();burst(target[0],target[1],GOLD,34);return}
   let mn=99;for(const h of holes){const d=dist(bx,by,h[0],h[1])-fallR();mn=Math.min(mn,d);if(d<0){phase='fall';pt=0;item={x:bx,y:by,h,a:yL,b:yR};fuss=Math.min(.9,fuss+.15);heartOut();for(let i=0;i<5;i++)beep(420-i*65,.1,'triangle',.1,i*.07);say(lives>0?pick(['Ups!','Žbluňk.','Pššt!','Jejda!']):'Uááá!',clamp(h[0],60,340),h[1]-34,'#ffc2b5',21);burst(h[0],h[1],'#c9b8ff',14);return}}
   if(mn<7)near=1;else if(near&&mn>13){near=0;if(nearCd<=0){nearCd=5;say(pick(['Uf!','Těsně!','Fíha!']),clamp(bx,50,350),by-30,MINT);beep(880,.06,'sine',.06)}}
   return}
  if(phase==='fall'||phase==='cry'){if(pt>(phase==='cry'?1.5:.95)){if(lives<=0){lose('Miminko je vzhůru a právě to hlásí celému domu. Pochovat, zhluboka se nadechnout a znovu.');return}phase='reset';pt=0}else if(phase==='cry')lower(ease(clamp((pt-.5)/.9,0,1)));return}
  if(phase==='reset'){if(Math.max(yL,yR)<REST||Math.min(yL,yR)<REST)lower(ease(clamp(pt/.6,0,1)));if(pt>.65)dropIn();return}
  if(phase==='give'){if(pt>=1&&!item.done){item.done=1;deliv++;if(lives<5)lives++;cheer=6;jig=0;fuss=0;burst(164,98,'#ffb3c0',20);[392,523,659,784].forEach((f,i)=>beep(f,.3,'sine',.1,i*.12));say(L.cat?'Tuli tuli':S.lv?'Mlask mlask':'Cuc cuc',166,72,'#ffd9e0',17)}
   if(pt>1.9){item.a=yL;item.b=yR;if(deliv<2){phase='msg';pt=0}else if(S.lv===2){phase='end';pt=0}else{phase='done';clearLevel(S.lv===0?'Dudlík drží, miminko spokojeně cucá. Kolik je? Radši se nedívejte.':'Bříško plné, víčka těžká. Už zbývá jen kousek noci.')}}return}
  if(phase==='msg'){lower(ease(clamp(pt/.9,0,1)));if(pt>3.2){cheer=0;seen={L:0,R:0};dropIn()}return}
  if(phase==='end'){const p=endP;endP+=dt/3.6;for(let i=0;i<8;i++)if(p<i*.12+.1&&endP>=i*.12+.1)beep([262,330,392,523,440,523,659,784][i],.7,'sine',.09);if(pt>6)clearLevel('')}},
 draw(){if(phase==='end'){morning(endP,G.t);fade(clamp(pt-1.6,0,1),()=>txt('07:00',200,34,26,'#5a2f3c','center',700));fade(pt-2.6,()=>{rr(28,316,344,66,18,'#fff8e7e6');txt('Miminko spí. Směna splněna.',200,337,21,'#5a2f3c','center',700);txt('Teď honem taky, máte asi dvanáct minut.',200,362,16,'#6b3c44')});return}
  const k=L.kinds[Math.min(deliv,1)],by=ballY();
  backdrop();kitty();dark();holes.forEach(eyes);if(light<.4)inCat((w,b)=>at(22,-28+b,1,0,catEyes));else inCat((w,b)=>at(22,-28+b,1,cat.push>0?.18:Math.sin(w*.5)*.05,catEyes));goal();
  if(phase==='roll'){if(Math.abs(vx)>70)trail.forEach((q,i)=>circ(q[0],q[1],R*(.3+i*.06),'#ffffff10'));glow(bx,by,34,'#fff0c8',.35);thing(k,bx,by,1,rot,slosh*.25)}
  else if(phase==='enter'){const q=clamp(pt/.55,0,1),b=q<.6?(q/.6)**2:1,sq=q>.6?1-.2*Math.sin((q-.6)/.4*Math.PI):1;ctx.save();ctx.translate(bx,by+R-(1-b)*110);ctx.scale(2-sq,sq);ctx.globalAlpha=clamp(q*4,0,1);thing(k,0,-R,1,0);ctx.restore()}
  else if(phase==='fall'&&pt<.6){const q=pt/.6,e=out(clamp(q*1.8,0,1));ctx.save();ctx.beginPath();if(q>.35){ctx.arc(item.h[0],item.h[1],HR,0,7);ctx.clip()}ctx.globalAlpha*=1-q*q;thing(k,item.x+(item.h[0]-item.x)*e,item.y+(item.h[1]-item.y)*e+q*q*8,1-q*.65,rot+q*5);ctx.restore()}
  plank();
  if(phase==='cry'&&pt<1.1){const q=pt/1.1;fade(2.4-q*2.4,()=>thing(k,item.x+(200-item.x)*q*.3,item.y-150*q+330*q*q,1,rot+q*9))}
  pad('L');pad('R');room();
  if(phase==='ready'&&pt>.3)ready();
  if(phase==='give'&&!item.done){const q=ease(clamp(pt,0,1)),x=item.x+(166-item.x)*q,y=item.y+(94-item.y)*q-Math.sin(q*3.14)*46;for(let i=1;i<6;i++){const z=ease(clamp(pt-i*.045,0,1));star(item.x+(166-item.x)*z,item.y+(94-item.y)*z-Math.sin(z*3.14)*46,8-i,GOLD+'99',G.t*4+i)}glow(x,y,44,'#fff0b0',.8);thing(L.kinds[deliv],x,y,1+Math.sin(q*3.14)*.7-q*.3,rot*(1-q))}
  if(phase==='msg')banner(...L.msg,pt/3.2);
  for(const f of floats){ctx.save();ctx.globalAlpha=clamp(f.t*2,0,1);const s=1+1.75*Math.max(0,f.t-1.1);ctx.translate(f.x,f.y);ctx.scale(s,s);ctx.lineJoin='round';ctx.font=`700 ${f.sz}px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeStyle='#10142c';ctx.lineWidth=5;ctx.strokeText(f.s,0,0);txt(f.s,0,0,f.sz,f.col,'center',700);ctx.restore()}},
 /* jen pro testy */
 peek:()=>({phase,bx,by:ballY(),vx,yL,yR,tL,tR,lives,deliv,target,holes,cat,light,fuss,fallR:fallR(),clock,GAIN,roles:L.roles[Math.min(deliv,1)]}),
 winTitle:'Dobré ráno!',
 win:'Miminko spí, venku svítá a vy dva to spolu zvládáte skvěle. Ať je nocí s budíkem na druhou ranní co nejmíň a rán s teplou kávou co nejvíc.',
 extra(c){const k=cv._k,o=document.createElement('canvas');ctx.setTransform(k,0,0,k,0,0);morning(1,2);o.width=cv.width;o.height=Math.round(570*k);o.getContext('2d').drawImage(cv,0,-62*k);o.style.cssText='display:block;position:static;width:100%;max-width:290px;margin:4px auto 14px;border-radius:18px';o.setAttribute('role','img');o.setAttribute('aria-label','Miminko spí v kolébce, za oknem vychází slunce');c.append(o)}
};
})();
