(()=>{
/* ---------- matematika ---------- */
const PR=[2,3,5,7,11,13,17,19,23,29,31];
const gcd=(a,b)=>b?gcd(b,a%b):a;
const pw=(b,n,m)=>{let r=1%m;b%=m;while(n>0){if(n&1)r=r*b%m;b=b*b%m;n=Math.floor(n/2)}return r};
const fac=n=>{const f=[];for(let p=2;p*p<=n;p++){let e=0;while(n%p===0){n/=p;e++}if(e)f.push([p,e])}if(n>1)f.push([n,1]);return f};
const top_=n=>Math.max(...fac(n).map(f=>f[0]));
const tau=n=>fac(n).reduce((a,[,e])=>a*(e+1),1);
const phi=n=>fac(n).reduce((a,[p])=>a/p*(p-1),n);
const sig=n=>fac(n).reduce((a,[p,e])=>a*(p**(e+1)-1)/(p-1),1);
const C=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return r};
const leg=(n,p)=>{let s=0;while(n){n=Math.floor(n/p);s+=n}return s};
const inv=(a,p)=>pw(a,p-2,p);
const ord=(a,m)=>{let k=1,x=a%m;while(x!==1){x=x*a%m;k++}return k};
const F=n=>{let a=0,b=1;while(n--)[a,b]=[b,a+b];return a};
const pop=n=>{let s=0;while(n){s+=n&1;n>>=1}return s};
const divs=n=>{const d=[];for(let i=1;i<=n;i++)if(n%i===0)d.push(i);return d};
const until=(f,ok)=>{let v;do v=f();while(!ok(v));return v};
/* k druh, p parametry, l popisek, q vzorec, a odpověď, cs lákadla, ok které hodnoty dávají smysl, x sekundy navíc, r celá rovnost do hlášky */
const mk=(k,p,l,q,a,cs,ok=v=>v>0,x=0,r)=>{
  /* pořadí správné odpovědi je losované, aby nefungovalo tipovat prostřední hodnotu */
  const fine=v=>Number.isInteger(v)&&v!==a&&ok(v),all=shuffle([...new Set(cs.filter(fine))]),w=[],low=ri(0,2);
  const take=(g,n)=>{const need=w.length+n;for(const v of all)if(w.length<need&&(v-a)*g>0&&!w.includes(v))w.push(v);for(let d=1;w.length<need&&d<400;d++)if(fine(a+g*d)&&!w.includes(a+g*d))w.push(a+g*d)};
  take(-1,low);take(1,2-w.length);if(w.length<2)take(-1,2-w.length);
  return{k,p,l,q,a,o:shuffle([a,...w]),x,r:r||q+' = '+a}};
const powq=(ms,lo,hi)=>{const m=pick(ms),b=until(()=>ri(2,m===10?8:m-2),v=>m===10?[2,3,7,8].includes(v):gcd(v,m)===1&&ord(v,m)>2),n=ri(lo,hi),a=pw(b,n,m);
  return mk('pow',[b,n,m],m===10?'Poslední číslice':'Zbytek po dělení '+m,`${b}^{${n}} mod ${m}`,a,[1,2,3,4,5].map(i=>pw(b,n+i,m)),v=>v>0&&v<m&&(m!==10||(v-a)%2===0))};
const Q={
  pow1:()=>powq([10,10,7],11,99),
  pow2:()=>powq([7,11,13,9],20,200),
  tau1:()=>{const n=until(()=>ri(24,150),n=>tau(n)>=6&&top_(n)<14),a=tau(n);return mk('tau',[n],'Počet kladných dělitelů',`τ(${n})`,a,[a-2,a+2,a+4,a-1,a*3/2],v=>v>2)},
  tau2:()=>{const e=[ri(1,5),ri(1,3),ri(0,2),ri(0,1)],n=e.reduce((s,x,i)=>s*PR[i]**x,1);if(n<200||n>2600||tau(n)<10)return Q.tau2();const a=tau(n);return mk('tau',[n],'Počet kladných dělitelů',`τ(${n})`,a,[a-2,a+2,a+4,a-4,a*3/2,a*2/3,a+6],v=>v>4)},
  gcd1:()=>{const g=ri(6,24),x=ri(3,13),y=until(()=>ri(3,13),v=>v!==x&&gcd(v,x)===1),a=g*x,b=g*y;return mk('gcd',[a,b],'Největší společný dělitel',`(${a}, ${b})`,g,[...divs(a),...divs(b)].filter(d=>d>=g/4&&d<=g*4),v=>v>1&&(a%v===0||b%v===0),0,`NSD(${a}, ${b}) = ${g}`)},
  phi1:()=>{const n=until(()=>ri(20,100),n=>fac(n).length>1&&top_(n)<14),a=phi(n);return mk('phi',[n],'Eulerova funkce',`φ(${n})`,a,[a+4,a-4,a*2,a/2,n-a,a*3/2,a+2,a-2],v=>v>3&&v<n&&v%2===0)},
  phi2:()=>{const n=until(()=>ri(100,420),n=>fac(n).length>1&&top_(n)<12),a=phi(n);return mk('phi',[n],'Eulerova funkce',`φ(${n})`,a,[a+8,a-8,a*2,a/2,a*3/2,a*3/4,a+16,a-12],v=>v>3&&v<n&&v%2===0)},
  phi3:()=>{const n=until(()=>ri(400,2500),n=>fac(n).length>1&&top_(n)<14&&fac(n).reduce((s,[,e])=>s+e,0)>3),a=phi(n);return mk('phi',[n],'Eulerova funkce',`φ(${n})`,a,[a*2,a/2,a*3/2,a*3/4,a*4/3,a*5/4,a*4/5],v=>v>3&&v<n&&v%2===0,1)},
  zer1:()=>{const n=ri(26,130),a=leg(n,5);return mk('zer',[n],'Počet nul na konci čísla',`${n}!`,a,[Math.floor(n/5),a+1,a-1,a+2,a-2],v=>v>0,0,`Počet nul na konci ${n}! je ${a}`)},
  zer2:()=>{const n=ri(130,800),a=leg(n,5);return mk('zer',[n],'Počet nul na konci čísla',`${n}!`,a,[Math.floor(n/5),Math.floor(n/5)+Math.floor(n/25),a+1,a-1,a+2,a-2,a-3],v=>v>0,0,`Počet nul na konci ${n}! je ${a}`)},
  bin1:()=>{const k=pick([2,3]),n=k===2?ri(9,20):ri(6,10),a=C(n,k);return mk('bin',[n,k],'Kombinační číslo',`[${n},${k}]`,a,[C(n+1,k),C(n-1,k),a+n,a-n,a+k*5,a-k*5])},
  bin2:()=>{const k=pick([3,4,5]),n=k===3?ri(10,15):ri(8,11),a=C(n,k);return mk('bin',[n,k],'Kombinační číslo',`[${n},${k}]`,a,[C(n+1,k),C(n-1,k),a+10,a-10,a+n,a-n,C(n,k-1)],v=>v>a/2.2&&v<a*2.2)},
  dsq:()=>{const d=ri(2,9),y=ri(21,95),x=y+d,a=d*(x+y);return mk('dsq',[x,y],'Rozdíl čtverců',`${x}² − ${y}²`,a,[a+2*d,a-2*d,a+10,a-10,a+20,a-20])},
  mir:()=>{const m=pick([20,30,40,50,60,70,80,100]),d=ri(2,9),a=m*m-d*d;return mk('mul',[m-d,m+d],'Součin z hlavy',`${m-d} · ${m+d}`,a,[a+10,a-10,a+100,a-100,a+20,a-20])},
  odd:()=>{const n=ri(8,30),a=n*n;return mk('odd',[n],'Součet lichých čísel',`1 + 3 + 5 + … + ${2*n-1}`,a,[(n+1)**2,(n-1)**2,n*(n+1),n*(n-1)])},
  vie:()=>{const s=ri(5,12),p=until(()=>ri(1,14),p=>s*s>4*p),a=s*s-2*p;return mk('vie',[s,p],`Kořeny u, v rovnice x² − ${s}x + ${p} = 0`,'u² + v²',a,[s*s-p,s*s+2*p,s*s-4*p,s*s-3*p,a+2,a-2],v=>v>0,0,`Pro x² − ${s}x + ${p} = 0 je u² + v² = ${a}`)},
  inv2:()=>{const p=pick([11,13,17,19]),b=ri(3,p-3),a=inv(b,p);return mk('inv',[b,p],`Inverzní prvek modulo ${p}`,`${b}^{−1} mod ${p}`,a,[p-a,a+1,a-1,a+2,a-2,p-b],v=>v>1&&v<p-1&&v!==b)},
  inv3:()=>{const p=pick([23,29,31,37,41]),b=ri(3,14),a=inv(b,p);return mk('inv',[b,p],`Inverzní prvek modulo ${p}`,`${b}^{−1} mod ${p}`,a,[p-a,a+1,a-1,a+3,a-3,p-b],v=>v>1&&v<p-1&&v!==b,1)},
  mer:()=>{const g=ri(3,8),x=ri(2,9),y=until(()=>ri(2,9),v=>v!==x&&gcd(v,x)===1),e=2**g-1;return mk('mer',[g*x,g*y],'Největší společný dělitel',`(2^{${g*x}} − 1, 2^{${g*y}} − 1)`,e,[2**(g+1)-1,2**(g-1)-1,2**(g+2)-1,2**(g-2)-1],v=>v>0&&Number.isInteger(Math.log2(v+1)),0,`NSD je 2^{${g}} − 1 = ${e}`)},
  sig:()=>{const n=until(()=>ri(24,130),n=>tau(n)>5&&top_(n)<12),a=sig(n);return mk('sig',[n],'Součet všech kladných dělitelů',`σ(${n})`,a,[a-n,a+6,a-6,a+12,a-12,a+n/2],v=>v>n)},
  cub:()=>{const n=ri(4,14),t=n*(n+1)/2,a=t*t;return mk('cub',[n],'Součet třetích mocnin',`1³ + 2³ + … + ${n}³`,a,[(t+1)**2,(t-1)**2,(t-n)**2,(t+n+1)**2,a+100,a-t])},
  two:()=>{const n=ri(18,130),a=leg(n,2);return mk('val',[n],'Exponent dvojky v prvočíselném rozkladu',`v_{2}(${n}!)`,a,[Math.floor(n/2)+Math.floor(n/4),n-1,a+1,a-1,a+2,a-2])},
  fro:()=>{const x=ri(4,11),y=until(()=>ri(x+1,17),v=>gcd(v,x)===1),a=x*y-x-y;return mk('fro',[x,y],'Nejvyšší částka, kterou nejde zaplatit',`mince ${x} a ${y}`,a,[a+1,a-1,x*y-x,x*y-y,a-x,a-y,a+2],v=>v>y,0,`Nejvyšší nezaplatitelná částka mincemi ${x} a ${y} je ${a}`)},
  pro:()=>{const m=pick([9,11]),v=()=>until(()=>ri(12,98),z=>z%m>1),x=v(),y=v(),z=v(),a=x*y*z%m;return a?mk('pro',[x,y,z,m],'Zbytek po dělení '+m,`${x} · ${y} · ${z} mod ${m}`,a,[1,2,3,4,5,6,7,8,9,10],v=>v>0&&v<m,1):Q.pro()},
  lat:()=>{const x=ri(3,5),y=ri(x,7),a=C(x+y,x);return mk('lat',[x,y],'Počet nejkratších cest z rohu do rohu',`mřížka ${x} × ${y}`,a,[C(x+y-1,x),C(x+y+1,x),C(x+y,x-1),a+x+y,a-x-y,a+10],v=>v>9&&v<a*2.2,0,`Nejkratších cest v mřížce ${x} × ${y} je ${a}`)},
  las:()=>{const b=pick([7,43,57,93,11,21,31,41,61,71,81,9]),n=ri(12,199),a=pw(b,n,100);return mk('pow',[b,n,100],'Zbytek po dělení 100',`${b}^{${n}} mod 100`,a,[pw(b,n+1,100),pw(b,n+2,100),pw(b,n+3,100),(a+20)%100,(a+80)%100,(a+40)%100,100-a],v=>v>0&&v<100&&v%2===1)},
  crt:()=>{const[m,n]=pick([[5,7],[5,9],[7,9],[7,11],[5,11],[8,11],[3,11],[7,8]]),z=ri(Math.max(m,n)+1,m*n-1),i=z%m,j=z%n;return mk('crt',[i,m,j,n],'Nejmenší kladné x',`x ≡ ${i} (${m}),  x ≡ ${j} (${n})`,z,[z+m,z-m,z+n,z-n,z+2*m,z-2*m],v=>v>0&&v<m*n,1.5,`x ≡ ${i} (mod ${m}) a x ≡ ${j} (mod ${n}) dává x = ${z}`)},
  fib:()=>{const g=ri(4,12),x=ri(2,6),y=until(()=>ri(2,7),v=>v!==x&&gcd(v,x)===1),a=F(g);return mk('fib',[g*x,g*y],'NSD Fibonacciho čísel (1, 1, 2, 3, 5, …)',`(F_{${g*x}}, F_{${g*y}})`,a,[F(g+1),F(g-1),F(g+2),F(g-2)],v=>v>0,.5,`NSD je F_{${g}} = ${a}`)},
  sq1:()=>{const n=until(()=>2**ri(0,4)*pick([1,3,9])*pick([1,5,7])*pick([1,11,13,1]),n=>n>20&&n<1000&&fac(n).length>1),a=Array.from({length:n},(_,i)=>i).filter(x=>x*x%n===1).length;return mk('sq1',[n],'Počet řešení modulo '+n,`x² ≡ 1 (mod ${n})`,a,[a*2,a/2,a*4,a/4],v=>v>0&&Number.isInteger(Math.log2(v)),0,`Počet řešení x² ≡ 1 (mod ${n}) je ${a}`)},
  bar:()=>{const k=pick([3,3,4]),z=pick([0,1]),n=k===3?ri(6,16):ri(5,9),f=(n,z)=>z?C(n-1,k-1):C(n+k-1,k-1),a=f(n,z),s=(k===3?'a + b + c':'a + b + c + d')+' = '+n;return mk('bar',[k,n,z],z?'Počet řešení v kladných celých číslech':'Počet řešení v nezáporných celých číslech',s,a,[f(n,1-z),f(n+1,z),f(n-1,z),a+n,a-n],v=>v>0,.5,`Počet řešení ${s} v ${z?'kladných':'nezáporných'} číslech je ${a}`)},
  ord:()=>{const p=pick([7,11,13,17,19]),b=until(()=>ri(2,p-2),v=>ord(v,p)<p-1||Math.random()<.25),a=ord(b,p);return mk('ord',[b,p],'Nejmenší kladné n',`${b}^{n} ≡ 1 (mod ${p})`,a,divs(p-1),v=>v>1&&(p-1)%v===0,1,`Řád čísla ${b} modulo ${p} je ${a}`)},
  wil:()=>{const p=pick([11,13,17,19,23,29,31,37]),r=pick([2,3,3,4,4]);let a=1;for(let i=2;i<=p-r;i++)a=a*i%p;return mk('wil',[p,r],'Zbytek po dělení '+p,`${p-r}! mod ${p}`,a,[p-a,1,p-1,(p-1)/2,(p+1)/2,a+1,a-1,2],v=>v>0&&v<p,.5)},
  tow:()=>{const m=pick([7,11,13]),b=ri(2,m-2),n=ri(2,5),d=ri(3,9);if(ord(b,m)<3)return Q.tow();const e=pw(n,d,m-1),a=pw(b,e,m);return mk('tow',[b,n,d,m],'Zbytek po dělení '+m,`${b}^{${n}^{${d}}} mod ${m}`,a,[pw(b,n*d,m),pw(b,e+1,m),pw(b,e+2,m),pw(b,e+3,m),m-a],v=>v>0&&v<m,1)},
  kum:()=>{const n=ri(20,127),a=pop(n);return mk('kum',[n],'Exponent dvojky v prvočíselném rozkladu',`v_{2}[${2*n},${n}]`,a,[a+1,a-1,a+2,a-2],v=>v>0,.5)},
  alt:()=>{const n=ri(10,60),a=n*(n+1)/2;return mk('alt',[n],'Střídavý součet čtverců',`${n}² − ${n-1}² + ${n-2}² − … ${n%2?'+':'−'} 1²`,a,[a-n,a+n+1,a+n,a-n+1])},
  vi3:()=>{const s=ri(3,8),p=until(()=>ri(1,9),p=>s*s>=4*p),a=s**3-3*s*p;return mk('vi3',[s,p],`Kořeny u, v rovnice x² − ${s}x + ${p} = 0`,'u³ + v³',a,[s**3-s*p,s**3-2*s*p,s**3-4*s*p,a+s,a-s,a-p,a+p],v=>v>0,0,`Pro x² − ${s}x + ${p} = 0 je u³ + v³ = ${a}`)},
};
/* jednoduché počty z hlavy */
const near=a=>[a+1,a-1,a+2,a-2,a+10,a-10,a+3,a-3];
Object.assign(Q,{
  plus:()=>{const x=ri(6,29),y=ri(4,19),a=x+y;return mk('plus',[x,y],'Sčítání',`${x} + ${y}`,a,near(a))},
  minus:()=>{const y=ri(3,14),a=ri(4,25),x=a+y;return mk('minus',[x,y],'Odčítání',`${x} − ${y}`,a,near(a))},
  krat:()=>{const x=ri(2,9),y=ri(2,9),a=x*y;return mk('krat',[x,y],'Malá násobilka',`${x} · ${y}`,a,[a+x,a-x,a+y,a-y,a+2*x,a-2*y])},
  krat10:()=>{const x=ri(2,9),y=ri(2,9)*10,a=x*y;return mk('krat10',[x,y],'Násobení',`${x} · ${y}`,a,[a+y,a-y,a+10,a-10,a+20,a-20])},
  deleno:()=>{const y=ri(2,9),a=ri(2,10),x=a*y;return mk('deleno',[x,y],'Dělení',`${x} : ${y}`,a,[a+1,a-1,a+2,a-2])},
  pul:()=>{const a=ri(6,50),x=2*a;return mk('pul',[x],'Polovina',`${x} : 2`,a,[a+1,a-1,a+5,a-5,a+10,a-10])},
  mocnina:()=>{const x=ri(2,10),a=x*x;return mk('mocnina',[x],'Druhá mocnina',`${x}²`,a,[a+x,a-x,(x+1)**2,(x-1)**2])},
  procenta:()=>{const[q,d]=pick([[10,10],[50,2],[25,4]]),a=ri(2,12)*(d===10?1:2),n=a*d;return mk('procenta',[q,n],'Procenta',`${q} % z ${n}`,a,[a+2,a-2,a*2,a+5,a-1,a+1])},
  krat5:()=>{const x=ri(11,19),y=pick([2,3,4,5]),a=x*y;return mk('krat5',[x,y],'Násobení',`${x} · ${y}`,a,[a+x,a-x,a+10,a-10,a+y,a-y])},
  rovnice:()=>{const m=pick([2,3,4,5]),a=ri(2,9),b=ri(1,9),v=m*a+b;return mk('rovnice',[m,b,v],'Kolik je x?',`${m}x + ${b} = ${v}`,a,[a+1,a-1,a+2,a-2],v=>v>0,2,`Pro ${m}x + ${b} = ${v} je x = ${a}`)}
});
const SETS=[
  ['plus','minus','krat','pul'],
  ['krat','deleno','krat10','mocnina','plus','minus'],
  ['procenta','krat5','rovnice','mocnina','krat10','deleno']];

/* ---------- kreslení: c je buď obrazovka, nebo právě pečený sprite ---------- */
let c=ctx,cache={},ck='';
const FONT='"Avenir Next","Segoe UI",Roboto,sans-serif',TAU=Math.PI*2;
const bake=(w,h,f)=>{const e=document.createElement('canvas'),k=Math.min(2.6,cv._k||1),o=c;e.width=Math.ceil(w*k);e.height=Math.ceil(h*k);c=e.getContext('2d');c.scale(k,k);f();c=o;return{e,w:e.width/k,h:e.height/k,k}};
const spr=(n,w,h,f)=>cache[n]||(cache[n]=bake(w,h,f));
const put=(s,x,y,z=1,al=1)=>{if(al<=0)return;if(al<1)ctx.globalAlpha=al;ctx.drawImage(s.e,x,y,s.w*z,s.h*z);if(al<1)ctx.globalAlpha=1};
const rep=(s,per,k,y,al)=>{for(let x=-((sc*k)%per);x<W;x+=per)put(s,x,y,1,al)};
const wrapX=(x,per,pad)=>((x%per)+per)%per-pad;
const ci=(x,y,r,f)=>{c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);c.fillStyle=f;c.fill()};
const re=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
const po=(p,f)=>{c.beginPath();for(let i=0;i<p.length;i+=2)c[i?'lineTo':'moveTo'](p[i],p[i+1]);c.closePath();c.fillStyle=f;c.fill()};
const ln=(p,col,lw=2)=>{c.beginPath();for(let i=0;i<p.length;i+=2)c[i?'lineTo':'moveTo'](p[i],p[i+1]);c.strokeStyle=col;c.lineWidth=lw;c.lineCap=c.lineJoin='round';c.stroke()};
const box=(x,y,w,h,r,f,st,lw=2)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();if(f){c.fillStyle=f;c.fill()}if(st){c.strokeStyle=st;c.lineWidth=lw;c.stroke()}};
const lg=(x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);for(let i=0;i<s.length;i+=2)g.addColorStop(s[i],s[i+1]);return g};
const rg=(x,y,a,b,...s)=>{const g=c.createRadialGradient(x,y,a,x,y,b);for(let i=0;i<s.length;i+=2)g.addColorStop(s[i],s[i+1]);return g};
const h=i=>{const s=Math.sin(i*127.1+11.7)*43758.5453;return s-Math.floor(s)};
const tx=(s,x,y,z,col,al='center',w=700)=>{c.font=`${w} ${z}px ${FONT}`;c.textAlign=al;c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y)};
/* vzorce: ^{..} horní index, _{..} dolní index, [n,k] kombinační číslo */
const endOf=(s,i)=>{let d=1;while(d){i++;if(s[i]==='{')d++;if(s[i]==='}')d--}return i};
function fm(s,x,y,z,col,on){let run='';const x0=x,flush=()=>{if(!run)return;c.font=`700 ${z}px ${FONT}`;if(on){c.textAlign='left';c.textBaseline='middle';c.fillStyle=col;c.fillText(run,x,y)}x+=c.measureText(run).width;run=''};
  for(let i=0;i<s.length;i++){const q=s[i];
    if((q==='^'||q==='_')&&s[i+1]==='{'){flush();const e=endOf(s,i+1);x+=1+fm(s.slice(i+2,e),x+1,y+(q==='^'?-z*.36:z*.26),z*.68,col,on);i=e}
    else if(q==='['){flush();const e=s.indexOf(']',i),[n,k]=s.slice(i+1,e).split(','),u=z*.74,nw=fm(n,0,0,u),kw=fm(k,0,0,u),w=Math.max(nw,kw),p=z*.26;
      if(on){fm(n,x+p+(w-nw)/2,y-z*.39,u,col,1);fm(k,x+p+(w-kw)/2,y+z*.42,u,col,1);c.strokeStyle=col;c.lineWidth=2.4;c.lineCap='round';for(const[a,b]of[[x+p*.8,x-p*.3],[x+p*1.2+w,x+p*2.3+w]]){c.beginPath();c.moveTo(a,y-z*.76);c.quadraticCurveTo(b,y,a,y+z*.76);c.stroke()}}
      x+=w+2*p;i=e}
    else run+=q}
  flush();return x-x0}
const mid=(s,x,y,z,col,max)=>{let w=fm(s,0,0,z);if(w>max){z*=max/w;w=max}fm(s,x-w/2,y,z,col,1)};
const SUP={'−':'⁻'},SUB={};[...'⁰¹²³⁴⁵⁶⁷⁸⁹'].forEach((q,i)=>SUP[i]=q);[...'₀₁₂₃₄₅₆₇₈₉'].forEach((q,i)=>SUB[i]=q);
const plain=s=>{const m=(t,M,b)=>[...t].every(q=>M[q])?[...t].map(q=>M[q]).join(''):b+(t.length>1?`(${t})`:t);let o;do{o=s;s=s.replace(/([\^_])\{([^{}]*)\}/g,(_,k,t)=>k==='^'?m(t,SUP,'^'):m(t,SUB,'_'))}while(s!==o);return s.replace(/\[(\d+),(\d+)\]/g,'($1 nad $2)').replace(/  +/g,' ')};

/* ---------- texty ---------- */
const WRONG=['Model s naprostou jistotou odpověděl {y}. Halucinace. {e}.','Investor se zeptal na matiku a pak si vzpomněl, že má jiný meeting. {e}, ne {y}.','Agent smazal produkční databázi a nechal v ní jen vzkaz: {e}.','Demo spadlo přímo na pódiu. {e}, ne {y}.','Na benchmarku 99 %, v produkci {y}. {e}.','Pivot rovnou do zdi. {e}, ne {y}.','Akcelerátor děkuje za přihlášku. {e}, ne {y}.','Due diligence odhalila drobnost: {e}. Tobě vyšlo {y}.','Natrénováno na {y}. Overfitting, brácho. {e}.','Olympijská komise strhla sedm bodů ze sedmi. {e}, ne {y}.'],
CRASH=['Move fast and break things. Rozbila se raketa. {e}.','Hardware is hard. Zeď taky. {e}.','Matika možná dobrá, parkování horší. {e}.','Raketa se pokusila o disrupci zdiva. {e}.','Autopilot tvrdil, že tam žádná zeď není. {e}.','Tohle v pitch decku nebylo. {e}.'],
FALL=['Runway došla dřív než nápady. {e}.','Burn rate 100 %, výška nula. {e}.','Gravitace nemá zkušební verzi zdarma. {e}.','Hockey stick graf, jen vzhůru nohama. {e}.','Tvrdé přistání, brácho. Investoři tomu říkají učení. {e}.'],
YES=['Investor kývl!','Product-market fit!','Term sheet!','Graf roste!','Ship it!','Q.E.D.','Plný počet bodů!','Moat nalezen!','Churn nula!'];

/* ---------- stav ---------- */
const RX=98,R=10,TOP=120,BOT=606,WW=60,GR=850,FL=-275,VT=430;
/* s každými dvěma prohrami (G.ease 0 až 4) přibývá čas i šířka mezer */
const ST=[{n:3,T:10,v:125,gap:120,amp:0,cash:5e5},{n:4,T:11,v:128,gap:116,amp:0,cash:15e6},{n:5,T:12,v:130,gap:118,amp:5,cash:7e9}];
let L,lv=0,y,vy,on,sc=0,walls,cur,idx,bag,pops,puffs,sq,fl,dead,end,flash,prev,seen,tick,bills,fw,ring;
const now=()=>performance.now()/1000;
const gapY=(w,i)=>w.c[i]+Math.sin(w.t*1.3+i*.9+w.ph)*L.amp;
const money=v=>v>=1e9?(v/1e9).toFixed(1).replace('.',',')+' mld. $':v>=1e8?Math.round(v/1e6)+' mil. $':v>=1e6?(v/1e6).toFixed(1).replace('.',',')+' mil. $':Math.round(v/1000)+' tis. $';
function nextWall(){if(!bag.length){bag=shuffle(SETS[lv]);if(bag.at(-1)===prev)bag.unshift(bag.pop())}prev=bag.pop();
  let q;do q=Q[prev]();while(seen.has(q.q+q.l));seen.add(q.q+q.l);
  const T=L.T+q.x+(walls.length?0:1.5),j=L.amp?0:rnd(-12,12);
  cur={q,T,t:0,x:RX+L.v*T,c:[204+j,362+j,520+j],ph:rnd(0,6),tip:pick(q.o),done:0,help:S.fails>=2,sp:bake(384,88,()=>{mid(q.l,192,15,16,'#ffd98a',378);mid(q.q,192,53,34,'#fff8e7',374)})};walls.push(cur);tick=3}
function flap(){if(dead||end)return;if(!on){on=1;nextWall();beep(130,.5,'sawtooth',.05)}vy=FL;sq=1;fl=1;beep(300,.07,'triangle',.07);beep(430,.06,'sine',.06,.03);
  for(let i=0;i<4;i++)puffs.push({x:RX-20,y:y+rnd(-3,5),vx:-L.v*.6-rnd(0,60),vy:rnd(10,70),t:.5,m:.5,r:rnd(3,6)})}
function die(list,w,yours){if(dead)return;dead=now();const e=plain(w.q.r),m=pick(list).replace('{e}',()=>e).replace('{y}',()=>yours);w.shown=1;if(yours!=null)w.bad=w.q.o.indexOf(yours);
  burst(RX,y,'#ff8a3c',26);burst(RX,y,'#ffe08a',16);burst(RX,y,'#9aa4b5',12);beep(90,.45,'sawtooth',.1);beep(55,.6,'square',.07,.05);
  S.cp=[lv,idx];lose(`${m} (${idx+1}. zeď z ${L.n}${idx?', pokračuješ od ní':''})`)}

/* ---------- kulisy ---------- */
const stars=(n,y0,y1,s,al)=>{for(let i=0;i<n;i++){const r=.4+h(i+s)*1.2;ci(h(i+s+50)*W,y0+h(i+s+90)*(y1-y0),r,`rgba(255,248,231,${al*(.35+h(i+s+7)*.65)})`)}};
const cloudS=(n,hi,lo)=>spr('cloud'+n+hi,190,100,()=>{const B=[[[40,62,22],[72,46,31],[108,50,27],[140,63,20]],[[34,66,17],[62,54,25],[96,42,34],[134,58,25],[158,68,14]],[[44,58,26],[86,56,29],[122,48,30],[152,64,18]]][n];
  const sh=(dx,dy,g,f)=>{c.beginPath();for(const[a,b,r]of B){c.moveTo(a+dx+r+g,b+dy);c.arc(a+dx,b+dy,r+g,0,TAU)}c.rect(B[0][0],62+dy,B.at(-1)[0]-B[0][0],20);c.fillStyle=f;c.fill()};sh(0,0,0,lg(0,20,0,86,0,hi,.55,hi,1,lo));c.save();c.globalCompositeOperation='source-atop';for(const[a,b,r]of B){ci(a-r*.2,b-r*.25,r*.75,rg(a-r*.2,b-r*.25,1,r*.75,0,'#ffffff66',1,'#ffffff00'))}c.restore()});
const hills=(n,per,yb,amp,f,s)=>spr(n,per+1,170,()=>{c.beginPath();c.moveTo(0,170);for(let x=0;x<=per+1;x+=4){const u=x/per*TAU;c.lineTo(x,yb-amp*(.55*Math.sin(u+s)+.3*Math.sin(3*u+s*2)+.15*Math.sin(7*u+s)))}c.lineTo(per+1,170);c.closePath();c.fillStyle=f();c.fill()});
/* město 620 x 230, zem na y=210 */
const city=(n,col,col2,lit,haze)=>spr(n,620,230,()=>{for(let i=0;i<26;i++){const x=i*24-2,w=20+h(i+40)*8,hh=26+h(i+3)*70*(1-Math.abs(i-14)/22);re(x,210-hh,w,hh+20,lg(x,0,x+w,0,0,col2,1,col));if(h(i+9)>.6)re(x+w*.3,204-hh,w*.35,7,col);for(let a=0;a<3;a++)for(let b=0;b<hh/9-1;b++)if(h(i*31+a*7+b*3)>.48)re(x+4+a*6.4,215-hh+b*9,2.8,4.4,h(i+a+b*5)>.8?'#bfe8ff':lit)}
  po([286,210,321,18,323,18,358,210],lg(286,0,358,0,0,col2,1,col));po([303,120,297,152,306,152],col2);po([341,120,347,152,338,152],col);ln([322,20,322,4],col2,2);for(let i=0;i<15;i++){const q=i*11;re(320-i*1.7,46+q,4+i*3.4,3.4,h(i+77)>.3?lit:'#0000')}ci(322,5,2.4,'#ff6a5a');
  c.beginPath();c.moveTo(424,210);c.lineTo(426,74);c.quadraticCurveTo(445,24,464,74);c.lineTo(466,210);c.closePath();c.fillStyle=lg(424,0,466,0,0,col2,1,col);c.fill();for(let i=0;i<15;i++)re(431,76+i*9,28,2.6,h(i+17)>.25?lit:'#0000');for(let i=0;i<4;i++)re(436+i*5,52,2,18,'#bfe8ff99');
  for(const s of[-1,1])ln([96+s*18,206,96+s*7,96,96+s*11,40,96+s*10,14],col2,2.6);ln([96,206,96,20],col2,2);for(const q of[60,96,140])ln([84,q,108,q],col2,2.4);ci(86,13,2,'#ff6a5a');ci(106,13,2,'#ff6a5a');
  re(0,120,620,110,lg(0,120,0,215,0,haze+'00',1,haze+'cc'))});
/* most 1000 x 400, pilíře 210 a 600 */
const bridge=(n,deck,fog)=>spr(n,1000,400,()=>{const A='#e4553a',B='#a8321f',D='#6f2017',T=[210,600],top=34;
  const curve=(a,b,ya,yb,s)=>x=>{const t=(x-a)/(b-a);return ya+(yb-ya)*t+s*4*t*(1-t)};
  const sp=[[20,210,deck,top,26],[210,600,top,top,deck-top-14],[600,790,top,deck,26]];
  if(!fog)for(const[x,w,hh]of[[0,60,60],[760,250,92]]){c.beginPath();c.moveTo(x-20,deck+120);c.quadraticCurveTo(x+w*.45,deck-hh,x+w+20,deck+120);c.fillStyle=lg(0,deck-40,0,deck+110,0,'#4b2c5e',1,'#2a1a44');c.fill()}
  for(const q of sp){const f=curve(...q);c.strokeStyle='#e4553a99';c.lineWidth=1;c.beginPath();for(let x=q[0]+6;x<q[1];x+=11){c.moveTo(x,f(x));c.lineTo(x,deck)}c.stroke();const p=[];for(let i=0;i<=40;i++){const x=q[0]+(q[1]-q[0])*i/40;p.push(x,f(x))}ln(p,D,5.5);ln(p,A,3.4);for(let i=1;i<27;i++){const x=q[0]+(q[1]-q[0])*i/27;ci(x,f(x)+3.4,1.9,['#ffe08a','#ff8f8f','#9df0b0','#8fd0ff'][i%4])}}
  re(10,deck,790,5,A);re(10,deck+5,790,5,B);re(10,deck+10,790,2,D);c.strokeStyle=B;c.lineWidth=1.6;c.beginPath();for(let x=10;x<796;x+=13){c.moveTo(x,deck+11);c.lineTo(x+6.5,deck+20);c.lineTo(x+13,deck+11)}c.stroke();re(10,deck+20,790,2.4,B);
  for(let x=24;x<790;x+=34){ln([x,deck,x,deck-9],'#ffd9a0aa',1);ci(x,deck-10,1.8,'#fff0b8')}
  for(const x of T){for(const s of[-1,1]){const l=x+s*13-5.5;re(l,top-6,11,366,lg(l,0,l+11,0,0,'#f0704f',.5,A,1,B));re(l-1.5,top+90,14,280,lg(l-1.5,0,l+12.5,0,0,'#f0704f',.5,A,1,B));re(l-3,deck+30,17,240,lg(l-3,0,l+14,0,0,A,1,D))}
    for(let i=0;i<4;i++){const q=top+6+i*(deck-top-20)/4;re(x-10,q,20,15-i,B);re(x-10,q,20,3,A);for(let j=0;j<4;j++)re(x-8+j*4.6,q+5,2,7,D)}re(x-10,deck+42,20,9,B);ln([x-8,deck+52,x+8,deck+88],B,3);ln([x+8,deck+52,x-8,deck+88],B,3);re(x-21,top-9,42,4,A)}
  c.globalCompositeOperation='source-atop';re(0,0,1000,400,fog?'#aebbdc66':'#7b3c7c5c')});/* vzdušný opar, ať most není k záměně se zdí */
const HC=['#eab3c0','#9fd0dc','#f3d89a','#b4d6a6','#c8b2e6','#f0b48c'];
const houses=()=>spr('houses',312,60,()=>{for(let n=0;n<6;n++){const x=n*52,q=HC[n];re(x,24,52,40,'#2a1c40');re(x+2,24,48,40,lg(x,0,x+50,0,0,q,1,q+'aa'));po([x-1,27,x+26,4,x+53,27],'#4b2f48');po([x+7,27,x+26,11,x+45,27],q);po([x-1,27,x+26,4,x+53,27,x+49,27,x+26,8,x+3,27],'#fff');
  ci(x+26,20,3.4,'#4b2f48');ci(x+26,20,2.5,'#ffe9a8');for(const a of[7,21,35]){box(x+a,30,11,24,2,'#fffc');re(x+a+1.6,32,7.8,22,lg(0,32,0,54,0,'#ffe8a0',1,'#f7b25a'));ln([x+a+5.5,32,x+a+5.5,54],'#fff',1)}
  ci(x+26,43,4.6,'#2f7a45');ci(x+26,43,2.2,'#ffe8a0');ci(x+26,47,1.4,'#e0303f')}});
const car=()=>spr('car',74,36,()=>{box(3,8,68,20,4,'#a52a34');box(1,4,72,6,3,'#f3e3c0');box(6,11,62,9,2,'#3a2030');for(let i=0;i<5;i++)box(9+i*12,12,9,7.4,1.4,'#ffe9a8');re(3,21,68,3,'#f2c65a');for(const x of[16,58]){ci(x,29,4.6,'#2a1c30');ci(x,29,1.8,'#c9b89a')}for(const[x,q]of[[13,'#f6cda6'],[37,'#e0ac80'],[50,'#f6cda6']]){ci(x,16,2.6,q);po([x-3,14.4,x+3,14.4,x+1,10.5],'#e0303f')}ci(71,16,2.2,'#fff6c0');for(let i=0;i<9;i++)ci(6+i*8,9.6,1.2,['#7df0a0','#ffd35a','#ff8f8f'][i%3])});
const sleigh=()=>spr('sleigh',150,46,()=>{const K='#120d2c';for(const x of[72,98,124]){c.fillStyle=K;c.beginPath();c.ellipse(x,24-(x-72)*.12,9,4,-.15,0,TAU);c.fill();const v=24-(x-72)*.12;ln([x+7,v-2,x+11,v-8],K,3);c.beginPath();c.ellipse(x+13,v-9,3.6,2,.3,0,TAU);c.fill();ln([x+10,v-10,x+8,v-16,x+11,v-19],K,1.2);ln([x+11,v-10,x+13,v-17],K,1.2);ln([x-5,v+2,x-10,v+10],K,1.6);ln([x+5,v+2,x+11,v+9],K,1.6)}ln([40,22,126,14],K,1);c.fillStyle=K;c.beginPath();c.moveTo(8,14);c.quadraticCurveTo(12,34,24,34);c.lineTo(40,34);c.quadraticCurveTo(48,30,46,20);c.lineTo(38,26);c.lineTo(16,24);c.closePath();c.fill();ln([6,38,44,39,51,33],K,2);ci(30,18,7,K);ci(30,9,4,K);po([26,8,34,7,24,1],K);ci(14,17,7,K);ci(139,7,2.2,'#ff5a4a')});
const skyS=n=>spr('sky'+n,W,H,()=>{const G_=[['#1b1a4a','#7a3f86','#e0708a','#ffc07a'],['#0f1236','#3a2a72','#a24f92','#f08a70'],['#33427f','#7388bd','#b9c6e0','#f3eee6'],['#1b1f5a','#54549c','#a78fc4','#f0c6c4'],['#05050f','#0e0b2a','#1d1550','#3a2a7a'],['#07030f','#1c0b33','#3c1760','#7a2a7c']][n];
  re(0,0,W,H,lg(0,TOP-20,0,560,0,G_[0],.4,G_[1],.75,G_[2],1,G_[3]));
  if(n<2){stars(60,TOP,330,n*300,n?.9:.45);for(let i=0;i<11;i++){const yy=300+h(i+n*20)*170,w=60+h(i+5)*150,x=h(i+31+n)*W;c.fillStyle=rgb(n?'255,150,150':'255,214,170',.16);c.beginPath();c.ellipse(x,yy,w,2.5+h(i)*5,0,0,TAU);c.fill()}}
  else if(n===3)stars(40,TOP,300,500,.5);
  else if(n>3){const nb=(x,y,r,q)=>re(0,0,W,H,rg(x,y,4,r,0,q,1,q.slice(0,7)+'00'));for(let i=0;i<9;i++)nb(h(i+n*9)*W,180+h(i+61+n)*320,70+h(i+8)*130,['#7b3fbf33','#2090b02e','#d0508a2a','#3f5fd030'][i%4]);
    c.save();c.translate(200,330);c.rotate(-.5);for(let i=0;i<420;i++){const a=(h(i)-.5)*640,b=(h(i+500)-.5)*(h(i+900))*190;ci(a,b,.3+h(i+77)*.8,`rgba(255,240,255,${.2+h(i+3)*.45})`)}c.restore();stars(70,TOP,600,n*70,.95)}});
const rgb=(s,a)=>`rgba(${s},${a})`;
const pr=()=>clamp((idx+(cur?cur.t/cur.T:0))/L.n,0,1);
const moonS=()=>spr('moon',120,120,()=>{re(0,0,120,120,rg(60,60,26,60,0,'#fff4d855',1,'#fff4d800'));ci(60,60,31,rg(50,50,4,42,0,'#fffdf0',.7,'#ded9ee',1,'#a7a2c8'));for(const[a,b,r]of[[50,50,6],[70,66,8],[62,44,4],[46,72,5],[74,50,3]]){ci(a,b,r,'#bdb8d6aa');ci(a+1,b+1,r*.8,'#d6d2e6aa')}});
const santa=(yy,k)=>{const x=wrapX(G.t*k-120,1100,160);if(x<W)put(sleigh(),x,yy+Math.sin(G.t*2)*7,.72,.9)};
const birds=yy=>{for(let i=0;i<4;i++){const x=wrapX(W-sc*.4+i*34,760,90),f=Math.sin(G.t*8+i*2)*5,q=yy+(i%2)*15+Math.sin(G.t+i)*5;ln([x-8,q-f,x,q,x+8,q-f],'#fff4e4cc',2)}};
const snow=(n,k,al)=>{for(let i=0;i<n;i++){const z=.5+h(i)*1;ci(wrapX(h(i+30)*460-sc*k*z+Math.sin(G.t+i)*9,460,30),TOP+((h(i+60)*500+G.t*34*z)%500),1+z*1.3,rgb('255,255,255',al*z))}};
function back(){const p=pr();c=ctx;put(skyS(lv*2),0,0);put(skyS(lv*2+1),0,0,1,p);
  if(lv===0){const sy=398+p*62;put(spr('sun',300,300,()=>{re(0,0,300,300,rg(150,150,10,150,0,'#fff2c0',.2,'#ffd98ab0',.5,'#ffb06a44',1,'#ffb06a00'));ci(150,150,33,rg(140,136,3,40,0,'#fffbe8',1,'#ffe39a'))}),140,sy-150);
    santa(182,46);for(let i=0;i<4;i++)put(cloudS(i%3,'#ffd9cc','#d58aa8'),wrapX(h(i+4)*640-sc*(.05+i*.012),640,190),150+h(i+20)*110,.55+h(i)*.4,.55);
    rep(hills('h0',800,70,34,()=>lg(0,20,0,150,0,'#8a4a88',1,'#c06a88'),1),800,.07,440);rep(city('c0','#3f2560','#5d3878','#ffdf90','#e08a80'),620,.15,308);
    put(spr('water',W,130,()=>{re(0,0,W,130,lg(0,0,0,120,0,'#f09a78',.25,'#a85f86',1,'#2b2256'));for(let i=0;i<46;i++)ln([h(i)*W,3+h(i+9)*112,h(i)*W+14+h(i+4)*34,3+h(i+9)*112],rgb(i%3?'255,214,170':'60,30,90',.16),1.6)}),0,512);
    for(let i=0;i<13;i++){const yy=516+i*6.6,w=10+i*2.2+h(i)*20,o=Math.sin(G.t*1.7+i*1.3)*7;ln([290-w+o,yy,290+w+o,yy],`rgba(255,232,170,${.5-i*.028})`,2.2)}
    birds(262);{const x=wrapX(120-sc*.24,900,80),q=531+Math.sin(G.t*1.4)*1.5;if(x<W+30){po([x-15,q,x+15,q,x+10,q+6,x-11,q+6],'#fff4e4');po([x-1,q-2,x-1,q-29,x+14,q-2],'#fff');po([x-4,q-2,x-4,q-23,x-13,q-2],'#ff8f7a')}}
    rep(bridge('b0',236,0),1000,.33,262);snow(18,.7,.45);
    {const x=wrapX(G.t*62-sc*.35,980,90);rep(houses(),312,1,592);if(x<W)put(car(),x,608+Math.sin(G.t*9)*.5,.92)}re(0,638,W,4,'#2a1c40');for(let i=0;i<14;i++){const x=wrapX(i*30-sc,420,10);ci(x,619+Math.sin(i*3)*2,2.4,['#ff6a6a','#7de08a','#ffd35a','#7fc4ff'][(i+Math.floor(G.t*2.5))%4])}}
  else if(lv===1){put(moonS(),252,150);santa(196,40);
    for(let i=0;i<5;i++)put(cloudS(i%3,'#e8ecf8','#a9b4d6'),wrapX(h(i+4)*700-sc*(.07+i*.02),700,190),170+h(i+20)*210,.6+h(i)*.6,.6);
    rep(city('c1','#6673a8','#7f8cbc','#ffeebc','#cdd3e6'),620,.13,366);birds(300);
    for(let i=0;i<8;i++)put(cloudS(i%3,'#e4e9f4','#b8c2dc'),wrapX(i*104-sc*.2,832,190),478+h(i)*26,1.15);
    rep(bridge('b1',210,1),1000,.34,352);
    for(let i=0;i<8;i++)put(cloudS((i+1)%3,'#f3f6fc','#c6cfe4'),wrapX(i*98-sc*.55,784,210),532+h(i+7)*18+Math.sin(G.t*.8+i)*4,1.25);
    snow(24,.8,.6);for(let i=0;i<8;i++)put(cloudS(i%3,'#ffffff','#d8dff0'),wrapX(i*92-sc,736,210),574+h(i+3)*8,1.2)}
  else{for(let i=0;i<34;i++){const k=.05+h(i+200)*.3;ci(wrapX(h(i)*W-sc*k,W,0),TOP+h(i+70)*480,.7+k*5*h(i+5),`rgba(255,255,255,${.5+.45*Math.sin(G.t*(1+h(i)*2)+i)})`)}
    const m=wrapX(300-sc*.03,620,130);put(moonS(),m,150,1.1);santa(206,52);
    {const q=(G.t%6.5)/.7;if(q<1){const n=Math.floor(G.t/6.5),x=380-q*260,yy=150+h(n)*140+q*90;ln([x,yy,x+46,yy-16],`rgba(255,255,255,${.8*(1-q)})`,2.4)}}
    const pl=wrapX(620-sc*.05,900,110);if(pl<W)put(spr('planet',120,90,()=>{c.save();c.translate(60,45);c.rotate(-.35);c.strokeStyle='#e7c08a99';c.lineWidth=6;c.beginPath();c.ellipse(0,0,48,12,0,Math.PI,TAU);c.stroke();ci(0,0,25,lg(0,-25,0,25,0,'#ffb98a',.4,'#e07a7a',.6,'#f0a080',1,'#7a3a78'));c.beginPath();c.ellipse(0,0,48,12,0,0,Math.PI);c.stroke();c.restore()}),pl,250);
    const st=spr('station',210,140,()=>{c.translate(105,70);for(const s of[-1,1]){re(s>0?40:-98,-15,58,30,lg(0,-15,0,15,0,'#5f97ea',1,'#2a4f9c'));c.strokeStyle='#bcd6ff99';c.lineWidth=1;for(let i=0;i<=6;i++){const x=(s>0?40:-98)+i*58/6;c.beginPath();c.moveTo(x,-15);c.lineTo(x,15);c.stroke()}ln([s*20,0,s*98,0],'#d9deee',2.4)}
      c.strokeStyle='#8d96b4';c.lineWidth=9;c.beginPath();c.arc(0,0,33,0,TAU);c.stroke();c.strokeStyle='#dfe4f2';c.lineWidth=4;c.beginPath();c.arc(0,0,33,0,TAU);c.stroke();ln([-32,0,32,0],'#aab2cc',5);ln([0,-32,0,32],'#aab2cc',5);ci(0,0,14,rg(-4,-4,1,16,0,'#fff',1,'#9aa3c0'));box(-8,-5,16,10,2,'#12331f','#5a647f',1);tx('GPU',0,.6,6.6,'#7df0a0');for(let i=0;i<12;i++)ci(Math.cos(i*TAU/12)*33,Math.sin(i*TAU/12)*33,1.7,'#ffe9a8')});
    const x=wrapX(560-sc*.26,1000,190);if(x<W){ctx.save();ctx.translate(x+105,410+Math.sin(G.t*.7)*9);ctx.rotate(.22+Math.sin(G.t*.4)*.06);put(st,-105,-70);ctx.restore();ci(x+105,372+Math.sin(G.t*.7)*9,2.4,Math.sin(G.t*6)>0?'#ff6a6a':'#5a2030')}
    const au=spr('aurora',460,130,()=>{for(let x=0;x<460;x+=2){const q=90+((x-230)/210)**2*32-Math.sin(x*.045)*7-Math.sin(x*.11)*4,t=46+Math.sin(x*.07)*18+h(x)*12;re(x,q-t,2.4,t,lg(0,q-t,0,q,0,'#a06bff00',.45,'#7f8bff40',.85,'#6affc070',1,'#6affc000'))}});
    put(au,-30+Math.sin(G.t*.5)*16,470,1,.75+.2*Math.sin(G.t*.9));put(au,-30+Math.sin(G.t*.37+2)*24,480,1,.45+.25*Math.sin(G.t*1.3+1));
    put(spr('earth',W,190,()=>{const cy=650;re(0,0,W,190,rg(200,cy,590,650,0,'#8fdcffcc',.25,'#6fc4ff55',1,'#6fc4ff00'));ci(200,cy,600,rg(200,cy,500,600,0,'#071a44',.6,'#12408a',.93,'#3f9fe2',1,'#d4f5ff'));c.save();c.beginPath();c.arc(200,cy,597,0,TAU);c.clip();for(let i=0;i<9;i++){c.beginPath();c.ellipse(h(i+3)*W,64+h(i+8)*60,30+h(i)*46,5+h(i+5)*6,(h(i)-.5)*.2,0,TAU);c.fillStyle=i%2?'#3f9a6088':'#ffffff30';c.fill()}for(let i=0;i<150;i++){const a=Math.floor(h(i)*7)*62;ci(a+h(i+40)*46-10,74+h(i+90)*46,.5+h(i+2)*.9,'#ffdf90')}c.restore()}),0,496)}}

/* ---------- zdi ---------- */
const texS=()=>spr('tex',WW,560,()=>{if(lv===0){re(0,0,WW,560,lg(0,0,WW,0,0,'#ff8560',.12,'#ea5b3f',.6,'#d0452c',1,'#86281b'));for(let i=0;i<14;i++){const y=i*40;re(10,y+5,40,31,lg(0,y+5,0,y+36,0,'#8a2a1d',1,'#a93522'));ln([11,y+6,49,y+35],'#e4563b',5);ln([49,y+6,11,y+35],'#e4563b',5);ln([11,y+5,49,y+34],'#ff8a66',1.4);ci(30,y+20.5,5,'#e4563b');ci(30,y+20.5,2,'#ffc4a6');for(const q of[5,55])for(const r of[8,20,33])ci(q,y+r,1.5,'#ffc0a0')}}
  else if(lv===1){re(0,0,WW,560,lg(0,0,WW,0,0,'#a9bbdc',.12,'#7488b4',.6,'#566a99',1,'#2d3a63'));for(let i=0;i<28;i++)for(let j=0;j<4;j++){const a=h(i*7+j*3),x=6+j*12.6,y=i*20+4;re(x,y,9.6,13,a>.5?lg(0,y,0,y+13,0,'#fff3c4',1,'#ffc768'):lg(0,y,0,y+13,0,'#3a4a7a',1,'#22305a'));if(a>.93){ci(x+4.8,y+8,2.2,'#4a3050');re(x+2.4,y+10,4.8,3,'#4a3050')}if(a<.5)po([x,y+9,x+5,y,x+8,y,x,y+13],'#ffffff22')}for(let i=0;i<28;i++)re(0,i*20,WW,1.4,'#ffffff33')}
  else{re(0,0,WW,560,lg(0,0,WW,0,0,'#59658a',.1,'#323b58',.6,'#242b42',1,'#10141f'));re(0,0,2,560,'#7df0a0aa');re(WW-2,0,2,560,'#7df0a044');for(let i=0;i<24;i++){const y=i*23.33;box(5,y+2,50,19,3,'#0b0f1a','#56638a',1);if(i%3===2){for(const x of[17,37]){ci(x,y+11.5,7.4,'#1d2438');for(let a=0;a<6;a++)ln([x,y+11.5,x+Math.cos(a*1.05+i)*6.4,y+11.5+Math.sin(a*1.05+i)*6.4],'#5d6b94',1.6);ci(x,y+11.5,2,'#8fa0cc')}}else{for(let j=0;j<5;j++)re(31+j*4,y+6,2,11,'#3a4566');re(9,y+15,18,1.6,'#7df0a055')}}}});
const capS=n=>spr('cap'+n,WW+16,34,()=>{const y=n?6:10;c.save();box(4,y,WW+8,13,5,'#fff8e7');c.clip();for(let i=-1;i<8;i++)po([i*14-2,y+13,i*14+6,y,i*14+13,y,i*14+5,y+13],'#d9313f');re(0,y,90,4,'#ffffff55');re(0,y+9,90,4,'#00000022');c.restore();box(4,y,WW+8,13,5,null,'#5a1520',1.3);
  if(n){c.beginPath();c.moveTo(4,12);c.quadraticCurveTo(4,5,14,5);c.quadraticCurveTo(24,1,34,5);c.quadraticCurveTo(48,1,58,5);c.quadraticCurveTo(72,4,72,12);c.quadraticCurveTo(66,17,60,11);c.quadraticCurveTo(52,18,44,11);c.quadraticCurveTo(34,16,26,11);c.quadraticCurveTo(16,18,4,12);c.fillStyle=lg(0,1,0,16,0,'#fff',1,'#cfdcf4');c.fill()}
  else for(let i=0;i<5;i++)ci(12+i*13,8.5,2.8,['#ff6a6a','#ffd35a','#7de08a','#7fc4ff'][i%4])});
/* horní díl má hranu dole (b), dolní díl nahoře (a) */
function seg(x,a,b,off,ca,cb){if(b-a<4)return;const t=texS(),l=x-WW/2,hh=b-a,s=ca||off?off:Math.max(0,540-hh);ctx.fillStyle='#0003';ctx.fillRect(l+6,a,WW,hh);ctx.drawImage(t.e,0,s*t.k,WW*t.k,Math.min(hh,560-s)*t.k,l,a,WW,Math.min(hh,560-s));
  if(lv===2)for(let i=0;i*23.33<hh-24;i++)if(i%3!==2)for(let j=0;j<3;j++)if(h(i*9+j+off+Math.floor(G.t*6+j*.4))>.45)re(l+10+j*6,a+i*23.33+7-(s%23.33)+(s%23.33?23.33:0),3.4,3.4,j===2?'#ffd35a':'#7df0a0');
  if(ca)put(capS(1),l-8,a-6);if(cb)put(capS(0),l-8,b-23)}
function wall(w){if(w.x>W+50)return;const g=L.gap/2,e=[0,1,2].map(i=>gapY(w,i));seg(w.x,TOP-6,e[0]-g,0,0,1);seg(w.x,e[0]+g,e[1]-g,46.66,1,1);seg(w.x,e[1]+g,e[2]-g,140,1,1);seg(w.x,e[2]+g,lv?H:BOT+6,210,1,0)}
function chips(w){for(let i=0;i<3;i++){const v=w.q.o[i],s=String(v),bw=Math.max(60,s.length*13+22),yy=gapY(w,i),ok=v===w.q.a,k=clamp(w.t*4-i*.35,0,1),e=1-(1-k)**3,px=Math.min(w.x,W-8-bw/2);let bg='#fff8e7',fg='#221a3a',bd='#f2b84b';
    if(w.done){if(ok)continue;bg='#5b2030dd';fg='#ffb8b8';bd='#d5303e'}else if(w.shown){if(ok){bg='#8cf0a0';bd='#fff'}else if(i===w.bad){bg='#ff7a6c';bd='#fff'}}
    else if(w.help&&ok){bg='#8cf0a0';bd='#fff'}
    if(w.x<W+30&&!w.shown){const f=spr('field'+(w.done?1:0),WW-8,20,()=>re(0,0,WW-8,20,lg(0,0,WW-8,0,0,w.done?'#ff506000':'#aee8ff00',.5,w.done?'#ff506088':'#c8f2ff77',1,w.done?'#ff506000':'#aee8ff00')));ctx.globalAlpha=.75+.25*Math.sin(G.t*7+i);ctx.drawImage(f.e,w.x-WW/2+4,yy-L.gap/2,WW-8,L.gap);ctx.globalAlpha=1}
    ctx.save();ctx.translate(px+(1-e)*110,yy);if(w.shown&&ok){const z=1.2+.07*Math.sin(now()*11);ctx.scale(z,z)}else if(!w.done){const z=1+.025*Math.sin(G.t*4+i*2);ctx.scale(z,z)}
    box(-bw/2,-17,bw,40,12,'#0006');box(-bw/2,-20,bw,40,12,bg,bd,3);if(!w.done)box(-bw/2+5,-16.5,bw-10,10,5,'#ffffff88');tx(s,0,1,23,fg,'center',800);
    if(!w.done&&w.x>W-8-bw/2+6&&!w.shown){const o=Math.sin(G.t*6)*1.5;po([-bw/2-13+o,0,-bw/2-6+o,-6,-bw/2-6+o,6],'#f2b84b')}ctx.restore()}}

/* ---------- raketa ---------- */
const bodyS=()=>spr('rocket',64,52,()=>{c.translate(32,26);po([-8,-9,-14,-21,-24,-20,-18,-3],'#d5303e');po([-8,9,-14,21,-24,20,-18,3],'#8f1b2a');c.beginPath();c.moveTo(-19,-8);c.quadraticCurveTo(4,-19,27,0);c.quadraticCurveTo(4,19,-19,8);c.quadraticCurveTo(-22,0,-19,-8);c.closePath();c.fillStyle=lg(0,-13,0,13,0,'#ffffff',.5,'#e9ecf6',1,'#98a1c2');c.fill();c.save();c.clip();re(14,-16,16,32,lg(0,-9,0,9,0,'#ff6a5e',.5,'#e0303f',1,'#96202e'));re(-15,-16,4,32,'#e0303f');re(-9,-9,20,2.4,'#ffffffcc');c.restore();ln([-19,-8,-22,0,-19,8],'#4a4468',2.2);
  c.strokeStyle='#3a3458';c.lineWidth=1.3;c.beginPath();c.moveTo(-19,-8);c.quadraticCurveTo(4,-19,27,0);c.quadraticCurveTo(4,19,-19,8);c.stroke();
  ci(3,0,8.6,'#3a3458');ci(3,0,7.3,'#f2b84b');ci(3,0,6.2,lg(0,-6,0,6,0,'#5fb8e0',1,'#bdeeff'));c.save();c.beginPath();c.arc(3,0,6.2,0,TAU);c.clip();ci(3.4,1.8,4.7,'#f6cda6');c.beginPath();c.ellipse(3,-2.4,5,2.9,0,0,TAU);c.fillStyle='#4f3323';c.fill();ci(2.4,1.8,.8,'#221');ci(5.6,1.8,.8,'#221');c.strokeStyle='#8a3a30';c.lineWidth=.9;c.beginPath();c.arc(4,3,1.7,.2,2.8);c.stroke();c.restore();c.strokeStyle='#ffffffcc';c.lineWidth=1.2;c.beginPath();c.arc(3,0,5,3.5,4.6);c.stroke();ln([-7,12,7,11],'#a01f30',3)});
const hatS=()=>spr('hat',30,28,()=>{c.beginPath();c.moveTo(6,21);c.quadraticCurveTo(6,8,3,5);c.quadraticCurveTo(18,1,24,20);c.closePath();c.fillStyle=lg(6,4,24,20,0,'#ff5a5a',1,'#b81f30');c.fill();box(4,18,22,6.4,3.2,'#fff');ci(4,5,3.8,'#fff')});
function rocket(x,yy,rot){const f=15+fl*24+Math.sin(G.t*47)*3.5;put(spr('glow',120,120,()=>re(0,0,120,120,rg(60,60,2,60,0,'#ffb35a88',1,'#ff7a2e00'))),x-78,yy-60,1,.45+fl*.5);
  ctx.save();ctx.translate(x,yy);ctx.rotate(rot);ctx.scale(1+sq*.17,1-sq*.17);
  for(const[w,l,q]of[[8,1,'#ff6a24'],[5.6,.74,'#ffb03a'],[3,.45,'#fff3b0']]){c.beginPath();c.moveTo(-19,-w);c.quadraticCurveTo(-19-f*l*.6,-w*.9,-19-f*l,0);c.quadraticCurveTo(-19-f*l*.6,w*.9,-19,w);c.fillStyle=q;c.fill()}
  put(bodyS(),-32,-26);ctx.translate(-1,-11);ctx.rotate(-.12-clamp(vy/1300,-.3,.3));put(hatS(),-15,-22,.95);ctx.restore()}
function boom(){const t=now()-dead,q=clamp(t/.55,0,1),e=1-(1-q)**3;for(let i=0;i<9;i++){const a=i*.7+1,d=e*(18+h(i)*36);ci(RX+Math.cos(a)*d,y+Math.sin(a)*d-t*16,(1-q*.6)*(13+h(i+4)*15),i%3?`rgba(255,${130+i*12},60,${1-q})`:`rgba(70,60,90,${.85*(1-q)})`)}
  c.strokeStyle=`rgba(255,245,215,${1-q})`;c.lineWidth=7*(1-q)+.5;c.beginPath();c.arc(RX,y,12+e*95,0,TAU);c.stroke();if(t<.09){ctx.fillStyle='#fff8';ctx.fillRect(0,TOP,W,H)}
  const D=[[-60,-250],[70,-300],[130,-160],[-110,-140]];D.forEach(([a,b],i)=>{ctx.save();ctx.translate(RX+a*t,y+b*t+430*t*t);ctx.rotate(t*(i%2?9:-7));if(i===0)put(hatS(),-15,-14);else if(i===1)po([-9,-8,14,0,-9,8],'#e0303f');else if(i===2){ci(0,0,8,'#f2b84b');ci(0,0,6,'#8fd8f5')}else po([-10,-6,8,-9,2,9],'#e9ecf6');ctx.restore()})}

/* ---------- panel ---------- */
function hud(){const f=cur&&!end?clamp(1-cur.t/cur.T,0,1):1,hot=f<.3&&on&&!end;
  put(spr('panel',W+16,TOP+20,()=>{re(0,0,W+16,TOP+8,lg(0,0,0,TOP+8,0,'#100c28',1,'#241d52'));for(let i=0;i<26;i++)for(let j=0;j<8;j++)ci(8+i*16,8+j*16,.8,'#ffffff14');re(0,TOP+5,W+16,3,lg(0,0,W+16,0,0,'#b97a22',.5,'#ffe09a',1,'#b97a22'));re(0,TOP+8,W+16,12,lg(0,TOP+8,0,TOP+20,0,'#0006',1,'#0000'))}),-8,-8);
  if(cur&&!end){const k=clamp(cur.t*4,0,1),z=1+.12*(1-k)**2*Math.cos(k*6);ctx.globalAlpha=clamp(k*1.6,0,1);const s=cur.sp;ctx.drawImage(s.e,W/2-s.w*z/2,2+44-44*z,s.w*z,s.h*z);ctx.globalAlpha=1}
  else{tx(end?'Kolo uzavřeno!':'Připraven ke startu, brácho?',W/2,24,17,'#ffd98a');tx(end?['Pre-seed je tvůj','Series A je tvoje','AGI je tady'][lv]:'Ťukni kamkoli a leť',W/2,58,27,'#fff8e7','center',800)}
  const X=112,B=224,p=hot?.5+.5*Math.sin(G.t*16):0;tx(money(L.cash*f),10,104,15,hot?`rgb(255,${150+p*90},${130+p*90})`:'#fff8e7','left',800);
  box(X,98,B,12,6,'#0007','#ffffff33',1.2);const w=Math.max(12,B*f);box(X,98,w,12,6,hot?'#ff5e4a':f<.6?'#f2b84b':'#6fdc86');box(X+4,99.8,Math.max(3,w-9),3.4,1.7,'#ffffff66');
  if(on&&!end){const x=X+w,j=Math.sin(G.t*31)*2.4,r=hot?1.3:1;for(const[a,b,q]of[[7,20,'#ff6a24'],[4.6,14,'#ffb03a'],[2.4,8,'#fff3b0']]){c.beginPath();c.moveTo(x-a*r,105);c.quadraticCurveTo(x-a*r,105-b*r*.5,x+j*.6,105-b*r-j);c.quadraticCurveTo(x+a*r,105-b*r*.5,x+a*r,105);c.arc(x,105,a*r*.95,0,Math.PI);c.fillStyle=q;c.fill()}}
  tx(`${Math.min(idx+1,L.n)}/${L.n}`,W-10,104,15,'#fff8e7','right',800)}

GAMES.bratr={icon:'🚀',to:'Pro bráchu',title:'Runway',intro:'Tři měsíce v San Francisku tě připravily na všechno. Teď zbývá dotáhnout startup od pre-seedu až k AGI. Když narazíš, pokračuješ od stejné zdi.',
  theme:['#17133a','#2a2360','#f2b84b'],loseIcon:'💥',
  levels:[
    {name:'Pre-seed',icon:'🌉',hint:'Ťukáním (nebo mezerníkem) držíš raketu ve vzduchu. Nahoře je příklad, ve zdi tři mezery. Bezpečná je jen ta se správným výsledkem. Až dohoří cash, jsi u zdi. Celkem 3 zdi. Když to dvakrát nevyjde, správná mezera se rozsvítí zeleně.'},
    {name:'Series A',icon:'🌁',hint:'Čtyři zdi, násobilka a k tomu sanfranciská mlha. Zeď uvidíš až na poslední chvíli, výsledky ale svítí pořád.'},
    {name:'AGI',icon:'🤖',hint:'Pět zdí a mezery se trochu hýbou. Dole ti radí AI: zní sebejistě, ale trefí se v průměru v jednom případě ze tří. Její rada tedy nese přesně nula bitů informace.'}],
  winTitle:'Exit!',
  win:'Brácho, doletěl jsi z garáže až k AGI a cestou jsi spočítal víc než většina pitch decků dohromady. Ať ti runway nikdy nedojde a ať má každá zeď aspoň jednu správnou mezeru. Jsem na tebe hrdý.',
  extra(e){if(S.tot)e.append(el('p','how',S.tot<4?'Počet startů: '+S.tot+'. To je podezřele málo. Nejsi náhodou model?':'Počet startů: '+S.tot+'. Investorům řekneme, že to byly iterace.'))},
  init(l){lv=l;L={...ST[l]};L.T+=1.5*G.ease;L.gap+=3*G.ease;y=330;vy=0;on=0;sc=l*300;walls=[];cur=null;idx=S.cp&&S.cp[0]===l?Math.min(S.cp[1],L.n-1):0;bag=[];pops=[];puffs=[];sq=fl=dead=end=flash=ring=fw=0;bills=[];prev='';seen=new Set();if(!S.won)S.tot=(S.tot||0)+1;this.fresh();back()},
  fresh(){const k=lv+'/'+cv._k;if(k!==ck){ck=k;for(const n in cache){cache[n].e.width=0}cache={}}},
  down(){flap()},key(){flap()},
  update(dt){sq*=Math.exp(-9*dt);fl*=Math.exp(-7*dt);flash=Math.max(0,flash-dt*2.5);ring=Math.max(0,ring-dt*1.8);sc+=L.v*dt*(end?1+end*1.6:1);
    for(const p of puffs){p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt}puffs=puffs.filter(p=>p.t>0);for(const p of pops){p.t-=dt;p.y-=34*dt}pops=pops.filter(p=>p.t>0);
    for(const b of bills){b.y+=b.v*dt;b.x+=Math.sin(G.t*3+b.a)*40*dt}
    if(!on){y=330+Math.sin(G.t*3)*9;return}
    if(Math.random()<dt*26)puffs.push({x:RX-24,y:y+rnd(-3,3),vx:-L.v*.7,vy:rnd(-12,12),t:.5,m:.5,r:rnd(2,4)});
    for(const w of walls){w.x-=L.v*dt;w.t+=dt}walls=walls.filter(w=>w.x>-70);
    if(end){end+=dt;fw-=dt;if(fw<0){fw=.22;burst(rnd(120,360),rnd(170,430),pick(['#ff8f8f','#ffe08a','#9df0b0','#8fd0ff','#e0a8ff']),18);beep(rnd(500,1100),.1,'triangle',.05)}vy+=(-50-vy)*dt*3;y=clamp(y+vy*dt,190,540);fl=.9;if(end>2)clearLevel(['Pre-seed je v kapse. Investoři chtějí růst, a to včera.','Series A uzavřena! Teď už jen drobnost: postavit AGI.','AGI dosaženo.'][lv]);return}
    vy=Math.min(VT,vy+GR*dt);y+=vy*dt;if(y<TOP+R+6){y=TOP+R+6;vy=Math.max(vy,0)}
    if(tick>0&&cur.t>cur.T-tick*.5){tick--;beep(880-tick*110,.05,'square',.035)}
    for(const w of walls){if(w.done||Math.abs(w.x-RX)>=WW/2+R-2)continue;let i=0;for(let j=1;j<3;j++)if(Math.abs(y-gapY(w,j))<Math.abs(y-gapY(w,i)))i=j;
      if(Math.abs(y-gapY(w,i))>L.gap/2-R)return die(CRASH,w);
      if(!w.done&&w.x-RX<16){if(w.q.o[i]!==w.q.a)return die(WRONG,w,w.q.o[i]);
        w.done=1;good();burst(RX+16,y,'#dff6ff',14);burst(RX+16,y,'#7de08a',14);flash=ring=1;pops.push({s:pick(YES),x:226,y,t:1.3});idx++;
        if(idx>=L.n){S.cp=null;end=.01;cur=null;for(let k=0;k<26;k++)bills.push({x:rnd(0,W),y:rnd(-420,TOP),v:rnd(130,260),a:rnd(0,6)});return}nextWall()}}
    /* zem už nezabíjí, raketa se po ní jen sveze */if(y>BOT-R){y=BOT-R;vy=0}},
  draw(){this.fresh();c=ctx;back();for(const w of walls)wall(w);
    if(lv===1){for(let i=0;i<10;i++){const u=wrapX(h(i)*420+i*37-sc*.8,470,0);put(cloudS(i%3,'#eef2fa','#dfe5f2'),120+u*.62,120+i*47+Math.sin(G.t*.8+i)*9,1.2,.66*clamp(u/170,0,1))}put(spr('fog',240,H,()=>re(0,0,240,H,lg(0,0,240,0,0,'#e9eef700',.6,'#e9eef7aa',1,'#e9eef7e8'))),160,0)}
    for(const w of walls)chips(w);
    for(const p of puffs)ci(p.x,p.y,p.r*(1.9-p.t/p.m),`rgba(255,240,225,${.5*p.t/p.m})`);
    if(flash>0||end)for(let i=0;i<7;i++){const x=wrapX(h(i+Math.floor(G.t*3))*500-G.t*1500,520,60);ln([x,150+i*66,x+70,150+i*66],`rgba(255,255,255,${.35*Math.max(flash,end?.6:0)})`,2)}
    if(dead)boom();else rocket(RX,y,on?clamp(vy/650,-.42,.6):Math.sin(G.t*3)*.05);
    if(ring>0){c.strokeStyle=`rgba(157,240,176,${ring})`;c.lineWidth=1+5*ring;c.beginPath();c.arc(RX,y,20+(1-ring)*70,0,TAU);c.stroke()}
    for(const b of bills){const q=Math.cos(G.t*5+b.a);ctx.save();ctx.translate(b.x,b.y);ctx.rotate(Math.sin(G.t*2+b.a)*.5);ctx.scale(1,Math.abs(q)*.9+.1);put(spr('bill',40,22,()=>{box(1,1,38,20,2.5,'#9ad8a0','#2f7a45',1.4);ci(20,11,6.4,'#d8f3d6');tx('$',20,11.6,11,'#2f7a45','center',800)}),-20,-11);ctx.restore()}
    for(const p of pops){const z=1+.35*clamp((p.t-1.1)*5,0,1);ctx.save();ctx.globalAlpha=clamp(p.t*2,0,1);ctx.translate(p.x,p.y);ctx.scale(z,z);ctx.lineWidth=5;ctx.strokeStyle='#17133a';ctx.lineJoin='round';ctx.font=`800 22px ${FONT}`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.strokeText(p.s,0,0);tx(p.s,0,0,22,'#a8f5b4','center',800);ctx.restore()}
    if(lv===2){re(-8,BOT+2,W+16,50,'#0b0a1fee');ctx.save();ctx.beginPath();ctx.rect(-8,BOT,W+16,5);ctx.clip();re(-8,BOT,W+16,5,'#2a2010');for(let i=-1;i<24;i++){const x=i*20-sc%20;po([x,BOT+5,x+5,BOT,x+15,BOT,x+10,BOT+5],'#f2b84b')}ctx.restore();
      const s=cur&&cur.t>1.6?`AI rada: určitě ${cur.tip}. Jistota 99,9 %.`:cur?'AI přemýšlí'+'.'.repeat(1+Math.floor(G.t*4)%3):end?'AI: přesně jak jsem říkala.':'AI rada: hlavně žádnou paniku.';box(14,615,20,16,5,'#a9c8ff');ci(20,622,2,'#0b0a1f');ci(28,622,2,'#0b0a1f');ln([24,615,24,611],'#a9c8ff',2);tx(s,42,624,15,'#c4d8ff','left',600)}
    {const f=cur&&on&&!end&&!dead?1-cur.t/cur.T:1;if(f<.22)put(spr('vin',W,H-TOP,()=>{re(0,0,34,H,lg(0,0,34,0,0,'#ff3a2a66',1,'#ff3a2a00'));re(W-34,0,34,H,lg(W-34,0,W,0,0,'#ff3a2a00',1,'#ff3a2a66'))}),0,TOP,1,(.22-f)*4.5*(.7+.3*Math.sin(G.t*16)))}
    hud()},
  _t:{Q,SETS,ST,plain,s:()=>({y,vy,on,walls,cur,idx,end,dead,L,gapY})}};
})();
