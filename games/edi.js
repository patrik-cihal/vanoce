(()=>{ const ID='edi',ME=1,HER=false;
/* ===== SPOLEČNÉ JÁDRO: musí být shodné v segra.js i edi.js, jinak si telefony vygenerují jiné hádanky =====
   No network: a room code seeds one generator on both phones. Puzzles depend ONLY on (room, level, attempt symbol),
   never on Math.random, G.ease or time. Ease may change tolerances only. */
const INK='#fff8e7',GOLD='#ffd166',DARK='#1c1405',RED='#ff5a4d',MINT='#8dffb4';
const SYM=['hvězda','měsíc','srdce','kapka','zvonek','strom','ryba','houba'];
const COLS=[['červená','#ff5d5d'],['modrá','#4da3ff'],['žlutá','#ffd84d'],['zelená','#4fd07a'],['fialová','#b98aff']];
const TON=[['růžový','#ff8fa8'],['modrý','#5b9dff'],['zelený','#7ed957']];
const FOOD=['🥕','🧄','🧅','🍋','🌶️','🧀','🥚','🍄','🍅','🥔'];
const NAMES=['Bořivoj','Kazimír','Oldřich','Vendelín','Hugo','Alois','Ctirad','Dalimil','Evžen','Ferdinand','Gustav','Hynek','Ignác','Jáchym','Kryštof','Lubor','Metoděj','Norbert','Otakar','Prokop','Radim','Svatopluk','Tadeáš','Zikmund'];
const LV=[
 {food:'toust',st:['mix','xray','shock','code'],mix:{n:2,atlas:6,bands:3},xray:{pts:6,len:5,lab:1,flip:0},shock:{n:2,need:2,gap:3.3,dec:0},drain:.36},
 {food:'vejce',st:['beat','mix','shock','code'],mix:{n:3,atlas:9,bands:4},beat:{len:5},shock:{n:3,need:2,gap:2.8,dec:1},drain:.34},
 {food:'svíčková',st:['xray','beat','mix','shock','code'],mix:{n:4,atlas:12,bands:5},xray:{pts:8,len:7,lab:0,flip:1},beat:{len:7},shock:{n:4,need:3,gap:2.15,dec:2},drain:.28}];
/* --- seeded generator --- */
const mul8=(a,b)=>{let r=0;for(let i=0;i<3;i++)if(b>>i&1)r^=a<<i;for(let i=4;i>2;i--)if(r>>i&1)r^=11<<(i-3);return r};
const check=d=>d.slice(0,4).reduce((s,v,i)=>s^mul8(v,i+2),0);   /* catches any one wrong symbol and any swapped pair */
const rng=(...k)=>{let h=2166136261;for(const v of k){h=Math.imul(h^(v+17),16777619);h^=h>>>13}return()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
function puzzle(code,lv,v){
 const seed=code[0]*512+code[1]*64+code[2]*8+code[3],c=LV[lv],P={name:NAMES[Math.floor(rng(seed,lv,v,99)()*NAMES.length)]};
 const kit=n=>{const r=rng(seed,lv,v,n),I=(a,b)=>a+Math.floor(r()*(b-a+1)),sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=I(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};return{r,I,sh}};
 const seq=n=>[...Array(n).keys()];
 if(c.mix){const{I,sh}=kit(1),q=c.mix,at=sh(seq(12)).slice(0,q.atlas);P.mix={atlas:at.map(g=>({g,ml:I(5,17)*5})),pick:sh(seq(q.atlas)).slice(0,q.n),bands:seq(q.bands).map(()=>I(0,4))}}
 if(c.xray){const{r,I,sh}=kit(2),q=c.xray,cells=sh(seq(12)).slice(0,q.pts),lab=sh(seq(10));
  P.xray={pts:cells.map((k,i)=>({u:(k%3+.5)/3+(r()-.5)*.14,v:(Math.floor(k/3)+.5)/4+(r()-.5)*.09,f:lab[i]})),st:seq(5).map(i=>({t:43+11*i+I(0,4),ord:sh(seq(q.pts)).slice(0,q.len)})),ok:I(0,4)}}
 if(c.beat){const{I,sh}=kit(3),n=c.beat.len,all=sh(seq(1<<n).filter(x=>{let s=0;for(let i=0;i<n;i++)s+=x>>i&1;return s>=2&&s<=n-2}));
  P.beat={let:sh('ABCDEFGHJ'.split('')),pat:all.slice(0,9).map(x=>seq(n).map(i=>x>>i&1)),ton:I(0,2),dr:I(1,3)}}
 {const{r,sh}=kit(4),q=c.shock;let w;do w=sh([...Array(q.n).fill(0),...Array(q.n).fill(1)]);while(w.some((x,i)=>i>1&&x===w[i-1]&&x===w[i-2]));
  let l=w.map(who=>({who,dec:0}));for(let i=0;i<q.dec;i++)for(const who of[0,1])l.splice(1+Math.floor(r()*l.length),0,{who,dec:1});
  let t=2.6;for(const e of l){e.t=t;t+=(e.dec?.8:1)*q.gap+r()*.9}P.shock={ev:l,end:t}}
 {const{I}=kit(5);const a=[I(0,7),I(0,7),I(0,7)],b=[I(0,7),I(0,7),I(0,7)];if(a.join()===b.join())b[0]=(b[0]+1)%8;P.code=[a,b]}
 return P}
/* --- state --- */
let o=null,R=null,ptr=new Map(),hits=[];
const RK='vanoce26-'+ID+'-sal',saveR=()=>{try{localStorage.setItem(RK,JSON.stringify(R))}catch(e){}};
function loadR(){try{R=JSON.parse(localStorage.getItem(RK))}catch(e){R=null}if(!R||!Array.isArray(R.code)||R.code.length!==5||check(R.code)!==R.code[4])R=null}
const E=x=>1-Math.pow(1-clamp(x,0,1),3),back=x=>{x=clamp(x,0,1)-1;return 1+2.7*x*x*x+1.7*x*x};
const say=(s,t=3.4)=>{o.msg=s;o.msgT=t;o.msgA=0};
const pop=(s,x,y,col=INK)=>o.pops.push({s,x:clamp(x,70,330),y,t:.95,col});
const ring=(x,y,r,col,v=140)=>o.rings.push({x,y,r,v,col,t:.45});
const hurt=v=>{o.life=clamp(o.life-v*o.soft,0,100);o.hurtT=.3};
const oops=(v,s,x,y)=>{hurt(v);bad();pop(s,x,y,'#ffb3a8')};
const maxLv=()=>S.won?2:G.lv;
function fresh(lv){o={lv,scr:'brief',time:0,scrT:0,life:100,ghost:100,ease:G.ease,soft:1-.12*G.ease,pops:[],rings:[],hurtT:0,flash:0,hit:9,msg:'',msgT:0,msgA:0,press:null,menu:false,M:[],cur:0,top:0,next:0,v:null,inp:[],shk:0,happy:0}}
function toBrief(lv,adv){const run=R.run&&R.run.lv===lv&&!adv?R.run:null;fresh(lv);if(HER){if(adv){R.v=(R.v+1)%8;R.run=null;saveR()}o.v=run?run.v:R.v}else{if(adv){R.run=null;saveR()}o.v=run?run.v:null}o.run=run;if(o.v!=null)o.P=puzzle(R.code,lv,o.v)}
function begin(top,life){hits=[];o.P=puzzle(R.code,o.lv,o.v);o.kinds=LV[o.lv].st;o.M=o.kinds.map(k=>MOD[k].init(o.P[k],LV[o.lv][k]));o.scr='play';o.scrT=0;o.top=o.cur=top;o.life=o.ghost=life;R.run={lv:o.lv,v:o.v,top,life};saveR();say(OPEN[o.lv],4);beep(440,.1);beep(660,.12,'triangle',.12,.1);beep(880,.16,'triangle',.12,.2)}
function advance(){o.top=Math.max(o.top,o.cur+1);o.cur++;o.scrT=0;o.next=0;R.run.top=o.top;R.run.life=Math.max(40,o.life);saveR();ptr.clear();hits=[];beep(520,.08);beep(780,.12,'triangle',.12,.08)}
function doneStage(){const m=o.M[o.cur];if(m.done)return;m.done=true;o.life=Math.min(100,o.life+10);good();say(pick(DONE[o.kinds[o.cur]]));for(let i=0;i<4;i++)burst(rnd(90,310),rnd(200,400),pick([GOLD,MINT,'#ff8f8f']),12);if(HER&&o.cur===o.top)o.next=1.6}
function finish(){R.last=o.P.code[ME];R.run=null;const k=o.lv;if(HER)R.v=(R.v+1)%8;saveR();o.happy=1;if(k===G.lv)clearLevel(CLEAR[k]);else{good();toBrief(G.lv);say('Hotovo! Teď zase spolu dál.',4)}}

/* --- drawing helpers --- */
const poly=(pts,col)=>{ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=col;ctx.fill()};
const ell=(x,y,a,b,col,st,lw=2,rot=0)=>{ctx.beginPath();ctx.ellipse(x,y,a,b,rot,0,7);if(col){ctx.fillStyle=col;ctx.fill()}if(st){ctx.strokeStyle=st;ctx.lineWidth=lw;ctx.stroke()}};
const lg=(x0,y0,x1,y1,...c)=>{const g=ctx.createLinearGradient(x0,y0,x1,y1);c.forEach((k,i)=>g.addColorStop(i/(c.length-1),k));return g};
const rg=(x,y,r,...c)=>{const g=ctx.createRadialGradient(x-r*.3,y-r*.35,r*.05,x,y,r);c.forEach((k,i)=>g.addColorStop(i/(c.length-1),k));return g};
const arc=(x,y,r,f,col,lw)=>{if(f<=0)return;ctx.beginPath();ctx.arc(x,y,r,-Math.PI/2,-Math.PI/2+Math.min(1,f)*Math.PI*2);ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineCap='round';ctx.stroke()};
const at=(x,y,s,fn,r=0)=>{ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.scale(s,s);fn();ctx.restore()};
const fit=(s,x,y,mw,size,col,w=700)=>{ctx.font=`${w} ${size}px "Avenir Next","Segoe UI",Roboto,sans-serif`;const m=ctx.measureText(s).width;txt(s,x,y,m>mw?size*mw/m:size,col,'center',w)};
/* Static art is painted once on the cleared main canvas at the start of a frame, copied offscreen, then only blitted. */
let SP={},spK=0;
function bake(name,x,y,w,h,fn){const k=cv._k;ctx.save();ctx.setTransform(k,0,0,k,0,0);ctx.clearRect(0,0,W,H);fn();ctx.setTransform(1,0,0,1,0,0);
 const c=document.createElement('canvas'),px=Math.floor(x*k),py=Math.floor(y*k);c.width=Math.ceil(w*k);c.height=Math.ceil(h*k);c.getContext('2d').drawImage(cv,-px,-py);ctx.clearRect(0,0,cv.width,cv.height);ctx.restore();SP[name]={c,x:px/k,y:py/k,w:c.width/k,h:c.height/k}}
const spr=n=>{const s=SP[n];ctx.drawImage(s.c,s.x,s.y,s.w,s.h)};
function heart(x,y,s,col){at(x,y,s,()=>{ctx.beginPath();ctx.moveTo(0,.9);ctx.bezierCurveTo(-1.5,-.1,-.95,-1.15,0,-.4);ctx.bezierCurveTo(.95,-1.15,1.5,-.1,0,.9);ctx.closePath();ctx.fillStyle=col;ctx.fill()})}
function needle(x,y,s,rot){at(x,y,s,()=>{poly([[0,0],[-2.6,-13],[-2.6,-40],[2.6,-40],[2.6,-13]],lg(-3,0,3,0,'#8fa3ad','#ffffff','#9db0ba'));ell(0,-41,4.2,6.5,null,'#dfe9ee',2.4)},rot)}
const bolt=(x,y,s,col)=>at(x,y,s,()=>poly([[5,-24],[-17,5],[-3,5],[-7,24],[15,-6],[1,-6]],col));
const flask=(x,y,s,col,liq)=>at(x,y,s,()=>{poly([[-4,-14],[4,-14],[4,-4],[13,12],[-13,12],[-4,-4]],'#ffffff44');poly([[-7,2],[7,2],[13,12],[-13,12]],liq);ctx.beginPath();ctx.moveTo(-4,-14);ctx.lineTo(-4,-4);ctx.lineTo(-13,12);ctx.lineTo(13,12);ctx.lineTo(4,-4);ctx.lineTo(4,-14);ctx.strokeStyle=col;ctx.lineWidth=2.4;ctx.lineJoin='round';ctx.stroke();line(-7,-14,7,-14,col,3)});
/* room symbols, r ~ 20 */
function sym(i,x,y,s=1){at(x,y,s,()=>{ctx.lineJoin='round';
 if(i===0){const p=[];for(let k=0;k<10;k++){const a=k*Math.PI/5-Math.PI/2,r=k%2?9:21;p.push([Math.cos(a)*r,Math.sin(a)*r+1])}poly(p,'#ffd14a');ell(-4,-3,3,2,'#fff6c9')}
 else if(i===1){ctx.beginPath();ctx.arc(0,0,19,.6,5.2);ctx.bezierCurveTo(-7,-10,-7,8,15.7,10.7);ctx.closePath();ctx.fillStyle='#cfe0ff';ctx.fill();circ(-9,4,2.4,'#a9c0ee');circ(-10,-6,1.6,'#a9c0ee')}
 else if(i===2){heart(0,1,18,'#ff5f6d');ell(-8,-6,4,3,'#ffc2c8',null,0,-.6)}
 else if(i===3){ctx.beginPath();ctx.moveTo(0,-21);ctx.bezierCurveTo(6,-8,14,-2,14,7);ctx.arc(0,7,14,0,Math.PI);ctx.bezierCurveTo(-14,-2,-6,-8,0,-21);ctx.fillStyle='#4db4ff';ctx.fill();ell(-5,8,3,5,'#d3eeff')}
 else if(i===4){circ(0,16,5,'#c97a1d');ctx.beginPath();ctx.moveTo(-17,13);ctx.bezierCurveTo(-10,6,-13,-15,0,-16);ctx.bezierCurveTo(13,-15,10,6,17,13);ctx.closePath();ctx.fillStyle='#ffb52e';ctx.fill();circ(0,-18,3.4,'#ffb52e');line(-5,-7,-7,5,'#fff0bd',3)}
 else if(i===5){rr(-3,11,6,10,1,'#8a5a33');for(const[y,w]of[[13,17],[3,14],[-7,10]])poly([[-w,y],[w,y],[0,y-15]],'#3fc17a');circ(-6,9,2,'#ff6b6b');circ(5,0,2,'#ffd14a')}
 else if(i===6){poly([[10,0],[21,-11],[21,11]],'#ff8a3d');ell(-3,0,17,11,'#ff9f4d');circ(-12,-3,2.6,'#fff');circ(-12.5,-3,1.4,'#2b1712');ctx.beginPath();ctx.arc(-2,0,7,-1,1);ctx.strokeStyle='#d96a1f';ctx.lineWidth=2;ctx.stroke()}
 else{rr(-6,0,12,19,5,'#ffe9cf');ctx.beginPath();ctx.arc(0,2,19,Math.PI,0);ctx.quadraticCurveTo(0,8,-19,2);ctx.fillStyle='#e8434f';ctx.fill();for(const[a,b,r]of[[-9,-5,3.4],[2,-10,3.8],[10,-3,2.8]])circ(a,b,r,'#fff')}})}
const plate=(x,y,w,h,r=16,a='#ffffff16',b='#ffffff30')=>rr(x,y,w,h,r,a,b,1.5);
function symTile(i,x,y,s=1,on=true){rr(x-27*s,y-24*s,54*s,54*s,13*s,'#0005');rr(x-27*s,y-27*s,54*s,54*s,13*s,on?TILE:'#0006',on?'#ffffff66':'#ffffff44',2);if(i!=null)sym(i,x,y,s)}
/* strange stains for the atlas: drawn strokes on a -2..2 grid */
const GLY=[
 [[[0,0],[1,0],[1,1],[-1,1],[-1,-1],[2,-1]],[],[[0,2]]],
 [[[0,0],[-1,0],[-1,1],[1,1],[1,-1],[-2,-1]],[[-2,2],[2,2]],[]],
 [[[0,2],[0,-2]],[[-1.6,-2],[-1.6,-.3],[1.6,-.3],[1.6,-2]],[]],
 [[[0,2],[0,-2]],[[-1.6,2],[-1.6,.3],[1.6,.3],[1.6,2]],[[1.6,-1.4]]],
 [[[-2,1],[-1,-1],[0,1],[1,-1],[2,1]],[],[[-1,1.7],[1,1.7]]],
 [[[-2,1],[-1,-1],[0,1],[1,-1],[2,1]],[],[[0,-1.6]]],
 [[[.8,.6],[2,2]],[],[],[-.4,-.5,1.3]],
 [[[.6,.5],[1.4,2]],[[-1.2,.6],[-1.9,2]],[],[-.3,-.6,1.2]],
 [[[-1.4,2],[-1.4,-1],[-.6,-2],[.7,-2],[1.4,-1.1],[1.4,0]],[],[[0,.4]]],
 [[[1.4,2],[1.4,-1],[.6,-2],[-.7,-2],[-1.4,-1.1],[-1.4,0]],[[-.4,1],[2,1]],[]],
 [[[-1.7,1.2],[1.7,1.2],[0,-1],[-1.7,1.2]],[[0,-1],[.9,-2]],[]],
 [[[-1.7,.6],[1.7,.6],[0,-1.8],[-1.7,.6]],[[-.8,.6],[-.8,2]],[]].concat([])];
GLY[11].push([[.8,.6],[.8,2]]);
function glyph(i,x,y,s,col,lw=.55){at(x,y,s,()=>{const g=GLY[i];ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineCap=ctx.lineJoin='round';
 const pl=p=>{ctx.beginPath();p.forEach((q,k)=>k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.stroke()};if(g[0].length)pl(g[0]);if(g[1].length)pl(g[1]);
 if(i===11)pl(g[3]);else if(g[3])circ(g[3][0],g[3][1],g[3][2],null,col,lw);for(const d of g[2])circ(d[0],d[1],.42,col)})}

/* --- people --- */
function medic(s,x,y,sc,mood){at(x,y+Math.sin(o.time*1.8+s*2)*1.4,sc,()=>{const c=s?'#4b8fd6':'#e56f7c',d=s?'#2f5f97':'#a03f4d';
 ctx.beginPath();ctx.moveTo(-40,86);ctx.quadraticCurveTo(-40,32,-12,26);ctx.lineTo(12,26);ctx.quadraticCurveTo(40,32,40,86);ctx.closePath();ctx.fillStyle=lg(-38,0,38,0,d,c,d);ctx.fill();
 poly([[-10,26],[10,26],[0,42]],'#f0c3a2');line(-10,26,0,42,'#ffffff66',2);line(10,26,0,42,'#ffffff66',2);rr(12,50,15,13,2,d);line(18,45,18,57,'#ffe27a',2.5);
 ctx.beginPath();ctx.moveTo(-13,28);ctx.bezierCurveTo(-18,60,2,66,-6,72);ctx.strokeStyle='#27343b';ctx.lineWidth=3;ctx.stroke();circ(-6,74,5,'#cfdde3','#7c929c',1.5);
 if(!s){for(const e of[-1,1]){ctx.beginPath();ctx.moveTo(e*20,-12);ctx.bezierCurveTo(e*34,4,e*30,22,e*24,34);ctx.lineTo(e*14,24);ctx.closePath();ctx.fillStyle='#6a4028';ctx.fill()}}
 rr(-7,14,14,16,5,'#dba582');for(const e of[-24,24]){circ(e,2,5.5,'#e8b794');circ(e,2,2.5,'#cf9573')}
 ell(0,0,24,26,rg(0,0,30,'#ffe2ca','#ecb996'));
 const bl=(o.time+s*1.7)%3.6<.12;for(const e of[-9,9]){if(bl||mood==='joy'){ctx.beginPath();ctx.arc(e,-1,4.5,mood==='joy'?Math.PI:0,mood==='joy'?0:Math.PI);ctx.strokeStyle='#3a2a26';ctx.lineWidth=2.2;ctx.stroke()}else{const lx=Math.sin(o.time*.7+s)*1.8;ell(e,-2,5,mood==='low'?6.6:5.4,'#fff');circ(e+lx,-1,2.9,'#33241f');circ(e+lx-1,-2.2,1,'#fff')}
  const k=(e<0?1:-1)*(mood==='low'?2.5:0);line(e-5,-10+k,e+5,-10-k,'#5a4038',2.4)}
 if(mood==='low')ell(22,-10+o.time*16%12,2.6,4,'#9fe0ff');
 ctx.beginPath();ctx.moveTo(-22,6);ctx.quadraticCurveTo(0,1,22,6);ctx.quadraticCurveTo(19,27,0,29);ctx.quadraticCurveTo(-19,27,-22,6);ctx.fillStyle=lg(0,4,0,28,'#effffb','#b4e3db');ctx.fill();for(const q of[12,17,22])line(-13,q,13,q,'#8fcabf88',1.2);
 if(!s){for(const[a,b,r]of[[-16,-36,13],[0,-42,15],[16,-36,13]])circ(a,b,r,rg(a,b,r+2,'#ffffff','#e2ddcc'));rr(-23,-30,46,15,4,lg(-22,0,22,0,'#e9e4d6','#fffef8','#dcd6c5'));rr(-2.5,-29,5,13,1,'#e0434f');rr(-6.5,-25,13,5,1,'#e0434f')}
 else{ctx.beginPath();ctx.moveTo(-26,-7);ctx.bezierCurveTo(-30,-43,30,-43,26,-7);ctx.quadraticCurveTo(0,-18,-26,-7);ctx.fillStyle=lg(0,-38,0,-9,'#8fead4','#2a9582');ctx.fill();for(const[a,b]of[[-13,-19],[1,-26],[14,-19]]){poly([[a-2.7,b-3],[a+2.7,b-3],[a,b+7]],'#ff9640');line(a,b-3,a-2,b-7,'#d8ffb0',1.6);line(a,b-3,a+2,b-7,'#d8ffb0',1.6)}}
 })}

/* --- user interface --- */
function button(x,y,w,h,label,fn,o2={}){const id=label+x+y,p=o.press&&o.press.id===id?3:0,off=o2.off;
 if(!p)rr(x,y+4,w,h-2,14,'#0006');rr(x,y+p,w,h-2,14,off?'#ffffff14':o2.sec?BSEC:lg(0,y,0,y+h,'#ffe39a','#f3b43c'),off?'#ffffff22':o2.sec?'#ffffff55':'#fff3cf',1.5);
 if(o2.draw)o2.draw(x+w/2,y+h/2+p-1);else fit(label,x+w/2,y+h/2+p,w-18,o2.size||18,off?'#ffffff77':o2.sec?INK:DARK,700);
 if(!off)hits.push({x,y,w,h,fn,id})}
const ICON={mix:(x,y,c)=>flask(x,y+1,.95,c,'#7fe0c8'),xray:(x,y,c)=>needle(x-9,y+13,.72,.75),beat:(x,y,c)=>heart(x,y,12,'#ff6b6b'),shock:(x,y,c)=>bolt(x,y,.58,'#ffd84d'),code:(x,y,c)=>{rr(x-9,y-3,18,14,3,c);ctx.beginPath();ctx.arc(x,y-3,6,Math.PI,0);ctx.strokeStyle=c;ctx.lineWidth=3;ctx.stroke();circ(x,y+3,2,'#0008')}};
function header(){
 spr('head');const c=o.life>50?MINT:o.life>25?GOLD:'#ff6464',bx=HER?152:20,bw=HER?184:316;
 txt(LIFE,bx,24,15,INK,'left');txt(Math.ceil(o.life)+'',bx+bw,24,17,c,'right',800);rr(bx,38,bw,14,7,'#0008','#ffffff33',1);rr(bx,38,Math.max(14,bw*o.life/100),14,7,lg(0,38,0,52,'#ffffff',c,c));if(o.ghost>o.life+.5)rr(bx+bw*o.life/100,38,bw*(o.ghost-o.life)/100,14,3,'#ffffffaa');
 if(HER)ecgMini();button(346,9,48,48,'≡',()=>{o.menu=true;o.scrT=0},{sec:1,size:26});
 const n=o.kinds.length,w=Math.min(70,376/n);o.kinds.forEach((k,i)=>{const x=200+(i-(n-1)/2)*w,a=i===o.cur,open=i<=o.top;if(i)line(x-w+25,88,x-25,88,open?'#ffffff88':'#ffffff22',3);
  circ(x,88,a?22:19,a?'#ffffff33':open?'#ffffff1c':'#0005',a?GOLD:open?'#ffffff88':'#ffffff22',a?3:1.5);ctx.save();ctx.globalAlpha=open?1:.3;ICON[k](x,88,INK);ctx.restore();if(o.M[i].done){circ(x+15,74,8,'#2fa866','#fff',1.5);line(x+12,74,x+14,77,'#fff',2);line(x+14,77,x+18.5,71.5,'#fff',2)}
  if(open&&!a)hits.push({x:x-26,y:62,w:52,h:52,id:'t'+i,fn(){if(o.next)return;o.cur=i;ptr.clear();beep(600,.05)}})});
 const m=o.M[o.cur],s=o.msg||MOD[o.kinds[o.cur]].tip(m),j=!!o.msg,z=j?back(o.msgA*5):1;at(200,143,.92+.08*z,()=>{rr(-194,-24,388,50,14,j?INK:'#0009',j?null:'#ffffff30',1.5);wrap(s,0,1,372,15,j?'#2b1a12':INK,1.25)});
}
function banner(a,b,y,col=GOLD,k=1){at(200,y,k,()=>{rr(-160,-28,320,64,18,'#0007');rr(-160,-32,320,64,18,'#160d18f5',col,3);fit(a,0,b?-11:1,300,23,col,800);if(b)fit(b,0,15,300,16,INK,600)})}
function menuDraw(){hits=[];ctx.fillStyle='#050a10d0';ctx.fillRect(-8,-8,W+16,H+16);const z=back(o.scrT*4);at(200,320,.9+.1*z,()=>{rr(-180,-215,360,430,24,G.theme[1],'#ffffff44',2)});
 txt('Pauza',200,145,28,GOLD,'center',800);wrap('Čas teď stojí jen u tebe. '+OTHER1+' na svém telefonu hraje dál.',200,192,310,16,INK);
 button(40,230,320,60,'Zpět do hry',()=>{o.menu=false});button(40,304,320,60,'Nový pokus této operace',()=>toBrief(o.lv,true),{sec:1});button(40,378,320,60,'Nové spárování telefonů',repair,{sec:1});
 wrap('Nový pokus vždycky dávejte oba. Hodí se, když jeden z vás přišel o pacienta nebo jste se rozešli.',200,486,310,15,'#ffffffcc')}
function lvPick(y){const m=maxLv(),nm=['Připálený toust','Volské oko','Svíčková'];button(24,y-26,52,52,'‹',()=>{const l=o.lv-1;toBrief(l)},{sec:1,size:28,off:o.lv<1});button(324,y-26,52,52,'›',()=>{const l=o.lv+1;toBrief(l)},{sec:1,size:28,off:o.lv>=m});txt(`Operace ${o.lv+1} ze 3`,200,y-13,16,GOLD,'center',700);fit(nm[o.lv],200,y+12,230,23,INK,800)}
function symPad(y,fn){for(let i=0;i<8;i++){const x=56+(i%4)*96,yy=y+(i>>2)*84;button(x-42,yy-38,84,78,'s'+i,()=>{beep(500+i*50,.07);fn(i)},{sec:1,draw(a,b){sym(i,a,b-9,.95);txt(SYM[i],a,b+25,15,INK)}})}}

/* --- společný výboj: phones share no clock, so both start it by tapping together --- */
const MOD={};
const YOU=['Edi','parťačka'][ME];
MOD.shock={init:(p,c)=>({p,c,st:'idle',t:0,ok:0,bad:0,ev:p.ev.map(e=>({...e,r:0})),done:false}),
 tip:m=>m.st==='idle'?'Napočítejte nahlas tři, dva, TEĎ a oba naráz ťukněte na elektrodu.':m.st==='run'?'Nahoře hlídáš ty: až se kruh zavře, zavolej TEĎ! Dole ťukni, když volá '+YOU+'.':m.win?'Tvoje výboje sedly. Povedlo se to i na druhém telefonu?':'Nesedlo to. Dejte to oba znovu od začátku.',
 start(m){m.st='run';m.t=0;m.ok=m.bad=0;m.lastOk=-9;for(const e of m.ev)e.r=0;ring(200,520,60,'255,255,255',260);beep(880,.15,'square',.07)},
 upd(m,dt){m.tapT=Math.max(0,(m.tapT||0)-dt);if(m.st!=='run')return;m.t+=dt;const late=.85+.12*o.ease;
  for(const e of m.ev){if(e.who!==ME&&!e.b&&m.t>=e.t){e.b=1;if(!e.dec){beep(1100,.12,'square',.07);ring(200,275,44,'255,209,102')}}
   if(e.who===ME&&!e.dec&&!e.r&&m.t>e.t+late){e.r=2;oops(5,'Propáslo se to',200,450)}}
  if(m.t>m.p.end){m.st='res';for(const e of m.ev)e.b=0;m.win=m.ok>=m.c.need&&m.bad<=1;if(m.win){good();if(!m.done){m.done=true;o.life=Math.min(100,o.life+10)}}else oops(8,'Rytmus se nechytil',200,330)}},
 down(m,x,y){if(y<400)return;if(m.st==='idle')return this.start(m);if(m.st!=='run'||m.t<.7)return;const w=.12*o.ease,e=m.ev.find(e=>e.who===ME&&!e.dec&&!e.r&&m.t>e.t-.5-w&&m.t<e.t+.85+w);m.tapT=.25;
  if(e){e.r=1;m.ok++;o.flash=.25;o.hit=0;shake();beep(90,.3,'sawtooth',.13);beep(1300,.1,'square',.06);burst(200,520,'#fff7c2',26);burst(200,275,GOLD,16);pop('ZÁSAH!',200,440,GOLD);ring(200,520,60,'255,247,194',320)}
  else if(!(m.t-m.lastBad<.5)){m.bad++;m.lastBad=m.t;oops(4,'Teď ne!',200,440)}},
 draw(m){
  SHOCKBG(m);const run=m.st==='run';
  /* watch half */
  const col=ME?'#7fd8ff':'#ff8f8f';circ(200,275,44,'#0a0a1499',INK,4);if(ME)bolt(200,275,1.1,'#ffd84d');else heart(200,274,27*(1+.2*Math.exp(-o.hit*8)),'#ff6b6b');
  if(run){for(const e of m.ev){const d=e.t-m.t;if(e.who===ME||d>1.7||d<-.45)continue;if(d>0){circ(200,275,44+d*42,null,e.dec?'#ff4d4d':GOLD,e.dec?9:7);rr(112,357,176,30,15,'#0d0a16e8',e.dec?'#ff6b6b':GOLD,2);txt(e.dec?'FALEŠNÝ! MLČ!':'připrav se…',200,373,18,e.dec?'#ffb0b0':GOLD,'center',800)}else if(!e.dec)at(200,275,1+(-d)*.6,()=>{rr(-66,-26,132,52,16,GOLD);txt('TEĎ!',0,1,32,DARK,'center',800)})}}
  rr(10,180,92,28,14,'#0d0a16e8',GOLD,1.5);txt('HLÍDÁŠ',56,195,16,GOLD,'center',800);
  /* act half */
  line(20,400,380,400,'#ffffff33',2);rr(10,408,132,28,14,'#0d0a16e8',MINT,1.5);txt('POSLOUCHÁŠ',76,423,16,MINT,'center',800);const pr=m.tapT||0;
  if(m.st!=='res'){circ(200,528,72,'#0007');circ(200,520+(pr>0?5:0),72,rg(200,520,80,'#ffffff','#a9bcc7','#566a76'));circ(200,520+(pr>0?5:0),58,rg(200,520,62,'#e6eef2','#8ea3ae'),'#ffffff88',2);bolt(200,520+(pr>0?5:0),1.5,'#e08b1a');
   if(m.st==='idle'){arc(200,520,82+3*Math.sin(o.time*6),1,'#ffffff66',4);txt('ŤUKNOUT SPOLEČNĚ',200,620,18,GOLD,'center',800)}
   else{const mine=m.ev.filter(e=>e.who===ME&&!e.dec);mine.forEach((e,i)=>{const x=200+(i-(mine.length-1)/2)*34;circ(x,622,11,e.r===1?'#2fa866':e.r===2?'#c0392b':'#0006','#ffffffaa',2)})}}
  else{banner(m.win?'TVOJE VÝBOJE SEDLY!':'ZKUSÍME TO ZNOVU',`zásahy ${m.ok} z ${m.c.n}, falešné ${m.bad}`,440,m.win?MINT:'#ff9a8a',1);
   if(m.win)button(30,492,340,58,'Povedlo se oběma, dál',()=>advance());button(30,m.win?562:500,340,58,'Ještě jednou, oba',()=>{m.st='idle'},{sec:m.win})}}};
MOD.code={init:()=>({in:[],ok:false,done:false}),
 tip:m=>m.ok?'Kód sedí! Počkej, až si '+YOU+' opíše ten tvůj, a teprve pak pokračuj.':'Přečti svůj kód nahlas a opiš ten, který nadiktuje '+YOU+'.',upd(m,dt){m.sh=Math.max(0,(m.sh||0)-dt)},down(){},
 draw(m){CODEBG();plate(20,180,360,104,20,'#0008');txt('TVŮJ KÓD, řekni ho nahlas',200,199,16,GOLD,'center',800);o.P.code[ME].forEach((s,i)=>{const x=200+(i-1)*112;symTile(s,x,240,.95);});
  const nm=o.P.code[ME].map(s=>SYM[s]).join(', ');rr(60,270,280,26,13,INK);txt(nm,200,283.5,16,'#2b1a12','center',700);
  txt(m.ok?'Kód je správně':'Kód z druhého telefonu',200,316,16,INK,'center',700);const sx=m.sh>0?Math.sin(o.time*60)*6:0;for(let i=0;i<3;i++)symTile(m.in[i],200+(i-1)*70+sx,356,.95,m.in[i]!=null);
  if(!m.ok){symPad(436,i=>{m.in.push(i);if(m.in.length===3){if(m.in.join()===o.P.code[1-ME].join()){m.ok=m.done=true;good();burst(200,356,MINT,40)}else{m.sh=.4;bad();pop('Nesedí, zkuste to znovu',200,330,'#ffb3a8');m.in=[]}}});button(20,584,172,50,'Smazat',()=>{m.in.pop()},{sec:1,size:16});button(208,584,172,50,'Znovu výboj',()=>{const k=o.kinds.indexOf('shock');o.M[k].st='idle';o.cur=k},{sec:1,size:16})}
  else{medic(ME,200,460,1.15,'joy');button(30,566,340,62,HER?'Edi má kód, hotovo':'Parťačka má kód, hotovo',finish)}}};

/* --- frame --- */
function update(dt){
 o.time+=dt;o.scrT+=dt;o.hit+=dt;for(const k of['hurtT','flash','shk'])o[k]=Math.max(0,o[k]-dt);o.ghost=o.ghost>o.life?Math.max(o.life,o.ghost-dt*22):o.life;
 if(o.press&&(o.press.t-=dt)<0)o.press=null;o.msgA+=dt;if((o.msgT-=dt)<=0)o.msg='';
 for(const p of o.pops){p.t-=dt;p.y-=dt*20}o.pops=o.pops.filter(p=>p.t>0);for(const p of o.rings){p.t-=dt;p.r+=p.v*dt}o.rings=o.rings.filter(p=>p.t>0);
 if(o.scr!=='play'||o.menu)return;
 const k=o.kinds[o.cur],m=o.M[o.cur];MOD[k].upd(m,dt);if(HER)ecgStep(dt);
 if(k!=='code'&&k!=='shock'&&!m.done)hurt0(LV[o.lv].drain*dt);
 if(o.next&&(o.next-=dt)<=0)advance();
 if(o.life<25&&k!=='code'){o.al=(o.al||0)-dt;if(o.al<0){o.al=1;beep(740,.08,'square',.03)}}
 if(o.life<=0&&k!=='code'){R.run=null;if(HER)R.v=(R.v+1)%8;saveR();beep(440,1.2,'sine',.1);lose(pick(LOST[o.lv])+(HER?' Řekni Edimu, ať si vpravo nahoře v nabídce dá Nový pokus.':' Řekni parťačce, ať si vpravo nahoře v nabídce dá Nový pokus.'))}}
const hurt0=v=>{o.life=clamp(o.life-v*o.soft,0,100)};
function draw(){
 if(spK!==cv._k){SP={};spK=cv._k}SPRITES();hits=[];
 ctx.fillStyle=G.theme[0];ctx.fillRect(-8,-8,W+16,H+16);
 if(o.scr==='pair')PAIR();else if(o.scr==='brief')BRIEF();else{MOD[o.kinds[o.cur]].draw(o.M[o.cur]);header();if(o.life<28){ctx.globalAlpha=.5+.3*Math.sin(o.time*7);spr('vig');ctx.globalAlpha=1}if(o.next)banner('VÝBORNĚ!','jdeme na další krok',400,MINT,back((1.6-o.next)*4));if(o.menu)menuDraw()}
 for(const p of o.rings)circ(p.x,p.y,p.r,null,`rgba(${p.col},${p.t/.45})`,1+p.t*12);
 for(const p of o.pops)at(p.x,p.y,1+.5*Math.max(0,p.t-.8)*6,()=>{ctx.globalAlpha=Math.min(1,p.t*3);ctx.lineWidth=5;ctx.strokeStyle='#160d12';ctx.lineJoin='round';ctx.font='800 19px "Avenir Next","Segoe UI",Roboto,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText(p.s,0,0);txt(p.s,0,0,19,p.col,'center',800)});
 if(o.flash>0){ctx.fillStyle=`rgba(255,255,235,${o.flash/.35*.8})`;ctx.fillRect(-8,-8,W+16,H+16)}}
const vigArt=()=>bake('vig',0,0,W,H,()=>{const g=ctx.createRadialGradient(200,320,200,200,320,400);g.addColorStop(0,'rgba(255,40,40,0)');g.addColorStop(1,'rgba(255,40,40,.8)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)});
const live=()=>o.scr==='play'&&!o.menu&&!o.next;
const COMMON={part:'operace',
 get st(){return{o,R,hits,ptr,puzzle,check}},
 init(lv){ptr=new Map();loadR();fresh(lv);if(HER&&!R){newCode()}if(!R||!R.ok){o.scr='pair';return}toBrief(R.run&&R.run.lv<=maxLv()?R.run.lv:lv)},
 update,draw,
 down(x,y,id){for(let i=hits.length-1;i>=0;i--){const b=hits[i];if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h){o.press={id:b.id,t:.12};beep(420,.04,'sine',.07);b.fn();return}}
  if(!live()||y<172)return;ptr.set(id,{x,y});MOD[o.kinds[o.cur]].down(o.M[o.cur],x,y,id)},
 move(x,y,id){const p=ptr.get(id);if(p){p.x=x;p.y=y;const m=MOD[o.kinds[o.cur]];if(live()&&m.move)m.move(o.M[o.cur],x,y,id)}},
 up(x,y,id){if(ptr.delete(id)&&o.scr==='play'){const m=MOD[o.kinds[o.cur]];if(m.up)m.up(o.M[o.cur],id)}},
 extra(c){loadR();if(R&&R.last){const p=el('p','how');p.textContent=(HER?'Kdyby Edi ještě opisoval, tvůj poslední kód je: ':'Kdyby parťačka ještě opisovala, tvůj poslední kód je: ')+R.last.map(s=>SYM[s]).join(', ')+'.';c.append(p)}}};
/* ===== JEHO SVĚT: laboratoř a velín ===== */
const TILE='#352a6b',BSEC='#3a2f78',LIFE='Trpělivost primáře',OTHER1='Parťačka';
const OPEN=['Laborka hlásí připravenost. Pacient: toust, silně zuhelnatělý.','Cholesterol radši neměřit. Hledáme rytmus.','Svíčková na příjmu. Knedlíky jsou stabilní, ale tuhé.'];
const DONE={mix:['Směs drží barvu. Učebnice by se rozplakala dojetím.','Namícháno. Prosím neochutnávat.'],xray:['Snímek je ostrý. Vidím bobkový list!','Krásný rentgen. Nález: chybí sůl.'],beat:['Křivka zachycena. Srdce hraje polku.','Rytmus nalezen. Předveď ho nahlas.'],shock:[''],code:['']};
const LOST=['Primář vypnul laborku. Prý to smrdí až na chodbu.','Primář odešel na oběd a vzal si klíče. Vejce to neustálo.','Primář ztratil trpělivost a omáčka konzistenci.'].map(x=>[x]);
const CLEAR=['Toust propuštěn do domácí péče. Laborka si dává kafe.','Volské oko zase vidí. Další vzorek voní po smetaně.','Všechny hodnoty v normě. Pacient se podává teplý!'];
function repair(){R=Object.assign(R||{},{ok:false,run:null});saveR();fresh(G.lv);o.scr='pair'}
const chip=(x,y,w,h,g)=>{rr(x,y,w,h,8,'#141032','#6d5fc7',2);for(let i=0;i<g;i++)rr(x+8,y+9+i*13,w-34,6,3,'#2b2360')};
function lab(){
 ctx.fillStyle=lg(0,0,0,H,'#120d2e','#2a1f5c','#150f36');ctx.fillRect(0,0,W,H);ctx.strokeStyle='#8f7dff12';ctx.lineWidth=1;ctx.beginPath();for(let x=0;x<=W;x+=25){ctx.moveTo(x,0);ctx.lineTo(x,H)}for(let y=0;y<=H;y+=25){ctx.moveTo(0,y);ctx.lineTo(W,y)}ctx.stroke();
 chip(6,176,84,200,14);chip(310,176,84,200,14);rr(104,196,192,96,10,'#d8c9a6');rr(111,203,178,82,5,lg(0,203,0,285,'#1f686b','#4fae95'));poly([[150,203],[250,203],[280,285],[120,285]],'#fff6cf33');ell(200,268,46,9,'#e9f2f5');ell(200,262,24,8,'#8a5327');rr(170,232,8,30,3,'#e56f7c');circ(174,226,8,'#f0c3a2');rr(166,213,16,8,3,'#fff');
 rr(-10,392,420,260,0,lg(0,392,0,H,'#3a2d78','#1a1340'));line(0,392,W,392,'#a897ff',3);
 for(const[x,c,h]of[[118,'#ff7bb0',34],[146,'#58d6ff',26],[256,'#ffd166',30],[284,'#7fe08a',22]]){rr(x-9,392-h,18,h,5,'#ffffff22','#cfc6ff88',1.5);rr(x-7,392-h*.6,14,h*.6-2,4,c)}
 const g=ctx.createRadialGradient(200,300,80,200,320,380);g.addColorStop(0,'#0000');g.addColorStop(1,'#060318aa');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
function SPRITES(){if(!SP.room){bake('room',0,0,W,H,lab);bake('head',0,0,W,116,()=>{rr(4,4,336,58,14,lg(0,4,0,62,'#5a4bb0','#241b58'),'#a897ff66',1.5)});vigArt();
 for(let k=0;k<3;k++)bake('nz'+k,0,0,120,90,()=>{ctx.fillStyle='#0b1626';ctx.fillRect(0,0,120,90);for(let i=0;i<1500;i++){const v=Math.random();ctx.fillStyle=`rgba(170,215,255,${v*.75})`;ctx.fillRect(Math.random()*120,Math.random()*90,1.4,1.4)}})}}
function roomLive(dim){spr('room');for(let i=0;i<14;i++){const c=['#7fffb0','#ffd166','#ff7b7b','#6fd0ff'][i%4],on=Math.sin(o.time*(2+i%5)+i*2)>0;for(const x of[78,382])circ(x,188+i*13,2.6,on?c:'#ffffff22')}
 for(let i=0;i<4;i++){const x=[118,146,256,284][i];for(let k=0;k<2;k++){const t=(o.time*.7+k*.5+i*.3)%1;circ(x+Math.sin(o.time*3+k*2+i)*3,390-t*26,2*(1-t),'#ffffff99')}}if(dim){ctx.fillStyle=dim;ctx.fillRect(-8,-8,W+16,H+16)}}
const SHOCKBG=m=>{roomLive();medic(1,58,300,1,o.life<35?'low':'');ctx.fillStyle='#0005';ctx.fillRect(0,400,W,240)};
const CODEBG=()=>roomLive('#0b072499');
const nextBtn=()=>button(272,574,118,56,'Dál',()=>advance(),{draw(x,y){txt('Dál',x-12,y,20,DARK,'center',800);poly([[x+16,y-10],[x+32,y],[x+16,y+10]],DARK)}});
const isTop=()=>o.cur===o.top&&o.cur<o.kinds.length-2;

/* --- 1. atlas skvrn a míchání --- */
const B0=622,BH=1.86;
MOD.mix={init:(p,c)=>({p,c,k:0,sel:-1,ml:0,fl:0,h:false,rest:0,done:false}),
 tip:m=>m.done?'Diktuj barvy shora dolů. Dál pokračuj, až parťačka zapojí hadičky.':m.sel<0?`Zeptej se na ${m.k+1}. skvrnu, najdi ji v atlasu a ťukni na ni.`:`Drž LÍT a nalij přesně ${m.p.atlas[m.sel].ml} ml. Dolít můžeš, odlít ne.`,
 upd(m,dt){if(m.done)return;const h=m.sel>=0&&[...ptr.values()].some(p=>dist(p.x,p.y,300,520)<78);if(h){m.rest=0;m.fl=Math.min(1,m.fl+dt*1.3);m.ml+=dt*(14+30*m.fl+4*o.lv);m.snd=(m.snd||0)-dt;if(m.snd<0){m.snd=.09;beep(260+m.ml*5,.06,'sine',.06)}}else{m.fl=0;if(m.ml>0)m.rest+=dt}m.h=h;
  if(m.sel<0)return;const a=m.p.atlas[m.sel],tol=4+o.ease;if(m.ml>a.ml+tol){oops(6,'Přelito!',110,480);burst(100,520,'#ff7bb0',24);m.ml=0;ptr.clear();return}
  if(!h&&m.rest>.45&&m.ml>=a.ml-tol){if(m.p.pick[m.k]===m.sel){m.k++;good();burst(100,540,MINT,26);pop('Reakce sedí!',110,480,MINT);if(m.k===m.p.pick.length)doneStage()}else{oops(12,'Bum! Jiná skvrna',110,480);burst(100,520,'#ff9a4d',50)}m.ml=0;m.sel=-1;m.rest=0}},
 down(){},
 draw(m){roomLive('#0b0724aa');const A=m.p.atlas,rows=A.length/3,h=rows===2?84:rows===3?74:58;rr(6,174,388,rows*h+8,16,'#f3e6c8');rr(6,174,388,rows*h+8,16,null,'#b9935a',3);
  A.forEach((a,i)=>{const x=12+(i%3)*126,y=179+Math.floor(i/3)*h,on=i===m.sel;rr(x,y,124,h-3,10,on?'#ffd98a':i%2?'#fffaf0':'#fbf0d9',on?'#c97a1d':'#d8bf90',on?3:1);glyph(a.g,x+37,y+h/2-1,h>70?13:10.5,'#4a2413',.5);txt(a.ml+'',x+92,y+h/2-9,21,'#2b1a12','center',800);txt('ml',x+92,y+h/2+11,15,'#7a5a3a');if(!m.done)hits.push({x,y,w:124,h:h-3,id:'a'+i,fn(){if(m.ml>0&&m.sel!==i){m.ml=0;pop('Kádinka vylita',110,480)}m.sel=i;beep(500+i*20,.06)}})});
  if(m.done){const n=m.p.bands.length,bh=196/n;rr(8,424,250,212,18,'#0b0724ee','#a897ff',2);m.p.bands.forEach((b,i)=>{const y=432+i*bh;rr(18,y,62,bh-3,6,COLS[b][1]);line(26,y+4,26,y+bh-8,'#ffffff88',3);txt(`${i+1}. ${COLS[b][0]}`,96,y+bh/2-1,20,INK,'left',700)});if(isTop())nextBtn();medic(1,330,476,.95,'joy');return}
  /* beaker */
  rr(36,B0-100*BH-14,128,100*BH+20,14,'#ffffff14','#dcd6ffcc',3);const col=COLS[(m.sel+5)%5][1],lh=m.ml*BH;if(m.ml>0){const w=m.h?3:1;ctx.beginPath();ctx.moveTo(41,B0);for(let x=41;x<=159;x+=6)ctx.lineTo(x,B0-lh+Math.sin(x*.12+o.time*8)*w);ctx.lineTo(159,B0);ctx.closePath();ctx.globalAlpha=.88;ctx.fillStyle=col;ctx.fill();ctx.globalAlpha=1;for(let i=0;i<6;i++){const t=(o.time*.8+i*.17)%1;if(lh>14)circ(56+i*18,B0-4-t*(lh-8),2.5,'#ffffff88')}}
  for(let v=0;v<=100;v+=5){const y=B0-v*BH,l=v%10===0?22:12;line(160-l,y,160,y,'#fff',v%10===0?2.2:1.2);if(v%20===0)txt(v+'',180,y,15,INK,'center',700)}
  if(m.h){rr(94,B0-100*BH-10,10+m.fl*6,100*BH+10-lh,4,col)}rr(80,B0-100*BH-20,38,13,5,'#cfc6ff');
  const on=m.sel>=0,q=m.h?6:0;circ(300,530,60,'#0007');circ(300,520+q,58,on?rg(300,520,66,'#d9fff0','#3fd0b6','#15695c'):'#ffffff1c',on?'#fff':'#ffffff44',3);txt('LÍT',300,521+q,26,on?'#06302b':'#ffffff66','center',800);
  for(let i=0;i<m.p.pick.length;i++)flask(300+(i-(m.p.pick.length-1)/2)*34,614,1,i<m.k?MINT:'#ffffff55',i<m.k?MINT:'#ffffff11')}};
/* --- 2. rentgen s ladičkou --- */
const QX=(q,f)=>({x:56+288*(f?1-q.u:q.u),y:196+226*q.v});
MOD.xray={init:(p,c)=>({p,c,val:70,g:null,pa:0,clr:0,got:0,ph:rnd(0,9),done:false}),
 tip:m=>(m.done?'Drž snímek ostrý a diktuj pořadí. ':'Zeptej se na teplotu a nalaď ji. ')+(m.c.flip?'Pozor: snímek je zrcadlově obrácený!':'Jiná teplota ukáže falešný snímek.'),
 near(m){let b=0;m.p.st.forEach((s,i)=>{if(Math.abs(s.t-m.val)<Math.abs(m.p.st[b].t-m.val))b=i});return b},
 upd(m,dt){m.val=clamp(m.val+dt*(.7+.35*o.lv-.12*o.ease)*(Math.sin(o.time*.9+m.ph)+.7*Math.sin(o.time*2.1+m.ph*2)),40,99);const b=this.near(m),d=Math.abs(m.p.st[b].t-m.val),w=1.5+.2*o.ease;m.b=b;m.clr+=((d<w?1:d<w+1.4?.35:0)-m.clr)*Math.min(1,dt*6);if(d<w&&b===m.p.ok){m.got+=dt;if(m.got>2.5&&!m.done){doneStage()}}},
 down(m,x,y,id){if(dist(x,y,136,548)<100){m.g=id;m.pa=Math.atan2(y-548,x-136)}},
 move(m,x,y,id){if(m.g!==id)return;const a=Math.atan2(y-548,x-136);let d=a-m.pa;if(d>Math.PI)d-=6.2832;if(d<-Math.PI)d+=6.2832;m.pa=a;const k=Math.floor(m.val);m.val=clamp(m.val+clamp(d,-.8,.8)*7.5,40,99);if(Math.floor(m.val)!==k)beep(700,.02,'square',.03)},
 up(m,id){if(m.g===id)m.g=null},
 draw(m){roomLive('#0b0724aa');rr(8,174,384,268,18,'#4b3f94','#a897ff',2);ctx.save();rr(18,184,364,248,10,'#071526');ctx.clip();
  const s=m.p.st[m.b||0],c=m.clr,f=m.c.flip,pt=m.p.pts.map(q=>QX(q,f));
  if(c>.04){ctx.globalAlpha=c;ctx.fillStyle=rg(200,300,230,'#5fa9d8','#123a5c','#071526');ctx.fillRect(18,184,364,248);ctx.strokeStyle='#cfeaff44';ctx.lineWidth=9;for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse(200,226+i*42,112-i*6,24,0,.25,Math.PI-.25);ctx.stroke()}line(200,190,200,430,'#cfeaff44',12);
   const a=s.ord.map(i=>pt[i]);for(let i=1;i<a.length;i++){const p=a[i-1],q=a[i],an=Math.atan2(q.y-p.y,q.x-p.x),x=(p.x+q.x)/2,y=(p.y+q.y)/2;line(p.x,p.y,q.x,q.y,'#eaf7ff',4);at(x,y,1,()=>poly([[10,0],[-7,-8],[-7,8]],GOLD),an)}
   pt.forEach((p,i)=>{const k=s.ord.indexOf(i);circ(p.x,p.y,k===0?21:18,k===0?GOLD:'#0c2740',k<0?'#7fa6c4':'#eaf7ff',3);if(m.c.lab){emo(FOOD[m.p.pts[i].f],p.x,p.y,22);if(k>=0){circ(p.x+17,p.y-14,10,k?'#eaf7ff':GOLD,DARK,2);txt(k+1,p.x+17,p.y-13.5,15,DARK,'center',800)}}else txt(k<0?'':k+1+'',p.x,p.y+1,18,k===0?DARK:'#fff','center',800);});ctx.globalAlpha=1}
  if(c<.97){const n=SP['nz'+Math.floor(o.time*18)%3];ctx.globalAlpha=1-c;ctx.drawImage(n.c,18,184,364,248);ctx.globalAlpha=1;const y=184+(o.time*90)%248;ctx.fillStyle='#ffffff18';ctx.fillRect(18,y,364,18)}
  ctx.restore();
  /* dial */
  circ(136,556,88,'#0007');circ(136,548,88,rg(136,548,96,'#7d6ee0','#3a2d78','#1a1340'),'#cfc6ff',2);const an=(m.val-70)/7.5;for(let i=0;i<36;i++){const a=i*Math.PI/18+an;line(136+Math.cos(a)*76,548+Math.sin(a)*76,136+Math.cos(a)*84,548+Math.sin(a)*84,'#ffffff66',2)}circ(136+Math.cos(an-1.57)*64,548+Math.sin(an-1.57)*64,9,GOLD,DARK,2);circ(136,548,46,'#0b0724',c>.6?MINT:'#a897ff',3);txt(Math.round(m.val)+'°',138,543,28,c>.6?MINT:INK,'center',800);txt('ladit',136,567,15,'#ffffffaa');
  txt('Signál',318,470,16,INK,'center',700);for(let i=0;i<7;i++)rr(272+i*14,510-i*4,10,14+i*4,3,c>(i+.5)/7?MINT:'#ffffff22');
  if(f){rr(256,532,126,28,14,'#c0392b','#ffb3a8',1.5);txt('ZRCADLOVĚ!',319,546.5,16,'#fff','center',800)}if(m.done&&isTop())nextBtn();else wrap('otáčej prstem dokola',318,585,120,15,'#ffffffaa')}};
/* --- 3. kardio tabulka a sonda --- */
const tgt=m=>({x:138+82*Math.sin(m.a),y:548+48*Math.sin(m.a*1.37+.6)});
const dur=s=>s?.95:.36;
MOD.beat={init:(p,c)=>({p,c,sel:-1,a:0,on:false,vis:0,ph:0,got:0,done:false}),
 tip:m=>m.sel<0?'Zeptej se na barvu jazyka a počet kapek potu. Podle tabulky ťukni na správnou křivku.':m.done?'Tečka je krátká pauza, čárka dlouhá. Drž sondu a předváděj rytmus. Dál, až skončíte.':'Drž prst na jezdící sondě. Jen tak je křivka vidět.',
 upd(m,dt){if(m.sel<0)return;m.a+=dt*(.8+.25*o.lv-.06*o.ease)*(1+.35*Math.sin(o.time*1.2));const t=tgt(m),was=m.on;m.on=[...ptr.values()].some(p=>dist(p.x,p.y,t.x,t.y)<(was?46:41)+2*o.ease);m.vis+=((m.on?1:0)-m.vis)*Math.min(1,dt*7);
  const pat=m.p.pat[m.sel],tot=pat.reduce((s,x)=>s+dur(x),0)+1.5,p0=m.ph;m.ph+=dt;let q=0;if(m.on)for(let i=0;i<=pat.length;i++){if(p0<=q+.001&&m.ph>q){beep(760,.09,'sine',.13);o.hit=0}q+=dur(pat[i]||0)}if(m.ph>tot)m.ph=0;if(m.on){m.got+=dt;if(m.got>4&&!m.done)doneStage()}},
 down(){},
 draw(m){roomLive('#0b0724aa');rr(6,174,388,176,16,'#150f3cf5','#a897ff',2);txt('jazyk',52,190,15,'#ffffffaa');for(let c=0;c<3;c++){for(let i=0;i<=c;i++){const x=148+c*100+(i-c/2)*17;at(x,190,.72,()=>{ctx.beginPath();ctx.moveTo(0,-11);ctx.bezierCurveTo(4,-4,8,0,8,4);ctx.arc(0,4,8,0,Math.PI);ctx.bezierCurveTo(-8,0,-4,-4,0,-11);ctx.fillStyle='#6fd0ff';ctx.fill()})}}
  for(let r=0;r<3;r++){const y=204+r*48;circ(22,y+22,9,TON[r][1],'#fff',1.5);txt(TON[r][0],36,y+23,15,INK,'left',700);for(let c=0;c<3;c++){const k=r*3+c,x=100+c*98,on=m.sel===k;rr(x,y,92,44,10,on?GOLD:BSEC,on?'#fff':'#ffffff44',on?3:1.5);txt(m.p.let[k],x+46,y+23,22,on?DARK:INK,'center',800);if(m.sel<0)hits.push({x,y:y-2,w:92,h:48,id:'c'+k,fn(){if(k===m.p.ton*3+m.p.dr-1){m.sel=k;good();burst(x+46,y+22,GOLD,20);pop('Křivka '+m.p.let[k]+' nalezena',200,400,MINT)}else oops(12,'Tahle nesedí',x+46,y+10)}})}}
  rr(6,356,388,92,14,'#041a14','#5dff9d66',2);
  if(m.sel>=0){const pat=m.p.pat[m.sel],tot=pat.reduce((s,x)=>s+dur(x),0),X=t=>30+t/tot*340;ctx.save();ctx.globalAlpha=m.vis;for(const[w,al]of[[7,.2],[2.6,1]]){ctx.globalAlpha=m.vis*al;ctx.beginPath();ctx.moveTo(12,418);let q=0;for(let i=0;i<=pat.length;i++){const x=X(q);ctx.lineTo(x-7,418);ctx.lineTo(x-3,424);ctx.lineTo(x,374);ctx.lineTo(x+4,430);ctx.lineTo(x+8,418);q+=dur(pat[i]||0)}ctx.lineTo(388,418);ctx.strokeStyle='#5dff9d';ctx.lineWidth=w;ctx.lineJoin='round';ctx.stroke()}
   ctx.globalAlpha=m.vis;let q=0;pat.forEach(s=>{const a=X(q),b=X(q+dur(s));rr((a+b)/2-(s?(b-a)*.32:5),433,s?(b-a)*.64:10,10,5,s?GOLD:'#bff5d5');q+=dur(s)});if(m.ph<tot+.1){const x=X(Math.min(m.ph,tot));line(x,364,x,428,'#ffffffcc',2.5);circ(x,366,5,GOLD)}ctx.restore();
   if(m.vis<.5)txt('sonda ztratila signál',200,402,17,Math.sin(o.time*8)>0?'#ff8f8f':'#ff8f8f88','center',700);
   rr(6,454,260,180,18,'#150f3cdd','#a897ff',2);const t=tgt(m);for(let i=1;i<=6;i++){const n=tgt({a:m.a+i*.15});circ(n.x,n.y,3.6-i*.3,`rgba(200,255,242,${.8-i*.1})`)}circ(t.x,t.y,40,m.on?'#5dff9d44':'#ff6b6b26',m.on?MINT:'#ffc2b8',4);circ(t.x,t.y,46+2*Math.sin(o.time*8),null,'#ffffff44',2);line(t.x-9,t.y,t.x+9,t.y,'#fffb',2);line(t.x,t.y-9,t.x,t.y+9,'#fffb',2);if(!m.on)txt('drž sondu',138,478,15,INK);
   if(m.done&&isTop())nextBtn();heart(330,512,30*(1+.25*Math.exp(-o.hit*8)),m.on?'#ff6b6b':'#6d5a80')}
  else{txt('tady se objeví křivka',200,402,16,'#5dff9d99');medic(1,200,540,1.05,mood())}}};
const mood=()=>o.happy?'joy':o.life<35?'low':'';
/* --- spárování a příprava --- */
function PAIR(){roomLive('#0b0724b8');medic(1,200,80,1.05,'');txt('Připojit k sálu',200,184,27,GOLD,'center',800);wrap('Kód ukazuje telefon tvojí parťačky. Nech si ho nadiktovat zleva doprava.',200,224,340,16,INK);
 const sx=o.shk>0?Math.sin(o.time*60)*6:0;for(let i=0;i<5;i++)symTile(o.inp[i],200+(i-2)*70+sx,292,1.1,o.inp[i]!=null);
 symPad(382,i=>{o.inp.push(i);if(o.inp.length===5){const c=o.inp;o.inp=[];if(check(c)===c[4]){R={code:c,ok:true,run:null,last:R&&R.last||null};saveR();good();toBrief(G.lv);say('')}else{o.shk=.4;bad();o.err=true}}else o.err=false});
 if(o.err)wrap('Kód nesedí, některý znak je špatně. Přečtěte si ho ještě jednou.',200,532,350,16,'#ffb3a8');else wrap('Zapněte si zvuk a nekoukejte si na displej.',200,532,340,16,'#ffffffcc');
 button(30,566,340,54,'Smazat poslední',()=>{o.inp.pop()},{sec:1,size:17,off:!o.inp.length})}
function BRIEF(){roomLive('#0b0724b8');lvPick(44);
 if(o.v==null){medic(1,200,142,.95,'');txt('Znak pokusu z druhého telefonu',200,240,18,GOLD,'center',800);symPad(300,i=>{o.v=i;o.P=puzzle(R.code,o.lv,i);good()});wrap('Tvoje parťačka ho vidí před začátkem operace.',200,444,340,16,'#ffffffcc');button(30,480,340,52,'Nové spárování telefonů',repair,{sec:1,size:16})}
 else{medic(1,200,150,1.1,'');plate(20,250,360,160,20,'#0008');symTile(o.v,112,316,1.5);txt(SYM[o.v],112,378,18,INK,'center',800);txt('Pacient',265,290,16,'#ffffffcc');fit(o.P.name,265,320,190,28,INK,800);wrap('Má parťačka stejné jméno?',265,362,180,15,'#ffffffcc');
  button(30,430,340,62,o.run?'Pokračovat od kroku '+(o.run.top+1):'Jméno sedí, začít',()=>o.run?begin(o.run.top,o.run.life):begin(0,100));button(30,502,340,50,o.run?'Nový pokus (i u parťačky)':'Nesedí, vybrat jiný znak',()=>toBrief(o.lv,true),{sec:1,size:16})}
 wrap(R.last?'Tvůj minulý kód, kdyby ho parťačka ještě opisovala: '+R.last.map(s=>SYM[s]).join(', ')+'.':'Začněte oba najednou. Kdo je napřed, může si šipkou vybrat starší operaci.',200,592,350,15,'#ffffffcc')}

GAMES.edi=Object.create(null,{...Object.getOwnPropertyDescriptors(COMMON),...Object.getOwnPropertyDescriptors({icon:'🔬',to:'Pro Ediho',title:'Zachraňte svíčkovou! Laboratoř',loseIcon:'🧯',theme:['#120d2e','#2a2160','#ffd166'],
 intro:'Na sále leží nedělní oběd a tvoje parťačka má skalpel. Ty máš laboratoř, rentgen a kardio. Každý hrajete na svém telefonu a každý vidíte jen půlku. Mluvte spolu!',
 levels:[{name:'Připálený toust',icon:'🍞',hint:'Jsi v laboratoři. Nech si popsat skvrny a najdi je v atlasu, namíchej infuzi a nadiktuj její barvy. Pak nalaď rentgen a veď jehlu. Na závěr společný výboj a výměna kódů.'},{name:'Volské oko',icon:'🍳',hint:'Podle příznaků, které ti parťačka popíše, najdi správnou křivku EKG a předveď její rytmus nahlas. U výboje si dej pozor na falešné signály.'},{name:'Svíčková na smetaně',icon:'🥩',hint:'Všechno dohromady. Rentgen je zrcadlově obrácený a body nemají obrázky. Domluvte se, čí je vlevo a čí vpravo.'}],
 winTitle:'Diagnóza: k obědu!',win:'Svíčková má hodnoty jako z učebnice a voní až na chodbu. Bez tvojí laborky by to na sále nedopadlo. Sehraný tým se pozná podle toho, že si umí říct i o divnou skvrnu.'})});
})();
