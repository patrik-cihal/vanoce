(()=>{
/* ---------- texty ---------- */
const MONO='"Courier New",Courier,monospace',SERIF='Georgia,"Times New Roman",serif';
/* krátká klišé (max 12 znaků na řádek) a co na to scénář */
const SH=[
['Byl to|jen sen','Všichni zůstávají vzhůru. I diváci.'],
['Zlé|dvojče','Dvojče odchází. To hodné taky.'],
['Vyvolený','Nikdo ho nevybral. Konečně napětí.'],
['Ztráta|paměti','Na tohle klišé už si nikdo nevzpomene.'],
['Polibek|v dešti','Zůstali pod střechou a povídali si.'],
['Rozdělme|se!','Drží se pohromadě. Poprvé v dějinách hororu.'],
['Budík|v 1. scéně','Začínáme až po snídani.'],
['Jsem tvůj|otec','Stačilo poslat pohled.'],
['Výbuch|za zády','Otočila se. Kdo by se neotočil?'],
['Telefon|bez signálu','Plný signál. Teprve teď je to děsivé.'],
['Auto|nestartuje','Nastartovalo. Problém bude jinde.'],
['Záhadný|cizinec','Představil se. Jmenuje se Karel.'],
['Klíč pod|rohožkou','Klíč má sousedka. Jako u normálních lidí.'],
['Láska|na pohled','Nejdřív se pohádali o parkování.'],
['Umřel?|Neumřel!','Kdo umřel, ten má volno.'],
['Hacker:|jsem tam!','Heslo neznal. Zavolal na podporu.'],
['Deník|pod postelí','Pod postelí byl jen prach.'],
['Zrcadlo|v koupelně','V zrcadle byl jen obličej a zubní pasta.'],
['Padouch|vysvětluje','Padouch mlčí. A je to mnohem horší.'],
['Proroctví','Nikdo nic nepředpověděl. Ani kritici.'],
['Bomba|za 00:01','Vybuchla v 00:47. Tomu se říká překvapení.'],
['Vědce nikdo|neposlouchá','Vědce poslechli hned. Katastrofa zrušena.']];
const LO=[
['Běh na letiště','Let má zpoždění. Stačí jít.'],
['Poslední případ|před důchodem','Do důchodu odešel včera. Má zahrádku.'],
['Vypadáš, jako bys|viděla ducha','Duch se urazil, že si ho všimli až teď.'],
['Sundá si brýle|a je krásná','Nasadila si je zpátky. Chce vidět.'],
['Modrý, nebo|červený drát?','Vytáhla to ze zásuvky.'],
['Káva vylitá|na cizince','Káva dopita. Cizinec v suchu.'],
['Nejsme tak odlišní,|ty a já','Jsou úplně odlišní. Proto je to zajímavé.'],
['Je tu nějak|moc velké ticho','Ticho si za to nemůže.'],
['Odevzdej odznak|a zbraň','Odznak si nechá. Zbraň nikdy neměla.'],
['Kočka vyskočí|ze skříně','Kočka spí. Kočka je v pořádku.'],
['Zachrání je|síla přátelství','Zachrání je dobrý plán a svačina.'],
['Řeknu ti to,|ale až potom','Řekla to hned. Film je o hodinu kratší.'],
['Teď už je to|osobní','Je to pracovní. Má to v kalendáři.'],
['Montáž, jak se|všechno naučí','Učí se to tři roky. Jako všichni.']];
/* karty: n = na kartičce, d = popis, v = do loglinu, t = půlka sloganu */
const HERO=[
{n:'Zvukařka',d:'Zvukařka, která sbírá ticho různých míst',t:'Celý život sbírala ticho.'},
{n:'Titulkářka',d:'Titulkářka, která potají vylepšuje cizí dialogy',t:'Vždycky měla poslední slovo.'},
{n:'Kartografka',d:'Kartografka, která do každé mapy schová jednu neexistující ulici',t:'Znala cestu odkudkoli.'},
{n:'Pisatelka',d:'Pisatelka pohlednic z dovolených, na kterých její klienti nikdy nebyli',t:'Nikdy nebyla tam, odkud psala.'},
{n:'Noční recepční',d:'Noční recepční, která si pamatuje všechny hosty kromě jednoho',t:'Nezapomněla jediný obličej. Skoro.'},
{n:'Dabérka',d:'Dabérka, která namluvila stovku žen a svůj vlastní hlas už nepoznává',t:'Mluvila za všechny.'}];
const PLACE=[
{n:'Noční trajekt',d:'Noční trajekt, který už třetí den hlásí, že za hodinu připluje',v:'nastoupí na noční trajekt, který už třetí den hlásí, že za hodinu připluje'},
{n:'Hotel v Lisabonu',d:'Lisabonský hotel, který má zevnitř o patro víc než zvenku',v:'se ubytuje v lisabonském hotelu, který má zevnitř o patro víc než zvenku'},
{n:'Patagonie',d:'Patagonské nádraží, kde vlaky nestaví, jen zpomalují',v:'uvízne na patagonském nádraží, kde vlaky nestaví, jen zpomalují'},
{n:'Kino v Maroku',d:'Marocké letní kino, kde každý večer hrají jiný konec téhož filmu',v:'vejde do marockého letního kina, kde každý večer hrají jiný konec téhož filmu'},
{n:'Islandský maják',d:'Islandský maják, kam chodí pošta lidem, kteří tam nikdy nežili',v:'převezme islandský maják, kam chodí pošta lidem, kteří tam nikdy nežili'},
{n:'Benátky',d:'Benátské ztráty a nálezy, kde leží i věci, které se teprve ztratí',v:'zabloudí do benátských ztrát a nálezů, kde leží i věci, které se teprve ztratí'}];
const TWIST=[
{n:'Chybí strana',d:'Najde tam scénář celého svého života. Poslední strana chybí a rukopis je její.',t:'Tentokrát jí chybí konec.'},
{n:'Znají ji',d:'Všichni ji tam vítají jménem a ptají se, jak dopadlo to, co má udělat až zítra.',t:'Zítřek o ní ale ví víc.'},
{n:'Vymyšlená žena',d:'V noci se tam stane zločin a všechny stopy vedou k ženě, kterou si před lety vymyslela.',t:'Pak ožila jedna její lež.'},
{n:'Hovor pro ni',d:'Zazvoní tam telefon a ozve se její vlastní hlas, o třicet let starší: „Prosím tě, tentokrát to nezvedej.“',t:'Teď volá sama sobě.'},
{n:'Kdo to vypráví',d:'Až na odchodu jí dojde, že celý příběh vypráví ten, před kým utíká.',t:'Tenhle příběh ale nevypráví ona.'},
{n:'Smích v sále',d:'Slyší tam publikum. Směje se pokaždé o vteřinu dřív, než ona promluví.',t:'Teď má publikum. A to ví, co přijde.'}];
const SETS=[HERO,PLACE,TWIST],SLOT=['Hrdinka','Místo','Zvrat'];
/* název filmu: hrdinka × místo */
const TITLES=[
['Hodina ticha','Patro, které mlčí','Ticho mezi vlaky','Konec beze zvuku','Tichá pošta','Nalezené ticho'],
['Překlad přes moře','Poznámka pod patrem','Vlak bez titulků','Konec si přeložte sami','Volný překlad světla','Nalezeno v překladu'],
['Ulice uprostřed moře','Patro mimo mapu','Zastávka, kterou nakreslila','Všechny cesty vedou do kina','Adresa neexistuje','Jak se správně ztratit'],
['Zdravím z příští hodiny','Pokoj s cizím výhledem','Počasí krásné, vlak žádný','Přeji hezký konec','Pozdrav na neznámou adresu','Pohled, který nikdo neposlal'],
['Host bez přístavu','Klíč od patra navíc','Vzbuďte mě, až nepojede','Pokoj s výhledem na konec','Maják má obsazeno','Host, který se teprve ztratí'],
['Loď mluví jejím hlasem','Ozvěna ve výtahu','Příští stanice: já','Konec v původním znění','Hlas na konci světla','Hlas k vyzvednutí']];
const PW={wide:['Širší klapka','#8fd6c8'],multi:['Tři jiskry','#ffb27a'],slow:['Zpomalený záběr','#c3c0ff']};

/* ---------- stav ---------- */
const L=14,R=386,TOP=48,PY=544,BR=9,RP=44;
let lv,pad,balls,bricks,shards,scraps,cards,wads,boss,lives,held,pool,fx,combo,endT,sayT,sayS,since,serveT,drag,lostFx,bossDone,hitstop,nmulti,pops,film,flash,rings,page,so,lo;
const base=()=>[320,350,365][lv]*(1-.06*G.ease);
const padW=()=>([92,88,86][lv]+11*G.ease)*(fx.wide>0?1.5:1)*(fx.crumple>0?.68:1);

/* ---------- zvuk ---------- */
let nb=null;
function rip(v=.22,d=.2){if(!ac)return;if(!nb){nb=ac.createBuffer(1,ac.sampleRate*.6,ac.sampleRate);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(Math.random()<.4?1:.35)}
 const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime;s.buffer=nb;s.playbackRate.value=rnd(.85,1.2);f.type='bandpass';f.Q.value=.8;f.frequency.setValueAtTime(1400,t);f.frequency.exponentialRampToValueAtTime(4800,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(g).connect(ac.destination);s.start(t);s.stop(t+d)}
const SC=[392,440,523,587,659,784,880,1047,1175,1319];
const say=s=>{if(s!==sayS){sayS=s;sayT=0}};

/* ---------- stavba ---------- */
function mk(x,y,w,t,o={}){return Object.assign({x,y,w,h:36,x0:x,t:t[0].split('|'),q:t[1],hp:1,seed:rnd(0,99),gold:false,hit:0,born:1,sw:0,tone:ri(0,2),dl:0},o)}
/* stránky klišé v každém dějství; třetí dějství končí tvůrčím blokem */
const PAGES=[
[['S','L','S','L'],['C','M','C','L','S'],['L','S','L','S','L']],
[['S','<','L','>'],['<','C','>','M','<'],['L','<','S','>','L']],
[['S','L','S','L'],['C','L','M','S','C']]];
/* S = tři krátká, L = dvě dlouhá, C = dvě krajní, M = jedno uprostřed, < > = vagony */
function build(){so=shuffle(SH);lo=shuffle(LO);page=0;turnPage()}
function turnPage(){const plan=PAGES[lv][page++],born=page>1?0:1,now=page>1?G.t:0,made=[];
 plan.forEach((p,r)=>{const y=82+r*RP,n=p==='S'?3:p==='M'?1:2;
  for(let i=0;i<n;i++){const o={born,dl:now+(plan.length-1-r)*.09+i*.06};
   if(p==='S')made.push(mk(L+3+i*122.5,y,120,so.pop(),o));
   else if(p==='C')made.push(mk(L+3+i*245,y,120,so.pop(),o));
   else if(p==='M')made.push(mk(200-90.5,y,181,lo.pop(),o));
   else if(p==='L')made.push(mk(L+3+i*184,y,181,lo.pop(),o));
   else made.push(mk(200-123+i*125,y,121,so.pop(),Object.assign(o,{sw:p==='<'?-1:1,ph:r})))}});
 /* zlaté nápady, každý v jiném patře */
 shuffle([...Array(plan.length-1).keys()].map(i=>i+1)).slice(0,page===2?1:2).forEach(r=>{pick(made.filter(b=>Math.abs(b.y-(82+r*RP))<2)).gold=true});
 if(lv===2)shuffle(made.filter(b=>!b.gold)).slice(0,G.ease>1?2:4).forEach(b=>{b.hp=2;b.two=true});
 bricks.push(...made);
 if(page>1){say('Obracíme stránku. Další várka klišé!');pops.push({x:200,y:330,t:0,s:'Další stránka',big:1});rip(.14,.35);beep(523,.12);beep(784,.2,'triangle',.12,.1)}}
function serve(){balls=[{x:pad.x,y:PY-BR,vx:0,vy:0,stuck:true,tr:[],sq:0}];serveT=0;combo=0;fx.slow=0}
function launch(){const b=balls.find(b=>b.stuck);if(!b||endT>=0||serveT<.15||G.t<.7)return;const a=rnd(-.42,.42),s=base();b.stuck=false;b.vx=Math.sin(a)*s;b.vy=-Math.cos(a)*s;pad.clap=1;since=0;rings.push({x:b.x,y:b.y,t:0,c:'255,223,138'});beep(440,.08);beep(880,.14,'triangle',.1,.06)}
function drop(x,y,home){let k=pool.shift();if(k===held){pool.push(k);k=pool.shift()}pool.push(k);
 const o=shuffle(nmulti.multi||balls.length>1?['wide','slow']:['wide','slow','multi']).sort((a,b)=>nmulti[a]-nmulti[b])[0];nmulti[o]++;
 cards.push({x:clamp(x,L+98,R-98),y,k,p:o,t:0,home})}
function scrap(x,y,n,c,v=130,s=6){for(let i=0;i<n;i++)scraps.push({x,y,vx:rnd(-v,v),vy:rnd(-v*1.1,v*.2),r:rnd(0,6),vr:rnd(-7,7),s:rnd(s*.45,s*1.1),t:rnd(.7,1.6),c:Array.isArray(c)?pick(c):c})}
const PAPER=['#fff6df','#eadfc4','#d9caa8'];
function tear(b,x,y){const cut=clamp(x-b.x,b.w*.25,b.w*.75),z=[];for(let i=0;i<=8;i++)z.push([cut+(i%2?1:-1)*rnd(1.5,6)+(i-4)*rnd(-1,2),b.h*i/8]);
 for(const s of[-1,1])shards.push({b,z,s,x:b.x,y:b.y,vx:s*rnd(45,95),vy:rnd(-130,-50),r:0,vr:s*rnd(1,2.8),t:0,cut});
 scrap(x,y,10,b.gold?['#ffd76b','#fff2bd']:PAPER)}
function hitBrick(b,x,y){b.hit=1;since=0;
 if(b.boss)return hitBoss(x,y);
 b.hp--;combo++;const f=SC[Math.min(SC.length-1,combo-1)];rings.push({x,y,t:0,c:b.gold?'255,215,107':'255,248,231'});
 if(b.hp>0){beep(f*.5,.12,'square',.05);rip(.12,.09);hitstop=.025;scrap(x,y,6,'#c9a26b',90,4);return}
 beep(f,.12);rip();bricks.splice(bricks.indexOf(b),1);tear(b,x,y);
 if(combo>=3)pops.push({x:b.x+b.w/2,y:b.y+18,t:0,s:combo+'×'});
 if(b.gold){beep(f*1.5,.25,'sine',.14,.06);hitstop=.035;burst(b.x+b.w/2,b.y+18,'#ffd76b',18);drop(b.x+b.w/2,b.y+18);say('Zlatý nápad padá! Chyť ho klapkou.')}else say('Škrtnuto. '+b.q);
 for(const o of balls){const s=Math.hypot(o.vx,o.vy);if(s>1){const m=Math.min(base()*1.22,s*1.006)/s;o.vx*=m;o.vy*=m}}
}
function hitBoss(x,y){const b=boss;b.hp--;combo++;hitstop=.045;b.kx=(b.x+b.w/2-x)*.08;rings.push({x,y,t:0,c:'255,255,255'});beep(130,.16,'square',.09);beep(SC[Math.min(9,combo-1)],.1,'triangle',.08,.03);
 scrap(x,y,9,['#d8d5dc','#a9a4b2'],140);
 if(b.hp<=0){bricks.splice(bricks.indexOf(b),1);bossDone=1;shakeT=.45;hitstop=.12;flash=1;rip(.35,.45);[196,262,392,523,659].forEach((f,i)=>beep(f,.3,'triangle',.12,i*.07));burst(b.x+b.w/2,b.y+50,'#fff6df',50);tear(b,b.x+b.w/2,b.y);for(let i=0;i<5;i++)scrap(rnd(b.x,b.x+b.w),rnd(b.y,b.y+b.h),9,['#fff6df','#d8d5dc','#8f889c'],220,11);
  for(const q of[...bricks]){bricks.splice(bricks.indexOf(q),1);tear(q,q.x+q.w/2,q.y+18)}say('Blok povolil. Stránka je zase tvoje.');wads=[];return}
 const third=Math.ceil(b.max/3);if(b.hp===third*2||b.hp===third){spawnRow();say(b.hp===third?'Blok panikaří. Ještě kousek!':'Blok ze zoufalství píše další klišé!')}
 else say(pick(['Prasklina v bloku!','Slova se hýbou.','Ještě jednou, přesně sem.','Prázdná stránka couvá.']))}
function spawnRow(){const p=shuffle(SH),g=ri(0,2);for(let i=0;i<3;i++){const x=L+3+i*122.5,y=236;if(bricks.some(b=>!b.boss&&Math.abs(b.x-x)<60&&Math.abs(b.y-y)<30))continue;bricks.push(mk(x,y,120,p[i],{born:0,gold:i===g}))}beep(300,.1);beep(240,.14,'triangle',.1,.08)}
function bossIn(){const hp=12-Math.floor(G.ease/2)*3;boss={boss:true,x:110,y:-110,w:180,h:92,hp,max:hp,hit:0,t:0,spit:4,born:1,t2:0,tone:0,seed:3,kx:0,dl:0};bricks.push(boss);say('Pozor, přichází tvůrčí blok.');[220,208,196,147].forEach((f,i)=>beep(f,.3,'sawtooth',.06,i*.16))}
function split(b){for(const a of[-.45,.45]){const n={x:b.x,y:b.y,vx:b.vx,vy:b.vy,tr:[],sq:0};turn(n,a);fixDir(n);balls.push(n)}}
function grab(c){const first=held<0,d=()=>SETS[lv][held].d+(/[.“]$/.test(SETS[lv][held].d)?'':'.');held=c.k;S.sc=S.sc||[];S.sc[lv]=held;save();const p=c.p;burst(c.x,PY-6,PW[p][1],26);rings.push({x:c.x,y:PY,t:0,c:'255,215,107',big:1});good();beep(1320,.2,'sine',.1,.16);pad.sq=1;pops.push({x:clamp(c.x,132,268),y:PY-46,t:0,s:PW[p][0],big:1});
 const s=d();say((first||s.length>92?'':'Přepsáno: ')+s);
 if(p==='wide')fx.wide=14;if(p==='slow')fx.slow=9;
 if(p==='multi'&&endT<0){const b=balls.find(b=>!b.stuck);if(b)split(b);else fx.multi=1}}

/* ---------- fyzika ---------- */
function fixDir(b){const s=Math.hypot(b.vx,b.vy)||base(),m=.34*s;if(Math.abs(b.vy)<m){b.vy=(b.vy<0?-1:1)*m;b.vx=Math.sign(b.vx||1)*Math.sqrt(s*s-m*m)}}
function turn(b,a){const c=Math.cos(a),s=Math.sin(a),x=b.vx;b.vx=x*c-b.vy*s;b.vy=x*s+b.vy*c}
function wall(b){beep(260,.04,'sine',.05);b.sq=1;turn(b,rnd(-.035,.035));
 b.wb=(b.wb||0)+1;if(b.wb>7){turn(b,rnd(.15,.35)*(Math.random()<.5?-1:1));b.wb=0}fixDir(b)}
function moveBall(b,dt){const v=Math.hypot(b.vx,b.vy),n=Math.max(1,Math.ceil(v*dt/4)),h=dt/n;
 for(let i=0;i<n;i++){b.x+=b.vx*h;b.y+=b.vy*h;
  if(b.x<L+BR){b.x=L+BR;if(b.vx<0){b.vx=-b.vx;wall(b);b.vx=Math.abs(b.vx)}}
  if(b.x>R-BR){b.x=R-BR;if(b.vx>0){b.vx=-b.vx;wall(b);b.vx=-Math.abs(b.vx)}}
  if(b.y<TOP+BR){b.y=TOP+BR;if(b.vy<0){b.vy=-b.vy;wall(b);b.vy=Math.abs(b.vy)}}
  const hw=pad.w/2+5;
  if(b.vy>0&&b.y+BR>=PY&&b.y<PY+13&&Math.abs(b.x-pad.x)<hw+BR*.6){const s=clamp(Math.hypot(b.vx,b.vy),base()*.9,base()*1.22);let a=clamp((b.x-pad.x)/hw,-1,1)*1.05+rnd(-.05,.05);
   /* poslední klišé: po chvíli hledání trochu pomůžeme */
   const tg=bricks.filter(q=>q.born>=1);if(tg.length&&tg.length<=3&&since>7){const q=tg.reduce((m,q)=>Math.abs(q.x+q.w/2-b.x)<Math.abs(m.x+m.w/2-b.x)?q:m),w=Math.atan2(q.x+q.w/2-b.x,b.y-(q.y+q.h/2));a+=(clamp(w,-1.1,1.1)-a)*clamp((since-7)/8,.35,1)}
   b.vx=Math.sin(a)*s;b.vy=-Math.cos(a)*s;b.y=PY-BR;fixDir(b);b.wb=0;b.sq=1;combo=0;pad.clap=1;pad.sq=1;beep(330+a*60,.06,'square',.06);beep(1900,.02,'square',.04);
   for(let k=0;k<6;k++)parts.push({x:b.x,y:PY,vx:rnd(-110,110),vy:rnd(-110,-20),t:rnd(.2,.4),col:'#ffe9b0',r:rnd(1,2.5)})}
  /* cihly: řešíme jen nejhlubší zásah */
  let best=null,bd=BR,nx=0,ny=0;
  for(const q of bricks){if(q.born<1)continue;const cx=clamp(b.x,q.x,q.x+q.w),cy=clamp(b.y,q.y,q.y+q.h),dx=b.x-cx,dy=b.y-cy,d=Math.hypot(dx,dy);
   if(d<bd){best=q;bd=d;if(d>.01){nx=dx/d;ny=dy/d}else{const l=b.x-q.x,r=q.x+q.w-b.x,t=b.y-q.y,o=q.y+q.h-b.y,m=q.boss?o:Math.min(l,r,t,o);nx=q.boss?0:m===l?-1:m===r?1:0;ny=nx?0:q.boss||m===o?1:-1;bd=-m}}}
  if(best){b.x+=nx*(BR-bd);b.y+=ny*(BR-bd);const d=b.vx*nx+b.vy*ny;if(d<0){b.vx-=2*d*nx;b.vy-=2*d*ny;fixDir(b);b.wb=0;b.sq=1;hitBrick(best,b.x-nx*BR,b.y-ny*BR)}
   b.x=clamp(b.x,L+BR,R-BR);b.y=Math.max(TOP+BR,b.y);if(!bricks.length)return}
 }}

function update(dt){
 film=(film+dt*(fx.slow>0?14:34))%26;sayT+=dt;lostFx=Math.max(0,lostFx-dt*1.6);flash=Math.max(0,flash-dt*2);
 for(const k in fx)if(k!=='multi')fx[k]=Math.max(0,fx[k]-dt);
 pad.w+=(padW()-pad.w)*Math.min(1,dt*10);pad.clap=Math.max(0,pad.clap-dt*5);pad.sq=Math.max(0,pad.sq-dt*6);
 pad.x=clamp(pad.x,L+pad.w/2,R-pad.w/2);pad.lean+=((pad.x-pad.px)/Math.max(dt,.001)*.00025-pad.lean)*Math.min(1,dt*14);pad.px=pad.x;
 for(const s of shards){s.t+=dt;s.vy+=520*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.r+=s.vr*dt}shards=shards.filter(s=>s.t<1.3);
 for(const s of scraps){s.t-=dt;s.vx*=1-1.8*dt;s.vy+=(90-s.vy)*1.8*dt;s.x+=(s.vx+Math.sin(s.t*9+s.s)*28)*dt;s.y+=s.vy*dt;s.r+=s.vr*dt}scraps=scraps.filter(s=>s.t>0).slice(-130);
 for(const p of pops)p.t+=dt;pops=pops.filter(p=>p.t<(p.big?1.5:.8));
 for(const p of rings)p.t+=dt;rings=rings.filter(p=>p.t<.4);
 for(const b of bricks){b.hit=Math.max(0,b.hit-dt*5);
  if(b.sw)b.x=b.x0+Math.sin(G.t*(.75-.06*G.ease)+b.ph)*35*b.sw;
  if(b.born<1){b.born=Math.min(.99,b.born+dt*1.6);if(b.born>=.99&&!balls.some(o=>o.x>b.x-14&&o.x<b.x+b.w+14&&o.y>b.y-14&&o.y<b.y+b.h+14))b.born=1}}
 if(boss&&!bossDone&&endT<0){const b=boss;b.t+=dt;b.kx*=1-Math.min(1,dt*9);if(b.y<TOP+4){b.y=Math.min(TOP+4,b.y+150*dt);if(b.y===TOP+4){shakeT=.3;beep(70,.3,'square',.12);scrap(120,TOP+90,8,PAPER);scrap(280,TOP+90,8,PAPER)}}else{b.t2+=dt*(.7+.5*(1-b.hp/b.max));b.x=110+Math.sin(b.t2)*52}
  if(balls.some(o=>!o.stuck))b.spit-=dt;if(b.spit<=0){b.spit=4.2+G.ease*.8-(1-b.hp/b.max)*1.1;const x=b.x+b.w/2;wads.push({x,y:b.y+70,vx:clamp((pad.x-x)/2.2,-90,90),vy:60,r:0,s:rnd(0,9)});beep(200,.12,'square',.05);beep(150,.14,'square',.05,.08)}}
 for(const w of wads){w.vy=Math.min(185,w.vy+130*dt);w.x=clamp(w.x+w.vx*dt,L+14,R-14);w.y+=w.vy*dt;w.r+=dt*4;
  if(!w.d&&w.y>PY-12&&w.y<PY+14&&Math.abs(w.x-pad.x)<pad.w/2+10){w.d=1;fx.crumple=3;bad();scrap(w.x,w.y,8,PAPER);say('Zmačkaný papír! Klapka je chvíli kratší.')}
  for(const b of balls)if(!w.d&&!b.stuck&&dist(b.x,b.y,w.x,w.y)<24){w.d=1;rip(.15,.1);combo++;scrap(w.x,w.y,10,PAPER);pops.push({x:w.x,y:w.y,t:0,s:'Do koše!'})}
  if(w.y>620)w.d=1}wads=wads.filter(w=>!w.d);
 for(const c of cards){c.t+=dt;const home=held<0&&(endT>=0||c.home);c.y+=(c.t<.35?-40:home?150:105-6*G.ease)*dt;if(home)c.x+=(pad.x-c.x)*Math.min(1,dt*4);c.x=clamp(c.x,L+98,R-98);
  if(c.y>PY-26&&c.y<PY+20&&(home||Math.abs(c.x-pad.x)<pad.w/2+56)){c.d=1;grab(c)}
  else if(c.y>610){c.d=1;beep(220,.15,'sine',.06)}}
 cards=cards.filter(c=>!c.d);
 if(endT>=0){endT+=dt;if(held<0&&!cards.length)drop(200,230,true);if(held>=0&&!cards.length&&endT>1.3)clearLevel(`Do scénáře přibývá: ${SETS[lv][held].n}. ${['Teď ji pošleme na cesty.','Teď tomu dáme zvrat.','Klapka!'][lv]}`);return}
 /* záruka: bez karty musí ve hře vždy zůstat zlatý nápad */
 if(held<0&&!cards.length&&!bricks.some(b=>b.gold)){const c=bricks.filter(b=>!b.boss);if(c.length){const b=pick(c);b.gold=true;b.hp=1;b.two=false;b.hit=1;say('Další nápad se rozzářil. Klišé pod ním praská.')}}
 if(hitstop>0){hitstop-=dt;return}
 since+=balls.some(b=>!b.stuck)?dt:0;serveT+=dt;
 const m=fx.slow>0?.6:1;
 for(const b of[...balls]){b.sq=Math.max(0,b.sq-dt*7);if(b.stuck){b.x=pad.x;b.y=PY-BR}else{moveBall(b,dt*m);b.tr.push([b.x,b.y]);if(b.tr.length>14)b.tr.shift();if(!bricks.length)break}}
 if(!bricks.length){if(page<PAGES[lv].length){since=0;turnPage()}else if(lv===2&&!boss)bossIn();else{endT=0;flash=Math.max(flash,.6);for(const b of balls)burst(b.x,b.y,'#ffd76b',22);balls=[];fx.slow=0;if(lv<2)say('Klišé jsou pryč. Tohle dějství je tvoje.');return}}
 if(fx.multi&&balls.some(b=>!b.stuck&&b.y<440)){fx.multi=0;split(balls.find(b=>!b.stuck))}
 balls=balls.filter(b=>b.y<592);
 if(!balls.length){lives--;lostFx=1;fx.wide=0;fx.crumple=0;wads=[];if(lives<=0)return lose(pick(['Klišé se tentokrát ubránila. Druhá verze bývá lepší.','Střih! Jedeme to ještě jednou, světlo je krásné.']));bad();serve();say(lives===1?'Poslední jiskra. Přesně takhle vznikají dobré scény.':'Jiskra spadla pod stůl. Bereme další.')}
}

/* ---------- kreslicí pomůcky (g = libovolný kontext) ---------- */
function poly(g,p,c){g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();if(c){g.fillStyle=c;g.fill()}}
function lg(g,x0,y0,x1,y1,...c){const q=g.createLinearGradient(x0,y0,x1,y1);c.forEach((v,i)=>q.addColorStop(i/(c.length-1),v));return q}
function glow(g,x,y,r,rgb,a){const q=g.createRadialGradient(x,y,0,x,y,r);for(const[s,k]of[[0,1],[.35,.45],[.7,.12],[1,0]])q.addColorStop(s,`rgba(${rgb},${a*k})`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
const ell=(g,x,y,a,b,c,r=0)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fillStyle=c;g.fill()},disc=(g,x,y,r,c)=>ell(g,x,y,r,r,c);
function hash(i){const s=Math.sin(i*127.1+3.7)*43758.5;return s-Math.floor(s)}
function hills(g,y,a,f,o,c,w=W,h=H){g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=4)g.lineTo(x,y+Math.sin(x*f+o)*a+Math.sin(x*f*2.3+o*2)*a*.4);g.lineTo(w,h);g.closePath();g.fillStyle=c;g.fill()}
function rrg(g,x,y,w,h,r,c,st,lw=1){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();if(c){g.fillStyle=c;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw;g.stroke()}}
function canvas(w,h,k){const c=document.createElement('canvas');c.width=Math.ceil(w*k);c.height=Math.ceil(h*k);const g=c.getContext('2d');g.scale(k,k);return[c,g]}
/* předkreslená záře, aby se gradienty nepočítaly každý snímek */
const GL={};function gl(x,y,r,rgb,a){let c=GL[rgb];if(!c){const q=canvas(128,128,1);glow(q[1],64,64,64,rgb,1);c=GL[rgb]=q[0]}const o=ctx.globalAlpha;ctx.globalAlpha=o*a;ctx.drawImage(c,x-r,y-r,r*2,r*2);ctx.globalAlpha=o}

/* ---------- kulisy ---------- */
let bgC=null,bgK='',vg=null;
function city(g){g.fillStyle=lg(g,0,0,0,560,'#1c1540','#46285f','#99476a','#e0805f','#ffc489');g.fillRect(0,0,W,H);
 for(let i=0;i<30;i++){g.globalAlpha=.25+hash(i)*.5;disc(g,hash(i+60)*W,50+hash(i+20)*170,.6+hash(i)*.8,'#fff')}g.globalAlpha=1;
 glow(g,286,436,230,'255,214,150',.75);disc(g,286,440,36,'#ffe9bd');
 for(let i=0;i<13;i++){const y=300+hash(i+2)*110;ell(g,hash(i)*W,y,46+hash(i+5)*50,3+hash(i+7)*5,i%2?'#ffb98a30':'#7d3c6a38')}
 const LAY=[[432,'#8d4468','#a65370',10,5],[468,'#5b2c58','#74386a',8,17],[506,'#331a41','#4a2553',6,31]];
 for(const[y,c,hl,n,s]of LAY){for(let i=0;i<=n;i++){const w=W/n*1.1,x=i*W/n-12,h=hash(i+s)*58,t=hash(i*3+s),tp=y-h;
   if(t>.72){/* kopule */g.fillStyle=c;g.beginPath();g.arc(x+w/2,tp,w*.36,Math.PI,0);g.fill();g.fillRect(x+w/2-1.5,tp-w*.36-15,3,16);disc(g,x+w/2,tp-w*.36-16,2.6,c)}
   else if(t>.3){poly(g,[[x-3,tp],[x+w/2,tp-27],[x+w+3,tp]],c);poly(g,[[x+w/2,tp-27],[x+w+3,tp],[x+w-2,tp]],hl)}
   g.fillStyle=c;g.fillRect(x,tp,w,H);g.fillStyle=hl;g.fillRect(x+w-3,tp,3,H);g.fillStyle=c;g.fillRect(x+w*.2,tp-29,8,31);g.fillRect(x+w*.2-2,tp-31,12,4);
   for(let a=0;a<3;a++)for(let b=0;b<4;b++)if(hash(i*7+a*3+b*11+s)>.55){const wx=x+9+a*w*.27,wy=tp+13+b*19;g.fillStyle=hash(i+a+b+s)>.45?'#ffd488':'#ffd48840';rnd2(g,wx,wy,7,10,3.5)}}
  g.fillStyle=lg(g,0,y-20,0,y+90,'#ffb98a00','#ffb98a22');g.fillRect(0,y-20,W,110)}
 /* psací stůl na střeše */
 g.save();g.translate(66,498);const q='#1a0e26';g.fillStyle=q;g.fillRect(-46,0,100,5);g.fillRect(-40,4,4,46);g.fillRect(44,4,4,46);
 poly(g,[[6,0],[34,0],[31,-11],[10,-11]],q);g.fillRect(7,-15,27,5);g.save();g.translate(21,-15);g.rotate(-.06);g.fillStyle='#fff3d8';g.fillRect(-9,-20,18,20);g.fillStyle='#a99';for(let i=0;i<4;i++)g.fillRect(-6,-16+i*4,i%2?9:12,1.2);g.restore();
 g.strokeStyle=q;g.lineWidth=2.5;g.beginPath();g.moveTo(47,0);g.lineTo(45,-24);g.lineTo(34,-36);g.stroke();poly(g,[[26,-33],[38,-42],[42,-33],[33,-27]],q);glow(g,27,-20,44,'255,226,150',.6);
 disc(g,-22,-39,9.5,q);ell(g,-27,-44,6,5,q);g.beginPath();g.moveTo(-31,-30);g.quadraticCurveTo(-39,-10,-35,8);g.lineTo(-14,8);g.quadraticCurveTo(-13,-16,-16,-29);g.closePath();g.fillStyle=q;g.fill();g.strokeStyle=q;g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(-19,-24);g.lineTo(-8,-11);g.lineTo(8,-13);g.stroke();
 g.strokeStyle='#ffcf8a99';g.lineWidth=1.2;g.beginPath();g.arc(-22,-39,9,-1.1,.6);g.moveTo(-15,-27);g.lineTo(-6,-14);g.stroke();g.restore()}
function sea(g){g.fillStyle=lg(g,0,0,0,430,'#0c2b4c','#155a77','#3f979c','#f0b98a','#ffd9a0');g.fillRect(0,0,W,430);glow(g,112,392,210,'255,232,176',.8);disc(g,112,394,31,'#fff3cf');
 for(let i=0;i<16;i++){const y=235+hash(i+3)*150;ell(g,hash(i+31)*W,y,34+hash(i)*54,2.5+hash(i+9)*5,i%3?'#ffe3bb2e':'#17607a44')}
 hills(g,398,15,.021,1,'#5d9a9b');hills(g,408,13,.03,3.2,'#37798a');
 g.fillStyle=lg(g,0,424,0,H,'#3b8c94','#1a5a74','#0b2c42');g.fillRect(0,424,W,H);
 for(let i=0;i<60;i++){const y=427+i*2.9;g.globalAlpha=.55*(1-i/75);g.fillStyle='#ffe9b8';g.fillRect(112-(14+i*.7)*(.4+hash(i)),y,(20+i*1.1)*(.5+hash(i+4)),1.6)}g.globalAlpha=1;
 /* městečko na útesu */
 poly(g,[[240,480],[246,460],[262,436],[300,428],[340,408],[400,392],[400,490]],'#1c5468');
 const col=['#f6dfb8','#eaa988','#fff1d8','#d98873','#f2c98f'];for(let r=0;r<3;r++)for(let i=0;i<8-r;i++){const x=268+r*22+i*17,y=432-r*19-i*3.4-hash(i+r*9)*8;g.fillStyle=col[(i+r*2)%5];g.fillRect(x,y,17,34);g.fillStyle='#0c2b4c30';g.fillRect(x+12,y,5,34);poly(g,[[x-2,y],[x+8.5,y-8],[x+19,y]],'#b0523f');g.fillStyle='#24506a';g.fillRect(x+4,y+7,4,6);g.fillStyle='#ffd98a';g.fillRect(x+10,y+15,4,6)}
 g.fillStyle='#f6dfb8';g.fillRect(352,316,13,50);poly(g,[[349,316],[358.5,298],[368,316]],'#b0523f');g.fillStyle='#24506a';rnd2(g,356,324,5,9,2.5);
 poly(g,[[240,478],[250,466],[280,456],[330,448],[400,440],[400,506],[360,498],[318,500],[286,490],[256,488]],'#143f54');g.fillStyle=lg(g,0,490,0,570,'#0a2a3c4d','#0a2a3c00');poly(g,[[244,484],[286,490],[318,500],[360,498],[400,504],[400,570],[290,570]])
;g.fill();for(let i=0;i<16;i++)disc(g,252+i*10,466-i*1.6+hash(i)*5,7+hash(i+3)*5,i%2?'#1b5058':'#17464f')}
function storm(g){g.fillStyle=lg(g,0,0,0,540,'#0a0920','#1a1a44','#37306a','#6a4a74');g.fillRect(0,0,W,H);
 for(let i=0;i<34;i++){const y=60+hash(i+3)*330,z=hash(i+8);ell(g,hash(i+13)*W,y,60+z*70,13+z*20,i%3?'#1c1a4422':'#5b4f8a20')}
 glow(g,290,120,120,'190,196,255',.22);
 g.fillStyle=lg(g,0,478,0,H,'#2c2b5c','#0b0b20');g.fillRect(0,478,W,H);
 g.beginPath();g.moveTo(0,H);g.lineTo(0,508);g.bezierCurveTo(28,492,44,470,70,468);g.lineTo(122,466);g.bezierCurveTo(150,470,166,500,214,522);g.lineTo(236,H);g.closePath();g.fillStyle='#100c22';g.fill();
 for(let i=0;i<9;i++)poly(g,[[10+i*24,522],[22+i*24,494+hash(i)*16],[40+i*24,526]],'#17122e');
 poly(g,[[72,470],[82,350],[106,350],[116,470]],lg(g,72,0,116,0,'#efe4e4','#b9adc2','#5d5478'));
 for(let i=0;i<3;i++){const y=452-i*38;poly(g,[[73.6+i*3.2,y],[114.4-i*3.2,y],[112.9-i*3.2,y-19],[75.1+i*3.2,y-19]],lg(g,72,0,116,0,'#c4485a','#8f3247','#4d1c33'))}
 g.fillStyle='#241b3a';g.fillRect(75,343,38,7);for(let i=0;i<6;i++)g.fillRect(76+i*7,333,1.6,11);g.fillRect(75,332,38,2);g.fillStyle='#fff0b8';g.fillRect(84,321,20,22);g.fillStyle='#241b3a';for(let i=0;i<3;i++)g.fillRect(84+i*9.2,321,1.5,22);g.beginPath();g.moveTo(79,321);g.quadraticCurveTo(94,300,109,321);g.fillStyle='#8f3247';g.fill();g.fillStyle='#241b3a';g.fillRect(93,299,2,10);
 g.fillStyle='#ffd98a';rnd2(g,90,412,7,12,3.5);rnd2(g,90,374,7,10,3.5);
 poly(g,[[122,468],[122,446],[138,433],[156,446],[156,476]],'#1c1532');g.fillStyle='#ffd98a';g.fillRect(133,451,8,9)}
function bg(){const k=cv._k||1,key=lv+':'+k;if(bgK===key)return bgC;const[c,g]=canvas(W,H,k);[city,sea,storm][lv](g);
 const v=g.createRadialGradient(200,320,180,200,320,430);v.addColorStop(0,'#0000');v.addColorStop(1,'#07041099');g.fillStyle=v;g.fillRect(0,0,W,H);g.fillStyle='#0b071422';g.fillRect(0,0,W,H);
 for(let i=0;i<900;i++){g.fillStyle=i%2?'#ffffff08':'#0000000d';g.fillRect(hash(i)*W,hash(i+999)*H,1.3,1.3)}
 bgK=key;return bgC=c}
function scenery(){const t=G.t;ctx.drawImage(bg(),0,0,W,H);
 if(lv===0){for(let i=0;i<5;i++){const x=(i*117+t*(6+i*2))%540-70,y=345+i*19;ell(ctx,x,y,50,6,'#ffd6b81c');ell(ctx,x+20,y-5,28,7,'#ffd6b81c')}
  ctx.strokeStyle='#2c1b38bb';ctx.lineWidth=2;for(let i=0;i<6;i++){const x=(t*24+i*21+Math.sin(i*4)*14)%560-70,y=392+Math.sin(t+i)*6-(i%3)*10,f=Math.sin(t*8+i)*5;ctx.beginPath();ctx.moveTo(x-7,y-f);ctx.quadraticCurveTo(x-3,y-3,x,y);ctx.quadraticCurveTo(x+3,y-3,x+7,y-f);ctx.stroke()}
  gl(93,478,46,'255,226,150',.18+.05*Math.sin(t*7));/* listy odlétající ze stroje */
  for(let i=0;i<3;i++){const q=(t*.16+i/3)%1;ctx.save();ctx.globalAlpha=Math.sin(q*Math.PI)*.5;ctx.translate(90+q*150+Math.sin(t+i)*8,470-q*150);ctx.rotate(Math.sin(t*1.7+i*2)*.7);ctx.fillStyle='#fff3d8';ctx.fillRect(-6,-8,12,16);ctx.restore()}}
 if(lv===1){const x=W+90-(t*11+150)%620,y=452+Math.sin(t*1.3)*2;ctx.save();ctx.translate(x,y);ell(ctx,0,18,58,4,'#0b2c4255');ctx.rotate(Math.sin(t)*.015);poly(ctx,[[-54,0],[58,0],[45,17],[-45,17]],'#fbf3e4');poly(ctx,[[-50,6],[53,6],[50,10],[-48,10]],'#c44d45');ctx.fillStyle='#fbf3e4';ctx.fillRect(-36,-13,66,13);ctx.fillRect(-22,-24,38,11);ctx.fillStyle='#d8cdb8';ctx.fillRect(-36,-2,66,2);ctx.fillRect(-22,-13,38,1.5);ctx.fillStyle='#c44d45';ctx.fillRect(2,-38,11,14);ctx.fillStyle='#1c1226';ctx.fillRect(2,-38,11,4);ctx.fillStyle='#24607a';for(let i=0;i<7;i++)ctx.fillRect(-32+i*8.6,-9,5,5);for(let i=0;i<4;i++)ctx.fillRect(-18+i*8.6,-20,5,4.5);ctx.restore();
  for(let i=0;i<6;i++){const q=(t*.35+i/6)%1;circ(x+8+q*54,y-40-q*30,3+q*9,`rgba(255,255,255,${.3*(1-q)})`)}
  for(let i=0;i<10;i++){const q=(i*57+Math.sin(t*.6+i)*16)%420;line(q,482+i*9,q+18+i*2,482+i*9,'#ffffff20',2)}
  ctx.strokeStyle='#ffffffb0';ctx.lineWidth=1.8;for(let i=0;i<4;i++){const gx=(t*17+i*97)%520-60,gy=378+i*9+Math.sin(t*1.2+i*2)*9,f=Math.sin(t*5+i)*3;ctx.beginPath();ctx.moveTo(gx-8,gy-f);ctx.quadraticCurveTo(gx-3,gy-4,gx,gy);ctx.quadraticCurveTo(gx+3,gy-4,gx+8,gy-f);ctx.stroke()}}
 if(lv===2){const a=Math.sin(t*.45)*.7-.4;ctx.save();ctx.translate(94,332);for(const s of[0,Math.PI]){ctx.save();ctx.rotate(a+s);poly(ctx,[[0,-5],[440,-62],[440,62],[0,5]],beam());ctx.restore()}ctx.restore();gl(94,332,52,'255,233,168',.75);
  ctx.strokeStyle='#cfd3ff30';ctx.lineWidth=1.2;ctx.beginPath();for(let i=0;i<54;i++){const x=(((hash(i)*460-t*60*(1+hash(i+4)*.4))%460)+460)%460,y=(hash(i+90)*640+t*460*(1+hash(i+7)*.4))%640;ctx.moveTo(x,y);ctx.lineTo(x-3,y+17)}ctx.stroke();
  const f=t%9.5;if(f>.9&&f<1.5){const q=1-(f-.9)/.6;if(f<1.15){ctx.strokeStyle=`rgba(226,228,255,${q})`;ctx.lineWidth=2.2;ctx.beginPath();let bx=250+hash(Math.floor(t/9.5))*110,by=TOP;ctx.moveTo(bx,by);for(let i=0;i<9;i++){bx+=(hash(i+Math.floor(t/9.5)*7)-.5)*36;by+=44;ctx.lineTo(bx,by)}ctx.stroke()}ctx.fillStyle=`rgba(207,211,255,${q*.13})`;ctx.fillRect(0,0,W,H)}
  for(let i=0;i<6;i++){ctx.strokeStyle='#a9a9e02a';ctx.lineWidth=2;ctx.beginPath();for(let x=0;x<=W;x+=16)ctx.lineTo(x,506+i*13+Math.sin(x*.05+t*1.6+i*2)*3.5);ctx.stroke()}}}
let bmG=null;function beam(){if(!bmG){bmG=ctx.createLinearGradient(0,0,430,0);bmG.addColorStop(0,'#ffe9a866');bmG.addColorStop(1,'#ffe9a800')}return bmG}
function strips(){for(const x of[0,R]){ctx.fillStyle='#0a0710';ctx.fillRect(x,0,L,H);for(let y=-26+film;y<H;y+=26)rr(x+3.5,y,7,12,2.5,'#d9cdb266')}
 line(L,TOP,L,H,'#f3c35b88',1.5);line(R,TOP,R,H,'#f3c35b88',1.5)}

/* ---------- papírky ---------- */
const TONES=[['#fffaea','#eedfbf'],['#fcf2dc','#e6d4ae'],['#fffcf3','#e8dec9']];
function outline(g,w,h,s,a){g.beginPath();const p=[];for(let x=0;x<w;x+=6)p.push([x,hash(x+s)*a]);for(let y=0;y<h;y+=6)p.push([w-hash(y+s*2)*a,y]);for(let x=w;x>0;x-=6)p.push([x,h-hash(x+s*3)*a]);for(let y=h;y>0;y-=6)p.push([hash(y+s*4)*a,y]);p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath()}
function sprite(b){const key=b.hp+(b.gold?'g':'')+cv._k;if(b.spk===key)return b.sp;b.spk=key;const{w,h}=b,[c,g]=canvas(w+8,h+10,cv._k||1);g.translate(4,3);
 const T=b.gold?['#fff0a8','#f6c64a','#dc9526']:b.two?['#e6c290','#c2935a']:TONES[b.tone],s=Math.floor(b.seed);
 g.save();g.translate(1.5,4);outline(g,w,h,s,1.8);g.fillStyle='#0a061470';g.fill();g.restore();
 outline(g,w,h,s,b.two||b.gold?1:1.8);g.fillStyle=lg(g,0,0,0,h,...T);g.fill();g.save();g.clip();
 if(b.two){g.fillStyle='#7a552b26';for(let x=3;x<w;x+=6)g.fillRect(x,0,2,h);poly(g,[[w*.36,-2],[w*.64,-2],[w*.63,7],[w*.37,7]],'#fff6d88c')}
 else if(!b.gold){g.fillStyle='#5a7fb026';for(let y=9;y<h;y+=9)g.fillRect(0,y,w,1);g.fillStyle='#c8505a55';g.fillRect(9,0,1.2,h);for(let i=0;i<14;i++){g.fillStyle='#8a6a3014';g.fillRect(hash(i+s)*w,hash(i+s+30)*h,hash(i)*9,1)}
  if(b.tone===1)ell(g,w-16,8,13,11,'#a8743018')}
 g.fillStyle='#ffffff99';g.fillRect(0,0,w,1.8);g.fillStyle='#4a2c0522';g.fillRect(0,h-3,w,3);g.restore();
 g.textAlign='center';g.textBaseline='middle';
 if(b.gold){rrg(g,3,3,w-6,h-6,3,null,'#8a5a1088',1.2);g.font=`700 18px ${MONO}`;g.fillStyle='#4a2c05';g.fillText('NÁPAD',w/2,h/2+1)}
 else{g.font=`700 15px ${MONO}`;g.fillStyle=b.two?'#2f1c08':'#251b2c';const n=b.t.length;b.t.forEach((q,i)=>g.fillText(q,w/2+(b.two?0:3),h/2+(i-(n-1)/2)*15.5+1,w-10));
  if(b.two){for(const x of[7,w-17])if(b.hp>1){rrg(g,x,3.5,11,3,1.2,'#eef2f6','#5a606a',.8)}else{disc(g,x+1,5,1,'#5a3a1c');disc(g,x+10,5,1,'#5a3a1c')}}}
 if(b.two&&b.hp<2){g.strokeStyle='#b3202c';g.lineWidth=2.6;g.lineCap='round';g.beginPath();g.moveTo(9,h/2+5);g.quadraticCurveTo(w/2,h/2-7,w-9,h/2+3);g.stroke();g.globalCompositeOperation='destination-out';poly(g,[[w-22,-4],[w+5,-4],[w+5,17],[w-7,12],[w-10,6],[w-18,4]],'#000');poly(g,[[-5,h+7],[-5,h-13],[5,h-9],[9,h-2],[16,h+7]],'#000');g.globalCompositeOperation='source-over'}
 return b.sp=c}
function face(b){if(b.boss)return bossFace(b);ctx.drawImage(sprite(b),-4,-3,b.w+8,b.h+10);
 if(b.gold){const{w,h}=b,q=((G.t*.55+b.seed)%2)*w*1.4-w*.3;if(q>-16&&q<w+16){ctx.save();ctx.beginPath();ctx.rect(1,1,w-2,h-2);ctx.clip();poly(ctx,[[q,0],[q+18,0],[q+4,h],[q-14,h]],'#ffffffa0');ctx.restore()}for(const x of[w/2-45,w/2+45])star(x,h/2,7.5+Math.sin(G.t*5+x)*1.6,'#fffbe6','#a96a10')}}
function bossFace(b){const{w,h}=b,d=1-b.hp/b.max;rr(0,0,w,h,10,lg(ctx,0,0,0,h,'#cdc8d8','#8d859e','#5f5772'));rr(3,3,w-6,h-6,8,null,'#ffffff40',2);ctx.fillStyle='#0000001a';ctx.fillRect(6,h-9,w-12,5);
 for(let i=0;i<26;i++)circ(8+hash(i)*(w-16),8+hash(i+40)*(h-16),1+hash(i+9)*1.6,'#0000001c');
 ctx.save();ctx.beginPath();ctx.rect(1,1,w-2,h-2);ctx.clip();const n=Math.round(d*8);for(let i=0;i<n;i++){let x=hash(i+2)*w,y=i%2?1:h-1;ctx.beginPath();ctx.moveTo(x,y);for(let k=0;k<4;k++){x+=(hash(i*5+k)-.5)*28;y+=(i%2?1:-1)*10;ctx.lineTo(x,y)}ctx.strokeStyle='#ffe9b0aa';ctx.lineWidth=3.6;ctx.stroke();ctx.strokeStyle='#1c1428';ctx.lineWidth=2;ctx.stroke()}ctx.restore();
 ctx.fillStyle='#1c1428';ctx.font=`700 20px ${MONO}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('TVŮRČÍ BLOK',w/2,h-17);
 const bl2=(G.t%1)<.5;if(bl2)ctx.fillRect(w/2+70,h-25,2.5,15);
 const lx=clamp((pad.x-(b.x+w/2))*.03,-5,5),bl=(G.t%3.4)<.12?.12:b.hit>.4?.35:1,sp=b.spit<.5;
 for(const s of[-1,1]){const x=w/2+s*32,y=32;ell(ctx,x,y+2,15.5,13*bl,'#0003');ell(ctx,x,y,14.5,12.5*bl,'#fff8ea');if(bl===1){circ(x+lx,y+3,6,'#1c1428');circ(x+lx+2,y+1,1.8,'#fff')}ctx.strokeStyle='#1c1428';ctx.lineWidth=5.5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-s*15,y-9+(d>.6?-6:3));ctx.lineTo(x+s*15,y-14+(d>.6?5:0));ctx.stroke()}
 if(sp)ell(ctx,w/2,54,9,9,'#1c1428');else{ctx.lineWidth=4;ctx.beginPath();if(d>.6)ctx.ellipse(w/2,55,7,4,0,0,7);else ctx.arc(w/2,60,10,Math.PI*1.15,Math.PI*1.85);ctx.stroke()}}
function star(x,y,r,c,st){ctx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4-Math.PI/2,q=i%2?r*.4:r;ctx.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}ctx.closePath();ctx.fillStyle=c;ctx.fill();if(st){ctx.strokeStyle=st;ctx.lineWidth=1.2;ctx.stroke()}}
function drawBrick(b){const inn=clamp((G.t-b.dl)/.45,0,1);if(inn<=0)return;const o=1-inn,e0=1+2.2*-o*o*o+1.2*o*o;/* přílet s přeběhem */
 ctx.save();ctx.translate(b.x+b.w/2+(b.boss?b.kx:0),b.y+b.h/2-(inn<1?(1-e0)*260:0));const e=b.born<1?b.born:1;ctx.globalAlpha=e<1?.25+.5*e:Math.min(1,inn*2);const k=b.hit;ctx.scale((1+k*.07)*(.8+.2*e),(1-k*.14)*(.8+.2*e));if(b.boss)ctx.rotate(Math.sin(G.t*50)*k*.03+(b.spit<.5?Math.sin(G.t*40)*.012:0));else ctx.rotate(Math.sin(b.seed)*.008+(1-inn)*Math.sin(b.seed*3)*.8);
 ctx.translate(-b.w/2,-b.h/2);if(b.gold)gl(b.w/2,b.h/2,b.w*.66,'255,207,90',.55+.15*Math.sin(G.t*4+b.seed));if(b.boss)rr(3,7,b.w,b.h,10,'#0a061466');
 if(b.sw)for(const x of[22,b.w-22]){circ(x,b.h+1.5,5.8,'#1c1226');circ(x,b.h+1.5,3.6,null,'#f3c35b',1.3);const a=b.x/5;line(x,b.h+1.5,x+Math.cos(a)*3.4,b.h+1.5+Math.sin(a)*3.4,'#f3c35b',1.2)}
 face(b);if(k>.5){ctx.globalAlpha=(k-.5)*.9;ctx.fillStyle='#fff';ctx.fillRect(1,1,b.w-2,b.h-2)}ctx.restore()}
function drawShard(s){const{b,z}=s;ctx.save();ctx.globalAlpha=clamp((1.3-s.t)*2,0,1);const px=s.s<0?s.cut/2:(s.cut+b.w)/2,fl=1-.35*Math.abs(Math.sin(s.t*5));ctx.translate(s.x+px,s.y+b.h/2);ctx.rotate(s.r);ctx.scale(1,fl);ctx.translate(-px,-b.h/2);const e=s.s<0?-5:b.w+5;ctx.beginPath();ctx.moveTo(e,-4);z.forEach(p=>ctx.lineTo(p[0],p[1]));ctx.lineTo(e,b.h+8);ctx.closePath();ctx.save();ctx.clip();face(b);ctx.restore();ctx.beginPath();z.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.strokeStyle='#fffdf6';ctx.lineWidth=3.4;ctx.stroke();ctx.restore()}
function pwIcon(p,x,y){const c='#1c1226';if(p==='wide'){rr(x-11,y-1,22,7,2,c);line(x-3,y-7,x-10,y-7,c,2);line(x+3,y-7,x+10,y-7,c,2);line(x-10,y-7,x-7,y-10,c,2);line(x+10,y-7,x+7,y-10,c,2)}else if(p==='multi'){for(const[a,b]of[[-7,5],[7,5],[0,-6]])star(x+a,y+b,6.5,c)}else{circ(x,y,10,null,c,2.5);line(x,y,x,y-6,c,2.2);line(x,y,x+4,y+2,c,2.2)}}
function drawCard(c){const w=SETS[lv][c.k].n.length>11?190:160,h=46,e=c.t<.3?1-Math.pow(1-c.t/.3,3)*1:1+Math.max(0,.12-(c.t-.3)*.5);ctx.save();ctx.translate(c.x,c.y);
 gl(0,0,104,'255,215,107',.75);ctx.save();ctx.rotate(G.t*.7);ctx.globalAlpha=.16;for(let i=0;i<8;i++){ctx.rotate(Math.PI/4);poly(ctx,[[0,0],[78,-9],[78,9]],'#ffe9b0')}ctx.restore();
 ctx.rotate(Math.sin(c.t*2.6)*.06);ctx.scale(e,e);rr(-w/2+2,-h/2+4,w,h,8,'#0007');rr(-w/2,-h/2,w,h,8,'#fffaf0','#f3b93f',2.5);rr(-w/2+3,-h/2+3,31,h-6,6,PW[c.p][1]);pwIcon(c.p,-w/2+18.5,0);
 ctx.font=`700 16px ${SERIF}`;ctx.fillStyle='#2a2030';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(SETS[lv][c.k].n,18,0,w-44);ctx.restore()}
function drawPad(){const w=pad.w,x=pad.x,y=PY+pad.sq*3;ctx.save();ctx.translate(x,y);ctx.rotate(clamp(pad.lean,-.09,.09));ctx.scale(1+pad.sq*.03,1-pad.sq*.06);ell(ctx,0,32,w*.46,5,'#0007');
 if(fx.wide>0)gl(0,12,w*.7,'143,214,200',.55);
 rr(-w/2,8,w,20,4,lg(ctx,0,8,0,28,'#4a4060','#1d1528','#120c1a'),'#f3c35b',1.4);ctx.fillStyle='#fff8e7';ctx.font=`700 15px ${MONO}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(w>84?`${lv+1}. dějství`:`${lv+1}.`,0,18.5,w-10);
 ctx.save();ctx.translate(-w/2,8);ctx.rotate(-pad.clap*.13);ctx.beginPath();ctx.rect(0,-8,w,8);ctx.fillStyle='#fff8e7';ctx.fill();ctx.clip();for(let i=-1;i<w/16+1;i++)poly(ctx,[[i*16,0],[i*16+8,0],[i*16+14,-8],[i*16+6,-8]],'#17111f');ctx.fillStyle='#ffffff55';ctx.fillRect(0,-8,w,2);ctx.restore();circ(-w/2+4,8,3.4,'#f3c35b','#7a5310',1);
 const f=fx.crumple>0?fx.crumple/3:fx.wide>0?fx.wide/14:0;if(f)bar(-w/2+4,31,w-8,3.5,f,fx.crumple>0?'#e2705f':'#8fd6c8');ctx.restore()}
function drawBall(b){const n=b.tr.length;if(n>2){ctx.beginPath();/* ohon jako stuha */const l=[],r=[];for(let i=0;i<n;i++){const p=b.tr[i],q=b.tr[Math.min(n-1,i+1)],o=b.tr[Math.max(0,i-1)],dx=q[0]-o[0],dy=q[1]-o[1],m=Math.hypot(dx,dy)||1,z=BR*.85*i/n;l.push([p[0]-dy/m*z,p[1]+dx/m*z]);r.unshift([p[0]+dy/m*z,p[1]-dx/m*z])}const a=b.tr[0],q=ctx.createLinearGradient(a[0],a[1],b.x,b.y+.1);q.addColorStop(0,'#ff8a3c00');q.addColorStop(1,'#ffd76bcc');poly(ctx,[...l,...r],q)}
 gl(b.x,b.y,36,'255,216,120',.95);ctx.save();ctx.translate(b.x,b.y);ctx.rotate(Math.atan2(b.vy,b.vx));ctx.scale(1+.06-b.sq*.22,1-.05+b.sq*.2);circ(0,0,BR,'#ffc845');circ(-1,-1,BR-2.4,'#fff6d2');ctx.restore();ctx.save();ctx.translate(b.x,b.y);ctx.rotate(G.t*2);star(0,0,BR+5+Math.sin(G.t*14)*1.6,'#fffdf2d0');ctx.restore()}
let sg=null;
function strip(){ctx.save();if(!sg)sg=lg(ctx,0,580,0,H,'#fffaf0','#e2d3b2');ctx.fillStyle='#0a071077';ctx.fillRect(L,575,R-L,8);poly(ctx,[[L,581],...Array.from({length:32},(_,i)=>[L+i*12,580+hash(i)*2.2]),[R,581],[R,H],[L,H]],sg);ctx.fillStyle='#c8505a66';ctx.fillRect(L+9,582,1.2,60);
 const s=sayS.slice(0,Math.floor(sayT*60)),q=[];let l='';for(const w of sayS.split(' ')){const n=l?l+' '+w:w;if(n.length>38&&l){q.push(l);l=w}else l=n}q.push(l);
 const lh=q.length>2?17:20;ctx.font=`700 15px ${MONO}`;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillStyle='#251b2c';let k=s.length,y=611-(q.length-1)*lh/2,cx=L+16,cy=y;q.forEach((r,i)=>{const p=r.slice(0,Math.max(0,k));if(k>0){ctx.fillText(p,L+16,y+i*lh,R-L-20);cx=L+18+Math.min(R-L-24,ctx.measureText(p).width);cy=y+i*lh}k-=r.length+1});if((G.t*2.2)%1<.55||s.length<sayS.length){ctx.fillStyle='#b3202c';ctx.fillRect(cx,cy-8,2.4,15)}ctx.restore()}
function hud(){ctx.fillStyle='#0a0710e6';ctx.fillRect(0,0,W,TOP);ctx.fillStyle='#f3c35b';ctx.fillRect(0,TOP-1.5,W,1.5);
 for(let i=0;i<4;i++){const on=i<lives;if(on)gl(30+i*24,23,17,'255,216,120',.6);star(30+i*24,23,on?11+Math.sin(G.t*3+i)*.8:7,on?'#ffd76b':'#ffffff26')}
 const s=held<0?SLOT[lv]+': ?':SETS[lv][held].n,w=170;rr(R-w-4,8,w,30,8,held<0?'#ffffff14':'#ffe9b0',held<0?'#f3c35b88':'#f3b93f',1.5);txt(s,R-w/2-4,23.5,16,held<0?'#fff8e7':'#2a2030','center',700);
 if(fx.slow>0){pwIcon('slow',137,23);circ(137,23,10,null,'#c3c0ff',2.5);line(137,23,137,17,'#c3c0ff',2.2);line(137,23,141,25,'#c3c0ff',2.2);bar(153,20,44,7,fx.slow/9,'#c3c0ff','#ffffff22')}}
function draw(){scenery();
 if(fx.slow>0){ctx.fillStyle='#4a46a022';ctx.fillRect(0,0,W,H)}
 strips();
 if(lv===1){const ys=new Set(bricks.filter(b=>b.sw).map(b=>b.y+b.h+8));for(const y of ys)line(L+2,y,R-2,y,'#1c1226aa',2)}
 for(const p of rings){const q=p.t/.4;circ(p.x,p.y,(p.big?70:30)*(1-(1-q)*(1-q))+4,null,`rgba(${p.c},${(1-q)*.7})`,3*(1-q)+.5)}
 for(const b of bricks)drawBrick(b);
 if(boss&&!bossDone&&boss.y>0)bar(boss.x+10,boss.y+boss.h+6,boss.w-20,7,boss.hp/boss.max,'#e2705f','#0a0710aa');
 for(const s of scraps){const c=Math.cos(s.r),n=Math.sin(s.r),z=s.s,q=.5+.5*Math.abs(Math.sin(s.t*6+z));ctx.globalAlpha=Math.min(1,s.t*2);ctx.fillStyle=s.c;ctx.beginPath();for(const[a,b]of[[-z,-z*.5],[z*.7,-z*.7],[z,z*.5],[-z*.4,z*.7]])ctx.lineTo(s.x+a*c-b*n*q,s.y+a*n+b*c*q);ctx.fill()}ctx.globalAlpha=1;
 shards.forEach(drawShard);
 for(const w of wads){ctx.save();ctx.translate(w.x,w.y);circ(3,5,14,'#0004');ctx.rotate(w.r);ctx.beginPath();for(let i=0;i<11;i++){const a=i*.571,r=12+hash(i+Math.floor(w.s))*5;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}ctx.closePath();ctx.fillStyle='#f6eedb';ctx.fill();ctx.strokeStyle='#8a7c64';ctx.lineWidth=1.6;ctx.stroke();poly(ctx,[[2,2],[10,-6],[12,6],[0,12]],'#d9ccb0');line(-8,-3,2,2,'#8a7c64',1.3);line(2,2,6,-7,'#8a7c64',1.3);line(2,2,-1,9,'#8a7c64',1.3);ctx.restore()}
 drawPad();balls.forEach(drawBall);cards.forEach(drawCard);
 if(lostFx>0){ctx.fillStyle=`rgba(226,80,80,${lostFx*.22})`;ctx.fillRect(0,0,W,H)}
 if(flash>0){ctx.fillStyle=`rgba(255,246,220,${flash*.6})`;ctx.fillRect(0,0,W,H)}
 for(const p of pops){const a=clamp((p.big?1.5:.8)-p.t,0,.4)/.4;ctx.save();ctx.globalAlpha=a;const z=p.t<.12?p.t/.12*1.25:Math.max(1,1.25-(p.t-.12)*2.5);ctx.translate(p.x,p.y-p.t*30);ctx.scale(z,z);ctx.lineWidth=5;ctx.strokeStyle='#17111f';ctx.font=`700 ${p.big?23:19}px ${SERIF}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';ctx.strokeText(p.s,0,0);ctx.fillStyle='#ffe9b0';ctx.fillText(p.s,0,0);ctx.restore()}
 if(balls.some(b=>b.stuck)&&endT<0&&G.t>.7){const y=boss?400:lv===1?410:430;rr(56,y-25,288,50,14,'#0a0710e0','#f3c35b88',1.5);txt(drag==null?'Táhni prstem a pak ho zvedni':'Zvedni prst, jiskra vyletí',200,y+1,18,'#fff8e7');
  const q=Math.sin(G.t*4)*4;poly(ctx,[[pad.x-7,PY-42+q],[pad.x+7,PY-42+q],[pad.x,PY-53+q]],'#ffe9b0')}
 strip();hud()}
function rnd2(g,x,y,w,h,r){g.beginPath();g.moveTo(x,y+h);g.lineTo(x,y+r);g.arc(x+r,y+r,r,Math.PI,Math.PI*1.5);g.lineTo(x+w-r,y);g.arc(x+w-r,y+r,r,-Math.PI/2,0);g.lineTo(x+w,y+h);g.closePath();g.fill()}

/* ---------- plakát ---------- */
const PAL=[['#050f24','#143f60','#c98a68'],['#3a1540','#b04a68','#ffc58a'],['#241a48','#a84a50','#ffc266'],['#0e0c2c','#4d2768','#e8805a'],['#052028','#1c666e','#cfe6c0'],['#0a2230','#2a7274','#ffcf96']];
function scene(g,p){const w=360,h=510;g.fillStyle=lg(g,0,0,0,400,...PAL[p]);g.fillRect(0,0,w,h);
 const stars=n=>{for(let i=0;i<n;i++){g.globalAlpha=.3+hash(i)*.6;disc(g,hash(i+5)*w,hash(i+30)*270,.6+hash(i+2),'#fff')}g.globalAlpha=1};
 if(p===0){stars(70);glow(g,282,214,120,'255,241,207',.6);disc(g,282,214,31,'#fff4d8');disc(g,274,208,5,'#f0dcb4');disc(g,291,222,7,'#f0dcb4');
  g.fillStyle=lg(g,0,330,0,h,'#2a5c70','#0d2c40','#03101e');g.fillRect(0,330,w,200);for(let i=0;i<34;i++){g.fillStyle='#fff1cf55';g.fillRect(282-(10+i)*hash(i),333+i*4.4,(20+i*1.6)*hash(i+3)+6,1.8)}
  poly(g,[[22,298],[258,292],[230,350],[50,350]],lg(g,0,292,0,350,'#1b3650','#0a1626'));poly(g,[[36,322],[245,318],[240,325],[40,329]],'#b5483f');g.fillStyle='#24435c';g.fillRect(56,268,172,28);g.fillRect(82,243,110,25);g.fillStyle='#b5483f';g.fillRect(150,206,24,37);g.fillStyle='#0a1626';g.fillRect(150,206,24,8);g.fillStyle='#ffd27a';for(let i=0;i<13;i++)rnd2(g,64+i*12.4,277,7,9,3);for(let i=0;i<9;i++)rnd2(g,90+i*11.4,250,6,9,3);for(let i=0;i<7;i++){g.fillStyle='#ffffff16';disc(g,172+i*15,196-i*9,9+i*4,'#ffffff16')}for(let i=0;i<13;i++){g.fillStyle='#ffd27a55';g.fillRect(64+i*12.4,352+hash(i)*9,5,14+hash(i)*22)}}
 if(p===1){glow(g,180,300,260,'255,197,138',.5);g.fillStyle=lg(g,50,0,310,0,'#54264f','#3a1840');g.fillRect(50,170,260,340);g.fillStyle='#ffffff0e';for(let y=172;y<510;y+=14)for(let x=50+(y%28?0:7);x<306;x+=14)g.fillRect(x,y,6,6);for(let f=0;f<6;f++){const odd=f===2,y=184+f*46;if(odd){glow(g,180,y+16,230,'255,224,138',.55);g.fillStyle=lg(g,0,y-6,0,y+38,'#fff0b0','#f6c860');g.fillRect(38,y-6,284,44)}for(let i=0;i<5;i++){g.fillStyle=odd?'#8a3a50':hash(f*7+i)>.55?'#ffb870':'#2a1030';rnd2(g,66+i*48,y,25,30,12);g.fillStyle=odd?'#5a2440':'#1f0c26';g.fillRect(63+i*48,y+30,31,2.5);g.fillRect(78+i*48,y+2,1.6,28)}}poly(g,[[34,174],[180,132],[326,174]],'#8f3f45');poly(g,[[34,174],[180,140],[326,174],[326,178],[34,178]],'#2a1030')}
 if(p===2){glow(g,180,300,220,'255,226,160',.7);disc(g,180,298,44,'#fff0c4');poly(g,[[0,336],[50,240],[82,280],[126,204],[176,310],[224,226],[262,284],[306,230],[360,324],[360,520],[0,520]],'#7a3a58');poly(g,[[126,204],[176,310],[140,330],[132,250]],'#5a2a4a');poly(g,[[224,226],[262,284],[250,330],[228,270]],'#5a2a4a');for(const[x,y]of[[126,204],[224,226],[306,230],[50,240]])poly(g,[[x,y],[x-14,y+26],[x-4,y+20],[x+2,y+29],[x+12,y+24]],'#ffeedd');g.fillStyle=lg(g,0,330,0,h,'#b5553f','#6a2f38','#24112a');g.fillRect(0,328,w,200);for(let i=0;i<40;i++){g.strokeStyle='#ffc26655';g.lineWidth=1.2;const x=hash(i)*w,y=345+hash(i+9)*140;g.beginPath();g.moveTo(x,y);g.lineTo(x+3,y-8);g.moveTo(x,y);g.lineTo(x-3,y-7);g.stroke()}for(let i=0;i<10;i++){const q=i*i*2;g.fillStyle='#2e1426';g.fillRect(180-8-q*.72,332+q,16+q*1.44,2+i*.8)}for(const s of[-1,1])poly(g,[[180+s*4,328],[180+s*6,328],[180+s*122,510],[180+s*108,510]],'#ffdca0');glow(g,180,325,50,'255,246,196',.9);disc(g,180,325,5,'#fffbe0')}
 if(p===3){stars(80);glow(g,180,250,240,'255,235,200',.55);poly(g,[[68,188],[292,174],[292,318],[68,310]],lg(g,0,174,0,318,'#fffaf0','#ffe3b0'));g.save();g.translate(180,226);g.rotate(-.03);g.font=`700 40px ${SERIF}`;g.fillStyle='#4d2768';g.textAlign='center';g.fillText('KONEC?',0,0);g.fillStyle='#4d276844';g.fillRect(-84,28,168,3);g.restore();for(const x of[72,288]){g.fillStyle='#160b26';g.fillRect(x-3,300,6,80)}poly(g,[[330,420],[330,300],[336,290],[336,260],[342,250],[348,260],[348,290],[354,300],[354,420]],'#1c0f34');hills(g,366,14,.02,1,'#331a50',w,h);hills(g,398,12,.017,3,'#190d2c',w,h);for(const x of[30]){g.strokeStyle='#120a20';g.lineCap='round';g.lineWidth=8;g.beginPath();g.moveTo(x,425);g.quadraticCurveTo(x+9,330,x-2,250);g.stroke();for(let i=0;i<9;i++){const a=i*.7;g.lineWidth=5;g.beginPath();g.moveTo(x-2,250);g.quadraticCurveTo(x+Math.cos(a)*28,232+Math.sin(a)*16,x+Math.cos(a)*48,258+Math.sin(a)*20);g.stroke()}}}
 if(p===4){for(let i=0;i<4;i++){g.strokeStyle='rgba(160,255,200,.13)';g.lineWidth=22;g.beginPath();g.moveTo(-10,150+i*20);g.bezierCurveTo(110,70+i*26,230,230+i*8,370,110+i*24);g.stroke()}poly(g,[[250,204],[0,130],[0,244]],lg(g,250,0,0,0,'#fff3b0aa','#fff3b000'));poly(g,[[250,204],[360,160],[360,250]],lg(g,250,0,360,0,'#fff3b0aa','#fff3b022'));glow(g,250,206,120,'255,243,176',.9);poly(g,[[224,396],[235,224],[265,224],[276,396]],lg(g,224,0,276,0,'#fffdf0','#d6dccf','#7f9a98'));for(let i=0;i<4;i++){const y=386-i*42,a=i*2.7;poly(g,[[224.6+a,y],[275.4-a,y],[274-a,y-21],[226+a,y-21]],lg(g,224,0,276,0,'#dc5a4a','#8a2f2c'))}g.fillStyle='#0b2a32';g.fillRect(229,218,42,7);g.fillStyle='#fff6c4';g.fillRect(238,194,24,24);g.fillStyle='#0b2a32';g.fillRect(249,194,2,24);g.beginPath();g.moveTo(231,194);g.quadraticCurveTo(250,166,269,194);g.fillStyle='#8a2f2c';g.fill();hills(g,396,10,.03,1,'#0d3a42',w,h);g.fillStyle='#04161e';g.fillRect(0,452,w,80);for(let i=0;i<11;i++){g.save();g.translate(24+i*21,262+hash(i)*100-i*7);g.rotate((hash(i+5)-.5)*1.2);g.fillStyle='#0004';g.fillRect(-10,-5,23,16);g.fillStyle='#fffaf0';g.fillRect(-12,-8,24,16);g.strokeStyle='#8fa7a7';g.lineWidth=1.2;g.beginPath();g.moveTo(-12,-8);g.lineTo(0,2);g.lineTo(12,-8);g.stroke();disc(g,0,2,2.4,'#c0303c');g.restore()}}
 if(p===5){for(let i=0;i<3;i++){const x=14+i*114;g.fillStyle=['#1c4a50','#235960','#1a444c'][i];g.fillRect(x-14,172,130,200);g.fillStyle='#ffffff14';g.fillRect(x-14,172,130,4);const f=lg(g,0,190,0,366,'#fff0c4','#ffc27a');g.fillStyle=f;g.beginPath();g.moveTo(x+4,366);g.lineTo(x+4,250);g.quadraticCurveTo(x+8,206,x+51,190);g.quadraticCurveTo(x+94,206,x+98,250);g.lineTo(x+98,366);g.fill();for(let s=0;s<3;s++){g.fillStyle='#8a5a3a';g.fillRect(x+4,268+s*34,94,4)}for(let k=0;k<9;k++){const q=hash(k+i*11),y=268+(k%3)*34,xx=x+10+Math.floor(k/3)*30,c=['#8f3247','#2f5f7a','#3a2a45','#c9862f'][Math.floor(q*4)];g.fillStyle=c;if(q>.62){g.fillRect(xx,y-16,22,16);g.fillStyle='#ffffff40';g.fillRect(xx+4,y-16,2,16);g.strokeStyle=c;g.lineWidth=2;g.beginPath();g.arc(xx+11,y-16,5,Math.PI,0);g.stroke()}else if(q>.32){ell(g,xx+11,y-3,13,3.5,c);ell(g,xx+11,y-8,7.5,7,c)}else{g.fillRect(xx+9,y-21,3,21);poly(g,[[xx+3,y],[xx+18,y],[xx+14,y-15],[xx+7,y-15]],c)}}}
  g.fillStyle=lg(g,0,366,0,h,'#2b8080','#0f454c','#041a22');g.fillRect(0,366,w,150);for(let i=0;i<34;i++){g.fillStyle='#ffdca044';g.fillRect(hash(i)*340,370+i*4,14+hash(i+4)*34,1.8)}g.save();g.translate(58,410);g.rotate(-.12);g.beginPath();g.arc(0,0,31,Math.PI,0);for(let i=3;i>-1;i--)g.quadraticCurveTo(-31+i*15.5+7.7,-7,-31+i*15.5,0);g.fillStyle='#d04c5c';g.fill();g.strokeStyle='#5a1c30';g.lineWidth=2.5;g.beginPath();g.moveTo(0,-34);g.lineTo(0,20);g.stroke();g.restore();ell(g,60,432,34,3,'#ffffff30');g.save();g.translate(300,414);g.rotate(.1);rrg(g,-26,-16,52,33,4,'#7a4a2c','#2f1c12',2);g.fillStyle='#c9862f';g.fillRect(-16,-16,5,33);g.fillRect(11,-16,5,33);g.strokeStyle='#2f1c12';g.lineWidth=3;g.beginPath();g.arc(0,-16,7,Math.PI,0);g.stroke();g.restore();ell(g,300,432,36,3,'#ffffff30')}}
function woman(g,c,c2,rim){/* zezadu, paty v 0,0, výška asi 190 */
 poly(g,[[-13,-52],[-4,-52],[-5,-4],[-15,-4]],c);poly(g,[[4,-52],[13,-52],[15,-4],[5,-4]],c);ell(g,-11,-3,9,4,c);ell(g,11,-3,9,4,c);
 const coat=()=>{g.beginPath();g.moveTo(-9,-148);g.bezierCurveTo(-28,-146,-28,-120,-23,-98);g.bezierCurveTo(-30,-74,-34,-58,-37,-44);g.quadraticCurveTo(0,-34,40,-47);g.bezierCurveTo(33,-66,28,-80,23,-98);g.bezierCurveTo(28,-120,28,-146,9,-148);g.closePath()};
 coat();g.fillStyle=rim?lg(g,-36,0,38,0,'#0d0815','#2a1c38','#46304f'):c;g.fill();
 g.fillStyle=c;g.fillRect(-23,-101,46,6);g.fillRect(-5,-156,10,12);
 if(rim){g.save();coat();g.clip();g.strokeStyle='#0008';g.lineWidth=2;g.beginPath();g.moveTo(0,-95);g.lineTo(1,-36);g.moveTo(-12,-94);g.quadraticCurveTo(-16,-66,-19,-40);g.moveTo(12,-94);g.quadraticCurveTo(16,-66,20,-42);g.stroke();g.strokeStyle=rim;g.globalAlpha=.8;g.lineWidth=2.6;g.beginPath();g.moveTo(9,-148);g.bezierCurveTo(28,-146,28,-120,23,-98);g.bezierCurveTo(28,-80,33,-66,40,-47);g.stroke();g.restore()}
 if(rim){g.fillStyle='#d9a283';g.fillRect(-5,-156,10,13)}g.fillStyle=rim?lg(g,-18,0,18,0,'#4a1e26','#7a3530','#b0583a'):c;g.beginPath();g.moveTo(-16,-172);g.bezierCurveTo(-24,-160,-24,-152,-19,-148);g.quadraticCurveTo(0,-153,20,-149);g.bezierCurveTo(25,-153,21,-163,16,-174);g.quadraticCurveTo(0,-200,-16,-172);g.fill();
 if(rim){g.strokeStyle='#2a101a88';g.lineWidth=1.2;for(const x of[-9,-3,4,10]){g.beginPath();g.moveTo(x*.5,-185);g.quadraticCurveTo(x*1.5,-168,x*1.4,-151);g.stroke()}g.strokeStyle=rim;g.lineWidth=2;g.beginPath();g.moveTo(8,-185);g.quadraticCurveTo(18,-176,20,-156);g.stroke()}
 g.strokeStyle=c2;g.lineCap='round';g.lineWidth=9;g.beginPath();g.moveTo(-13,-141);g.quadraticCurveTo(0,-134,13,-141);g.stroke();g.lineWidth=8;g.beginPath();g.moveTo(12,-140);g.bezierCurveTo(34,-148,42,-124,66,-138);g.stroke();g.lineWidth=6;g.beginPath();g.moveTo(14,-137);g.bezierCurveTo(30,-130,40,-112,56,-118);g.stroke()}
function prop(g,h,c,a){g.lineCap='round';
 if(h===0){g.strokeStyle=a;g.lineWidth=5;g.beginPath();g.arc(0,-170,19,Math.PI*1.02,-.02);g.stroke();ell(g,-19,-164,6,10,a);ell(g,19,-164,6,10,a)}
 g.strokeStyle='#1a1026';g.lineWidth=11;g.beginPath();g.moveTo(-21,-134);g.quadraticCurveTo(-42,-114,-46,-96);g.stroke();disc(g,-47,-93,5,'#e8b896');
  if(h===0){g.strokeStyle='#d8d5dc';g.lineWidth=3;g.beginPath();g.moveTo(-47,-93);g.lineTo(-72,-150);g.stroke();ell(g,-76,-160,9,17,'#6a6074',-.4);ell(g,-78,-163,5,12,'#8d859e',-.4)}
  if(h===1){rrg(g,-104,-122,66,32,4,'#0a0710ee',a,1.5);g.fillStyle='#fff8e7';g.fillRect(-97,-112,52,4);g.fillRect(-90,-102,38,4)}
  if(h===2){g.save();g.translate(-52,-94);g.rotate(-.35);g.fillStyle='#f6e8c8';g.fillRect(-34,-11,70,22);ell(g,-34,0,6,11,'#d9c391');ell(g,-34,0,3,6,'#8a744a');g.strokeStyle='#b3202c';g.lineWidth=2.4;g.setLineDash([5,5]);g.beginPath();g.moveTo(-24,4);g.quadraticCurveTo(0,-10,28,1);g.stroke();g.restore()}
  if(h===3){g.save();g.translate(-56,-98);g.rotate(-.2);g.fillStyle='#0005';g.fillRect(-26,-15,54,36);g.fillStyle='#fffaf0';g.fillRect(-28,-18,54,36);g.fillStyle='#4fa3a0';g.fillRect(-25,-15,24,30);disc(g,-10,-7,4,'#ffe08a');poly(g,[[-25,15],[-25,4],[-16,-2],[-1,8],[-1,15]],'#235c70');g.fillStyle='#c0303c';g.fillRect(12,-14,10,12);g.fillStyle='#8a8090';for(let i=0;i<3;i++)g.fillRect(3,3+i*5,18,1.8);g.restore()}
  if(h===4){g.strokeStyle='#0a0710';for(const[q,z]of[[8,'#0a0710'],[4.5,'#ffd76b']]){g.strokeStyle=z;g.lineWidth=q;g.beginPath();g.arc(-49,-80,10,0,7);g.stroke();g.beginPath();g.moveTo(-49,-70);g.lineTo(-49,-34);g.moveTo(-49,-36);g.lineTo(-38,-36);g.moveTo(-49,-46);g.lineTo(-40,-46);g.stroke()}}
  if(h===5){g.strokeStyle='#d8d5dc';g.lineWidth=6;g.beginPath();g.moveTo(-48,-90);g.lineTo(-60,-116);g.stroke();ell(g,-64,-125,12,15,a,-.4);g.strokeStyle='#0a071088';g.lineWidth=1.5;g.beginPath();g.moveTo(-75,-122);g.lineTo(-54,-130);g.moveTo(-71,-114);g.lineTo(-51,-121);g.stroke()}}
function twist(g,t,back){
 if(back){if(t===2){const[c2,g2]=canvas(360,510,2.5);g2.translate(262,476);g2.scale(1.72,1.72);woman(g2,'#fff6df','#fff6df');g2.setTransform(2.5,0,0,2.5,0,0);g2.globalCompositeOperation='destination-in';g2.fillStyle=lg(g2,0,150,0,480,'#000','#000b','#0002');g2.fillRect(0,0,360,510);g.globalAlpha=.5;g.drawImage(c2,0,0,360,510);g.globalAlpha=1}
  if(t===4)for(const x of[118,242]){g.save();g.translate(x,196);const e=()=>{g.beginPath();g.moveTo(-46,0);g.quadraticCurveTo(0,-36,46,0);g.quadraticCurveTo(0,30,-46,0)};e();g.fillStyle='#0a0710d8';g.fill();g.clip();disc(g,0,-2,16,'#ffd76b');disc(g,0,-2,7.5,'#0a0710');disc(g,5,-7,3,'#fff');g.restore()}return}
 if(t===0){g.save();g.translate(298,372);g.rotate(.2);g.fillStyle='#0005';g.fillRect(-26,-38,64,86);poly(g,[[-34,-46],[32,-46],[32,28],[21,37],[10,26],[-3,39],[-17,28],[-34,38]],'#fffaf0');g.fillStyle='#6a6074';for(let i=0;i<6;i++)g.fillRect(-25,-35+i*10,i%2?36:48,2.6);g.strokeStyle='#b3202c';g.lineWidth=2.4;g.beginPath();g.ellipse(10,20,17,7,0,0,7);g.stroke();g.restore()}
 if(t===1)for(let i=0;i<7;i++){const x=6+i*58,y=462+hash(i)*12,s=i%2?1:-1;if(i===3)continue;disc(g,x,y-22,15,'#0a0710');ell(g,x,y+16,27,28,'#0a0710');g.strokeStyle='#0a0710';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(x+s*18,y+4);g.lineTo(x+s*27,y-44);g.stroke();disc(g,x+s*27,y-50,7.5,'#0a0710');g.strokeStyle='#ffe3a688';g.lineWidth=1.6;g.beginPath();g.arc(x,y-22,14.5,-2.4,-.7);g.stroke()}
 if(t===3){g.strokeStyle='#0a0710';g.lineWidth=4;g.beginPath();for(let i=0;i<=150;i++){const u=i/150,x=318-u*18+Math.cos(i*.7)*7,y=150+u*178;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.save();g.translate(298,362);g.rotate(.35);g.lineCap='round';for(const[c,q]of[['#5a1018',17],['#d8323f',13]]){g.strokeStyle=c;g.lineWidth=q;g.beginPath();g.moveTo(-4,-30);g.quadraticCurveTo(20,4,-4,38);g.stroke();ell(g,-10,-33,q+3,q-2,c,.4);ell(g,-10,41,q+3,q-2,c,-.4)}g.restore()}
 if(t===5){for(let r=0;r<2;r++)for(let i=0;i<8;i++){const x=(r?-16:8)+i*50,y=452+r*24+hash(i+r*9)*6,c=r?'#07050c':'#140c1e';disc(g,x,y-10,17,c);ell(g,x,y+24,29,24,c);g.strokeStyle='#ffe3a677';g.lineWidth=1.6;g.beginPath();g.arc(x,y-10,16.5,-2.4,-.7);g.stroke()}}}
function fit(g,s,mw,sz,min,f){for(;;sz-=2){g.font=f(sz);const q=[];let l='';for(const w of s.split(' ')){const n=l?l+' '+w:w;if(g.measureText(n).width>mw&&l){q.push(l);l=w}else l=n}q.push(l);if(q.length<=2&&q.every(x=>g.measureText(x).width<=mw)||sz-2<min)return[q,sz]}}
function story(){const c=[0,1,2].map(i=>SETS[i][(S.sc||[])[i]]?S.sc[i]:0),[h,p,t]=c;return{h,p,t,title:TITLES[h][p],tag:HERO[h].t+' '+TWIST[t].t,log:`${HERO[h].d}, ${PLACE[p].v}. ${TWIST[t].d}`}}
function poster(o){const[c,g]=canvas(360,510,2.5);g.textBaseline='middle';scene(g,o.p);twist(g,o.t,true);
 g.fillStyle=lg(g,0,0,0,175,'#0a0710e0','#0a071000');g.fillRect(0,0,360,175);const low=o.t===1||o.t===5;g.save();g.translate(180,low?440:458);ell(g,0,0,54,8,'#0007');const z=low?1.02:1.1;g.scale(z,z);const a=PAL[o.p][2];woman(g,'#120b1c','#d8323f',a);prop(g,o.h,'#120b1c',o.h===0?'#ffd76b':a);g.restore();twist(g,o.t,false);
 g.fillStyle=lg(g,0,420,0,510,'#0a071000','#0a0710f0');g.fillRect(0,420,360,90);g.textAlign='center';
 const[q,s]=fit(g,o.title.toLocaleUpperCase('cs'),318,38,22,z=>`700 ${z}px ${SERIF}`);g.shadowColor='#000c';g.shadowBlur=12;g.fillStyle='#fff8e7';const y0=q.length>1?42:52;q.forEach((l,i)=>g.fillText(l,180,y0+i*s*1.08));
 const ty=y0+(q.length-1)*s*1.08+s*.5+18,bs=17,b=[HERO[o.h].t,TWIST[o.t].t];g.fillStyle='#ffe3a6';g.font=`italic 600 ${bs}px ${SERIF}`;b.forEach((l,i)=>g.fillText(l,180,ty+i*bs*1.3,322));g.shadowBlur=0;
 g.fillStyle='#fff8e7';g.font=`700 16px ${SERIF}`;g.fillText('Podle původního scénáře. Tvého.',180,484);
 for(let i=0;i<1800;i++){g.fillStyle=i%2?'#ffffff0b':'#00000012';g.fillRect(hash(i)*360,hash(i+777)*510,1.2,1.2)}
 g.strokeStyle='#fff8e766';g.lineWidth=1.5;g.strokeRect(9,9,342,492);
 c.style.cssText='display:block;width:100%;max-width:340px;height:auto;border-radius:10px;margin:6px auto 14px;position:static;touch-action:auto;box-shadow:0 10px 30px #0009';c.setAttribute('role','img');c.setAttribute('aria-label',`Filmový plakát: ${o.title}. ${o.tag}`);return c}

/* ---------- hra ---------- */
GAMES.scenar={icon:'🎬',to:'Pro scenáristku',title:'Průlom',
 intro:'Prázdná stránka, jedna jiskra nápadu a hromada filmových klišé v cestě. Roztrhej je a z toho, co zbude, vznikne tvůj film.',
 theme:['#1a1226','#30233f','#f3c35b'],part:'dějství',loseIcon:'📝',
 levels:[
 {name:'První dějství',icon:'🎬',hint:'Táhni prstem kdekoli po obrazovce a klapka pojede s ním. Zvednutím prstu vypustíš jiskru. Ze zlatých lístků padají hrdinky: chyť tu, o které chceš psát. Platí poslední chycená a každá přidá i nějakou sílu.'},
 {name:'Druhé dějství',icon:'🧳',hint:'Hrdinka vyráží na cesty a klišé taky: některá jezdí sem a tam jako vagony. Chytej místo, kde se příběh odehraje.'},
 {name:'Třetí dějství',icon:'⚡',hint:'Klišé na kartonu vydrží dvě rány. Chyť zvrat a připrav se na posledního protivníka: tvůrčí blok. Hází zmačkané papíry, tak jim s klapkou uhýbej, nebo je sestřel.'}],
 init(n){lv=n;fx={wide:0,slow:0,crumple:0,multi:0};pad={x:200,px:200,w:[92,88,86][lv]+11*G.ease,clap:0,sq:0,lean:0};balls=[];bricks=[];shards=[];scraps=[];cards=[];wads=[];pops=[];rings=[];boss=null;bossDone=0;lives=4;held=-1;pool=shuffle([0,1,2,3,4,5]);nmulti={wide:0,multi:0,slow:0};combo=0;endT=-1;since=0;drag=null;lostFx=0;flash=0;hitstop=0;film=0;sayS='';sayT=0;bg();build();serve();
  say(['Scéna 1. Kdo je naše hrdinka?','Scéna 40. Kam ji příběh zavede?','Scéna 90. Co nikdo nečeká?'][n])},
 update,draw,
 down(x,y,i){drag={i,x}},
 move(x,y,i){if(!drag||drag.i!==i)return;pad.x=clamp(pad.x+(x-drag.x)*1.2,L+pad.w/2,R-pad.w/2);drag.x=x},
 up(x,y,i){if(drag&&drag.i===i){drag=null;launch()}},
 key(){launch()},
 winTitle:'Klapka! Máme film',
 win:'Klišé leží v koši a na stole je příběh, který by nikdo jiný nenapsal. Na papíře už žije. Další krok? Dostat tvoje příběhy z papíru na plátno.',
 extra(c){const o=story();c.append(poster(o));const d=el('div','how');d.append(el('p','step','O čem to je'),el('p','',o.log));d.lastChild.style.margin='0';c.append(d)},
 /* jen pro testování */
 _t:{get s(){return{pad,balls,bricks,cards,wads,boss,lives,held,endT,since,fx}},story,poster}};
})();
