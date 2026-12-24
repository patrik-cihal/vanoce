/* SELECT * FROM dilna: třídění součástek podle SQL dotazu */
(()=>{
const TYP=['šroub','matice','kolo','čočka','deska'],BAR=['červená','modrá','zelená','žlutá'];
const HEX={'červená':'#dc3c30','modrá':'#2f74dc','zelená':'#2a9d55','žlutá':'#eab41c'},DARK={'červená':'#8d1d17','modrá':'#173f86','zelená':'#125a2c','žlutá':'#7d5806'};
const MINS=2,MAXS=12,INK='#fff8e7',MONO='ui-monospace,Menlo,Consolas,"Roboto Mono",monospace',SANS='"Avenir Next","Segoe UI",Roboto,sans-serif';

/* ---------- SQL: jedna struktura, ze které vzniká text i vyhodnocení ---------- */
const cmp=(col,op,v)=>({k:'cmp',col,op,v}),isin=(col,vs,neg)=>({k:'in',col,vs,neg:!!neg}),btw=(col,a,b,neg)=>({k:'btw',col,a,b,neg:!!neg}),isnull=(col,neg)=>({k:'nul',col,neg:!!neg});
const and=(...c)=>({k:'and',c}),or=(...c)=>({k:'or',c}),not=c=>({k:'not',c:[c]});
const OPS={'=':(a,b)=>a===b,'<>':(a,b)=>a!==b,'>':(a,b)=>a>b,'<':(a,b)=>a<b,'>=':(a,b)=>a>=b,'<=':(a,b)=>a<=b};
/* trojhodnotová logika jako v databázi: true, false, null (neznámo) */
const inv=v=>v===null?null:!v;
function ev(n,p){
  if(n.k==='and'){const r=n.c.map(q=>ev(q,p));return r.includes(false)?false:r.includes(null)?null:true}
  if(n.k==='or'){const r=n.c.map(q=>ev(q,p));return r.includes(true)?true:r.includes(null)?null:false}
  if(n.k==='not')return inv(ev(n.c[0],p));
  const v=p[n.col];
  if(n.k==='nul')return n.neg?v!==null:v===null;
  if(v===null||n.v===null)return null;
  const r=n.k==='cmp'?OPS[n.op](v,n.v):n.k==='in'?n.vs.includes(v):v>=n.a&&v<=n.b;
  return n.neg?!r:r;
}
const hit=(n,p)=>ev(n,p)===true;
/* které podmínky za neúspěch můžou */
function blame(n,p,want=true){
  if(ev(n,p)===want)return[];
  if(n.k==='not')return blame(n.c[0],p,!want);
  if(n.c)return n.c.flatMap(q=>blame(q,p,want));
  return[n];
}
const lit=v=>v===null?{t:'NULL',c:'k'}:typeof v==='string'?{t:"'"+v+"'",c:'s'}:{t:''+v,c:'n'};
const K=t=>({t,c:'k'}),I=t=>({t,c:'i'});
function toks(n){
  let o;
  if(n.k==='and'||n.k==='or')return n.c.flatMap((q,i)=>[...(i?[{t:' ',br:1},K(n.k.toUpperCase()),I(' ')]:[]),...sub(q,n)]);
  if(n.k==='not')return[K('NOT'),I(' '),...sub(n.c[0],n)];
  if(n.k==='cmp')o=[I(n.col+' '+n.op+' '),lit(n.v)];
  else if(n.k==='nul')o=[I(n.col+' '),K(n.neg?'IS NOT NULL':'IS NULL')];
  else if(n.k==='in')o=[I(n.col+' '),K(n.neg?'NOT IN':'IN'),I(' ('),...n.vs.flatMap((v,i)=>i?[I(', '),lit(v)]:[lit(v)]),I(')')];
  else o=[I(n.col+' '),K(n.neg?'NOT BETWEEN':'BETWEEN'),I(' '),lit(n.a),I(' '),K('AND'),I(' '),lit(n.b)];
  o.forEach(q=>q.leaf=n);return o;
}
const RANK={or:1,and:2,not:3};
function sub(q,par){const need=q.c&&RANK[q.k]<RANK[par.k],t=toks(q);return need?[I('('),...t,I(')')]:t}
const len=l=>l.reduce((s,q)=>s+q.t.length,0);
function layout(n){
  const L=[[K('SELECT'),I(' * '),K('FROM'),I(' dilna')]],kids=n.k==='and'||n.k==='or'?n.c:[n];
  kids.forEach((q,i)=>{const head=i?[I(n.k==='and'?'  ':'   '),K(n.k.toUpperCase()),I(' ')]:[K('WHERE'),I(' ')];
    const body=kids.length>1?sub(q,n):toks(q);let cur=[...head,...body];
    if(len(cur)>35&&body.some(t=>t.br)){cur=[...head];for(const t of body){if(t.br){L.push(cur);cur=[I('        ')]}else cur.push(t)}}
    L.push(cur)});
  L[L.length-1].push(I(';'));return L;
}
const text=n=>layout(n).map(l=>l.map(q=>q.t).join('')).join('\n');

/* ---------- díly a dotazy ---------- */
const ALL=[],NUL=[];for(const typ of TYP)for(const barva of BAR){for(let velikost=MINS;velikost<=MAXS;velikost++)ALL.push({typ,barva,velikost});NUL.push({typ,barva,velikost:null})}
const desc=p=>`${p.typ}, ${p.barva}, ${p.velikost===null?'NULL':p.velikost+' mm'}`;
const two=a=>shuffle(a).slice(0,2);
const T=()=>cmp('typ','=',pick(TYP)),B=()=>cmp('barva','=',pick(BAR));
const Sz=()=>pick([()=>cmp('velikost','>',ri(5,8)),()=>cmp('velikost','<',ri(5,9)),()=>cmp('velikost','>=',ri(6,9)),()=>cmp('velikost','<=',ri(5,8))])();
const rng=()=>{const a=ri(3,7);return btw('velikost',a,a+ri(2,4))};
const PAUSE='pause',PAUSELEN=7;
const PLAN=[
 [[T],[()=>cmp('velikost','>',ri(6,8))],[B],[()=>cmp('velikost','<',ri(5,7))],[T,()=>cmp('velikost','>=',ri(7,9)),()=>cmp('velikost','<=',ri(4,6))]],
 [[()=>and(T(),Sz())],[()=>{const[a,b]=two(TYP);return or(cmp('typ','=',a),cmp('typ','=',b))}],[()=>and(B(),Sz())],
  [()=>{const a=ri(4,6);return and(cmp('velikost','>=',a),cmp('velikost','<=',a+ri(2,4)))}],[()=>or(B(),cmp('velikost','>',ri(9,10))),()=>or(T(),cmp('velikost','<',ri(4,5)))],
  [()=>and(cmp('typ','<>',pick(TYP)),B()),()=>and(cmp('barva','<>',pick(BAR)),Sz())]],
 [[()=>isin('typ',two(TYP)),()=>isin('barva',two(BAR))],[()=>and(not(T()),rng()),()=>and(not(B()),rng())],[()=>and(isin('typ',two(TYP)),rng()),()=>and(isin('barva',two(BAR)),rng())],
  PAUSE,[()=>isnull('velikost')],
  [()=>and(or(T(),B()),Sz())],[()=>not(or(T(),cmp('velikost','<',ri(5,7)))),()=>not(or(B(),cmp('velikost','>',ri(7,9))))],
  [()=>and(isin('typ',two(TYP),true),btw('velikost',ri(4,5),ri(8,9),true)),()=>and(isin('barva',two(BAR),true),rng())]]
];
const NEED=[[4,4,4,4,4],[4,4,4,4,4,4],[4,4,4,0,3,4,4,5]],SPEED=[33,40,47];

/* ---------- stav ---------- */
const CW=120,CH=76,GAP=16,ROW=[396,489,582],TOPY=350;
let lv=0,ease,belts=[],q,qi,qh,qT,last_,grace,lives,streak,got,landed,fly,floats,err,errN,pop,rings,gone,idle,phase,ft,pauseT,trap,mood,moodT,lines,fpx,seen,dev,wob,doneT,nullsOk,blowT,clk=0,offs,buzzT,panelK;
const total=()=>BUILDS[lv].length;
function mk(match){
  if(pauseT>0)return{...pick(rnd(0,1)<.3?NUL:ALL)};
  const nul=q.k!=='nul'&&nullsOk&&rnd(0,1)<.07,pool=q.k==='nul'?[...ALL,...NUL]:nul?NUL:ALL;
  let c=pool.filter(p=>hit(q,p)===match);if(!c.length)c=ALL.filter(p=>hit(q,p)===match);
  if(!match&&!nul&&rnd(0,1)<.6){ /* těsně vedle: liší se jen v jedné vlastnosti */
    const m=pick(pool.filter(p=>hit(q,p))),near=c.filter(p=>(p.typ!==m.typ)+(p.barva!==m.barva)+(p.velikost!==m.velikost)===1);if(near.length)c=near}
  return{...pick(c)};
}
const onScreen=()=>belts.flatMap(b=>b.a).filter(p=>p.x>-30&&p.x<W+30);
function want(){const a=belts.flatMap(b=>b.a),n=a.filter(p=>hit(q,p)).length;if(!a.length)return rnd(0,1)<.35;return n<3||rnd(0,1)<clamp(.4+(.4-n/a.length)*2.2,.06,.85)}
function setQuery(){
  const pl=PLAN[lv][Math.min(qi,PLAN[lv].length-1)];pauseT=0;
  if(pl===PAUSE){q=cmp('velikost','=',null);pauseT=PAUSELEN;trap=true}
  else{let best=null,bs=9;const a=onScreen(),easy=ease>2&&lv&&!(lv===2&&qi===4);
    for(let i=0;i<30;i++){const c=easy?and(T(),Sz()):pick(pl)(),m=ALL.filter(p=>hit(c,p)).length;
      if(c.k!=='nul'&&(m<6||m>150)||text(c)===last_)continue;
      const s=a.length?Math.abs(a.filter(p=>hit(c,p)).length/a.length-.35):0;if(s<bs){bs=s;best=c}}
    q=best||pick(pl)()}
  last_=text(q);lines=layout(q);fpx=Math.min(17,363/(Math.max(...lines.map(len))*.602));
  qh=0;qT=0;if(err)err.b=[];grace=(seen?1.9:2.8)+ease*.4;seen++;panelK=1;
  if(seen>1){beep(440,.07,'square',.05);beep(587,.09,'square',.05,.08)}
}
function init(n){
  lv=n;ease=G.ease||0;qi=0;last_='';lives=3;streak=0;got=0;landed=0;fly=[];floats=[];rings=[];gone=[];err=null;errN=0;pop=[];idle=0;phase='play';ft=0;pauseT=0;trap=false;mood=0;moodT=0;seen=0;dev=0;wob=0;doneT=0;nullsOk=false;blowT=0;offs=[0,0,0];buzzT=0;belts=[];
  setQuery();belts=[0,1,2].map(i=>({dir:i===1?-1:1,k:[1,1.14,.9][i],a:[]}));
  belts.forEach((b,i)=>{for(let j=0;j<3;j++){const x=60+j*(CW+GAP)+i*8;b.a.push({...mk(want()),x:b.dir>0?W-x:x,born:-j*.08-i*.06})}});
}
function next(){qi++;if(PLAN[lv][qi-1]===PAUSE)nullsOk=true;setQuery()}
const float=(s,x,y,col=INK)=>floats.push({s,x,y,t:1.2,col});
const tick=(a,dt)=>{for(const f of a)f.t-=dt;return a.filter(f=>f.t>0)};

function update(dt){
  clk+=dt;qT+=dt;moodT=Math.max(0,moodT-dt);blowT=Math.max(0,blowT-dt);panelK=Math.max(0,panelK-dt*3);
  floats=tick(floats,dt);for(const f of floats)f.y-=26*dt;rings=tick(rings,dt);gone=tick(gone,dt);
  if(err){err.t-=dt;if(err.t<=0)err=null}
  for(let i=0;i<landed;i++)pop[i]=(pop[i]||0)+dt;
  for(const f of fly){f.t+=dt/.55;if(f.t>=1){const b=BUILDS[lv][landed];landed++;rings.push({x:b[0],y:b[1],t:.4});burst(b[0],b[1],'#ffd27a',10);burst(b[0],b[1],HEX[f.p.barva],6);beep(170,.07,'square',.06);beep(330+landed*14,.12,'triangle',.1,.04)}}
  fly=fly.filter(f=>f.t<1);
  grace=Math.max(0,grace-dt);
  const sp=SPEED[lv]*(1-.09*ease)*(1+.18*got/total())*(phase!=='play'?.25:grace>.5?.3:1);
  belts.forEach((b,i)=>{const v=sp*b.k*b.dir*dt;offs[i]+=v;for(const p of b.a){p.x+=v;p.born+=dt;if(p.no)p.no=Math.max(0,p.no-dt)}
    b.a=b.a.filter(p=>b.dir>0?p.x<W+CW/2+4:p.x>-CW/2-4);
    const edge=b.a.length?(b.dir>0?Math.min(...b.a.map(p=>p.x)):W-Math.max(...b.a.map(p=>p.x))):W;
    if(phase==='play'&&edge>CW/2+GAP-4)b.a.push({...mk(want()),x:b.dir>0?-CW/2:W+CW/2,born:1})});
  if(phase==='finale')return finale(dt);
  if(pauseT>0){pauseT-=dt;if(pauseT<=0){float('no rows selected. Správně!',200,190,'#a8f0b0');good();moodT=1;mood=1;next()}return}
  idle+=dt;
  if(idle>50)return lose('ORA-02396: exceeded maximum idle time, please connect again. Pásy jely moc dlouho naprázdno. Dej si kafe a připoj se znovu.');
  if(got>=total()&&!fly.length){phase='finale';ft=0;err=null}
}
function finale(dt){
  const o=ft;ft+=dt;const at=t=>o<t&&ft>=t;
  if(lv===0){if(at(.1)){good();burst(200,230,'#ffd27a',30)}if(at(.6)){burst(110,240,'#a8f0b0',18);burst(290,240,'#ff9a8c',18)}if(ft>1.6)clearLevel('Stůl stojí a ani se neviklá. Teď něco, co vrtá.')}
  if(lv===1){buzzT-=dt;if(buzzT<=0&&ft<2.6){buzzT=.07;beep(150+Math.min(ft,1.6)*90,.09,'sawtooth',.035);if(ft>1)burst(356,212,pick(['#e7b273','#c98d4e','#fff0c8']),5)}if(at(2.6)){good();burst(330,200,'#ffd27a',30)}if(ft>3.1)clearLevel('Vrtačka vrtá na první pokus. Zbývá to nejlepší: foťák.')}
  if(lv===2){
    if(at(.3)||at(.8))beep(520,.1);if(at(1.3)){beep(1600,.05,'square',.1);beep(220,.12,'square',.08,.06)}
    if(ft>1.8&&ft<3.2){buzzT-=dt;if(buzzT<=0){buzzT=.09;beep(120,.08,'sawtooth',.03)}}
    if(ft>4)dev=Math.min(1,dev+dt/6.5);wob=Math.max(0,wob-dt*2.5);
    if(dev>=1){if(!doneT){good();burst(200,320,'#ffd27a',40)}doneT+=dt;if(doneT>1.8)clearLevel('')}}
}
function down(x,y){
  if(phase==='finale'){if(lv===2&&ft>4&&dev<1){dev=Math.min(1,dev+.05);wob=1;beep(300+dev*500,.05,'triangle',.07)}return}
  let best=null,bd=1e9;
  belts.forEach((b,i)=>{if(Math.abs(y-ROW[i])>46)return;for(const p of b.a){const d=Math.abs(x-p.x);if(d<CW/2+GAP/2&&d<bd){bd=d;best=[b,p,ROW[i]]}}});
  if(!best||got>=total())return;const[b,p,py]=best;
  if(hit(q,p)){
    b.a.splice(b.a.indexOf(p),1);const tg=BUILDS[lv][got];fly.push({p,x0:p.x-33,y0:py,x1:tg[0],y1:tg[1],t:0});gone.push({p,x:p.x,y:py,t:.22});
    got++;qh++;streak++;idle=0;moodT=.8;mood=1;burst(p.x,py,HEX[p.barva],10);if(navigator.vibrate)navigator.vibrate(12);
    const f=Math.pow(1.06,Math.min(streak,14));beep(520*f,.1);beep(780*f,.12,'triangle',.09,.06);
    if(streak%8===0&&lives<3){lives++;float('COMMIT: pojistka zpět!',200,176,'#a8f0b0');burst(28+(lives-1)*38,18,'#a8f0b0',16)}
    else if(streak%5===0)float(streak+'× v řadě!',p.x,py-46,'#ffd27a');
    if(got<total()&&qh>=NEED[lv][Math.min(qi,NEED[lv].length-1)])next();
    return}
  p.no=.45;
  if(grace>0&&!(pauseT>0)){float('Pozor, nový dotaz',p.x,py-46,'#ffd27a');beep(300,.08);return}
  const bl=blame(q,p),cols=[...new Set(bl.map(n=>n.col))];errN++;
  let ora='ORA-01403: no data found',why='Neprošel: '+desc(p);
  if(pauseT>0)why='Nic se nerovná NULL. Ani NULL. Počkej, až dotaz doběhne.';
  else if(p.velikost===null&&cols.includes('velikost')){ora='ORA-01400: cannot insert NULL into ("DILNA"."STAVBA"."VELIKOST")';why='NULL není větší, menší ani mezi. Prostě se neví.'}
  else if(cols.length===1&&errN%2===0)ora=`ORA-02290: check constraint (DILNA.${cols[0].toUpperCase()}_CK) violated`;
  err={ora,why,b:bl,t:3.6};mood=-1;moodT=1.2;
  if(pauseT>0&&trap){trap=false;err.why='Nic se nerovná NULL. Ani NULL. Tahle past je zdarma, chvíli počkej.';bad();return}
  streak=0;lives--;blowT=.6;burst(28+lives*38,18,'#ffb454',18);
  if(lives<=0)return lose(`ORA-00028: your session has been killed. Tři pojistky jsou pryč. Poslední kus: ${desc(p)}. O ten si dotaz neřekl.`);
  bad();
}

/* ---------- kreslení: vlastní pomocníci, aby šlo kreslit i do mezipaměti ---------- */
const MAIN=cv.getContext('2d');let ctx=MAIN;
function rr(x,y,w,h,r,col,st,lw=2){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();if(col){ctx.fillStyle=col;ctx.fill()}if(st){ctx.strokeStyle=st;ctx.lineWidth=lw;ctx.stroke()}}
function circ(x,y,r,col,st,lw=2){ctx.beginPath();ctx.arc(x,y,Math.max(0,r),0,7);if(col){ctx.fillStyle=col;ctx.fill()}if(st){ctx.strokeStyle=st;ctx.lineWidth=lw;ctx.stroke()}}
function oval(x,y,a,b,col,rot=0){ctx.beginPath();ctx.ellipse(x,y,a,b,rot,0,7);ctx.fillStyle=col;ctx.fill()}
function line(a,b,c,d,col,lw=2){ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineCap='round';ctx.stroke()}
function say(s,x,y,size,col,al='center',w=600,fam=SANS){ctx.font=`${w} ${size}px ${fam}`;ctx.textAlign=al;ctx.textBaseline='middle';ctx.fillStyle=col;ctx.fillText(s,x,y)}
const mono=(s,x,y,size,col,al='left',w=600)=>say(s,x,y,size,col,al,w,MONO);
function poly(a,col,st,lw=1.5){ctx.beginPath();a.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();if(col){ctx.fillStyle=col;ctx.fill()}if(st){ctx.strokeStyle=st;ctx.lineWidth=lw;ctx.lineJoin='round';ctx.stroke()}}
const stops=(g,c)=>{c.forEach((k,i)=>g.addColorStop(i/(c.length-1),k));return g};
const lg=(x0,y0,x1,y1,...c)=>stops(ctx.createLinearGradient(x0,y0,x1,y1),c),rg=(x,y,r,...c)=>stops(ctx.createRadialGradient(x-r*.3,y-r*.35,r*.05,x,y,r),c),glow=(x,y,r,...c)=>stops(ctx.createRadialGradient(x,y,0,x,y,r),c);
const breakL=(s,mw)=>{const L=[];let l='';for(const z of s.split(' ')){const n=l?l+' '+z:z;if(ctx.measureText(n).width>mw&&l){L.push(l);l=z}else l=n}L.push(l);return L};
/* mezipaměť obrázků */
const cache=new Map();let cacheK=0;
function sprite(key,w,h,fn){
  const k=cv._k||2;if(k!==cacheK){cache.clear();cacheK=k}
  let c=cache.get(key);if(c){cache.delete(key);cache.set(key,c);return c}
  c=document.createElement('canvas');c.width=Math.ceil(w*k);c.height=Math.ceil(h*k);const old=ctx;ctx=c.getContext('2d');ctx.scale(k,k);fn();ctx=old;
  cache.set(key,c);if(key[0]==='#'&&cache.size>75)for(const o of cache.keys())if(o[0]==='#'){cache.delete(o);break}return c;
}
const blit=(c,x,y,w,h)=>ctx.drawImage(c,x,y,w,h);

function gear(x,y,r,n,col,dk,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.beginPath();for(let i=0;i<n;i++){const a=i/n*Math.PI*2,w=Math.PI/n;for(const[o,s]of[[-.75,.8],[-.4,1],[.4,1],[.75,.8]])ctx.lineTo(Math.cos(a+o*w)*r*s,Math.sin(a+o*w)*r*s)}
  ctx.closePath();ctx.fillStyle=rg(0,0,r*1.3,'#fff',col,col,dk);ctx.fill();ctx.strokeStyle=dk;ctx.lineWidth=1.6;ctx.stroke();circ(0,0,r*.55,null,dk+'aa',1.4);for(let i=0;i<5;i++)circ(Math.cos(i*1.257)*r*.4,Math.sin(i*1.257)*r*.4,r*.08,dk);circ(0,0,r*.2,'#f6ead2',dk,1.4);ctx.restore()}
function shape(p,x,y,k=1,rot=0){
  const c=HEX[p.barva],d=DARK[p.barva];ctx.save();ctx.translate(x,y);ctx.rotate(rot);const s=k*(.8+(p.velikost===null?6:p.velikost)*.022);ctx.scale(s,s);
  if(p.typ==='šroub'){ctx.rotate(.5);poly([[-5,20],[5,20],[0,29]],d);rr(-5.5,-10,11,32,2,lg(-5,0,5,0,d,c,'#ffffffcc',c,d),d,1.2);for(let i=0;i<6;i++)line(-6.5,-2.5+i*4.6,6.5,-5.5+i*4.6,d,1.8);rr(-14,-22,28,13,4,lg(-14,0,14,0,d,c,c,d),d,1.6);rr(-10,-20,18,3.4,1.7,'#ffffffa0');line(-5,-22,-5,-9.5,d+'88',1.2);line(5,-22,5,-9.5,d+'88',1.2)}
  else if(p.typ==='matice'){const h=r=>[0,1,2,3,4,5].map(i=>[Math.cos(i*Math.PI/3)*r,Math.sin(i*Math.PI/3)*r]);poly(h(23),lg(-15,-20,15,20,'#fff',c,c,d),d,2);circ(0,0,16,c,'#ffffff77',1.4);circ(0,0,10.5,'#f6ead2',d,2.2);circ(0,0,8,null,d+'99',1.2);ctx.beginPath();ctx.arc(0,0,13.3,3.5,5);ctx.strokeStyle='#ffffffb0';ctx.lineWidth=2.4;ctx.stroke()}
  else if(p.typ==='kolo')gear(0,0,24,9,c,d);
  else if(p.typ==='čočka'){circ(0,0,23,lg(-16,-16,16,16,'#fff',c,c,d),d,1.8);for(let i=0;i<24;i++){const a=i*.2618;line(Math.cos(a)*19.5,Math.sin(a)*19.5,Math.cos(a)*22,Math.sin(a)*22,d+'aa',1)}circ(0,0,17,rg(0,0,18,'#ffffff','#c5ebf8','#6fb0cf','#2f6d8d'),d,1.6);ctx.beginPath();ctx.arc(0,0,12,3.4,4.6);ctx.strokeStyle='#fff';ctx.lineWidth=3.4;ctx.lineCap='round';ctx.stroke();circ(6,7,2.4,'#fffb')}
  else{rr(-24,-18,48,36,4,lg(-24,-18,24,18,c,c,d),d,2);for(let i=0;i<4;i++){line(-20,-11+i*7,-10,-11+i*7,'#ffffffaa',1.5);line(10,-11+i*7,20,-11+i*7,'#ffffffaa',1.5);circ(-20,-11+i*7,1.7,'#ffe9a0');circ(20,-11+i*7,1.7,'#ffe9a0')}rr(-10,-10,20,20,2,lg(-10,-10,10,10,'#4a515c','#15181d'),'#0008',1);circ(-6,-6,1.6,'#fff9');line(-4,3,5,3,'#ffffff55',1.4)}
  ctx.restore();
}

/* ---------- stavby: [x, y, kresba], jeden díl za jeden zásah ---------- */
const spinA=()=>phase==='finale'&&lv===1?Math.min(ft,1)*ft*20:0;
const leg=(x,y,w,h)=>()=>{rr(x,y,w,h,2,lg(x,0,x+w,0,'#f0bd80','#d3945a','#935926'),'#6f421d',1.3);line(x+w*.4,y+10,x+w*.45,y+h-14,'#6f421d44',1);rr(x-1,y+h-6,w+2,6,1.5,'#2b2420')};
const scr=(x,y,r=4)=>[x,y,()=>{circ(x+.6,y+1,r+.6,'#0004');circ(x,y,r,rg(x,y,r,'#fff','#b8c0c8','#6f7a84'),'#4c545c',1);line(x-r*.55,y-r*.3,x+r*.55,y+r*.3,'#39424a',1.3)}];
const plank=i=>{const f=j=>80+48*j,b=j=>112+35.2*j;return[(f(i)+f(i+1)+b(i)+b(i+1))/4,232,()=>{poly([[b(i),214],[b(i+1),214],[f(i+1),250],[f(i),250]],lg(0,214,0,250,...(i%2?['#c48747','#e3aa69']:['#d39a58','#f2c284'])),'#7a4a22',1.2);poly([[f(i),250],[f(i+1),250],[f(i+1),260],[f(i),260]],lg(0,250,0,260,'#c98a4d','#96602f'),'#7a4a22',1.2);
  for(let g=1;g<4;g++){const t=g/4;ctx.beginPath();ctx.moveTo(b(i)+35.2*t,216);ctx.quadraticCurveTo(b(i)+35.2*t+(i%2?5:-5),232,f(i)+48*t,249);ctx.strokeStyle='#8a562955';ctx.lineWidth=1.1;ctx.stroke()}if(i%2===0){ctx.beginPath();ctx.ellipse(f(i)+26+i*2,238,5,2.4,0,0,7);ctx.strokeStyle='#8a562988';ctx.stroke()}}]};
const TABLE=[
 [124,290,leg(118,252,12,74)],[276,290,leg(270,252,12,74)],[200,256,()=>rr(128,250,144,14,2,'#8a5526','#6f421d',1.2)],
 [99,300,leg(91,256,16,88)],[301,300,leg(293,256,16,88)],[200,268,()=>{rr(107,258,186,26,2,lg(0,258,0,284,'#a56a35','#d3945a','#b97b41'),'#6f421d',1.4);line(116,266,284,268,'#6f421d33',1);line(116,275,284,274,'#6f421d33',1)}],
 plank(0),plank(1),plank(2),plank(3),plank(4),scr(100,244),scr(300,244),scr(122,220,3.4),scr(278,220,3.4),
 [200,271,()=>{rr(160,263,80,19,3,lg(0,263,0,282,'#f7cf98','#d79c5c'),'#6f421d',1.5);rr(163,266,74,13,2,null,'#6f421d44',1)}],
 [200,272,()=>{circ(200.5,274,4.6,'#0004');circ(200,272,4.6,rg(200,272,4.6,'#fff3c4','#e0ab30','#9a6d0f'),'#7c5a10',1)}],
 [110,218,()=>{oval(110,237,24,3.5,'#0003');rr(88,222,36,14,3,lg(0,222,0,236,'#75a8d2','#2f567a'),'#1c384f',1.4);rr(88,204,11,20,2,lg(88,0,99,0,'#86b5da','#3d6c96'),'#1c384f',1.4);rr(111,204,11,20,2,lg(111,0,122,0,'#86b5da','#3d6c96'),'#1c384f',1.4);rr(97,206,3,14,1,'#dfe6ea');rr(110,206,3,14,1,'#dfe6ea');line(122,213,137,213,'#c4ccd3',4);line(137,204,137,223,'#e7ecef',3)}],
 [272,200,()=>{poly([[284,190],[302,183],[330,240],[250,240]],lg(0,186,0,240,'#ffe9a088','#ffe9a000'));oval(272,229,18,4,'#0003');rr(256,222,32,7,3.5,lg(0,222,0,229,'#ef6a5c','#a32a20'),'#7a1c15',1.2);line(272,222,262,198,'#8f231a',5);line(262,198,280,178,'#8f231a',5);line(271,220,261.5,198,'#e2584a',2);line(262,197,279,178,'#e2584a',2);circ(262,198,4,'#dfe6ea','#59636c',1.2);poly([[274,172],[289,164],[305,183],[282,194]],lg(274,166,300,192,'#ff7a6a','#c23326'),'#7a1c15',1.4);oval(293.5,188.5,11.5,3.4,'#fffbd8',-.42)}],
 [190,214,()=>{oval(191,233,15,3,'#0003');ctx.beginPath();ctx.arc(203,221,6,-1.5,1.6);ctx.strokeStyle='#dfe6ea';ctx.lineWidth=3.4;ctx.stroke();rr(178,210,25,23,4,lg(178,0,203,0,'#fff','#fff','#b9c5cd'),'#79858d',1.2);oval(190.5,212,10.5,2.6,'#5a3520');ctx.beginPath();ctx.moveTo(190,229);ctx.bezierCurveTo(178,221,185,214,190,219);ctx.bezierCurveTo(195,214,202,221,190,229);ctx.fillStyle='#dc3c30';ctx.fill()}]
];
const wire=(c,o)=>()=>{const w=(col,l)=>{ctx.beginPath();ctx.moveTo(156+o,268);ctx.bezierCurveTo(140+o*3,250,176+o,246,158+o*3,226);ctx.strokeStyle=col;ctx.lineWidth=l;ctx.lineCap='round';ctx.stroke()};w('#0006',4.4);w(c,3)};
const DRILL=[
 [158,262,()=>poly([[138,228],[182,228],[186,306],[136,306]],lg(136,0,186,0,'#1b5c66','#0d333a'),'#082428',2)],
 [190,212,()=>{rr(112,184,150,54,14,lg(0,184,0,238,'#0a2a30','#1b5c66'),'#082428',2)}],
 [160,320,()=>{rr(110,304,102,31,7,lg(0,304,0,335,'#6b7885','#353f49','#1d242b'),'#11161a',2);rr(116,307,90,4,2,'#ffffff33')}],
 [160,322,()=>{for(let i=0;i<4;i++){if(i<3)circ(127+i*13,322,9,glow(127+i*13,322,9,'#7be08a88','#7be08a00'));rr(122+i*13,317,10,11,2,i<3?'#8df09c':'#2f5237','#11161a',1)}mono('5 Ah',206,323,12,'#dfe6ea','right',700)}],
 [158,302,()=>{for(const x of[146,162]){rr(x,297,9,10,1,lg(x,0,x+9,0,'#ffe79a','#d09a22'),'#8a6510',1)}}],
 [160,280,()=>{rr(145,266,30,26,3,'#2b9a53','#125a2c',1.4);rr(152,272,14,12,1,'#20242b');for(let i=0;i<3;i++){line(147,271+i*7,151,271+i*7,'#d6f5dc',1.2);line(167,271+i*7,172,271+i*7,'#d6f5dc',1.2)}circ(155,275,1.2,'#fff9')}],
 [152,248,wire('#ff5a4c',-2)],[166,248,wire('#5a9cff',3)],
 [160,211,()=>rr(132,190,58,42,6,lg(0,190,0,232,'#fff','#cbd4db','#76828d'),'#4c565f',1.8)],
 [161,211,()=>{for(let i=0;i<5;i++)rr(139+i*9.5,195,6.5,32,3,lg(0,195,0,227,'#ffc78a','#e08a42','#8a4316'),'#6d3208',.8)}],
 [214,211,()=>rr(186,208,74,6,3,lg(0,208,0,214,'#fff','#8d98a2'),'#59636c',1)],
 [126,211,()=>{for(let i=0;i<5;i++){const h=Math.abs(Math.sin(i*1.25+spinA()))*18+3;line(126,211-h,126,211+h,i%2?'#3a4650':'#56646f',4)}rr(122,205,8,12,3,'#97a3ad','#3a4650',1)}],
 [207,211,()=>gear(207,211,20,12,'#d5b04a','#7c5d10',spinA()*.4)],
 [231,203,()=>gear(231,203,12,8,'#c9d2d9','#59636c',-spinA()*.6)],
 [249,211,()=>{rr(244,194,11,34,3,lg(0,194,0,228,'#e3e9ee','#8d98a2'),'#4c565f',1.4);for(let i=0;i<3;i++)circ(249.5,201+i*10,3,rg(249.5,201+i*10,3,'#fff','#9aa5af'),'#59636c',1)}],
 [260,211,()=>{rr(254,187,16,48,5,lg(0,187,0,235,'#7a8691','#3a434b','#1d242b'),'#11161a',1.8);for(let i=0;i<5;i++)line(257,194+i*8.5,266,194+i*8.5,'#ffffff55',1.5)}],
 [284,211,()=>{poly([[270,191],[290,191],[300,200],[300,222],[290,231],[270,231]],lg(0,191,0,231,'#d3dbe1','#7d8791','#343d45'),'#1f262b',1.8);const s=(spinA()*8)%9;for(let i=0;i<4;i++){const y=194+((i*9+s)%34);line(272,y,290,y,'#1f262b77',2)}}],
 [305,211,()=>poly([[300,202],[312,206.5],[312,215.5],[300,220]],lg(0,202,0,220,'#fff','#8d98a2'),'#4c565f',1.4)],
 [335,211,()=>{poly([[312,208],[350,208],[359,211],[350,214],[312,214]],lg(0,207,0,215,'#fff','#7d8791'),'#3f4850',1);const s=(spinA()*3)%8;for(let i=0;i<5;i++){const x=313+((i*8+s)%36);line(x,214,x+4,208,'#3f4850',1.6)}}],
 [188,252,()=>{ctx.beginPath();ctx.moveTo(181,238);ctx.lineTo(196,238);const pr=spinA()?-4:0;ctx.quadraticCurveTo(187+pr,250,195+pr,264);ctx.lineTo(183,264);ctx.closePath();ctx.fillStyle=lg(181,0,196,0,'#a32a20','#f0584a');ctx.fill();ctx.strokeStyle='#7a1510';ctx.lineWidth=1.6;ctx.stroke()}],
 [240,242,()=>{poly([[250,239],[352,226],[352,276],[250,243]],lg(250,0,352,0,'#fff7b077','#fff7b000'));rr(226,236,24,9,4,'#262d33','#11161a',1.3);circ(246,240.5,3.6,'#fffbd0')}],
 [150,206,()=>{ctx.beginPath();ctx.moveTo(124,182);ctx.lineTo(258,182);ctx.lineTo(258,192);ctx.lineTo(200,192);ctx.quadraticCurveTo(188,194,186,206);ctx.lineTo(182,239);ctx.lineTo(120,239);ctx.quadraticCurveTo(108,234,108,211);ctx.quadraticCurveTo(108,184,124,182);ctx.closePath();ctx.fillStyle=lg(0,182,0,239,'#ffc069','#f08a2b','#b9560a');ctx.fill();ctx.strokeStyle='#8a3f08';ctx.lineWidth=2;ctx.stroke();line(126,187,252,187,'#fff8',2.6);for(let i=0;i<3;i++)rr(117+i*8,222,4.4,11,2,'#5c2c08')}],
 [160,270,()=>{poly([[137,240],[181,240],[185,302],[136,302]],lg(136,0,186,0,'#3a434b','#6b7782','#252c32'),'#11161a',2);for(let i=0;i<6;i++){line(143,249+i*8.5,174,249+i*8.5,'#0007',3);line(143,250.6+i*8.5,174,250.6+i*8.5,'#ffffff22',1)}}],
 [148,207,()=>{rr(117,197,64,20,4,INK,'#8a3f08',1.4);say('TATA 18V',149,207.5,12.5,'#9c3a08','center',800)}]
];
const half=(x0,x1)=>()=>{ctx.save();ctx.beginPath();ctx.rect(x0,170,x1-x0,170);ctx.clip();ctx.beginPath();const x=93,y=182,w=214,h=140,r=22;ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();ctx.moveTo(244,256);ctx.arc(200,256,44,0,Math.PI*2,true);ctx.closePath();ctx.fillStyle=lg(0,182,0,322,'#fffaf0','#f0e2c2','#c4aa78');ctx.fill('evenodd');ctx.strokeStyle='#7d6536';ctx.lineWidth=2;ctx.stroke();line(112,186,288,186,'#fffc',2.5);ctx.restore();line(200,184,200,210,'#7d653655',1)};
const CAM=[
 [200,252,()=>{rr(97,186,206,132,18,lg(0,186,0,318,'#7a8691','#2c343b'),'#171d22',2.4);rr(105,194,190,116,12,'#1b2229')}],
 [150,240,()=>{rr(112,204,72,92,4,lg(112,204,184,296,'#2ea35c','#14592e'),'#0c3d1f',1.6);for(let i=0;i<7;i++){line(117,212+i*12,132+i%3*8,212+i*12,'#8fe0aa',1.4);circ(117,212+i*12,1.8,'#ffe9a0')}}],
 [152,250,()=>{rr(140,238,28,28,3,lg(140,238,168,266,'#4a515c','#0c0e11'),'#000',1);for(let i=0;i<4;i++){line(136,242+i*7,140,242+i*7,'#d5dce2',1.6);line(168,242+i*7,172,242+i*7,'#d5dce2',1.6)}circ(145,243,1.8,'#fff9')}],
 [203,212,()=>{for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(170,206+i*3);ctx.bezierCurveTo(200,190+i*3,205,232+i*3,236,212+i*3);ctx.strokeStyle=['#e2473b','#f0c44a','#4a8ff0','#e8edf1'][i];ctx.lineWidth=2.4;ctx.stroke()}}],
 [270,250,()=>{for(let i=0;i<2;i++){const x=252+i*20;rr(x+4,217,9,6,1.5,'#d5dce2');rr(x,222,17,62,4,lg(x,0,x+17,0,'#3d4a56','#9fb0bd','#2b343b'),'#10151a',1.4);rr(x,222,17,15,4,lg(x,0,x+17,0,'#b06f12','#ffc463','#a06008'),'#7c4d0b',1);say('+',x+8.5,250,13,'#fff',undefined,800)}}],
 [230,300,()=>{rr(214,290,40,16,5,lg(0,290,0,306,'#fff','#7d8791'),'#3f4850',1.4);line(254,298,266,298,'#d5dce2',4)}],
 [126,290,()=>gear(128,288,18,11,'#d5b04a','#7c5d10')],[150,300,()=>gear(151,299,10,8,'#c9d2d9','#59636c',.4)],
 [186,300,()=>{ctx.beginPath();for(let i=0;i<=80;i++)ctx.lineTo(168+i*.45,300+Math.sin(i*.63)*5);ctx.strokeStyle='#e3e9ee';ctx.lineWidth=2;ctx.lineJoin='round';ctx.stroke()}],
 scr(110,199,5),scr(290,199,5),scr(110,305,5),scr(290,305,5),
 [200,256,()=>{circ(200,256,43,lg(160,216,240,296,'#fff','#9aa5af','#4c565f'),'#262d33',2);circ(200,256,34,'#101418')}],
 [200,256,()=>{for(let i=0;i<6;i++){ctx.save();ctx.translate(200,256);ctx.rotate(i*Math.PI/3);poly([[10,-8],[33,-12],[33,12],[2,13]],i%2?'#39434c':'#5b6874','#1a2025',1);ctx.restore()}}],
 [200,256,()=>circ(200,256,20,rg(200,256,20,'#e0d5ff','#6b5ac5','#140f33'),'#8fa0ad',2)],
 [146,230,half(80,200)],[254,230,half(200,320)],
 [124,250,()=>['#dc3c30','#f08a2b','#eab41c','#2a9d55','#2f74dc'].forEach((c,i)=>{ctx.fillStyle=c;ctx.fillRect(106+i*7,190,7,124)})],
 [200,256,()=>{circ(202,261,53,'#0000002e');circ(200,256,51,lg(150,206,250,306,'#8592a0','#39434c','#14191e'),'#0d1114',2);circ(200,256,38,'#0d1114','#59646e',1.5)}],
 [200,214,()=>{for(let i=0;i<40;i++){const a=i/40*Math.PI*2;line(200+Math.cos(a)*44,256+Math.sin(a)*44,200+Math.cos(a)*48.5,256+Math.sin(a)*48.5,i%5?'#ffffff55':'#ffb454',1.6)}}],
 [200,256,()=>{circ(200,256,34,rg(200,256,34,'#a8e4ff','#3c6fc9','#2a1a66','#0a0820'));circ(200,256,23,null,'#ffffff26',2);circ(200,256,14,null,'#c79bff33',2);ctx.beginPath();ctx.arc(200,256,26,3.5,4.7);ctx.strokeStyle='#ffffffcc';ctx.lineWidth=5;ctx.lineCap='round';ctx.stroke();oval(212,271,7,4,'#ffb0e066',-.7);circ(206,264,2.4,'#fff9')}],
 [200,186,()=>{rr(178,172,44,28,6,lg(0,172,0,200,'#7a8691','#262d33'),'#0d1114',1.8);rr(185,178,30,16,3,lg(185,178,215,194,'#d5f3ff','#4b7f98','#1f3b49'),'#0d1114',1.2);line(190,191,199,181,'#fffb',2.5)}],
 [270,206,()=>{rr(246,192,46,26,5,lg(0,192,0,218,'#fff','#b4bfc8'),'#59636c',1.8);rr(250,196,38,18,3,lg(250,196,288,214,'#fff','#b9d2df','#fff'),'#8aa3b0',1);for(let i=0;i<5;i++)line(255+i*7,197,255+i*7,213,'#8aa3b066',1)}],
 [272,178,()=>{const d=phase==='finale'&&lv===2&&ft>1.2&&ft<1.5?4:0;rr(264,168+d,20,11,4,lg(0,168,0,179,'#ff8577','#b3231a'),'#6d120c',1.3);rr(260,177,28,7,2,lg(0,177,0,184,'#7a8691','#39434c'),'#262d33',1.2)}],
 [130,178,()=>{rr(116,170,30,13,3,lg(116,0,146,0,'#8d98a2','#fff','#6b757e'),'#3f4850',1.4);for(let i=0;i<6;i++)line(120+i*4.4,172,120+i*4.4,181,'#3f485077',1.2)}],
 [200,316,()=>{rr(136,309,128,9,4,'#12171b','#7d6536',1.4);line(142,316,258,316,'#ffffff2a',1)}],
 [270,296,()=>{rr(249,286,48,18,3,lg(0,286,0,304,'#fff0c0','#d5a436'),'#7c5d10',1.3);say('TATA 1',273,295.5,12,'#4b3407','center',800)}]
];
const BUILDS=[TABLE,DRILL,CAM];

/* ---------- scéna ---------- */
const SKY=[['#5fa8dc','#bfe4f2','#fff0c8'],['#3f8fd0','#8fd0ee','#dff4f0'],['#2a3f86','#d8647a','#ffc07a']];
function wall(){
  ctx.fillStyle=lg(0,140,0,352,'#1d3242','#35505f');ctx.fillRect(0,0,W,356);
  /* děrovaná deska */
  rr(10,172,296,152,6,lg(0,172,0,324,'#7b5a3c','#5e432c'),'#2d1e12',2);for(let x=24;x<300;x+=17)for(let y=184;y<320;y+=17){circ(x,y+.8,2,'#ffffff18');circ(x,y,1.8,'#2d1e12')}
  ctx.fillStyle=glow(200,215,170,'#ffe3a266','#ffe3a200');ctx.fillRect(0,140,W,216);
  /* nářadí na stěně */
  ctx.save();ctx.globalAlpha=.72;
  line(76,190,76,240,'#0004',7);line(74,188,74,238,'#a86a34',6);rr(60,180,29,12,3,lg(0,180,0,192,'#c9d2d9','#6b757e'),'#2d1e12',1.2);
  ctx.beginPath();ctx.arc(284,192,9,.9,5.4);ctx.strokeStyle='#9aa5af';ctx.lineWidth=5.5;ctx.stroke();line(287,201,293,238,'#9aa5af',6);circ(293,238,2.4,'#2d1e12');
  poly([[232,180],[262,180],[258,192],[236,190]],'#0000');ctx.restore();
  /* polička s kořenkami na šroubky */
  /* okno do tepla */
  const S=SKY[lv];rr(312,170,82,92,6,lg(312,0,394,0,'#9a6434','#6b4423'),'#2d1a0d',2);ctx.save();ctx.beginPath();ctx.rect(319,177,68,78);ctx.clip();ctx.fillStyle=lg(0,177,0,230,...S);ctx.fillRect(319,177,68,54);
  const sy=[205,192,224][lv];circ(346,sy,22,glow(346,sy,22,'#fff6c8cc','#fff6c800'));circ(346,sy,7,'#fffbe0');if(lv===2)for(const[x,y]of[[326,183],[340,190],[362,182],[331,199]])circ(x,y,.9,'#fff');
  ctx.fillStyle=lg(0,230,0,248,...(lv===2?['#a0507a','#2a4a86']:['#1f8fb5','#4fd0c6']));ctx.fillRect(319,230,68,20);oval(350,257,46,10,'#f0d59a');
  ctx.restore();line(353,177,353,255,'#7d4f28',3.4);line(319,216,387,216,'#7d4f28',3.4);rr(308,258,90,8,2,lg(0,258,0,266,'#b97b41','#7d4f28'),'#2d1a0d',1.4);
  poly([[322,177],[336,177],[322,214]],'#ffffff1c');
  /* podlaha nebo ponk */
  if(lv===0){ctx.fillStyle=lg(0,320,0,352,'#6b4c38','#3c2a1f');ctx.fillRect(0,320,W,36);line(0,320,W,320,'#1f1510',2.4);for(let i=-3;i<14;i++)line(200+(i-5)*34,321,200+(i-5)*46,352,'#0003',1.4);oval(200,341,128,8,'#00000050')}
  else{ctx.fillStyle=lg(0,328,0,352,'#d79a58','#7c4d24');ctx.fillRect(0,328,W,28);line(0,328.5,W,328.5,'#ffd9a0',2);line(0,338,W,339,'#7c4d2455',1);line(40,344,W,346,'#7c4d2455',1);oval(lv===1?162:200,336,lv===1?70:112,5,'#00000058');
    rr(18,308,26,21,3,'#c9e6f2aa','#59636c',1.2);rr(17,303,28,7,2,'#c23326');for(let i=0;i<7;i++)circ(23+i%4*5.4,325-(i>3?5:0),2.6,'#8d98a2','#4c565f',.7)}
  ctx.fillStyle=lg(0,146,0,176,'#0b141ccc','#0b141c00');ctx.fillRect(0,146,W,30);
}
function palmLeaf(){ctx.save();ctx.beginPath();ctx.rect(319,177,68,78);ctx.clip();ctx.beginPath();ctx.moveTo(380,257);ctx.quadraticCurveTo(382,222,370,203);ctx.strokeStyle='#2b190c';ctx.lineWidth=4;ctx.stroke();for(let i=0;i<7;i++){const a=i*.9+Math.sin(clk*.9+i*.2)*.07;ctx.beginPath();ctx.moveTo(370,203);ctx.quadraticCurveTo(370+Math.cos(a)*12,194+Math.sin(a)*9,370+Math.cos(a)*23,205+Math.sin(a)*15);ctx.strokeStyle='#17492c';ctx.lineWidth=3.6;ctx.lineCap='round';ctx.stroke()}for(let i=0;i<3;i++)line(326+i*12+Math.sin(clk+i)*4,234+i*5,336+i*12+Math.sin(clk+i)*4,234+i*5,'#ffffff77',1.3);ctx.restore();line(353,177,353,255,'#7d4f28',3.4);line(319,216,387,216,'#7d4f28',3.4)}
function dust(){for(let i=0;i<14;i++){const x=(i*61+Math.sin(clk*.3+i)*18+clk*4)%W,y=178+((i*37+clk*(3+i%3))%140);ctx.globalAlpha=.16+.14*Math.sin(clk+i*2);circ(x,y,1.1+i%3*.4,'#ffe9b8')}ctx.globalAlpha=1}
const LC=['#ff6a5c','#ffd24a','#6fdc8c','#6fb6ff'],sag=x=>Math.sin(x/100*Math.PI)**2*9;
function lights(){for(let i=0;i<11;i++){const x=18+i*36.5,y=163+sag(x),c=LC[i%4],on=.55+.45*Math.sin(clk*2.4+i*1.7);ctx.globalAlpha=on*.7;blit(sprite('glow'+i%4,32,32,()=>{ctx.fillStyle=glow(16,16,16,c+'aa',c+'00');ctx.fillRect(0,0,32,32)}),x-16,y-16,32,32);ctx.globalAlpha=1;rr(x-2,y-8,4,4,1,'#2c4636');oval(x,y,3.6,5.4,c);oval(x-1,y-1.6,1.1,1.8,'#fffc')}}
function gecko(){
  const act=moodT>0,up=mood>0,w=act?Math.sin(clk*(up?18:40))*(up?.14:.05):Math.sin(clk*1.4)*.05,c=act&&!up?'#e8a83e':'#74d66c',l=act&&!up?'#ffd58a':'#b9f5a2',d='#256030',tl=Math.sin(clk*2);
  ctx.save();ctx.translate(40,254+(act&&up?-Math.abs(Math.sin(clk*9))*4:0));ctx.rotate(.18+w);ctx.lineCap='round';
  for(const[col,lw]of[[d,9],[c,6.4]]){ctx.beginPath();ctx.moveTo(0,14);ctx.bezierCurveTo(4,38,-20+tl*7,44,-8+tl*9,62);ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.stroke();
    for(const[a,b,s]of[[-1,-14,-1],[1,-14,-1],[-1,12,1],[1,12,1]]){ctx.beginPath();ctx.moveTo(a*6,b);ctx.quadraticCurveTo(a*20,b,a*19,b+s*12);ctx.strokeStyle=col;ctx.lineWidth=lw*.75;ctx.stroke();for(let i=-1;i<2;i++)circ(a*19+i*4.4,b+s*15,lw*.36,col)}}
  ctx.beginPath();ctx.ellipse(0,-2,11.5,23,0,0,7);ctx.fillStyle=c;ctx.fill();ctx.strokeStyle=d;ctx.lineWidth=1.6;ctx.stroke();oval(0,-2,5.5,18,l);for(let i=0;i<5;i++)circ(i%2?7:-7,-15+i*7,2,d+'66');
  ctx.beginPath();ctx.ellipse(0,-33,13.5,14,0,0,7);ctx.fillStyle=c;ctx.fill();ctx.stroke();oval(0,-26,8,5,l);
  const bl=clk%4<.14;for(const a of[-1,1]){circ(a*9.5,-35,5.8,'#fff',d,1.2);if(bl)line(a*9.5-4,-35,a*9.5+4,-35,d,2);else{circ(a*9.5+Math.sin(clk*.8)*1.5,-34,3,'#122');circ(a*9.5+Math.sin(clk*.8)*1.5-1,-35.2,1,'#fff')}}
  ctx.beginPath();if(act&&!up)ctx.arc(0,-24,2.8,0,7);else ctx.arc(0,-29,6.5,.35,2.8);ctx.strokeStyle=d;ctx.lineWidth=1.8;ctx.stroke();for(const a of[-1,1])circ(a*9,-27,2.2,'#ff9a8c77');
  const hx=8+tl*2;ctx.beginPath();ctx.moveTo(-12,-43);ctx.quadraticCurveTo(-6,-64,hx,-62);ctx.quadraticCurveTo(6,-54,12,-43);ctx.closePath();ctx.fillStyle='#dc3c30';ctx.fill();ctx.strokeStyle='#8d1d17';ctx.lineWidth=1.4;ctx.stroke();rr(-14,-47,28,7.5,3.7,'#fff','#c9d2d9',1);circ(hx,-61,4.4,'#fff','#c9d2d9',1);
  ctx.restore();
}
function fuse(i){const x=12+i*38,y=11,ok=i<lives;rr(x+5,y,22,14,4,ok?lg(0,y,0,y+14,'#effaff','#8fc4dc'):'#3b322b','#0009',1);if(ok){const g=.6+.4*Math.sin(clk*3+i);ctx.globalAlpha=g;line(x+8,y+8,x+24,y+8,'#ff9a3d',2.4);ctx.globalAlpha=1;rr(x+8,y+2,15,3,1.5,'#fffc')}else{line(x+7,y+7,x+12,y+4,'#b9a690',2);line(x+25,y+7,x+20,y+11,'#b9a690',2);if(i===lives&&blowT>0)circ(x+16,y+7,(.6-blowT)*50,null,'#ffb454',blowT*8)}const m=lg(0,y-1,0,y+15,'#fff','#9aa5af','#59636c');rr(x,y-1,8,16,2,m,'#2b343b',1);rr(x+24,y-1,8,16,2,m,'#2b343b',1)}
const COL={k:'#7fccff',i:INK,s:'#ffd479',n:'#a5efa5'};
function panelBg(){ctx.fillStyle=lg(0,0,0,40,'#0d161e','#17242f');ctx.fillRect(0,0,W,154);rr(4,38,W-8,116,11,lg(0,38,0,154,'#4a5a68','#25323d'),'#0a1016',1.5);rr(9,42,W-18,108,8,'#07110f');ctx.save();ctx.beginPath();ctx.rect(9,42,W-18,108);ctx.clip();ctx.fillStyle=glow(200,90,230,'#17405088','#07110f00');ctx.fillRect(9,42,W-18,108);for(let y=43;y<150;y+=3){ctx.fillStyle='#ffffff06';ctx.fillRect(9,y,W-18,1)}poly([[9,42],[150,42],[60,150],[9,150]],'#ffffff07');ctx.restore()}
function panel(){
  blit(sprite('panel',W,154,panelBg),0,0,W,154);for(let i=0;i<3;i++)fuse(i);
  rr(134,12,178,13,6.5,'#ffffff1e','#0006',1);const f0=(landed+(fly.length?1-fly[0].t<0?0:fly[0].t:0))/total();if(f0>.03)rr(135,13,Math.max(11,176*f0),11,5.5,lg(0,13,0,24,'#ffd98f','#f09a2b'));say(`${got}/${total()}`,388,19,17,INK,'right',700);
  const f=grace>0&&seen>1?Math.min(1,grace):0;if(f){ctx.globalAlpha=f*(.14+panelK*.35);rr(9,42,W-18,108,8,'#ffb454');ctx.globalAlpha=1;rr(9,42,W-18,108,8,null,'#ffb454',2+Math.sin(clk*14))}
  const lh=lines.length>4?20.5:23,y0=96-(lines.length-1)*lh/2;let left=Math.floor(qT*190),cx=18,cy=y0;ctx.font=`600 ${fpx}px ${MONO}`;const cw=ctx.measureText('m').width;
  lines.forEach((l,i)=>{let x=18;for(const t of l){const s=t.t.slice(0,Math.max(0,left));left-=t.t.length;const b=err&&t.leaf&&err.b.includes(t.leaf);
      if(b)rr(x-1,y0+i*lh-10,cw*t.t.length+2,20,2,'#b02c22');if(s){mono(s,x,y0+i*lh,fpx,b?'#fff':COL[t.c]||INK);cx=x+cw*s.length;cy=y0+i*lh}x+=cw*t.t.length}});
  if(clk%1<.55)rr(cx+3,cy-8,8,16,1,'#a5efa5');
  if(f){ctx.globalAlpha=f;say('nový dotaz',W-20,56,15,'#ffd27a','right',700);ctx.globalAlpha=1}
  if(pauseT>0){rr(20,141,W-40,5,2.5,'#ffffff22');rr(20,141,Math.max(5,(W-40)*(1-pauseT/PAUSELEN)),5,2.5,'#7fccff')}
}
const cardSprite=p=>sprite(`#${p.typ}${p.barva}${p.velikost}`,CW+12,CH+14,()=>{ctx.translate(CW/2+6,CH/2+5);
  rr(-CW/2+1,-CH/2+5,CW,CH,10,'#00000066');rr(-CW/2,-CH/2,CW,CH,10,lg(0,-CH/2,0,CH/2,'#fffdf6','#f7ead0','#e6d2a9'),'#8f7a52',1.6);rr(-CW/2+3,-CH/2+3,CW-6,CH-6,8,null,'#ffffffaa',1.2);
  oval(-33,24,19,4,'#00000026');shape(p,-33,-1);if(p.velikost===null){circ(-47,-25,9.5,'#5b3fa0','#fff',1.4);say('?',-47,-24.5,14,'#fff','center',800)}
  say(p.typ,-5,-23,15.5,'#2a1c10','left',700);say(p.barva,-5,-3,15.5,DARK[p.barva],'left',700);
  if(p.velikost===null)mono('NULL',-5,20,18,'#5b3fa0','left',800);else say(p.velikost+' mm',-5,20,p.velikost>9?17.5:19.5,'#17110a','left',700)});
function card(p,y){
  const e=clamp(p.born/.3,0,1),drop=(1-e)*(1-e)*-46,sq=p.born<.45&&p.born>.3?Math.sin((p.born-.3)/.15*Math.PI)*.07:0,no=p.no?Math.sin(p.no*50)*7*p.no/.45:0;
  if(e<=0)return;const first=lv===0&&got===0&&seen===1,hint=phase==='play'&&!(pauseT>0)&&idle>(first?3:13-ease*2.5)&&hit(q,p);
  ctx.save();ctx.translate(p.x+no,y+drop);ctx.scale(1+sq,1-sq);ctx.globalAlpha=e;
  if(hint){const k=1+Math.sin(clk*7)*.03;ctx.scale(k,k)}
  blit(cardSprite(p),-CW/2-6,-CH/2-5,CW+12,CH+14);
  if(hint)rr(-CW/2-1,-CH/2-1,CW+2,CH+2,10,null,'#ff9a2b',4);
  if(p.no){ctx.globalAlpha=.75*p.no/.45;rr(-CW/2,-CH/2,CW,CH,10,'#e0483a88','#a82a22',3)}
  ctx.restore();
}
const belt=dir=>()=>{const S=W+48;ctx.fillStyle=lg(0,0,0,92,'#2a343d','#56646f','#46535d','#27313a');ctx.fillRect(0,0,S,92);for(let x=0;x<S;x+=24){poly([[x,6],[x+3,6],[x+3+dir*9,46],[x+3,86],[x,86],[x+dir*9,46]],x%48?'#ffffff12':'#ffffff22')}ctx.fillStyle='#0004';ctx.fillRect(0,4,S,3)};
const frameS=()=>{ROW.forEach((y,i)=>{const t=y-TOPY;for(const yy of[t-47,t+42]){ctx.fillStyle=lg(0,yy,0,yy+6,'#8d9aa5','#3a4650','#151c22');ctx.fillRect(0,yy,W,6);for(let x=14;x<W;x+=62)circ(x,yy+3,1.6,'#0f161c')}});ctx.fillStyle='#10181f';ctx.fillRect(0,ROW[2]+48-TOPY,W,20);
  for(let x=-10;x<W;x+=20)poly([[x,284],[x+10,284],[x+4,290],[x-6,290]],'#eab41c');
  for(const s of[0,1]){ctx.fillStyle=lg(s?W:0,0,s?W-14:14,0,'#0a1016e0','#0a101600');ctx.fillRect(s?W-14:0,0,14,290)}};
function beltsDraw(){
  ROW.forEach((y,i)=>{const d=belts[i].dir;blit(sprite('belt'+d,W+48,92,belt(d)),((offs[i]%48)+48)%48-48,y-46,W+48,92);for(const p of belts[i].a)card(p,y)});
  for(const g of gone){const u=1-g.t/.22;ctx.save();ctx.globalAlpha=(1-u)*.8;ctx.translate(g.x,g.y);ctx.scale(1+u*.25,1-u*.5);rr(-CW/2,-CH/2,CW,CH,10,'#fff8e7');ctx.restore()}
  blit(sprite('frame',W,290,frameS),0,TOPY,W,290);
}
/* rozestavěná věc: hotové díly a modrý plánek zbytku jsou v mezipaměti */
function build(){
  const BL=BUILDS[lv],live=phase==='finale';let done=landed;if(live&&lv===1){for(const b of BL)b[2]();return}
  while(done>0&&(pop[done-1]||0)<.36)done--;
  if(landed<BL.length){ctx.globalAlpha=.5;blit(sprite('plan',W,200,()=>{ctx.translate(0,-156);ctx.globalAlpha=.4;for(const b of BL)b[2]();ctx.globalAlpha=.75;ctx.globalCompositeOperation='source-atop';ctx.fillStyle='#8fd0ff';ctx.fillRect(0,156,W,200)}),0,156,W,200);ctx.globalAlpha=1;
    if(!live){ctx.globalAlpha=.28+.2*Math.sin(clk*5);BL[landed][2]();ctx.globalAlpha=1}}
  if(done){if(builtN!==done+'-'+lv){cache.delete('built');builtN=done+'-'+lv}blit(sprite('built',W,200,()=>{ctx.translate(0,-156);for(let i=0;i<done;i++)BL[i][2]()}),0,156,W,200)}
  for(let i=done;i<landed;i++){const b=BL[i],e=clamp((pop[i]||0)/.36,0,1),k=1+.6*Math.pow(1-e,2)*Math.cos(e*7);ctx.save();ctx.translate(b[0],b[1]);ctx.scale(k,k);ctx.translate(-b[0],-b[1]);b[2]();if(e<.4){ctx.globalAlpha=1-e/.4;circ(b[0],b[1],16,'#fff')}ctx.restore()}
  if(live&&lv===2&&ft>1.2&&ft<1.5)BL[25][2]();
  if(lv===0&&landed>=20)for(let i=0;i<2;i++){ctx.beginPath();for(let j=0;j<9;j++)ctx.lineTo(186+i*9+Math.sin(j*.9-clk*3+i)*2.6,206-j*3.6);ctx.strokeStyle='#ffffff66';ctx.lineWidth=2.2;ctx.stroke()}
}
let builtN='';

/* pláž na fotce, kreslí se i na závěrečnou obrazovku */
function beach(c,w,h){
  const g=(a,b,...k)=>stops(c.createLinearGradient(0,a*h,0,b*h),k),el=(x,y,a,b,col,r=0)=>{c.beginPath();c.ellipse(x*w,y*h,a*w,b*h,r,0,7);c.fillStyle=col;c.fill()};
  c.save();c.beginPath();c.rect(0,0,w,h);c.clip();
  c.fillStyle=g(0,.46,'#1f7fd4','#6cc3f0','#e4f8f4');c.fillRect(0,0,w,h*.5);
  const sg=c.createRadialGradient(.22*w,.17*h,0,.22*w,.17*h,.34*w);sg.addColorStop(0,'#fffbe0');sg.addColorStop(.2,'#fff3b0aa');sg.addColorStop(1,'#fff3b000');c.fillStyle=sg;c.fillRect(0,0,w,h*.5);el(.22,.17,.06,.06*w/h,'#fffdf0');
  for(const[x,y,s]of[[.52,.13,1],[.4,.3,.7],[.87,.33,.8]]){el(x,y+.016,.13*s,.018*s,'#c5dfee');for(const[a,b,r]of[[0,0,.05],[-.06,.008,.036],[.065,.006,.04],[.02,-.02,.042]])el(x+a*s,y+b*s,r*s,r*s*w/h*.8,'#fff')}
  c.strokeStyle='#33566b';c.lineWidth=w*.006;for(const[x,y]of[[.42,.2],[.49,.23]]){c.beginPath();c.moveTo((x-.022)*w,(y-.012)*h);c.quadraticCurveTo((x-.008)*w,(y-.016)*h,x*w,y*h);c.quadraticCurveTo((x+.008)*w,(y-.016)*h,(x+.022)*w,(y-.012)*h);c.stroke()}
  c.fillStyle='#7fb8a8';c.beginPath();c.moveTo(0,.45*h);c.quadraticCurveTo(.2*w,.35*h,.42*w,.45*h);c.fill();c.fillStyle='#3f8a62';c.beginPath();c.moveTo(0,.452*h);c.quadraticCurveTo(.09*w,.38*h,.24*w,.452*h);c.fill();
  c.fillStyle=g(.445,.74,'#0a5fa6','#1199bd','#3fd0c4','#b9f5e4');c.fillRect(0,.445*h,w,.35*h);
  c.lineCap='round';for(let i=0;i<22;i++){const x=(i*.37%1)*w,y=(.462+i*.0098)*h;c.strokeStyle=i%3?'#ffffff66':'#ffffffaa';c.lineWidth=w*(.003+i*.00012);c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+w*.03,y-h*.004,x+w*(.05+i*.002),y);c.stroke()}
  for(let i=0;i<7;i++)el(.22+Math.sin(i*2)*.03,.462+i*.017,.025+i*.004,.003,'#fff8c8aa');
  /* dřevěný člun */
  c.save();c.translate(.36*w,.565*h);el(.37-.36,.05,.14,.014,'#06506a55');const hull=()=>{c.beginPath();c.moveTo(-.14*w,-.03*h);c.quadraticCurveTo(0,.012*h,.17*w,-.05*h);c.quadraticCurveTo(.11*w,.045*h,.02*w,.045*h);c.quadraticCurveTo(-.1*w,.045*h,-.14*w,-.03*h);c.closePath()};hull();c.fillStyle='#e8483a';c.fill();c.save();c.clip();c.fillStyle='#ffd24a';c.fillRect(-.2*w,.004*h,.4*w,.013*h);c.fillStyle='#1f6fc0';c.fillRect(-.2*w,.017*h,.4*w,.05*h);c.restore();c.strokeStyle='#7a1d14';c.lineWidth=w*.004;hull();c.stroke();c.strokeStyle='#8a5c30';c.lineWidth=w*.008;c.beginPath();c.moveTo(.0,-.0*h);c.lineTo(.0,-.13*h);c.stroke();c.beginPath();c.moveTo(.008*w,-.125*h);c.quadraticCurveTo(.09*w,-.08*h,.1*w,-.03*h);c.lineTo(.008*w,-.02*h);c.closePath();c.fillStyle='#fff8e7';c.fill();c.restore();
  /* písek */
  const sand=o=>{c.beginPath();c.moveTo(0,(.79+o)*h);c.bezierCurveTo(.3*w,(.65+o)*h,.6*w,(.77+o)*h,w,(.61+o)*h);c.lineTo(w,h);c.lineTo(0,h);c.closePath()};
  sand(-.012);c.fillStyle='#ffffff77';c.fill();sand(.004);c.fillStyle='#fffffff0';c.fill();sand(.022);c.fillStyle='#e0be84';c.fill();sand(.042);c.fillStyle=g(.64,1,'#fff3d2','#f7dca2','#dfb46e');c.fill();
  c.save();sand(.05);c.clip();for(let i=0;i<130;i++)el((i*.618)%1,.68+((i*.377)%1)*.32,.003,.002,i%3?'#c9985433':'#fffb');c.restore();
  /* palmy */
  const palm=(bx,by,tx,ty,s)=>{c.save();c.globalAlpha=.25;el(bx-.14*s,by+.02,.2*s,.02*s,'#7a4d1c',-.06);c.restore();
    const at=t=>{const u=1-t,mx=bx+(bx-tx)*.15,my=(by+ty)/2+.03;return[(u*u*bx+2*u*t*mx+t*t*tx)*w,(u*u*by+2*u*t*my+t*t*ty)*h]};
    const N=24;for(let i=0;i<=N;i++){const t=i/N,[x,y]=at(t),r=(.024-.011*t)*w*s;c.beginPath();c.ellipse(x,y,r,.014*h*s,-.25,0,7);c.fillStyle=i%2?'#7d5229':'#a5733f';c.fill();c.beginPath();c.ellipse(x-r*.4,y,r*.35,.009*h*s,-.25,0,7);c.fillStyle='#d3a26a88';c.fill()}
    for(const pass of[0,1])for(let i=0;i<8;i++){const a=-3.75+i*.61+pass*.3,L=(.25-pass*.03)*s,ex=tx+Math.cos(a)*L,ey=ty+(Math.sin(a)*.55+.42)*L*w/h,cx=tx+Math.cos(a)*L*.6,cy=ty+(Math.sin(a)*.95-.2)*L*.8*w/h,M=14;
      const pt=t=>{const u=1-t;return[(u*u*tx+2*u*t*cx+t*t*ex)*w,(u*u*ty+2*u*t*cy+t*t*ey)*h]};c.strokeStyle=(pass?['#3fb35a','#57c763']:['#135f33','#1f7f42'])[i%2];
      for(let j=1;j<=M;j++){const t=j/M,[x,y]=pt(t),[x2,y2]=pt(Math.max(0,t-.05)),dx=x-x2,dy=y-y2,q=Math.hypot(dx,dy)||1,l=Math.sin(Math.min(1,t*1.05)*Math.PI*.86+.25)*.062*w*s;c.lineWidth=w*.0085*s;for(const sd of[-1,1]){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+(dx/q*.6-dy/q*sd*.7)*l,y+(dy/q*.6+dx/q*sd*.7)*l,x+(dx/q*.8-dy/q*sd*.8)*l,y+(dy/q*.8+dx/q*sd*.8)*l+l*.35);c.stroke()}}
      c.lineWidth=w*.006*s;c.beginPath();c.moveTo(tx*w,ty*h);c.quadraticCurveTo(cx*w,cy*h,ex*w,ey*h);c.stroke()}
    for(const[a,b]of[[-.02,.022],[.022,.026],[0,.04]]){const x=(tx+a*s)*w,y=(ty+b*s)*h,r=.019*w*s;c.beginPath();c.arc(x,y,r,0,7);c.fillStyle='#6d4320';c.fill();c.beginPath();c.arc(x-r*.3,y-r*.3,r*.35,0,7);c.fillStyle='#b98550';c.fill()}};
  palm(1.02,.9,.93,.36,.8);palm(.9,.83,.66,.25,1);
  /* slunečník, lehátko, hvězdice */
  c.save();c.translate(.24*w,.86*h);c.save();c.globalAlpha=.25;el(.04,.062,.2,.018,'#7a4d1c');c.restore();c.strokeStyle='#fff8e7';c.lineWidth=w*.012;c.beginPath();c.moveTo(-.06*w,.05*h);c.lineTo(-.02*w,-.16*h);c.stroke();
  for(let i=0;i<6;i++){c.beginPath();c.moveTo(-.017*w,-.185*h);const a=i/6,b=(i+1)/6,px=t=>(-.17+.31*t)*w,py=t=>(-.105+.03*t-Math.sin(t*Math.PI)*.012)*h;c.quadraticCurveTo(px(a)*.8,-.17*h,px(a),py(a));c.lineTo(px(b),py(b));c.quadraticCurveTo(px(b)*.8,-.17*h,-.017*w,-.185*h);c.fillStyle=i%2?'#fff8e7':'#f0503f';c.fill()}
  c.strokeStyle='#8a5c30';c.lineWidth=w*.01;for(const x of[-.02,.13]){c.beginPath();c.moveTo(x*w,.02*h);c.lineTo(x*w,.06*h);c.stroke()}for(let i=0;i<7;i++){c.strokeStyle=i%2?'#fff':'#1f8fc8';c.lineWidth=w*.024;c.beginPath();c.moveTo((-.03+i*.028)*w,.018*h);c.lineTo((-.018+i*.028)*w,.018*h);c.stroke()}c.strokeStyle='#1f8fc8';c.beginPath();c.moveTo(-.03*w,.018*h);c.lineTo(-.085*w,-.04*h);c.stroke();c.restore();
  c.save();c.translate(.6*w,.92*h);c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5+.3,r=(i%2?.017:.04)*w;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fillStyle='#f0713c';c.strokeStyle='#b8451a';c.lineWidth=w*.005;c.lineJoin='round';c.fill();c.stroke();c.restore();
  c.restore();
}
const beachS=()=>sprite('beach',290,290,()=>beach(ctx,290,290));
function photo(x,y,s,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);rr(-61,-71,128,150,4,'#00000055');rr(-64,-75,128,150,3,lg(-64,-75,64,75,'#fffef8','#f1ead9'),'#d8cfb8',.6);
  blit(beachS(),-56,-67,112,112);
  if(dev<1){const e=dev*dev*(3-2*dev);ctx.globalAlpha=Math.max(0,1-Math.abs(dev-.45)*2.2)*.5;ctx.fillStyle='#4f86b0';ctx.fillRect(-56,-67,112,112);ctx.globalAlpha=1-e;ctx.fillStyle='#332c2c';ctx.fillRect(-56,-67,112,112);ctx.globalAlpha=.25;ctx.fillStyle=lg(-56,-67,56,45,'#fff0','#fff8','#fff0');ctx.fillRect(-56,-67,112,112)}
  ctx.globalAlpha=clamp(dev*2-1,0,1);say('SELECT * FROM pláž;',0,60,10.5,'#3b2a1c','center','italic 700','Georgia,serif');ctx.restore()}
function shot(){
  if(ft<1.3)say(ft<.8?'Pozor...':'Sýýýr!',200,489,38,'#fff','center',800);
  if(ft>1.8){const s=clamp((ft-1.8)/1.4,0,1),z=clamp((ft-3.2)/.8,0,1),e=z*z*(3-2*z);
    ctx.globalAlpha=.94*Math.max(s*.4,e);ctx.fillStyle='#0b141c';ctx.fillRect(0,e>0?0:TOPY,W,H);ctx.globalAlpha=1;
    if(z<=0){ctx.save();ctx.beginPath();ctx.rect(0,314,W,H);ctx.clip();photo(200,314-75+148*s,.95,0);ctx.restore()}
    else{if(dev>=1){ctx.fillStyle=glow(200,290,260,'#ffd27a55','#ffd27a00');ctx.fillRect(0,0,W,H)}photo(200,387+(290-387)*e,.95+1.55*e,-.03*e+Math.sin(clk*30)*.05*wob)}
    if(e>=1){if(dev<1){say('Fotka se vyvolává...',200,530,21,INK,'center',700);say('Ťukej na ni, půjde to rychleji',200,560,17,'#ffd27a');rr(100,586,200,10,5,'#fff3');rr(100,586,Math.max(10,200*dev),10,5,'#ffb454')}else say('Cvak. Přesně podle dotazu.',200,540,23,'#ffd27a','center',700)}}
  if(ft>1.3&&ft<2){ctx.fillStyle=`rgba(255,255,255,${clamp(1-(ft-1.3)/.7,0,1)})`;ctx.fillRect(-10,-10,W+20,H+20)}
}
function draw(){
  ctx=MAIN;blit(sprite('wall'+lv,W,356,wall),0,0,W,356);palmLeaf();gecko();dust();
  const fin=phase==='finale';if(lv===2)beachS();
  ctx.save();
  if(fin&&lv===0){const k=1+Math.sin(clamp(ft*2.2,0,1)*Math.PI)*.05;ctx.translate(200,342);ctx.scale(2-k,k);ctx.translate(-200,-342)}
  if(fin&&lv===1){const x=Math.max(0,1-ft)*70;ctx.save();ctx.translate(x,0);rr(352,180,60,149,3,lg(352,0,400,0,'#f2c284','#c98d4e'),'#6f421d',2);for(let i=0;i<5;i++)line(360,192+i*28,400,196+i*28,'#8a562955',1.4);if(ft>1)oval(353,211,3,5,'#3b2210');ctx.restore();ctx.translate(ft<2.6?rnd(-1,1):0,ft<2.6?rnd(-1,1):0)}
  if(fin&&lv===2&&ft<1.3){const k=1+.03*Math.sin(ft*12);ctx.translate(200,256);ctx.scale(k,k);ctx.translate(-200,-256)}
  build();ctx.restore();
  for(const r of rings)circ(r.x,r.y,8+(.4-r.t)*110,null,`rgba(255,226,150,${r.t*2})`,1+r.t*8);
  beltsDraw();panel();ctx.beginPath();for(let x=0;x<=W;x+=10)ctx.lineTo(x,156+sag(x));ctx.strokeStyle='#0d161e';ctx.lineWidth=2;ctx.stroke();lights();
  if(err){const u=3.6-err.t,a=clamp(err.t*3,0,1),k=u<.18?.9+u/.18*.13:u<.28?1.03-(u-.18)*.3:1;ctx.save();ctx.globalAlpha=a;ctx.font=`700 15px ${MONO}`;const L=breakL(err.ora,338);ctx.font=`600 15.5px ${SANS}`;const M=breakL(err.why,344),h=L.length*19+M.length*20+20;ctx.translate(200,162+h/2);ctx.scale(k,k);ctx.translate(-200,-162-h/2);
    rr(15,167,W-30,h,10,'#0006');rr(14,162,W-28,h,10,'#5e1512f7','#ff8a72',2);L.forEach((s,i)=>mono(s,27,181+i*19,15,'#ffc9bb','left',700));M.forEach((s,i)=>say(s,27,185+L.length*19+i*20,15.5,'#fff','left'));ctx.restore()}
  for(const f of fly){const arc=t=>{t=clamp(t,0,1);const e=t*t*(3-2*t);return[f.x0+(f.x1-f.x0)*e,f.y0+(f.y1-f.y0)*e-Math.sin(t*Math.PI)*46]};for(let i=6;i>0;i--){const[a,b]=arc(f.t-i*.035);ctx.globalAlpha=.5-i*.07;circ(a,b,9-i,'#ffd27a')}ctx.globalAlpha=1;const[x,y]=arc(f.t);shape(f.p,x,y,1.3-.7*f.t,f.t*7)}
  for(const f of floats){ctx.save();const u=1.2-f.t,k=u<.15?.6+u/.15*.5:Math.max(1,1.1-(u-.15));ctx.globalAlpha=clamp(f.t*2.5,0,1);ctx.font=`800 18px ${SANS}`;const w=ctx.measureText(f.s).width+24,x=clamp(f.x,w/2+8,W-w/2-8);ctx.translate(x,f.y);ctx.scale(k,k);rr(-w/2,-16,w,32,16,'#0b141cee',f.col,1.6);say(f.s,0,1,18,f.col,'center',800);ctx.restore()}
  if(fin&&lv===2)shot();
}
GAMES.tata={icon:'🛠️',to:'Pro tátu',title:'SELECT * FROM dilna',intro:'Tati, dílna běží na databázi. Dotaz řekne, které díly z pásu vzít, a ty z nich postavíš stůl, vrtačku a nakonec foťák.',
 theme:['#14202b','#22364a','#ffb454'],loseIcon:'🔌',part:'výrobek',
 levels:[
  {name:'Stůl',icon:'🪵',hint:'Nahoře svítí dotaz. Ťukej na díly, které mu odpovídají. Na štítku je typ, barva a velikost. Dotaz se po pár kusech změní. Tři chyby spálí tři pojistky.'},
  {name:'Vrtačka',icon:'🔩',hint:'AND: musí platit obojí. OR: stačí jedno. <> znamená „nerovná se“. Osm správných kusů v řadě vrátí spálenou pojistku.'},
  {name:'Foťák',icon:'📷',hint:'BETWEEN počítá i krajní hodnoty, NOT všechno otočí a závorky mají přednost. Pásy zrychlí. A NULL se nerovná ničemu, ani sám sobě.'}],
 init,update,draw,down,
 winTitle:'COMMIT;',win:'Stůl stojí, vrtačka vrtá a foťák fotí. Postavil jsi to celé sám, jak jinak. Commit complete, tati.',
 extra(c){const v=document.createElement('canvas');v.width=v.height=720;v.style.cssText='position:static;display:block;width:240px;height:auto;box-sizing:border-box;margin:4px auto 20px;border:10px solid #fffdf5;border-bottom-width:32px;border-radius:4px;transform:rotate(-2deg);box-shadow:0 8px 24px #0008';v.setAttribute('role','img');v.setAttribute('aria-label','Fotka dominikánské pláže s palmami');beach(v.getContext('2d'),720,720);c.append(v)},
 /* pro testy */
 lab:{ALL,NUL,PLAN,PAUSE,hit,text,blame,ast:{cmp,isin,btw,isnull,and,or,not},BUILDS,NEED,ROW,state:()=>({q,qi,belts,grace,lives,got,landed,phase,ft,dev,pauseT,streak,fpx,lines,idle,err,vis:onScreen()})}
};
})();
