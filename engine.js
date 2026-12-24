'use strict';
const W=400,H=640,GAMES={},$=s=>document.querySelector(s);
const cv=$('#c'),ctx=cv.getContext('2d'),ui=$('#ui');
let G=null,S={},id='',key='',state='menu',parts=[],shakeT=0,last=0,scale=1,ac=null,toastT;
const rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[ri(0,a.length-1)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
/* drawing */
function emo(ch,x,y,s,rot=0,al=1){ctx.save();ctx.globalAlpha*=al;ctx.translate(x,y);ctx.rotate(rot);ctx.font=s+'px "Apple Color Emoji","Noto Color Emoji","Segoe UI Emoji",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#000';ctx.fillText(ch,0,s*.06);ctx.restore()}
function txt(s,x,y,size=18,col='#fff',al='center',w=600){ctx.font=`${w} ${size}px "Avenir Next","Segoe UI",Roboto,sans-serif`;ctx.textAlign=al;ctx.textBaseline='middle';ctx.fillStyle=col;ctx.fillText(s,x,y)}
function wrap(s,x,y,mw,size,col,lh=1.3,w=600){ctx.font=`${w} ${size}px "Avenir Next","Segoe UI",Roboto,sans-serif`;const L=[];let l='';for(const q of s.split(' ')){const n=l?l+' '+q:q;if(ctx.measureText(n).width>mw&&l){L.push(l);l=q}else l=n}L.push(l);const y0=y-(L.length-1)*size*lh/2;L.forEach((q,i)=>txt(q,x,y0+i*size*lh,size,col,'center',w))}
function rr(x,y,w,h,r,col,st,lw=2){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();if(col){ctx.fillStyle=col;ctx.fill()}if(st){ctx.strokeStyle=st;ctx.lineWidth=lw;ctx.stroke()}}
function circ(x,y,r,col,st,lw=2){ctx.beginPath();ctx.arc(x,y,Math.max(0,r),0,7);if(col){ctx.fillStyle=col;ctx.fill()}if(st){ctx.strokeStyle=st;ctx.lineWidth=lw;ctx.stroke()}}
function line(a,b,c,d,col,lw=2){ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineCap='round';ctx.stroke()}
function bar(x,y,w,h,f,col,bg='#0005'){rr(x,y,w,h,h/2,bg);if(f>.02)rr(x,y,Math.max(h,w*clamp(f,0,1)),h,h/2,col)}
function grad(a,b,c){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,a);if(c){g.addColorStop(.55,b);g.addColorStop(1,c)}else g.addColorStop(1,b);ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
const hearts=(n,x=16,y=26)=>{for(let i=0;i<n;i++)emo('❤️',x+i*24,y,18)};
/* feedback */
function burst(x,y,col='#f2b84b',n=14){for(let i=0;i<n;i++){const a=rnd(0,7),v=rnd(40,200);parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,t:rnd(.4,.9),col,r:rnd(2,5)})}}
function shake(){shakeT=.25;if(navigator.vibrate)navigator.vibrate(60)}
function beep(f=600,d=.09,type='triangle',v=.12,when=0){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+when;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
const good=()=>{beep(660);beep(990,.12,'triangle',.12,.08)},bad=()=>{beep(170,.2,'sawtooth',.08);shake()};
const tune=()=>[523,659,784,1047,784,1047].forEach((f,i)=>beep(f,.25,'triangle',.13,i*.13));
function toast(s,ms=2200){const t=$('#toast');t.textContent=s;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),ms)}
/* storage */
/* Bump RESET to wipe saved progress once on every device. */
const RESET='1';try{if(localStorage.getItem('vanoce-reset')!==RESET){Object.keys(localStorage).filter(k=>k.startsWith('vanoce26-')).forEach(k=>localStorage.removeItem(k));localStorage.setItem('vanoce-reset',RESET)}}catch(e){}
const sk=()=>'vanoce26-'+id,save=()=>{try{localStorage.setItem(sk(),JSON.stringify(S))}catch(e){}};
const load=()=>{try{S=JSON.parse(localStorage.getItem(sk()))||{}}catch(e){S={}}S.lv=S.lv||0;S.fails=S.fails||0};
/* screens */
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
function screen(build){ui.replaceChildren();const c=el('div','card');build(c);ui.append(c);ui.classList.add('on');ui.scrollTop=0}
function btn(c,label,fn,sec){const b=el('button',sec?'sec':'',label);b.onclick=()=>{if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(ac&&ac.state==='suspended')ac.resume();fn()};c.append(b);return b}
function menu(){state='menu';screen(c=>{c.append(el('div','ico',G.icon),el('p','step',G.to),el('h1','',G.title),el('p','',G.intro));
  if(S.won)btn(c,'Otevřít můj dárek',winScreen);
  btn(c,S.won?'Hrát znovu':S.lv?'Pokračovat':'Hrát',()=>{if(S.won){S.lv=0;S.fails=0;save()}levelCard()},S.won)})}
function levelCard(msg,lost){state='card';const L=G.levels[S.lv];screen(c=>{c.append(el('div','ico',lost?(G.loseIcon||'🙈'):L.icon||G.icon));if(msg)c.append(el('p','',msg));
  c.append(el('p','step',`${S.lv+1}. ${G.part||'kolo'} ze ${G.levels.length}`),el('h1','',L.name),el('p','how',L.hint));btn(c,lost?'Zkusit znovu':'Jdeme na to',play)})}
function play(){ui.classList.remove('on');parts=[];G.t=0;G.lv=S.lv;G.ease=G.brutal?0:Math.min(4,Math.floor(S.fails/2));G.init(S.lv);state='play'}
function clearLevel(msg){if(state!=='play')return;state='wait';tune();burst(200,300,'#f2b84b',50);S.fails=0;S.lv++;const done=S.lv>=G.levels.length;if(done){S.lv=0;S.won=true}save();setTimeout(()=>done?winScreen():levelCard(msg),1100)}
function lose(msg){if(state!=='play')return;state='wait';bad();S.fails++;save();setTimeout(()=>levelCard(msg,true),700)}
/* rows of 0/1: one row = barcode, more rows = QR */
function barcode(s){const m=s.split(','),n=m[0].length,one=m.length<2,q=one?10:4,w=n+2*q,h=one?Math.round(w*.34):w,b=el('div','bar'),N='http://www.w3.org/2000/svg',v=document.createElementNS(N,'svg'),p=document.createElementNS(N,'path');let d='';
  m.forEach((r,y)=>{for(const k of r.matchAll(/1+/g))d+=`M${q+k.index} ${one?4:q+y}h${k[0].length}v${one?h-8:1}h-${k[0].length}z`});v.setAttribute('viewBox',`0 0 ${w} ${h}`);v.setAttribute('shape-rendering','crispEdges');p.setAttribute('d',d);v.append(p);if(!one)b.className='bar qr';b.append(v);return b}
/* the page may have been opened before the gift was added: ask for the current list */
async function freshGifts(){try{const a=window.AbortController&&new AbortController(),t=setTimeout(()=>a&&a.abort(),4000);const r=await fetch('gifts.js?t='+Date.now(),{cache:'no-store',signal:a?a.signal:undefined}),x=await r.text();clearTimeout(t);if(r.ok)window.GIFTS=JSON.parse(x.slice(x.indexOf('{'),x.lastIndexOf('}')+1))}catch(e){}}
async function gift(){const b=(window.GIFTS||{})[id];if(!b||!key||!crypto.subtle)return null;try{const d=Uint8Array.from(atob(b),c=>c.charCodeAt(0)),o=new Uint8Array(d.length),e=new TextEncoder();
  for(let i=0;i*32<d.length;i++){const h=new Uint8Array(await crypto.subtle.digest('SHA-256',e.encode(`${id}|${key}|${i}`)));for(let j=0;j<32&&i*32+j<d.length;j++)o[i*32+j]=d[i*32+j]^h[j]}
  return JSON.parse(new TextDecoder().decode(o))}catch(x){return null}}
function winScreen(){if(state==='won')return;state='won';const ready=freshGifts().then(gift);screen(c=>{c.append(el('div','ico','🎁'),el('h1','',G.winTitle||'Hotovo!'),el('p','',G.win));
  /* the button goes above the ending picture, so it is visible without scrolling */
  let busy=0;const b=btn(c,'Rozbalit dárek',async()=>{if(busy)return;busy=1;b.textContent='Rozbaluju…';tune();const g=await ready,d=el('div','gift');
    if(g){d.append(el('h2','',g.title));if(g.text)d.append(el('p','',g.text));if(g.code){d.append(el('div','code',g.code))}if(g.bar)d.append(barcode(g.bar));
      if(g.code)btn(d,'Zkopírovat kód',()=>navigator.clipboard.writeText(g.code).then(()=>toast('Zkopírováno'),()=>toast('Podrž prst na kódu a zkopíruj ho')));
      if(g.url&&/^https:\/\//.test(g.url)){const a=el('a','btn','Uplatnit dárek');a.href=g.url;a.target='_blank';a.rel='noopener noreferrer';d.append(a)}}
    else{d.append(el('h2','','Vyhráno!'),el('p','','Dárek se nepodařilo načíst. Zkontroluj internet a zkus to znovu. Kdyby to nešlo, naskenuj znovu svou kartičku, výhra zůstane uložená.'));btn(d,'Zkusit znovu',()=>{state='menu';winScreen()})}
    b.replaceWith(d);d.scrollIntoView({block:'nearest'})});b.style.margin='4px 0 18px';
  if(G.extra)try{G.extra(c)}catch(e){console.error(e)}
  c.append(el('p','','Veselé Vánoce! Patrik'));btn(c,'Zpět na začátek',menu,true)})}
/* loop */
function size(){const vw=innerWidth,vh=innerHeight,d=Math.min(3,devicePixelRatio||1);scale=Math.min(vw/W,vh/H);cv.style.width=W*scale+'px';cv.style.height=H*scale+'px';cv.style.left=(vw-W*scale)/2+'px';cv.style.top=(vh-H*scale)/2+'px';cv.width=W*scale*d;cv.height=H*scale*d;cv._k=scale*d}
function step(dt){if(state==='play'){G.t+=dt;G.update(dt)}for(const p of parts){p.t-=dt;p.vy+=300*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}parts=parts.filter(p=>p.t>0);shakeT=Math.max(0,shakeT-dt)}
function render(){const k=cv._k;ctx.setTransform(k,0,0,k,0,0);if(state==='play'||state==='wait'){if(shakeT)ctx.translate(rnd(-5,5),rnd(-5,5));G.draw();for(const p of parts)circ(p.x,p.y,p.r,p.col)}else{ctx.fillStyle=G?G.theme[0]:'#10231c';ctx.fillRect(0,0,W,H)}}
function frame(n){const dt=Math.min(.034,(n-last)/1000);last=n;requestAnimationFrame(frame);if(!window.__manual){step(dt);render()}}
const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/scale,(e.clientY-r.top)/scale,e.pointerId]};
cv.addEventListener('pointerdown',e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}if(state==='play'&&G.down)G.down(...pt(e))});
cv.addEventListener('pointermove',e=>{if(state==='play'&&G.move)G.move(...pt(e))});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>{if(state==='play'&&G.up)G.up(...pt(e))});
document.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(e.code==='Space'&&state==='play'&&G.key){e.preventDefault();if(!e.repeat)G.key()}});
addEventListener('resize',size);addEventListener('hashchange',()=>location.reload());
/* boot: #jmeno.klic */
(function(){size();[id,key='']=location.hash.slice(1).split('.');key=(key.match(/^[a-z0-9]+/)||[''])[0];try{key?localStorage.setItem('vanoce26-klic-'+id,key):key=localStorage.getItem('vanoce26-klic-'+id)||''}catch(e){}
  const none=()=>screen(c=>c.append(el('div','ico','🎄'),el('h1','','Naskenuj svůj QR kód'),el('p','','Každý má svou vlastní hru. Tu svoji otevřeš kódem ze své kartičky.')));
  if(!/^[a-z]{2,12}$/.test(id))return none();
  const s=document.createElement('script');s.src='games/'+id+'.js?r4';s.onerror=none;s.onload=()=>{G=GAMES[id];load();document.title=G.title;const r=document.documentElement.style;r.setProperty('--bg',G.theme[0]);r.setProperty('--card',G.theme[1]);r.setProperty('--acc',G.theme[2]);menu();requestAnimationFrame(frame);if(window.portal&&(location.hostname!=='localhost'||location.search.includes('p')))portal(id,G.theme)};document.head.append(s)})();
