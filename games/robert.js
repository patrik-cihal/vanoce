(()=>{
/* Směry: 0 sever, 1 východ, 2 jih, 3 západ. Trubka = bitová maska otevřených konců. */
const DX=[0,1,0,-1],DY=[-1,0,1,0],TAU=Math.PI*2,HP=Math.PI/2;
const CFG=[
  {c:4,r:5,s:78,y0:120,time:70,targets:['bowl','bowl'],min:9,max:14,far:4,lock:0,speed:7},
  {c:5,r:6,s:66,y0:120,time:100,targets:['rad','rad','rad'],min:16,max:23,far:6,lock:4,speed:8},
  {c:6,r:7,s:58,y0:118,time:140,targets:['rad','bottle','bowl'],min:23,max:33,far:4,lock:0,speed:9}];
const WATER={hot:['#ff4a33','#ffd0ba'],cold:['#2fb0fb','#dcf5ff'],mix:['#a884dc','#eadcff']};
const LOSE=[
  ['Čas vypršel. Kočky už sepisují stížnost.','Misky zůstaly suché. Kočky tě pozorují. Obě.','Kočky to vzdaly a jdou žebrat k sousedům.'],
  ['Čas vypršel a panelák si obléká druhý svetr.','Topení zůstalo studené. Sousedé klepou na trubky.','Ve třetím patře už bruslí po chodbě.'],
  ['Čas vypršel. Vnuk zatím usnul, zkus to potichu znovu.','Koupel se odkládá. Vnukovi to překvapivě nevadí.','Kachnička zůstala na suchu. Ještě jednou!']];
let L,lv,cell,src,tg,bath,X0,Y0,time,left,ph,pt,T,P,mixed,mixSaid,lastTick,wallT,solution,finaleT,giggle,taps,hintI;
const bits=m=>(m&1)+(m>>1&1)+(m>>2&1)+(m>>3&1),rot=m=>((m<<1)|(m>>3))&15,has=(m,d)=>m>>d&1;
const ease=x=>1-Math.pow(1-clamp(x,0,1),3),back=x=>{x=clamp(x,0,1);const c=1.9;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const lerp=(a,b,q)=>a.map((v,i)=>Math.round(v+(b[i]-v)*q)),rgb=a=>`rgb(${a})`;
const cx=i=>X0+(i%L.c+.5)*L.s,cy=i=>Y0+(Math.floor(i/L.c)+.5)*L.s;
const nb=(i,d)=>{const x=i%L.c+DX[d],y=Math.floor(i/L.c)+DY[d];return x<0||y<0||x>=L.c||y>=L.r?-1:y*L.c+x};
const lin=(x0,y0,x1,y1,...st)=>{const g=ctx.createLinearGradient(x0,y0,x1,y1);st.forEach((c,i)=>g.addColorStop(i/(st.length-1),c));return g};
const ell=(x,y,a,b,col,r=0)=>{ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,y,a,b,r,0,TAU);ctx.fill()};

/* ---------- generování: náhodný strom z každého zdroje, řešení vždy existuje ---------- */
function grow(roots){
  const n=L.c*L.r,own=Array(n).fill(-1),par=Array(n).fill(-1),dep=Array(n).fill(0),m=Array(n).fill(0),act=roots.map(r=>[r]);
  roots.forEach((r,k)=>{own[r]=k;m[r]=1});
  while(act.some(a=>a.length)){
    const k=pick(act.map((a,i)=>i).filter(i=>act[i].length)),a=act[k],j=Math.random()<.6?a.length-1:ri(0,a.length-1),i=a[j];
    const o=[0,1,2,3].filter(d=>{const q=nb(i,d);return q>=0&&own[q]<0});
    if(bits(m[i])>2||!o.length){a.splice(j,1);continue}
    const d=pick(o),q=nb(i,d);own[q]=k;par[q]=i;dep[q]=dep[i]+1;m[i]|=1<<d;m[q]|=1<<(d+2)%4;a.push(q);
  }
  return{own,par,dep,m};
}
function generate(){
  for(let tries=0;;tries++){
    const relax=Math.floor(tries/400);let roots,temps,outs=[];
    if(lv<2){roots=[ri(0,L.c-1)];temps=[lv?'hot':'cold']}
    else{const f=Math.random()<.5;roots=[ri(0,1),ri(4,5)];temps=f?['cold','hot']:['hot','cold'];outs=[36+ri(1,2),36+ri(3,4)]}
    const g=grow(roots);
    if(outs.some((o,k)=>g.own[o]!==k||bits(g.m[o])>2))continue;
    const need=Array(L.c*L.r).fill(0),kinds=Array(L.c*L.r).fill(null);let ok=true;
    const walk=i=>{while(g.par[i]>=0){const p=g.par[i],d=[0,1,2,3].find(d=>nb(i,d)===p);need[i]|=1<<d;need[p]|=1<<(d+2)%4;i=p}need[i]|=1};
    outs.forEach(o=>{need[o]|=4;walk(o)});
    const used=[];
    for(const kind of L.targets){
      const k=lv<2?0:temps.indexOf(kind==='bowl'?'cold':'hot');
      const lf=g.m.map((m,i)=>i).filter(i=>g.own[i]===k&&!roots.includes(i)&&!outs.includes(i)&&bits(g.m[i])===1&&g.dep[i]>=L.far-relax&&used.every(u=>Math.abs(u%L.c-i%L.c)+Math.abs((u/L.c|0)-(i/L.c|0))>1)).sort((a,b)=>g.dep[b]-g.dep[a]);
      if(!lf.length){ok=false;break}
      const i=lf[ri(0,Math.min(1,lf.length-1))];used.push(i);kinds[i]=kind;walk(i);
    }
    if(!ok)continue;
    const len=need.filter(Boolean).length;if(len<L.min-relax||len>L.max+relax)continue;
    src=roots.map((i,k)=>({i,temp:temps[k]}));solution=need;
    const mid=shuffle(need.map((m,i)=>i).filter(i=>need[i]&&!kinds[i]&&!roots.includes(i))),lock=new Set();
    for(const i of mid)if(lock.size<L.lock+(L.lock?G.ease:0)&&![0,1,2,3].some(d=>lock.has(nb(i,d))))lock.add(i);
    cell=need.map((m,i)=>({m:m||(Math.random()<.42?3:Math.random()<.57?5:7),kind:kinds[i],lock:lock.has(i),a:0,pop:0,wob:0,f:0,on:null,from:-1,par:-1,vis:null}));
    tg=used.map((i,k)=>({i,kind:kinds[i],k,q:0,done:false,temp:kinds[i]==='bowl'?'cold':'hot',pop:0}));
    bath=outs.length?{in:outs.map((i,k)=>({i,temp:temps[k],q:0,on:false})),done:false,pop:0}:null;
    for(let s=0;s<200;s++){
      cell.forEach((c,i)=>{if(c.lock||(need[i]&&Math.random()<G.ease*.1)){if(need[i])c.m=need[i];return}for(let k=ri(0,3);k--;)c.m=rot(c.m)});
      net();
      if(!tg.some(fine)&&!mixed&&!(bath&&bath.in.some(b=>b.on))&&cell.filter(c=>c.on).length<5&&(s>120||need.filter((m,i)=>m&&!cell[i].lock&&cell[i].m!==m).length>=(.6-G.ease*.1)*need.filter((m,i)=>m&&!cell[i].lock).length)){
        hintI=need.findIndex((m,i)=>m&&!cell[i].lock&&cell[i].m!==m&&i<L.c*3);return}
    }
  }
}
/* kam se voda dostane */
function net(){
  const was=mixed;
  cell.forEach(c=>{c.on=null;c.par=-1;c.from=-1});
  const flood=s=>{const seen=new Set();if(!has(cell[s.i].m,0))return seen;const q=[s.i];seen.add(s.i);
    while(q.length){const i=q.shift();for(let d=0;d<4;d++){if(!has(cell[i].m,d))continue;const j=nb(i,d);if(j<0||seen.has(j)||!has(cell[j].m,(d+2)%4))continue;seen.add(j);q.push(j);if(!cell[j].on){cell[j].par=i;cell[j].from=(d+2)%4}}}return seen};
  mixed=false;
  for(const s of src){const set=flood(s);if(set.size&&!cell[s.i].on){cell[s.i].from=0;cell[s.i].par=-1}for(const i of set){const c=cell[i];if(c.on&&c.on!==s.temp){c.on='mix';mixed=true}else c.on=s.temp}}
  if(bath)for(const b of bath.in)b.on=cell[b.i].on===b.temp&&!!has(cell[b.i].m,2);
  if(mixed&&!was&&ph===0&&taps){beep(210,.25,'sine',.12);beep(160,.3,'sine',.12,.12);if(T-mixSaid>7){mixSaid=T;toast('Vody se smíchaly, rozpoj je!',1800)}}
}
const fine=t=>cell[t.i].on===t.temp;
const solved=()=>tg.every(fine)&&(!bath||bath.in.every(b=>b.on));

/* ---------- částice ---------- */
const add=(k,x,y,o)=>{if(P.length<170)P.push({k,x,y,vx:0,vy:0,t:1,r:4,...o,T:(o&&o.t)||1})};
const steam=(x,y,n=1)=>{for(let i=0;i<n;i++)add('steam',x+rnd(-5,5),y,{vx:rnd(-9,9),vy:rnd(-34,-16),t:rnd(.8,1.6),r:rnd(5,10)})};
const love=(x,y)=>add('heart',x,y,{vx:rnd(-14,14),vy:rnd(-50,-30),t:1.5,r:rnd(12,18)});
const spark=(x,y,n)=>{for(let i=0;i<n;i++){const a=rnd(0,TAU),v=rnd(40,110);add('spark',x+Math.cos(a)*L.s*.3,y+Math.sin(a)*L.s*.3,{vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:rnd(.2,.38),r:rnd(1,2)})}};
function anim(dt){
  T+=dt;
  for(const p of P){p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.k==='drop')p.vy+=420*dt;if(p.k==='bub')p.x+=Math.sin(T*3+p.r)*12*dt}
  P=P.filter(p=>p.t>0);
  for(const c of cell){c.a*=Math.exp(-dt*17);if(Math.abs(c.a)<.004)c.a=0;c.pop=Math.max(0,c.pop-dt*4.5);c.wob=Math.max(0,c.wob-dt*2.8)}
  for(const t of tg)t.pop=Math.max(0,t.pop-dt*2);if(bath)bath.pop=Math.max(0,bath.pop-dt*2);
  if(finaleT>=0){finaleT+=dt;
    if(Math.random()<dt*7)add('bub',rnd(60,340),rnd(400,430),{vy:rnd(-75,-40),t:rnd(2,4),r:rnd(5,14)});
    if(Math.random()<dt*2.5&&finaleT>1)love(rnd(130,270),rnd(270,330));
    if(finaleT>.9&&Math.random()<dt*14){const s=pick([-1,1]);add('drop',200+s*82,392,{vx:s*rnd(20,120),vy:rnd(-190,-80),t:.8,r:rnd(2,4),c:'#c9f0ff'})}}
}
function water(dt){
  const go=G.t>.8;
  cell.forEach(c=>{
    if(c.on&&go){const p=c.par;if(p<0||cell[p].f>=1||c.f>.02){const o=c.f;c.vis=c.on;c.f=Math.min(1,c.f+dt*L.speed);if(o<1&&c.f>=1&&ph===0)beep(300+Math.random()*160,.04,'sine',.035)}}
    else c.f=Math.max(0,c.f-dt*3.5)});
  /* otevřené konce prskají */
  cell.forEach((c,i)=>{if(c.f<1||!c.on||c.kind)return;for(let d=0;d<4;d++)if(has(c.m,d)&&d!==c.from){const j=nb(i,d);if(j>=0&&has(cell[j].m,(d+2)%4))continue;
    if(bath&&d===2&&bath.in.some(b=>b.i===i))continue;
    if(Math.random()<dt*13){const h=L.s*.42;add('drop',cx(i)+DX[d]*h,cy(i)+DY[d]*h,{vx:DX[d]*rnd(20,80)+rnd(-28,28),vy:DY[d]*rnd(20,70)-rnd(0,50),t:.45,r:rnd(1.5,3.2),c:WATER[c.vis][Math.random()<.5?0:1]})}
    if(c.vis==='hot'&&Math.random()<dt*1.6)steam(cx(i)+DX[d]*L.s*.4,cy(i)+DY[d]*L.s*.4)}});
  if(G.t>.8&&Math.random()<dt*1.5){const s=src.find(s=>s.temp==='hot');if(s)steam(clamp(cx(s.i),48,352)+24,44)}
  for(const t of tg){const c=cell[t.i],ok=fine(t)&&c.f>=1;t.q=clamp(t.q+(ok?dt*1.3:-dt*.9),0,1);
    if(ok&&t.q<1&&t.kind==='bowl'&&Math.random()<dt*20)add('drop',cx(t.i)+rnd(-9,9),cy(t.i)-7,{vx:rnd(-40,40),vy:rnd(-90,-40),t:.4,r:rnd(1.5,2.5),c:'#c9f0ff'});
    if(t.q>=1&&!t.done){t.done=true;t.pop=1;good();burst(cx(t.i),cy(t.i),t.temp==='hot'?'#ffb27a':'#9be0ff',16)}else if(t.q<.5)t.done=false;
    if(t.done&&t.temp==='hot'&&Math.random()<dt*2.4)steam(cx(t.i),cy(t.i)-L.s*.25)}
  if(bath){let all=true;for(const b of bath.in){const ok=b.on&&cell[b.i].f>=1;b.q=clamp(b.q+(ok?dt*.9:-dt*.5),0,1);if(b.q<1)all=false;
      if(ok&&Math.random()<dt*9)add('drop',cx(b.i)+rnd(-6,6),580,{vx:rnd(-50,50),vy:rnd(-90,-30),t:.4,r:2,c:WATER[b.temp][1]})}
    if(all&&!bath.done){bath.done=true;bath.pop=1;good();burst(200,580,'#9be0ff',24)}else if(!all)bath.done=false;
    if(bath.done&&Math.random()<dt*4)steam(rnd(130,270),570)}
}

/* ---------- mezipaměť: nakresli jednou, pak jen kopíruj ---------- */
let bank={},bankK=0,bgDirty=true;
function bake(name,w,h,ox,oy,fn){
  const k=cv._k,e=document.createElement('canvas');e.width=Math.ceil(w*k);e.height=Math.ceil(h*k);
  ctx.save();ctx.globalAlpha=1;ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);ctx.setTransform(k,0,0,k,ox*k,oy*k);fn();ctx.restore();
  e.getContext('2d').drawImage(cv,0,0);bank[name]={e,w:e.width/k,h:e.height/k,ox,oy}}
const put=(name,x=0,y=0)=>{const b=bank[name];ctx.drawImage(b.e,x-b.ox,y-b.oy,b.w,b.h)};
function prep(){
  if(bankK!==cv._k){bank={};bankK=cv._k;bgDirty=true}
  const s=L.s,m=s/2+5;
  if(!bank['p'+s+'_5_0'])for(const R of[0,1]){if(R&&!L.lock)continue;for(let q=1;q<15;q++){bake(`p${s}_${q}_${R}`,m*2,m*2,m,m,()=>pipeBase(q,s,R));bake(`f${s}_${q}_${R}`,m*2,m*2,m,m,()=>pipeTop(q,s,R))}}
  if(bgDirty){bgDirty=false;bake('bg',W,H,0,0,()=>{room();board()});if(lv===2)bake('fin',W,H,0,0,finaleBg)}
}

/* ---------- trubky ---------- */
function seg(a,b,s){ /* cesta z konce a do konce b, vrací délku */
  const h=s/2,r=s*.3;ctx.beginPath();ctx.moveTo(DX[a]*h,DY[a]*h);
  if(b<0){ctx.lineTo(0,0);return h}
  if((a+2)%4===b){ctx.lineTo(DX[b]*h,DY[b]*h);return s}
  ctx.arcTo(0,0,DX[b]*h,DY[b]*h,r);ctx.lineTo(DX[b]*h,DY[b]*h);return 2*(h-r)+r*HP}
const dirs=m=>[0,1,2,3].filter(d=>has(m,d));
function lines(m){const ds=dirs(m);if(ds.length===2)return[ds];if(ds.length===3){const st=ds.find(d=>!ds.includes((d+2)%4));return[[(st+1)%4,(st+3)%4],[st,-1]]}return ds.map(d=>[d,-1])}
const stroke=(ls,s,lw,col,ox=0,oy=0)=>{ctx.save();ctx.translate(ox,oy);ctx.strokeStyle=col;ctx.lineWidth=lw;for(const[a,b]of ls){seg(a,b,s);ctx.lineCap=b<0?'round':'butt';ctx.stroke()}ctx.restore()};
function pipeBase(m,s,R){
  const ls=lines(m),w=s*.33,u=s/66;
  ctx.save();ctx.beginPath();ctx.rect(-s/2,-s/2,s+4,s+5);ctx.clip();ctx.filter='none';for(const[o,a]of[[2,.16],[3.5,.13],[5,.09]])stroke(ls,s,w+4,`rgba(0,0,0,${a*1.6})`,o*.6*u,o*u);ctx.restore();
  ctx.save();ctx.beginPath();ctx.rect(-s/2,-s/2,s,s);ctx.clip();
  stroke(ls,s,w+3.5,R?'#1d110c':'#331509');
  const cols=R?['#4b2a1c','#6d4230','#8a5640','#a56f52','#7a4b36']:['#7c3917','#a9592b','#cf7c43','#f2ab76','#ffdcb8'];
  stroke(ls,s,w,cols[0]);stroke(ls,s,w*.84,cols[1],-w*.05,-w*.06);stroke(ls,s,w*.68,cols[2],-w*.1,-w*.11);stroke(ls,s,w*.5,cols[3],-w*.15,-w*.16);if(!R)stroke(ls,s,w*.36,cols[4],-w*.2,-w*.22);
  /* skleněný průhled */
  stroke(ls,s,w*.6,R?'#3b2116':'#6d3014');stroke(ls,s,w*.5,'#140b0a');stroke(ls,s,w*.2,'#2c1c1a',w*.08,w*.08);
  if(R)for(const[x,y,r]of[[-.17,.03,2.6],[.15,-.1,2],[.05,.17,1.8],[-.06,-.17,2.2],[.18,.13,1.5]])circ(x*s,y*s,r*u,'#cf7438aa');
  ctx.restore()}
function pipeTop(m,s,R){
  const ls=lines(m),w=s*.33;ctx.save();ctx.beginPath();ctx.rect(-s/2,-s/2,s,s);ctx.clip();stroke(ls,s,w*.09,R?'#ffffff33':'#ffffff70',-w*.12,-w*.13);ctx.restore();
  for(const d of dirs(m)){ctx.save();ctx.rotate(d*HP);const y=-s/2+.5,fw=w+9,fl=d>1,c=R?['#3d2217','#a0664a','#4d2c1e']:['#7a3a1a','#ffd9b3','#7a3a1a'],g=ctx.createLinearGradient(fl?fw/2:-fw/2,0,fl?-fw/2:fw/2,0);
    g.addColorStop(0,c[0]);g.addColorStop(.32,c[1]);g.addColorStop(1,c[2]);rr(-fw/2,y,fw,s*.13,2.5,g,'#2c140a',1.2);line(-fw/2+3,y+s*.09,fw/2-3,y+s*.09,'#0003',1.2);
    for(const q of[-1,1])circ(q*(fw/2-3.2),y+s*.06,1.5,R?'#2a1710':'#fff0dc','#5a2a12',.6);ctx.restore()}}
function flow(c,s){
  const ds=dirs(c.m),w=s*.33*.5,[a,b]=WATER[c.vis],alive=!!c.on,from=alive&&ds.includes(c.from)?c.from:ds[0],out=ds.filter(d=>d!==from);
  ctx.save();ctx.lineCap='butt';if(!alive)ctx.globalAlpha*=c.f;const f=alive?c.f:1;
  const go=(p,q,k,rev)=>{if(k<=0)return;let n;
    if(rev&&k<1){n=s/2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(DX[p]*n,DY[p]*n)}else n=seg(p,q,s);
    ctx.lineDashOffset=0;ctx.setLineDash(k<1?[n*k,n*2]:[]);ctx.lineWidth=w;ctx.strokeStyle=a;ctx.lineCap=q<0&&k>=1?'round':'butt';ctx.stroke();
    if(k<1){ctx.lineWidth=w*.5;ctx.strokeStyle=b;ctx.setLineDash([0,Math.max(0,n*k-w*.7),w*.7,n*2]);ctx.stroke()}
    else if(alive){const e=s/6;ctx.lineCap='round';ctx.lineDashOffset=(rev?1:-1)*(T*s*1.7%(e*3));ctx.lineWidth=w*.42;ctx.strokeStyle=b;ctx.setLineDash([e*.55,e*2.45]);ctx.stroke();
      ctx.lineWidth=w*.2;ctx.strokeStyle='#fff';ctx.setLineDash([.1,e*1.5-.1]);ctx.stroke()}};
  if(ds.length===2)go(from,out[0],f);
  else{go(from,-1,Math.min(1,f*2));for(const d of out)go(d,-1,f*2-1,true)}
  ctx.setLineDash([]);ctx.lineDashOffset=0;ctx.restore()}

/* ---------- cíle ---------- */
function bowl(x,y,s,q,col){
  ctx.save();ctx.translate(x,y);ctx.scale(s/60,s/60);
  ell(1,18,28,6,'#0006');
  ctx.fillStyle=lin(-26,0,26,0,col[1],col[0],col[0],col[1]);ctx.strokeStyle='#1d1310';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-21,-7);ctx.lineTo(-27,16);ctx.quadraticCurveTo(0,24,27,16);ctx.lineTo(21,-7);ctx.closePath();ctx.fill();ctx.stroke();
  line(-19,-1,-23,14,'#fff5',3);ell(-2,9,8,4.4,'#fff6e6');ctx.beginPath();ctx.moveTo(5,9);ctx.lineTo(12,4);ctx.lineTo(12,14);ctx.fill();circ(-6,8,1,col[1]);
  ctx.fillStyle='#2b1c18';ctx.beginPath();ctx.ellipse(0,-7,21,7.5,0,0,TAU);ctx.fill();ctx.lineWidth=2.6;ctx.strokeStyle=col[0];ctx.stroke();
  if(q>0){ctx.save();ctx.beginPath();ctx.ellipse(0,-7,19.6,6.3,0,0,TAU);ctx.clip();ell(0,-7+(1-q)*8,20*(.5+.5*q),6.4,'#4dbdf7');
    ctx.strokeStyle='#d3f2ff';ctx.lineWidth=1.5;for(const o of[0,9]){const r=(T*14+o)%18;ctx.globalAlpha=1-r/18;ctx.beginPath();ctx.ellipse(0,-7+(1-q)*8,r,r*.32,0,0,TAU);ctx.stroke()}ctx.restore()}
  ctx.restore()}
function rad(x,y,s,q){
  ctx.save();ctx.translate(x,y);ctx.scale(s/60,s/60);
  if(q>0){const g=ctx.createRadialGradient(0,0,8,0,0,40);g.addColorStop(0,`rgba(255,140,60,${.6*q})`);g.addColorStop(1,'rgba(255,140,60,0)');ctx.fillStyle=g;ctx.fillRect(-40,-40,80,80)}
  const A=rgb(lerp([226,236,244],[255,190,128],q)),B=rgb(lerp([122,142,162],[206,78,36],q));
  rr(-25,-17,54,38,5,'#0005');for(let i=0;i<5;i++)rr(-26+i*10.6,-19,9.6,38,4.5,lin(-26+i*10.6,0,-16.4+i*10.6,0,B,A,B),'#1c2530',1.5);
  rr(-27,-13,54,5,2,B,'#1c2530',1);rr(-27,9,54,5,2,B,'#1c2530',1);circ(26,-15,4.5,'#f5f1e8','#1c2530',1.3);
  if(q>.6)for(let i=0;i<3;i++){const o=(T*.8+i*.33)%1;ctx.globalAlpha=(1-o)*(q-.6)*2;ctx.strokeStyle='#ffd9a8';ctx.lineWidth=2.2;ctx.lineCap='round';ctx.beginPath();for(let k=0;k<5;k++)ctx.lineTo(-14+i*14+Math.sin(k*1.4+T*5)*2.5,-22-o*12-k*2);ctx.stroke();ctx.globalAlpha=1}
  if(q<.5){ctx.globalAlpha=1-q*2;ctx.fillStyle='#f4fbff';for(let i=0;i<6;i++){const u=-24+i*9;ctx.beginPath();ctx.moveTo(u-3,19);ctx.lineTo(u+3,19);ctx.lineTo(u,25+i%3*3);ctx.fill()}rr(-28,-23,52,6,3,'#f4fbff')}
  ctx.restore()}
function bottle(x,y,s,q){
  ctx.save();ctx.translate(x,y);ctx.scale(s/60,s/60);ell(1,25,15,4,'#0006');
  ctx.fillStyle='#e9b27a';ctx.strokeStyle='#2a1c18';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-7,-17);ctx.quadraticCurveTo(-6,-22,-3,-23);ctx.quadraticCurveTo(-3,-29,0,-29);ctx.quadraticCurveTo(3,-29,3,-23);ctx.quadraticCurveTo(6,-22,7,-17);ctx.closePath();ctx.fill();ctx.stroke();
  rr(-13,-12,26,37,8,'#d3e9f2','#2a1c18');ctx.save();rr(-11.8,-10.8,23.6,34.6,7);ctx.clip();ctx.fillStyle=lin(-12,0,12,0,'#fff',rgb(lerp([214,224,234],[255,234,196],q)));ctx.fillRect(-13,-2-q*3,26,32);ell(0,-2-q*3+Math.sin(T*3)*.6,13,2,'#fff');ctx.restore();
  for(let i=0;i<4;i++)line(4,3+i*5,9,3+i*5,'#7fa6b8',1.6);line(-8,-5,-8,14,'#fffc',2.4);rr(-15,-18,30,8,3,rgb(lerp([120,160,190],[238,104,74],q)),'#2a1c18');
  ctx.restore()}
function badge(x,y,t,bad){const k=bad?1.1+.2*Math.sin(T*12):1;ctx.save();ctx.translate(x,y);ctx.scale(k,k);circ(0,0,9.5,t==='hot'?'#d93a26':'#1a7cc2','#fff',1.8);txt(t==='hot'?'T':'S',0,.8,12.5,'#fff','center',800);ctx.restore()}
function check(x,y,k){ctx.save();ctx.translate(x,y);ctx.scale(k,k);circ(0,0,9.5,'#37944f','#fff',1.8);ctx.beginPath();ctx.moveTo(-4,0);ctx.lineTo(-1,3.5);ctx.lineTo(4.5,-3.5);ctx.strokeStyle='#fff';ctx.lineWidth=2.6;ctx.lineCap='round';ctx.stroke();ctx.restore()}
const BOWLS=[['#ee7a54','#a63e24'],['#58b39a','#2b7462']],mini=(t,x,y,s)=>t.kind==='bowl'?bowl(x,y,s,t.q,BOWLS[t.k%2]):t.kind==='rad'?rad(x,y,s,t.q):bottle(x,y,s,t.q);

/* ---------- postavy ---------- */
function cat(x,y,s,fur,dark,o={}){ /* sedící kočka, y = podlaha */
  const bl=o.happy||Math.sin(T*.9+x)>.985,br=Math.sin(T*2+x)*1.2,look=o.look||0,tw=Math.sin(T*(o.happy?5:1.8)+x)*11;
  ctx.save();ctx.translate(x,y);ctx.scale(s*(o.flip?-1:1),s);ctx.lineCap='round';
  ell(0,0,32,6,'#0005');
  ctx.strokeStyle=dark;ctx.lineWidth=10.5;ctx.beginPath();ctx.moveTo(18,-7);ctx.bezierCurveTo(44,-4,46,-28,36+tw,-42);ctx.stroke();ctx.strokeStyle=fur;ctx.lineWidth=7;ctx.stroke();
  ctx.fillStyle=lin(-26,-40,20,0,fur,fur,dark);ctx.beginPath();ctx.moveTo(-12,-42);ctx.bezierCurveTo(-32,-22,-30,0,-18,0);ctx.lineTo(18,0);ctx.bezierCurveTo(30,0,32,-22,12,-42);ctx.fill();
  for(const q of[-1,1])for(let i=0;i<3;i++)line(q*(23-i*.6),-10-i*7,q*(15-i),-12-i*7,dark,2.6);
  ell(0,-20,10,16,'#fff3e0');for(const q of[-9,9]){ell(q,-2,7.5,4.5,'#fff3e0');line(q-2,-1.5,q-2,1,'#b98d6f',1);line(q+2,-1.5,q+2,1,'#b98d6f',1)}
  if(o.collar){ctx.strokeStyle=o.collar;ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,-45,14,.35,Math.PI-.35);ctx.stroke();circ(0,-30,3.6,'#ffd35c','#8b6215',1)}
  ctx.translate(look*2,-52+br);ctx.rotate(o.tilt||0);
  for(const q of[-1,1]){const e=q>0?Math.max(0,Math.sin(T*1.7+x)-.93)*30:0;ctx.fillStyle=dark;ctx.beginPath();ctx.moveTo(q*20,-4);ctx.quadraticCurveTo(q*21,-20,q*18+e,-28);ctx.quadraticCurveTo(q*9,-23,q*3,-15);ctx.fill();ctx.fillStyle='#f3a7a0';ctx.beginPath();ctx.moveTo(q*16.5,-10);ctx.lineTo(q*16+e*.8,-22);ctx.lineTo(q*8,-15);ctx.fill()}
  const g=ctx.createRadialGradient(-6,-8,4,0,0,24);g.addColorStop(0,fur);g.addColorStop(.72,fur);g.addColorStop(1,dark);ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,22,18.5,0,0,TAU);ctx.fill();
  for(const q of[-5,0,5])line(q,-16.5,q*.8,-10.5,dark,2.6);for(const q of[-1,1]){line(q*21,-1,q*17,0,dark,2);line(q*20,5,q*17,5,dark,2)}
  ell(0,7.5,10,7.5,'#fff3e0');
  for(const q of[-1,1]){if(bl){ctx.strokeStyle='#2b1a14';ctx.lineWidth=2.2;ctx.beginPath();ctx.arc(q*9,0,4.5,Math.PI*1.1,Math.PI*1.9);ctx.stroke()}else{ell(q*9,-2,5.8,6.2,'#3a241a');ell(q*9,-2,5,5.4,'#dff07c');ell(q*9+look*2,-2+(o.up||0),2.6,4.4,'#1d1512');circ(q*9+look*2+1.2,-4.4,1.3,'#fff')}
    line(q*10,7,q*27,4,'#fffb',1);line(q*10,9,q*27,11,'#fffb',1)}
  ctx.fillStyle='#e07b78';ctx.beginPath();ctx.moveTo(-3,4);ctx.lineTo(3,4);ctx.lineTo(0,7);ctx.fill();ctx.strokeStyle='#5a3527';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(-3,8,3,0,Math.PI);ctx.stroke();ctx.beginPath();ctx.arc(3,8,3,0,Math.PI);ctx.stroke();
  ctx.restore()}
function baby(x,y,s,o={}){ /* y = střed hlavy */
  const laugh=o.laugh||0,sk='#ffd3b3',sd='#eda47c';ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.lineCap='round';
  if(o.body){ell(0,55,33,34,lin(0,20,0,80,sk,sd));ctx.strokeStyle='#d98a63';ctx.lineWidth=2;ctx.beginPath();ctx.arc(-11,44,7,.4,2.4);ctx.stroke();ctx.beginPath();ctx.arc(11,44,7,.7,2.7);ctx.stroke();
    for(const q of[-1,1]){const w=Math.sin(T*9+q)*8*laugh;ctx.strokeStyle=sd;ctx.lineWidth=19.5;ctx.beginPath();ctx.moveTo(q*25,42);ctx.quadraticCurveTo(q*48,46,q*56,28-w);ctx.stroke();ctx.strokeStyle=sk;ctx.lineWidth=16;ctx.stroke();for(const f of[-.8,-.1,.6])circ(q*57+Math.sin(f)*9,16-w-Math.cos(f)*2,4,sk,sd,1);circ(q*57,24-w,9.5,sk)}}
  if(o.towel){ctx.fillStyle=lin(-40,0,40,0,'#ffffff','#cfe4f2');ctx.beginPath();ctx.moveTo(-30,60);ctx.bezierCurveTo(-52,20,-38,-42,0,-46);ctx.bezierCurveTo(38,-42,52,20,30,60);ctx.closePath();ctx.fill();ctx.strokeStyle='#7fb7de';ctx.lineWidth=3;ctx.stroke();for(const q of[-1,1]){circ(q*27,-37,10,'#eaf6ff','#7fb7de',3);circ(q*27,-37,4.5,'#ffc2c2')}line(0,36,0,60,'#a9cfe8',2.5)}
  for(const q of[-1,1]){circ(q*33,3,7.5,sk,sd,1.5);circ(q*33,3,3.5,sd)}
  const g=ctx.createRadialGradient(-9,-13,5,0,0,38);g.addColorStop(0,'#fff0e2');g.addColorStop(.65,sk);g.addColorStop(1,sd);ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,34,32,0,0,TAU);ctx.fill();
  ctx.strokeStyle='#9a6137';ctx.lineWidth=3;ctx.beginPath();ctx.arc(2,-31,6,Math.PI*.6,Math.PI*2.1);ctx.stroke();ctx.beginPath();ctx.arc(-5,-30,4,Math.PI*.9,Math.PI*2);ctx.stroke();
  for(const q of[-1,1]){circ(q*20,10,7.5,'#ff85735c');ctx.strokeStyle='#b57a50';ctx.lineWidth=2;ctx.beginPath();ctx.arc(q*13,-7-laugh*2,5,Math.PI*1.25,Math.PI*1.75);ctx.stroke();
    if(laugh>.5||Math.sin(T*1.1)>.985){ctx.strokeStyle='#4a2c20';ctx.lineWidth=2.8;ctx.beginPath();ctx.arc(q*13,3,5.5,1.12*Math.PI,1.88*Math.PI);ctx.stroke()}
    else{circ(q*13,0,5.4,'#33211c');circ(q*13+1.6,-1.8,2,'#fff');circ(q*13-1.6,1.8,1,'#fff')}}
  ell(0,7,3.2,2.5,sd);
  if(laugh>0){const h=4+7*laugh*(.7+.3*Math.sin(T*10));ctx.fillStyle='#8e2f35';ctx.beginPath();ctx.moveTo(-10,13);ctx.quadraticCurveTo(0,15,10,13);ctx.quadraticCurveTo(8,13+h*1.5,0,13+h*1.5);ctx.quadraticCurveTo(-8,13+h*1.5,-10,13);ctx.fill();ell(0,11.5+h,4.5,2.4,'#f58a8a');rr(-2.2,13.6,4.4,3.4,1,'#fff')}
  else{ctx.strokeStyle='#8e4a3c';ctx.lineWidth=2.2;ctx.beginPath();ctx.arc(0,12,5,.15*Math.PI,.85*Math.PI);ctx.stroke()}
  ctx.restore()}
function duck(x,y,s,r=0){if(s<=0)return;ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.scale(s,s);ctx.strokeStyle='#8a5a08';ctx.lineWidth=1.5;ctx.fillStyle=lin(0,-20,0,14,'#ffe566','#f7b21c');ctx.beginPath();ctx.moveTo(-20,-2);ctx.quadraticCurveTo(-24,-12,-15,-7);ctx.quadraticCurveTo(-4,-10,3,-7);ctx.quadraticCurveTo(22,-8,18,4);ctx.quadraticCurveTo(12,14,-4,13);ctx.quadraticCurveTo(-18,12,-20,-2);ctx.fill();ctx.stroke();
  circ(9,-14,10,'#ffdc4a','#8a5a08',1.5);circ(6,-18,3,'#fff8');ctx.fillStyle='#f58220';ctx.beginPath();ctx.moveTo(17,-16);ctx.lineTo(28,-12);ctx.lineTo(17,-9);ctx.closePath();ctx.fill();ctx.stroke();circ(12,-17,2,'#241a10');circ(12.7,-17.7,.7,'#fff');ctx.strokeStyle='#d99c14';ctx.lineWidth=2;ctx.beginPath();ctx.arc(-3,0,7,.2,2.6);ctx.stroke();ctx.restore()}

/* ---------- pozadí ---------- */
function tilesBg(sz,h,a){for(let y=0,r=0;y<h;y+=sz,r++)for(let x=-sz/2*(r%2);x<W;x+=sz){const v=((x*7+y*13)%5+5)%5;rr(x+1,y+1,sz-2,sz-2,3,v<2?a[0]:v<4?a[1]:a[2]);ctx.fillStyle='#ffffff14';ctx.fillRect(x+4,y+2.5,sz-8,1.6)}}
function light(x,y,r,col){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'#0000');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
function wood(y,h){ctx.fillStyle=lin(0,y,0,y+h,'#a06a42','#5a351f');ctx.fillRect(0,y,W,h);for(let i=0;i<9;i++){const x=i*52-10;line(x,y,x+(x-200)*.25,y+h,'#3a1f1055',1.6);line(x+20,y+6,x+22+(x-180)*.15,y+h*.7,'#ffffff10',1.5)}}
function room(){
  if(lv===0){grad('#17323c','#122932');tilesBg(40,596,['#2f6470','#2a5a66','#356e79']);
    ctx.fillStyle='#e9d9bd';ctx.fillRect(0,586,W,9);ctx.fillStyle='#b99d74';ctx.fillRect(0,594,W,2.5);wood(596,44);
    light(200,40,330,'#ffd9a040')}
  else if(lv===1){grad('#6a7788','#4e5a6a','#3a4451');for(let i=0;i<420;i++){const x=i*97.3%W,y=i*61.7%H;ctx.fillStyle=i%3?'#0000001c':'#ffffff16';ctx.fillRect(x,y,2+i%3,1.6)}
    for(const y of[114,519]){line(0,y,W,y,'#0006',4);line(0,y+3,W,y+3,'#ffffff1c',1.5)}for(const[x,y]of[[8,106],[392,106],[8,527],[392,527]])circ(x,y,3.5,'#2c343d','#8e9aa6',1);
    light(200,60,340,'#cfe4ff30');light(200,640,260,'#8fb8ff22')}
  else{grad('#1d4150','#173643');tilesBg(34,612,['#3f8296','#3a788c','#4690a3']);ctx.fillStyle='#e0f1f3';ctx.fillRect(0,606,W,5);ctx.fillStyle=lin(0,611,0,640,'#4d7f8c','#2a4c57');ctx.fillRect(0,611,W,29);
    ell(200,632,150,9,'#c94f63');ctx.strokeStyle='#ffd9c9';ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(200,632,142,6.5,0,0,TAU);ctx.stroke();light(200,60,340,'#ffe9c040')}
  const g=ctx.createRadialGradient(200,320,210,200,320,430);g.addColorStop(0,'#0000');g.addColorStop(1,'#000a');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.fillStyle=lin(0,0,0,118,'#0b161cc0','#0b161c00');ctx.fillRect(0,0,W,118)}
function board(){
  const s=L.s,x=X0-8,y=Y0-6,w=L.c*s+16,h=L.r*s+12;
  rr(x+2,y+5,w,h,13,'#0006');rr(x,y,w,h,13,lin(x,y,x+w,y+h,'#8fa3ad','#4a5d68','#77909c'),'#0f1c23',2);rr(x+4,y+4,w-8,h-8,9,'#0c181e');
  cell.forEach((c,i)=>{const a=cx(i)-s/2+1.5,b=cy(i)-s/2+1.5,z=s-3;rr(a,b,z,z,7,c.lock?lin(a,b,a,b+z,'#554a42','#332c28'):lin(a,b,a,b+z,'#2d4b58','#1d333d'));ctx.fillStyle='#ffffff1c';ctx.fillRect(a+6,b+1,z-12,1.5);ctx.fillStyle='#0004';ctx.fillRect(a+6,b+z-2,z-12,1.5);
    if(c.lock){const C=cx(i),D=cy(i);for(const[u,v]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const p=C+u*(s/2-9.5),q=D+v*(s/2-9.5);circ(p+.8,q+1.2,4.8,'#0006');circ(p,q,4.5,'#a39a90','#1d1713',1.2);line(p-2.4,q-1.5,p+2.4,q+1.5,'#2c2520',1.5)}}});
}
function wheel(x,y,r,col,a){ctx.save();ctx.translate(x,y);ctx.rotate(a);circ(0,0,r,null,'#2a0f0a',r*.5);circ(0,0,r,null,col,r*.3);for(let i=0;i<3;i++){const q=i*TAU/3;line(0,0,Math.cos(q)*r,Math.sin(q)*r,col,r*.24)}circ(0,0,r*.3,'#ffe0b0','#2a0f0a',1.2);ctx.restore();ctx.strokeStyle='#fff8';ctx.lineWidth=r*.1;ctx.beginPath();ctx.arc(x,y,r,Math.PI*1.05,Math.PI*1.45);ctx.stroke()}
function source(s){
  const x=cx(s.i),y=Y0,op=ease(G.t/.8),hot=s.temp==='hot'||lv===0,bx=clamp(x,48,352);
  rr(x-L.s*.18,y-20,L.s*.36,23,2,'#331509');rr(x-L.s*.16,y-20,L.s*.32,23,2,lin(x-L.s*.16,0,x+L.s*.16,0,'#a9592b','#ffd2a8','#a9592b','#7c3917'));ctx.fillStyle='#140b0a';ctx.fillRect(x-L.s*.0825,y-20,L.s*.165,23);
  if(op>.6){ctx.fillStyle=WATER[s.temp][0];ctx.fillRect(x-L.s*.0825,y-20,L.s*.165,23*ease((G.t-.5)/.3))}
  ctx.save();ctx.translate(bx,G.t<.8?Math.sin(T*50)*.7*(1-op):0);
  if(hot){
    rr(-37,45,80,60,17,'#0005');rr(-40,42,80,60,17,lin(-40,0,40,0,'#c4bcad','#fffdf6','#ded6c7','#8f8778'),'#2b2521',2.5);for(const q of[51,90]){ctx.fillStyle=lin(-40,0,40,0,'#8c4622','#ffc596','#c87440','#6a3014');ctx.fillRect(-39,q,78,4)}
    rr(-33,57,4,30,2,'#fffc');circ(-14,72,12,'#fff','#5a4a3a',2.5);ctx.strokeStyle='#2f9e58';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(-14,72,8.5,-2.8,-.7);ctx.stroke();ctx.strokeStyle='#e2412c';ctx.beginPath();ctx.arc(-14,72,8.5,-.6,.5);ctx.stroke();const a=-2.8+op*1.7+Math.sin(T*7)*.08;line(-14,72,-14+Math.cos(a)*7.5,72+Math.sin(a)*7.5,'#30241e',2);circ(-14,72,2,'#30241e');
    rr(5,61,28,22,7,'#2a1310','#5a4a3a',2);ell(19,79,11,4,'#ff8a3566');for(let i=0;i<3;i++){const h=(9+4*Math.sin(T*11+i*2))*(.5+op*.6);for(const[k,c]of[[1,'#ff7a2e'],[.55,'#ffe06a']]){ctx.fillStyle=c;const X=12+i*7;ctx.beginPath();ctx.moveTo(X-3.6*k,81);ctx.quadraticCurveTo(X-3.6*k,81-h*.6*k,X+Math.sin(T*9+i)*1.2,81-h*1.3*k);ctx.quadraticCurveTo(X+3.6*k,81-h*.6*k,X+3.6*k,81);ctx.fill()}}
  }else{
    rr(-39,62,78,24,8,lin(0,62,0,86,'#4aa0d8','#1c4f78'),'#132634',2.5);circ(2,76,29,'#0004');circ(0,73,29,lin(-29,44,29,102,'#6fbdea','#1f5c8a'),'#132634',2.5);circ(0,73,22,'#f7fbfd','#16384f',2);rr(-15,60,30,12,2,'#1b2a33');txt(String(1000+Math.floor(T*7)%9000),0,66.5,10.5,'#d3f2ff','center',700);ctx.save();ctx.translate(0,83);ctx.rotate(T*5*op);for(let i=0;i<4;i++)line(0,0,Math.cos(i*HP)*6,Math.sin(i*HP)*6,'#e2412c',2.2);ctx.restore();ctx.strokeStyle='#fff9';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,73,18.5,Math.PI*1.05,Math.PI*1.35);ctx.stroke()}
  ctx.restore();
  wheel(x,Y0-9,9,hot?'#e2412c':'#2f9be0',op*7)}
function hud(){
  const f=left/time,low=left<12&&ph===0,p=low?.5+.5*Math.sin(T*10):0;
  rr(14,10,302,20,10,'#081116cc','#ffffff40',1.5);
  rr(17,13,Math.max(14,296*clamp(f,0,1)),14,7,low?lin(17,0,313,0,'#ff5a3c',p>.5?'#ffd0a0':'#ff8a5a'):lin(17,0,313,0,'#e8773a','#ffd18f'));if(f>.08)rr(23,14.8,296*f-13,3,1.5,'#ffffff70');
  const s=Math.ceil(left);txt(`${s/60|0}:${String(s%60).padStart(2,'0')}`,388,21,22+p*3,low?'#ffb09a':'#fff8e7','right',700);
  const n=tg.filter(t=>t.done).length+(bath&&bath.done?1:0),all=tg.length+(bath?1:0),b=cx(src[0].i),x=lv===2?200:b<200?314:86;
  if(lv===2){rr(x-36,46,72,56,14,'#0b161ccc','#ffffff2e',1.2);if(mixed){ctx.globalAlpha=.55+.25*Math.sin(T*8);rr(x-36,46,72,56,14,'#7d55c4');ctx.globalAlpha=1}txt(mixed?'Vlažná!':'Hotovo',x,62,15,mixed?'#fff':'#d8ecf2','center',mixed?700:600);txt(`${n}/${all}`,x,84,22,'#fff8e7','center',700)}
  else{rr(x-72,45,144,60,16,'#0b161ccc','#ffffff2e',1.2);tg.forEach((t,i)=>{const q=x+(i-(tg.length-1)/2)*46;mini(t,q,76,40);if(t.done)check(q+15,59,.9+t.pop*.6)})}
}

/* ---------- scénky pod hracím polem ---------- */
function bubble(s,x,y,k){if(k<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.font='700 16px "Avenir Next","Segoe UI",Roboto,sans-serif';const w=ctx.measureText(s).width+24;rr(-w/2+1,-13,w,30,13,'#0004');rr(-w/2,-15,w,30,13,'#fff8e7');ctx.beginPath();ctx.moveTo(-6,13);ctx.lineTo(6,13);ctx.lineTo(0,22);ctx.fill();txt(s,0,0,16,'#3a2418','center',700);ctx.restore()}
function catsScene(){
  const jump=i=>ph>0?Math.abs(Math.sin(pt*7+i))*10:0;
  [[112,'#f3a552','#b5612a'],[288,'#aeb6c1','#626b78']].forEach(([x,a,b],i)=>{const t=tg[i];cat(x,628-jump(i),1.12,a,b,{happy:t.done,flip:i===1,look:Math.sin(T*.7+i)*.8,up:-1,collar:BOWLS[i][0],tilt:Math.sin(T*1.3+i)*.05})});
  const n=Math.floor(T/9),c=T%9,k=c>1&&c<4?back((c-1)/.3)*(c>3.7?(4-c)/.3:1):0;
  if(ph>0)bubble('Mňam!',200,556,back(pt/.3));else if(!tg.every(t=>t.done))bubble(['Mňau?','Žízeň!','Teče?','No tak…'][n%4],200,556,k)}
const FOLK=[['#f2c6a4','#dcd7d2','#a8485e'],['#e2ad85','#4a3428','#3f7a58'],['#ffd7b8','#c9813a','#4a76b8']];
function flats(){
  tg.forEach((t,i)=>{const x=20+i*124,y=531,w=112,h=100,q=t.q;
    rr(x-1,y+1,w+6,h+6,6,'#0006');rr(x-3,y-3,w+6,h+6,6,lin(0,y,0,y+h,'#eef3f6','#b4bfc8'),'#1f2730',2);
    ctx.save();rr(x+3,y+3,w-6,h-6,3);ctx.clip();
    ctx.fillStyle=lin(0,y,0,y+h,rgb(lerp([58,84,122],[255,206,124],q)),rgb(lerp([30,44,70],[230,122,62],q)));ctx.fillRect(x,y,w,h);
    /* lampa a obrázek */
    line(x+82,y,x+82,y+12,'#0006',1.5);ctx.fillStyle=rgb(lerp([92,104,130],[255,240,190],q));ctx.beginPath();ctx.moveTo(x+76,y+11);ctx.lineTo(x+88,y+11);ctx.lineTo(x+95,y+23);ctx.lineTo(x+69,y+23);ctx.fill();if(q>0){ctx.fillStyle=`rgba(255,244,190,${.3*q})`;ctx.beginPath();ctx.moveTo(x+69,y+23);ctx.lineTo(x+95,y+23);ctx.lineTo(x+112,y+100);ctx.lineTo(x+48,y+100);ctx.fill()}
    const f=FOLK[i],sh=(1-q)*Math.sin(T*42+i*2)*1.3,px=x+46+sh,py=y+54-(t.done?Math.abs(Math.sin(T*5+i))*5:0);
    ell(px,py+43,31,27,lin(px-30,0,px+30,0,f[2],'#0000004d'));ctx.globalAlpha=.75;ell(px,py+43,31,27,f[2]);ctx.globalAlpha=1;
    circ(px,py,19,f[1]);if(i===0)circ(px,py-19,7.5,f[1]);for(const s of[-1,1])circ(px+s*17,py+4,3.6,f[0]);circ(px,py+3,16.5,f[0]);
    if(i){ell(px,py-11,16,7.5,f[1]);if(i===2)line(px+2,py-17,px+8,py-23,f[1],4)}else{ell(px-7,py-10,9,5,f[1],-.4);ell(px+7,py-10,9,5,f[1],.4)}
    for(const s of[-1,1]){if(t.done){ctx.strokeStyle='#33211c';ctx.lineWidth=2.2;ctx.lineCap='round';ctx.beginPath();ctx.arc(px+s*6.5,py+3,3.4,Math.PI*1.1,Math.PI*1.9);ctx.stroke()}else{circ(px+s*6.5,py+1,2.5,'#33211c');circ(px+s*6.5+.8,py+.2,.8,'#fff')}circ(px+s*10,py+8,3.6,q>.5?'#ff6a4a66':'#7ab2ff77')}
    if(i===0){circ(px-6.5,py+1,5.6,null,'#574a42',1.4);circ(px+6.5,py+1,5.6,null,'#574a42',1.4)}if(i===1)ell(px,py+8,7.5,2.4,'#4a3428');
    ctx.strokeStyle='#7d3a30';ctx.lineWidth=2.2;ctx.beginPath();ctx.lineJoin='round';const my=i===1?13.5:12;if(t.done)ctx.arc(px,py+my-3.5,5,.1*Math.PI,.9*Math.PI);else for(let k=0;k<=12;k++)ctx.lineTo(px-6+k,py+my+Math.sin(k*1.57)*1.3);ctx.stroke();
    if(q<.7){ctx.save();ctx.translate(0,-q*40);ctx.globalAlpha=1-q/.7;ctx.fillStyle='#d94f43';ctx.beginPath();ctx.ellipse(px,py-9,19,17,0,Math.PI,TAU);ctx.fill();rr(px-20,py-12,40,8,4,'#fff3e4');circ(px,py-27,6,'#fff3e4');ctx.restore();ctx.globalAlpha=1-q/.7;rr(px-18,py+19,36,10,5,'#d94f43');for(let k=0;k<4;k++)line(px-12+k*8,py+20.5,px-12+k*8,py+27.5,'#fff3e4',2);ctx.globalAlpha=1}
    if(!t.done){const b=(T*.7+i*.4)%1;ctx.globalAlpha=(1-b)*.5*(1-q);circ(px+18+b*16,py+8-b*8,4+b*7,'#e8f4ff');ctx.globalAlpha=1}
    if(q<1){ctx.globalAlpha=(1-q)*.85;for(const[u,v,a,b]of[[x+3,y+3,1,1],[x+w-3,y+h-3,-1,-1],[x+w-3,y+3,-1,1]])for(let k=0;k<4;k++){line(u,v,u+a*(28-k*8),v+b*(4+k*8),'#e8f6ff',1.6);line(u+a*(28-k*8)*.6,v+b*(4+k*8)*.6,u+a*(28-k*8)*.6+a*5,v+b*(4+k*8)*.6-b*3,'#e8f6ff',1.2)}ctx.globalAlpha=1}
    ctx.fillStyle='#ffffff18';ctx.beginPath();ctx.moveTo(x+70,y);ctx.lineTo(x+90,y);ctx.lineTo(x+50,y+h);ctx.lineTo(x+30,y+h);ctx.fill();
    ctx.restore();rr(x-7,y+h-2,w+14,9,4,'#f7fbfd')});
  ctx.fillStyle='#fffc';for(let i=0;i<24;i++){const r=1.4+i%3*.6;ctx.beginPath();ctx.arc((i*53+Math.sin(T+i)*10+T*9)%W,522+((i*37+T*(20+i%5*6))%118),r,0,TAU);ctx.fill()}}
function tubBack(x,y,w,h,q){
  ell(x,y+h+8,w*.45,7,'#0005');
  for(const s of[-1,1])ell(x+s*w*.33,y+h+2,w*.04,h*.13,lin(0,y+h-6,0,y+h+10,'#ffd98a','#a86a1c'),s*.4);
  ell(x,y,w*.47,h*.16,'#8aa5b0');
  if(q>0){ctx.save();ctx.beginPath();ctx.ellipse(x,y,w*.47,h*.16,0,0,TAU);ctx.clip();ell(x,y+(1-q)*h*.26,w*.47,h*.16,'#6fd0f5');ctx.strokeStyle='#fff9';ctx.lineWidth=1.6;for(const o of[0,.5]){const r=(T*.35+o)%1;ctx.globalAlpha=1-r;ctx.beginPath();ctx.ellipse(x,y+(1-q)*h*.26,w*.42*r,h*.13*r,0,0,TAU);ctx.stroke()}ctx.restore()}}
function tubFront(x,y,w,h){ctx.strokeStyle='#33505c';ctx.lineWidth=2.5;ctx.fillStyle=lin(x-w/2,0,x+w/2,0,'#bccfd6','#ffffff','#eef5f7','#a3bac4');
  ctx.beginPath();ctx.moveTo(x-w*.49,y);ctx.bezierCurveTo(x-w*.48,y+h*.8,x-w*.36,y+h,x-w*.28,y+h);ctx.lineTo(x+w*.28,y+h);ctx.bezierCurveTo(x+w*.36,y+h,x+w*.48,y+h*.8,x+w*.49,y);ctx.ellipse(x,y,w*.49,h*.17,0,0,Math.PI);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.lineCap='round';ctx.lineWidth=h*.1;ctx.beginPath();ctx.ellipse(x,y,w*.49,h*.17,0,0,Math.PI);ctx.stroke();ctx.lineWidth=h*.06;ctx.strokeStyle='#fff';ctx.stroke()}
function bathScene(){
  const q=(bath.in[0].q+bath.in[1].q)/2,y=578,pop=1+Math.sin(bath.pop*9)*.04*bath.pop;
  cat(38,634,.72,'#f3a552','#b5612a',{look:.8,happy:bath.done,collar:BOWLS[0][0]});
  tubBack(200,y,232,44,q);
  for(const b of bath.in){const x=cx(b.i),c=cell[b.i],on=has(c.m,2)&&c.f>=1&&c.on;
    if(on){const g=WATER[c.vis];line(x,553,x+Math.sin(T*20)*.6,y+5,g[0],9);ctx.setLineDash([7,9]);ctx.lineDashOffset=-T*150;line(x-1.5,553,x-1.5,y+5,g[1],3);ctx.setLineDash([]);ctx.lineDashOffset=0;ell(x,y+5,11+Math.sin(T*18)*1.5,3,'#fffb')}
    rr(x-11,522,22,21,2,'#331509');rr(x-9,522,18,21,2,lin(x-9,0,x+9,0,'#a9592b','#ffd2a8','#a9592b','#7c3917'));rr(x-15,539,30,9,3,lin(x-15,0,x+15,0,'#a86a2c','#ffe2a8','#a86a2c'),'#331509',1.5);rr(x-8,547,16,8,3,lin(x-8,0,x+8,0,'#a9592b','#ffd2a8','#7c3917'),'#331509',1.5);
    badge(x+25,543,b.temp,on&&!b.on)}
  if(q>.4)duck(200+Math.sin(T)*26,y-5+Math.sin(T*3)*1.5+(1-q)*8,.62*back((q-.4)*3),Math.sin(T*2)*.12);
  ctx.save();ctx.translate(200,y);ctx.scale(pop,1/pop);ctx.translate(-200,-y);tubFront(200,y,232,44);ctx.restore();
  baby(358,592+Math.sin(T*2.4)*1.5-(bath.done?Math.abs(Math.sin(T*8))*5:0),.62,{towel:true,laugh:bath.done?1:0});
  if(bath.done)check(306,566,1.1+bath.pop*.6)}

/* ---------- finále ---------- */
function foam(x,y,r,i){const b=Math.sin(T*2+i)*1.5;circ(x,y+b,r,'#fff');circ(x+r*.2,y+b+r*.25,r*.65,'#e3f3fb');circ(x-r*.15,y+b-r*.1,r*.7,'#fff')}
function finaleBg(){
  grad('#5aa3b1','#3d8196');tilesBg(44,530,['#86cad3','#7cc1cc','#92d3da']);light(200,300,300,'#fff3cf70');
  rr(254,75,116,124,8,'#0003');rr(250,70,116,124,8,'#fff8ec','#3d5c66',3);ctx.fillStyle=lin(0,79,0,185,'#142443','#35507c');ctx.fillRect(259,79,98,106);
  /* ručník na věšáku */
  line(318,250,392,250,'#c9954a',6);rr(326,247,56,104,5,lin(326,0,382,0,'#e86a5c','#ff9a86','#d9564a'));for(const y of[320,330])line(328,y,380,y,'#ffe9d9',4);for(let i=0;i<9;i++)line(330+i*6,352,330+i*6,358,'#e86a5c',2.5);
  ctx.strokeStyle='#214f33';ctx.lineWidth=11;ctx.beginPath();ctx.moveTo(-5,20);ctx.quadraticCurveTo(100,72,200,28);ctx.quadraticCurveTo(300,72,405,20);ctx.stroke();ctx.lineCap='butt';ctx.strokeStyle='#3f8a59';ctx.lineWidth=15;ctx.setLineDash([2,3.5]);ctx.stroke();ctx.setLineDash([]);
  for(const x of[52,104])for(let k=0;k<4;k++){ctx.save();ctx.translate(x,96+k*58);pipeBase(5,58,0);ctx.restore()}
  wood(525,115);line(0,525,W,525,'#f1cc9c',4);
  ell(202,606,154,25,'#0003');ell(200,602,150,24,'#d9566a');ctx.strokeStyle='#ffd9c9';ctx.lineWidth=3;ctx.setLineDash([9,7]);ctx.beginPath();ctx.ellipse(200,602,138,19,0,0,TAU);ctx.stroke();ctx.setLineDash([])}
function finale(){
  const t=finaleT,ty=410;put('fin');
  ctx.save();ctx.beginPath();ctx.rect(259,79,98,106);ctx.clip();circ(332,106,14,'#fff3c4');circ(326,102,12.5,'#1c2f54');ell(300,192,60,20,'#e9f3fb');ell(350,190,40,16,'#d5e6f4');for(let i=0;i<24;i++)circ(259+(i*41+Math.sin(T+i)*8+98)%98,79+(i*29+T*(16+i%4*6))%106,1.3+i%3*.5,'#fff');ctx.restore();line(308,79,308,185,'#fff8ec',5);line(259,132,357,132,'#fff8ec',5);rr(243,192,130,10,3,'#fff8ec','#3d5c66',2);
  for(let i=0;i<13;i++){const x=10+i*31.6,u=(x%200)/200,y=24+4*u*(1-u)*23+4,on=Math.sin(T*3+i*1.7)>0,c=['#ffd35c','#ff6f59','#8fe3ff'][i%3];if(on)circ(x,y+6,11,c+'44');circ(x,y+6,on?6:5,c,'#0004',1)}
  for(const[x,v]of[[52,'hot'],[104,'cold']]){for(let k=0;k<4;k++){ctx.save();ctx.translate(x,96+k*58);flow({m:5,f:1,vis:v,on:v,from:0},58);put('f58_5_0');ctx.restore()}rr(x-14,298,28,13,4,lin(x-14,0,x+14,0,'#a86a2c','#ffe2a8','#a86a2c'),'#331509',2);wheel(x,212,15,v==='hot'?'#e2412c':'#2f9be0',Math.sin(T*.8)*.4)}
  tubBack(200,ty,340,160,1);
  const k0=clamp(1.7-t,0,1);if(k0>0)for(const[x,v]of[[52,'hot'],[104,'cold']]){line(x,312,x,ty,WATER[v][0],10*k0);line(x-2,312,x-2,ty,WATER[v][1],3*k0)}
  const up=back((t-.5)/.7),hy=ty+70-up*142+Math.sin(T*4)*3;
  ctx.save();ctx.beginPath();ctx.rect(0,0,W,ty+20);ctx.clip();baby(200,hy,1.32,{body:true,laugh:clamp((t-1)/.5,0,1)});
  const fk=back((t-1)/.4);if(t>1)for(const[a,b,r]of[[-26,-34,10],[26,-34,10],[-13,-43,12],[13,-43,12],[0,-50,14],[3,-66,8]])foam(200+a,hy+b,r*fk,a);ctx.restore();
  duck(306+Math.sin(T*.8)*8,ty-9+Math.sin(T*3)*3,1.15*back((t-.2)/.5),Math.sin(T*2)*.12);
  for(let i=0;i<17;i++)foam(48+i*19,ty+9+Math.sin(i/16*Math.PI)*13,12+i*7%6,i);
  tubFront(200,ty+4,340,160);
  cat(52,614,1.2,'#f3a552','#b5612a',{happy:Math.sin(T*1.5)>.2,look:.9,up:-1,collar:BOWLS[0][0]});cat(350,616,1.12,'#aeb6c1','#626b78',{flip:true,look:.6,up:-1,collar:BOWLS[1][0],happy:t>3});
  const k=t>1.6?back((t-1.6)/.4):0;if(k>0){ctx.save();ctx.translate(200,508);ctx.scale(k,k);rr(-110,-30,224,64,16,'#0003');rr(-112,-33,224,64,16,'#fff8e7','#a4552a',3);txt('Teplota akorát.',0,-13,18,'#4a2413','center',700);txt('Zákazník se směje!',0,11,18,'#4a2413','center',700);ctx.restore()}
}
function particles(){for(const p of P){const a=clamp(p.t/p.T,0,1);ctx.globalAlpha=1;
  if(p.k==='drop'){ctx.globalAlpha=Math.min(1,a*2);circ(p.x,p.y,p.r,p.c)}
  else if(p.k==='spark'){ctx.globalAlpha=a;line(p.x,p.y,p.x-p.vx*.05,p.y-p.vy*.05,'#ffe3b5',p.r)}
  else if(p.k==='steam'){ctx.globalAlpha=a*.13;circ(p.x,p.y,p.r*(2.3-a),'#fff');ctx.globalAlpha=a*.2;circ(p.x,p.y,p.r*(1.4-a*.5),'#fff')}
  else if(p.k==='heart')emo('❤️',p.x,p.y,p.r,0,Math.min(1,a*2));
  else{ctx.globalAlpha=Math.min(1,a*4)*.85;circ(p.x,p.y,p.r,'#ffffff2a','#fff',1.4);circ(p.x-p.r*.35,p.y-p.r*.35,p.r*.2,'#fff')}}ctx.globalAlpha=1}

GAMES.robert={icon:'🔧',to:'Pro Roberta',title:'Přípravář',part:'zakázka',loseIcon:'💧',
  intro:'Roberte, zakázku umíš připravit líp než kdokoli. Dneska ji ale musíš i sám zapojit. Čekají kočky, promrzlý panelák a jeden malý, velmi důležitý zákazník.',
  theme:['#14252e','#223c48','#f3b07a'],
  levels:[
    {name:'Miska pro kočky',icon:'🐈',hint:'Ťukni na trubku a otočí se. Doveď vodu z bojleru do obou misek, než vyprší čas. Kočky dohlížejí.'},
    {name:'Topení v paneláku',icon:'🥶',hint:'Zapoj všechny tři radiátory. Rezavé kusy se šrouby v rozích nepovolí, ale už drží správně. Veď trubky přes ně.'},
    {name:'Koupel pro vnuka',icon:'🛁',hint:'Teď jsou vody dvě: T je teplá, S studená. Vana dole chce obě, radiátor a lahvička teplou, miska studenou. V trubkách se ty dvě vody nesmí potkat.'}],
  winTitle:'Zakázka předána!',
  win:'Kočky mají napito, panelák hřeje a vnuk má koupel přesně podle normy. Roberte, díky, že u nás všechno teče tak, jak má. A když zrovna neteče, víš proč.',
  init(n){lv=n;L=CFG[n];X0=(W-L.c*L.s)/2;Y0=L.y0;time=L.time*(1+G.ease*.15);left=time;ph=0;pt=0;T=0;P=[];mixed=false;mixSaid=-9;lastTick=99;wallT=0;finaleT=-1;giggle=0;taps=0;bgDirty=true;generate();
    [0,.18,.36].forEach((w,i)=>beep(240+i*60,.09,'square',.035,w))},
  update(dt){
    anim(dt);water(dt);
    if(ph===0){
      if(solved()){ph=1;pt=0;beep(520,.1);beep(780,.16,'triangle',.12,.1);return}
      left-=dt;const s=Math.ceil(left);if(s<=10&&s!==lastTick&&s>0){lastTick=s;beep(s<4?980:760,.05,'square',.05)}
      if(left<=0){left=0;lose(pick(LOSE[lv]))}
    }else if(ph===1){ /* vše zapojeno, čas stojí, voda doteče */
      if(!(tg.every(t=>t.done)&&(!bath||bath.done))){pt=0;return}
      pt+=dt;if(Math.random()<dt*6){const t=pick(tg);love(lv===0?pick([70,150,250,330]):lv===1?66+t.k*124:pick([200,350]),545)}
      if(lv<2){if(pt>2)clearLevel((lv?'Panelák taje! Sousedka z prvního už větrá.':'Misky jsou plné. Kočky to berou jako samozřejmost.')+` Do konce směny zbývalo ${Math.ceil(left)} s.`)}
      else if(pt>1.5){ph=2;finaleT=0;P=[];beep(392,.2);beep(523,.2,'triangle',.12,.18);beep(659,.35,'triangle',.12,.36)}
    }else{
      if(finaleT>1&&finaleT-giggle>1.1&&finaleT<6){giggle=finaleT;[0,.09,.18].forEach((w,i)=>beep(860+i*90+rnd(-30,30),.08,'sine',.09,w))}
      if(finaleT>7)clearLevel()}
  },
  down(x,y){
    if(ph)return;const c=Math.floor((x-X0)/L.s),r=Math.floor((y-Y0)/L.s);if(c<0||r<0||c>=L.c||r>=L.r)return;
    const i=r*L.c+c,q=cell[i];
    if(q.lock){q.wob=1;beep(120,.09,'square',.07);beep(95,.1,'square',.06,.07);for(let k=0;k<5;k++)add('drop',cx(i)+rnd(-14,14),cy(i),{vx:rnd(-30,30),vy:rnd(-50,0),t:.5,r:rnd(1,2.2),c:'#c46a34'});return}
    const n=cell.filter(k=>k.on).length;taps++;
    q.m=rot(q.m);q.a-=HP;q.pop=1;net();const d=cell.filter(k=>k.on).length-n;
    beep(300+rnd(-20,20),.05,'square',.045);beep(190,.06,'triangle',.1,.03);
    if(d>0){beep(480+Math.min(d,8)*50,.09,'triangle',.09,.06);spark(cx(i),cy(i),7)}
  },
  draw(){
    if(state==='wait'){const n=performance.now();if(wallT)anim(Math.min(.034,(n-wallT)/1000));wallT=n}
    prep();
    if(finaleT>=0){finale();particles();if(finaleT<.4){ctx.globalAlpha=1-finaleT/.4;ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);ctx.globalAlpha=1}return}
    put('bg');src.forEach(source);
    const s=L.s;
    cell.forEach((c,i)=>{const wet=c.f*(c.on?1:.4);if(wet>0){ctx.globalAlpha=wet*(.2+.05*Math.sin(T*3+i));rr(cx(i)-s/2+1.5,cy(i)-s/2+1.5,s-3,s-3,7,WATER[c.vis][0]);ctx.globalAlpha=1}});
    if(!taps&&ph===0&&lv===0&&hintI>=0&&G.t>1.2){const k=(T*1.1)%1,x=cx(hintI),y=cy(hintI);ctx.globalAlpha=1-k;rr(x-s/2-k*5,y-s/2-k*5,s+k*10,s+k*10,10,null,'#ffe3b5',4);ctx.globalAlpha=1}
    const item=(c,i)=>{ctx.save();ctx.translate(cx(i)+Math.sin(c.wob*26)*c.wob*4,cy(i));if(c.pop||c.a){const k=1+Math.sin(c.pop*Math.PI)*.1;ctx.scale(k,k);ctx.rotate(c.a)}const n=s+'_'+c.m+(c.lock?'_1':'_0');put('p'+n);if(c.f>0&&c.vis)flow(c,s);put('f'+n);ctx.restore()};
    cell.forEach((c,i)=>{if(!c.a)item(c,i)});
    for(const t of tg){if(cell[t.i].a)item(cell[t.i],t.i);const k=1+Math.sin(t.pop*10)*.14*t.pop,x=cx(t.i),y=cy(t.i),b=cell[t.i];mini(t,x,y+1,s*(t.kind==='bottle'?.86:.76)*k);
      if(t.done)check(x+s*.34,y-s*.34,.85+t.pop*.6);else if(lv===2)badge(x+s*.33,y-s*.33,t.temp,b.on&&!fine(t))}
    cell.forEach((c,i)=>{if(c.a&&!c.kind)item(c,i)});
    [catsScene,flats,bathScene][lv]();hud();particles();
    if(left<12&&ph===0){ctx.globalAlpha=.16+.12*Math.sin(T*10);ctx.strokeStyle='#ff4a33';ctx.lineWidth=14;ctx.strokeRect(0,0,W,H);ctx.globalAlpha=1}
  },
  _t:()=>({cell,tg,bath,solution,left,time,ph,L,X0,Y0,src,mixed,finaleT,cx,cy})
};
})();
