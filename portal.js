'use strict';
/* Teleport: each person taps their own portal and flies through a tunnel into their world. */
(()=>{
const TAU=Math.PI*2,F='"Avenir Next","Segoe UI",Roboto,sans-serif',M='ui-monospace,Menlo,monospace',S='Georgia,serif';
let c,t=0,u=0;
const ring=(r,col,w)=>{c.beginPath();c.arc(0,0,Math.max(0,r),0,TAU);c.strokeStyle=col;c.lineWidth=w;c.stroke()};
const disc=(x,y,r,col)=>{c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);c.fillStyle=col;c.fill()};
const poly=n=>r=>{for(let i=0;i<=n;i++){const a=i/n*TAU-Math.PI/2;c[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}};
const circle=r=>c.arc(0,0,r,0,TAU);
const rect=r=>c.rect(-r*1.05,-r*.8,r*2.1,r*1.6);
const wavy=(n,k)=>r=>{for(let i=0;i<=90;i++){const a=i/90*TAU,q=r*(1+k*Math.sin(a*n));c[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}};
const gearS=r=>{const n=12;for(let i=0;i<=n*4;i++){const a=(i-.5)/(n*4)*TAU,q=i%4<2?r*1.09:r*.95;c[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}};
const at=(a,r,rot,f)=>{c.save();c.rotate(a);c.translate(r,0);c.rotate(rot);f();c.restore()};
const label=(s,x,y,z,col,font=F,w=700)=>{c.font=`${w} ${z}px ${font}`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y)};
const around=(s,r,z,col,rot,font=F)=>{const n=[...s].length;[...s].forEach((h,i)=>at(rot+i/n*TAU,r,Math.PI/2,()=>label(h,0,0,z,col,font)))};
const spark=(x,y,r,col)=>{c.beginPath();c.moveTo(x,y-r);for(const[a,b]of[[1,0],[0,1],[-1,0],[0,-1]])c.quadraticCurveTo(x,y,x+a*r,y+b*r);c.fillStyle=col;c.fill()};
const W={
bratr:{line:['Integruju tě do jiné dimenze…','n → ∞, runway → 0'],cta:'Dokaž, že existuješ',cols:['#ffd35c','#ff6fb0','#7a5cff'],deep:'#0d0626',shape:poly(5),spin:1.4,font:M,notes:[220,277,330,440,554,660],
 g:['e^{iπ}+1=0','∑','∫','π','√2','∞','φ(n)','∀ε>0','∃δ','n!','mod p','∇','Q.E.D.','ζ(s)','2^2026','GPU','∂','≡','{x²}','P≠NP?'],
 frame(R){for(let n=3;n<8;n++){c.save();c.rotate(t*(n%2?.5:-.4)*(1+u*4)+n);c.beginPath();poly(n)(R*(1.04+(n-3)*.075));c.closePath();c.strokeStyle=['#ffd35c','#ff6fb0','#7a5cff','#5ce1ff','#ffffff'][n-3];c.lineWidth=3;c.stroke();c.restore()}
  around('a² + b² = c²  •  e^{iπ} + 1 = 0  •  1 + 2 + 3 + … = −1/12 ?  •  ',R*1.5,R*.105,'#ffe9b0',-t*.25*(1+u*6),M)}},
babicka:{line:['Cítíš to teplo v dlaních?','Energie si tě našla…'],cta:'Přilož dlaň',cols:['#ffe08a','#ffb0d9','#a48bff'],deep:'#1c0f45',shape:wavy(8,.05),spin:.5,big:1,notes:[262,330,392,494,587,784],
 g:['✦','☀','✧','☾','❀','✦','♥','✧','~🌴','~🌺','~✨'],
 frame(R){const p=1+.03*Math.sin(t*2);for(let i=5;i;i--){c.globalAlpha=.09;disc(0,0,R*(1.05+i*.11)*p,'#ffd977')}c.globalAlpha=1;ring(R*1.03,'#ffe9a8',4);ring(R*1.3,'#ffe9a8',2);
  around('☀✦☾❀♥✧☀✦☾❀♥✧',R*1.165,R*.16,'#fff3c4',t*.2*(1+u*5));for(let i=0;i<16;i++){const a=i/16*TAU+t*.1,q=R*(1.42+.08*Math.sin(t*2+i));spark(Math.cos(a)*q,Math.sin(a)*q,R*.06,'#fff3c4')}
  for(const f of[-1,1]){c.save();c.scale(f,1);c.translate(R*(1.0+u*.8),R*(1.02+.03*Math.sin(t*2)));c.rotate(-.7);const k=R/300;c.scale(k,k);c.shadowColor='#ffd977';c.shadowBlur=30;c.fillStyle='#f6c9a4';c.fill(HAND);c.restore()}}},
mama:{line:['Hrnec přetéká, čekárna taky…','Přidej si, nestyď se!'],cta:'Zamíchej a vstup',cols:['#ffcf7a','#ff8f5a','#d23b3b'],deep:'#5a1c10',shape:wavy(6,.04),spin:1.1,notes:[262,330,392,523,659,784],
 g:['~🥟','~💊','~🐟','~🍲','~🩹','~🥕','~🐈','~🍪','~🫖','~🧅'],
 frame(R){for(const f of[-1,1]){c.fillStyle='#8f1f26';c.beginPath();rrect(f>0?R*1.08:-R*1.44,-R*.2,R*.36,R*.4,R*.14);c.fill()}ring(R*1.09,'#d23b3b',R*.19);ring(R*1.14,'#ec6a5e',R*.03);
  at(t*1.6+u*18,R*.55,0,()=>{c.rotate(-(t*1.6+u*18)+.6);c.strokeStyle='#c98f55';c.lineWidth=R*.085;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(R*.45,-R*1.15);c.stroke();c.fillStyle='#c98f55';c.beginPath();c.ellipse(0,0,R*.13,R*.18,.4,0,TAU);c.fill()});
  for(let i=0;i<5;i++){const y=(t*.35+i/5)%1;c.globalAlpha=.35*(1-y);disc(Math.sin(i*9+t)*R*.6,-R*(1+y*.75),R*(.1+y*.16),'#fff')}c.globalAlpha=1}},
robert:{line:['Tlak v pořádku. Těsnění drží.','Skoro.'],cta:'Otoč ventilem',cols:['#f0a868','#c9743a','#7fd0ff'],deep:'#06182c',shape:circle,spin:.7,wide:1,notes:[196,247,294,392,494,587],
 g:['~💧','~🔧','~🫧','~🔩','~🐾','~🛁','~🔥','~💧','~🫧','~🍼'],
 frame(R){ring(R*1.1,'#a9592a',R*.2);ring(R*1.06,'#f0a868',R*.03);for(let i=0;i<10;i++)at(i/10*TAU,R*1.1,0,()=>{c.beginPath();poly(6)(R*.062);c.fillStyle='#ffd9b0';c.fill()});
  c.save();c.rotate(t*.15+u*9);c.globalAlpha=1-u*.9;ring(R*.78,'#d23b3b',R*.11);for(let i=0;i<5;i++)at(i/5*TAU,0,0,()=>{c.fillStyle='#d23b3b';c.fillRect(0,-R*.04,R*.78,R*.08)});disc(0,0,R*.16,'#8f1f26');disc(0,0,R*.07,'#ffd9b0');c.restore();c.globalAlpha=1}},
segra:{line:['Pacient: svíčková. Stav: vážný.','Sestro, vařečku!'],cta:'Umyj si ruce a vstup',cols:['#ffd0a0','#ff7da8','#8e2348'],deep:'#2e0820',shape:circle,spin:.6,notes:[262,311,392,523,622,784],
 g:['~🍳','~🥄','~🧅','~🥕','~🍞','~🩹','~❤️','~🍋','~🔪','~🧤'],frame(R){lamps(R,'#fff1d0','#e9c6cf',7);ecg(R,'#7dffb0')}},
edi:{line:['Vzorek č. 1: omáčka.','Výsledek: zavolej ségru.'],cta:'Spusť analýzu',cols:['#7dffb0','#3fe0d0','#0d5a50'],deep:'#021a18',shape:poly(6),spin:.8,font:M,notes:[262,311,392,523,622,784],
 g:['~🧪','~🔬','pH 7','mg/l','~🧫','C₆H₁₂O₆','~🩸','NaCl','~🧬','H₂O','~🍋'],
 frame(R){ring(R*1.05,'#7dffb0',3);for(let i=0;i<72;i++)at(i/72*TAU,R*1.12,0,()=>{c.fillStyle=i%6?'#2f8f7c':'#d7fff1';c.fillRect(0,-1.5,i%6?R*.05:R*.11,3)});c.save();c.rotate(t*1.8+u*8);if(c.createConicGradient){const g=c.createConicGradient(0,0,0);g.addColorStop(0,'#7dffb000');g.addColorStop(.8,'#7dffb000');g.addColorStop(1,'#7dffb088');c.fillStyle=g;c.beginPath();c.arc(0,0,R,0,TAU);c.fill()}c.restore();around('ANALÝZA • VZOREK 01 • SVÍČKOVÁ • ',R*1.33,R*.11,'#d7fff1',t*.2,M);ecg(R,'#7dffb0')}},
ladik:{line:['Palubní lístky připravit!','Kdo má tričko s ananasem, dozadu.'],cta:'Vypluj',cols:['#5fe0ea','#14a7b8','#ffcf6b'],deep:'#043245',shape:wavy(5,.06),spin:.9,notes:[294,370,440,587,740,880],
 g:['~🌴','~🐬','~🐠','~⚓','~🌋','~🍹','~🦩','~☀️','~🪩','~🐙'],
 frame(R){ring(R*1.12,'#d9a441',R*.22);ring(R*1.03,'#8a5f1c',R*.03);ring(R*1.2,'#ffe2a0',R*.025);for(let i=0;i<8;i++)at(i/8*TAU+.39,R*1.12,0,()=>{disc(0,0,R*.06,'#8a5f1c');disc(-2,-2,R*.035,'#ffe2a0')});
  c.save();c.beginPath();c.arc(0,0,R,0,TAU);c.clip();c.globalAlpha=.75*(1-u);c.fillStyle='#0f8fa3';c.beginPath();c.moveTo(-R,R);for(let x=-R;x<=R;x+=6)c.lineTo(x,R*(.35+.07*Math.sin(x/R*6+t*2.4)));c.lineTo(R,R);c.fill();c.restore();c.globalAlpha=1}},
gabca:{line:['Pšššt… vstupujte po špičkách.','Kdo ho vzbudí, ten vstává.'],cta:'Potichu dovnitř',cols:['#ffe9a8','#f2a7a0','#8fa4ff'],deep:'#0a1030',shape:circle,spin:.35,notes:[262,330,392,330,392,523],soft:1,
 g:['~🍼','~🧸','z','Z','~⭐','~🌙','~🐑','Zzz','~🐑','✦'],
 frame(R){disc(0,0,0,'#fff');c.save();c.beginPath();c.arc(0,0,R*1.28,0,TAU);c.arc(R*.16,-R*.1,R*1.08,0,TAU,true);c.fillStyle='#ffe9a8';c.fill('evenodd');c.restore();
  for(let i=0;i<5;i++){const x=(i-2)*R*.52,y=-R*(1.75-.16*Math.abs(i-2)),L=R*(.3+.12*(i%2)),s=Math.sin(t*1.1+i)*.12;c.save();c.translate(x,y);c.rotate(s);c.strokeStyle='#c9b48a';c.lineWidth=2;c.beginPath();c.moveTo(0,-R*2);c.lineTo(0,L);c.stroke();spark(0,L,R*.15,['#ffe9a8','#f2a7a0','#8fd0ff'][i%3]);c.restore()}}},
deda:{line:['Zaostřuju…','Nehýbej se, vyletí jezevec!'],cta:'Zmáčkni spoušť',cols:['#d8ec8a','#6fae5a','#2f6b45'],deep:'#0c2416',shape:poly(8),spin:.5,big:1,notes:[196,247,294,392,494,587],
 g:['~🦌','~🦊','~🦉','~🌲','~🎾','~🐗','~🦔','~🍄','~🐕','~🍂'],
 frame(R){ring(R*1.14,'#23262b',R*.28);ring(R*1.28,'#c9d2d6',R*.03);ring(R*1.01,'#c9d2d6',R*.02);around('1:1.8  50 mm  ●  FOTOLOV  ●  1:1.8  50 mm  ●  FOTOLOV  ●  ',R*1.14,R*.1,'#fff',t*.05+u*2);
  const k=Math.min(1,.42+.05*Math.sin(t*1.5)+u*3);c.save();c.beginPath();c.arc(0,0,R,0,TAU);c.clip();for(let i=0;i<8;i++){c.save();c.rotate(i/8*TAU+k*.9);c.fillStyle=i%2?'#1c2024':'#2b3036';c.strokeStyle='#4a525a';c.lineWidth=2;c.beginPath();c.moveTo(-R*1.6,-R*k);c.lineTo(R*k*.42,-R*k);c.lineTo(R*1.8,-R*(k+.62));c.lineTo(R*1.8,-R*2.4);c.lineTo(-R*1.6,-R*2.4);c.closePath();if(k<.99){c.fill();c.stroke()}c.restore()}c.restore()}},
teta:{line:['Zavřete sešity, vytáhněte si papíry.','Příští stanice: Paříž.'],cta:'Otevři třídnici',cols:['#ffc48a','#e8738a','#5c6fd0'],deep:'#141b45',shape:poly(4),spin:.6,font:S,notes:[294,349,440,587,698,880],
 g:['1620','ji / jí','~🥐','1789','bychom','~📚','y / i','~🖋️','1918','~🗼','mě / mně','5−','~🐈','~🐕'],
 frame(R){ring(R*1.06,'#d3212c',R*.035);ring(R*1.36,'#d3212c',R*.05);c.globalAlpha=.9;ring(R*1.21,'#fff8e7',R*.25);c.globalAlpha=1;around('LIBERTÉ ★ ÉGALITÉ ★ SORORITÉ ★ ',R*1.21,R*.17,'#d3212c',t*.18*(1+u*7),S)}},
scenar:{line:['Ticho v sále, prosím.','Tohle není sen. (To už tu bylo.)'],cta:'Klapka, jedem!',cols:['#ffe9b0','#d9a441','#a81e3c'],deep:'#14060f',shape:rect,spin:.12,font:S,wide:1,notes:[220,262,330,440,523,659],
 g:['~🎬','~🍿','INT.','EXT.','~🎥','STŘIH','~✈️','~🗺️','DETAIL','~🎭','~⭐','AKT III'],
 frame(R){c.save();c.rotate(t*.5+u*12);ring(R*1.2,'#2c2630',R*.36);ring(R*1.38,'#d9a441',R*.03);ring(R*1.02,'#d9a441',R*.03);for(let i=0;i<12;i++)at(i/12*TAU,R*1.2,0,()=>{c.beginPath();rrect(-R*.09,-R*.07,R*.18,R*.14,6);c.fillStyle='#ffe9b0';c.fill()});c.restore();
  if(!u){const n=3-Math.floor(t%3),f=t%1;c.globalAlpha=.85;c.beginPath();c.moveTo(0,0);c.arc(0,0,R*.62,-Math.PI/2,-Math.PI/2+f*TAU);c.fillStyle='#ffe9b033';c.fill();ring(R*.62,'#ffe9b0',3);label(n,0,R*.03,R*.75,'#ffe9b0',S);c.globalAlpha=1}}},
tata:{line:["SQL> ALTER SESSION SET svet = 'dilna';",'Session altered.'],cta:'COMMIT',cols:['#8dffb5','#ffc46b','#a85f26'],deep:'#0a1510',shape:gearS,spin:.8,font:M,notes:[196,262,294,392,523,587],
 g:['SELECT','JOIN','~🔩','~📷','WHERE','~⚙️','NULL','~🔨','0110','~🌴','ROWID','~💡','COMMIT','~🪚'],
 frame(R){c.save();c.rotate(t*.35+u*8);c.beginPath();gearS(R*1.3);c.arc(0,0,R*1.02,0,TAU,true);c.fillStyle='#e0b04a';c.fill('evenodd');for(let i=0;i<6;i++)at(i/6*TAU,R*1.14,0,()=>disc(0,0,R*.05,'#7a5418'));c.restore();
  c.save();c.translate(R*1.38,R*1.18);c.rotate(-(t*.7+u*16));c.beginPath();gearS(R*.34);c.fillStyle='#c9d2d6';c.fill();disc(0,0,R*.13,'#5a2f16');c.restore()}}
};
const HAND=new Path2D('M-52 150C-60 70 -76 40 -92 0C-100 -22 -76 -32 -64 -10L-46 24L-52 -70C-52 -94 -26 -94 -24 -70L-16 -4L-10 -90C-8 -112 18 -112 18 -90L18 -4L30 -74C34 -96 58 -92 56 -68L46 14C70 -4 88 4 78 24C62 56 56 90 52 150Z');
function lamps(R,on,off,n){ring(R*1.2,'#d9cdd2',R*.34);ring(R*1.37,off,R*.03);for(let i=0;i<n;i++)at(i/n*TAU+t*.12+u*3,R*1.2,0,()=>{c.globalAlpha=.3;disc(0,0,R*.19,on);c.globalAlpha=1;disc(0,0,R*.115,'#fff');ring(R*.125,'#8e2348',2)})}
function ecg(R,col){c.save();c.beginPath();c.arc(0,0,R*.98,0,TAU);c.clip();c.globalAlpha=1-u;c.beginPath();for(let i=0;i<=120;i++){const x=(i/120*2-1)*R,q=((i/120+1-t*.45%1)%1)*10-5,y=Math.abs(q)<1?-Math.sin(q*Math.PI*2)*(1-Math.abs(q))*R*.42:0;c[i?'lineTo':'moveTo'](x,y)}c.strokeStyle=col;c.lineWidth=5;c.shadowColor=col;c.shadowBlur=14;c.lineJoin='round';c.stroke();c.restore();c.globalAlpha=1}
/* roundRect is missing on older phones */
function rrect(x,y,w,h,r){c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
window.portal=(id,theme,done=()=>{})=>{const w=W[id];if(!w)return done();
 const v=document.createElement('canvas'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;v.setAttribute('role','button');v.setAttribute('aria-label',w.cta);v.tabIndex=0;v.style.cssText='left:0;top:0;width:100vw;height:100%;z-index:9;cursor:pointer';document.body.append(v);c=v.getContext('2d');
 let X,Y,D,go=0,prev=performance.now(),end=false,z0=0;t=0;u=0;
 const fit=()=>{D=Math.min(2,devicePixelRatio||1);X=innerWidth;Y=innerHeight;v.width=X*D;v.height=Y*D};fit();addEventListener('resize',fit);
 const spr={};const sprite=g=>{if(spr[g])return spr[g];const k=document.createElement('canvas'),e=g[0]==='~',s=e?g.slice(1):g,q=k.getContext('2d'),f=e?'72px "Apple Color Emoji","Noto Color Emoji",sans-serif':`700 60px ${w.font||F}`;q.font=f;k.width=Math.ceil(q.measureText(s).width)+24;k.height=100;q.font=f;q.textAlign='center';q.textBaseline='middle';q.fillStyle='#fff8e7';q.fillText(s,k.width/2,54);return spr[g]=k};
 const items=Array.from({length:64},(_,i)=>({a:Math.random()*TAU,r:.35+Math.random()*.6,z:.15+Math.random()*2.85,g:w.g[i%w.g.length],s:.7+Math.random()*.6}));
 const enter=()=>{if(go){if(u>.25)fin();return}go=1;try{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();const play=()=>{if(end)return;w.notes.forEach((f,i)=>{beep(f,.7,'sine',.13,i*.2);beep(f*2,.5,'triangle',w.soft?.02:.05,i*.2+.1)});if(!w.soft){const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;o.type='sawtooth';const l=ac.createBiquadFilter();l.type='lowpass';l.frequency.setValueAtTime(120,n);l.frequency.exponentialRampToValueAtTime(1800,n+2.4);o.frequency.setValueAtTime(48,n);o.frequency.exponentialRampToValueAtTime(260,n+2.6);g.gain.setValueAtTime(.001,n);g.gain.linearRampToValueAtTime(.07,n+1.8);g.gain.exponentialRampToValueAtTime(.001,n+3);o.connect(l).connect(g).connect(ac.destination);o.start(n);o.stop(n+3.1)}};const p=ac.resume();p&&p.then?p.then(play,()=>{}):play()}catch(e){}if(navigator.vibrate)navigator.vibrate([30,60,30])};
 const fin=()=>{if(end)return;end=true;removeEventListener('resize',fit);v.style.transition='opacity .45s';v.style.opacity=0;v.style.pointerEvents='none';setTimeout(()=>v.remove(),500);done()};
 /* click, not pointerdown: a touch pointerdown is not allowed to start sound */v.onclick=enter;v.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();enter()}};
 const draw=dt=>{t+=dt;if(go)u=Math.min(1,u+dt/(calm?.8:3.5));const k=calm?0:ease(Math.min(1,u*1.25)),B=Math.min(X/3.3,Y/4.6),R=B*(1+k*k*9),cy=Y*.45+(Y*.05)*k,speed=.28+k*2.6;z0+=dt*speed;
  c.setTransform(D,0,0,D,0,0);c.globalAlpha=1;const bg=c.createRadialGradient(X/2,cy,B*.6,X/2,cy,Math.max(X,Y)*.8);bg.addColorStop(0,theme[1]);bg.addColorStop(1,theme[0]);c.fillStyle=bg;c.fillRect(0,0,X,Y);
  for(let i=0;i<26;i++){const a=i*2.4,q=((i*.137+t*.05)%1);c.globalAlpha=.5*(1-q)*(1-k);const x=X/2+Math.cos(a+t*.2)*q*X,y=cy+Math.sin(a+t*.2)*q*Y*.6;disc(x,y,1.5+i%3,w.cols[i%3])}c.globalAlpha=1;
  c.save();c.translate(X/2,cy);c.save();c.beginPath();if(w.shape===rect&&k>0)c.rect(-R*1.05,-R,R*2.1,R*2);else c.arc(0,0,R,0,TAU);c.clip();
  const L=c.createRadialGradient(0,0,0,0,0,R);L.addColorStop(0,'#fff8e7');L.addColorStop(.12,w.cols[0]);L.addColorStop(.5,w.cols[2]);L.addColorStop(1,w.deep);c.fillStyle=w.deep;c.fillRect(-X,-Y,2*X,2*Y);c.globalAlpha=.75;c.fillStyle=L;c.fillRect(-X,-Y,2*X,2*Y);c.globalAlpha=1;
  const N=13,span=Math.max(R,B*1.2);for(let i=N;i>0;i--){const z=((i-(z0*3)%1)/N);if(z<=.02)continue;const r=span*.17/z;if(r>Math.max(X,Y)*1.5)continue;c.save();c.rotate(w.spin*(t*.35+z*3.2+k*2.5)*(i%2&&w.spin<1?1:1));c.beginPath();w.shape(r);c.closePath();c.globalAlpha=Math.min(1,(1-z)*1.5)*.85;c.strokeStyle=w.cols[(i+Math.floor(z0*3))%3];c.lineWidth=(w.wide?.13:.055)*r;c.stroke();c.restore()}
  for(const p of items){p.z-=dt*speed*.55;if(p.z<.12){p.z=3;p.a=Math.random()*TAU}}items.sort((a,b)=>b.z-a.z);
  for(const p of items){const a=p.a+w.spin*(t*.25+p.z*.7),q=span*p.r*.55/p.z,x=Math.cos(a)*q,y=Math.sin(a)*q;if(Math.abs(x)>X||Math.abs(y)>Y)continue;const k2=sprite(p.g),h=Math.min(B*.95,B*.17*p.s/p.z*(w.big?1.25:1)*(1+k*.4));c.globalAlpha=Math.min(1,(3-p.z)*1.2,(p.z-.1)*5);c.save();c.translate(x,y);c.rotate(Math.sin(p.a*5+t)*.3);c.drawImage(k2,-h*k2.width/200,-h/2,h*k2.width/100,h);c.restore()}
  c.globalAlpha=1;c.restore();if(k<.97){c.globalAlpha=1-Math.max(0,(k-.7)/.27);const ga=c.globalAlpha;w.frame(R);c.globalAlpha=ga}c.restore();c.globalAlpha=1;
  const fz=Math.min(30,X*.066);const fitText=(s,y,z,col,font)=>{c.font=`700 ${z}px ${font}`;const m=c.measureText(s).width;label(s,X/2,y,m>X*.9?z*X*.9/m:z,col,font)};
  if(k<.12){c.globalAlpha=1-k/.12;fitText(w.line[0],Math.max(40,cy-B*2.02),fz*.82,'#fff8e7',w.font||F);const by=Math.min(Y-64,cy+B*2.05),bw=Math.min(X*.84,360),pz=1+.02*Math.sin(t*3);c.save();c.translate(X/2,by);c.scale(pz,pz);c.beginPath();rrect(-bw/2,-31,bw,62,18);c.fillStyle=theme[2];c.fill();label(w.cta,0,1,fz*.86,'#1c1405');c.restore();c.globalAlpha=1}
  if(go&&u>.3&&u<.92&&!calm){const q=Math.min(1,(u-.3)*8,(.92-u)*10);c.globalAlpha=q*.62;c.fillStyle=w.deep;c.fillRect(0,Y*.5-fz*1.5,X,fz*3);c.globalAlpha=q;fitText(w.line[1],Y*.5,fz,'#fff8e7',w.font||F);c.globalAlpha=1}
  if(u>.82){c.globalAlpha=(u-.82)/.18;c.fillStyle=theme[0];c.fillRect(0,0,X,Y);c.globalAlpha=1}
  if(u>=1)fin()};
 const loop=n=>{const dt=Math.min(.05,(n-prev)/1000);prev=n;if(!window.__pm)try{draw(dt)}catch(e){console.error(e);fin()}if(!end)requestAnimationFrame(loop)};requestAnimationFrame(loop);
 window.__portal={draw,enter};
};
})();
