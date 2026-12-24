(()=>{
/* ---------- data ---------- */
const X=[70,200,330],BASE=374,TRAY=520,TY=560,TAU=Math.PI*2;
const NAME={prasek:'Prášek',naplast:'Náplast',caj:'Čaj',ryba:'Rybička',mleko:'Mléko',klubko:'Klubíčko',polevka:'Polévka',salat:'Salát',cukrovi:'Cukroví'};
const LV=[
 {goal:8,items:['prasek','naplast','caj'],pat:[18,13],max:s=>s<1?1:s<3?2:3},
 {goal:10,items:['ryba','mleko','klubko'],pat:[12,8.5],max:s=>s<2?2:3},
 {goal:8,items:['polevka','salat','cukrovi','mleko','naplast'],pat:[18,13.5],max:s=>s<2?2:3}];
const PEOPLE=[
 {skin:'#f3c9a8',hair:'#d9d9df',st:'bun',top:'#8a5a9c',glasses:1},
 {skin:'#eebd98',hair:'#c9c9cc',st:'bald',top:'#4f7f56',mous:1},
 {skin:'#f6cfae',hair:'#6b4226',st:'short',top:'#2f6db0'},
 {skin:'#f8d5b8',hair:'#c98a3a',st:'long',top:'#d0587e'},
 {skin:'#e8b48c',hair:'#33241c',st:'short',top:'#c2602f',beard:1},
 {skin:'#d9a27a',hair:'#3a2320',st:'curly',top:'#2f8f86'}];
const CATS=[
 {a:'#e8944a',b:'#c26a24',c:'#fff0dc',eye:'#7fc45a',stripe:1},
 {a:'#3d3a47',b:'#24222c',c:'#f5f2ee',eye:'#f2c93c',dark:1},
 {a:'#98a2b0',b:'#6d7787',c:'#e4e8ee',eye:'#e8b83a',stripe:1},
 {a:'#f4ead9',b:'#7a5a48',c:'#fffaf0',eye:'#62b5e8',mask:1},
 {a:'#fbf6ee',b:'#d98338',c:'#ffffff',eye:'#8cc65a',patch:1}];
const SAY={
 pThanks:['Hned je líp!','Díky, paní doktorko!','Zázrak!','Jako nový den!'],
 pGo:['Tak já přijdu zítra.','Vyležím to doma.','Zkusím babské rady.'],
 cThanks:['Prrr. Ujde to.','Přijatelné.','Příště rychleji.','Mňau. Další!','Prrrrr!'],
 cGo:['Píšu stížnost.','Jdu k sousedům.','Jedna hvězda.','Uražené mňau.'],
 cMind:['Chci tohle!','Změna plánu!','Tamto už ne!'],
 fMore:['Já už nemůžu!','Praská mi knoflík!','Jen lžičku, prosím!','Už opravdu ne!'],
 cMore:['Konečně slušná porce.','Jen přídavek? No dobře.'],
 pMore:['Ale já jdu jen pro náplast!'],
 fDone:['No… bylo to výborné.','Kde je gauč?','Do Silvestra nejím.','Tak ještě krabičku domů.'],
 cDone:['Prrr… valím se domů.','Zůstanu navždy.'],
 pDone:['Tomu říkám léčba!']};
const MUM=[
 {start:'Další, prosím! Dneska nikdo neodejde bez péče.',ok:['Tak, a za chvíli to přejde.','A hodně pít, ano?','Výborně. Šálu na krk a domů.','Další, prosím!'],bad:['Počkat, tohle to není. Mrknu na bublinu.','Moment, spletla se mi krabička.'],go:['Ach jo, trpělivost by měla být na předpis.']},
 {start:'Vždyť jste jedly před pěti minutami!',ok:['Kdo je hodná kočička?','A mně nikdo „mňau“ neřekne…','To byla třetí večeře, že?','Chlupy na svetru: zdarma.'],bad:['Pardon, Výsosti. Hned to napravím.','Ten pohled mluví za vše.'],go:['Uražený ocásek. Do večera to přejde.'],mind:['Tohle umí jen kočka.','Aha. Tak tedy něco jiného.']},
 {start:'Není toho málo? Radši ještě přivařím.',bad:['Tohle si nepřeje. Zatím.'],go:['Počkej, zabalím ti to na cestu!'],more:['A teď přídavek!','Chutná? Tak přidám!','Přídavek! Bez debat.'],done:['Vidíš, vešlo se to.','Hrnec? Pořád plný.','A co zákusek?'],first:'Nejdřív přání, pak přídavek.'}];
/* ---------- state ---------- */
let lv=0,L,slots=[],served,left,spawnT,drags,sel,mum,flies,floats,endT,lastP,bag,over,overS,clock=0,taught,taughtMore,snow,souls,hudPop,heartPop,wall0=0;
const cache=document.createElement('canvas');let cacheKey='';
const eOut=t=>1+2.7*Math.pow(t-1,3)+1.7*Math.pow(t-1,2),mix=(a,b,t)=>a+(b-a)*t;
const tone=(()=>{const m={};return(h,k)=>{const q=h+k;if(m[q])return m[q];const n=parseInt(h.slice(1),16),f=v=>Math.round(k<0?v*(1+k):v+(255-v)*k);return m[q]=`rgb(${f(n>>16)},${f(n>>8&255)},${f(n&255)})`}})();
function say(s){mum.s=s;mum.t=3.4;mum.age=0;mum.hop=1}
function float(s,x,y,col='#fff'){floats.push({s,x,y,t:1.4,col})}
const meow=(f=700)=>{beep(f,.1,'triangle',.08);beep(f*1.35,.12,'triangle',.08,.08);beep(f*.9,.2,'triangle',.06,.18)};
const slotX=k=>{const w=380/L.items.length;return 10+w*(L.items.indexOf(k)+.5)};
const src=k=>k==='pridavek'?[342,406]:[slotX(k),TY];

function spawn(i){
  const pr=served/L.goal,kind=lv===0?'p':lv===1?'c':bag.length?bag.shift():pick(['f','c','p']);
  const pool=kind==='c'?CATS:PEOPLE,used=slots.filter(Boolean).map(g=>g.look);
  const look=pick(pool.filter(p=>!used.includes(p)&&p!==lastP));lastP=look;
  let want;
  const more=(a,n)=>shuffle(a).slice(0,n);
  if(kind==='f')want=more(['polevka','salat','cukrovi'],served>=1&&Math.random()<.65?2:1);
  else if(kind==='c')want=lv===2?['mleko']:more(L.items,served>=3&&Math.random()<.4?2:1);
  else if(lv===2)want=['naplast'];
  else want=more(L.items,served>=6?(Math.random()<.5?3:2):served>=2&&Math.random()<.6?2:1);
  let dur=mix(L.pat[0],L.pat[1],pr)*(1+.2*G.ease)+(want.length-1)*(lv===1?4:6);
  if(!taught)dur=30;
  slots[i]={i,kind,look,want,got:[],all:[...want],p:1,dur,st:'in',t:0,sq:0,seed:rnd(0,9),fat:0,fatS:0,extra:false,msg:'',msgT:0,old:null,oldT:0,
    flip:lv===1&&want.length<2&&served>=2&&Math.random()<.55?rnd(.4,.6):-1,pet:0,shakeT:0,dy:999};
  if(kind==='c')meow(rnd(620,820));else{beep(420,.08,'sine',.1);beep(560,.08,'sine',.08,.07)}
}
function finish(g,fast){
  served++;g.st='happy';g.t=0;const c=g.kind==='c';
  g.msg=pick(lv===2?SAY[g.kind+'Done']:c?SAY.cThanks:SAY.pThanks);
  if(fast)float('Blesková péče!',X[g.i],76,'#ffe08a');
  burst(X[g.i],270,c?'#ff9db5':'#ffd36b',16);burst(X[g.i],270,'#fff8e7',8);good();
  for(let i=0;i<3;i++)souls.push({x:X[g.i]+rnd(-20,20),y:270+rnd(-15,15),t:-i*.09});
  if(served>=L.goal)endT=1.25;
}
function give(g,k,fx,fy){
  if(!g||g.st!=='wait'||endT>0)return false;
  const x=X[g.i],fly=()=>flies.push({k,x0:fx,y0:fy,x1:x,y1:306,t:0,s:.6});
  if(g.extra){
    if(k!=='pridavek'){say('Teď naběračku z hrnce!');beep(330,.1);return false}
    fly();g.fat=1;g.sq=1;over++;taughtMore=true;say(pick(MUM[2].done));beep(200,.16,'sine',.16);beep(150,.2,'sine',.16,.1);burst(316,415,'#e8a53c',14);finish(g,false);return true}
  if(k==='pridavek'){say(MUM[2].first);beep(330,.1);return false}
  let n=g.want.indexOf(k);
  if(n<0&&g.old===k&&g.oldT>0)n=0;
  if(n<0){g.p=Math.max(.04,g.p-.12);g.shakeT=.5;bad();say(pick(MUM[lv].bad));mum.worry=1.2;return false}
  const fast=g.p>.75;fly();g.want.splice(n,1);g.got.push(k);g.sq=1;taught=true;
  if(g.want.length){beep(700,.1);beep(880,.1,'triangle',.1,.07);burst(x,290,'#bfe8ff',10);g.p=Math.min(1,g.p+.15);return true}
  if(lv===2){g.extra=true;g.t=0;g.p=Math.max(g.p,.8);g.msg=pick(SAY[g.kind+'More']);g.msgT=1.4;good();burst(x,290,'#ffd36b',12);say(pick(MUM[2].more));return true}
  say(pick(MUM[lv].ok));finish(g,fast);return true;
}
/* ---------- drawing primitives ---------- */
function ell(x,y,a,b,col,rot=0,st,lw=2){ctx.beginPath();ctx.ellipse(x,y,Math.max(0,a),Math.max(0,b),rot,0,TAU);if(col){ctx.fillStyle=col;ctx.fill()}if(st){ctx.strokeStyle=st;ctx.lineWidth=lw;ctx.stroke()}}
function path(col,f,st,lw=2){ctx.beginPath();f(ctx);if(col){ctx.fillStyle=col;ctx.fill()}if(st){ctx.strokeStyle=st;ctx.lineWidth=lw;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke()}}
function ball(x,y,r,a,b,hx=-.35,hy=-.4){const g=ctx.createRadialGradient(x+r*hx,y+r*hy,r*.1,x,y,r*1.15);g.addColorStop(0,a);g.addColorStop(1,b);return g}
function vert(y0,y1,...c){const g=ctx.createLinearGradient(0,y0,0,y1);c.forEach((q,i)=>g.addColorStop(i/(c.length-1),q));return g}
function horiz(x0,x1,...c){const g=ctx.createLinearGradient(x0,0,x1,0);c.forEach((q,i)=>g.addColorStop(i/(c.length-1),q));return g}
function glow(x,y,r,col){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)}
function steam(x,y,h=14){for(let i=-1;i<2;i++){const s=clock*2+i*2,u=(clock*.6+i*.33+1)%1;path(null,c=>{c.moveTo(x+i*8,y);c.quadraticCurveTo(x+i*8+Math.sin(s)*5,y-h*.5,x+i*8+Math.sin(s+1)*4,y-h*(.6+u*.5))},`rgba(255,255,255,${.55*(1-u*.6)})`,2.6)}}
function star(x,y,s=1,col='#f7c948'){path(col,c=>{for(let i=0;i<10;i++){const r=(i%2?3.7:8)*s,a=i*TAU/10-Math.PI/2;c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}c.closePath()})}
function heart(x,y,s,col='#ff5f7a',al=1){ctx.save();ctx.globalAlpha*=al;ctx.translate(x,y);ctx.scale(s,s);path(col,c=>{c.moveTo(0,8);c.bezierCurveTo(-14,-2,-7,-11,0,-4);c.bezierCurveTo(7,-11,14,-2,0,8)});ell(-4,-3.5,2,1.5,'#ffffff99',-.6);ctx.restore()}
function bowl(col){path(horiz(-23,23,tone(col,.25),col,tone(col,-.3)),c=>{c.moveTo(-23,-2);c.quadraticCurveTo(-20,20,-8,20);c.lineTo(8,20);c.quadraticCurveTo(20,20,23,-2);c.closePath()});rr(-9,19,18,4,2,tone(col,-.35))}
const zig=()=>path(null,c=>{for(let i=0;i<9;i++)c.lineTo(-16+i*4,i%2?11:6)},'#ffffffaa',2);
/* ---------- items ---------- */
const ITEM={
 prasek(){ctx.rotate(-.5);rr(-23,-11,46,22,11,vert(-11,11,'#fff','#d5dbe6'));path(vert(-11,11,'#ff7180','#c22f43'),c=>{c.moveTo(0,-11);c.lineTo(12,-11);c.arc(12,0,11,-Math.PI/2,Math.PI/2);c.lineTo(0,11);c.closePath()});rr(-15,-7,28,4.5,2.2,'#ffffffaa');line(0,-11,0,11,'#00000022',1.5)},
 naplast(){ctx.rotate(-.45);rr(-26,-11,52,22,11,vert(-11,11,'#f6c79c','#d99a66'),'#b87a4c',1.4);rr(-10,-11,20,22,3,'#fdebd6');for(const s of[-18,18])for(const d of[-4,4])circ(s,d,1.5,'#b0713f');for(const a of[-5,0,5])for(const b of[-4,4])circ(a,b,1.3,'#dfb58c');rr(-20,-8,40,3,1.5,'#ffffff66')},
 caj(){steam(-3,-13);circ(19,3,8,null,'#dcd6ea',4.5);path(horiz(-19,15,'#fff','#fff','#cfc8de'),c=>{c.moveTo(-20,-9);c.quadraticCurveTo(-19,18,-8,19);c.lineTo(4,19);c.quadraticCurveTo(15,18,16,-9);c.closePath()});ell(-2,-9,18,5.5,'#a85a18',0,'#f6f3fb',2.4);ell(-6,-10,7,1.6,'#d98a40');heart(-2,5,.75,'#e2485a');ell(-2,21,21,4,'#cfc8de');ell(-2,20,21,3.4,'#f1edf8')},
 ryba(){path('#3f86a8',c=>{c.moveTo(12,0);c.quadraticCurveTo(20,-13,28,-13);c.quadraticCurveTo(22,0,28,13);c.quadraticCurveTo(20,13,12,0)});path('#3f86a8',c=>{c.moveTo(-8,-10);c.quadraticCurveTo(0,-20,9,-7);c.closePath()});path(vert(-14,14,'#4f9cc4','#7cc6e2','#d8f2fa'),c=>{c.moveTo(-26,1);c.quadraticCurveTo(-6,-22,17,0);c.quadraticCurveTo(-6,22,-26,1)});circ(-15,-2,4,'#fff');circ(-15.5,-2,2.2,'#123');circ(-16.3,-3,.8,'#fff');path(null,c=>c.arc(-14,1,9,-.8,.9),'#2f6f92',1.6);for(const[a,b]of[[0,-3],[6,0],[0,4]])path(null,c=>c.arc(a-3,b,4,-1,1),'#3f86a899',1.5)},
 mleko(){path(horiz(-14,14,'#fff','#fff','#c6d6e6'),c=>{c.moveTo(-7,-22);c.lineTo(7,-22);c.lineTo(7,-13);c.quadraticCurveTo(14,-8,14,0);c.lineTo(14,18);c.quadraticCurveTo(14,23,9,23);c.lineTo(-9,23);c.quadraticCurveTo(-14,23,-14,18);c.lineTo(-14,0);c.quadraticCurveTo(-14,-8,-7,-13);c.closePath()},'#8ba5bd',1.5);rr(-9,-26,18,7,3,vert(-26,-19,'#6aa5ec','#3a70b8'));rr(-14,0,28,15,1,horiz(-14,14,'#8fc3f4','#5a95d2'));ell(0,9.5,5,3.8,'#fff');for(const a of[-5,0,5])circ(a,4-Math.abs(a)*-.15-1,1.9,'#fff');rr(-10,-7,3,26,1.5,'#ffffffaa')},
 klubko(){circ(0,0,21,ball(0,0,21,'#ff86b4','#b52c66'));for(let i=-2;i<3;i++)path(null,c=>c.ellipse(0,0,20,Math.abs(i)*6+3,.6+i*.35,.2,2.9),'#ffb1cf',1.8);path(null,c=>{c.moveTo(12,16);c.quadraticCurveTo(28,25,28,11)},'#c93a74',3)},
 polevka(){steam(0,-11);bowl('#3f7fae');ell(0,-3,23,7.5,'#dbeaf4');ell(0,-3,20,5.6,'#e8a53c');ell(-4,-4,11,2.4,'#f6c76c');for(const[a,b]of[[-11,-3],[4,-5],[12,-2]])circ(a,b,2.8,'#fbf0dc');for(const[a,b]of[[-3,-1],[8,0]])circ(a,b,2,'#4d9a4a');circ(-6,-5,1.8,'#e2703a');zig()},
 salat(){ell(0,-7,20,12,'#fbf0c4');for(const[a,b,c]of[[-10,-10,'#f0a040'],[1,-15,'#6fb04e'],[10,-9,'#f0a040'],[-2,-8,'#6fb04e'],[-14,-4,'#f7d774'],[14,-4,'#fff'],[5,-5,'#f7d774'],[-6,-15,'#fff']])rr(a-3.5,b-3.5,7,7,2,c);bowl('#b8433f');zig()},
 cukrovi(){ell(0,14,27,8,'#bcb3d0');ell(0,12,27,8,'#f4f0fa');ell(0,11,21,5.4,'#dcd5ea');for(let i=0;i<9;i++)circ(-9+Math.cos(i*TAU/9)*9.5,-1+Math.sin(i*TAU/9)*9.5,4,'#e2ae63');circ(-9,-1,10,ball(-9,-1,10,'#fbdda2','#e6b468'));circ(-9,-1,4.8,ball(-9,-1,4.8,'#ff6a72','#b81f34'));path(null,c=>c.arc(12,8,9,3.5,5.9),'#e6cf9c',9);path(null,c=>c.arc(12,7,9,3.5,5.9),'#fbf0d8',6);star(12,-14,1.15,'#d9a23a');star(12,-15,1,'#f9d56a')},
 pridavek(){ctx.rotate(.35);line(10,-6,28,-32,'#8d93a6',6);line(9,-7,27,-33,'#e2e5ee',2.5);path(horiz(-20,14,'#eef0f6','#aeb3c2','#7a8096'),c=>{c.moveTo(-21,-6);c.quadraticCurveTo(-18,18,-3,18);c.quadraticCurveTo(14,18,15,-6);c.closePath()});ell(-3,-6,18,6.5,'#e8a53c',0,'#eef0f6',2);circ(-8,-8,5.4,ball(-8,-8,5.4,'#fff','#e8d3ac'));circ(3,-7,5,ball(3,-7,5,'#fff','#e8d3ac'));circ(9,-6,2.4,'#e2703a')}};
function item(k,x,y,s=1,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);ITEM[k]();ctx.restore()}
/* ---------- people and cats ---------- */
function look(x){for(const d of drags.values())if(d.moved)return clamp((d.x-x)/60,-1,1);return Math.sin(clock*.7+x)*.5}
function eyes(y,gap,g,happy){
  const blink=Math.sin(clock*1.3+g.seed*3)>.985,lx=look(X[g.i])*2,c0='#33241c';
  for(const s of[-1,1]){const ex=s*gap;
    if(happy)path(null,c=>c.arc(ex,y+3,5.5,Math.PI*1.1,Math.PI*1.9),c0,2.8);
    else if(blink)line(ex-5,y+1,ex+5,y+1,c0,2.6);
    else{ell(ex,y,5.8,7,'#fff');circ(ex+lx,y+1,3.9,c0);circ(ex+lx-1.3,y-.8,1.4,'#fff');path(null,c=>c.arc(ex,y,6.4,Math.PI*1.15,Math.PI*1.85),c0,1.8)}}}
function person(p,g,x,y,mood,happy){
  ctx.save();ctx.translate(x,y);const sq=g.sq*Math.sin(g.sq*9)*.12,br=Math.sin(clock*2+g.seed)*.008;ctx.scale(1+sq,1-sq+br);
  const has=k=>g.want.includes(k)&&!happy,fat=g.fatS*15,cold=has('caj')&&lv===0,H1=tone(p.hair,.22),H0=tone(p.hair,-.22),grey=p.st==='bun'||p.st==='bald',hairG=vert(-135,-85,H1,p.hair,H0);
  const tilt=happy?Math.sin(clock*7)*.05:Math.sin(clock*.9+g.seed)*.025;
  /* body */
  const torso=c=>{c.moveTo(-43-fat,60);c.quadraticCurveTo(-52-fat,-34,-20,-45);c.lineTo(20,-45);c.quadraticCurveTo(52+fat,-34,43+fat,60);c.closePath()};
  if(p.st==='long'){ctx.save();ctx.rotate(tilt*.5);rr(-38,-118,76,88,28,vert(-118,-30,p.hair,H0));ctx.restore()}
  path(horiz(-50-fat,50+fat,tone(p.top,.2),p.top,tone(p.top,-.32)),torso);
  for(const s of[-1,1])path(null,c=>{c.moveTo(s*(29+fat*.8),-18);c.quadraticCurveTo(s*(32+fat),0,s*(31+fat),24)},'#00000026',2.4);
  if(lv===2&&g.kind==='f'){ctx.save();ctx.beginPath();torso(ctx);ctx.clip();for(let i=-4;i<5;i++)path('#fff8e7',c=>{c.moveTo(i*14-6,-10);c.lineTo(i*14,-21);c.lineTo(i*14+6,-10);c.closePath()});ctx.fillStyle='#fff8e7';ctx.fillRect(-70,-6,140,2.6);ctx.fillRect(-70,-27,140,2.6);ctx.restore()}
  else{path('#ffffff30',c=>{c.moveTo(-15,-46);c.lineTo(0,-28);c.lineTo(15,-46);c.lineTo(9,-49);c.lineTo(0,-38);c.lineTo(-9,-49);c.closePath()});for(const b of[-20,-7])circ(0,b,2.6,'#ffffffb0')}
  if(g.fatS>.5){path(null,c=>{c.moveTo(-14,-2);c.quadraticCurveTo(0,4,14,-2)},'#00000022',2)}
  rr(-10,-62,20,21,8,tone(p.skin,-.12));
  /* head */
  ctx.translate(0,-58);ctx.rotate(tilt);ctx.translate(0,58);
  if(p.st==='curly')for(let i=0;i<9;i++){const a=i*.7+2.6;circ(Math.cos(a)*34,-88+Math.sin(a)*30,15,ball(Math.cos(a)*34,-88+Math.sin(a)*30,15,H1,H0))}
  for(const s of[-1,1]){circ(s*33,-86,7.5,tone(p.skin,-.08));circ(s*33,-86,4,tone(p.skin,-.22))}
  ell(0,-90,33,36,ball(0,-90,36,tone(p.skin,.35),tone(p.skin,-.1)));
  if(p.st==='bun'){circ(0,-134,13,ball(0,-134,13,H1,H0));path(hairG,c=>{c.moveTo(-35,-86);c.quadraticCurveTo(-36,-129,0,-129);c.quadraticCurveTo(36,-129,35,-86);c.quadraticCurveTo(22,-113,0,-113);c.quadraticCurveTo(-22,-113,-35,-86)})}
  if(p.st==='short'||p.st==='long'){path(hairG,c=>{c.moveTo(-35,-84);c.quadraticCurveTo(-39,-131,2,-130);c.quadraticCurveTo(39,-129,35,-84);c.quadraticCurveTo(29,-107,14,-110);c.quadraticCurveTo(-8,-100,-24,-108);c.quadraticCurveTo(-32,-100,-35,-84)});path(null,c=>{c.moveTo(-20,-119);c.quadraticCurveTo(-4,-127,12,-123)},'#ffffff40',4)}
  if(p.st==='bald'){for(const s of[-1,1])ell(s*31.5,-97,7,14,hairG);ell(-10,-117,9,4,'#ffffff66',-.4)}
  if(p.st==='curly')for(let i=0;i<6;i++){const a=-26+i*10.4,b=-116-Math.sin(i/5*Math.PI)*8;circ(a,b,10,ball(a,b,10,H1,H0))}
  if(p.beard)path(vert(-88,-46,p.hair,H1),c=>{c.moveTo(-33,-90);c.quadraticCurveTo(-31,-46,0,-46);c.quadraticCurveTo(31,-46,33,-90);c.quadraticCurveTo(22,-74,0,-79);c.quadraticCurveTo(-22,-74,-33,-90)});
  for(const s of[-1,1])ell(s*21,-79,7,4.6,mood>.7&&!happy?'#e0503f77':'#f0707055');
  eyes(-92,13,g,happy);
  const bc=grey?'#8f8f98':H0;
  for(const s of[-1,1])if(happy)path(null,c=>c.arc(s*13,-100,7,Math.PI*1.2,Math.PI*1.8),bc,3);else line(s*7,-108+mood*9,s*20,-104-mood*2,bc,3);
  if(p.glasses){for(const s of[-1,1])circ(s*13,-92,10.5,'#ffffff1c','#6b4b7a',2.2);line(-3,-92,3,-92,'#6b4b7a',2.2)}
  ell(0,-83,cold?6.5:4.4,cold?5.5:3.6,cold?ball(0,-83,6.5,'#ff8f8f','#d8324a'):tone(p.skin,-.18));ell(-1.5,-84.5,1.6,1.1,'#ffffff99');
  if(happy){path('#8a2f35',c=>{c.arc(0,-74,10,0,Math.PI);c.closePath()});path('#fff',c=>{c.moveTo(-8,-74);c.lineTo(8,-74);c.lineTo(7,-71);c.lineTo(-7,-71);c.closePath()});ell(0,-67,5,2.6,'#f08a90')}
  else path(null,c=>{if(mood>.6)c.arc(0,-62,7,Math.PI*1.15,Math.PI*1.85);else c.arc(0,-77+mood*3,9-mood*3,.22*Math.PI,.78*Math.PI)},p.beard?'#f0b0a0':'#8a3b3b',2.8);
  if(p.mous)for(const s of[-1,1])ell(s*8,-77,10,4.4,s<0?H1:p.hair,s*.25);
  if(mood>.72&&!happy){const u=(clock*1.2+g.seed)%1;ctx.globalAlpha=1-u;path('#8fd3f5',c=>{const sy=-108+u*24;c.moveTo(30,sy-7);c.quadraticCurveTo(36,sy+3,30,sy+4);c.quadraticCurveTo(24,sy+3,30,sy-7)});ctx.globalAlpha=1}
  /* what is wrong shows on the patient */
  if(g.kind==='p'){
    if(cold){rr(-28,-61,56,15,7,vert(-61,-46,'#ee5a55','#b32f2c'));rr(8,-53,14,32,5,vert(-53,-21,'#c93c38','#9c2522'));for(const a of[10,14,18])line(a,-22,a,-17,'#c93c38',2);line(5,-70,23,-63.5,'#fff',4.4);line(12,-67.5,22,-64,'#e2485a',1.8);circ(24,-63,3,'#e2485a')}
    if(has('prasek')){path(vert(-148,-118,'#c4e8fb','#6fb3de'),c=>{c.moveTo(-23,-121);c.quadraticCurveTo(-21,-147,0,-147);c.quadraticCurveTo(21,-147,23,-121);c.quadraticCurveTo(0,-113,-23,-121)});ell(-9,-134,4,7,'#ffffff88',.5);rr(-7,-154,14,9,3,'#e2485a');for(const s of[-1,1])path(null,c=>{const o=Math.sin(clock*9)*2;c.moveTo(s*41,-116+o);c.lineTo(s*47,-122+o);c.lineTo(s*45,-130+o);c.lineTo(s*52,-136+o)},'#ffdf6b',3)}
    if(has('naplast')){for(let i=0;i<3;i++)line(15+i*4,-80+i*2,21+i*4,-70+i*2,'#d0333f',2.4);ell(-16,-111,9,7,ball(-16,-111,9,'#ffb3a8','#d86a5e'))}
    if(g.got.includes('naplast')){ctx.save();ctx.translate(20,-74);ctx.scale(.46,.46);ITEM.naplast();ctx.restore()}}
  if(lv===2&&g.kind==='f'){const w=Math.sin(clock*3+g.seed)*3;path(horiz(-34,34,'#e8484f','#a31f30'),c=>{c.moveTo(-33,-112);c.quadraticCurveTo(-10,-162,36+w,-138);c.quadraticCurveTo(25,-134,32,-112);c.closePath()});rr(-37,-120,74,14,7,vert(-120,-106,'#fff','#dfe3ee'));circ(38+w,-136,8,ball(38+w,-136,8,'#fff','#ced4e2'))}
  ctx.restore();
}
function cat(p,g,x,y,mood,happy){
  ctx.save();ctx.translate(x,y);const sq=g.sq*Math.sin(g.sq*9)*.14,fat=g.fatS*11;ctx.scale(1+sq,1-sq);
  const tw=Math.sin(clock*(mood>.6?9:2.4)+g.seed)*(mood>.6?16:9),A1=tone(p.a,.28),A0=tone(p.a,-.2);
  const tail=c=>{c.moveTo(24,-6);c.bezierCurveTo(60,-4,36+tw,-46,50+tw*.7,-66)};path(null,tail,A0,14);path(null,tail,p.b,10);
  ell(0,-18,34+fat,43,ball(0,-22,44+fat,A1,A0));ell(0,-10,20+fat,31,p.c);
  if(p.stripe)for(const s of[-1,1])for(let i=0;i<3;i++)line(s*(31+fat),-34+i*13,s*(22+fat),-31+i*13,p.b,4.5);
  ctx.translate(0,-78+Math.sin(clock*2+g.seed)*1.2);ctx.rotate(happy?Math.sin(clock*8)*.06:g.shakeT>0?Math.sin(clock*40)*.08:Math.sin(clock+g.seed)*.035);
  const fl=mood>.6&&!happy?1:0,ear=!fl&&Math.sin(clock*1.7+g.seed*2)>.94?4:0,dk=p.mask?p.b:p.a;
  for(const s of[-1,1]){const e=s>0?ear:0;path(vert(-46,-8,tone(dk,.12),tone(dk,-.1)),c=>{c.moveTo(s*35,-4);c.quadraticCurveTo(s*38,-26,s*(33+fl*10+e),-46+fl*19);c.quadraticCurveTo(s*18,-38,s*7,-27);c.closePath()});path('#f2a3a8',c=>{c.moveTo(s*29,-15);c.lineTo(s*(30+fl*8+e),-37+fl*16);c.lineTo(s*15,-26);c.closePath()})}
  /* cheeks with tufts */
  path(ball(0,-2,40,A1,A0),c=>{c.moveTo(-28,-21);c.quadraticCurveTo(0,-41,28,-21);c.quadraticCurveTo(40,-8,38,6);c.lineTo(45,11);c.lineTo(36,15);c.lineTo(39,22);c.quadraticCurveTo(20,35,0,33);c.quadraticCurveTo(-20,35,-39,22);c.lineTo(-36,15);c.lineTo(-45,11);c.lineTo(-38,6);c.quadraticCurveTo(-40,-8,-28,-21)});
  if(p.patch){ell(-20,-13,15,13,p.b,.5);ell(27,8,8,10,'#4a4048',.3)}
  if(p.mask)ell(0,5,23,19,ball(0,5,23,p.b,tone(p.b,.35)));
  if(p.stripe)for(const a of[-9,0,9])line(a,-29,a*.8,-19,p.b,4.5);
  ell(-8,13,12,9.5,p.c);ell(8,13,12,9.5,p.c);
  const blink=Math.sin(clock*1.1+g.seed*4)>.98,lx=look(X[g.i])*2.5,dark=p.mask||p.dark;
  for(const s of[-1,1]){if(happy||blink)path(null,c=>c.arc(s*16,happy?-1:-6,7.5,happy?Math.PI*1.1:.2,happy?Math.PI*1.9:2.9),dark?'#fff':'#33241c',3);
    else{ell(s*16,-4,10,mood>.6?7:10,ball(s*16,-4,10,tone(p.eye,.45),p.eye),0,'#15131a66',1.4);ell(s*16+lx,-4,mood>.6?1.9:mix(6,2.7,mood/.6),mood>.6?6:8,'#15131a');circ(s*16+lx-2.4,-7.5,2.4,'#fff');circ(s*16+lx+2,-1,1.1,'#ffffffaa');if(mood>.4)line(s*6,-14+mood*6,s*26,-18,p.dark?'#0f0e14':tone(p.b,-.1),4.5)}}
  path('#ea7a8c',c=>{c.moveTo(-4.6,4);c.quadraticCurveTo(0,2,4.6,4);c.quadraticCurveTo(3,8,0,8.6);c.quadraticCurveTo(-3,8,-4.6,4)});
  if(happy||mood>.75){ell(0,16,5.6,happy?5:7.6,'#8a2f45');if(happy)ell(0,18.5,3.6,2.4,'#f58ea0');else for(const s of[-1,1])path('#fff',c=>{c.moveTo(s*4.6,10);c.lineTo(s*1.4,10);c.lineTo(s*2.8,15.5);c.closePath()})}
  else path(null,c=>{c.arc(-4,10,4,0,2.6);c.moveTo(8,10);c.arc(4,10,4,.0,2.6)},'#5a3a40',2);
  for(const s of[-1,1])for(const a of[-3,2,7])path(null,c=>{c.moveTo(s*19,11+a*.4);c.quadraticCurveTo(s*34,6+a,s*48,9+a*1.6)},p.dark?'#ffffffaa':'#ffffffdd',1.3);
  if(lv===2){ctx.save();ctx.rotate(.18);path('#d0333f',c=>{c.moveTo(-6,-30);c.quadraticCurveTo(4,-60,22,-50);c.quadraticCurveTo(18,-42,22,-28);c.closePath()});rr(-9,-33,34,7,3.5,'#fff');circ(23,-50,4.5,'#fff');ctx.restore()}
  ctx.restore();
}
function paws(g,x,y){for(const s of[-1,1]){const tap=g.st==='wait'&&g.p<.5&&s>0?Math.abs(Math.sin(clock*9))*6:0;ell(x+s*14,y+5,11,4,'#00000030');ell(x+s*14,y+1-tap,11,8,vert(y-8-tap,y+9-tap,g.look.c,tone(g.look.c,-.14)));for(const a of[-3.4,3.4])line(x+s*14+a,y+2-tap,x+s*14+a,y+6-tap,'#00000040',1.6)}}
function mama(x,y){
  ctx.save();const h=mum.hop>0?Math.abs(Math.sin(mum.hop*Math.PI))*8:0;ctx.beginPath();ctx.rect(-10,380,200,TRAY-388);ctx.clip();ctx.translate(x,y-h);ctx.scale(1-h*.002,1+Math.sin(clock*2)*.01+h*.003);
  const c1=lv===0?'#f7fafc':['','#3f8f7f','#c23a46'][lv],worry=mum.worry>0,jaw=mum.t>0&&mum.age<1.4?Math.abs(Math.sin(clock*13))*4:0;
  rr(-32,-51,64,64,27,vert(-51,13,'#8a5030','#5e3218'));
  const bod=c=>{c.moveTo(-43,70);c.quadraticCurveTo(-47,17,-16,12);c.lineTo(16,12);c.quadraticCurveTo(47,17,43,70);c.closePath()};
  path(horiz(-44,44,...(lv===0?['#86c8d8','#4f94a6']:['#fbecd4','#d9bd95'])),bod);
  if(lv===0){for(const s of[-1,1])path(horiz(-44,44,'#fff','#d3dee6'),c=>{c.moveTo(s*44,70);c.quadraticCurveTo(s*47,17,s*15,11);c.lineTo(s*5,70);c.closePath()},'#b9c8d2',1.4);path(null,c=>{c.moveTo(-15,13);c.quadraticCurveTo(-14,42,4,42);c.moveTo(15,13);c.quadraticCurveTo(17,32,6,42)},'#33424f',3.6);circ(5,46,6.4,ball(5,46,6.4,'#fff','#8b99a8'),'#33424f',2)}
  else{rr(-24,22,48,60,9,vert(22,70,tone(c1,.12),tone(c1,-.2)));line(-21,25,-13,11,c1,5.5);line(21,25,13,11,c1,5.5);if(lv===1){ell(0,45,6,5,'#fff4dc');for(const[a,b]of[[-7,38],[-2.5,34],[2.5,34],[7,38]])circ(a,b,2.3,'#fff4dc')}else heart(0,42,1.1,'#fff1d6')}
  rr(-8,-2,16,18,7,'#e9b48e');ell(0,-20,26,28,ball(0,-20,28,'#ffe8d3','#f0bd97'));
  path(vert(-52,-10,'#b06a3f','#7a4528'),c=>{c.moveTo(-29,-8);c.quadraticCurveTo(-34,-54,2,-53);c.quadraticCurveTo(34,-52,29,-8);c.quadraticCurveTo(27,-32,8,-38);c.quadraticCurveTo(-10,-27,-23,-29);c.quadraticCurveTo(-28,-20,-29,-8)});path(null,c=>{c.moveTo(-17,-42);c.quadraticCurveTo(-2,-50,14,-45)},'#ffffff44',3.6);
  const bl=Math.sin(clock*1.2)>.98,sm=mum.hop>.05&&!worry;
  for(const s of[-1,1]){if(sm)path(null,c=>c.arc(s*10,-16,4.6,Math.PI*1.1,Math.PI*1.9),'#3a2418',2.5);else if(bl)line(s*10-4,-19,s*10+4,-19,'#3a2418',2.4);else{ell(s*10,-19,4,4.8,'#3a2418');circ(s*10-1.3,-20.8,1.5,'#fff');line(s*13.5,-22,s*16.5,-24,'#3a2418',1.6)}line(s*6,-28-(worry?3:0),s*14,-28+(worry?1:0),'#7a4528',2.4);ell(s*17,-11,5.4,3.6,'#f0707066')}
  path(null,c=>{c.moveTo(-2,-13);c.quadraticCurveTo(0,-11,2,-13)},'#cf8f6a',1.8);
  if(jaw>1&&!worry){path('#a02c38',c=>{c.arc(0,-8,7,0,Math.PI);c.closePath()});ell(0,-8+jaw*.4,5,1.4,'#fff')}else path(null,c=>worry?c.arc(0,-2,5,Math.PI*1.2,Math.PI*1.8):c.arc(0,-13,8.5,.35,Math.PI-.35),'#b0383f',2.8);
  if(lv===2){path(horiz(-27,33,'#e8484f','#a31f30'),c=>{c.moveTo(-28,-40);c.quadraticCurveTo(-4,-86,34,-61);c.quadraticCurveTo(22,-57,27,-40);c.closePath()});rr(-31,-47,62,12,6,vert(-47,-35,'#fff','#dfe3ee'));circ(35,-59,7,ball(35,-59,7,'#fff','#ced4e2'))}
  ctx.restore();
}
/* ---------- scenery: static part is cached, live part is cheap ---------- */
const WIN=[[142,196,116,88],[134,196,132,92],[26,200,104,88]];
const garlandPts=Array.from({length:20},(_,i)=>{const t=(i%5)/5+.1;return[Math.floor(i/5)*100+t*100,52+104*t*(1-t)+5]});
const treePts=Array.from({length:24},(_,i)=>{const yy=192+(i*37%168);return[302+Math.sin(i*2.4)*(yy-158)*.36,yy]});
function windowStatic(fr){const[x,y,w,h]=WIN[lv];rr(x-8,y-6,w+18,h+16,6,'#00000033');rr(x-8,y-8,w+16,h+16,6,vert(y-8,y+h+8,fr,tone(fr,-.15)));rr(x,y,w,h,3,vert(y,y+h,'#0d1a3a','#27427a','#7f93c4'));
  ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();glow(x+w*.76,y+h*.24,34,'rgba(255,240,200,.5)');circ(x+w*.76,y+h*.24,9,'#fff6d8');for(let i=0;i<14;i++)circ(x+(i*53%97)/97*w,y+(i*31%50)/100*h,.8,'#ffffffbb');
  path(vert(y+h*.4,y+h,'#eef4fd','#a9bddb'),c=>{c.moveTo(x-2,y+h*.86);c.lineTo(x+w*.28,y+h*.4);c.lineTo(x+w*.48,y+h*.74);c.lineTo(x+w*.7,y+h*.5);c.lineTo(x+w+2,y+h*.85);c.lineTo(x+w,y+h);c.lineTo(x,y+h);c.closePath()});
  path('#7f97c0aa',c=>{c.moveTo(x+w*.28,y+h*.4);c.lineTo(x+w*.48,y+h*.74);c.lineTo(x+w*.36,y+h*.88);c.lineTo(x+w*.31,y+h*.62);c.closePath()});path('#7f97c0aa',c=>{c.moveTo(x+w*.7,y+h*.5);c.lineTo(x+w,y+h*.85);c.lineTo(x+w*.78,y+h*.85);c.closePath()});
  for(let i=0;i<9;i++)path('#1d3a4a',c=>{const a=x+i*w/8,b=y+h+2,t=14+(i*7%9);c.moveTo(a-7,b);c.lineTo(a,b-t);c.lineTo(a+7,b);c.closePath()});ctx.restore()}
function windowLive(fr){const[x,y,w,h]=WIN[lv];for(const s of snow){const yy=((s.y+clock*s.v)%1)*h;ctx.globalAlpha=.9;circ(clamp(x+s.x*w+Math.sin(clock+s.p)*5,x+2,x+w-2),y+yy,s.r,'#fff')}ctx.globalAlpha=1;
  ctx.fillStyle=fr;ctx.fillRect(x+w/2-2,y,4,h);ctx.fillRect(x,y+h/2-2,w,4);path('#ffffff',c=>{c.moveTo(x-12,y+h+4);c.quadraticCurveTo(x+w*.3,y+h-7,x+w*.6,y+h+1);c.quadraticCurveTo(x+w*.85,y+h-4,x+w+12,y+h+4);c.closePath()});rr(x-12,y+h+3,w+24,9,3,fr)}
const FR=['#f4f8f6','#f0dcc0','#f0dcc0'];
function staticScene(){
  const wall=(a,b)=>{ctx.fillStyle=vert(0,400,a,b);ctx.fillRect(-10,-10,W+20,H+20)};
  if(lv===0){wall('#4c958f','#c6e6d5');
    for(let r=0;r<2;r++)for(let i=0;i<9;i++)rr(i*50-10+(r?25:0)-10,302+r*36,47,33,4,r?'#a3cfbc':'#aed8c6');rr(-10,292,420,9,2,'#f0faf4');rr(-10,300,420,3,0,'#00000018');
    windowStatic(FR[0]);
    rr(17,189,72,94,6,'#00000025');rr(14,186,72,94,6,vert(186,280,'#fff','#e6eef0'));['E','F P','T O Z'].forEach((s,i)=>txt(s,50,206+i*23,24-i*5,'#33505a'));rr(28,266,44,4,2,'#e2485a');rr(28,272,44,3,1.5,'#4fb872');
    rr(315,193,76,90,9,'#00000025');rr(312,190,76,90,9,vert(190,280,'#fff','#dbe8e6'),'#b9d0ca',1.5);circ(350,224,24,'#e3f5ea');rr(343,208,14,32,4,'#3fae7a');rr(334,217,32,14,4,'#3fae7a');line(322,262,378,262,'#b9d0ca',2);circ(350,271,3,'#8fb0a8')}
  else if(lv===1){wall('#3c2f58','#c48a7c');for(let r=0;r<6;r++)for(let i=0;i<9;i++){const a=i*50+(r%2)*25,b=180+r*36;ell(a,b+2,3.4,2.8,'#ffffff18');for(const[c,d]of[[-4,-2],[0,-4],[4,-2]])circ(a+c,b+d,1.4,'#ffffff18')}
    windowStatic(FR[1]);path('rgba(200,215,255,.10)',c=>{c.moveTo(134,300);c.lineTo(266,300);c.lineTo(330,374);c.lineTo(100,374);c.closePath()});
    rr(6,262,106,4,2,'#00000033');rr(4,254,108,10,3,vert(254,264,'#a86c48','#6b3f2a'));[['#d8477f',22],['#5a95d2',54],['#e8a53c',86]].forEach(([c,x])=>{rr(x-13,222,27,33,6,horiz(x-13,x+14,tone(c,.3),tone(c,-.3)));rr(x-14,217,29,9,3,'#fff4dc');rr(x-9,234,18,11,2,'#fff4dc');circ(x,240,2,c)});
    rr(334,190,16,190,4,horiz(334,350,'#d0a270','#8a6038'));for(let i=0;i<24;i++)line(335,204+i*7,349,207+i*7,'#6e4c2c66',2);for(const y of[222,300]){rr(290,y+5,104,12,6,'#00000030');rr(288,y,104,13,6,vert(y,y+13,'#eac08a','#b87c44'));rr(290,y,100,4,2,'#ffffff44')}}
  else{wall('#4c1524','#c9744c');ctx.fillStyle='#ffffff0c';for(let i=0;i<14;i++)ctx.fillRect(i*30-4,0,13,400);
    glow(302,270,190,'rgba(255,190,90,.38)');windowStatic(FR[2]);const tx=302;rr(tx-9,350,18,40,2,'#5e3a22');
    for(const[y,w]of[[370,92],[318,76],[266,56]]){path('#0b2a1c55',c=>{c.moveTo(tx-w,y+7);c.quadraticCurveTo(tx,y+26,tx+w,y+7);c.lineTo(tx,y-60);c.closePath()});path(horiz(tx-w,tx+w,'#3f8f5c','#1f5a3c','#123d29'),c=>{c.moveTo(tx,y-104);c.quadraticCurveTo(tx+w*.35,y-40,tx+w,y);for(let i=1;i<7;i++){const a=tx+w-i*w/3;c.quadraticCurveTo(a+w/6,y+18,a,y+(i%2?5:3))}c.quadraticCurveTo(tx-w*.35,y-40,tx,y-104)});
      path(null,c=>{c.moveTo(tx-w*.62,y-24);c.quadraticCurveTo(tx,y+10,tx+w*.62,y-28)},'#f2c14e',2.6)}
    for(const[a,b,c]of[[262,346,'#d0333f'],[334,338,'#f2b84b'],[300,300,'#5a95d2'],[326,268,'#d0333f'],[280,254,'#f2b84b']]){circ(a,b,8,ball(a,b,8,tone(c,.55),tone(c,-.25)))}}
  ctx.save();const gs='#24533a';for(let k=0;k<4;k++){const q=c=>{c.moveTo(k*100-2,52);c.quadraticCurveTo(k*100+50,104,k*100+102,52)};path(null,q,tone(gs,-.3),12);path(null,q,gs,8);for(let i=1;i<16;i++){const t=i/16,a=k*100+t*100,b=52+104*t*(1-t);line(a,b,a+(i%2?5:-5),b+(i%3?7:-6),i%2?'#3f8258':'#2f6b4a',2.6)}}ctx.restore();
  /* counter */
  const c=[['#ffffff','#8cc4ba','#4c8279'],['#f0c48a','#a86a46','#6b3c28'],['#fff8ec','#bf3a4a','#741a2a']][lv];
  ctx.fillStyle='#00000030';ctx.fillRect(-10,BASE-12,W+20,10);ctx.fillStyle=vert(BASE,TRAY,c[1],c[2]);ctx.fillRect(-10,BASE,W+20,H-BASE+10);
  if(lv===0)for(let i=0;i<4;i++)rr(i*100+6,BASE+22,88,112,8,'#ffffff12','#ffffff22',1.5);
  if(lv===1)for(let i=0;i<9;i++){const y=BASE+20+i*15;path(null,q=>{q.moveTo(-10,y);q.bezierCurveTo(100,y+(i%3-1)*8,260,y-(i%2)*9,410,y+3)},'#3c1c1026',2)}
  if(lv===2){for(let i=0;i<30;i++){const a=(i*67)%400,b=BASE+44+(i*41)%92;star(a,b,.55,'#ffffff1e')}for(let i=0;i<11;i++){path('#0000001c',q=>{q.moveTo(i*40-10,BASE+13);q.quadraticCurveTo(i*40+10,BASE+40,i*40+30,BASE+13);q.closePath()});path('#fff4e2',q=>{q.moveTo(i*40-10,BASE+8);q.quadraticCurveTo(i*40+10,BASE+34,i*40+30,BASE+8);q.closePath()});circ(i*40+10,BASE+14,2,'#bf3a4a')}}
  rr(-10,BASE-5,W+20,17,3,vert(BASE-5,BASE+12,c[0],tone(c[0],-.12)));ctx.fillStyle='#ffffff88';ctx.fillRect(-10,BASE-4,W+20,2);ctx.fillStyle='#00000026';ctx.fillRect(-10,BASE+12,W+20,4);
  /* tray */
  rr(-10,TRAY-8,W+20,140,18,'#00000040');rr(2,TRAY-4,W-4,H-TRAY+1,18,vert(TRAY,H,'#8a5a3a','#4e2c1c'));rr(2,TRAY-4,W-4,5,2.5,'#ffffff33');
  const n=L.items.length,w=380/n;for(let i=0;i<n;i++){const x=10+w*(i+.5);rr(x-w/2+3,TRAY+5,w-6,H-TRAY-13,14,'#00000045');rr(x-w/2+3,TRAY+3,w-6,H-TRAY-14,14,vert(TRAY,H,'#fffaf0','#f3dcb4'));ell(x,TY+24,w*.3,6,'#5a2a1022');txt(NAME[L.items[i]],x,H-27,n>3?15:17,'#3a2230','center',700)}
  /* vignette */
  const v=ctx.createRadialGradient(200,300,220,200,300,440);v.addColorStop(0,'rgba(20,4,14,0)');v.addColorStop(1,'rgba(20,4,14,.42)');ctx.fillStyle=v;ctx.fillRect(-10,-10,W+20,TRAY);
}
function ensureCache(){const key=lv+'|'+cv.width+'|'+cv.height;if(key===cacheKey)return;ctx.save();ctx.setTransform(cv._k,0,0,cv._k,0,0);staticScene();ctx.restore();cache.width=cv.width;cache.height=cv.height;cache.getContext('2d').drawImage(cv,0,0);cacheKey=key}
function liveScene(){
  windowLive(FR[lv]);
  garlandPts.forEach(([x,y],i)=>{const on=.5+.5*Math.sin(clock*3+i*2),c=['#ffd36b','#ff7b7b','#7be0ff'][i%3];ctx.globalAlpha=on*.28;circ(x,y,10,c);ctx.globalAlpha=1;circ(x,y,4.4,c);circ(x-1.3,y-1.5,1.3,'#ffffffcc')});
  if(lv===1){const s=Math.sin(clock*2)*9;line(304,236,304+s,268,'#ffffffaa',1.5);circ(304+s,271,6.5,'#d8477f');circ(302+s,269,2,'#ffb1cf')}
  if(lv===2){treePts.forEach(([x,y],i)=>{const on=.5+.5*Math.sin(clock*2.5+i*1.7),c=['#ffe08a','#ff8a8a','#8be4ff'][i%3];ctx.globalAlpha=on*.3;circ(x,y,9,c);ctx.globalAlpha=.6+on*.4;circ(x,y,2.8,c)});ctx.globalAlpha=.35+.15*Math.sin(clock*3);circ(302,164,24,'#ffe08a');ctx.globalAlpha=1;star(302,164,2,'#d99a20');star(302,162.5,1.8,'#ffdf70')}
}
function pot(){
  const x=316,y=456,f=clamp(overS/8,0,1),b=Math.sin(clock*5)*1.5,held=[...drags.values()].some(d=>d.k==='pridavek')||sel==='pridavek',call=slots.some(g=>g&&g.extra&&g.st==='wait');
  const wob=call?Math.sin(clock*14)*.012:0;
  ell(x,y+46,62,9,'#00000038');
  if(overS>.05){const u=clamp(overS,0,1);ell(x-6,y+48,(50+f*46)*u,8+f*8,'#c67d1f');ell(x-10,y+46,(44+f*42)*u,6+f*7,'#eeb04c');ell(x-26-f*14,y+45,(14+f*10)*u,2.4,'#ffdc94');if(overS>3)circ(x-70,y+44,6.5,ball(x-70,y+44,6.5,'#fff','#e8d3ac'));if(overS>5)circ(x-54,y+49,4.6,'#e2703a')}
  if(call||held){ctx.globalAlpha=.55+.3*Math.sin(clock*6);glow(x,y-4,84,'rgba(255,220,120,.9)');ctx.globalAlpha=1}
  ctx.save();ctx.translate(x,y+44);ctx.rotate(wob);ctx.translate(-x,-y-44);
  for(const s of[-1,1])rr(x+s*54-9,y-16,18,12,5,null,'#9aa0b4',5);
  path(horiz(x-50,x+50,'#7d8398','#f4f6fb','#b9bece','#5f667c'),c=>{c.moveTo(x-50,y-28);c.lineTo(x-47,y+34);c.quadraticCurveTo(x,y+54,x+47,y+34);c.lineTo(x+50,y-28);c.closePath()});
  ell(x,y-28,52,13,'#dfe3ee');ell(x,y-28,48,10.5,'#7a4a18');ell(x,y-29-f*3,46+f*4,10+f*6+b*.4,'#e09a30');ell(x-6,y-32-f*4,31,5+f*2.4,'#f7c765');
  const n=4+Math.min(over,7);for(let i=0;i<n;i++){const a=i*2.4,r=10+(i*11%30),px=x+Math.cos(a)*r,py=y-32-f*9+Math.sin(a)*4+Math.sin(clock*4+i)*2,q=i%3?7:4.6;circ(px,py,q,i%3?ball(px,py,q,'#fff','#e8d3ac'):'#e2703a')}
  for(let i=0;i<8;i++){const u=clamp(overS-i*.8,0,1);if(!u)continue;const dx=x-43+(i*37%87),e=Math.min(y+42,y-20+(14+((i*29)%30)+f*26)*u+Math.sin(clock*2+i)*2);path(null,c=>{c.moveTo(dx,y-21);c.lineTo(dx,e)},'#e09a30',10);circ(dx,e,6.4,'#eeb04c');line(dx-2,y-18,dx-2,e-2,'#ffdc94aa',2)}
  steam(x-12,y-48,26);
  rr(x-41,y-1,82,26,13,'#35121de6','#f6c15b',1.5);txt('Přídavek',x,y+13,15,'#ffe9b8','center',700);ctx.restore();
  if(!held)item('pridavek',x+26,y-50+b-f*3,1.05);
}
function bubble(g){
  const x=X[g.i],w=122,y=88,h=106,inn=clamp((g.t-.3)/.24,0,1),s=g.st==='in'?eOut(inn)*(inn>0):g.st==='wait'?1:1-clamp((g.t-1.35)/.18,0,1);if(s<=0)return;
  const low=g.st==='wait'&&g.p<.28,talk=g.st==='happy'||g.st==='angry';
  ctx.save();ctx.translate(x,y+h);ctx.scale(s,s);if(low||g.shakeT>0)ctx.translate(Math.sin(clock*38)*2,0);ctx.translate(-x,-y-h);
  rr(x-w/2+1,y+5,w,h,20,'#1a081033');const ring=g.st==='happy'?'#5fbf7a':low||g.st==='angry'||g.shakeT>0?'#e2485a':g.hot?'#f6b52e':'#ffffff';
  path('#fffdf6',c=>{c.moveTo(x-12,y+h-1);c.lineTo(x,y+h+14);c.lineTo(x+12,y+h-1)},ring,4);rr(x-w/2,y,w,h,20,vert(y,y+h,'#ffffff','#fdf1dc'),ring,4);path('#fdf1dc',c=>{c.moveTo(x-9,y+h-4);c.lineTo(x,y+h+9);c.lineTo(x+9,y+h-4);c.closePath()});
  if(talk||g.msgT>0)wrap(g.msg,x,talk?y+h/2:y+42,w-16,16,'#3a2230',1.2,700);
  else if(g.extra){const j=1.05+Math.sin(clock*5)*.05;item('pridavek',x-3,y+37,j);txt('+ přídavek',x,y+72,15,'#8a2f35','center',700)}
  else{const n=g.all.length;g.all.forEach((k,i)=>{const ix=x+(i-(n-1)/2)*(n>2?38:56),done=!g.want.includes(k);ctx.globalAlpha=done?.28:1;item(k,ix,y+44+Math.sin(clock*2.4+i+g.seed)*1.6,(n>2?.72:n>1?1:1.5)*(g.oldT>0?1+Math.sin(g.oldT*12)*.14:1));ctx.globalAlpha=1;if(done)path(null,c=>{c.moveTo(ix-11,y+43);c.lineTo(ix-2,y+53);c.lineTo(ix+14,y+32)},'#2f9e5a',6.5)})}
  if(!talk){const c=g.p>.55?'#4fb872':g.p>.28?'#f0a830':'#e2485a';bar(x-48,y+h-21,96,11,g.p,c,'#35121d26');if(g.p>.1)rr(x-44,y+h-19,Math.max(2,96*g.p-9),3,1.5,'#ffffff77')}
  ctx.restore();
}
function hand(k0,x0,y0,x1,y1){const t=(clock%2.2)/2.2,k=clamp((t-.15)/.6,0,1),e=k*k*(3-2*k),px=mix(x0,x1,e),py=mix(y0,y1,e);ctx.globalAlpha=(t>.85?(1-t)/.15:1)*.45;circ(px,py,15+Math.sin(t*20)*2,'#fff');ctx.globalAlpha=(t>.85?(1-t)/.15:1)*.8;if(t>.12)item(k0,px,py-14,1.2);ctx.globalAlpha=t>.85?(1-t)/.15:1;emo('👆',px+3,py+24,42);ctx.globalAlpha=1}
const guestAt=(x,y)=>y>58&&y<404&&x>-20&&x<W+20?slots[clamp(Math.floor(x/(W/3)),0,2)]:null;
const dropAt=(x,y)=>guestAt(x,y)||(y>58&&y<TRAY-20?guestAt(x,y-44):null);
const itemAt=(x,y)=>{if(lv===2&&x>246&&y>388&&y<TRAY-6)return'pridavek';if(y>=TRAY-6)return L.items[clamp(Math.floor((x-10)/(380/L.items.length)),0,L.items.length-1)];return null};

GAMES.mama={
 icon:'🍲',to:'Pro mámu',title:'Ordinace a plný hrnec',
 intro:'V ordinaci čekárna, doma hladové kočky a na plotně hrnec pro celou vesnici. Kdo to všechno zvládne? No přece ty, mami.',
 theme:['#35121d','#54222f','#f6c15b'],loseIcon:'🫖',
 levels:[
  {name:'Ordinace',icon:'🩺',hint:'Přetáhni pacientovi to, co má v bublině. Nebo ťukni na věc a pak na pacienta. Ošetři jich 8. Až 4 můžou odejít s nepořízenou, pátý už ne.'},
  {name:'Kočky',icon:'🐈',hint:'Obsluž 10 koček. Nemají trpělivost a občas si to rozmyslí, tak sleduj bublinu. Ťuknutím je pohladíš a chvilku počkají.'},
  {name:'Štědrý večer',icon:'🎄',hint:'Rodina, kočky i zatoulaný pacient. Každému dej, co chce, a potom ještě přídavek z hrnce. I když tvrdí, že už nemůže. Nakrm 8 hostů.'}],
 winTitle:'Všichni jsou najedení!',
 win:'Mami, děkujeme, že se staráš o všechny: o pacienty, o kočky i o nás. A že od tebe nikdo nikdy neodešel hladový. Teď je řada na tobě. Hrnec nech hrncem, kočky někdo pohlídá a ty si pojď odpočinout někam, kde místo čekárny uvidíš hory.',
 init(n){lv=n;L=LV[n];slots=[null,null,null];served=0;left=0;spawnT=.4;drags=new Map();sel=null;flies=[];floats=[];souls=[];endT=0;lastP=null;over=overS=0;taught=n>0;taughtMore=false;hudPop=heartPop=0;
  bag=['f','c','f','p','f','c','f','c'];mum={s:MUM[n].start,t:5,age:0,hop:1,worry:0};
  snow=Array.from({length:20},()=>({x:Math.random(),y:Math.random(),v:rnd(.05,.13),r:rnd(1,2.3),p:rnd(0,6)}))},
 update(dt){clock+=dt;
  mum.t-=dt;mum.age+=dt;mum.hop=Math.max(0,mum.hop-dt*2.4);mum.worry=Math.max(0,mum.worry-dt);hudPop=Math.max(0,hudPop-dt*3);heartPop=Math.max(0,heartPop-dt*2);overS+=(over-overS)*Math.min(1,dt*2.5);
  for(const f of flies)f.t+=dt/.28;flies=flies.filter(f=>f.t<1);
  for(const s of souls){s.t+=dt/.75;if(s.t>=1)hudPop=1}souls=souls.filter(s=>s.t<1);
  for(const f of floats){f.t-=dt;f.y-=6*dt}floats=floats.filter(f=>f.t>0);
  if(endT>0){endT-=dt;if(endT<=0){for(let i=0;i<5;i++)burst(rnd(40,360),rnd(120,360),pick(['#ff7b7b','#7be0ff','#ffd36b','#8fe08a']),18);clearLevel(['Čekárna je prázdná. A doma už někdo mňouká…','Kočky jsou spokojené. Aspoň na deset minut.','Nikdo se nemůže hnout. Přesně podle plánu!'][lv]);return}}
  for(let i=0;i<3;i++){const g=slots[i];if(!g)continue;g.t+=dt;g.sq=Math.max(0,g.sq-dt*1.8);g.fatS+=(g.fat-g.fatS)*Math.min(1,dt*6);g.shakeT=Math.max(0,g.shakeT-dt);g.oldT=Math.max(0,g.oldT-dt);if(g.msgT>0)g.msgT-=dt;
   if(g.st==='in'&&g.t>.55){g.st='wait';g.t=0}
   else if(g.st==='wait'&&endT<=0){const p0=g.p;g.p-=dt/g.dur;
    if(p0>=.28&&g.p<.28){if(g.kind==='c')meow(520);else{beep(300,.12,'sine',.1);beep(260,.14,'sine',.1,.12)}}
    if(g.p<g.flip){g.flip=-1;g.old=g.want[0];g.oldT=1;g.want=[pick(L.items.filter(k=>k!==g.old))];g.all=[...g.want];g.p=Math.min(1,g.p+.3);float(pick(SAY.cMind),X[i],76,'#ffe08a');burst(X[i],135,'#f6c15b',10);say(pick(MUM[1].mind));meow(900)}
    if(g.p<=0){g.st='angry';g.t=0;left++;heartPop=1;g.msg=pick(g.kind==='c'?SAY.cGo:g.kind==='p'?SAY.pGo:['Snad příště…','Doma mám salám.']);say(pick(MUM[lv].go));mum.worry=2;bad();
     if(left>=5){lose(['Čekárna to dneska vzdala. Uvař si čaj a zkus to znovu.','Kočky odešly k sousedům. Vrátí se, vždycky se vrátí.','Hosté utekli před přídavkem. Hrnec ale čeká.'][lv]);return}}}
   else if((g.st==='happy'||g.st==='angry')&&g.t>1.8)slots[i]=null}
  spawnT-=dt;const act=slots.filter(g=>g&&g.st!=='happy'&&g.st!=='angry').length;
  if(spawnT<=0&&act<L.max(served)&&served+act<L.goal){const e=[0,1,2].filter(i=>!slots[i]);if(e.length){spawn(!taught&&e.includes(1)?1:pick(e));spawnT=rnd(.9,1.7)}}},
 down(x,y,id){
  const k=itemAt(x,y);
  if(k){for(const[q,d]of drags)if(d.k===k)drags.delete(q);if(drags.size<2){const s=src(k);drags.set(id,{k,x,y,x0:x,y0:y,ox:s[0],oy:s[1],moved:false,was:sel===k});sel=null;beep(500,.05,'sine',.08)}return}
  const g=guestAt(x,y);
  if(g&&sel){const s=src(sel),q=sel;sel=null;give(g,q,s[0],s[1])}
  else if(g&&g.st==='wait'){g.sq=.7;if(g.kind==='c'){beep(95,.18,'sawtooth',.05);beep(105,.18,'sawtooth',.05,.16);if(g.pet<2){g.pet++;g.p=Math.min(1,g.p+.08);burst(X[g.i],280,'#ff9db5',8)}}else beep(360,.05)}},
 move(x,y,id){const d=drags.get(id);if(!d)return;d.x=x;d.y=y;if(dist(x,y,d.x0,d.y0)>12)d.moved=true},
 up(x,y,id){const d=drags.get(id);if(!d)return;drags.delete(id);if(dist(x,y,d.x0,d.y0)>12)d.moved=true;
  if(!d.moved){sel=d.was?null:d.k;if(sel)beep(620,.06,'sine',.09);return}
  if(!give(dropAt(x,y),d.k,d.x,d.y-44)){beep(260,.06,'sine',.07);flies.push({k:d.k,x0:d.x,y0:d.y-44,x1:d.ox,y1:d.oy,t:0,s:.1})}},
 draw(){
  const now=performance.now();if(state==='wait'){clock+=Math.min(.05,(now-wall0)/1000)}wall0=now;
  ensureCache();if(shakeT)ctx.drawImage(cache,-8,-8,W+16,H+16);ctx.drawImage(cache,0,0,W,H);liveScene();
  const hot=new Set();for(const d of drags.values())if(d.moved){const g=dropAt(d.x,d.y);if(g)hot.add(g)}
  for(const g of slots)if(g){g.hot=hot.has(g)||!!sel;const end=g.st==='happy'||g.st==='angry',inn=g.st==='in'?eOut(clamp(g.t/.5,0,1)):1,out=end?clamp((g.t-1.35)/.45,0,1):0;
   const hop=g.st==='happy'&&g.t<1.1?Math.abs(Math.sin(g.t*8))*9*(1-g.t/1.1):0,y=BASE+175*(1-inn)+175*out*out-hop,x=X[g.i]+(g.st==='angry'?Math.sin(clock*30)*2*(1-out):0)+(g.shakeT>0?Math.sin(clock*40)*4:0);g.dy=y;
   if(hot.has(g))glow(x,BASE-80,84,'rgba(255,232,150,.85)');
   const mood=g.st==='angry'?1:g.extra?.12:clamp(1-g.p,0,1);(g.kind==='c'?cat:person)(g.look,g,x,y,mood,g.st==='happy')}
  /* the counter and tray in front of the guests come from the same cached picture */
  const k=cache.height/H,cy=BASE-5;ctx.drawImage(cache,0,cy*k,cache.width,cache.height-cy*k,0,cy,W,H-cy);
  for(const g of slots)if(g&&g.kind==='c'&&g.dy<BASE+14)paws(g,X[g.i],g.dy);
  mama(58,458);
  if(lv===2)pot();
  if(mum.t>0){const a=Math.min(1,mum.t*4),q=eOut(clamp(mum.age/.22,0,1)),w=lv===2?130:272,x=112,y=lv===2?408:416,h=lv===2?90:72;ctx.save();ctx.globalAlpha=a;ctx.translate(x,450);ctx.scale(q,q);ctx.translate(-x,-450);rr(x+1,y+4,w,h,16,'#1a081033');path('#fffdf6',c=>{c.moveTo(x+3,438);c.lineTo(x-14,449);c.lineTo(x+3,458);c.closePath()});rr(x,y,w,h,16,'#fffdf6');wrap(mum.s,x+w/2,y+h/2,w-18,lv===2?16:18,'#3a2230',1.2,600);ctx.restore()}
  /* tray items */
  const n=L.items.length,w=380/n;
  L.items.forEach((k,i)=>{const x=10+w*(i+.5),on=sel===k,held=[...drags.values()].some(d=>d.k===k);if(on){rr(x-w/2+3,TRAY+3,w-6,H-TRAY-14,14,'#f6c15b66','#f08a2e',4)}
   ctx.globalAlpha=held?.25:1;item(k,x,TY-(on?7+Math.sin(clock*7)*3:0),n>3?1.15:1.42,on?Math.sin(clock*7)*.06:0);ctx.globalAlpha=1});
  for(const g of slots)if(g)bubble(g);
  for(const f of flies){const e=f.t*(2-f.t);item(f.k,mix(f.x0,f.x1,e),mix(f.y0,f.y1,e)-Math.sin(e*Math.PI)*36,1.5*(1-e*f.s),e*(f.s>.3?1.2:0))}
  for(const f of floats){ctx.globalAlpha=clamp(f.t*2.5,0,1);const fx=clamp(f.x,74,326);rr(fx-68,f.y-14,136,28,14,'#35121de6');txt(f.s,fx,f.y+1,16,f.col,'center',700);ctx.globalAlpha=1}
  /* hud */
  rr(8,8,190,36,18,'#35121dd8','#ffffff22',1.5);ctx.save();ctx.translate(28,26);ctx.scale(1+hudPop*.3,1+hudPop*.3);heart(0,1,1.15,'#ff7b8f');ctx.restore();bar(45,20,78,12,served/L.goal,'#f6c15b','#ffffff2a');txt(`${served} / ${L.goal}`,160,27,17+hudPop*3,'#fff8e7','center',700);
  rr(256,8,136,36,18,'#35121dd8','#ffffff22',1.5);for(let i=0;i<5;i++){const ok=i<5-left,p=i===5-left?heartPop:0;if(ok)emo('😊',277+i*23.5,26,18);else emo('😾',277+i*23.5,26,18+p*12,p*.5,.45+p*.5)}
  for(const s of souls){const t=clamp(s.t,0,1),e=t*t*(3-2*t);heart(mix(s.x,28,e)+Math.sin(t*Math.PI)*40,mix(s.y,26,e),1.3-t*.4,'#ff7b8f',s.t<0?0:1)}
  if(state==='play'&&!drags.size){
   if(!taught){const g=slots.find(g=>g&&g.st==='wait');if(g)hand(g.want[0],slotX(g.want[0]),TY,X[g.i],300)}
   if(lv===2&&!taughtMore){const g=slots.find(g=>g&&g.extra&&g.st==='wait'&&g.msgT<=0);if(g)hand('pridavek',316,430,X[g.i],300)}}
  for(const d of drags.values()){if(d.moved){ell(d.x,d.y+4,20,6,'#00000030');item(d.k,d.x,d.y-44,1.75,Math.sin(clock*6)*.08)}else item(d.k,d.ox,d.oy-8,1.6)}
 },
};
})();
