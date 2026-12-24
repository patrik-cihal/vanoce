(()=>{ const ID='segra',ME=0,HER=true;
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
/* ===== JEJÍ SVĚT: kuchyň jako operační sál ===== */
const TILE='#17575c',BSEC='#1f6a6e',LIFE='Život pacienta',OTHER1='Edi';
const SAUCE=['#e8b04a','#ffcf4a','#e88a2e'];
const OPEN=['Na sále toust. Popálenina třetího stupně, oboustranná.','Volské oko. Příčina úrazu: pánev. Ne ta anatomická.','Svíčková. Krevní skupina: omáčka.'];
const DONE={mix:['Infuze teče. Pacient cítí vanilku a naději.','Hladina omáčky v krvi je v normě.'],xray:['Krásný steh. V kuchyni by se z něj dala plést síťovina.','Sešito! Kdo tohle umí, zvládne i roládu.'],beat:['Sinusový rytmus! Tohle v kuchyni ještě nikdy netikalo.','Srdce tluče. Troubu nechte vypnutou.'],shock:[''],code:['']};
const LOST=['Čas úmrtí: 7:15, těsně před snídaní. Toust se rozdrobil.','Žloutek praskl. Pacient byl přeložen na oddělení míchaných vajec.','Omáčka se srazila a pacient s ní. V hrnci je naštěstí ještě jeden.'].map(x=>[x]);
const CLEAR=['Toust propuštěn do domácí péče. Máslo dvakrát denně.','Volské oko zase vidí. Vydezinfikuj si ruce, vezou svíčkovou!','Pacient je stabilizovaný. Podávat teplé!'];
function newCode(){const d=[0,0,0,0].map(()=>ri(0,7));R={code:[...d,check(d)],v:ri(0,7),run:null,ok:false,last:R&&R.last||null};saveR()}
function repair(){newCode();fresh(G.lv);o.scr='pair'}
/* --- static art --- */
function kitchen(){
 ctx.fillStyle=lg(0,0,0,330,'#0b2c36','#1f686b','#17525a');ctx.fillRect(0,0,W,H);ctx.strokeStyle='#ffffff10';ctx.lineWidth=1;ctx.beginPath();for(let y=172;y<320;y+=22){ctx.moveTo(0,y);ctx.lineTo(W,y)}for(let x=8;x<W;x+=32){ctx.moveTo(x,160);ctx.lineTo(x,320)}ctx.stroke();
 for(let i=0;i<10;i++)rr(8+((i*5)%12)*32,172+(i*3%6)*22,32,22,1,'#ffffff08');
 rr(306,192,78,92,6,'#d8c9a6');rr(312,198,66,80,3,lg(0,198,0,278,'#101c4a','#3b4d8f'));circ(362,214,7,'#fff3c4');poly([[312,278],[312,263],[330,252],[346,264],[360,256],[378,266],[378,278]],'#e9f2ff');poly([[322,262],[331,240],[340,262]],'#1d4a3d');rr(300,281,90,8,3,'#efe2c2');
 rr(10,238,104,7,2,'#8a5a33');rr(10,244,104,4,2,'#5f3b1f');for(const[x,c,l]of[[24,'#d2452f','P'],[48,'#e8b53a','K'],[72,'#4d8f4a','M'],[96,'#8d5a3a','S']]){rr(x-9,212,18,26,4,'#ffffff33');rr(x-7,220,14,17,3,c);rr(x-8,207,16,7,2,'#c9d3d6');rr(x-6,224,12,9,1,INK);txt(l,x,229,8,'#2b1a12','center',800)}
 poly([[130,160],[270,160],[372,470],[28,470]],lg(0,160,0,470,'#fff6cf55','#fff6cf00'));
 poly([[30,322],[370,322],[430,H+8],[-30,H+8]],lg(0,322,0,H,'#63c4a7','#1f655d'));ctx.strokeStyle='#ffffff1c';ctx.lineWidth=2;for(const k of[.12,.3,.7,.88]){ctx.beginPath();ctx.moveTo(30+340*k,322);ctx.quadraticCurveTo(0+400*k,440,-30+460*k,H);ctx.stroke()}line(30,322,370,322,'#b6f2e0',3);ell(200,342,140,22,'#ffffff18')}
function drape(){ctx.fillStyle=lg(0,160,0,H,'#4fae95','#1f655d');ctx.fillRect(0,0,W,H);ctx.strokeStyle='#ffffff14';ctx.lineWidth=5;for(let i=-4;i<9;i++){ctx.beginPath();ctx.moveTo(i*60,160);ctx.quadraticCurveTo(i*60+60,400,i*60+20,H);ctx.stroke()}const g=ctx.createRadialGradient(200,430,60,200,430,330);g.addColorStop(0,'#fff6cf55');g.addColorStop(1,'#00201c88');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
function toastArt(){
 ell(200,360,92,11,'#0005');const path=(k,c,dy=0)=>{const X=v=>200+(v-200)*k,Y=v=>292+dy+(v-292)*k;ctx.beginPath();ctx.moveTo(X(124),Y(358));ctx.lineTo(X(124),Y(272));ctx.bezierCurveTo(X(96),Y(240),X(124),Y(218),X(158),Y(224));ctx.quadraticCurveTo(X(200),Y(212),X(242),Y(224));ctx.bezierCurveTo(X(276),Y(218),X(304),Y(240),X(276),Y(272));ctx.lineTo(X(276),Y(358));ctx.quadraticCurveTo(X(200),Y(366),X(124),Y(358));ctx.closePath();ctx.fillStyle=c;ctx.fill()};
 path(1,'#1c0d07',6);path(1,lg(110,0,290,0,'#3a1e0f','#6a3c1e','#3a1e0f'));path(.91,lg(130,230,270,350,'#c98a48','#8a5327','#c98a48'));
 for(const[x,y,a,b]of[[140,246,20,13],[258,250,15,20],[262,340,18,12],[142,346,17,9],[226,234,24,7]]){ell(x,y,a+4,b+4,'#2a150c55');ell(x,y,a,b,'#1f0f08aa')}for(let i=0;i<44;i++)circ(134+(i*53)%133,240+(i*37)%110,.8+i%3*.6,i%2?'#f0bd7a77':'#2a150c77');
 at(164,232,1,()=>{rr(-18,-8,36,18,4,'#c9971f');rr(-18,-12,36,18,4,lg(-18,-12,18,6,'#fff0a0','#ffd95a'));line(-12,-8,4,-8,'#fffbe0',2.5)},-.18)}
function eggArt(){
 ell(200,360,122,13,'#0005');ell(200,300,130,72,'#14191c');ell(200,295,130,71,lg(0,224,0,366,'#76848c','#2c3438'));ell(200,298,118,62,lg(0,236,0,360,'#171d21','#2d363b'));
 const w=(k,c,j)=>{ctx.beginPath();for(let i=0;i<=90;i++){const a=i/90*Math.PI*2,r=1+.05*Math.sin(a*3+1)+.045*Math.sin(a*5)+(j?.018*Math.sin(a*23):0);ctx.lineTo(200+Math.cos(a)*104*k*r,298+Math.sin(a)*56*k*r)}ctx.closePath();ctx.fillStyle=c;ctx.fill()};w(1.04,'#4a240e',1);w(1,'#a8662c',1);w(.96,'#e9b872',1);w(.92,'#fff6e2');w(.82,'#ffffff');
 ell(200,277,47,39,'#d8800f55');ell(200,271,44,37,rg(200,271,46,'#fff3ae','#ffcb3f','#f39a16'));ell(176,249,10,5,'#ffffffcc',null,0,-.5);poly([[272,268],[284,276],[276,288],[267,280]],'#d9b48a');poly([[272,268],[284,276],[276,280]],'#fbe6cc');for(let i=0;i<16;i++)circ(120+(i*61)%160,262+(i*29)%74,1.1,'#3a2a2088')}
function svArt(){
 ell(200,366,128,11,'#0005');ell(200,304,134,72,'#b4c4cb');ell(200,299,134,72,lg(0,228,0,372,'#ffffff','#dbe6ec'));ell(200,299,121,63,null,'#4b8fd6',2);ell(200,302,110,56,lg(0,244,0,360,'#ffbd62','#d4711f'));for(const[x,y,a,b]of[[150,338,30,6],[262,274,18,5]])ell(x,y,a,b,'#ffe0a677');
 for(const[x,y,r]of[[112,276,-.2],[288,282,.2],[284,324,.1]]){ell(x,y+5,30,22,'#a9702f99',null,0,r);ell(x,y,29,22,rg(x,y,34,'#fffdf2','#efd9a4'),'#dcb97a',1.5,r);for(const[a,b]of[[-15,-9],[14,-10],[-13,11],[15,9],[0,-14]])circ(x+a,y+b,1.6,'#d3b375')}
 ctx.beginPath();ctx.moveTo(134,258);ctx.bezierCurveTo(140,228,262,226,268,258);ctx.bezierCurveTo(284,300,276,346,254,350);ctx.bezierCurveTo(210,360,166,358,146,350);ctx.bezierCurveTo(118,340,122,290,134,258);ctx.fillStyle='#4a2015';ctx.fill();ctx.save();ctx.translate(200,291);ctx.scale(.93,.92);ctx.translate(-200,-294);ctx.fillStyle=lg(130,230,270,350,'#c07a6a','#93493b','#ad6150');ctx.fill();ctx.restore();
 ctx.strokeStyle='#eab0a055';ctx.lineWidth=2;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(144,254+i*27);ctx.quadraticCurveTo(200,244+i*27,258,256+i*27);ctx.stroke()}
 ctx.beginPath();ctx.moveTo(138,336);ctx.bezierCurveTo(160,322,176,352,200,342);ctx.bezierCurveTo(226,332,240,352,264,338);ctx.bezierCurveTo(268,352,250,358,200,358);ctx.bezierCurveTo(150,358,134,350,138,336);ctx.fillStyle='#f0953a';ctx.fill();
 ell(200,239,32,13,'#c98f14');ell(200,235,32,13,'#ffe766','#f4bf22',3);ctx.strokeStyle='#fffbd0';ctx.lineWidth=1.5;for(let i=0;i<6;i++){const a=i*1.047;ctx.beginPath();ctx.moveTo(200,235);ctx.lineTo(200+Math.cos(a)*27,235+Math.sin(a)*10);ctx.stroke()}ell(200,228,18,8,'#fff');ell(197,221,11,7,'#fff');ell(202,214,5.5,5,'#fff');for(const[a,b]of[[-13,-8],[10,-11],[-1,-6],[16,-4]])circ(200+a,235+b,4.4,rg(200+a,235+b,5,'#ff9aa3','#a80f27'))}
function SPRITES(){
 if(!SP.room){bake('room',0,0,W,H,kitchen);bake('drape',0,0,W,H,drape);bake('head',0,0,W,116,()=>{rr(4,4,336,58,14,lg(0,4,0,62,'#5b737c','#26363d'));rr(9,9,134,48,8,lg(0,9,0,57,'#06352a','#04201a'));ctx.strokeStyle='#2a7a5e55';ctx.lineWidth=1;ctx.beginPath();for(let x=24;x<143;x+=15){ctx.moveTo(x,10);ctx.lineTo(x,56)}for(let y=21;y<56;y+=12){ctx.moveTo(10,y);ctx.lineTo(142,y)}ctx.stroke()});vigArt()}
 const b='b'+o.lv;if(!SP[b])bake(b,50,190,300,190,[toastArt,eggArt,svArt][o.lv])}
/* --- patient --- */
let ecg=new Array(66).fill(0),ei=0,eA=0;
function ecgStep(dt){eA+=dt;while(eA>1/40){eA-=1/40;ei=(ei+1)%66;const t=(o.kinds[o.cur]==='beat'||o.hit<.6)?o.hit:o.time%1.05,q=(m,s)=>Math.exp(-((t-m)**2)/(2*s*s));ecg[ei]=q(.05,.02)-.4*q(.11,.02)+.22*q(.28,.045)}}
function ecgMini(){const c=o.life>25?'#5dff9d':'#ff6464';ctx.lineJoin='round';for(const[lw,a]of[[6,.16],[2.2,1]]){ctx.globalAlpha=a;ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();let pen=0;for(let i=0;i<66;i++){if((ei-i+66)%66>59){pen=0;continue}const x=12+i*1.95,y=42-ecg[i]*26;pen?ctx.lineTo(x,y):ctx.moveTo(x,y);pen=1}ctx.stroke()}ctx.globalAlpha=1;circ(12+ei*1.95,42-ecg[ei]*26,3,'#eafff2')}
function face(x,y,s,f={}){at(x,y,s,()=>{const m=o.happy?3:o.life<35?1:0,bl=o.time%3<.12,lk=Math.sin(o.time*.9)*2.6;
 for(const e of[-13,13]){if(m===3||bl){ctx.beginPath();ctx.arc(e,2,6,Math.PI,0);ctx.strokeStyle='#2b1712';ctx.lineWidth=3;ctx.stroke()}else{ell(e,0,8,m?9.5:8.5,'#fff','#2b171266',1.5);circ(e+lk,1.5,m?2.8:4.2,'#2b1712');circ(e+lk-1.4,-.2,1.4,'#fff')}if(m===1){const k=e<0?2.5:-2.5;line(e-6,-13+k,e+6,-13-k,'#2b1712',2.6)}}
 if(f.ton!=null){ell(0,17,9,5,'#4a1518');const c=TON[f.ton][1],w=Math.sin(o.time*2.5)*1.5;ctx.beginPath();ctx.moveTo(-8,16);ctx.lineTo(8,16);ctx.quadraticCurveTo(10+w,36,w,37);ctx.quadraticCurveTo(-10+w,36,-8,16);ctx.fillStyle=c;ctx.fill();ctx.strokeStyle='#0004';ctx.lineWidth=1.5;ctx.stroke();line(0,19,w,30,'#0003',1.5)}
 else{ctx.beginPath();ctx.strokeStyle='#2b1712';ctx.lineWidth=3;ctx.lineCap='round';if(m===3)ctx.arc(0,11,9,.1,Math.PI-.1);else if(m===1)for(let i=-10;i<=10;i+=2)ctx.lineTo(i,16+Math.sin(i*.9+o.time*9)*2);else{ctx.moveTo(-7,15);ctx.quadraticCurveTo(0,18,7,14)}ctx.stroke()}
 ell(-22,10,5,3,'#ff7b6b77');ell(22,10,5,3,'#ff7b6b77')})}
function patient(cx,cy,s,f){const h=Math.exp(-o.hit*9)*.05,sh=o.hurtT>0?Math.sin(o.time*70)*2.5:0;ctx.save();ctx.translate(cx+sh,cy);ctx.scale(s*(1+h),s*(1-h+Math.sin(o.time*2)*.008));ctx.translate(-200,-300);spr('b'+o.lv);
 if(o.lv===1)for(let i=0;i<7;i++){const t=(o.time*.8+i*.37)%1;circ(118+(i*47)%170,i%2?347:249,1+t*4.5,null,`rgba(255,224,150,${1-t})`,1.5)}
 if(o.lv===2)for(const[x,y]of[[112,276],[288,282],[284,324]]){for(const e of[-6,6])circ(x+e,y-1,2.2,'#4a2f22');ell(x,y+7,3,1.5,'#4a2f22')}
 const fy=[264,266,272][o.lv];if(!f||!f.noface)face(200,fy,1.12,f);
 if(f&&f.dr)for(let i=0;i<f.dr;i++){const x=[[-46],[-46,46],[-46,46,62]][f.dr-1][i],y=fy-8+(i===2?26:0)+Math.sin(o.time*3+i)*2;at(200+x,y,1,()=>{ctx.beginPath();ctx.moveTo(0,-13);ctx.bezierCurveTo(4,-5,9,-1,9,5);ctx.arc(0,5,9,0,Math.PI);ctx.bezierCurveTo(-9,-1,-4,-5,0,-13);ctx.fillStyle='#6fd0ff';ctx.fill();ctx.strokeStyle='#ffffffcc';ctx.lineWidth=2;ctx.stroke();ell(-3,6,2,3,'#fff')})}
 for(let i=0;i<5;i++){const t=(o.time*.3+i/5)%1;circ(130+140*((i*.618)%1)+Math.sin(o.time*2+i*2)*6*t,232-t*50,4+t*10,`rgba(${['200,200,200','255,255,255','255,236,210'][o.lv]},${.24*(1-t)*Math.min(1,t*6)})`)}ctx.restore()}
function roomLive(){spr('room');for(let i=0;i<10;i++){const t=(o.time*(.12+i%3*.03)+i*.31)%1;circ(314+(i*17.3+Math.sin(o.time+i)*3+50)%62,200+t*72,1+i%2*.6,`rgba(255,255,255,${.9*Math.sin(t*Math.PI)})`)}line(345,198,345,278,'#d8c9a6',3);line(312,238,378,238,'#d8c9a6',3);
 for(let i=0;i<14;i++){const x=14+i*28.6,y=176+Math.abs(Math.sin(i*1.57+.8))*8,c=['255,107,107','255,209,102','63,208,182','199,155,255'][i%4],b=.55+.45*Math.sin(o.time*2.4+i*1.9);circ(x,y,8,`rgba(${c},${b*.22})`);ell(x,y,2.8,4,`rgba(${c},${.45+b*.55})`)}}
const SHOCKBG=m=>{roomLive();medic(0,52,262,1,o.life<35?'low':'');patient(200,300,1.05,{noface:1});ctx.fillStyle='#0004';ctx.fillRect(0,400,W,240)};
const CODEBG=()=>{spr('drape')};
const mood=()=>o.happy?'joy':o.life<35?'low':'';

/* --- 1. skvrny a infuze --- */
MOD.mix={init:(p,c)=>({p,c,in:[],ok:false,pr:.1,v:0,z:.5,prog:0,done:false,sh:0}),
 tip:m=>m.done?'Infuze je v pacientovi.':m.ok?'Drž a pouštěj pumpu tak, aby ručička zůstala v zeleném poli.':'Popiš Edimu tvary skvrn popořadě. On namíchá infuzi a řekne ti barvy hadiček.',
 upd(m,dt){m.sh=Math.max(0,m.sh-dt);if(!m.ok||m.done)return;const h=[...ptr.values()].some(p=>dist(p.x,p.y,326,572)<72);m.h=h;m.v+=((h?1.15:-1.05)-m.v*1.1)*dt;m.pr+=m.v*dt*.62;if(m.pr<0){m.pr=0;m.v=0}if(m.pr>1){m.pr=1;m.v=0}
  m.z=.52+.2*Math.sin(o.time*(.55+.15*o.lv))+.06*Math.sin(o.time*1.7);m.w=.13+.02*o.ease-.012*o.lv;m.inz=Math.abs(m.pr-m.z)<m.w;if(m.inz){const k=Math.floor(m.prog*12);m.prog+=dt/(5+o.lv);if(Math.floor(m.prog*12)>k)beep(400+m.prog*400,.06,'sine',.07)}else if(m.pr>.95)hurt(5*dt);if(m.prog>=1){m.prog=1;o.hit=0;doneStage()}},
 down(m,x,y){if(m.ok&&dist(x,y,326,572)<72)beep(240,.08,'sine',.08)},
 draw(m){const{p}=m;roomLive();medic(0,52,250,.95,mood());patient(212,268,.78);
  p.pick.forEach((k,i)=>{const n=p.pick.length,x=200+(i-(n-1)/2)*(n>3?95:112),y=362,r=n>3?42:46;line(x+r*.7,y+r*.7,x+r*1.05,y+r*1.05,'#5b3a22',10);circ(x,y+3,r+3,'#0006');circ(x,y,r,rg(x,y,r*1.2,...[['#d79a58','#8a5327'],['#ffffff','#f2dfb8'],['#ffc06a','#c96d22']][o.lv]),'#e8f1f4',5);glyph(p.atlas[k].g,x,y,r*.29,o.lv===0?'#1b0c06':'#6b2f12',.62);ell(x-r*.45,y-r*.55,r*.3,r*.13,'#ffffff77',null,0,-.6);circ(x-r*.8,y-r*.8,13,GOLD,DARK,2);txt(i+1,x-r*.8,y-r*.8+1,16,DARK,'center',800)});
  rr(8,416,384,218,20,'#06262bee','#ffffff33',1.5);
  if(!m.ok){txt('Hadičky popořadě',22,438,16,INK,'left',700);const sx=m.sh>0?Math.sin(o.time*60)*6:0;for(let i=0;i<p.bands.length;i++){const x=214+i*34+sx;rr(x-14,425,28,26,8,m.in[i]!=null?COLS[m.in[i]][1]:'#0006','#ffffff88',2)}
   COLS.forEach((c,i)=>button(16+i*74,464,72,100,c[0],()=>{m.in.push(i);beep(380+i*70,.08);if(m.in.length===p.bands.length){if(m.in.join()===p.bands.join()){m.ok=true;good();pop('Zapojeno!',200,440,MINT)}else{m.sh=.4;m.in=[];oops(12,'Špatné pořadí!',200,440)}}},{sec:1,draw(x,y){circ(x,y-14,23,'#0005');at(x,y-14,1,()=>{for(let k=0;k<6;k++){const a=k*1.047;circ(Math.cos(a)*18,Math.sin(a)*18,6,c[1])}circ(0,0,18,c[1]);circ(0,0,8,'#0004');ell(-6,-9,6,3,'#fff9',null,0,-.5)});txt(c[0],x,y+32,15,INK)}}));
   button(120,576,160,48,'Smazat',()=>{m.in.pop()},{sec:1,size:16,off:!m.in.length})}
  else{const X=v=>30+v*220;txt('Tlak infuze',30,440,16,INK,'left',700);rr(24,466,232,54,12,'#0007','#ffffff44',2);rr(X(.93),470,X(1)-X(.93)+2,46,6,'#c0392b');rr(X(m.z-(m.w||.12)),470,440*(m.w||.12),46,8,m.inz?'#54e08a':'#2f9f5f');for(let i=0;i<=10;i++)line(X(i/10),512,X(i/10),518,'#ffffff66',2);const x=X(m.pr);poly([[x-9,458],[x+9,458],[x,474]],INK);line(x,470,x,516,INK,4);
   txt('Vpraveno',30,548,16,INK,'left',700);rr(24,564,232,24,12,'#0007','#ffffff44',1.5);if(m.prog>.02)rr(26,566,Math.max(20,228*m.prog),20,10,lg(26,0,254,0,...p.bands.map(b=>COLS[b][1])));wrap('drž = tlak roste, pusť = klesá',140,610,230,15,'#ffffffcc');
   const q=m.h?8:0;circ(326,582,54,'#0007');rr(312,452,28,76+q,6,lg(312,0,340,0,'#8fa3ad','#fff','#8fa3ad'));circ(326,572+q,52,rg(326,572,60,'#ffb0a0','#e5484f','#8f1c2c'),'#ffffffaa',3);heart(326,572+q,20,'#fff')}}};
/* --- 2. stehy podle rentgenu --- */
const PX=q=>({x:58+284*q.u,y:262+356*q.v});
MOD.xray={init:(p,c)=>({p,c,k:0,act:null,dw:0,on:-1,tr:[],oil:[...Array(3+o.lv)].map((_,i)=>({x:rnd(60,340),y:rnd(300,600),a:rnd(0,7),r:13})),gr:0,done:false}),
 tip:m=>m.done?'Sešito. Nitku ustřihni, neukusuj.':m.k===0&&m.act==null?'Přečti Edimu teplotu z teploměru. Podle ní zaostří rentgen a řekne ti pořadí bodů.':m.c.lab?'Táhni jehlu od bodu k bodu a na každém chvilku počkej. Pozor na horký olej!':'Edi vidí snímek zrcadlově! Na každém bodu chvilku počkej a vyhni se oleji.',
 upd(m,dt){if(m.done)return;const sp=22+o.lv*9-o.ease*4;m.gr=Math.max(0,m.gr-dt);for(const b of m.oil){b.a+=Math.sin(o.time*1.3+b.r+b.x*.01)*dt*1.5;b.x+=Math.cos(b.a)*sp*dt;b.y+=Math.sin(b.a)*sp*dt;if(b.x<30||b.x>370){b.a=Math.PI-b.a;b.x=clamp(b.x,30,370)}if(b.y<255||b.y>625){b.a=-b.a;b.y=clamp(b.y,255,625)}}
  if(m.act==null)return;const f=ptr.get(m.act);if(!f){m.act=null;return}
  const ord=m.p.st[m.p.ok].ord;let on=-1;m.p.pts.forEach((q,i)=>{const s=PX(q);if(dist(f.x,f.y,s.x,s.y)<27&&!(ord.indexOf(i)>=0&&ord.indexOf(i)<m.k))on=i});if(on!==m.on){m.on=on;m.dw=0}
  if(on>=0){m.dw+=dt;if(m.dw>.38){const s=PX(m.p.pts[on]);m.on=-1;m.dw=0;if(on===ord[m.k]){m.k++;ring(s.x,s.y,20,'141,255,180');beep(560+m.k*70,.1);burst(s.x,s.y,MINT,14);pop('Steh '+m.k+'/'+ord.length,s.x,s.y-40,'#c8fff2');o.hit=0;if(m.k===ord.length){m.act=null;doneStage();return}}else{oops(10,'Tady ne!',s.x,s.y-40);m.act=null;return}}}
  if(!m.gr)for(const b of m.oil)if(dist(b.x,b.y,f.x,f.y)<b.r+13){oops(4,'Au, olej!',f.x,f.y-50);burst(b.x,b.y,'#ffcf4a',16);m.gr=1.2;m.act=null;b.x=b.x<200?360:40;break}},
 down(m,x,y,id){if(m.done||m.act!=null)return;if(m.k){const s=PX(m.p.pts[m.p.st[m.p.ok].ord[m.k-1]]);if(dist(x,y,s.x,s.y)>44){pop('Navaž u posledního stehu',s.x,s.y-46,GOLD);ring(s.x,s.y,20,'255,209,102');return}}m.act=id;m.gr=Math.max(m.gr,.7);m.on=-1;m.dw=0},
 up(m,id){if(m.act===id)m.act=null},
 draw(m){spr('drape');patient(200,455,1.42,{noface:1});ctx.fillStyle='#06262b55';ctx.fillRect(0,236,W,H);
  /* thermometer */
  rr(8,174,384,60,14,'#06262bf2','#ffffff44',1.5);const t=m.p.st[m.p.ok].t,X=v=>50+(v-40)*5.4;rr(40,184,342,20,10,'#e8f1f4');rr(44,189,X(t)-44,10,5,lg(0,189,0,199,'#ff8a7a','#d92f2f'));circ(28,194,14,rg(28,194,16,'#ffb0a0','#d92f2f'),'#e8f1f4',3);for(let v=40;v<=100;v++){const L=v%10===0?12:v%5===0?8:4;line(X(v),206,X(v),206+L,INK,v%10===0?2.2:1.2);if(v%10===0)txt(v+'',X(v),226,14,INK,'center',700)}line(X(t),183,X(t),205,'#2b1712',2.5);
  const ord=m.p.st[m.p.ok].ord,done=ord.slice(0,m.k).map(i=>PX(m.p.pts[i])),f=m.act!=null&&ptr.get(m.act),th=[...done];if(f&&m.k)th.push(f);
  for(const[c,w]of[['#06302b',8],['#9bfde9',4]]){ctx.beginPath();th.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y));ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineJoin=ctx.lineCap='round';ctx.stroke()}
  for(let i=1;i<done.length;i++){const a=done[i-1],b=done[i],n=Math.floor(dist(a.x,a.y,b.x,b.y)/18),an=Math.atan2(b.y-a.y,b.x-a.x)+1.57;for(let j=1;j<n;j++){const x=a.x+(b.x-a.x)*j/n,y=a.y+(b.y-a.y)*j/n;line(x-Math.cos(an)*7,y-Math.sin(an)*7,x+Math.cos(an)*7,y+Math.sin(an)*7,'#9bfde9',2.5)}}
  m.p.pts.forEach((q,i)=>{const s=PX(q),k=ord.indexOf(i),dn=k>=0&&k<m.k;circ(s.x,s.y+3,25,'#0006');circ(s.x,s.y,24,dn?'#1f8f7c':rg(s.x,s.y,28,'#fff3e0','#e5b98f'),dn?'#9bfde9':'#7a3420',3.5);if(m.c.lab)emo(FOOD[q.f],s.x,s.y,28);else if(!dn){line(s.x-9,s.y-9,s.x+9,s.y+9,'#a32a22',5);line(s.x-9,s.y+9,s.x+9,s.y-9,'#a32a22',5)}if(dn&&!m.c.lab)txt(k+1,s.x,s.y+1,20,INK,'center',800);if(i===m.on)arc(s.x,s.y,33,m.dw/.38,GOLD,6)});
  for(const b of m.oil){const p=1+.08*Math.sin(o.time*6+b.x);circ(b.x,b.y+3,b.r*p,'#0005');circ(b.x,b.y,b.r*p,rg(b.x,b.y,b.r*1.2,'#fff3a0','#ffb52e','#d9600f'),'#fff3c4',1.5);for(let i=0;i<2;i++){const t=(o.time*1.6+i*.5+b.r)%1;circ(b.x+Math.cos(i*3+b.a)*10,b.y-t*20,2.4*(1-t),'#ffd86a')}}
  if(f)needle(f.x,f.y,1.5,.7);else if(!m.done){const s=m.k?done[m.k-1]:null;if(s)circ(s.x,s.y,32+3*Math.sin(o.time*7),null,GOLD,3)}}};
/* --- 3. tep --- */
MOD.beat={init:(p,c)=>({p,c,i:-1,t:9,rep:0,log:[],done:false}),
 tip:m=>m.done?'Srdce drží rytmus samo.':m.i<0&&!m.rep?'Popiš Edimu barvu jazyka a počet kapek potu. Rytmus ti pak předvede a ty ho vyťukej.':'Ťukej na srdce v rytmu od Ediho. Krátká pauza je rychlé ťuk-ťuk, dlouhá skoro vteřina.',
 upd(m,dt){m.t+=dt;if(m.i>=0&&m.t>2){m.i=-1;m.log=[]}},
 down(m,x,y){if(m.done||dist(x,y,200,545)>95)return;const g=m.t;if(m.i>=0&&g<.13)return;m.t=0;o.hit=0;ring(200,545,60,'255,143,143');beep(m.i%2?170:200,.12,'sine',.16);beep(880,.06,'sine',.06);
  if(m.i<0){m.i=0;m.log=[];return}const s=g<.56?0:1,pat=m.p.pat[m.p.ton*3+m.p.dr-1];m.log.push(s);if(s!==pat[m.i]){m.i=-1;m.badT=o.time;oops(5,s?'Moc dlouhá pauza':'Moc krátká pauza',200,440);return}
  m.i++;burst(200,545,'#ff8f8f',6);if(m.i===pat.length){m.rep++;m.i=-1;m.t=9;good();pop(m.rep<2?'Skvěle! Ještě jednou':'Srdce chytlo!',200,440,MINT);burst(200,300,GOLD,30);if(m.rep===2)doneStage()}},
 draw(m){roomLive();medic(0,48,262,.95,mood());patient(o.lv?226:208,298,o.lv?1:1.12,{ton:m.p.ton,dr:m.p.dr});
  rr(8,416,384,218,20,'#06262bee','#ffffff33',1.5);const n=m.c.len,w=Math.min(48,340/n),x0=200-w*n/2;circ(x0-4,440,6,m.i>=0?GOLD:'#ffffff55');for(let i=0;i<n;i++){const s=m.log[i],x=x0+w*i+w/2;if(s==null)rr(x-w*.34,436,w*.68,8,4,'#ffffff22');else rr(x-(s?w*.4:6),434,s?w*.8:12,12,6,m.i<0&&i===m.log.length-1&&m.log.length<n?RED:MINT)}
  const k=1+.16*Math.exp(-o.hit*8);circ(200,553,74,'#0007');circ(200,545,74,rg(200,545,84,'#8f2f4a','#3a1026'),'#ffffff66',3);heart(200,543,50*k,lg(0,-1,0,1,'#ff9a8f','#e2384a'));ell(-0+180,522,9,6,'#ffffff99',null,0,-.6);for(const s of[-1,1])for(let i=0;i<3;i++)ctx.globalAlpha=1;
  for(let i=0;i<2;i++){const d=i<m.rep;heart(330+i*30,590,11,d?MINT:'#ffffff33')}txt('hotovo',345,614,15,INK);txt('ťuk!',56,545,18,'#ffd0c8','center',800)}};
/* --- spárování a příprava --- */
function PAIR(){roomLive();ctx.fillStyle='#06262bb0';ctx.fillRect(-8,-8,W+16,H+16);medic(0,200,92,1.25,'');txt('Spojte oba telefony',200,216,27,GOLD,'center',800);wrap('Tohle je kód vašeho sálu. Nadiktuj ho Edimu, ať ho naťuká do svého telefonu.',200,266,340,17,INK);
 plate(12,306,376,122,20,'#0008');R.code.forEach((s,i)=>{const x=200+(i-2)*73;symTile(s,x,350+Math.sin(o.time*2+i*.7)*2,1.15);txt(SYM[s],x,408,16,INK,'center',700)});
 wrap('Oba si zapněte zvuk a nekoukejte si na displej. Všechno si musíte říct.',200,466,340,16,'#ffffffcc');button(30,506,340,60,'Edi má kód, pokračovat',()=>{R.ok=true;saveR();toBrief(G.lv)});button(30,578,340,50,'Vymyslet jiný kód',()=>{newCode()},{sec:1,size:16})}
function BRIEF(){roomLive();ctx.fillStyle='#06262bb0';ctx.fillRect(-8,-8,W+16,H+16);lvPick(44);patient(200,152,.78);
 plate(20,236,360,176,20,'#0008');txt('Řekni Edimu znak pokusu',200,258,17,GOLD,'center',700);symTile(o.v,122,326,1.6);txt(SYM[o.v],122,390,18,INK,'center',800);txt('Pacient',270,298,16,'#ffffffcc');fit(o.P.name,270,328,180,28,INK,800);wrap('Edi musí vidět stejné jméno.',270,370,170,15,'#ffffffcc');
 button(30,430,340,62,o.run?'Pokračovat od kroku '+(o.run.top+1):'Zahájit operaci',()=>o.run?begin(o.run.top,o.run.life):begin(0,100));
 if(o.run)button(30,502,340,50,'Nový pokus (i u Ediho)',()=>toBrief(o.lv,true),{sec:1,size:16});else button(30,502,340,50,'Kód sálu a nové spárování',()=>{o.scr='pair'},{sec:1,size:16});
 wrap(R.last?'Tvůj minulý kód, kdyby Edi ještě opisoval: '+R.last.map(s=>SYM[s]).join(', ')+'.':'Začněte oba najednou. Kdo je napřed, může si šipkou vybrat starší operaci.',200,592,350,15,'#ffffffcc')}

GAMES.segra=Object.create(null,{...Object.getOwnPropertyDescriptors(COMMON),...Object.getOwnPropertyDescriptors({icon:'🍲',to:'Pro ségru',title:'Zachraňte svíčkovou!',loseIcon:'🚑',theme:['#0a262d','#17474c','#ffd166'],
 intro:'Nedělní oběd leží na operačním sále a ty máš skalpel. Edi sedí v laboratoři na svém telefonu a vidí to, co ty ne. Hrajete dva, každý u svého displeje. Mluvte spolu!',
 levels:[{name:'Připálený toust',icon:'🍞',hint:'Jsi na sále. Popisuj Edimu skvrny a teplotu pacienta, on ti nadiktuje barvy hadiček a pořadí stehů. Na závěr společný výboj a výměna kódů.'},{name:'Volské oko',icon:'🍳',hint:'Vajíčku vynechává srdce. Edi podle příznaků najde správný rytmus a ty ho vyťukáš. U výboje si dej pozor na falešné signály.'},{name:'Svíčková na smetaně',icon:'🥩',hint:'Všechno dohromady. Body k šití už nemají obrázky a Edi vidí rentgen zrcadlově. Domluvte se, čí je vlevo a čí vpravo.'}],
 winTitle:'Oběd přežil!',win:'Svíčková dýchá, drží pohromadě a dokonce voní. Tvoje ruce, Ediho laborka a hodně mluvení: tomuhle se říká sehraný tým. Až se doma zase něco připálí, víte, jak na to.'})});
})();
