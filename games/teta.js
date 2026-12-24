(()=>{
/* ---------- písemky: [otázka, odpověď, správně?, vysvětlení] ---------- */
const HIST=[
['Kdo a kdy založil pražskou univerzitu?','Karel IV. v roce 1348.',1,'Zakládací listina je ze 7. dubna 1348. Na některé zápočty se čeká od té doby.'],
['Co se stalo 28. října 1918?','Vyhlásili samostatné Československo.',1,'Přesně tak. A není to jen „ten den, kdy je volno“.'],
['Jak dopadla bitva na Bílé hoře?','Čeští stavové prohráli, a to docela rychle.',1,'8. listopadu 1620, celé to trvalo asi dvě hodiny. To bývá delší i porada.'],
['Čím začalo v Praze stavovské povstání v roce 1618?','Vyhodili místodržící z okna. A oni to přežili.',1,'Defenestrace 23. května 1618. Zní to jako výmluva, ale stalo se to.'],
['Kdo byl prvním československým prezidentem?','Tomáš Garrigue Masaryk. Garrigue má po manželce.',1,'Příjmení Charlotte Garrigue přijal za své. V 19. století! Vida, že to jde.'],
['Kdy dobyli Pařížané Bastilu?','14. července 1789',1,'Našli v ní jen sedm vězňů, ale na státní svátek to stačilo.'],
['Co zrušil Josef II. patentem z 1. listopadu 1781?','Nevolnictví. Ale robotovat museli lidi dál.',1,'Přesně. Robota skončila definitivně až v roce 1848.'],
['Kdy v Československu poprvé volily parlament i ženy?','V dubnu 1920.',1,'18. dubna 1920 do poslanecké sněmovny. O čtvrt století dřív než ve Francii.'],
['Co byla Charta 77?','Prohlášení, které chtělo po režimu, aby dodržoval lidská práva.',1,'Tak. Režim to totiž podepsal v Helsinkách a doufal, že si nikdo nevšimne.'],
['Kdo byl Jan Hus?','Vůdce husitů. Vymyslel vozovou hradbu.',0,'Husa upálili v roce 1415, husitské války začaly až po něm. Vozy patří k Žižkovi.'],
['Proč se Karlu IV. říká Otec vlasti?','Protože měl čtyři manželky a strašně moc dětí.',0,'Manželky sedí, důvod ne. Ten titul má za to, co udělal pro zemi.'],
['Kdy začala první světová válka?','1. září 1939',0,'To je ta druhá. První začala 28. července 1914. Pořadí napovídá.'],
['Vysvětli pojem renesance.','Když se zámek opraví z peněz Evropské unie.',0,'To je rekonstrukce. Renesance je návrat k antice a zájem o člověka.'],
['Jak skončil Napoleon Bonaparte?','Usekli mu hlavu a pak odjel na ostrov.',0,'Pořadí hodné zamyšlení. Zemřel 1821 na Svaté Heleně, hlavu měl na místě.'],
['Kde padl Jan Lucemburský?','Na Moravském poli',0,'Tam padl roku 1278 Přemysl Otakar II. Jan Lucemburský roku 1346 u Kresčaku.'],
['Co byla studená válka?','Válka, co se vedla v zimě. Hlavně u Stalingradu.',0,'Soupeření Východu a Západu po druhé světové. Šlo vést i v červenci.'],
['Kdo nastoupil na trůn po Marii Terezii?','Její manžel Josef II.',0,'Josef II. byl její syn. Manžel byl František Štěpán Lotrinský.'],
['Kdo byla Kleopatra?','Egyptská královna. Nechala postavit pyramidy v Gíze.',0,'Královna ano, pyramidy ne. Když se narodila, stály už víc než dva tisíce let.']
];
const CZ=[
['Doplň: Ženy šl_ k volbám.','Ženy šly k volbám.',1,'Ženy jsou rodu ženského, proto tvrdé y. A k volbám se prostě chodí.'],
['Doplň mě, nebo mně: Přijď ke ___ zítra.','Přijď ke mně zítra.',1,'Ke komu, čemu: třetí pád, tedy mně. Ve druhém a čtvrtém je mě.'],
['Kdo napsal Babičku?','Božena Němcová',1,'Vyšla v roce 1855. A ne, „viděli jsme film“ se nepočítá.'],
['Kdo napsal R.U.R.?','Karel Čapek. Slovo robot mu poradil brácha.',1,'Brácha Josef, ano. Hra o strojích, co přestaly poslouchat. Jako tiskárna ve sborovně.'],
['Podle kterého vzoru se skloňuje „kolega“?','předseda',1,'Bez kolegy jako bez předsedy. I když bez některých by to šlo.'],
['Jak se to píše: výjimka, nebo vyjímka?','výjimka',1,'Dlouhé ý, krátké i. Výjimka je i ten, kdo to napíše napoprvé.'],
['Kolik pádů má čeština?','Sedm',1,'Sedm. Propad na vysvědčení mezi ně nepatří.'],
['Vysvětli oxymóron a uveď příklad.','Spojení slov, co si odporují. Třeba ohlušující ticho.',1,'Výborně. Další příklad: dobrovolný domácí úkol.'],
['Doplň ú, nebo ů: _kol, d_m, st_l','úkol, dům, stůl',1,'Na začátku slova ú, uvnitř většinou kroužek. Trojúhelník má výjimku a ví o tom.'],
['Kdo napsal Kytici?','Karel Jaromír Erben',1,'Vyšla v roce 1853. Květinářství s ní nemá nic společného.'],
['Doplň: Novákov_ přijel_ na chatu.','Novákovi přijeli na chatu.',1,'Novákovi, celá rodina, tedy měkké i v obou slovech. Tráva na chatě počká.'],
['O čem je Máchův Máj?','O Svátku práce.',0,'O lásce, vině a smrti. Vilém čeká na popravu, ne na prvomájový průvod.'],
['Doplň a zdůvodni: Psi štěkal_.','Psi štěkaly. Protože pes je zvíře.',0,'Psi štěkali. Pes je rodu mužského životného. Zeptej se ho sám.'],
['Jak zní první osoba množného čísla od „kdyby“?','kdyby jsme',0,'Kdybychom! „Kdyby jsme“ neexistuje, i když ho slyšíš všude.'],
['Doplň s, nebo nic: Vezmi si svačinu ___ sebou.','Vezmi si svačinu sebou.',0,'Vzít něco s sebou. Bez předložky sebou můžeš leda praštit.'],
['Kdo napsal Osudy dobrého vojáka Švejka?','Josef Švejk. Je to jeho deník.',0,'Jaroslav Hašek. Švejk by se ale hlásil taky, a s radostí.'],
['Co je přísudek?','Menší soud, třeba okresní.',0,'Větný člen, který říká, co podmět dělá. Odvolat se proti němu nedá.'],
['Napiš čtyři vyjmenovaná slova po B.','být, bydlet, kobyla, bicykl',0,'Skoro! Bicykl je cizí slovo s měkkým i. Kobyla ho předjela.'],
['Co je synonymum?','Slovo opačného významu, třeba dobrý a zlý.',0,'To je antonymum. Synonyma znamenají totéž nebo skoro totéž.'],
['Urči pád: „Paní učitelko, já to neměl!“','Zoufalý případ.',0,'Pátý pád. I když s diagnózou se dá souhlasit.'],
['Vystupňuj přídavné jméno dobrý.','dobrý, dobřejší, nejdobřejší',0,'Dobrý, lepší, nejlepší. Tahle odpověď je zatím v prvním stupni.']
];
const PAR=[
['Kdy a k jaké příležitosti dokončili Eiffelovu věž?','1889, ke světové výstavě',1,'Měla stát jen dvacet let. Dočasná řešení vydrží nejdéle.'],
['Ve kterých oborech získala Marie Curie-Skłodowská Nobelovu cenu?','Ve fyzice a pak ještě v chemii.',1,'1903 a 1911. Dvě ceny ve dvou vědách. A pak že holky nejsou na fyziku.'],
['Kdo napsal knihu Druhé pohlaví?','Simone de Beauvoir',1,'Vyšla v roce 1949. Povinná četba, i když to osnovy ještě nevědí.'],
['Ve kterém muzeu visí Mona Lisa?','V Louvru',1,'Ano. Za sklem a za třemi sty zvednutými telefony.'],
['Čím se proslavila Coco Chanel?','Navrhovala módu, třeba malé černé šaty.',1,'Malé černé z roku 1926 platí dodnes. I u maturitní komise.'],
['Kdo byla Josephine Baker?','Tanečnice a zpěvačka. Za války pomáhala odboji.',1,'Od roku 2021 má místo v Panthéonu. Tajné zprávy vozila i v notách.'],
['Co sepsala v roce 1791 Olympe de Gouges?','Deklaraci práv ženy a občanky',1,'Protože v té slavné deklaraci z roku 1789 na ženy jaksi zapomněli.'],
['Kdy mohly Francouzky poprvé jít k volbám?','Až v roce 1945!',1,'Právo získaly 1944, volily v dubnu 1945. Vykřičník uznávám, ten je na místě.'],
['Kdo byla Bertha von Suttner?','Rodačka z Prahy, dostala Nobelovku za mír.',1,'V roce 1905, cenu míru jako první žena. Napsala román Odzbrojte!'],
['Kdo byla první žena ve vesmíru?','Valentina Těreškovová',1,'V červnu 1963. Letěla sama a Zemi obkroužila osmačtyřicetkrát.'],
['Kolik zlatých olympijských medailí získala Věra Čáslavská?','Sedm',1,'Tři z Tokia 1964, čtyři z Mexika 1968. A k tomu páteř z oceli.'],
['Která řeka protéká Paříží?','Seina',1,'Správně. Příště přidáme těžší. Třeba kde leží Paříž.'],
['Kdo postavil Eiffelovu věž?','Pan Eiffel. Sám. Trvalo mu to sto let.',0,'Stavěly ji stovky lidí a hotová byla zhruba za dva roky.'],
['Kdo byla Johanka z Arku?','Manželka Noema.',0,'Noe měl archu, Johanka armádu. Roku 1429 pomohla osvobodit Orléans.'],
['Jak zemřela Marie Antoinetta?','Popravili ji na elektrickém křesle.',0,'Gilotinou, 16. října 1793. Na elektřinu by si musela sto let počkat.'],
['Kdo napsal román Chrám Matky Boží v Paříži?','Quasimodo. Psal po práci na věži.',0,'Victor Hugo, 1831. Quasimodo měl plné ruce zvonů.'],
['Co je Moulin Rouge?','Značka rtěnky.',0,'Pařížský kabaret z roku 1889. V překladu Červený mlýn.'],
['Kdo dal postavit Vítězný oblouk v Paříži?','Ludvík XIV.',0,'Napoleon, v roce 1806. Ludvík byl tou dobou přes devadesát let po smrti.'],
['Kdo byla Edith Piaf?','Malířka. Nejradši malovala růžovou.',0,'Zpěvačka. La vie en rose znamená Život v růžovém, ne odstín barvy na zeď.'],
['Kdo byl George Sand?','Francouzský spisovatel. Měl románek s Chopinem.',0,'Byla to spisovatelka! Aurore Dupin si vzala mužský pseudonym.'],
['Kdo objevil radium?','Pierre Curie. Manželka mu nosila svačiny.',0,'Objevili ho spolu, Marie a Pierre. A Marie pak dostala ještě druhou Nobelovku.'],
['Kdo byla Frida Kahlo?','Ta tmavovlasá zpěvačka z ABBY.',0,'To je jiná Frida. Kahlo byla mexická malířka.'],
['Kdo byly sufražetky?','Francouzské palačinky s pomerančem.',0,'To jsou crêpes Suzette. Sufražetky bojovaly za volební právo žen.']
];
const POOLS=[HIST,CZ,PAR],NAMES=['Kuba','Terka','Matěj','Adéla','Vojta','Bára','Štěpán','Eliška','Filip','Klárka','Honza','Míša','Tonda','Sára','Lukáš','Anička'],CLS=['1. A','2. B','3. C','2. A'];
const INK=['#1f3fa8','#24316b','#5a2f9a','#1c5c9c','#2b2b38'],HAND='"Noteworthy","Bradley Hand","Segoe Print","Comic Sans MS","Dancing Script",cursive',SANS='"Avenir Next","Segoe UI",Roboto,sans-serif',SERIF='Georgia,"Times New Roman",serif';
const PRAISE=['Přesně tak.','Oko jako rys.','Tohle pero ví.','Bez milosti a správně.','Na to máš cit.','Sedí.'],OOPS_OK='Přehmat: tohle bylo dobře.',OOPS_NO='Přehmat: tohle bylo špatně.';

/* ---------- kreslení: c = aktuální plátno (hlavní, nebo mezipaměť) ---------- */
let c=ctx;const TAU=Math.PI*2;
const lerp=(a,b,t)=>a+(b-a)*t,eo=t=>1-Math.pow(1-clamp(t,0,1),3),back=t=>{t=clamp(t,0,1)-1;return 1+2.7*t*t*t+1.7*t*t},damp=(a,b,k,dt)=>lerp(a,b,1-Math.exp(-k*dt));
const rng=s=>()=>{s=(s*16807)%2147483647;return s/2147483647};
function P(fill,stroke,lw,pts,close=true){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));if(close)c.closePath();fs(fill,stroke,lw)}
function fs(fill,stroke,lw=2){if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.lineCap=c.lineJoin='round';c.stroke()}}
function E(x,y,rx,ry,fill,stroke,lw,rot=0){c.beginPath();c.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot,0,TAU);fs(fill,stroke,lw)}
function R(x,y,w,h,r,fill,stroke,lw){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();fs(fill,stroke,lw)}
function LN(x,y,u,v,col,lw){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);fs(0,col,lw)}
function Q(col,lw,a,b,...q){c.beginPath();c.moveTo(a,b);for(let i=0;i<q.length;i+=4)c.quadraticCurveTo(q[i],q[i+1],q[i+2],q[i+3]);fs(0,col,lw)}
function LG(x,y,u,v,...s){const g=c.createLinearGradient(x,y,u,v);s.forEach((q,i)=>g.addColorStop(i/(s.length-1),q));return g}
function RG(x,y,r,...s){const g=c.createRadialGradient(x,y,0,x,y,r);s.forEach((q,i)=>g.addColorStop(i/(s.length-1),q));return g}
function T(s,x,y,font,col,al='center'){c.font=font;c.textAlign=al;c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y)}
const nb=s=>s.replace(/(^|[\s„(])([kvszouaiKVSZOUAI]) /g,'$1$2\u00a0').replace(/(\d\.) (?=[a-zá-ž\d])/g,'$1\u00a0');
function lines(s,font,mw){s=nb(s);c.font=font;const L=[];let l='';for(const q of s.split(' ')){const n=l?l+' '+q:q;if(c.measureText(n).width>mw&&l){L.push(l);l=q}else l=n}L.push(l);return L}
/* mezipaměť vrstev: nakreslí se jednou, pak se jen kopíruje */
let cache={},cacheK=0;
function layer(name,w,h,fn,kmax=3){if(cacheK!==cv._k){cache={};cacheK=cv._k}let l=cache[name];if(!l){const k=Math.min(kmax,cv._k||2),e=document.createElement('canvas');e.width=Math.ceil(w*k);e.height=Math.ceil(h*k);const o=c;c=e.getContext('2d');c.scale(k,k);try{fn()}finally{c=o}l=cache[name]={e,w,h}}return l}
const put=(l,x,y,w=l.w,h=l.h)=>c.drawImage(l.e,x,y,w,h);

/* ---------- obloha a město ---------- */
const SKY=[['#5f8fc9','#a9cbe4','#fde3c4'],['#3f74bd','#8dbbe0','#ffe9b8'],['#3a3778','#b0608f','#ffb576']];
const FAR=['#93a9c6','#86a4c4','#7d5488'];
function paintSky(lv){const s=SKY[lv];c.fillStyle=LG(0,0,0,300,...s);c.fillRect(0,0,400,330);
  const sx=[318,82,300][lv],sy=[205,88,214][lv];c.fillStyle=RG(sx,sy,150,'#fff6d8cc','#ffeebb44','#ffeebb00');c.fillRect(0,0,400,330);E(sx,sy,lv==2?23:16,lv==2?23:16,lv==2?'#ffe2a0':'#fffbe8');
  if(lv==2){const r=rng(9);for(let i=0;i<40;i++)E(r()*400,r()*120,r()*.9+.3,r()*.9+.3,'#ffffffaa')}
  c.globalAlpha=.35;for(let i=0;i<5;i++)E([60,190,330,120,280][i],[60,110,48,170,150][i],[70,90,60,60,80][i],[3,4,3,2,3][i],'#fff');c.globalAlpha=1}
function paintFar(lv){const f=FAR[lv],r=rng(77+lv);/* kopec se Sacré-Coeur */
  c.beginPath();c.moveTo(-10,90);c.quadraticCurveTo(70,22,175,78);c.lineTo(400,86);c.lineTo(400,200);c.lineTo(-10,200);fs(LG(0,20,0,140,f,SKY[lv][2]));
  const w=lv==2?'#c98ba0':'#dfe7ee',dm=(x,y,rx,ry)=>{c.beginPath();c.moveTo(x-rx,y);c.bezierCurveTo(x-rx,y-ry*.9,x-rx*.3,y-ry,x,y-ry*1.3);c.bezierCurveTo(x+rx*.3,y-ry,x+rx,y-ry*.9,x+rx,y);fs(w)};
  R(46,34,48,20,1,w);dm(70,30,10,17);R(60,29,20,8,1,w);dm(52,34,5,9);dm(88,34,5,9);R(98,18,6,34,1,w);dm(101,18,3.5,7);
  for(let i=0;i<5;i++)R(50+i*9,42,4,12,2,f);
  /* Invalidovna */R(318,58,34,30,1,f);R(325,48,20,12,1,f);c.beginPath();c.ellipse(335,48,11,15,0,Math.PI,TAU);fs('#d9b45f');LN(335,34,335,22,'#d9b45f',2);
  for(let x=-5;x<400;){const q=9+r()*16,h=8+r()*20;c.globalAlpha=.8;R(x,88-h,q,h+40,1,f);c.globalAlpha=1;if(r()<.5)R(x+3,84-h,2.5,5,0,f);x+=q}
  c.fillStyle=LG(0,70,0,130,SKY[lv][2]+'00',SKY[lv][2]+'cc');c.fillRect(0,60,400,140)}
function paintRoofs(lv){const r=rng(31+lv*7),wall=[['#f1e2c8','#dfc9a6'],['#f8e8c6','#e6cd9f'],['#a9788c','#7e5474']][lv],roof=[['#7f94ab','#5b6f88'],['#7e96b0','#58708c'],['#574a7c','#3c3260']][lv],win=lv==2?'#ffd98a':'#7b93ab';
  for(let x=-14;x<410;){const w=52+r()*34,h=60+r()*26,y=130-h;
    c.fillStyle=LG(x,0,x+w,0,wall[0],wall[1]);c.fillRect(x,y,w,h+60);
    P(LG(0,y-26,0,y,roof[0],roof[1]),0,0,[[x-1,y],[x+7,y-24],[x+w-7,y-24],[x+w+1,y]]);R(x-2,y-2,w+4,4,1,wall[1]);
    R(x+6,y-27,w-12,4.5,2,'#fff');/* sníh */
    const cx=x+12+r()*(w-30);R(cx,y-40,14,16,1,wall[1]);for(let k=0;k<3;k++)R(cx+1+k*4.4,y-45,3,6,1,'#c96f45');R(cx-1,y-42,16,3,1.5,'#fff');
    const n=Math.floor(w/15),g=w/n;for(let i=0;i<n;i++){const u=x+g*(i+.5);/* vikýř */R(u-4,y-17,8,13,2,wall[0]);R(u-2.5,y-14,5,9,1,r()<.5||lv<2?win:'#3a2f58');
      for(let j=0;j<4;j++){const v=y+9+j*21,lit=lv==2?r()<.55:0;R(u-3.6,v,7.2,13,1,lv==2?(lit?win:'#4b3a62'):win);LN(u,v,u,v+13,wall[0],.8);LN(u-5.5,v+13,u+5.5,v+13,lv==2?'#2f2548':'#54606f',1.6);if(j%2==0)for(let q=-5;q<=5;q+=2.5)LN(u+q,v+9,u+q,v+13,lv==2?'#2f2548':'#54606f',.7)}}
    x+=w}}
function paintCloud(){for(const[a,b,q]of[[40,34,20],[66,24,24],[94,32,21],[118,38,14],[22,40,12]])E(a,b,q,q*.75,'#ffffff');c.globalCompositeOperation='source-atop';c.fillStyle=LG(0,10,0,54,'#ffffff','#ffffff','#d7dff0');c.fillRect(0,0,140,60)}

/* ---------- věž: výška 0 až 1000, vrstva 400x1120 ---------- */
const TY=1080,hw=h=>190*Math.exp(-h/420)-5,lw_=h=>58*Math.exp(-h/800),iw=h=>Math.max(0,hw(h)-lw_(h)),FL=[0,260,500,900];
const stepH=p=>{p=clamp(p,0,24);const l=Math.min(2,Math.floor(p/8));return lerp(FL[l]+(l?2:0),FL[l+1]+2,(p-l*8)/8)};
function paintTower(){const y=h=>TY-h,D='#4b3527',M='#7a5a41',Lt='#b58a62';
  /* park */E(200,TY+16,260,24,'#7fa07b');E(200,TY+12,250,15,'#eef4f2');
  for(const[x,s]of[[14,1.1],[44,.8],[362,.85],[390,1.15],[118,.55],[284,.55]]){R(x-2*s,TY-20*s,4*s,26*s,1,'#5a4334');for(let i=0;i<3;i++){P(i%2?'#3f6b55':'#365f4c',0,0,[[x-(20-i*4)*s,TY-(12+i*15)*s],[x+(20-i*4)*s,TY-(12+i*15)*s],[x,TY-(42+i*15)*s]]);Q('#fff',3*s,x-(18-i*4)*s,TY-(13+i*15)*s,x,TY-(20+i*15)*s,x+(17-i*4)*s,TY-(13+i*15)*s)}}
  /* střední schodiště */
  c.globalAlpha=.9;LN(193,y(0),193,y(900),D,2.4);LN(207,y(0),207,y(900),D,2.4);for(let h=4;h<900;h+=9)LN(193,y(h),207,y(h+4),M,1.4);c.globalAlpha=1;
  /* oblouk */
  for(const[rx,ry,w,col]of[[104,176,9,D],[104,176,5,M],[92,162,3,D]]){c.beginPath();c.ellipse(200,y(28),rx,ry,0,Math.PI*1.03,Math.PI*1.97);fs(0,col,w)}
  for(let a=1.05;a<1.96;a+=.028){const q=a*Math.PI;LN(200+Math.cos(q)*92,y(28)+Math.sin(q)*162,200+Math.cos(q+.03)*104,y(28)+Math.sin(q+.03)*176,Lt,1)}
  /* nohy s příhradovinou */
  let h=8;while(h<900){const st=clamp(lw_(h)*.55,11,30),n=Math.min(900,h+st);for(const s of[-1,1]){const X=(v,t)=>200+s*lerp(iw(v),hw(v),t),a=[X(h,0),y(h)],b=[X(h,1),y(h)],d=[X(n,1),y(n)],e=[X(n,0),y(n)],m=h<800?.5:0;
      P(s<0?'#8a674aa6':'#5b4130b8',0,0,[a,b,d,e]);
      const col=s<0?Lt:M;const m0=[X(h,.5),y(h)],m1=[X(n,.5),y(n)];
      if(h<520){LN(...a,...m1,col,1.4);LN(...m0,...e,col,1.4);LN(...m0,...d,col,1.4);LN(...b,...m1,col,1.4);LN(...m0,...m1,D,1.6)}else{LN(...a,...d,col,1.2);LN(...b,...e,col,1.2)}
      LN(...a,...b,D,1.8);LN(...a,...e,D,h<500?3:2);LN(...b,...d,D,h<500?3.4:2.4);LN(b[0]-s*1.2,b[1],d[0]-s*1.2,d[1],s<0?'#d9ae82':'#94704f',1)}
    h=n}
  for(const s of[-1,1]){const x=200+s*(iw(0)+hw(0))/2;P(LG(0,y(18),0,y(-8),'#e8dcc8','#b7a68d'),'#8d7d68',1,[[x-33,y(-8)],[x-29,y(18)],[x+29,y(18)],[x+33,y(-8)]]);R(x-31,y(20),62,4,2,'#fff')}
  /* plošiny */
  const deck=(h,ov,th)=>{const w=hw(h)+ov;R(200-w,y(h),2*w,th,2,LG(0,y(h),0,y(h)+th,'#a67f5a','#5d4331'),D,1);const n=Math.round(w/6.5);for(let i=0;i<n;i++){const x=200-w+4+(2*w-8)*(i+.5)/n;c.beginPath();c.arc(x,y(h)+th-1,(w-4)/n*.72,Math.PI,TAU);fs('#3b291ecc','#c89c70',.8)}
    LN(200-w-3,y(h),200+w+3,y(h),'#d9ae82',3);LN(200-w,y(h+13),200+w,y(h+13),D,1.8);for(let i=0;i<=n*2;i++)LN(200-w+2*w*i/(n*2),y(h),200-w+2*w*i/(n*2),y(h+13),D,1);c.globalAlpha=.95;R(200-w-3,y(h+15),2*w+6,3,1.5,'#fff');c.globalAlpha=1};
  deck(260,14,24);deck(500,12,17);deck(900,24,14);
  /* vrchol */R(184,y(936),32,24,3,LG(184,0,216,0,'#b58a62','#5d4331'),D,1.2);for(let i=0;i<4;i++)R(187+i*7,y(931),5,11,1,'#ffe3a0');R(189,y(953),22,18,4,M,D,1);c.beginPath();c.ellipse(200,y(953),12,11,0,Math.PI,TAU);fs(Lt,D,1);R(190,y(966),20,3,1.5,'#fff');P(D,0,0,[[196,y(962)],[204,y(962)],[200.7,y(1025)],[199.3,y(1025)]]);LN(195,y(985),205,y(985),D,1.4);LN(197,y(1002),203,y(1002),D,1.2);
  P('#2a4b9b',0,0,[[201,y(1026)],[207,y(1024)],[207,y(1012)],[201,y(1014)]]);P('#fff',0,0,[[207,y(1024)],[213,y(1026)],[213,y(1014)],[207,y(1012)]]);P('#d8343a',0,0,[[213,y(1026)],[219,y(1023)],[219,y(1011)],[213,y(1014)]]);
  /* schody pro kočku a psa */
  for(let i=1;i<24;i++)if(i%8){const v=y(stepH(i));P('#0003',0,0,[[150,v+7],[250,v+7],[242,v+12],[158,v+12]]);R(147,v,106,6.5,3,LG(0,v,0,v+7,'#e4b981','#96673f'),D,1);R(150,v-1.5,100,3,1.5,'#ffffffdd');LN(164,v+7,193,v+17,D,2);LN(236,v+7,207,v+17,D,2)}
}
/* ---------- stůl v kavárně ---------- */
function paintDesk(){c.fillStyle='#0004';c.fillRect(0,0,400,8);c.fillStyle=LG(0,6,0,350,'#a06a41','#7d4c2e','#54301f');c.fillRect(0,7,400,350);const r=rng(5);
  for(let i=0;i<6;i++)LN(0,20+i*62,400,20+i*62,'#3d2215aa',1.6);
  for(let i=0;i<70;i++){const x=r()*400,y=14+r()*335,w=30+r()*90;c.globalAlpha=.10+r()*.14;Q(r()<.5?'#2f190e':'#e2a878',1+r(),x,y,x+w/2,y+r()*6-3,x+w,y)}c.globalAlpha=1;
  c.fillStyle='#d99a66';c.fillRect(0,7,400,3);c.fillStyle='#3d2215';c.fillRect(0,10,400,1.4);
  c.fillStyle=RG(200,130,290,'#ffdf9e44','#ffdf9e11','#00000055');c.fillRect(0,8,400,350)}
function paintMug(){E(34,58,33,8,'#0004');E(33,53,31,8,'#f7efe2','#d8c8ae',1.2);E(33,52,20,4.5,'#e7dac4');
  c.beginPath();c.ellipse(52,33,9,9,0,0,TAU);fs(0,'#f4ebdc',4.5);c.beginPath();c.moveTo(13,17);c.lineTo(52,17);c.quadraticCurveTo(52,51,33,52);c.quadraticCurveTo(13,51,13,17);fs(LG(13,0,52,0,'#ffffff','#fbf3e4','#d9c9ae'));E(32.5,17,19.5,5.5,'#fffaf0','#d8c8ae',1);E(32.5,17.6,16.5,4,'#6d432a');E(30,17.3,9,2,'#a87450');
  c.fillStyle='#c8323c';c.beginPath();c.moveTo(31,42);c.bezierCurveTo(18,33,25,25,31,31);c.bezierCurveTo(37,25,44,33,31,42);c.fill()}
function paintCup(){E(26,72,22,6,'#0004');for(const[x,a,col]of[[16,-.22,'#d8343a'],[24,-.04,'#d8343a'],[32,.12,'#2f5fb0'],[37,.26,'#d8343a']]){c.save();c.translate(x,40);c.rotate(a);R(-3,-38,6,46,2,LG(-3,0,3,0,col,'#fff8',col));R(-3.4,-39,6.8,8,2,'#3a2430');R(2,-37,1.8,14,.8,'#f2d9a0');c.restore()}
  P(LG(6,0,46,0,'#47609b','#6d88c4','#2f447a'),0,0,[[6,36],[46,36],[42,72],[10,72]]);E(26,36,20,4.5,0,'#90a8dd',2);E(26,72,16,3.5,'#2f447a');T('PARIS',26,54,'700 9px '+SERIF,'#fff3d6')}

/* ---------- zvířata: nohy v bodě [0,0], výška asi 50 ---------- */
const OUT='#3a2622';
function cat(x,y,s,o={}){const t=o.t||0,b=Math.sin(t*2.6)*.8,sad=o.sad||0,hp=o.hop||0,bk=o.back;c.save();c.translate(x,y);c.scale(s,s);if(!o.air)E(0,1,17,3.5,'#0003');c.scale(1-hp*.12,1+hp*.16);
  const fur=o.dark?'#4d3550':'#f0a24e',fd=o.dark?'#372540':'#cf7930',wh=o.dark?'#6b4a63':'#fff4e2',tw=Math.sin(t*2.2)*7;
  Q(OUT,9.5,12,-6,27,-4,25,-18,24+tw*.2,-28,20+tw,-34);Q(fur,6.8,12,-6,27,-4,25,-18,24+tw*.2,-28,20+tw,-34);
  c.beginPath();c.moveTo(-13,0);c.bezierCurveTo(-18,-14,-10,-26-b,0,-27-b);c.bezierCurveTo(10,-26-b,18,-14,13,0);c.closePath();fs(bk?fur:LG(-14,0,14,0,fur,fur,fd),OUT,1.7);
  if(bk){for(let i=0;i<3;i++)Q(fd,2.2,-6+i,-20+i*6,0,-17+i*6,6-i,-20+i*6)}else{E(0,-9,7,9.5,wh);E(-6,-1,5,3.2,wh,OUT,1.3);E(6,-1,5,3.2,wh,OUT,1.3)}
  c.translate(0,-33-b+sad*3);c.rotate((o.tilt||0)+Math.sin(t*1.3)*.04);
  for(const q of[-1,1]){const er=sad*5;P(fur,OUT,1.6,[[q*13,-3],[q*(13+er*.7),-18+er],[q*3,-11]]);if(!bk)P('#ffb9a8',0,0,[[q*11,-6],[q*(11.5+er*.6),-14+er],[q*6,-10]])}
  E(0,0,15,12.5,fur,OUT,1.7);
  if(bk){Q(fd,2,-3,-11,-2.5,-7,-3,-4);Q(fd,2,3,-11,2.5,-7,3,-4)}else{
    E(0,5,8,5.5,wh);for(const q of[-4,0,4])LN(q,-11.4+Math.abs(q)*.2,q*.8,-7,fd,1.9);for(const q of[-1,1]){LN(q*14,-1,q*10.5,-.5,fd,1.7);LN(q*14,3,q*11,2.6,fd,1.7)}
    const bl=o.sleep||(t%3.7)<.13;for(const q of[-1,1]){if(o.happy)Q(OUT,1.8,q*6-3,0,q*6,-4.5,q*6+3,0);else if(bl)Q(OUT,1.8,q*6-3,-1,q*6,1.6,q*6+3,-1);else{E(q*6,-1,3.4,3.9,'#fff',OUT,.9);E(q*6+(o.look||0),-.6,2,3.1,'#2f7d55');E(q*6+(o.look||0),-.6,1.1,2.6,'#15100f');E(q*6+(o.look||0)+.8,-2,.8,.8,'#fff')}}
    P('#e8717a',0,0,[[-1.8,2.6],[1.8,2.6],[0,4.6]]);if(o.happy){c.beginPath();c.arc(0,5,2.8,0,Math.PI);c.closePath();fs('#a33541')}else Q(OUT,1.1,-3.2,sad?7.4:5.8,-1.4,sad?5.6:7.4,0,4.8,1.4,sad?5.6:7.4,3.2,sad?7.4:5.8);
    for(const q of[-1,1])for(const k of[0,1])LN(q*9,4+k*2,q*18,2.5+k*4,'#fff9',.8)}
  /* baret */c.save();c.translate(2,-11.5);c.rotate(.16);E(0,0,11.5,4.6,'#c8323c',OUT,1.4);E(-3,-1.6,5,1.4,'#ee7079');LN(1,-4,2,-7.5,OUT,2);c.restore();c.restore()}
function dog(x,y,s,o={}){const t=o.t||0,b=Math.sin(t*3+1)*.8,sad=o.sad||0,hp=o.hop||0,bk=o.back;c.save();c.translate(x,y);c.scale(s,s);if(!o.air)E(0,1,19,3.8,'#0003');c.scale(1-hp*.12,1+hp*.16);
  const fur=o.dark?'#5b4152':'#fbf0dd',br=o.dark?'#39263a':'#9a623a',bd=o.dark?'#2b1c30':'#77461f',wg=Math.sin(t*(sad?3:13))*(sad?2:8);
  Q(OUT,8.5,-12,-6,-24,-8,-25+wg*.5,-22+sad*14);Q(br,5.8,-12,-6,-24,-8,-25+wg*.5,-22+sad*14);
  c.beginPath();c.moveTo(-14,0);c.bezierCurveTo(-19,-15,-11,-28-b,0,-28-b);c.bezierCurveTo(11,-28-b,19,-15,14,0);c.closePath();fs(bk?br:LG(-14,0,14,0,fur,fur,'#e2cfb2'),OUT,1.7);
  if(bk)E(0,-7,8,7,bd);else{E(9,-13,5.5,8,br,0,0,.25);E(-6.5,-1,5.5,3.4,fur,OUT,1.3);E(6.5,-1,5.5,3.4,fur,OUT,1.3)}
  /* šála */Q(OUT,9,-9,-24-b,0,-18.5-b,9,-24-b);Q('#3d64b8',6.4,-9,-24-b,0,-18.5-b,9,-24-b);if(!bk){P('#3d64b8',OUT,1.2,[[4,-21-b],[10,-21-b],[12+Math.sin(t*4),-8],[6+Math.sin(t*4),-8]]);LN(5.5,-12,11.4,-12,'#fff',1.8)}
  c.translate(0,-36-b+sad*3);c.rotate((o.tilt||0)-Math.sin(t*1.1)*.05);
  E(0,0,14.5,13,bk?br:fur,OUT,1.7);if(!bk){c.save();c.beginPath();c.ellipse(0,0,13.7,12.2,0,0,TAU);c.clip();E(8.5,-4,8.5,10,br);c.restore()}
  const fl=hp*9;for(const q of[-1,1]){c.beginPath();c.moveTo(q*9,-10);c.bezierCurveTo(q*(21+fl*.6),-13-fl,q*(23+fl*.4),2-fl+sad*3,q*(17+fl*.5),9-fl*1.3+sad*3);c.bezierCurveTo(q*13,9-fl,q*12,-1,q*9,-10);fs(q<0?bd:br,OUT,1.6)}
  if(!bk){const bl=(t%4.3)<.13;for(const q of[-1,1]){if(o.happy)Q(OUT,2,q*5.5-3,-2,q*5.5,-6.5,q*5.5+3,-2);else if(bl)Q(OUT,1.8,q*5.5-2.6,-3,q*5.5,-1,q*5.5+2.6,-3);else{E(q*5.5+(o.look||0)*.6,-3,2.5,3,'#241612');E(q*5.5+(o.look||0)*.6+.8,-4.2,.9,.9,'#fff')}if(sad)LN(q*8.6,-8.5,q*3.6,-10,OUT,1.4)}
    if(o.happy||(!sad&&(t%6)<3.4)){c.beginPath();c.moveTo(-2.8,7.5);c.quadraticCurveTo(-3,14.5+b*.5,0,14.8+b*.5);c.quadraticCurveTo(3,14.5+b*.5,2.8,7.5);fs('#f0808c',OUT,1)}
    E(0,5.2,7.4,5,'#fffaf0',OUT,1.1);E(0,2.6,3.6,2.6,'#2a1a18');E(-1,1.8,1,.6,'#fff9');Q(OUT,1.2,-3.6,7,-1.6,sad?5.6:8.6,0,6.4,1.6,sad?5.6:8.6,3.6,7)}
  c.restore()}
function loaf(x,y,s,t,w){/* kočka rozvalená na písemce; w = probuzená */c.save();c.translate(x,y);c.scale(s,s);const b=Math.sin(t*2)*1.6,tw=Math.sin(t*2.4)*8;
  E(6,37,96,10,'#0003');Q(OUT,17,78,22,120,30,112,2+tw*.3,108,-16,122+tw*.5,-26+tw);Q('#f0a24e',13,78,22,120,30,112,2+tw*.3,108,-16,122+tw*.5,-26+tw);Q('#cf7930',12,113,-5+tw*.3,112,-9+tw*.3,113,-13+tw*.4);
  c.beginPath();c.moveTo(-70,34);c.bezierCurveTo(-84,-14-b,-30,-32-b,14,-31-b);c.bezierCurveTo(70,-31-b,100,0,88,34);c.quadraticCurveTo(10,44,-70,34);fs(LG(0,-30,0,38,'#ffbd6e','#ee9c46','#d17c33'),OUT,2.6);
  for(let i=0;i<5;i++)Q('#cf7930',6,-10+i*20,-29-b+Math.abs(i-1)*2,-4+i*20,-18-b,-8+i*20,-8-b);
  Q('#c9762f',2.4,38,32,42,8,68,12);E(-34,34,19,8,'#fff4e2',OUT,2.2);LN(-44,34,-44,38,OUT,1.4);LN(-38,35,-38,39,OUT,1.4);E(56,34,20,8,'#fff4e2',OUT,2.2);
  c.translate(-58,4);c.rotate(w?-.05:.1);for(const q of[-1,1]){P('#f0a24e',OUT,2.4,[[q*25,-8],[q*26,-37],[q*6,-24]]);P('#ffb9a8',0,0,[[q*21,-14],[q*22,-29],[q*11,-22]])}
  E(0,0,31,26,LG(0,-26,0,26,'#ffb761','#ec9843'),OUT,2.6);E(0,11,17,11,'#fff4e2');for(const q of[-8,0,8])LN(q,-24+Math.abs(q)*.2,q*.8,-14,'#cf7930',4);
  for(const q of[-1,1]){if(w){E(q*12,-2,6.8,7.6,'#fff',OUT,1.6);E(q*12,-1,4,6,'#2f7d55');E(q*12,-1,2,5,'#15100f');E(q*12+1.6,-4,1.6,1.6,'#fff')}else Q(OUT,2.8,q*12-6,-2,q*12,4,q*12+6,-2);for(const k of[0,1])LN(q*18,9+k*4,q*38,6+k*8,'#fff',1.3)}
  P('#e8717a',0,0,[[-3.6,5.6],[3.6,5.6],[0,9.6]]);Q(OUT,1.8,-6.5,12.5,-3,16,0,10,3,16,6.5,12.5);c.restore()}
function ball(x,y,s,seed,sq){const r=rng(seed),p=[];c.save();c.translate(x,y);c.scale(s*(1+sq*.2),s*(1-sq*.2));E(0,48,50,9,'#0004');for(let i=0;i<14;i++){const a=i/14*TAU,q=46+r()*12;p.push([Math.cos(a)*q,Math.sin(a)*q*.92])}
  P(LG(-40,-50,40,50,'#ffffff','#e9edf4','#b4bccb'),'#7f8798',1.8,p);const m=[];for(let i=0;i<5;i++)m.push([(r()-.5)*46,(r()-.5)*46]);
  for(let i=0;i<14;i++){const q=m[i%5];P(['#ffffff99','#9aa5ba44','#c6cfde66','#8793ab33'][i%4],0,0,[p[i],p[(i+1)%14],q]);LN(p[i][0],p[i][1],q[0],q[1],'#8a94a877',1)}
  for(let i=0;i<4;i++)Q('#1f3fa888',2,-24+r()*10,-22+i*13,-6,-28+i*13+r()*8,14+r()*12,-20+i*13);c.restore()}

/* ---------- písemka ---------- */
const CW=360,CH=204,CX=200,CY=396;
function paintCard(q){const r=rng(q.seed),o=6;c.translate(o,o);
  c.shadowColor='#0007';c.shadowBlur=12;c.shadowOffsetY=5;R(0,0,CW,CH,5,'#fdfcf5');c.shadowColor='transparent';
  c.save();R(0,0,CW,CH,5);c.clip();c.fillStyle=LG(0,0,CW,CH,'#fffefa','#f6f3e6');c.fillRect(0,0,CW,CH);
  c.beginPath();for(let x=12.5;x<CW;x+=13){c.moveTo(x,0);c.lineTo(x,CH)}for(let y=9;y<CH;y+=13){c.moveTo(0,y);c.lineTo(CW,y)}c.strokeStyle='#8fb3d855';c.lineWidth=.9;c.stroke();LN(32,0,32,CH,'#e0626a99',1.4);
  for(const y of[34,102,170]){E(14,y,5.2,5.2,'#6b432c');c.beginPath();c.arc(14,y,5.2,3.4,6);fs(0,'#0005',1.4)}
  if(r()<.4){c.globalAlpha=.16;c.beginPath();c.arc(300+r()*30,150+r()*30,27,0,TAU);fs(0,'#7a4a22',5);c.globalAlpha=1}
  /* čmáranice */const dx=326,dy=170,k=Math.floor(r()*5);c.save();c.translate(dx,dy);c.rotate((r()-.5)*.5);c.globalAlpha=.55;const I=q.ink;
  if(k==0){c.beginPath();c.moveTo(0,11);c.bezierCurveTo(-20,-3,-8,-14,0,-4);c.bezierCurveTo(8,-14,20,-3,0,11);fs(0,I,1.7)}
  else if(k==1){P(0,I,1.6,[[-10,-4],[4,-4],[4,10],[-10,10]]);P(0,I,1.6,[[-10,-4],[-3,-11],[11,-11],[4,-4]]);LN(11,-11,11,3,I,1.6);LN(11,3,4,10,I,1.6)}
  else if(k==2){const p=[];for(let i=0;i<5;i++){const a=i*TAU*2/5-TAU/4;p.push([Math.cos(a)*13,Math.sin(a)*13])}P(0,I,1.6,p)}
  else if(k==3){E(0,-8,5,5,0,I,1.6);LN(0,-3,0,7,I,1.6);LN(-8,0,8,-3,I,1.6);LN(0,7,-6,15,I,1.6);LN(0,7,6,15,I,1.6)}
  else{E(0,0,11,11,0,I,1.6);E(-4,-3,1,1,I);E(4,-3,1,1,I);Q(I,1.6,-5,6,0,1.5,5,6)}c.restore();
  c.restore();
  /* zadání */const f='700 16px '+SANS,L=lines(q.q,f,CW-66),ph=L.length*20+13;c.save();c.translate(CW/2+12,8+ph/2);c.rotate((r()-.5)*.012);R(-(CW-40)/2+1,-ph/2+2,CW-40,ph,3,'#0002');R(-(CW-40)/2,-ph/2,CW-40,ph,3,'#ffffff','#d5d2c4',1);L.forEach((s,i)=>T(s,-(CW-40)/2+12,-ph/2+17+i*20,f,'#241d2b','left'));c.restore();
  /* odpověď rukou */let fz=23+r()*2,A;do{fz-=1;A=lines(q.a,`600 ${fz}px ${HAND}`,CW-58)}while(A.length>(L.length>1?3:4)||A.length*27>CH-ph-46&&fz>18);
  const sl=(r()-.5)*.02,y0=ph+31;A.forEach((s,i)=>{let x=44+r()*5;for(const w of s.split(' ')){c.save();c.translate(x,y0+i*27+(r()-.5)*3);c.rotate(sl+(r()-.5)*.035);T(w,0,0,`600 ${fz}px ${HAND}`,q.ink,'left');const m=c.measureText(w+' ').width;c.restore();x+=m}});
  T(`${q.name}, ${q.cls}`,44,CH-14,`600 14px ${HAND}`,'#6b6a78','left')}
function pen(x,y,s,rot){c.save();c.translate(x,y);c.rotate(rot);c.scale(s,s);P('#f0d9a8',OUT,1,[[0,0],[-5,-13],[5,-13]]);P('#d8343a',0,0,[[0,0],[-1.8,-4.6],[1.8,-4.6]]);R(-6,-82,12,70,3,LG(-6,0,6,0,'#a81f28','#f4646b','#c2262f'),OUT,1.2);R(-6.6,-90,13.2,22,4,'#3a2430',OUT,1);R(4,-86,3.4,30,1.6,'#f2d9a0');c.restore()}
function markPath(v,u){c.beginPath();if(v){const a=clamp(u/.35,0,1),b=clamp((u-.35)/.65,0,1);c.moveTo(-26,2);c.lineTo(lerp(-26,-8,a),lerp(2,24,a));let e=[lerp(-26,-8,a),lerp(2,24,a)];if(b){e=[lerp(-8,34,b),lerp(24,-32,b)];c.lineTo(...e)}return e}
  const a=clamp(u/.45,0,1),b=clamp((u-.5)/.5,0,1);let e=[lerp(-24,24,a),lerp(-24,24,a)];c.moveTo(-24,-24);c.lineTo(...e);if(u>.5){e=[lerp(24,-24,b),lerp(-24,24,b)];c.moveTo(24,-24);c.lineTo(...e)}return e}

/* ---------- závěrečný výhled ---------- */
const riverX=y=>{const t=(y-272)/300;return 214+Math.sin(t*4.6+.4)*70*Math.pow(t,.7)+t*20},riverW=y=>3+Math.pow((y-272)/300,1.35)*92;
function paintView(){c.fillStyle=LG(0,0,0,276,'#2b2562','#7b3f83','#e8695f','#ffb65c','#ffe39a');c.fillRect(0,0,400,280);const r=rng(12);for(let i=0;i<60;i++){c.globalAlpha=.25+r()*.6;E(r()*400,r()*95,r()*1+.3,r()*1+.3,'#fff')}c.globalAlpha=1;
  c.fillStyle=RG(214,246,230,'#fff3c0ee','#ffc46a88','#ff9a5a00');c.fillRect(0,0,400,290);E(214,246,31,31,'#fff4c4');
  for(const[x,y,w,h,a]of[[70,150,110,7,.5],[120,161,70,5,.5],[330,120,120,8,.45],[290,132,80,5,.5],[60,206,90,4,.6],[356,198,90,5,.55],[200,92,90,5,.25],[250,226,120,3,.6]]){c.globalAlpha=a;E(x,y,w,h,'#8d3f74');E(x,y+h*.55,w*.9,h*.45,'#ffc98a')}c.globalAlpha=1;
  /* obzor */c.beginPath();c.moveTo(0,266);c.quadraticCurveTo(70,240,130,262);c.quadraticCurveTo(260,272,400,258);c.lineTo(400,290);c.lineTo(0,290);fs('#8a4470');
  c.fillStyle=LG(0,264,0,560,'#a9526c','#6a3a68','#37285a','#1d1b40');c.fillRect(0,268,400,372);
  /* bloky domů */for(let y=272;y<575;){const t=(y-272)/300,h=3+t*24,mix=1-t;for(let x=-10-r()*20;x<410;){const w=(6+r()*9)*(1+t*3.6),sh=r(),tree=r()<.07&&t>.04,bh=h*(.8+sh*.5),lit=x+w/2<214;c.fillStyle=`rgb(${Math.round(70+mix*110+sh*16)},${Math.round(46+mix*48+sh*10)},${Math.round(88+mix*22)})`;c.fillRect(x,y,w-1-t*2,bh+h);
      if(tree){for(let k=0;k<4;k++)E(x+w*(.15+k*.23),y-h*.05-r()*h*.3,w*.17,h*.5,k%2?`rgb(${Math.round(62+mix*120)},${Math.round(64+mix*70)},${Math.round(84+mix*20)})`:`rgb(${Math.round(78+mix*120)},${Math.round(76+mix*70)},${Math.round(84+mix*20)})`);x+=w;continue}
      c.fillStyle=`rgb(${Math.round(92+mix*140+sh*26)},${Math.round(74+mix*72+sh*22)},${Math.round(122+mix*2+sh*16)})`;P(c.fillStyle,0,0,[[x,y+1],[x+w*.12,y-bh*.4],[x+w*.84,y-bh*.4],[x+w-1-t*2,y+1]]);
      if(lit!==r()<.2){c.globalAlpha=.5;LN(lit?x+w*.84:x+w*.12,y-bh*.4,lit?x+w-1-t*2:x,y+1,'#ffd08a',.8+t);c.globalAlpha=1}
      if(t>.12&&sh>.35){const q=x+w*(.25+sh*.4);c.fillStyle='#e0956f';c.fillRect(q,y-bh*.4-h*.28,w*.09+1,h*.32)}
      if(t>.08)for(let k=0;k<w/(4+t*9);k++)if(r()<.42){c.fillStyle=r()<.8?'#ffd884':'#fff0c4';c.fillRect(x+2+k*(4+t*9),y+2+t*4+r()*bh*.3,1+t*2.6,1.4+t*3.8)}
      x+=w}y+=h*.82}
  c.fillStyle=LG(0,266,0,330,'#ffc07a99','#ffc07a00');c.fillRect(0,262,400,70);
  /* bulváry od Vítězného oblouku */for(const[u,v]of[[400,300],[400,352],[372,400],[255,300],[262,345]]){Q('#ffcf9a55',2.4,321,326,(321+u)/2,(326+v)/2+4,u,v)}
  const quay=(e,col)=>{c.beginPath();c.moveTo(riverX(273)-3,273);for(let y=273;y<=606;y+=6)c.lineTo(riverX(y)-riverW(y)-e*(y-268)/300,y);for(let y=606;y>=273;y-=6)c.lineTo(riverX(y)+riverW(y)+e*(y-268)/300,y);c.closePath();fs(col)};quay(24,'#59375f');quay(17,'#c48a7e');quay(4,'#6a4163');
  /* Seina */c.beginPath();c.moveTo(riverX(273)-3,273);for(let y=273;y<=600;y+=6)c.lineTo(riverX(y)-riverW(y),y);for(let y=600;y>=273;y-=6)c.lineTo(riverX(y)+riverW(y),y);c.closePath();fs(LG(0,272,0,560,'#ffe6a0','#f79a62','#8d4b78','#33305f'),'#ffce8b66',1.4);
  for(const y of[300,332,378,440]){const x=riverX(y),w=riverW(y)+3,t=(y-272)/300,h=2+t*9;Q('#3b2850',h*.9+2,x-w,y,x,y-h*1.6,x+w,y);Q('#e9a878',1+t*1.6,x-w,y-h*.5-1,x,y-h*2.1-1,x+w,y-h*.5-1);for(let i=-1;i<2;i++)E(x+i*w*.6,y-h*1.4-2-t*3,1+t*2,1+t*2,'#ffe7a6')}
  /* Sacré-Coeur */const S='#f7d3b4',sd='#b8748a',dm=(x,y,a,b)=>{c.beginPath();c.moveTo(x-a,y);c.bezierCurveTo(x-a,y-b,x-a*.3,y-b,x,y-b*1.35);c.bezierCurveTo(x+a*.3,y-b,x+a,y-b,x+a,y);fs(LG(x-a,0,x+a,0,sd,S))};R(52,240,36,14,1,S);dm(70,238,8,14);dm(57,241,4.5,8);dm(83,241,4.5,8);R(92,227,5,26,1,S);dm(94.5,227,3,6);for(let i=0;i<4;i++)R(56+i*8,246,3,8,1.5,sd);
  /* Vítězný oblouk */R(302,296,38,30,1,LG(302,0,340,0,'#ffd9ae','#b9788a'));c.beginPath();c.moveTo(314,326);c.lineTo(314,312);c.arc(321,312,7,Math.PI,0);c.lineTo(328,326);fs('#4c2f58');R(299,293,44,5,1,'#ffe3bd');LN(303,303,339,303,'#a8677f',1);
  /* Invalidovna */R(76,352,46,22,1,'#c98a86');R(90,338,18,16,1,'#dba08e');c.beginPath();c.ellipse(99,338,11,16,0,Math.PI,TAU);fs(LG(88,0,110,0,'#b9812f','#ffe28a'));LN(99,322,99,311,'#ffe28a',2);
  /* Notre-Dame */R(332,386,17,40,1,'#d39a86');R(357,386,17,40,1,'#b17a80');R(346,398,14,28,0,'#a06a78');E(353,407,5,5,'#ffdf94','#6b3f5c',1.4);for(const x of[336,342,361,367])R(x,391,3,14,1.5,'#4c2f58');P('#7d4f6c',0,0,[[374,400],[398,400],[402,414],[402,428],[374,428]]);LN(384,400,384,372,'#7d4f6c',2)}
function paintRail(){/* plošina na vrcholu */const y=0;c.fillStyle=LG(0,96,0,190,'#5a3d3a','#2a1b2c');c.fillRect(0,96,400,120);for(let i=0;i<9;i++)LN(200+(i-4)*50,98,200+(i-4)*92,216,'#1d1220',1.6);LN(0,97,400,97,'#e3a26e',3);
  for(let i=0;i<=20;i++)LN(i*20,20,i*20,97,'#2c1a26',2.4);for(let i=0;i<20;i++){Q('#4a2e38',2,i*20,92,i*20+10,58,i*20+20,92);E(i*20+10,38,6,6,0,'#4a2e38',2)}
  R(-5,14,410,9,4,LG(0,14,0,23,'#f0b27c','#6d4440'),'#2c1a26',1.4);c.globalAlpha=.9;for(let i=0;i<8;i++)R(-6+i*52,11,49,4.5,2.2,'#fff5ec');c.globalAlpha=1}
function auntie(x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);const b=Math.sin(t*1.6)*.8;E(0,2,36,6,'#0005');
  R(-13,-34,10,34,4,'#2a1a30');R(3,-34,10,34,4,'#2a1a30');R(-16,-6,14,8,4,'#1b1020');R(2,-6,14,8,4,'#1b1020');
  c.beginPath();c.moveTo(-31,-22);c.bezierCurveTo(-32,-70,-26,-104-b,0,-105-b);c.bezierCurveTo(26,-104-b,32,-70,31,-22);c.quadraticCurveTo(0,-14,-31,-22);fs(LG(-31,0,31,0,'#5b2f4e','#8c4358','#b85e58'),OUT,2);LN(0,-60,0,-19,'#4a2440',2);R(-20,-64,40,6,3,'#4a2440');E(-6,-61,2,2,'#f2c078');E(6,-61,2,2,'#f2c078');
  /* ruce na zábradlí */Q(OUT,14,-24,-88,-44,-74,-41,-54);Q('#713a53',11,-24,-88,-44,-74,-41,-54);Q(OUT,14,24,-88,44,-78,47,-62-Math.sin(t*2.2)*3);Q('#b85e58',11,24,-88,44,-78,47,-62-Math.sin(t*2.2)*3);
  E(-41,-52,5.5,5,'#f2bd97',OUT,1.4);pen(50,-52-Math.sin(t*2.2)*3,.42,2.7);E(47,-59-Math.sin(t*2.2)*3,5.5,5.5,'#f2bd97',OUT,1.4);
  /* hlava zezadu */E(0,-118-b,18,19,'#5a3a34',OUT,1.8);c.beginPath();c.moveTo(-18,-122-b);c.quadraticCurveTo(-23,-101-b,-15,-97-b);c.quadraticCurveTo(0,-92-b,15,-97-b);c.quadraticCurveTo(23,-101-b,18,-122-b);fs(LG(-20,0,20,0,'#4a2e2e','#8a5a45'),OUT,1.6);for(const q of[-9,-2,6])Q('#b27d5b99',1.4,q,-118-b,q-1,-108-b,q+1,-99-b);
  const w=Math.sin(t*2.7);Q(OUT,14,-17,-97-b,0,-88-b,17,-97-b);Q('#f3eadb',10.5,-17,-97-b,0,-88-b,17,-97-b);c.beginPath();c.moveTo(9,-95-b);c.quadraticCurveTo(30,-94+w*4,42,-84+w*6);c.lineTo(38,-74+w*6);c.quadraticCurveTo(24,-84+w*4,7,-86-b);c.closePath();fs('#f3eadb',OUT,1.6);LN(33,-89+w*5,29,-79+w*5,'#c8323c',2.4);
  c.save();c.translate(-2,-133-b);c.rotate(-.12);E(0,0,23,9,LG(-23,0,23,0,'#8e1f31','#e24a50'),OUT,1.8);E(7,-3,9,2.6,'#ff8a80aa');LN(0,-8,1,-14,OUT,3);c.restore();c.restore()}

/* ---------- stav ---------- */
let lv,deck,i,cur,ph,pt_,err,okc,allow,cam,hp,hopT,mood,moodT,drag,press,cardX,cardV,cardR,verdict,right,streak,flakes,clouds,bub,obs,obsN,obsT,obsOut,snd,floats,V,penHit,birds,seen=[{},{},{}],catAway,dogAway,sceneOn;
const say=(t,who)=>{bub={t,who,l:1.5}},goto=p=>{ph=p;pt_=0;snd=0};
const fl=(t,x,y,col='#fff')=>floats.push({t,x,y,l:1.2,col});
function noise(n,f0,v=.035){for(let k=0;k<n;k++)beep(f0+Math.random()*f0,.035,'sawtooth',v,k*.045)}
function purr(){for(let k=0;k<9;k++)beep(62+k%2*9,.06,'triangle',.16,k*.055)}
function build(){const pool=POOLS[lv],n=pick([4,4,4,3,5]),sel=(ok,m)=>shuffle(pool.filter(q=>!!q[2]===ok)).sort((a,b)=>(seen[lv][a[0]]||0)-(seen[lv][b[0]]||0)).slice(0,m);
  const nm=shuffle(NAMES);let d;do{d=shuffle([...sel(true,n),...sel(false,8-n)])}while([0,1,2,3,4].some(k=>d.slice(k,k+4).every(q=>q[2]===d[k][2])));
  deck=d.map((q,k)=>{seen[lv][q[0]]=(seen[lv][q[0]]||0)+1;return{q:q[0],a:q[1],ok:!!q[2],n:q[3],seed:ri(1000,9e6),name:nm[k],cls:pick(CLS),ink:pick(INK),obs:null}});
  const a=ri(1,3),b=ri(5,7);if(lv==1){deck[a].obs='cat';deck[b].obs='cat'}if(lv==2){deck[a].obs='ball';deck[4].obs='cat';deck[b].obs='ball'}}
function nextCard(){cur=deck[i];cache.card=cache.next;delete cache.next;if(!cache.card)delete cache.card;obs=cur.obs;obsN=0;obsT=0;obsOut=0;cardX=0;cardR=0;cardV=0;verdict=null;drag=null;press=0;goto('in');beep(320,.05,'triangle',.05);if(obs=='cat')catAway=1;if(obs=='ball')dogAway=1}
function judge(v){if(ph!='ask'||obs)return;verdict=v;right=v===cur.ok;drag=null;press=0;penHit=0;goto('mark');noise(5,900)}
function settle(){/* razítko dopadlo */penHit=1;beep(95,.16,'square',.16);beep(60,.2,'triangle',.2);
  if(right){okc++;streak++;mood=1;moodT=1.6;const k=Math.min(streak,8);beep(520+k*45,.1,'triangle',.12,.07);beep(780+k*68,.16,'triangle',.12,.15);burst(CX+76,CY+50,'#e2474d',8);if(streak>=3)fl(streak+' v řadě!',200,282,'#ffe08a');say(streak%2?pick(['Mňau!','Mrrr!','Mňam!']):pick(['Haf!','Haf haf!','Vrť vrť!']),streak%2?'cat':'dog')}
  else{err++;streak=0;mood=-1;moodT=2;bad();say(pick(['Mňau?!','Ehm…']),catAway?'dog':'cat')}}
function dismiss(){beep(420,.05,'triangle',.08);cardV=cur.ok?1:-1;goto('out')}
function advance(){cache.card=null;delete cache.card;if(err>allow){S.miss=S.miss||[];lose(pick(['Tohle oprava potřebuje opravu. Kafe, nádech a znovu, písemky počkají.','Moc přehmatů. I nejlepší pero občas ujede. Kočka navrhuje pauzu, pes druhý pokus.']));ph='end';return}
  i++;if(i<8)nextCard();else{goto('up');mood=1;moodT=9;say(lv==2?'Jupííí!':'Nahoru!','dog')}}
function finish(){S.miss=S.miss||[];S.miss[lv]=err;clearLevel(['Dějepis je opravený a zvířata jsou v prvním patře. Husovi se ulevilo.','Čeština hotová, druhé patro dobyto. Vyjmenovaná slova děkují za záchranu.',''][lv]);ph='end'}

GAMES.teta={icon:'📝',to:'Pro tetu',title:'Oprava písemek',part:'předmět',loseIcon:'🖍️',
intro:'Teto, na stole leží 24 písemek a studenti se zase překonali. Za každou správnou opravu vyleze tvoje kočka se psem o kousek výš na Eiffelovku.',
theme:['#1d2145','#2f3566','#ffcf70'],
levels:[{name:'Dějepis',icon:'🏰',hint:'Přečti odpověď studenta. Je dobře? Přejeď doprava nebo zmáčkni ✓. Je špatně? Doleva nebo ✗. Tři přehmaty projdou, čtvrtý už ne.'},
{name:'Čeština',icon:'✒️',hint:'Pravopis, mluvnice i literatura. Pozor, kočka si ráda lehne přímo na písemku. Dvakrát ji pohlaď a uhne.'},
{name:'Paříž a slavné ženy',icon:'🗼',hint:'Poslední hromádka a cesta na vrchol. Některé písemky mezitím zmuchlal pes. Ťukej na kuličku, dokud se nerozbalí.'}],
win:'Dvacet čtyři písemek opraveno, Paříž pod nohama, kočka a pes na vrcholu. Teto, svět by potřeboval víc tvého červeného pera.',winTitle:'Známka: výborně!',
extra(el){const m=S.miss;if(!m||m.length<3)return;const n=24-m.reduce((a,b)=>a+(b||0),0),p=document.createElement('p');p.className='how';p.style.textAlign='center';p.textContent=`Správně opraveno: ${n} z 24. Chování: přísné, ale spravedlivé.`;el.append(p)},

init(l){lv=l;err=0;okc=0;streak=0;allow=3+this.ease;i=0;cam=FL[l]>0?FL[l]-24:0;hp=l*8;hopT=0;mood=0;moodT=0;bub=null;floats=[];catAway=dogAway=0;sceneOn=0;V=0;delete cache.card;delete cache.next;
  flakes=Array.from({length:34},()=>({x:rnd(0,400),y:rnd(0,300),r:rnd(.8,2.4),v:rnd(14,34),p:rnd(0,7)}));clouds=[0,1,2,3].map(k=>({x:rnd(-60,380),h:rnd(20,190),s:rnd(.5,1.05),v:rnd(3,8)}));birds=[0,1,2,3,4].map(k=>({x:60+k*22+rnd(-5,5),y:130+Math.abs(k-2)*9,p:rnd(0,6)}));
  if(l==2)layer('view',400,640,paintView,2);build();nextCard()},

update(dt){pt_+=dt;if(moodT>0&&(moodT-=dt)<=0)mood=0;if(bub&&(bub.l-=dt)<=0)bub=null;for(const f of floats){f.l-=dt;f.y-=22*dt}floats=floats.filter(f=>f.l>0);
  for(const f of flakes){f.y+=f.v*dt;f.x+=Math.sin(this.t+f.p)*9*dt;if(f.y>(sceneOn?640:292)){f.y=-4;f.x=rnd(0,400)}}for(const q of clouds){q.x+=q.v*dt;if(q.x>420)q.x=-150}
  catAway=damp(catAway,obs=='cat'&&!obsOut?1:0,7,dt);dogAway=damp(dogAway,obs=='ball'&&!obsOut?1:0,7,dt);
  /* šplhání: poskoky po schodech */
  const goal=ph=='up'||ph=='view'?(lv+1)*8:lv*8+okc;if(hopT>0){const d=ph=='up'?.17:.42;hopT-=dt/d;if(hopT<=0){hopT=0;hp++;beep(300+hp*16,.05,'triangle',.07);const y=this.sy(stepH(hp));if(y>40&&!sceneOn)burst(200,y,'#ffffff',5)}}else if(hp<goal&&(ph!='mark'||penHit)){hopT=1}
  const vis=hp+(hopT>0?1-hopT:0);cam=damp(cam,Math.max(0,stepH(vis)-34),4,dt);
  if(ph=='in'){if(pt_>.42)goto('ask')}
  else if(ph=='ask'){obsT+=dt;if(obsOut){obsOut+=dt;if(obsOut>.55){obs=null;obsOut=0}}
    if(!drag){cardX=damp(cardX,0,14,dt);cardR=damp(cardR,0,14,dt)}else{cardX=damp(cardX,drag.dx,40,dt);cardR=cardX/900}}
  else if(ph=='mark'){cardX=damp(cardX,0,14,dt);cardR=damp(cardR,0,14,dt);if(pt_>.5&&!penHit)settle();if(pt_>.86)goto('note')}
  else if(ph=='note'){cardX=0;cardR=0}
  else if(ph=='out'){if(pt_>.3)advance()}
  else if(ph=='up'){if(hp>=goal&&hopT==0&&pt_>1.1){if(!snd){snd=pt_;good();burst(200,this.sy(stepH(hp))-30,'#ffd45e',26);burst(130,150,'#e2474d',14);burst(270,150,'#6fa0ff',14)}else if(pt_>snd+.7){if(lv<2)finish();else{sceneOn=1;goto('view');[392,494,587,784].forEach((f,k)=>beep(f,.7,'triangle',.09,k*.22))}}}}
  else if(ph=='view'){V=pt_;for(const b of birds)b.x+=9*dt}},
sy:h=>278-(h-cam),

down(x,y,id){if(ph=='note'){if(pt_>.3)dismiss();return}if(ph=='view'){if(V>2.4&&y>540){press=3;drag={id,b:3}}return}
  if(ph!='ask'||drag)return;
  if(obs&&!obsOut){if(y>280&&y<512){obsN++;obsT=0;if(obs=='cat'){purr();fl(obsN>1?'Tak jo…':'Mrrrr',118,330,'#ffe9c4');emoHeart();if(obsN>1){obsOut=.001;beep(740,.1,'triangle',.08,.15)}}else{noise(6,1400,.05);burst(CX,CY,'#ffffff',9);if(obsN>2){obsOut=.001;good()}}}else{fl(obs=='cat'?'Nejdřív pohlaď kočku':'Nejdřív rozbal kuličku',200,300,'#ffe08a');beep(230,.08,'triangle',.08)}return}
  if(obsOut)return;
  if(dist(x,y,96,562)<56){press=1;drag={id,b:1,dx:0};beep(300,.03,'triangle',.05)}else if(dist(x,y,304,562)<56){press=2;drag={id,b:2,dx:0};beep(300,.03,'triangle',.05)}
  else if(y>280)drag={id,x0:x,y0:y,dx:0,lx:x,ly:y,lt:this.t,v:0}},
move(x,y,id){if(!drag||drag.id!==id)return;if(drag.b){const h=drag.b==3?y>530&&y<640:dist(x,y,drag.b==1?96:304,562)<72;press=h?drag.b:0;drag.off=!h;return}
  const d=Math.max(.004,this.t-drag.lt);drag.v=lerp(drag.v,(x-drag.lx)/d,.5);drag.lx=x;drag.ly=y;drag.lt=this.t;const o=Math.abs(drag.dx)>78;drag.dx=x-drag.x0;if(o!==Math.abs(drag.dx)>78)beep(o?300:520,.03,'triangle',.06)},
up(x,y,id){if(!drag||drag.id!==id)return;const d=drag;drag=null;press=0;if(d.b){if(d.off||x<0||y<500)return;if(d.b==3){finish();return}judge(d.b==2);return}
  if(dist(x,y,d.lx,d.ly)>90)return;/* zrušené gesto hlásí nesmyslný bod */
  if(Math.abs(d.dx)>78||(Math.abs(d.dx)>34&&Math.abs(d.v)>520&&d.v*d.dx>0&&this.t-d.lt<.12))judge(d.dx>0)},
key(){if(ph=='note'&&pt_>.3)dismiss()},

draw(){c=ctx;if(sceneOn){this.view();return}const t=this.t;
  put(layer('sky'+lv,400,330,()=>paintSky(lv),2),0,0);
  const cl=layer('cloud',140,60,paintCloud,2);c.globalAlpha=lv==2?.45:.8;for(const q of clouds)put(cl,q.x,q.h+cam*.05*q.s-10,140*q.s,60*q.s);c.globalAlpha=1;
  put(layer('far'+lv,400,200,()=>paintFar(lv),2),0,186+(cam-FL[lv])*.09);
  const ry=150+(cam-FL[lv])*.42;if(ry<290)put(layer('roofs'+lv,400,190,()=>paintRoofs(lv),2),0,ry);
  /* věž: jen viditelný výřez */
  const tw=layer('tower',400,1120,paintTower,2),k=tw.e.width/400,top=TY-(cam+278),sy0=Math.max(0,top),dy=sy0-top,hh=Math.min(296-dy,1120-sy0);if(hh>0)c.drawImage(tw.e,0,sy0*k,400*k,hh*k,0,dy,400,hh);
  if(lv==2){c.globalAlpha=.10;c.fillStyle='#ff7a4a';c.fillRect(0,0,400,296);c.globalAlpha=1}
  /* lucerny */const gl=layer('glow',80,80,()=>{c.fillStyle=RG(40,40,40,'#ffe9a4ee','#ffcf5a66','#ffcf5a00');c.fillRect(0,0,80,80)},2);
  for(let q=lv*8;q<=lv*8+8;q++){const y=this.sy(stepH(q));if(y<-20||y>300)continue;const on=q<=hp&&q>0,l=q%8==0?hw(FL[q/8])+4:49;for(const s of[-1,1]){const x=200+s*l;LN(x,y,x,y-13,'#3a2620',2);if(on){const g=44+Math.sin(t*4+q+s)*4;put(gl,x-g/2,y-17-g/2,g,g)}R(x-3.4,y-21,6.8,9,2,on?'#fff0b0':'#69727f','#3a2620',1.2)}}
  /* třpyt věže */const sp=ph=='up'?1:streak>=5?.45:0;if(sp){c.fillStyle='#fffbe0';for(let k=0;k<70*sp;k++){const f=Math.sin(t*9+k*2.4);if(f<.2)continue;const h=cam-10+(k*61.8)%300;if(h>900)continue;const y=this.sy(h),s=k%2?1:-1,x=200+s*lerp(iw(h),hw(h),(k*.37)%1),z=f*4.2;c.beginPath();c.moveTo(x,y-z);c.lineTo(x+z*.24,y-z*.24);c.lineTo(x+z,y);c.lineTo(x+z*.24,y+z*.24);c.lineTo(x,y+z);c.lineTo(x-z*.24,y+z*.24);c.lineTo(x-z,y);c.lineTo(x-z*.24,y-z*.24);c.fill()}}
  /* zvířata */const u=hopT>0?1-hopT:0,arc=y=>Math.sin(clamp(y,0,1)*Math.PI),h0=stepH(hp),h1=stepH(hp+1),pos=d=>{const w=clamp(u*1.25-d,0,1);return[this.sy(lerp(h0,h1,eo(w)))-arc(w)*20,arc(w)]},hap=mood>0,sad=mood<0?1:0,jy=hap&&!hopT?Math.abs(Math.sin(t*9))*7:0;
  const[a,ha]=pos(0),[b,hb]=pos(.25);if(dogAway<.98){c.globalAlpha=1-dogAway;dog(224,b-jy*.8-dogAway*30,.98,{t:t+.7,hop:hb,happy:hap,sad,look:-1.2,air:hb>.1||jy>1});c.globalAlpha=1}if(catAway<.98){c.globalAlpha=1-catAway;cat(177,a-jy-catAway*30,.98,{t,hop:ha,happy:hap,sad,look:1.2,air:ha>.1||jy>1});c.globalAlpha=1}
  if(bub){const w=bub.who=='cat',x=w?122:282,y=Math.min(a,b)-62,q=back((1.5-bub.l)*5)*Math.min(1,bub.l*5);c.save();c.translate(x,y);c.scale(q,q);c.font='700 15px '+SANS;const m=c.measureText(bub.t).width/2+11;P('#fffaf0',0,0,[[w?14:-14,8],[w?28:-28,22],[w?24:-24,2]]);R(-m,-14,2*m,28,13,'#fffaf0');T(bub.t,0,1,'700 15px '+SANS,'#3a2622');c.restore()}
  c.fillStyle='#fff';c.globalAlpha=.85;for(const f of flakes){c.beginPath();c.arc(f.x,f.y,f.r,0,TAU);c.fill()}c.globalAlpha=1;
  this.mini();this.table(t);this.head()},

mini(){/* celá věž v malém */const l=layer('mini',46,150,()=>{R(1,1,44,148,12,'#1d2145b8','#ffffff33',1);c.translate(23,136);const s=.118;c.beginPath();c.moveTo(-hw(0)*s,0);for(let h=0;h<=900;h+=50)c.lineTo(-hw(h)*s,-h*s);c.lineTo(0,-1020*s);for(let h=900;h>=0;h-=50)c.lineTo(hw(h)*s,-h*s);c.lineTo(iw(0)*s,0);c.quadraticCurveTo(0,-300*s,-iw(0)*s,0);c.closePath();fs('#e9c08e');for(const h of FL.slice(1))R(-hw(h)*s-2,-h*s-1,hw(h)*s*2+4,2.6,1,'#fff2d8')});
  put(l,346,64);const y=200-stepH(hp+(hopT>0?1-hopT:0))*.118;E(369,y,6.4,6.4,'#e2474d','#fff',2)},

table(t){put(layer('desk',400,356,paintDesk,2),0,284);
  const mg=layer('mug',70,68,paintMug);put(mg,2,228+14);c.globalAlpha=.35;for(let k=0;k<3;k++){const p=(t*.35+k/3)%1;c.globalAlpha=.38*Math.sin(p*Math.PI);Q('#fff',4,28+k*5,254-p*30,34+k*5+Math.sin(t*2+k)*6,246-p*30,28+k*5,236-p*30)}c.globalAlpha=1;put(layer('cup',52,80,paintCup),347,224);
  /* hromádka */const left=8-i-1;for(let k=Math.min(left,5);k>0;k--){c.save();c.translate(CX,CY+k*2.2);c.rotate(((k*37)%7-3)*.006);R(-CW/2,-CH/2,CW,CH,5,k%2?'#efeade':'#f7f3e8','#0002',1);c.restore()}
  if(ph=='up'||ph=='end'){if(ph=='up'){for(let k=0;k<8;k++){const e=eo(pt_*2.2-k*.13),a=(k-3.5)*.13;if(e<=0)continue;c.save();c.translate(200+(k-3.5)*26*e,lerp(660,404+Math.abs(k-3.5)*7,e));c.rotate(a*e);R(-58,-76,116,152,4,k%2?'#fffdf5':'#f4efe0','#0003',1.2);for(let j=0;j<7;j++)LN(-44,-28+j*14,(j*37+k*23)%40+4,-28+j*14,'#5b78b888',2);LN(-48,-76,-48,76,'#e0626a88',1);c.translate(34,-54);c.scale(.42,.42);markPath(deck[k].ok,1);fs(0,'#d8232c',9);c.restore()}
    const n=['První patro!','Druhé patro!','Až na vrchol!'][lv],q=back(pt_*3);c.save();c.translate(200,478);c.scale(q,q);R(-138,-42,276,92,20,'#0004');R(-138,-46,276,92,20,'#fffaf0','#c8323c',2.5);T(n,0,-10,'700 28px '+SERIF,'#b3202b');T(`Správně ${okc} z 8`,0,22,'600 17px '+SANS,'#3a2622');c.restore()}return}
  /* karta */let x=CX+cardX,y=CY,r=cardR,s=1;if(ph=='in'){const e=back(pt_/.4);y=lerp(CY+16,CY,e);s=lerp(.94,1,e)}if(ph=='out'){const e=Math.pow(clamp(pt_/.3,0,1),2);x+=cardV*e*470;y-=e*24;r=cardV*e*.35}
  const mk=ph=='mark'?pt_:ph=='note'||ph=='out'?9:-1;if(mk>=.5&&mk<.7)s*=1-.025*Math.sin((mk-.5)/.2*Math.PI);
  const ballOn=obs=='ball',un=ballOn?(obsOut?back(obsOut/.45):0):1;
  if(un>0){c.save();c.translate(x,y);c.rotate(r+(ballOn?(1-un)*.6:0));c.scale(s*un,s*un);put(layer('card',CW+12,CH+12,()=>paintCard(cur)),-CW/2-6,-CH/2-6);
    /* náznak rozhodnutí při tažení */if(ph=='ask'&&Math.abs(cardX)>8){const v=cardX>0,q=clamp(Math.abs(cardX)/78,0,1);R(-CW/2,-CH/2,CW,CH,5,(v?'#2f9d5c':'#d8343a')+Math.round(q*52).toString(16).padStart(2,'0'));c.save();c.translate(v?-104:104,58);c.scale(.6+q*.5,.6+q*.5);c.globalAlpha=q;E(0,0,38,38,v?'#2f9d5c':'#d8343a','#fff',4);c.scale(.68,.68);markPath(v,1);fs(0,'#fff',11);c.restore()}
    if(mk>=0){const q=clamp(mk/.36,0,1);c.save();c.translate(122,44);if(!right&&mk>.5)c.globalAlpha=.22;const e=markPath(verdict,q);fs(0,'#d8232c',6.5);c.globalAlpha=1;if(mk<.5&&q<1)pen(e[0],e[1],1,.5);c.restore();
      if(mk>.42){const z=clamp((mk-.42)/.1,0,1),g=cur.ok;c.save();c.translate(-4,68);c.rotate(-.09);c.scale(lerp(2.6,1,z),lerp(2.6,1,z));c.globalAlpha=z*.9;const col=g?'#1f8a4c':'#c91f29',st=g?'SPRÁVNĚ':'ŠPATNĚ';R(-66,-19,132,38,7,'#fffdf6cc',col,3.4);R(-61,-14,122,28,4,0,col,1.2);T(st,0,1.5,'800 21px '+SANS,col);c.restore()}}
    c.restore()}
  /* kočka a pes na stole */
  if(obs=='cat'&&(ph=='ask'||ph=='in')){const e=ph=='in'?eo(pt_/.4):1,o=obsOut/.55;c.save();if(obsOut){c.translate(o*330,-Math.sin(o*Math.PI)*110-o*30);c.globalAlpha=1-Math.pow(o,4)}const q=obsN&&obsT<.35?1+.05*Math.sin(obsT/.35*Math.PI*2):1;loaf(196,lerp(290,402,back(e)),1.28*q,t,obsN>0);c.restore();if(!obsN&&ph=='ask')for(let k=0;k<3;k++){const p=(t*.4+k/3)%1;c.globalAlpha=Math.sin(p*Math.PI);T('z',84-p*22+k*3,366-p*54,`700 ${14+p*12}px ${SERIF}`,'#3f4a86')}c.globalAlpha=1;if(!obsOut&&ph=='ask')this.tip(obsN?'Ještě jednou':'Pohlaď kočku',t)}
  if(ballOn&&!obsOut){const e=ph=='in'?eo(pt_/.4):1,q=obsN&&obsT<.3?Math.sin(obsT/.3*Math.PI):0;dog(lerp(470,276,e),486,2.5,{t,happy:obsN>0,look:-2});ball(lerp(460,152,e),424-Math.abs(Math.sin(e*7))*(1-e)*60,1+obsN*.16+q*.08,cur.seed%9999+obsN*31+7,q);if(ph=='ask')this.tip(['Rozbal kuličku','Ještě kousek','A naposled'][obsN]||'',t)}
  /* tlačítka, nebo vysvětlení */
  if(ph=='note'||ph=='mark'&&pt_>.7){const e=ph=='note'?1:0,q=ph=='note'?back(pt_/.28):0;if(e){c.save();c.translate(0,(1-q)*150);R(12,506,376,128,14,'#0005');R(12,503,376,128,14,right?'#fff4bd':'#ffdcd2');R(12,503,8,128,4,right?'#2f9d5c':'#d8343a');
      T(right?cur.pr||(cur.pr=pick(PRAISE)):cur.ok?OOPS_OK:OOPS_NO,32,524,'700 18px '+SERIF,right?'#1f7040':'#b3202b','left');const f='500 16px '+SANS;(cur.L||(cur.L=lines(cur.n,f,340))).forEach((s,k)=>T(s,32,549+k*21,f,'#2a1c22','left'));c.globalAlpha=.85+.15*Math.sin(t*5);T('ťukni a pokračuj',374,617,'600 13px '+SANS,'#5a4650','right');c.globalAlpha=1;c.restore()}}
  else if(ph!='out'){const q=obs?.45:1;for(const[x,v,n]of[[96,0,1],[304,1,2]]){const d=press==n?5:0,near=drag&&!drag.b?clamp((v?1:-1)*drag.dx/78,0,1):0;c.globalAlpha=q;E(x,570,45,45,'#0005');E(x,566,44,44,v?'#1b6a3c':'#8e1a24');c.save();c.translate(x,560+d);c.scale(1+near*.12,1+near*.12);E(0,0,44,44,v?'#36b26a':'#e5484f');E(0,-15,31,20,'#ffffff24');c.scale(.78,.78);if(v)c.translate(-3,4);markPath(!!v,1);fs(0,'#fff',10);c.restore();T(v?'dobře':'špatně',x,622,'700 15px '+SANS,'#fff3dd')}c.globalAlpha=1;
    T(`${Math.min(i+1,8)} / 8`,200,552,'700 24px '+SERIF,'#fff3dd');T('písemka',200,576,'600 15px '+SANS,'#f3d8b4')}
  for(const f of floats){c.globalAlpha=clamp(f.l*2,0,1);if(f.heart){T('♥',f.x,f.y,'700 22px '+SANS,f.col)}else{c.font='800 20px '+SERIF;c.strokeStyle='#2a1420';c.lineWidth=5;c.lineJoin='round';c.textAlign='center';c.textBaseline='middle';c.strokeText(f.t,f.x,f.y);T(f.t,f.x,f.y,'800 20px '+SERIF,f.col)}}c.globalAlpha=1},
tip(s,t){const y=(obs=='cat'?487:313)+Math.sin(t*4)*2;c.font='700 16px '+SANS;const m=c.measureText(s).width/2+16;R(200-m,y-16,2*m,32,16,'#1d2145ee','#ffcf70',1.5);T(s,200,y+1,'700 16px '+SANS,'#ffe9b8')},
head(){const n=['Dějepis','Čeština','Paříž a slavné ženy'][lv];c.font='700 17px '+SERIF;const m=c.measureText(n).width+28;R(10,10,m,34,17,'#1d2145d0');T(n,24,28,'700 17px '+SERIF,'#fff3dd','left');
  /* pera = kolik přehmatů ještě projde */const w=allow*17+56;R(390-w,10,w,34,17,'#1d2145d0');T('pera',402-w,28,'600 14px '+SANS,'#d9d3ee','left');for(let k=0;k<allow;k++){const g=k<allow-err,x=376-k*17;c.globalAlpha=g?1:.3;pen(x-3,40,.3,.22);c.globalAlpha=1;if(!g){LN(x-6,18,x+6,34,'#ff8a80',2.6);LN(x+6,18,x-6,34,'#ff8a80',2.6)}}},

view(){const t=V;c=ctx;put(layer('view',400,640,paintView,2),0,0);
  /* slunce dýchá, řeka se třpytí */const gl=layer('sun',200,200,()=>{c.fillStyle=RG(100,100,100,'#fff6cfcc','#ffd27a55','#ffd27a00');c.fillRect(0,0,200,200)},1),g=190+Math.sin(t*1.4)*14;put(gl,214-g/2,246-g/2,g,g);
  for(let k=0;k<26;k++){const y=278+k*k*.32+k*2,w=riverW(y)*.55*(.5+.5*Math.sin(t*2.4+k*2.1));c.globalAlpha=.55*(1-k/30);LN(riverX(y)-w+Math.sin(k*5)*w*.4,y,riverX(y)+w*.6,y,'#fff0b8',1+k*.07)}
  for(let k=0;k<34;k++){const x=(k*97)%400,y=300+(k*53)%170;if(Math.abs(x-riverX(y))<riverW(y)+6)continue;c.globalAlpha=.5+.5*Math.sin(t*2.6+k*1.9);E(x,y,1.5,1.5,'#fff0b0')}c.globalAlpha=1;
  const cl=layer('cloud',140,60,paintCloud,2);c.globalAlpha=.16;for(const q of clouds)put(cl,q.x,q.h*.6+80,150*q.s,34*q.s);c.globalAlpha=1;
  for(const b of birds){const f=Math.sin(t*6+b.p)*4,x=b.x%460-20;Q('#3a2050',1.8,x-8,b.y-f,x-3,b.y-3,x,b.y);Q('#3a2050',1.8,x,b.y,x+3,b.y-3,x+8,b.y-f)}
  put(layer('rail',400,216,paintRail,2),0,432);
  auntie(200,566,1.25,t);cat(104,446,1.35,{t,back:1,air:1,tilt:.1});dog(304,566,1.5,{t,back:1,tilt:-.12});
  c.fillStyle='#fff';c.globalAlpha=.7;for(const f of flakes){c.beginPath();c.arc(f.x,f.y,f.r,0,TAU);c.fill()}c.globalAlpha=1;
  const a=clamp((t-.7)/.8,0,1);c.globalAlpha=a;c.shadowColor='#1a0f3acc';c.shadowBlur=10;T('Všechno opraveno.',200,56-(1-eo(a))*12,'700 31px '+SERIF,'#fff8e7');const a2=clamp((t-1.5)/.8,0,1);c.globalAlpha=a2;T('A ten výhled za to stál.',200,92,'600 18px '+SANS,'#ffe9c4');c.shadowColor='transparent';c.shadowBlur=0;c.globalAlpha=1;
  const q=back((t-2.4)/.4);if(t>2.4){c.save();c.translate(200,602+(press==3?3:0));c.scale(q,q);R(-130,-25,260,56,18,'#0006');R(-130,-29,260,56,18,'#ffcf70');T('Jedeme dolů pro dárek',0,0,'700 19px '+SANS,'#2a1420');c.restore()}
  if(t<.7){c.globalAlpha=1-t/.7;c.fillStyle='#fff3d8';c.fillRect(0,0,400,640);c.globalAlpha=1}}
};
{const g=GAMES.teta;g.intro=nb(g.intro);g.win=nb(g.win);for(const l of g.levels)l.hint=nb(l.hint)}
/* zrušený dotyk (hovor, gesto systému) nesmí nic oznámkovat: zahodí se dřív, než ho engine pošle do up() */
cv.addEventListener('pointercancel',e=>{if(drag&&drag.id===e.pointerId){drag=null;press=0}},true);
function emoHeart(){for(let k=0;k<3;k++)floats.push({heart:1,t:'♥',x:90+k*34+rnd(-8,8),y:352+rnd(-12,8),l:rnd(.7,1.2),col:'#ff6b81'})}
})();
