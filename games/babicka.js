(()=>{
const TAU=Math.PI*2,sin=Math.sin,cos=Math.cos,BG='#120d33';
/* ---------- symboly: [x, y, je to bod?, ostrý roh?] ---------- */
const ring=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const polar=(cx,cy,r,a)=>[cx+cos(a)*r,cy+sin(a)*r];
const SYM=[
 {n:'slunce',col:'#ffc94d',closed:1,p:ring(16,i=>[...polar(200,315,i%2?86:138,-Math.PI/2+i*TAU/16),i%2?0:1])},
 {n:'vlnu',col:'#5fe3f0',p:ring(6,i=>[48+i*61,i%2?232:312,1])},
 {n:'květinu',col:'#ff8fc0',p:[[200,500,1],[204,420,0],[200,322,0,1],...ring(5,i=>{const a=(90+36+72*i)*Math.PI/180,q=(x,r)=>polar(200,268,r,a+x);return[[...q(-.42,98),0],[...q(0,124),1],[...q(.42,98),0],...(i<4?[[...q(.628,44),0,1]]:[])]}).flat(),[200,316,1,1]]},
 {n:'kočičku',col:'#ffb066',closed:1,p:[[98,165,1,1],[156,220,0,1],[200,210,0],[244,220,0,1],[302,165,1,1],[322,300,1],[278,395,1],[200,430,1],[122,395,1],[78,300,1]]},
 {n:'hvězdu',col:'#a9c8ff',closed:1,p:ring(10,i=>[...polar(200,322,i%2?74:158,-Math.PI/2+i*TAU/10),1,1])},
 {n:'srdce',col:'#ff7f9d',closed:1,p:[[200,242,1,1],[262,178,1],[334,222,1],[298,342,1],[200,450,1,1],[102,342,1],[66,222,1],[138,178,1]]}
];
for(const s of SYM){ // hustá křivka + indexy bodů
  const P=s.p,N=P.length,at=i=>s.closed?P[(i+N)%N]:P[clamp(i,0,N-1)];s.d=[];s.a=[];
  const tan=i=>{const p=at(i);if(p[3])return[0,0];const a=at(i-1),b=at(i+1);return[(b[0]-a[0])/2,(b[1]-a[1])/2]};
  for(let i=0;i<N;i++){if(P[i][2])s.a.push(s.d.length);if(!s.closed&&i===N-1){s.d.push([P[i][0],P[i][1]]);break}
    const p=at(i),q=at(i+1),u=tan(i),v=tan(i+1);
    for(let j=0;j<16;j++){const t=j/16,t2=t*t,t3=t2*t,a=2*t3-3*t2+1,b=t3-2*t2+t,c=3*t2-2*t3,e=t3-t2;s.d.push([a*p[0]+b*u[0]+c*q[0]+e*v[0],a*p[1]+b*u[1]+c*q[1]+e*v[1]])}}
  if(s.closed)s.d.push([P[0][0],P[0][1]]);
  s.an=s.a.map(i=>s.d[i]);
}
const WOKE=['Nebe se probudilo a slunce zase hřeje!','Moře má zpátky svou modrou!','Sopka, palmy i kaktusy ožily!','Bílé domky svítí a kočka je vzhůru!','Snesla se kouzelná noc plná hvězd!','Sopka rozdává světlo a lásku!'];
const DONE=['Krásné sluníčko!','Nádherná vlna!','Ta se ti povedla!','Mňau! Je jako živá!','Září jako ta pravá!','Srdce plné lásky!'];
const TREAT=[
 {t:'Ťukni na světýlka v moři. Někdo si chce hrát!',e:'Celé moře tančí radostí!',s:[[70,462],[182,452],[300,468],[120,540],[250,540]]},
 {t:'Ťukni na poupata, ať rozkvetou.',e:'Taková krása! To umí jen tvoje ruce.',s:[[62,470],[120,392],[262,392],[338,335],[60,330],[128,590],[300,590]]},
 {t:'Ťukni na lucerny, ať vzlétnou ke hvězdám.',e:'Celý ostrov svítí. Díky tobě, babi.',s:[[60,455],[165,448],[292,452],[352,520],[226,500],[105,540],[318,592]]}
];
const SKYL=[[60,150],[130,122],[205,170],[352,222],[262,128],[95,232],[40,290]];
/* ---------- stav ---------- */
let lv=0,si=0,sym=SYM[0],ph='trace',pt=0,n=0,L=0,part=0,ptr=new Map(),idle=0,hold=0,grace=0,hx=200,hy=330,R=0,P=[],tail=[],tg=[],dim=0,time=20,amb=0,tick=0,chimeN=0,bfly=[],said=0,rings=[],press=0;
/* ---------- barvy a světlo ---------- */
const cc={},hc={},hex=h=>hc[h]||(hc[h]=[1,3,5].map(i=>parseInt(h.substr(i,2),16)));
function col(d,k,ni,nk){const key=d+k+(nk?ni:'');if(cc[key])return cc[key];let c=hex(d);
  if(!k){const l=(c[0]*.3+c[1]*.59+c[2]*.11)*.58;c=[l+50,l+53,l+66]}else if(nk&&ni)c=hex(ni);
  return cc[key]='rgb('+c.map(Math.round)+')'}
const spr={};
function sprite(kind,c){const key=kind+c;if(spr[key])return spr[key];const z=kind?128:64,s=spr[key]=document.createElement('canvas');s.width=s.height=z;const g=s.getContext('2d'),[a,b,d]=hex(c),q=g.createRadialGradient(z/2,z/2,0,z/2,z/2,z/2);
  const S=kind?[[0,1],[.25,.6],[.5,.27],[.75,.08],[1,0]]:[[0,-.95],[.18,.75],[.5,.22],[1,0]];for(const[o,v]of S)q.addColorStop(o,v<0?`rgba(255,255,255,${-v})`:`rgba(${a},${b},${d},${v})`);g.fillStyle=q;g.fillRect(0,0,z,z);return s}
function stamp(k,x,y,r,c,al){if(al<=0||r<=0)return;const o=ctx.globalAlpha;ctx.globalAlpha=o*Math.min(1,al);ctx.drawImage(sprite(k,c),x-r,y-r,r*2,r*2);ctx.globalAlpha=o}
const glow=(x,y,r,c,al=1)=>stamp(0,x,y,r,c,al),halo=(x,y,r,c,al=1)=>stamp(1,x,y,r,c,al);
const lite=f=>{ctx.save();ctx.globalCompositeOperation='lighter';f();ctx.restore()};
const vg=(y0,y1,...s)=>{const g=ctx.createLinearGradient(0,y0,0,y1);s.forEach((c,i)=>g.addColorStop(i/(s.length-1),c));return g};
const hg=(x0,x1,...s)=>{const g=ctx.createLinearGradient(x0,0,x1,0);s.forEach((c,i)=>g.addColorStop(i/(s.length-1),c));return g};
const poly=(p,c)=>{ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();ctx.fillStyle=c;ctx.fill()};
const ell=(x,y,a,b,c,r=0)=>{ctx.beginPath();ctx.ellipse(x,y,Math.max(0,a),Math.max(0,b),r,0,TAU);ctx.fillStyle=c;ctx.fill()};
const fr=v=>v-Math.floor(v),hsh=i=>fr(sin(i*127.1+3.7)*43758.5);
const eo=t=>1-Math.pow(1-clamp(t,0,1),3),back=t=>{t=clamp(t,0,1)-1;return 1+2.7*t*t*t+1.7*t*t};
/* ---------- zvuk ---------- */
let bus=null;
function out(){if(!ac)return null;if(!bus||bus.context!==ac){bus=ac.createGain();bus.gain.value=.8;const d=ac.createDelay(1),f=ac.createGain(),w=ac.createGain();d.delayTime.value=.33;f.gain.value=.38;w.gain.value=.35;bus.connect(ac.destination);bus.connect(d);d.connect(f);f.connect(d);d.connect(w);w.connect(ac.destination)}return bus}
function tone(f,d,v,at=.008,when=0,type='sine'){const b=out();if(!b)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+when;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(d,at+.05));o.connect(g);g.connect(b);o.start(t);o.stop(t+Math.max(d,at+.05)+.1);o.onended=()=>g.disconnect()}
const PEN=[261.6,293.7,329.6,392,440,523.3,587.3,659.3,784,880,1046.5,1174.7];
const chime=(i,when=0,v=.13)=>{const f=PEN[clamp(i,0,11)];tone(f,1.9,v,.006,when);tone(f*2.01,1.1,v*.35,.006,when);tone(f*3.98,.45,v*.14,.004,when)};
const pad=(i,v=.035)=>[[130.8,196,329.6],[110,164.8,261.6],[87.3,174.6,261.6],[98,196,293.7]][i%4].forEach(f=>tone(f,5.5,v,2.2,0,'triangle'));
/* ---------- částice ---------- */
function puff(x,y,c,k=6,v=40,r=12,g=0){for(let i=0;i<k;i++){if(P.length>200*Q)P.shift();const a=rnd(0,TAU),s=rnd(.2,1)*v,T=rnd(.7,1.7);P.push({x,y,vx:cos(a)*s,vy:sin(a)*s,t:T,T,r:rnd(.4,1)*r,c,g})}}
const wave=(x,y,c,r=80)=>rings.push({x,y,c,r,t:0});
/* ---------- krajina: části ---------- */
function palm(x,y,h,ln,k,nk,ph0,sway){const sw=k&&sway?sin(time*.9+ph0)*3:0,tx=x+ln+sw,ty=y-h,w=h*.045;
  const C=()=>{ctx.beginPath();ctx.moveTo(x-w*1.6,y);ctx.quadraticCurveTo(x+ln*.1-w,y-h*.55,tx-w*.6,ty);ctx.lineTo(tx+w*.6,ty);ctx.quadraticCurveTo(x+ln*.1+w,y-h*.55,x+w*1.6,y)};
  C();ctx.fillStyle=col('#9a6b42',k,'#4a3560',nk);ctx.fill();
  ctx.strokeStyle=col('#6f4a2c',k,'#2a1d45',nk);ctx.lineWidth=Math.max(.8,h*.011);ctx.lineCap='butt';ctx.beginPath();const N=h>120?20:8;for(let i=1;i<N;i++){const t=i/N,px=(1-t)*(1-t)*x+2*t*(1-t)*(x+ln*.1)+t*t*tx,py=(1-t)*(1-t)*y+2*t*(1-t)*(y-h*.55)+t*t*ty,q=w*(1.3-t*.75);ctx.moveTo(px-q,py-q*.2);ctx.quadraticCurveTo(px,py+q*.7,px+q,py-q*.2)}ctx.stroke();
  const l=h*.5,cs=[col('#1b6b40',k,'#123a4a',nk),col('#2f9450',k,'#1a5060',nk),col('#5cc268',k,'#33788a',nk)];ctx.lineCap='round';
  for(let z=0;z<3;z++){ctx.strokeStyle=cs[z];ctx.lineWidth=Math.max(.9,h*(z===2?.011:.017));ctx.beginPath();
    for(let i=z;i<13;i+=3){const a=-Math.PI*(i/12)+(sway&&k?sin(time*1.3+i+ph0)*.05:.02),ex=tx+cos(a)*l*(1+.12*sin(i*2.3)),ey=ty+sin(a)*l*.6+l*.36,mx=tx+cos(a)*l*.55,my=ty+sin(a)*l*.75-l*.17;
      ctx.moveTo(tx,ty);ctx.quadraticCurveTo(mx,my,ex,ey);const M=h>120?17:9;
      for(let j=1;j<M;j++){const t=j/(M-.4),u=1-t,qx=u*u*tx+2*t*u*mx+t*t*ex,qy=u*u*ty+2*t*u*my+t*t*ey,ll=l*.27*sin(t*2.5+.4);ctx.moveTo(qx,qy);ctx.lineTo(qx+cos(a)*ll*.5-ll*.2,qy+ll);ctx.moveTo(qx,qy);ctx.lineTo(qx+cos(a)*ll*.5+ll*.32,qy+ll*.66)}}
    ctx.stroke()}
  if(h>120)for(const[a,b]of[[-7,6],[6,8],[0,13]]){circ(tx+a,ty+b,5.5,col('#d98b3a',k,'#6a4266',nk));circ(tx+a-1.6,ty+b-1.8,1.7,col('#ffd08a',k,'#a57aa0',nk))}}
function column(x,y,w,h,k,nk){rr(x-w/2,y-h,w,h+6,w/2,hg(x-w/2,x+w/2,col('#2f8f5b',k,'#1b4a58',nk),col('#7ad486',k,'#3b8583',nk),col('#3a9a5c',k,'#1d5060',nk),col('#174f38',k,'#0c2436',nk)));
  ctx.strokeStyle=col('#1d6544',k,'#0f2c3e',nk);ctx.lineWidth=1.1;ctx.globalAlpha=.65;for(const q of[-.3,-.1,.12,.32]){ctx.beginPath();ctx.moveTo(x+q*w*.7,y-h+w*.16);ctx.quadraticCurveTo(x+q*w,y-h+w*.5,x+q*w,y);ctx.stroke()}ctx.globalAlpha=1;
  ctx.strokeStyle=col('#fff6d8',k,'#a9bdd0',nk);ctx.lineWidth=.8;ctx.beginPath();for(let i=0;i<h/9-2;i++)for(const q of[-.3,-.1,.12,.32]){const a=x+q*w,b=y-h+w*.55+i*9;ctx.moveTo(a-2.4,b-1.6);ctx.lineTo(a,b);ctx.lineTo(a+2.4,b-1.6);ctx.moveTo(a,b);ctx.lineTo(a,b+2.4)}ctx.stroke()}
function agave(x,y,s,k,nk){for(let i=0;i<11;i++){const j=i%2?i:10-i,a=-Math.PI*(j+.5)/11,L1=s*(.78+.22*sin(i*2.1+1)),px=cos(a+Math.PI/2)*s*.12,py=sin(a+Math.PI/2)*s*.12,ex=x+cos(a)*L1,ey=y+sin(a)*L1;ctx.beginPath();ctx.moveTo(x-px,y-py);ctx.quadraticCurveTo(x+cos(a)*L1*.5-px*1.5,y+sin(a)*L1*.6-py*1.5,ex,ey);ctx.quadraticCurveTo(x+cos(a)*L1*.5+px*1.5,y+sin(a)*L1*.6+py*1.5,x+px,y+py);ctx.fillStyle=i%2?col('#6cc7a8',k,'#30707c',nk):col('#3d9480',k,'#1c4a5c',nk);ctx.fill();ctx.strokeStyle=col('#c9f0c9',k,'#6aa6ac',nk);ctx.globalAlpha=.55;ctx.lineWidth=1;ctx.stroke();ctx.globalAlpha=1}}
function pear(x,y,s,k,nk){for(const[a,b,r,q]of[[0,-14,15,0],[-15,-33,12,-.4],[14,-35,13,.35],[-20,-55,9,-.2],[8,-57,10,-.1],[26,-53,9,.6]]){ctx.save();ctx.translate(x+a*s,y+b*s);ctx.rotate(q);ctx.beginPath();ctx.ellipse(0,0,r*s*.8,r*s,0,0,TAU);const g=ctx.createRadialGradient(-r*s*.3,-r*s*.4,1,0,0,r*s*1.1);g.addColorStop(0,col('#9be08a',k,'#4b8f8e',nk));g.addColorStop(1,col('#2f8752',k,'#184656',nk));ctx.fillStyle=g;ctx.fill();ctx.fillStyle=col('#fff6d8',k,'#a9bdd0',nk);for(let i=0;i<8;i++)ctx.fillRect((hsh(i+a)-.5)*r*s*1.1,(hsh(i+b)-.5)*r*s*1.3,1.4,1.4);if(b<-50){for(const m of[-5,0,5])ell(m*s*.8,-r*s-1,2.6*s,4*s,col('#e8485f',k,'#8a3c70',nk))}ctx.restore()}}
function house(x,y,w,h,k,nk,acc,chim){const W1=col('#fffdf5',k,'#a49ed8',nk),W2=col('#fff0da',k,'#827cba',nk),W3=col('#d3c5c6',k,'#575290',nk);
  ell(x+w*.6,y+1,w*.62,3.5,'rgba(30,10,40,.25)');
  if(chim){const c=x+w*.72;ctx.fillStyle=hg(c-5,c+5,W1,W3);ctx.fillRect(c-4.5,y-h-13,9,15);ell(c,y-h-13,7,6.5,W1);ell(c+2.5,y-h-12,4,5,W3);poly([[c-3,y-h-18],[c+3,y-h-18],[c,y-h-27]],W1);for(const q of[-3,0,3])circ(c+q,y-h-8,1,W3)}
  ctx.fillStyle=hg(x,x+w,W1,W2,W3);ctx.fillRect(x,y-h,w,h);ctx.fillStyle=W1;ctx.fillRect(x-1.5,y-h-2,w+3,4.5);ctx.fillStyle='rgba(60,30,70,.16)';ctx.fillRect(x,y-h+2.5,w,2);ctx.fillStyle=col('#5a4650',k,'#2a2050',nk);ctx.globalAlpha=.5;ctx.fillRect(x,y-3,w,3);ctx.globalAlpha=1;
  const a=col(acc,k,'#2f5a7c',nk),lit=k&&nk?'#ffd873':col('#3f5f7c',k);
  rr(x+w*.1,y-h*.54,w*.2,h*.54,w*.06,a);line(x+w*.2,y-h*.48,x+w*.2,y-1,'rgba(0,0,0,.25)',1);
  for(const q of(w>40?[.4,.7]:[.5])){const ww=w*.17,wy=y-h*.68,hh=h*.3;ctx.fillStyle=lit;ctx.fillRect(x+w*q,wy,ww,hh);ctx.fillStyle=a;ctx.fillRect(x+w*q-ww*.45,wy-1,ww*.42,hh+2);ctx.fillRect(x+w*q+ww*1.03,wy-1,ww*.42,hh+2);ctx.fillRect(x+w*q+ww*.44,wy,1.2,hh);ctx.fillStyle=W1;ctx.fillRect(x+w*q-1,wy+hh,ww+2,1.6);if(k&&nk)lite(()=>halo(x+w*q+ww/2,wy+hh/2,22,'#ffb84d',.7))}}
function church(x,y,k,nk){const W1=col('#fffdf5',k,'#aaa4dc',nk),W3=col('#d3c5c6',k,'#575290',nk),s=col('#5a4048',k,'#2c2152',nk);
  ctx.fillStyle=hg(x,x+44,W1,W3);poly([[x,y],[x,y-34],[x+22,y-46],[x+44,y-34],[x+44,y]],hg(x,x+44,W1,W1,W3));ctx.strokeStyle=s;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(x-1,y-34);ctx.lineTo(x+22,y-46);ctx.lineTo(x+45,y-34);ctx.stroke();
  ctx.fillStyle=hg(x+38,x+56,W1,W3);ctx.fillRect(x+38,y-64,18,64);ctx.fillStyle=s;ctx.fillRect(x+37,y-66,20,3);ctx.fillRect(x+37,y-46,20,2);rr(x+42.5,y-61,9,13,4,s);circ(x+47,y-54,2.8,col('#f0b840',k,'#c9a05a',nk));ell(x+47,y-67,8,8,W1);ell(x+50,y-66,4.5,7,W3);line(x+47,y-75,x+47,y-83,s,1.6);line(x+44,y-80,x+50,y-80,s,1.6);
  ctx.beginPath();ctx.moveTo(x+14,y);ctx.lineTo(x+14,y-14);ctx.arc(x+21,y-14,7,Math.PI,0);ctx.lineTo(x+28,y);ctx.fillStyle=col('#8a5530',k,'#4b315e',nk);ctx.fill();ctx.strokeStyle=s;ctx.lineWidth=1.5;ctx.stroke();circ(x+22,y-31,4,k&&nk?'#ffd873':col('#3f5f7c',k),s,1.5);if(k&&nk)lite(()=>halo(x+22,y-31,20,'#ffb84d',.8))}
/* ---------- krajina: statické vrstvy (kreslí se jednou do paměti) ---------- */
const VOL=()=>{ctx.beginPath();ctx.moveTo(-30,425);ctx.bezierCurveTo(60,380,112,300,146,229);ctx.quadraticCurveTo(164,239,182,234);ctx.quadraticCurveTo(204,240,218,226);ctx.bezierCurveTo(250,300,310,375,420,425);ctx.closePath()};
const beachY=x=>578+sin(x*.012+.6)*13;
const LAY={
 back:[0,430,({sky,nt})=>{
  ctx.fillStyle=vg(0,400,col('#1f78c8',sky,'#080829',nt),col('#4aa9e2',sky,'#1d1756',nt),col('#96d6ef',sky,'#4a2878',nt),col('#ffe9b8',sky,'#b5528a',nt),col('#ffd08f',sky,'#ef8a86',nt));ctx.fillRect(0,0,W,430);
  if(nt)lite(()=>{for(let i=0;i<170;i++){const u=hsh(i+300),x=u*460-30,y=250-u*230+(hsh(i+400)+hsh(i+500)-1)*85;halo(x,y,16+hsh(i)*30,['#6a7cff','#c07cff','#5fc4ff','#ff9ad0'][i%4],.055);if(y<290)glow(x,y,.8+hsh(i+9)*1.7,'#e6ecff',.8)}
    for(let i=0;i<210;i++){const y=hsh(i+200)*300;glow(hsh(i)*400,y,1+hsh(i+90)*2.6,i%6?'#cfe0ff':'#ffd9a0',(.45+hsh(i+8)*.5)*(1-y/420))}halo(316,132,110,'#bfcaff',.4)});
  else{ctx.lineCap='round';for(let i=0;i<46;i++){const x=hsh(i+40)*440-20,y=60+hsh(i+41)*230,l=30+hsh(i+42)*80;ctx.strokeStyle=sky?'#ffffff':'#c6c8d2';ctx.globalAlpha=.035+hsh(i)*.06;ctx.lineWidth=2+hsh(i+43)*7;ctx.beginPath();ctx.moveTo(x-l/2,y);ctx.quadraticCurveTo(x,y-7,x+l/2,y-3);ctx.stroke()}ctx.globalAlpha=1;if(sky)halo(316,132,190,'#ffe9b0',.6)}
  if(nt){circ(316,132,25,'#fff6dc');ctx.save();ctx.beginPath();ctx.arc(316,132,25,0,TAU);ctx.clip();for(const[a,b,r]of[[-8,-7,6],[7,8,7.5],[6,-12,3.6],[-10,9,4],[14,-3,3]])ell(316+a,132+b,r,r*.9,'rgba(200,184,160,.45)');halo(340,146,30,'#8a7fb8',.5);ctx.restore()}
  else if(!sky)circ(316,132,26,'#b3b3bd')}],
 land:[205,640,({land,town,nt,sea})=>{
  const ridge=(p,c1,c2,y0)=>{ctx.beginPath();ctx.moveTo(-5,440);p.forEach(([x,y],i)=>{if(!i)return ctx.lineTo(x,y);const a=p[i-1];ctx.bezierCurveTo((a[0]+x)/2,a[1],(a[0]+x)/2,y,x,y)});ctx.lineTo(405,440);ctx.fillStyle=vg(y0,405,c1,c2);ctx.fill()};
  ridge([[-5,300],[40,284],[95,318],[170,330],[250,300],[322,252],[352,258],[405,300]],col('#b99aa8',land,'#5c4390',nt),col('#ecc7a4',land,'#a85a90',nt),250);
  ridge([[-5,336],[58,316],[84,320],[150,352],[262,342],[330,304],[372,312],[405,330]],col('#c57a66',land,'#4a2f74',nt),col('#e2a274',land,'#7c4480',nt),300);
  VOL();ctx.fillStyle=hg(50,345,col('#f0a566',land,'#8d4c80',nt),col('#dd7345',land,'#6f3872',nt),col('#b34c36',land,'#4c2862',nt),col('#642a36',land,'#241645',nt));ctx.fill();
  ctx.save();VOL();ctx.clip();ctx.lineCap='round';
  for(let i=0;i<620;i++){const u=hsh(i),v=Math.pow(hsh(i+1000),.8),f=v=>[(148+u*70)*(1-Math.pow(v,1.25))+(-60+u*500)*Math.pow(v,1.25)+sin(v*9+i)*2,230+v*200],a=f(v),b=f(v+.05+hsh(i+7)*.09),lt=u<.46+hsh(i+5)*.2-.1;
    ctx.strokeStyle=lt?['#ffd79a','#ffb877','#ff9a5e'][i%3]:['#3a1428','#5a1f30','#8a3436'][i%3];if(!land)ctx.strokeStyle=lt?'#d8d8e0':'#3c3c4c';else if(nt)ctx.strokeStyle=lt?['#ffa2b4','#c878b8','#e890b0'][i%3]:['#150a30','#2a1550','#3a1c58'][i%3];
    ctx.globalAlpha=.05+hsh(i+3)*.15;ctx.lineWidth=1+hsh(i+2)*4.5;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.stroke()}
  for(let i=0;i<7;i++){const x0=152+i*10,x1=-20+i*62;ctx.beginPath();ctx.moveTo(x0,230);ctx.bezierCurveTo(x0-6+i*4,290,x1+20,330,x1,440);ctx.lineTo(x1+16+i,440);ctx.bezierCurveTo(x1+34,335,x0+i*4,290,x0+2,230);ctx.fillStyle=nt?'#120a30':'#4a1828';ctx.globalAlpha=.13;ctx.fill()}ctx.globalAlpha=1;
  ctx.fillStyle=vg(345,425,'rgba(0,0,0,0)',col('#5f9150',land,'#23355a',nt));ctx.globalAlpha=.85;ctx.fillRect(0,345,W,95);ctx.globalAlpha=1;
  for(let r=0;r<4;r++)for(let c=0;c<22;c++){const x=c*20+(r%2)*10-8,y=364+r*10+sin(c*.7)*3,s=3.2+r*.8;ctx.beginPath();ctx.arc(x,y,s+2,Math.PI*.9,Math.PI*2.1);ctx.strokeStyle=col('#3a2630',land,'#170f34',nt);ctx.lineWidth=1.8;ctx.stroke();circ(x,y,s*.72,col('#4fae4c',land,'#2c6a70',nt));circ(x-1,y-1,s*.35,col('#a6e070',land,'#5a9a94',nt))}ctx.restore();
  ell(182,231,36,7.5,col('#7a3038',land,'#2a1648',nt));ell(182,233,30,5,col('#30101c',land,'#0d0722',nt));ctx.beginPath();ctx.ellipse(182,231,36,7.5,0,Math.PI*1.02,Math.PI*1.75);ctx.strokeStyle=col('#ffc890',land,'#c07ab0',nt);ctx.lineWidth=1.6;ctx.stroke();
  // vesnice
  ctx.beginPath();ctx.moveTo(0,436);ctx.lineTo(0,398);ctx.quadraticCurveTo(100,388,200,400);ctx.quadraticCurveTo(300,390,400,402);ctx.lineTo(400,436);ctx.fillStyle=vg(392,428,col('#c49c60',land,'#4a3868',nt),col('#7d6242',land,'#2a2050',nt));ctx.fill();
  palm(36,404,66,-6,land,nt,1);palm(212,402,60,7,land,nt,3);palm(312,402,50,-4,land,nt,4);palm(366,406,74,-5,land,nt,5);
  house(4,405,28,20,town,nt,'#2b7fc4');house(56,406,46,30,town,nt,'#2f9a62',1);house(100,410,34,24,town,nt,'#2b7fc4');church(142,409,town,nt);house(230,408,46,32,town,nt,'#2f9a62');house(270,411,54,27,town,nt,'#2b7fc4',1);house(328,408,32,34,town,nt,'#2f9a62');house(372,407,30,22,town,nt,'#2b7fc4');
  for(const[x,y]of[[136,406],[226,407],[324,408],[54,405],[368,407]])for(let i=0;i<13;i++)circ(x+(hsh(i+x)-.5)*17,y-hsh(i+x+9)*20,2.6,town?(nt?['#c04a94','#8a3488'][i%2]:['#ee4c90','#ff83b4','#c92a74'][i%3]):col('#8a6070',0));
  ctx.beginPath();ctx.moveTo(0,440);for(let x=0;x<=400;x+=8)ctx.lineTo(x,411+4*sin(x*.07)+3*sin(x*.19)+hsh(x)*4);ctx.lineTo(400,440);ctx.fillStyle=vg(408,430,col('#5b4048',land,'#2c1f50',nt),col('#241a26',land,'#100b28',nt));ctx.fill();
  // moře
  ctx.fillStyle=vg(424,590,col('#7ee6dc',sea,'#6a4a96',nt),col('#35bcd0',sea,'#3a2f80',nt),col('#1a8fc0',sea,'#201c62',nt),col('#0f6aa4',sea,'#110f40',nt));ctx.fillRect(0,425,W,215);
  ctx.lineCap='round';for(let i=0;i<150;i++){const q=hsh(i+600),y=428+q*q*150,l=6+q*36;ctx.strokeStyle=i%2?(sea?(nt?'#a89cff':'#d6fff6'):'#d0d2dc'):(nt?'#080622':sea?'#0a5a90':'#3c4054');ctx.globalAlpha=.07+hsh(i+601)*.1;ctx.lineWidth=1+q*2.4;const x=hsh(i+602)*440-20;ctx.beginPath();ctx.moveTo(x-l/2,y);ctx.quadraticCurveTo(x,y-2-q*2,x+l/2,y);ctx.stroke()}ctx.globalAlpha=1;
  ctx.fillStyle=vg(424,434,nt?'rgba(255,190,220,.25)':'rgba(255,255,255,.5)','rgba(255,255,255,0)');ctx.fillRect(0,425,W,9)}],
 front:[470,640,({land,town,nt})=>{
  ctx.beginPath();ctx.moveTo(0,640);for(let x=0;x<=400;x+=10)ctx.lineTo(x,beachY(x));ctx.lineTo(400,640);ctx.fillStyle=vg(566,640,col('#7a5d60',land,'#3c2b62',nt),col('#4a3840',land,'#22184a',nt),col('#2a2028',land,'#110c2c',nt));ctx.fill();
  for(let i=0;i<330;i++){const x=hsh(i+3)*400,y=beachY(x)+4+hsh(i+71)*56;circ(x,y,.5+hsh(i)*1.4,i%3?(nt?'rgba(190,170,255,.22)':'rgba(255,225,195,.26)'):'rgba(0,0,0,.28)')}
  for(const[x,y,r]of[[118,606,9],[322,598,8],[336,606,5],[12,596,8]]){ell(x,y+r*.5,r*1.2,r*.4,'rgba(0,0,0,.3)');ell(x,y,r,r*.68,col('#463840',land,'#231a48',nt));ell(x-r*.25,y-r*.25,r*.55,r*.28,col('#8d7274',land,'#5a4a86',nt))}
  ell(62,630,62,8,'rgba(0,0,0,.3)');column(34,622,25,112,land,nt);column(94,628,22,82,land,nt);column(64,628,29,146,land,nt);rr(74,556,26,12,6,col('#3a9a5c',land,'#1d5060',nt));column(97,566,13,34,land,nt);agave(14,636,34,land,nt);pear(336,640,.92,land,nt);agave(388,640,32,land,nt);
  if(land)for(const[x,y]of[[34,510],[64,482],[94,546],[97,532]])for(let i=0;i<7;i++)circ(x+cos(i*TAU/6)*(i<6?5:0),y+sin(i*TAU/6)*(i<6?3.6:0),i<6?3.6:2.6,i<6?(nt?'#d867a8':['#ff6fa3','#ff92bb'][i%2]):'#ffe07a');
  ell(216,642,92,8,'rgba(0,0,0,.35)');rr(142,600,152,46,7,vg(600,640,col('#fffaf0',town,'#8a84c4',nt),col('#d3c4bf',town,'#4d4785',nt)));for(const[a,b,r]of[[160,622,7],[186,630,8],[250,624,9],[276,632,7],[218,632,7]])ell(a,b,r*1.3,r*.7,col('#5a4650',town,'#33295f',nt));
  ctx.fillStyle='rgba(50,20,60,.2)';ctx.fillRect(143,606,150,4);rr(136,595,164,12,6,vg(595,607,col('#ffffff',town,'#bab4e6',nt),col('#e6d8cc',town,'#7d77b6',nt)));
  for(let i=0;i<34;i++){const u=hsh(i+810);circ(278+u*28-6*hsh(i),596+hsh(i+820)*hsh(i+811)*34,3.1,i%4?(town?(nt?['#c04a94','#93388e'][i%2]:['#ee4c90','#ff83b4','#d6317e'][i%3]):col('#9a7080',0)):col('#3f9a58',town,'#285f68',nt))}}]
};
const cache=new Map();let RS=2;
function prep(k){for(const nm in LAY){const key=nm+k.id;if(cache.has(key))continue;const[y0,y1,f]=LAY[nm];RS=Math.min(cv._k||2,2.5);
  ctx.save();ctx.setTransform(RS,0,0,RS,0,-y0*RS);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.clearRect(0,y0,W,H);f(k);ctx.restore();
  const c=document.createElement('canvas'),w=Math.floor(W*RS),h=Math.floor((y1-y0)*RS);c.width=w;c.height=h;c.getContext('2d').drawImage(cv,0,0,w,h,0,0,w,h);cache.set(key,c)}}
function keep(ids){for(const key of [...cache.keys()])if(!ids.some(i=>key.endsWith(i)))cache.delete(key)}
const put=(nm,k)=>{const c=cache.get(nm+k.id),[y0,y1]=LAY[nm];ctx.drawImage(c,0,y0,W,y1-y0)};
let clouds={},Q=1,lastT=0,avg=16;
function pace(){const t=performance.now(),d=t-lastT;lastT=t;if(d<100){avg+=(d-avg)*.03;if(avg>21&&Q>.4){Q-=.2;avg=16}}} // slabší telefon: méně jisker, stejná plynulost

function cloudSpr(c){if(clouds[c])return clouds[c];const s=clouds[c]=document.createElement('canvas');s.width=300;s.height=130;const g=s.getContext('2d'),[a,b,d]=c.match(/\d+/g);for(let i=0;i<46;i++){const u=hsh(i+31),x=40+u*220,r=16+sin(u*Math.PI)*26*(.6+hsh(i+32)*.5),y=92-hsh(i+33)*sin(u*Math.PI)*46,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${a},${b},${d},.34)`);q.addColorStop(1,`rgba(${a},${b},${d},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}return s}
let vig=null;
function vignette(){if(!vig){vig=document.createElement('canvas');vig.width=100;vig.height=640;const g=vig.getContext('2d');for(const[a,b]of[[0,18],[640,622]]){const q=g.createLinearGradient(0,a,0,b);q.addColorStop(0,BG);q.addColorStop(1,'rgba(18,13,51,0)');g.fillStyle=q;g.fillRect(0,Math.min(a,b),100,18)}}ctx.drawImage(vig,0,0,W,H)}
/* ---------- krajina: živé části ---------- */
function kitty(x,y,k,nk){const o=col('#f59f4a',k,'#c07468',nk),d=col('#cb6c26',k,'#84495a',nk),wh=col('#fff3e2',k,'#dcc2d0',nk);ctx.save();ctx.translate(x,y);
  ell(0,1,34,4.5,'rgba(20,10,40,.3)');
  if(!k){const b=1+sin(time*1.5)*.035;ctx.scale(1,b);ell(4,-13,29,15,o);ctx.lineCap='round';for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(2+i*7,-15,11,-2.2,-1.2);ctx.strokeStyle=d;ctx.lineWidth=3;ctx.stroke()}
    ctx.beginPath();ctx.moveTo(30,-10);ctx.quadraticCurveTo(24,3,-4,-3);ctx.strokeStyle=d;ctx.lineWidth=8;ctx.stroke();
    poly([[-30,-17],[-28,-30],[-19,-21]],o);poly([[-18,-22],[-10,-30],[-8,-17]],o);ell(-19,-12,13,11,o);ell(-19,-8,7,5,wh);ctx.strokeStyle='#33304a';ctx.lineWidth=1.6;for(const q of[-25,-14]){ctx.beginPath();ctx.arc(q,-13,3,.2,2.9);ctx.stroke()}ell(-19.5,-9.5,1.6,1.2,'#5a4a5a');
    ctx.restore();ctx.save();for(let i=0;i<3;i++){const q=fr(time*.28+i/3);ctx.globalAlpha=sin(q*Math.PI)*.85;txt('z',x-26-q*16+sin(q*7)*4,y-30-q*38,13+q*11,'#f0edfa')}ctx.restore();return}
  const tw=sin(time*1.7);ctx.beginPath();ctx.moveTo(14,-5);ctx.bezierCurveTo(42,-2,34+tw*6,-30,46+tw*8,-40);ctx.strokeStyle=o;ctx.lineWidth=9;ctx.lineCap='round';ctx.stroke();ctx.beginPath();ctx.moveTo(43+tw*7,-34);ctx.lineTo(46+tw*8,-40);ctx.strokeStyle=d;ctx.stroke();
  const br=1+sin(time*2)*.012;ctx.beginPath();ctx.moveTo(-19,0);ctx.bezierCurveTo(-24*br,-28,-11,-42,0,-42);ctx.bezierCurveTo(13,-42,25*br,-24,20,0);ctx.closePath();ctx.fillStyle=o;ctx.fill();ell(-1,-17,9,15,wh);ctx.strokeStyle=d;ctx.lineWidth=2.8;for(let i=0;i<3;i++)for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(s*(19-i*1.5),-12-i*8);ctx.quadraticCurveTo(s*14,-11-i*8,s*(12-i),-15-i*8);ctx.stroke()}ell(-8,-2,7.5,4.2,wh);ell(7,-2,7.5,4.2,wh);
  ctx.translate(0,-48);ctx.rotate(sin(time*.8)*.07);const e=sin(time*2.3)>.96?3:0;poly([[-17,-3],[-17+e,-25],[-3,-12]],o);poly([[17,-3],[17,-25],[3,-12]],o);poly([[-14,-9],[-14.5+e,-20],[-6,-12]],'#ff9fa8');poly([[14,-9],[14.5,-20],[6,-12]],'#ff9fa8');ell(0,0,18.5,15,o);ell(-4,6,6,5,wh);ell(4,6,6,5,wh);
  ctx.strokeStyle=d;ctx.lineWidth=2.4;for(const q of[-5,0,5]){ctx.beginPath();ctx.moveTo(q,-14);ctx.lineTo(q*.8,-8);ctx.stroke()}
  const bl=fr(time/3.7)<.04;for(const q of[-7.5,7.5]){if(bl)line(q-3.5,-1,q+3.5,-1,'#2a1c30',2);else{ell(q,-1.5,4.2,5,nk?'#ffe28a':'#8fd46a');ell(q,-1.5,2.2,4.4,'#1c1226');circ(q-1.2,-3.4,1.5,'#fff')}}ell(0,4,2.4,1.7,'#e0607a');
  ctx.strokeStyle='#5a3340';ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(-3,5.5,3,.1,2.6);ctx.stroke();ctx.beginPath();ctx.arc(3,5.5,3,.5,3);ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=.9;for(const s of[-1,1])for(const q of[-2,1.5]){ctx.beginPath();ctx.moveTo(s*9,5+q*.4);ctx.lineTo(s*25,4+q*1.8);ctx.stroke()}
  ctx.restore()}
function boat(x,y,k,nk){const b=sin(time*1.4)*2;ctx.save();ctx.globalAlpha=.28;poly([[x-20,y+9],[x+22,y+9],[x+8,y+34],[x-6,y+34]],col('#ffffff',k,'#b9b2e6',nk));ctx.restore();ctx.save();ctx.translate(x,y+b);ctx.rotate(sin(time*1.1)*.05);
  ctx.beginPath();ctx.moveTo(1,-44);ctx.quadraticCurveTo(24,-24,24,-7);ctx.lineTo(1,-7);ctx.fillStyle=col('#fffef8',k,'#c9c2f0',nk);ctx.fill();ctx.beginPath();ctx.moveTo(-3,-38);ctx.quadraticCurveTo(-18,-20,-19,-7);ctx.lineTo(-3,-7);ctx.fillStyle=col('#ffb36b',k,'#c06a92',nk);ctx.fill();line(-1,-47,-1,0,col('#7a4a2a',k,'#33264a',nk),2.2);
  ctx.beginPath();ctx.moveTo(-24,-4);ctx.lineTo(28,-5);ctx.quadraticCurveTo(18,9,2,9);ctx.lineTo(-14,9);ctx.closePath();ctx.fillStyle=col('#d8433c',k,'#6c2f66',nk);ctx.fill();ctx.fillStyle=col('#fff3e0',k,'#a89cd8',nk);ctx.fillRect(-22,-4,48,2.6);if(nt0(k,nk))lite(()=>halo(-1,-48,22,'#ffd873',.95));ctx.restore()}
const nt0=(k,nk)=>k&&nk;
function scene(k){const{sky,sea,land,town,nt,er}=k,t=time;put('back',k);
  if(nt)lite(()=>{for(let b=0;b<3;b++){ctx.beginPath();for(let x=0;x<=400;x+=25)ctx.lineTo(x,150+b*22+sin(x*.012+t*.25+b)*26+sin(x*.03-t*.2)*8);for(let x=400;x>=0;x-=25)ctx.lineTo(x,40+b*18+sin(x*.012+t*.25+b)*26);ctx.closePath();ctx.fillStyle=['rgba(80,230,190,.075)','rgba(130,140,255,.085)','rgba(255,120,200,.06)'][b];ctx.fill()}
      for(let i=0;i<30*Q;i++){const s=.5+.5*sin(t*(.9+hsh(i+50)*1.6)+i*2);glow(hsh(i+700)*400,hsh(i+720)*270,(3+hsh(i+90)*6)*(.6+s*.6),i%5?'#cfe0ff':'#ffd9a0',.3+s*.7)}
      const q=fr(t/6.5);if(q<.13){const u=q/.13;for(let i=0;i<14;i++)glow(330-u*210+i*7,95+u*75-i*2.5,8-i*.45,'#dfe9ff',(1-i/14)*sin(u*Math.PI))}});
  else if(sky){halo(316,132,92+sin(t)*5,'#ffdf8c',.85);ctx.save();(()=>{ctx.translate(316,132);ctx.rotate(t*.05);for(let i=0;i<14;i++){ctx.rotate(TAU/14);const l=72+9*sin(t*1.4+i*2);ctx.beginPath();ctx.moveTo(-6,33);ctx.quadraticCurveTo(0,29,6,33);ctx.lineTo(0,l);ctx.fillStyle='rgba(255,236,160,.55)';ctx.fill()}})();ctx.restore();circ(316,132,29,'#fff3c4');circ(316,132,24.5,'#ffdf70')}
  const cl=cloudSpr(nt?'rgb(150,110,200)':sky?'rgb(255,255,255)':'rgb(196,198,208)');ctx.globalAlpha=nt?.5:.95;for(const[a,b,s,v]of[[40,150,.5,4.5],[230,196,.36,3],[360,236,.44,3.8],[130,250,.3,2.4]])ctx.drawImage(cl,(a+t*v*(sky?1:.2))%560-150,b-70*s,300*s,130*s);ctx.globalAlpha=1;
  if(sea&&!nt){ctx.strokeStyle='#ffffff';ctx.lineWidth=2.4;ctx.lineCap='round';ctx.beginPath();for(let i=0;i<5;i++){const s=.7+hsh(i+4)*.5,x=(t*(15+i*2)+i*97)%480-40,y=176+i*15+sin(t+i)*7,f=sin(t*5+i*2)*5*s;ctx.moveTo(x-11*s,y-f);ctx.quadraticCurveTo(x-5*s,y-4*s-f*.3,x,y);ctx.quadraticCurveTo(x+5*s,y-4*s-f*.3,x+11*s,y-f)}ctx.stroke()}
  if(er)lite(()=>halo(182,222,185,'#ff8a4a',.62+.08*sin(t*2)));
  put('land',k);
  if(er)lite(()=>{for(let i=0;i<4;i++){const x1=[70,150,222,300][i],a=.6+.2*sin(t*2+i);ctx.beginPath();ctx.moveTo(165+i*12,235);ctx.bezierCurveTo(150+i*22,290,x1+14*sin(i*2),310,x1,372);ctx.lineCap='round';for(const[w,c]of[[14,`rgba(255,110,90,${a*.22})`],[5.5,`rgba(255,160,80,${a*.6})`],[2,`rgba(255,245,200,${a})`]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}const u=fr(t*.22+i*.3),v=1-u;glow(v*v*v*(165+i*12)+3*v*v*u*(150+i*22)+3*v*u*u*(x1+14*sin(i*2))+u*u*u*x1,v*v*v*235+3*v*v*u*290+3*v*u*u*310+u*u*u*372,12,'#ffe6a0',sin(u*Math.PI))}
      halo(182,231,46,'#ffb055',1);for(let i=0;i<64*Q;i++){const T=2.6+hsh(i)*1.6,q=fr(t/T+hsh(i+33)),s=q*T,vx=(hsh(i+7)-.5)*86,vy=118+hsh(i+21)*62;glow(182+vx*s*.8,230-vy*s+38*s*s,(4+hsh(i+5)*10)*(1-q*.45),['#ffb347','#ff7fa8','#ffe28a','#ff9a5c','#c99bff'][i%5],sin(q*Math.PI)*.95)}glow(182,226,50+5*sin(t*3),'#ffc46b',.85)});
  else if(land){for(let i=0;i<5;i++){const q=fr(t*.08+i/5);halo(182+sin(q*5+i)*9+q*20,226-q*66,10+q*26,nt?'#a99ad6':'#ffffff',sin(q*Math.PI)*.42)}}
  if(nt)lite(()=>{for(const[x,y,i]of[[79,390,0],[164,378,1],[256,386,2],[300,393,3],[347,386,4]])halo(x,y,24,'#ffb84d',.28+.16*sin(t*2.3+i*2))});
  if(sea&&(sky||nt))lite(()=>{ctx.fillStyle=nt?'rgba(210,215,255,.24)':'rgba(255,240,180,.34)';ctx.beginPath();for(let i=0;i<34;i++){const q=hsh(i),y=430+q*q*140,w=(8+q*30)*(.6+.4*sin(t*2.2+i*1.7));ctx.rect(316+(hsh(i+60)-.5)*(20+q*66)-w/2,y,w,1.2+q*1.6)}ctx.fill();if(er){ctx.fillStyle='rgba(255,150,90,.3)';ctx.beginPath();for(let i=0;i<34;i++){const q=hsh(i+20),w=(14+q*44)*(.6+.4*sin(t*2+i*1.3));ctx.rect(182+(hsh(i+80)-.5)*(50+q*90)-w/2,432+q*q*140,w,1.4+q*1.8)}ctx.fill()}});
  ctx.lineCap='round';for(let j=0;j<6;j++){const y=440+j*j*3.2+j*9,a=1.4+j*.9;ctx.beginPath();for(let x=-20;x<=420;x+=20)ctx.lineTo(x,y+sin(x*.042+t*(sea?1.1:.22)*(j%2?1:-.8)+j*1.9)*a);const pth=()=>{ctx.lineTo(420,y+16+j*4);ctx.lineTo(-20,y+16+j*4)};ctx.strokeStyle=sea?(nt?'rgba(200,190,255,.24)':'rgba(255,255,255,.42)'):'rgba(255,255,255,.14)';ctx.lineWidth=1.2+j*.35;ctx.stroke();pth();ctx.fillStyle=nt?'rgba(20,10,70,.10)':'rgba(0,60,120,.07)';ctx.fill()}
  if(sea)lite(()=>{for(let i=0;i<20*Q;i++){const s=sin(t*1.9+i*2.4);if(s>.2)glow(hsh(i+11)*400,434+hsh(i+44)*125,7*s+2,nt?'#bcc4ff':'#ffffff',s*.85)}});
  boat(sea?455-(t*7+300)%520:96,472,sea,nt);
  ctx.beginPath();ctx.moveTo(0,640);for(let x=0;x<=400;x+=20)ctx.lineTo(x,beachY(x)-7-4*sin(t*1.1+x*.02));ctx.lineTo(400,640);ctx.fillStyle=sea?(nt?'rgba(180,170,240,.5)':'rgba(255,255,255,.8)'):'rgba(210,210,220,.4)';ctx.fill();
  palm(376,636,214,-34,land,nt,2,1);put('front',k);kitty(206,597,town,nt)}
const SK=ring(7,i=>({sky:+(i>0),sea:+(i>1),land:+(i>2),town:+(i>3),nt:+(i>4),er:+(i>5),id:'#'+Math.min(i,5)}));
/* ---------- ruka ---------- */
function hand(x,y,s,open,al,rot=0){ctx.save();ctx.globalAlpha=al;ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
  const sh=open?[[-31,-12,62,60,24],[-31,-52,14,58,7],[-15,-64,14,66,7],[1,-61,14,64,7],[17,-48,14,54,7]]:[[-9,0,18,62,9],[-10,42,60,50,20],[8,34,15,30,7.5],[22,38,14,28,7],[35,44,13,26,6.5]];
  const go=(c,g)=>{for(const[a,b,w,h,r]of sh)rr(a-g,b-g,w+2*g,h+2*g,r+g,c);ctx.save();if(open){ctx.translate(-26,26);ctx.rotate(-.75)}else{ctx.translate(-4,64);ctx.rotate(-.8)}rr(-7-g,-36-g,15+2*g,44+2*g,7.5+g,c);ctx.restore()};
  ctx.save();ctx.translate(5,8);go('rgba(10,4,40,.28)',3);ctx.restore();go('#5b3560',3);go('#ffe1c4',0);
  if(!open){rr(-5,4,10,11,5,'#fff6ee');ctx.strokeStyle='#dca98c';ctx.lineWidth=1.6;for(const q of[8,22,35.5]){ctx.beginPath();ctx.moveTo(q,46);ctx.lineTo(q,62);ctx.stroke()}rr(-6,92,54,14,5,'#8f6bd6','#5b3560',3)}
  else{ctx.strokeStyle='#e3b294';ctx.lineWidth=2;ctx.beginPath();ctx.arc(-14,34,20,-1.6,.6);ctx.moveTo(-20,8);ctx.quadraticCurveTo(4,20,24,4);ctx.stroke()}
  ctx.restore()}
function palmMark(x,y,s,al){ctx.save();ctx.globalAlpha=al;ctx.translate(x,y);ctx.scale(s,s);for(const[a,b,w,h,r]of[[-29,-6,58,50,22],[-31,-50,13,40,6.5],[-15,-62,13,52,6.5],[1,-59,13,50,6.5],[17,-46,13,38,6.5]])rr(a,b,w,h,r,'#ffe9b0');ctx.translate(-30,26);ctx.rotate(-.8);rr(-7,-34,14,38,7,'#ffe9b0');ctx.restore()}
/* ---------- symbol ---------- */
function path(b){const d=sym.d,e=Math.min(b,d.length-1),f=Math.floor(e);ctx.beginPath();for(let i=0;i<=f;i++)ctx.lineTo(d[i][0],d[i][1]);if(f<d.length-1&&e>f){const u=e-f;ctx.lineTo(d[f][0]+(d[f+1][0]-d[f][0])*u,d[f][1]+(d[f+1][1]-d[f][1])*u)}}
function drawSym(al){const A=sym.an,c=sym.col,[r,g,b]=hex(c),done=ph!=='trace';ctx.save();ctx.globalAlpha=al;ctx.lineJoin='round';ctx.lineCap='round';
  if(done){const s=1+.045*sin(clamp(pt/.8,0,1)*Math.PI);ctx.translate(200,315);ctx.scale(s,s);ctx.translate(-200,-315)}
  if(!done){path(1e9);ctx.strokeStyle='rgba(255,255,255,.1)';ctx.lineWidth=20;ctx.stroke();ctx.setLineDash([1,13]);ctx.lineDashOffset=-time*9;ctx.strokeStyle='rgba(255,255,255,.75)';ctx.lineWidth=5;ctx.stroke();ctx.setLineDash([])}
  if(L>0){const br=1+.12*sin(time*3);ctx.globalCompositeOperation='lighter';path(L);for(const[w,q]of[[40,.08],[26,.14],[14,.4]]){ctx.strokeStyle=`rgba(${r},${g},${b},${q*br})`;ctx.lineWidth=w;ctx.stroke()}ctx.globalCompositeOperation='source-over';ctx.strokeStyle=c;ctx.lineWidth=8;ctx.stroke();ctx.strokeStyle='#fffdf0';ctx.lineWidth=3.4;ctx.stroke();
    const h=sym.d[Math.min(sym.d.length-1,Math.floor(L))];lite(()=>{if(!done)glow(h[0],h[1],32,c,.9);for(let i=0;i<7;i++){const q=sym.d[Math.floor(fr(time*.16+i/7)*L)];glow(q[0],q[1],13+3*sin(time*5+i),'#ffffff',.85)}})}
  if(done){const q=back((pt-.45)/.6);if(pt>.45)face(q)}
  A.forEach((p,i)=>{const[x,y]=p;if(done||i<n){lite(()=>glow(x,y,24+3*sin(time*3+i),c,.95));return}
    if(i===n){const u=fr(time*.8),s=1+.09*sin(time*5);circ(x,y,28+u*26,null,`rgba(255,240,180,${(1-u)*.85})`,4);lite(()=>halo(x,y,66,'#ffe08a',.75));circ(x,y+3,29*s,'rgba(70,30,0,.35)');circ(x,y,29*s,'#fff3c4','#ffb52e',4);ell(x-5,y-13*s,14*s,7*s,'rgba(255,255,255,.75)');txt(i+1,x,y+1,31*s,'#4a2a06','center',800)}
    else{circ(x,y,25,'rgba(44,32,98,.95)','rgba(255,255,255,.8)',2.5);txt(i+1,x,y+1,24,'#ffffff','center',700)}});ctx.restore()}
function face(q){const c=sym.col;ctx.save();ctx.strokeStyle='#fffdf0';ctx.lineWidth=5;ctx.lineCap='round';
  if(si===0){lite(()=>halo(200,315,120*q,c,.65));for(const s of[-1,1]){ctx.beginPath();ctx.arc(200+s*32,305,Math.max(0,12*q),Math.PI+.2,-.2);ctx.stroke()}ctx.beginPath();ctx.arc(200,316,Math.max(0,34*q),.35,Math.PI-.35);ctx.stroke();for(const s of[-1,1])ell(200+s*54,328,11*q,7*q,'rgba(255,130,110,.75)')}
  if(si===1)lite(()=>{for(let e=1;e<4;e++){ctx.save();ctx.translate(sin(time*1.6+e)*7,e*46*q);path(1e9);ctx.strokeStyle=c;ctx.lineWidth=16;ctx.globalAlpha=.16;ctx.stroke();ctx.lineWidth=6-e;ctx.globalAlpha=.85-e*.2;ctx.stroke();ctx.restore()}for(const x of[109,231,352])for(let i=0;i<5;i++){const u=fr(time*.6+i/5);glow(x+(i-2)*17*u,228-34*sin(u*Math.PI)*(1-Math.abs(i-2)*.2),11*q*(1-u*.5),'#dffcff',1-u)}});
  if(si===2){for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(203,455);ctx.quadraticCurveTo(200+s*30*q,418,200+s*74*q,428);ctx.quadraticCurveTo(200+s*44*q,464,203,455);ctx.fillStyle='rgba(120,230,150,.9)';ctx.fill()}lite(()=>halo(200,268,120*q,c,.6));circ(200,268,30*q,'#ffd34d','#fff3c4',4);for(let i=0;i<9;i++)circ(200+cos(i*2.4)*i*2.4*q,268+sin(i*2.4)*i*2.4*q,2.4,'#e59a1c')}
  if(si===3){for(const s of[-1,1]){ell(200+s*52,300,17*q,21*q,'#fffdf0');ell(200+s*52,302,7*q,16*q,'#3a2050');circ(200+s*52-4,293,4*q,'#fff');ctx.lineWidth=3.5;for(const k of[-1,0,1]){ctx.beginPath();ctx.moveTo(200+s*48,352+k*9);ctx.lineTo(200+s*(48+88*q),346+k*20);ctx.stroke()}}ell(200,338,11*q,8*q,'#ff9fb0');ctx.lineWidth=4.5;for(const s of[-1,1]){ctx.beginPath();ctx.arc(200+s*14*q,347,Math.max(0,14*q),.1,Math.PI-.1);ctx.stroke()}}
  if(si===4)lite(()=>{halo(200,322,140*q,c,.85);glow(200,322,58*q+5*sin(time*4),'#ffffff',.95);ctx.translate(200,322);ctx.rotate(time*.2);for(let i=0;i<8;i++){ctx.rotate(TAU/8);poly([[-4,0],[4,0],[0,96*q]],'rgba(255,255,255,.22)')}});
  if(si===5)lite(()=>{const b=1+.09*Math.pow(Math.abs(sin(time*2.6)),4);path(1e9);ctx.globalAlpha*=clamp(.42*q*b,0,1);ctx.fillStyle=c;ctx.fill();ctx.globalAlpha=1;halo(200,300,160*q*b,c,.7);halo(140,240,40*q,'#ffffff',.5)});
  ctx.restore()}
/* ---------- odměny na konci kola ---------- */
function flower(x,y,s,c,rot=0){if(s<=0)return;ctx.save();ctx.translate(x,y);ell(3,6,24*s,22*s,'rgba(20,5,40,.22)');ctx.rotate(rot);ctx.scale(s,s);for(let i=0;i<5;i++){ctx.rotate(TAU/5);ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-19,-10,-15,-34,0,-29);ctx.bezierCurveTo(15,-34,19,-10,0,0);ctx.fillStyle=c;ctx.fill();ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=1.5;ctx.stroke();ell(0,-10,4,9,'rgba(150,10,80,.35)');line(0,-10,0,-24,'rgba(255,255,255,.35)',1.4)}circ(0,0,7,'#ffd34d','#fff3c4',2);for(let i=0;i<5;i++)circ(cos(i*1.26)*3.6,sin(i*1.26)*3.6,1.2,'#d98a1c');ctx.restore()}
function dolphin(a,b,r){ctx.save();ctx.translate(a,b);ctx.rotate(r);ctx.beginPath();ctx.moveTo(40,3);ctx.quadraticCurveTo(29,-2,26,-6);ctx.bezierCurveTo(12,-19,-14,-16,-32,1);ctx.quadraticCurveTo(-40,-8,-48,-7);ctx.quadraticCurveTo(-42,2,-37,5);ctx.quadraticCurveTo(-43,10,-43,18);ctx.quadraticCurveTo(-32,15,-28,7);ctx.bezierCurveTo(-8,13,14,14,40,3);ctx.fillStyle=vg(-15,12,'#2f6fa8','#5fa9d8','#f2fbff');ctx.fill();ctx.beginPath();ctx.moveTo(-3,-13);ctx.quadraticCurveTo(-5,-25,-15,-27);ctx.quadraticCurveTo(-13,-18,-14,-13);ctx.fillStyle='#2f6fa8';ctx.fill();ctx.beginPath();ctx.moveTo(10,6);ctx.quadraticCurveTo(4,18,-6,20);ctx.quadraticCurveTo(-3,12,0,6);ctx.fillStyle='#2a6296';ctx.fill();ctx.beginPath();ctx.moveTo(20,-8);ctx.quadraticCurveTo(0,-15,-18,-7);ctx.strokeStyle='rgba(255,255,255,.4)';ctx.lineWidth=2.4;ctx.lineCap='round';ctx.stroke();circ(22,-3,2.3,'#12233a');circ(21.3,-3.7,.8,'#fff');ctx.beginPath();ctx.arc(28,-2,6,.7,2.1);ctx.strokeStyle='#2b5a84';ctx.lineWidth=1.4;ctx.stroke();ctx.restore()}
function lantern(x,y,s,i){lite(()=>halo(x,y,60*s,['#ff9f45','#ff7fa8','#ffd45c'][i%3],.85+.12*sin(time*4+i)));ctx.save();ctx.translate(x,y);ctx.rotate(sin(time*1.1+i)*.07);ctx.scale(s,s);ctx.beginPath();ctx.moveTo(-12,17);ctx.bezierCurveTo(-25,-4,-16,-24,0,-24);ctx.bezierCurveTo(16,-24,25,-4,12,17);ctx.closePath();ctx.fillStyle=vg(-24,17,['#ff8a3c','#f0608e','#f7b23c'][i%3],['#ffb060','#ff93ac','#ffd06a'][i%3],'#fff0b8');ctx.fill();ctx.strokeStyle='rgba(255,255,255,.3)';ctx.lineWidth=1.2;for(const q of[-1,0,1]){ctx.beginPath();ctx.moveTo(0,-24);ctx.quadraticCurveTo(q*17,-8,q*8,16);ctx.stroke()}rr(-11,15,22,5,2,'#8a3f3a');ctx.restore();lite(()=>glow(x,y+8*s,17*s,'#ffe9a0',.95))}
const FC=['#ff5f94','#ff9147','#e86bff','#ff4f6d','#ffc93d','#ff86bb','#c57bff'];
function butterfly(b){const x=clamp(b.x+sin(time*.9+b.i*2)*42+(b.i%2?1:-1)*eo(b.t/3)*26,20,380),y=b.y-24-eo(b.t/2.5)*46+cos(time*1.3+b.i)*16,f=Math.abs(sin(time*8+b.i))*.8+.2;ctx.save();ctx.translate(x,y);ctx.rotate(sin(time+b.i)*.3);ctx.scale(1.25,1.25);for(const s of[-1,1]){ell(s*7*f,-4,8*f,8,FC[(b.i+2)%7],s*.4);ell(s*7.5*f,-4,3.5*f,4,'rgba(255,255,255,.6)');ell(s*5.5*f,6,5.5*f,6,'#ffe08a')}rr(-1.5,-8,3,17,1.5,'#3a2447');ctx.restore()}
function drawTreats(){tg.forEach((q,i)=>{const[x,y]=q.p,w=!q.on;
  if(lv===1&&q.on)flower(x,y,(.8+.04*sin(time*2+i))*back(q.t/.7),FC[i],i);
  if(lv===2){if(w)lantern(x,y+sin(time*1.5+i)*3,1,i);else{const u=q.t/6,v=clamp(u,0,1),e=v*v*(3-2*v),[ex,ey]=SKYL[i];lantern(x+(ex-x)*e+sin(time*.7+i)*7*Math.min(1,u*3),y+(ey-y)*e+sin(time*.9+i*2)*5,1-e*.28,i)}}
  if(w){const u=fr(time*.55+i*.17),c=['#8ff5ff','#ff9fd0','#ffd070'][lv];circ(x,y,26+u*18,null,`rgba(255,255,255,${(1-u)*.8})`,3);if(lv<2)lite(()=>{halo(x,y,52,c,.8);glow(x,y,30+4*sin(time*4+i),c,1)});if(lv===1){const b=1+.06*sin(time*4+i);ell(x,y+9,9,7,'#4fae62');ell(x-4,y-1,6*b,12*b,FC[i],-.25);ell(x+4,y-1,6*b,12*b,FC[i],.25);ell(x,y-2,5*b,13*b,'#ffffff55')}}
  else if(lv===0){const m=q.t/1.5,dir=i%2?-1:1;for(const rep of[0,1]){const u=m-rep*1.25;if(u>0&&u<1){ctx.save();ctx.beginPath();ctx.rect(0,0,W,y+16);ctx.clip();ctx.translate(x,0);ctx.scale(dir,1);dolphin((u-.5)*96,y+26-sin(u*Math.PI)*94,cos(u*Math.PI)*-1);ctx.restore()}for(const e of[0,1]){const z=(u-e*.94)/.5;if(z>0&&z<1)for(let r=0;r<2;r++){ctx.beginPath();ctx.ellipse(x+dir*(e-.5)*88,y+16,(8+r*12)+z*22,(3+r*3)+z*6,0,0,TAU);ctx.strokeStyle=`rgba(255,255,255,${(1-z)*.8})`;ctx.lineWidth=2.5;ctx.stroke()}}}}});
  if(lv===1)bfly.forEach(butterfly)}
/* ---------- průběh ---------- */
function go(p){ph=p;pt=0;idle=0;said=0}
function start(i){si=i;sym=SYM[i];n=0;L=0;part=0;R=0;hold=0;grace=0;tail=[];go('trace')}
function hit(){const p=sym.an[n];puff(p[0],p[1],sym.col,14,95,15);puff(p[0],p[1],'#ffffff',5,50,9);wave(p[0],p[1],sym.col);chime(n+(sym.an.length>9?0:1));if(navigator.vibrate)navigator.vibrate(12);n++;part=0;idle=0;
  if(n>=sym.an.length){go('done');[4,6,8,10].forEach((q,i)=>chime(q,.25+i*.16,.09))}}
const segD=(x,y,a,b,c,d)=>{const l=(c-a)**2+(d-b)**2,t=l?clamp(((x-a)*(c-a)+(y-b)*(d-b))/l,0,1):0;return Math.hypot(x-a-(c-a)*t,y-b-(d-b)*t)};
function popTreat(q,i){q.on=1;q.t=0;idle=0;const[x,y]=q.p,c=['#8ff5ff','#ff9fd0','#ffd070'][lv];puff(x,y,c,20,120,16);wave(x,y,c,95);chime(3+i);chime(5+i,.12,.07);if(navigator.vibrate)navigator.vibrate(12);if(lv===1)bfly.push({x,y,t:0,i})}
function touch(x,y,ox,oy,r){
  if(ph==='trace'){let k=0;while(ph==='trace'&&k++<12&&segD(...sym.an[n],ox,oy,x,y)<r)hit();
    if(ph==='trace'&&n>0){const a=sym.a[n-1],b=sym.a[n];let m=1e9,mi=a;for(let i=a;i<b;i++){const e=dist(x,y,...sym.d[i]);if(e<m){m=e;mi=i}}if(m<44&&mi-a<=part+12)part=Math.max(part,mi-a)}}
  if(ph==='play')tg.forEach((q,i)=>{if(!q.on&&segD(...q.p,ox,oy,x,y)<r)popTreat(q,i)})}
function prompt(){
  if(ph==='trace')return n?`Jeď prstem na číslo ${n+1}. Nemusíš spěchat.`:`Nakresli ${sym.n}. Polož prst na číslo 1.`;if(ph==='done')return DONE[si];
  if(ph==='hold')return ptr.size||grace>0?'Ano! Energie proudí…':hold>0?'Skvělé! Polož dlaň ještě jednou.':'Polož dlaň na obrazovku a chvíli ji tam nech.';
  if(ph==='reveal')return WOKE[si];if(ph==='play')return TREAT[lv].t;return TREAT[lv].e}
const ready=()=>{const a=ring(3,i=>SK[Math.min(6,lv*2+i)]);keep(a.map(k=>k.id));a.forEach(prep)};
GAMES.babicka={icon:'✨',to:'Pro babi',title:'Spojení s energií',
 intro:'Ostrov Lanzarote usnul a ztratil všechny barvy. Probudit ho dokážou jen tvoje ruce, babi.',
 theme:[BG,'#2a1f5c','#ffd070'],part:'kouzlo',winTitle:'Ostrov je vzhůru!',
 win:'Babi, z tvých rukou jde teplo, které cítíme všichni, i na dálku. Děkujeme za všechnu energii a lásku, kterou nám posíláš.',
 levels:[
  {name:'Slunce a moře',icon:'🌞',hint:'Jeď prstem po číslech, jak jdou za sebou. Vždycky svítí to další. Pak polož dlaň na obrazovku a pošli ostrovu energii. Nic se nedá pokazit.'},
  {name:'Sopka a zahrady',icon:'🌵',hint:'Nakresli květinu a kočičku. Dlaní pak probudíš sopku, palmy, kaktusy a bílé domky. Nakonec necháš rozkvést poupata.'},
  {name:'Kouzelná noc',icon:'🌙',hint:'Nakresli hvězdu a srdce. Tvoje dlaň přivolá hvězdy a sopka začne rozdávat světlo. Nakonec vypustíš lucerny.'}],
 init(l){lv=l;ptr=new Map();P=[];tg=[];bfly=[];rings=[];time=20;amb=0;tick=0;chimeN=0;dim=0;press=0;ready();start(l*2)},
 update(dt){time+=dt;pt+=dt;idle+=dt;
  if((amb-=dt)<=0){amb=4.2;pad(chimeN++)}
  for(const p of P){p.t-=dt;p.vx*=1-dt*1.1;p.vy=p.vy*(1-dt*1.1)+(p.g-9)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}P=P.filter(p=>p.t>0);
  for(const q of tail)q.t-=dt;tail=tail.filter(q=>q.t>0);for(const q of rings)q.t+=dt/.7;rings=rings.filter(q=>q.t<1);
  dim+=((ph==='trace'||ph==='done'?.46:ph==='hold'?.28*(1-hold/3):0)-dim)*Math.min(1,dt*3);
  press+=((ph==='hold'&&ptr.size?1:0)-press)*Math.min(1,dt*8);
  if(ph==='trace'||ph==='done'){const to=ph==='done'?sym.d.length-1:n?sym.a[n-1]+part:0;if(L<to)L=Math.min(to,L+dt*Math.max(26,(to-L)*7));if(ph==='done'&&pt>2.4)go('hold')}
  else if(ph==='hold'){const f=ptr.size>0;grace=f?.7:grace-dt;
    if(f||grace>0){idle=0;if(!hold){const a=[...ptr.values()][0];hx=a?a[0]:200;hy=a?a[1]:320}hold+=dt;R=210*eo(hold/3.2)+8*sin(time*4);
      if((tick-=dt)<=0){tick=.3;chime(Math.floor(hold/.3)%10,0,.055);tone(98*(1+hold*.17),1.2,.06,.5,0,'triangle')}
      if(P.length<170*Q)for(let i=0;i<2;i++){const a=rnd(0,TAU),T=rnd(.9,1.6),v=rnd(90,190);P.push({x:hx+cos(a)*88,y:hy+sin(a)*88,vx:cos(a)*v,vy:sin(a)*v,t:T,T,r:rnd(7,17),c:pick(['#ffd873',sym.col,'#ffffff']),g:9})}
      if(hold>=3){go('reveal');wave(hx,hy,sym.col,380);[0,3,5,7,8,10].forEach((q,i)=>chime(q,i*.11,.1));if(navigator.vibrate)navigator.vibrate(40)}}}
  else if(ph==='reveal'){R+=dt*(170+R*1.1);if(pt<1.8){const a=rnd(0,TAU);puff(clamp(hx+cos(a)*R,0,W),clamp(hy+sin(a)*R,0,H),sym.col,2,30,16)}
    if(pt>5){if(si%2===0)start(si+1);else{tg=TREAT[lv].s.map(p=>({p,on:0,t:0}));go('play')}}}
  else if(ph==='play'){if(tg.every(q=>q.on))go('end')}
  else if(ph==='end'&&pt>(lv===2?7.5:4.2)&&!said){said=1;clearLevel(['Slunce hřeje a moře zpívá. Cítíš to teplo?','Ostrov kvete a kočka přede blahem. Zbývá poslední kouzlo.',''][lv])}
  if(ph==='end'&&Math.random()<dt*9)puff(rnd(20,380),rnd(130,560),pick(['#ffd873','#ff9fd0','#8ff5ff','#ffffff']),1,25,15);
  for(const q of tg)if(q.on)q.t+=dt;for(const b of bfly)b.t+=dt},
 draw(){pace();const full=ph==='play'||ph==='end',A=SK[full?si+1:si],B=SK[si+1],rv=(ph==='hold'&&hold>0)||ph==='reveal';prep(A);if(rv)prep(B);
  const over=rv&&R>Math.max(dist(hx,hy,0,0),dist(hx,hy,W,0),dist(hx,hy,0,H),dist(hx,hy,W,H))*1.08;
  if(over)scene(B);else{scene(A);
    if(dim>.01){ctx.fillStyle=`rgba(16,9,52,${dim})`;ctx.fillRect(0,0,W,H)}
    if(rv&&R>0){const rim=new Path2D();for(let i=0;i<=56;i++){const a=i/56*TAU,r=R*(1+.035*sin(a*5+time*2.4)+.02*sin(a*9-time*3));rim.lineTo(hx+cos(a)*r,hy+sin(a)*r)}
      ctx.save();ctx.clip(rim);scene(B);ctx.restore();
      lite(()=>{const[r,g,b]=hex(sym.col);for(const[w,q]of[[52,.09],[28,.18],[11,.42],[3.5,.95]]){ctx.strokeStyle=w<4?`rgba(255,252,235,${q})`:`rgba(${r},${g},${b},${q})`;ctx.lineWidth=w;ctx.stroke(rim)}})}}
  if(tg.length)drawTreats();
  if(ph==='trace'||ph==='done')drawSym(ph==='trace'?eo(pt/.6):1-clamp((pt-2)/.4,0,1));
  if(ph==='hold')drawHold();
  lite(()=>{for(const q of tail)glow(q.x,q.y,26*q.t/.6,sym.col,q.t*1.2);for(const p of P)glow(p.x,p.y,p.r*(.5+.5*p.t/p.T),p.c,Math.min(1,p.t/p.T*1.6));for(const q of rings){const[r,g,b]=hex(q.c),e=eo(q.t);circ(q.x,q.y,20+q.r*e,null,`rgba(${r},${g},${b},${(1-q.t)*.8})`,9*(1-q.t)+1)}});
  hint();vignette();
  rr(14,16,372,78,24,'rgba(24,16,66,.88)','rgba(255,214,130,.6)',2);const s=ph==='trace'&&n?1:eo(pt/.35);ctx.save();ctx.globalAlpha=s;wrap(prompt(),200,55+(1-s)*8,344,22,'#fff8e7',1.25,700);ctx.restore()},
 down(x,y,i){ptr.set(i,[x,y]);if(ph!=='hold')idle=0;
  const m=n,o=tg.filter(q=>q.on).length;touch(x,y,x,y,48);
  if((ph==='trace'&&n===m)||(ph==='play'&&tg.filter(q=>q.on).length===o)||ph==='reveal'||ph==='end'){puff(x,y,sym.col,8,60,13);wave(x,y,'#ffffff',40);chime(ri(5,9),0,.04)}},
 move(x,y,i){const o=ptr.get(i);if(!o)return;if(dist(x,y,...o)>2){if(ph!=='hold')idle=Math.min(idle,1);
   if(ph!=='hold'){const c=Math.min(6,Math.ceil(dist(x,y,...o)/9));for(let j=1;j<=c;j++)tail.push({x:o[0]+(x-o[0])*j/c,y:o[1]+(y-o[1])*j/c,t:.6});if(tail.length>70)tail.splice(0,tail.length-70);if(Math.random()<.5)puff(x,y,sym.col,1,22,11)}}
  touch(x,y,o[0],o[1],36);ptr.set(i,[x,y])},
 up(x,y,i){ptr.delete(i)},
 extra(c){if(!cv._k)return;const k=cv._k,o=[time,lv];time=33.4;prep(SK[6]);ctx.save();ctx.setTransform(k,0,0,k,0,0);scene(SK[6]);SKYL.forEach((p,i)=>lantern(p[0],p[1]-14,.72,i));ctx.restore();[time,lv]=o;
  const w=document.createElement('canvas');w.width=720;w.height=972;w.getContext('2d').drawImage(cv,0,96*k,400*k,540*k,0,0,720,972);w.style.cssText='position:static;width:min(100%,270px);height:auto;border:8px solid #fff8e7;border-radius:8px;margin:4px auto 16px;box-shadow:0 10px 34px #0008;touch-action:auto';w.setAttribute('role','img');w.setAttribute('aria-label','Pohlednice s probuzeným ostrovem v noci');c.append(w)}
};
function drawHold(){const on=ptr.size>0||grace>0,x=hold?hx:200,y=hold?hy:330,q=clamp(hold/3,0,1),b=1+.04*sin(time*3)-.05*press,al=eo(pt/.5);ctx.save();ctx.globalAlpha=al;
  lite(()=>{halo(x,y,(190+60*press)*b,'#ffc860',on?.95:.7);if(on)for(let i=0;i<4;i++){const u=fr(time*.7+i/4);circ(x,y,60+u*270,null,`rgba(255,226,150,${(1-u)*.5})`,7*(1-u)+1)}});
  circ(x,y,98,'rgba(40,24,90,.45)','rgba(255,255,255,.35)',10);if(q>0){ctx.beginPath();ctx.arc(x,y,98,-Math.PI/2,-Math.PI/2+TAU*q);ctx.strokeStyle='#ffd873';ctx.lineWidth=12;ctx.lineCap='round';ctx.stroke();const e=-Math.PI/2+TAU*q;lite(()=>glow(x+cos(e)*98,y+sin(e)*98,30,'#ffd873',1))}
  palmMark(x,y+8,1.12*b,al*(on?.95:.7+.15*sin(time*3)));ctx.restore()}
function hint(){const w=ph==='trace'?(n?4.5:2.6):ph==='hold'?2.2:ph==='play'?3.5:1e9;if(idle<w||ptr.size)return;const u=fr((idle-w)/2.8),al=clamp(Math.min(u*6,(1-u)*6),0,1);
  const tap=(x,y)=>{const d=Math.max(0,cos(u*TAU*2))*16;if(d<3)circ(x,y,34,null,`rgba(255,255,255,${.85*al})`,4);hand(x+4,y+8+d,.86,0,al,-.18)};
  if(ph==='trace'){if(!n)return tap(...sym.an[0]);const a=sym.a[n-1],b=sym.a[n],m=clamp((u-.18)/.55,0,1),e=m*m*(3-2*m),q=sym.d[Math.round(a+(b-a)*e)];lite(()=>{for(let i=0;i<9;i++){const z=sym.d[Math.round(a+(b-a)*Math.max(0,e-i*.05))];glow(z[0],z[1],20-i*1.6,'#ffffff',al*(.7-i*.07))}});hand(q[0]+3,q[1]+6,.86,0,al,-.18)}
  else if(ph==='hold'){const m=eo(u/.35),x=hold?hx:200,y=hold?hy:330;if(u>.35)circ(x,y,98+(u-.35)*90,null,`rgba(255,240,190,${.9*(1-u)})`,5);hand(x+(1-m)*46,y+8+(1-m)*74,1.75-.35*m,1,al*.95)}
  else{const q=tg.find(q=>!q.on);if(q)tap(...q.p)}}
})();
