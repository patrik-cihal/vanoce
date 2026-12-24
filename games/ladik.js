(()=>{
/* ---------- texty ---------- */
const SAY={
 pick:[["Jé, to je opravdová voda?","Kde je tady prosím wifi?","Je to all inclusive?","Má to moře otevřeno i v neděli?","Kolik stojí ten ostrov?","V katalogu bylo moře modřejší.","Dá se ten vítr vypnout?","Můžu řídit? Mám řidičák na skútr.","Proč je ta pláž černá? Kdo to připálil?","Kapitáne, ta voda je nějaká mokrá.","Stihneme to zpátky na bufet?","Na Lipně to máme taky hezké.","Já se opaloval jenom pět minut!","Tam dole byla ryba. Úplně zadarmo!"],
  ["Je ta sopka zapnutá schválně?","Dá se na té lávě opéct buřt?","Hlásili polojasno, ne polosopečno.","V hotelu říkali, že ta sopka spí.","Voní to tu jako na Silvestra.","To je ta teplá voda z prospektu?","Můžu si jeden kámen vzít domů?","Ještě jednu selfie s lávou!","Manžel zůstal v bufetu. Neplujte tam.","Kvůli tomuhle vynechávám aquaerobik!","Ten ohňostroj je v ceně?","Mně se rozpustily žabky!","Je tu nějak dusno, nezdá se vám?","Dám tomu tři hvězdičky. Moc lávy."],
  ["...","Hm.","Je tu moc světla.","Tohle moře je na mě moc veselé.","Černá je moje letní barva.","Slunce? To už jsem jednou zkusil.","Jednu vodu. Černou.","Usmál jsem se jednou. V roce 2009.","Jaký je den? Vlastně to neříkej.","Delfíni jsou moc komerční.","Mám i černé plavky. A černý krém.","Tančím. Jenom to není vidět.","Konečně nějaká pořádná tma.","Můj oblíbený koktejl je ticho."]],
 miss:["Haló! Já to mám zaplacené!","Napíšu vám recenzi!","Nevadí, já doplavu!","Jedna hvězdička!","Kapitáne! Tady! V těch plavkách!"],
 missCool:["Nevadí. Stejně jsem na odchodu.","Chápu. Taky bych mě nebral."],
 rock:["To bylo v ceně výletu?","Ten kámen tu včera nebyl!","Kapitáne, to byla zkratka?"],
 jelly:["Medúza! A ani nepozdravila!","Au! To želé kouše!"],
 bomb:["Horká novinka přímo z kráteru!","Teď už je to opravdu all inclusive!"],
 dolph:["Delfín! Má taky jízdenku?","Delfíní ochranka dorazila!"],
 no:["Dneska ne.","Hezká košile. Ne.","Soukromá akce. Navždy.","Zkus to v černé.","Ne. A neptej se proč.","Seznam hostů je prázdný. Schválně."],
 noFlam:["Dneska ne. Plameňák taky ne.","Plameňák není na seznamu."],
 noDuck:["Tričko dobré. Kachna ne.","Černé tričko nestačí. Vidím tu kachnu."],
 past:["Ale já jsem na seznamu!","Ten plameňák je tu se mnou!","Tohle je přece tmavě růžová!","Znám majitele! Trochu!"]
};
const NEED=[12,14,15],V=[[95,130],[125,162],[106,145]],ROW=[132,128,122],BND=[[84,374],[66,334],[30,370]],LT=1280;
const SKIN=['#f6cfa8','#e9b184','#c98a5c','#8d5a3a','#f3a58c'],HAIR=['#5a3820','#e8c35a','#2b2020','#b5532a','#d9d3cc'],SHIRT=['#ff5d73','#ffb52e','#7b5cff','#2fbf71','#ff7ac0','#ff8433'];
/* ---------- stav ---------- */
let lv,got,need,lives,maxL,cam,v,B,O,bombs,wake,fl,bub,rowD,rowN,inv,sh,bombT,dolT,fin,riders,moved,saidDuck,cnt,beatNext,beat0,stepN,mg,lastSay,lo,hi,clearing,slow,streak,quake;
const TAU=Math.PI*2,hs=n=>{const s=Math.sin(n*127.1+3.7)*43758.5453;return s-Math.floor(s)},lerp=(a,b,t)=>a+(b-a)*t,eo=t=>1-Math.pow(1-clamp(t,0,1),3),mod=(a,b)=>((a%b)+b)%b;
const back=t=>{t=clamp(t,0,1)-1;return 1+2.7*t*t*t+1.7*t*t},prog=()=>clamp(got/need,0,1);
/* ---------- kreslení: místní verze, umí kreslit i do mezipaměti ---------- */
const main=cv.getContext('2d');let ctx=main;
function circ(x,y,r,col,st,lw=2){ctx.beginPath();ctx.arc(x,y,Math.max(0,r),0,TAU);if(col){ctx.fillStyle=col;ctx.fill()}if(st){ctx.strokeStyle=st;ctx.lineWidth=lw;ctx.stroke()}}
function ell(x,y,a,b,col,rot=0){ctx.beginPath();ctx.ellipse(x,y,Math.max(0,a),Math.max(0,b),rot,0,TAU);ctx.fillStyle=col;ctx.fill()}
function line(a,b,c,d,col,lw=2){ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineCap='round';ctx.stroke()}
function rr(x,y,w,h,r,col,st,lw=2){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();if(col){ctx.fillStyle=col;ctx.fill()}if(st){ctx.strokeStyle=st;ctx.lineWidth=lw;ctx.stroke()}}
const lg=(x0,y0,x1,y1,...c)=>{const g=ctx.createLinearGradient(x0,y0,x1,y1);c.forEach((q,i)=>g.addColorStop(i/(c.length-1),q));return g},rg=(x,y,a,b,...c)=>{const g=ctx.createRadialGradient(x,y,a,x,y,b);c.forEach((q,i)=>g.addColorStop(i/(c.length-1),q));return g};
function bake(w,h,s,fn){const c=document.createElement('canvas');c.width=Math.ceil(w*s);c.height=Math.ceil(h*s);const o=ctx;ctx=c.getContext('2d');ctx.scale(s,s);try{fn()}finally{ctx=o}c.w=w;c.h=h;return c}
const put=(c,x,y,s=1)=>ctx.drawImage(c,x-c.w*s/2,y-c.h*s/2,c.w*s,c.h*s);
/* ---------- mezipaměť scenérií ---------- */
let art={},artKey='',caus;
const E=y=>(lv===0?43:27)+8*Math.sin(y*TAU*3/LT)+5*Math.sin(y*TAU*8/LT+1)+2.2*Math.sin(y*TAU*21/LT);
function makeCaustics(){const N=256,im=new ImageData(N,N),P=[];for(let i=0;i<46;i++)P.push([hs(i*2+900),hs(i*2+901)]);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){let a=9,b=9;const u=x/N+.022*Math.sin(y/N*TAU*2),w=y/N+.022*Math.sin(x/N*TAU*2);for(const p of P){let dx=Math.abs(u-p[0]),dy=Math.abs(w-p[1]);dx=dx%1;if(dx>.5)dx=1-dx;if(dy>.5)dy=Math.abs(1-dy);const d=dx*dx+dy*dy;if(d<a){b=a;a=d}else if(d<b)b=d}
  const q=clamp(1-(Math.sqrt(b)-Math.sqrt(a))/.05,0,1),i=(y*N+x)*4;im.data[i]=im.data[i+1]=im.data[i+2]=255;im.data[i+3]=q*q*q*255}
 const t=document.createElement('canvas');t.width=t.height=N;t.getContext('2d').putImageData(im,0,0);
 return bake(600,840,N/200,()=>{for(let i=0;i<3;i++)for(let j=0;j<5;j++)ctx.drawImage(t,i*200,j*200,200,200)})}
function poly(n,r,seed,k=1,dx=0,dy=0){ctx.beginPath();for(let i=0;i<n;i++){const a=i/n*TAU+seed,q=r*(.88+.24*hs(seed*10+i))*k;ctx[i?'lineTo':'moveTo'](Math.cos(a)*q+dx,Math.sin(a)*q*.9+dy)}ctx.closePath()}
function bakeRock(seed){return bake(84,84,2.6,()=>{ctx.translate(42,42);const n=10,r=24,pt=(i,k=1)=>{const a=i/n*TAU+seed,q=r*(.88+.24*hs(seed*10+i%n))*k;return[Math.cos(a)*q,Math.sin(a)*q*.9]};
 ell(3,6,r*1.35,r*1.15,'#00142a44');poly(n,r,seed,1.42);ctx.fillStyle='#ffffff3d';ctx.fill();poly(n,r,seed,1.22);ctx.fillStyle='#ffffffb0';ctx.fill();poly(n,r,seed,1.08);ctx.fillStyle='#120d16';ctx.fill();
 const tx=-3,ty=-7,base=lv===1?[74,50,52]:[92,78,88];
 for(let i=0;i<n;i++){const a=pt(i),b=pt(i+1),m=(i+.5)/n*TAU+seed,l=.55+.5*Math.max(0,Math.cos(m+2.3))+.12*hs(seed+i*3);const m1=[lerp(a[0],tx,.5),lerp(a[1],ty,.5)],m2=[lerp(b[0],tx,.5),lerp(b[1],ty,.5)];
  const c=k=>`rgb(${base.map(q=>Math.min(255,q*l*k)|0).join()})`;ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...b);ctx.lineTo(...m2);ctx.lineTo(...m1);ctx.closePath();ctx.fillStyle=c(.78);ctx.fill();ctx.strokeStyle=c(.78);ctx.lineWidth=.7;ctx.stroke();
  ctx.beginPath();ctx.moveTo(...m1);ctx.lineTo(...m2);ctx.lineTo(tx,ty);ctx.closePath();ctx.fillStyle=c(1.35);ctx.fill();ctx.strokeStyle=c(1.35);ctx.stroke()}
 for(let i=0;i<14;i++){const a=hs(seed+i)*TAU,q=hs(seed+i+40)*r*.8;circ(Math.cos(a)*q,Math.sin(a)*q*.9,.6+hs(i)*1.1,i%3?'#0005':'#fff4')}
 if(lv===1){for(const[w,c]of[[5,'#ff5a1f66'],[2.4,'#ff7a2e'],[1,'#ffe08a']]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineJoin=ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-13,5);ctx.lineTo(-5,1);ctx.lineTo(0,8);ctx.lineTo(8,5);ctx.lineTo(13,10);ctx.moveTo(-5,1);ctx.lineTo(-3,-9);ctx.stroke()}}
 else for(let i=0;i<5;i++)ell(-10+i*5+hs(i+seed)*4,15-hs(i*2+seed)*4,3,1.8,'#4f8a5a99')})}
function palm(x,y,s,seed){ell(x+9,y+9,17*s,8*s,'#0003',.4);line(x+4,y+13*s,x,y-3,'#6f4a2c',5*s);line(x+3,y+12*s,x-1,y-3,'#a5754a',2*s);for(let i=0;i<9;i++){ctx.save();ctx.translate(x,y-4);ctx.rotate(i/9*TAU+seed);ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(10*s,-7*s,20*s,2*s);ctx.quadraticCurveTo(10*s,1,0,0);ctx.fillStyle=i%2?'#23864a':'#3fb868';ctx.fill();ctx.strokeStyle='#8fe39a88';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(1,0);ctx.quadraticCurveTo(10*s,-4*s,18*s,1.4*s);ctx.stroke();ctx.restore()}circ(x-2,y-2,2.2,'#7a4a22');circ(x+2,y-3,2.2,'#8f5a2c')}
function house(x,y,seed){ctx.save();ctx.translate(x,y);ell(6,13,20,6,'#0003');rr(-15,-9,21,22,1.5,'#fffdf4');ctx.fillStyle='#d6cdbb';ctx.fillRect(5,-7,8,20);ctx.fillStyle='#fff';ctx.fillRect(-15,-12,28,4);ctx.fillStyle='#e6decd';ctx.fillRect(-15,-8.6,28,1.2);
 const d=seed>.5?'#1f8a55':'#2f74b5';rr(-11,-4,6,6,.8,d);line(-8,-4,-8,2,'#ffffff99',.8);rr(-2,2,5.5,11,.8,d);circ(2.3,8,.7,'#ffe08a');rr(6.5,-3,4,6,.6,d);rr(4,-18,5,7,.8,'#fffdf4');rr(3.4,-19,6.2,2,.6,'#d6cdbb');for(let i=0;i<4;i++)circ(-13+i*2.6,12,2.1,i%2?'#ff5fa2':'#3fa55c');ctx.restore()}
function bakeCoast(){const w=96;return bake(w,LT,2,()=>{const P=o=>{ctx.beginPath();ctx.moveTo(-4,-4);for(let y=-4;y<=LT+4;y+=5)ctx.lineTo(E(y)+o,y);ctx.lineTo(-4,LT+4);ctx.closePath()},f=(o,c)=>{P(o);ctx.fillStyle=c;ctx.fill()};
 if(lv===0){for(let i=0;i<9;i++)f(38-i*3.4,'#b9ffe91c');f(5,'#d9b98855');f(1,'#6b5548');f(-3,'#8a6c57');f(-7,'#b58f6c');f(-13,'#d8b489')}
 else{for(let i=0;i<8;i++)f(30-i*3,'#ff7a2e12');f(2,'#140c10');f(-3,'#2a1a1e');f(-9,'#40262a');f(-17,'#5a3331')}
 P(0);ctx.save();ctx.clip();for(let i=0;i<900;i++){const y=hs(i)*LT,x=hs(i+.5)*60;circ(x,y,.5+hs(i+.2)*1.5,lv===0?(i%3?'#6b4a3626':'#fff3d544'):(i%3?'#0006':'#a8605033'))}
  for(let i=0;i<46;i++){const y=hs(i+31)*LT,x=E(y)-hs(i+77)*9;ctx.save();ctx.translate(x,y);poly(7,3+hs(i)*5,i,1);ctx.fillStyle='#1d1418';ctx.fill();poly(7,3+hs(i)*5,i,.62,-1,-1.4);ctx.fillStyle=lv===0?'#6d5a58':'#5b3c3c';ctx.fill();ctx.restore()}ctx.restore();
 const C=lv===0?80:160;for(let m=-1;m<=LT/C;m++){const n=mod(m,LT/C),y=m*C+34+hs(n+5)*14,e=E(y),t=hs(n*3.3+1);
  if(lv===0){const x=e*.4;if(n%3===0)house(x,y,t);else if(n%3===1)palm(x+2,y,1,t*3);else if(t>.5){ell(x+5,y+6,14,9,'#0003');for(let i=0;i<8;i++){ctx.beginPath();ctx.moveTo(x,y);ctx.arc(x,y,13.5,i/8*TAU,(i+1)/8*TAU);ctx.closePath();ctx.fillStyle=i%2?'#fff8ea':'#ff5d5d';ctx.fill()}ctx.fillStyle=lg(x-13,y-13,x+13,y+13,'#fff6','#0003');ctx.beginPath();ctx.arc(x,y,13.5,0,TAU);ctx.fill();circ(x,y,1.8,'#fff');rr(x-3,y+19,8,17,2,'#59b7e8');rr(x-3,y+19,8,5,2,'#fff')}
   else{for(const[a,b,s]of[[0,0,1],[8,9,.7],[-7,11,.6]]){ell(x+a+3,y+b+4,7*s,4*s,'#0003');rr(x+a-3.4*s,y+b-11*s,7*s,15*s,3.4*s,'#3f9a5c');line(x+a,y+b-9*s,x+a,y+b+2*s,'#8ddb9a',1);circ(x+a,y+b-11.5*s,2*s,'#ff5fa2')}}}
  else if(n%2){ell(0,y+4,33,30,'#1d1114');ell(-1,y,30,26,'#6b3b36');ell(-2,y-1,24,20,'#8b4d40');ell(-3,y,18,14,'#b0502a');ell(-3,y+1,14,10,'#ff6a1f');ell(-4,y+2,8,5.5,'#ffe08a')}
  else{for(const[lw,c]of[[22,'#ff5a1f33'],[13,'#7c2412'],[9,'#ff6a1f'],[4,'#ffd45e']]){ctx.beginPath();ctx.moveTo(-6,y-46);ctx.bezierCurveTo(20,y-30,0,y-12,e+1,y);ctx.lineWidth=lw;ctx.lineCap='round';ctx.strokeStyle=c;ctx.stroke()}}}
})}
function bakeSea(){const c=[['#5fe0d8','#27b7c8','#0f8fb0'],['#38888f','#1f6a80','#143f63'],['#3b4596','#2b3379','#1e2560']][lv];
 art.base=bake(W,H,1,()=>{ctx.fillStyle=lg(0,0,0,H,...c);ctx.fillRect(0,0,W,H);if(lv===1){ctx.fillStyle=lg(0,0,W,0,'#ff7a2e66','#ff7a2e00','#ff7a2e00','#ff7a2e66');ctx.fillRect(0,0,W,H)}});
 art.blot=bake(W,LT,.5,()=>{const D=(x,y,r,k,a)=>{for(const o of[-LT,0,LT]){ctx.save();ctx.translate(x,y+o);ctx.scale(1,.6);ctx.fillStyle=rg(0,0,0,r,a,k);ctx.fillRect(-r,-r,r*2,r*2);ctx.restore()}};
  for(let i=0;i<30;i++){const x=hs(i+3)*W,y=hs(i+60)*LT,r=60+hs(i+90)*110,z=[['#02567a','#fff2c0'],['#04213f','#ff9d55'],['#0a0d3a','#7f95ff']][lv][i%2];D(x,y,r,z+'00',z+(i%2?'2e':'55'))}
  if(lv===0)for(let i=0;i<26;i++){const x=90+hs(i+13)*300,y=hs(i+160)*LT;for(let j=0;j<6;j++)ell(x+hs(i*9+j)*34,mod(y+hs(i*7+j)*26,LT),4+hs(j+i)*6,3,['#0b6d6a30','#e88f7a26','#0b6d6a30'][i%3])}
 });
 art.top=bake(W,H,.5,()=>{if(lv===0){ctx.fillStyle=rg(400,-20,10,520,'#fff3c088','#fff3c022','#fff3c000');ctx.fillRect(0,0,W,H)}ctx.fillStyle=rg(200,300,230,470,'#00122a00',lv===2?'#05072a99':'#00122a44');ctx.fillRect(0,0,W,H)});
 if(!caus)caus=makeCaustics();
 art.coast=lv<2?bakeCoast():null;art.rock=lv<2?[0,1,2,3,4].map(i=>bakeRock(i*1.7+.4)):null;
 art.pool=bake(96,96,1.5,()=>{ctx.fillStyle=rg(48,48,5,47,'#d9e1ffdd','#a3b2f5a0','#8f9ff000');ctx.fillRect(0,0,96,96)});
 art.jglow=bake(84,84,1.5,()=>{ctx.fillStyle=rg(42,42,3,41,lv===2?'#ff6be0aa':'#ff5fb066','#ff4fa000');ctx.fillRect(0,0,84,84)});
 art.fire=bake(140,140,1.5,()=>{ctx.fillStyle=rg(70,70,2,70,'#ffd98ccc','#ff7a2e55','#ff5a1f00');ctx.fillRect(0,0,140,140)});
 art.boat=bake(76,124,3.2,()=>{ctx.translate(38,64);lv===2?hullNight():hullDay()});
}
/* ---------- loď (do mezipaměti) ---------- */
function hull(k){ctx.beginPath();ctx.moveTo(0,-52*k);ctx.bezierCurveTo(13*k,-42*k,23.5*k,-22*k,23.5*k,2);ctx.lineTo(20.5*k,37*k);ctx.quadraticCurveTo(0,43*k,-20.5*k,37*k);ctx.lineTo(-23.5*k,2);ctx.bezierCurveTo(-23.5*k,-22*k,-13*k,-42*k,0,-52*k);ctx.closePath()}
function hullDay(){for(const s of[-1,1]){rr(s*9-4,38,8,12,3,'#263746');rr(s*9-2.6,39.5,5.2,5,2,'#5b7488');circ(s*9,47.5,1.2,'#ff5a3c')}
 hull(1);ctx.fillStyle=lg(-24,0,24,0,'#ffffff','#f4f8fa','#b9cbd6');ctx.fill();ctx.strokeStyle='#15567f';ctx.lineWidth=1.6;ctx.stroke();hull(.9);ctx.strokeStyle='#1f86cf';ctx.lineWidth=1.8;ctx.stroke();hull(.82);ctx.fillStyle='#8a5a30';ctx.fill();
 ctx.save();hull(.785);ctx.clip();ctx.fillStyle=lg(0,-45,0,40,'#e0ac70','#c98f55');ctx.fillRect(-30,-60,60,110);for(let i=0;i<9;i++)line(-20+i*5,-50,-20+i*5,42,'#9a6436',.9);for(let i=0;i<26;i++)line(-20+Math.floor(hs(i)*8)*5+.5,-46+hs(i+9)*88,-16+Math.floor(hs(i)*8)*5,-46+hs(i+9)*88,'#9a643699',.7);ctx.fillStyle=lg(-20,0,20,0,'#0004','#0000','#fff0','#fff3');ctx.fillRect(-30,-60,60,110);ctx.restore();
 ctx.beginPath();ctx.moveTo(0,-41);ctx.lineTo(7,-31);ctx.lineTo(-7,-31);ctx.closePath();ctx.fillStyle='#f4f8fa';ctx.fill();circ(0,-34,1.7,'#5b7488');
 for(let j=0;j<5;j++){rr(-17.5,-7+j*9.3,35,4.6,2,'#0003');rr(-17.5,-8.3+j*9.3,35,4.4,2,'#2f7fc0');rr(-17.5,-8.3+j*9.3,35,1.6,.8,'#8cc8f0')}
 rr(-13,-28,26,6,2.5,'#16324a');rr(-11.5,-27.4,23,2.2,1,'#7fd8ff');circ(8,-23.6,1.1,'#ffc65c');circ(-8,-23.6,1.1,'#5fe0a0');
 for(const s of[-1,1]){circ(s*22.6,-6,3.8,null,'#fff',3);ctx.setLineDash([3,3]);circ(s*22.6,-6,3.8,null,'#ff5a3c',3);ctx.setLineDash([]);rr(s*23-1.8,10,3.6,8,1.8,'#ffc65c');rr(s*22-1.8,24,3.6,8,1.8,'#ffc65c')}}
function hullNight(){for(const s of[-1,1])rr(s*9-4,38,8,11,2,'#0d0d13','#8a8fae',1);
 hull(1);ctx.fillStyle=lg(-24,0,24,0,'#b0b3c0','#8b8e9c','#5d5f6d');ctx.fill();ctx.strokeStyle='#eceffd';ctx.lineWidth=1.8;ctx.stroke();
 ctx.save();hull(.98);ctx.clip();for(let i=0;i<120;i++)circ(-24+hs(i)*48,-52+hs(i+7)*92,.4+hs(i+3)*.9,i%2?'#0002':'#fff2');for(let y=-34;y<40;y+=12)line(-24,y,24,y,'#0003',1);ctx.restore();
 for(const s of[-1,1])for(let i=0;i<5;i++)rr(s*20.6-1.2,-9+i*9.2,2.4,6,1,'#ffd98c');
 hull(.79);ctx.fillStyle='#1a1b24';ctx.fill();ctx.strokeStyle='#0008';ctx.lineWidth=1.5;ctx.stroke();rr(-5,-42,10,9,1.5,'#0d0d13','#8a8fae',1);line(-2.5,-39.5,2.5,-35.5,'#fff',1.3);line(2.5,-39.5,-2.5,-35.5,'#fff',1.3)}
/* ---------- zvuk ---------- */
let nbuf;
function slide(a,b,d,type='sine',vol=.15,when=0){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+when;o.type=type;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
function noise(d,f,type,vol,when=0,out){if(!ac)return;if(!nbuf){nbuf=ac.createBuffer(1,ac.sampleRate*.5,ac.sampleRate);const q=nbuf.getChannelData(0);for(let i=0;i<q.length;i++)q[i]=Math.random()*2-1}
 const s=ac.createBufferSource(),fi=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime+Math.max(0,when);s.buffer=nbuf;fi.type=type;fi.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(fi).connect(g).connect(out||ac.destination);s.start(t);s.stop(t+d)}
const splash=()=>noise(.28,1400,'bandpass',.16);
function note(t,f,d,type,vol,cut){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+d);let n=o;if(cut){const l=ac.createBiquadFilter();l.type='lowpass';l.Q.value=7;l.frequency.setValueAtTime(cut,t);l.frequency.exponentialRampToValueAtTime(cut*.35,t+d);o.connect(l);n=l}n.connect(g).connect(mg);o.start(t);o.stop(t+d+.02);return o}
const S16=[60/126/4,60/104/4,60/126/4];
function music(){if(!ac||ac.state!=='running')return;
 if(!mg){mg=ac.createGain();mg.gain.value=.5;mg.connect(ac.destination)}
 const now=ac.currentTime,L=S16[lv];if(!beatNext||beatNext<now-.05){beatNext=now+.06;stepN=0;beat0=beatNext}
 while(beatNext<now+.14){const s=stepN,q=s%16,br=Math.floor(s/16),t=beatNext,w=t-now;
  if(lv===2){
   if(q%4===0){note(t,150,.26,'sine',.62).frequency.exponentialRampToValueAtTime(46,t+.11);noise(.02,2500,'highpass',.1,w,mg)}
   if(q%4===2)noise(.07,7500,'highpass',.17,w,mg);else noise(.025,9000,'highpass',.05,w,mg);
   if(q%8===4&&br>1)noise(.13,1700,'bandpass',.24,w,mg);
   const root=[55,55,65.4,49][Math.floor(br/2)%4];
   if(q%4)note(t,root*(q===14?4:2),.13,'sawtooth',.16,420+260*Math.sin(s*.05));
   if(br%4>1&&(q===3||q===6||q===11))for(const m of[4,4.76,6])note(t,root*m,.16,'square',.035,1500)
  }else if(lv===1){
   const r=[110,110,130.8,98][br%4];
   if(q%8===0||q===11)note(t,120,.2,'sine',.34).frequency.exponentialRampToValueAtTime(55,t+.13);
   if(q%4===2)noise(.04,6000,'highpass',.06,w,mg);
   if(q%2===0)note(t,r*[2,3,4,3,2.38,3,4.76,3][q/2],.2,'triangle',.09);
   if(q===0)note(t,r,.5,'triangle',.16)
  }else{
   const r=[130.8,174.6,196,130.8][br%4],ch=[1,1.26,1.5];
   if(q===0||q===6||q===10||q===12)ch.forEach((m,i)=>note(t+i*.012,r*m*2,.22,'triangle',.07));
   if(q===0||q===8)note(t,r/(q?1.334:1),.3,'triangle',.14);
   if(q%4===2)noise(.03,7000,'highpass',.045,w,mg);
   if(br%4>1&&hs(s)>.6)note(t,r*4*ch[Math.floor(hs(s+.5)*3)],.16,'sine',.05)
  }
  stepN++;beatNext+=L}
}
const beatPos=()=>ac&&ac.state==='running'&&beat0&&!window.__manual?Math.max(0,(ac.currentTime-beat0)/(S16[2]*4)):G.t*2.1;
/* ---------- lidé ---------- */
function mkTour(){return{skin:pick(SKIN),hair:pick(HAIR),shirt:pick(SHIRT),hat:pick(['','straw','cap','','snork']),fl:pick(['ring','','duck','ring']),long:Math.random()<.45,wave:1,ph:rnd(0,6)}}
function mkCool(){return{skin:pick(SKIN.slice(0,4)),hair:pick(['#15151c','#15151c','#d9d9e2']),shirt:'#0b0b11',hat:pick(['','beanie','brim','beanie']),fl:'tyre',long:Math.random()<.4,cool:1,ph:rnd(0,6)}}
function mkBad(duck){return duck?{skin:pick(SKIN.slice(0,4)),hair:'#15151c',shirt:'#0b0b11',hat:'neon',fl:'duck',duck:1,ph:rnd(0,6)}:{skin:pick(SKIN),hair:pick(HAIR),shirt:pick(SHIRT),haw:1,hat:pick(['straw','straw','snork']),fl:pick(['flam','flam','ring']),wave:1,ph:rnd(0,6)}}
function head(p,x,y,r){const dk=p.cool||p.duck,t=(G.t||0)+p.ph,blink=t%3.4<.12;
 if(p.long)for(const s of[-1,1])rr(x+s*r*.95-r*.33,y-r*.5,r*.66,r*1.85,r*.33,p.hair,dk?'#d3dbff':null,.8);
 circ(x-r*.98,y+r*.1,r*.22,p.skin);circ(x+r*.98,y+r*.1,r*.22,p.skin);
 circ(x,y,r,p.skin,dk?'#e8edff':'#5a2a1a55',dk?1.3:1);ell(x-r*.28,y-r*.05,r*.55,r*.6,'#ffffff24');ctx.beginPath();ctx.arc(x,y,r*.98,.15,Math.PI-.15);ctx.quadraticCurveTo(x,y+r*.72,x+r*.95,y+r*.15);ctx.fillStyle='#7a2a1a22';ctx.fill();
 ctx.fillStyle=p.hair;ctx.beginPath();ctx.arc(x,y,r*1.05,Math.PI*1.02,TAU-.06);ctx.quadraticCurveTo(x+r*.2,y-r*.8,x-r*.35,y-r*.42);ctx.quadraticCurveTo(x-r*.8,y-r*.4,x-r,y-r*.05);ctx.fill();ctx.beginPath();ctx.arc(x,y,r*.82,Math.PI*1.2,Math.PI*1.5);ctx.strokeStyle='#ffffff44';ctx.lineWidth=r*.12;ctx.stroke();
 if(dk||p.hat==='cap'){rr(x-r*.8,y-r*.14,r*.72,r*.48,r*.16,'#08080c');rr(x+r*.08,y-r*.14,r*.72,r*.48,r*.16,'#08080c');line(x-r*.2,y,x+r*.2,y,'#08080c',r*.14);line(x-r*.62,y+r*.1,x-r*.42,y-r*.03,'#ffffffaa',r*.1);line(x+r*.26,y+r*.1,x+r*.46,y-r*.03,'#ffffffaa',r*.1)}
 else{for(const s of[-1,1]){if(blink)line(x+s*r*.5,y+r*.08,x+s*r*.24,y+r*.08,'#231815',r*.1);else{ell(x+s*r*.37,y+r*.04,r*.2,r*.24,'#fff');circ(x+s*r*.36,y+r*.06,r*.13,'#231815');circ(x+s*r*.36-r*.04,y+r*.01,r*.045,'#fff')}ell(x+s*r*.62,y+r*.38,r*.2,r*.13,'#ff6a5a70')}}
 ell(x,y+r*.26,r*.12,r*.08,'#7a2a1a44');
 if(p.cool)line(x-r*.25,y+r*.58,x+r*.25,y+r*.58,'#5b2b2b',r*.12);
 else{ctx.beginPath();ctx.arc(x,y+r*.4,r*.36,.05,Math.PI-.05);ctx.closePath();ctx.fillStyle='#7c2430';ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(x-r*.26,y+r*.41,r*.52,r*.1)}
 if(p.hat==='straw'){ell(x,y-r*.52,r*1.62,r*.44,'#c8922f');ell(x,y-r*.6,r*1.55,r*.36,'#ffdb7d');rr(x-r*.75,y-r*1.45,r*1.5,r*.92,r*.42,'#ffe294');rr(x-r*.75,y-r*1.45,r*.6,r*.92,r*.3,'#ffffff44');ctx.fillStyle='#e4483c';ctx.fillRect(x-r*.77,y-r*.9,r*1.54,r*.25)}
 if(p.hat==='cap'||p.hat==='neon'){const n=p.hat==='neon';ctx.beginPath();ctx.arc(x,y-r*.32,r*1.04,Math.PI,TAU);ctx.closePath();ctx.fillStyle=n?'#ff3fa4':'#2d6cdf';ctx.fill();ctx.beginPath();ctx.arc(x,y-r*.32,r*.75,Math.PI*1.15,Math.PI*1.5);ctx.strokeStyle='#ffffff66';ctx.lineWidth=r*.16;ctx.stroke();rr(x-r*.1,y-r*.5,r*1.5,r*.3,r*.14,n?'#ffe14d':'#1f4fb0');circ(x,y-r*1.36,r*.13,n?'#ffe14d':'#fff')}
 if(p.hat==='snork'){rr(x-r*.88,y-r*.38,r*1.76,r*.78,r*.32,'#8fe6ff66','#ff7a2e',r*.2);line(x-r*.6,y-r*.05,x-r*.3,y-r*.22,'#ffffffcc',r*.1);line(x+r*1.15,y+r*.5,x+r*1.15,y-r*1.35,'#ff7a2e',r*.28);line(x+r*1.15,y-r*1.1,x+r*1.15,y-r*1.4,'#fff',r*.28)}
 if(p.hat==='beanie'){ctx.beginPath();ctx.arc(x,y-r*.3,r*1.1,Math.PI,TAU);ctx.closePath();ctx.fillStyle='#0c0c12';ctx.fill();ctx.strokeStyle='#d3dbff';ctx.lineWidth=1.2;ctx.stroke();rr(x-r*1.12,y-r*.5,r*2.24,r*.32,r*.14,'#22222e')}
 if(p.hat==='brim'){ell(x,y-r*.5,r*1.65,r*.38,'#0c0c12');ctx.strokeStyle='#d3dbff';ctx.lineWidth=1.2;ctx.stroke();rr(x-r*.75,y-r*1.4,r*1.5,r*.95,r*.25,'#0c0c12','#d3dbff',1.2);ctx.fillStyle='#4a4f6b';ctx.fillRect(x-r*.72,y-r*.8,r*1.44,r*.16)}
}
function person(p,x,y,s=1,rot=0,dry=0){
 const t=G.t+p.ph,bob=Math.sin(t*2.6)*1.8,w=Math.sin(t*8),rim=p.cool||p.duck;
 ctx.save();ctx.translate(x,y);ctx.scale(s,s);
 if(!rot&&!dry){for(let i=0;i<2;i++){const r=(t*.6+i*.5)%1;ctx.strokeStyle=`rgba(255,255,255,${.55*(1-r)})`;ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(0,13,17+r*17,7+r*8,0,0,TAU);ctx.stroke()}ell(2,17,22,7,'#00182a4d')}
 ctx.rotate(rot||Math.sin(t*1.7)*.07);ctx.translate(0,bob);
 const fc={ring:['#ff4d4d','#ffd9d4'],duck:['#ffd42e','#e39a00'],flam:['#ff6fae','#d9427f'],tyre:['#17171f','#7d85ad']}[dry?'':p.fl];
 if(fc)ell(0,9,20,8,fc[1]);
 if(p.wave)for(const q of[-1,1]){const hx=q*18,hy=-8-q*w*-5;line(q*10,4,hx,hy,p.shirt,7);line(q*13.5,-1.5+(hy+8)*.4,hx,hy,p.skin,5.4);circ(hx,hy,3.6,p.skin)}
 rr(-11.5,0,23,17,7,p.shirt,rim?'#d3dbff':null,1.4);ctx.fillStyle='#0000001f';ctx.fillRect(5,3,6,13);
 rr(-4,-2,8,6,3,p.skin);
 if(p.haw){for(const[a,b,c]of[[-7,5,'#fff'],[5,5,'#ffe14d'],[-1,10,'#fff'],[9,11,'#39e08a']]){for(let i=0;i<5;i++)circ(a+Math.cos(i*1.257)*1.9,b+Math.sin(i*1.257)*1.9,1.25,c);circ(a,b,1,'#e4483c')}}
 if(p.cool){line(-8,5,7,9.5,'#262633',5);line(8,5,-7,9.5,'#262633',5);line(-8,3,7,7.6,'#9aa3cd',1);circ(7,9,2.6,p.skin);circ(-7,9,2.6,p.skin)}
 head(p,0,-9,10.5);
 if(fc){const arc=(a,b,lw,c)=>{ctx.beginPath();ctx.ellipse(0,11,20,8,0,a,b);ctx.lineWidth=lw;ctx.strokeStyle=c;ctx.stroke()};ctx.lineCap='round';
  arc(.1,Math.PI-.1,9,p.fl==='tyre'?'#c3ccf5':'#00000030');arc(.1,Math.PI-.1,p.fl==='tyre'?6.6:8,p.fl==='tyre'?'#121219':fc[0]);
  if(p.fl==='ring'){ctx.lineCap='butt';for(const a of[.5,1.45,2.4])arc(a,a+.32,8,'#fff');ctx.lineCap='round'}
  if(p.fl==='flam'){ctx.beginPath();ctx.moveTo(18,12);ctx.bezierCurveTo(34,4,14,-8,24,-15);ctx.lineWidth=6.4;ctx.strokeStyle='#ff6fae';ctx.stroke();circ(25,-15,5.4,'#ff6fae');line(29,-14,32.5,-9.5,'#22222a',4);line(28.5,-14.6,30,-13,'#fff',2.5);circ(26,-16.4,1.3,'#22222a');ell(-19,6,5,3,'#ff9ccb',.6)}
  if(p.fl==='duck'){circ(20,2,7.4,'#ffd42e');ell(28.5,3.5,4.4,2.5,'#ff8a1f');circ(22,0,1.6,'#22222a');circ(21.5,-.5,.5,'#fff')}
  ctx.beginPath();ctx.ellipse(-2,9,20,8,0,1.9,2.7);ctx.lineWidth=1.8;ctx.strokeStyle='#ffffff99';ctx.stroke()
 }else if(!dry){ctx.beginPath();ctx.ellipse(0,14,16,5,0,0,Math.PI);ctx.strokeStyle='#ffffffdd';ctx.lineWidth=3;ctx.lineCap='round';ctx.stroke()}
 ctx.restore()}
/* ---------- loď (živá) ---------- */
function captain(x,y){ell(x+1,y+6,10,6,'#0004');line(x-8.5,y+3,x-5,y-6,'#24527d',4.4);line(x+8.5,y+3,x+5,y-6,'#24527d',4.4);ell(x,y+4,10,6,'#24527d');line(x-8.5,y+3,x-6,y+3,'#ffc65c',2);line(x+6,y+3,x+8.5,y+3,'#ffc65c',2);circ(x-5,y-7,2.3,'#f0c096');circ(x+5,y-7,2.3,'#f0c096');circ(x,y,7,'#fff','#16324a',1.1);ell(x-2,y+1,3.4,3,'#dfe9ef');ctx.beginPath();ctx.arc(x,y-1,6.8,Math.PI*1.12,TAU-.38);ctx.lineWidth=3.4;ctx.strokeStyle='#16324a';ctx.stroke();circ(x,y-5,1.9,'#ffc65c')}
function boat(){
 const night=lv===2,bp=beatPos(),kick=Math.pow(1-(bp%1),2),bob=Math.sin(G.t*2.2)*.018;
 if(night){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const a=G.t*.35+i*TAU/5+Math.sin(G.t*.5+i)*.4,h=(G.t*9+i*72)%360;ctx.fillStyle=rg(B.x,B.y,10,230,`hsla(${h},95%,62%,.4)`,`hsla(${h},95%,58%,.13)`,`hsla(${h},95%,58%,0)`);ctx.beginPath();ctx.moveTo(B.x,B.y);ctx.arc(B.x,B.y,230,a-.19,a+.19);ctx.closePath();ctx.fill()}ctx.restore()}
 ctx.save();ctx.translate(B.x+8,B.y+11);ctx.rotate(B.rot);hull(1.03);ctx.fillStyle='#00102a44';ctx.fill();ctx.restore();
 ctx.save();ctx.translate(B.x,B.y);ctx.rotate(B.rot+(inv>1.2?Math.sin(G.t*22)*.1:0));ctx.scale(1+B.sq*.13+bob,1-B.sq*.1-bob);
 const f=Math.sin(G.t*9)*2;ctx.lineCap='round';for(const s of[-1,1]){for(const[lw,c,o]of[[7,'#ffffff44',4],[3.5,'#ffffffdd',0]]){ctx.beginPath();ctx.moveTo(s*2,-52);ctx.quadraticCurveTo(s*(22+f+o),-32,s*(28+f+o),2);ctx.lineWidth=lw;ctx.strokeStyle=c;ctx.stroke()}for(let i=0;i<3;i++){const q=(G.t*2+i/3+(s>0?.17:0))%1;circ(s*(10+q*24),-42+q*46,2.6*(1-q)+.5,`rgba(255,255,255,${1-q})`)}}
 if(inv>0&&!sh)ctx.globalAlpha=.7+.12*Math.sin(G.t*6);
 ctx.drawImage(art.boat,-38,-64,76,124);
 if(night)for(let i=0;i<3;i++)for(let j=0;j<5;j++){rr(-15.6+i*10.6,-11.6+j*9.3,9.8,8.6,1.6,`hsl(${(G.t*12+i*46+j*58)%360},78%,${48+kick*4}%)`);ctx.fillStyle='#ffffff2e';ctx.fillRect(-14.6+i*10.6,-10.8+j*9.3,7.8,1.6)}
 riders.forEach((p,i)=>{const c=i%3,r=Math.floor(i/3),y0=-6.5+r*9.3,dy=night?-Math.abs(Math.sin(Math.PI*(bp+(i%2)*.5)))*2.6:Math.sin(G.t*3+i)*.7,x=(c-1)*10.6,y=y0+dy,q=back(Math.min(1,(G.t-p.on)/.35));ell(x+.8,y0+2.6,5,3.6,'#0006');ctx.save();ctx.translate(x,y);ctx.scale(q,q);
  if(night){ell(0,2.4,5.6,3.4,'#0b0b11');circ(0,0,4.4,p.hair==='#d9d9e2'?p.hair:'#0b0b11','#eef1ff',1.1);ell(0,2,2.8,1.8,p.skin)}
  else{ell(0,2,5.6,3.6,p.shirt);if(p.hat==='straw'){circ(0,0,5.4,'#ffdb7d','#c8922f',.8);circ(0,0,3,'#ffe9a8','#e4483c',1.2)}else{circ(0,0,4.4,p.hat==='cap'?'#2d6cdf':p.hair,'#ffffffbb',.9);if(p.hat==='cap')rr(-3,-6.4,6,3,1.4,'#1f4fb0');else ell(-1.2,-1.4,1.5,1.1,'#ffffff55')}}ctx.restore()});
 if(night)for(const s of[-1,1]){rr(s*13.4-5,-27,10,12,2,'#0d0d13','#aab1d6',1);circ(s*13.4,-21,2.8+kick*1.7,'#4a4f6b','#aab1d6',.8);circ(s*13.4,-21,1.3,'#eef1ff')}
 captain(0,-20);
 if(night){const r=7;circ(0,40,r+1,'#0008');circ(0,39,r,'#cfd6f2');ctx.save();ctx.beginPath();ctx.arc(0,39,r,0,TAU);ctx.clip();const o=(G.t*3)%3.4;for(let i=-3;i<3;i++)for(let j=-2;j<3;j++){ctx.fillStyle=`hsla(${(G.t*10+i*50+j*70+360)%360},80%,68%,.75)`;ctx.fillRect(i*3.4+o,38+j*3.4,2.5,2.5)}ctx.restore();circ(-2.4,36.4,1.7,'#fff')}
 else{const w=Math.sin(G.t*7)*2.5;line(0,38,0,56,'#7a5230',1.8);['#fff','#1d6fd1','#ffd23c'].forEach((c,i)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(i*5,46+w*i*.4);ctx.lineTo(i*5+5.2,46+w*(i+1)*.4);ctx.lineTo(i*5+5.2,55+w*(i+1)*.4);ctx.lineTo(i*5,55+w*i*.4);ctx.fill()})}
 ctx.restore();
 if(sh>0){const a=sh<1.5?.4+.25*Math.sin(G.t*6):.75,r=60+Math.sin(G.t*4)*2,y=B.y-4;ctx.fillStyle=rg(B.x,y,r*.55,r,'#9ff2ff00','#9ff2ff4d');ctx.beginPath();ctx.arc(B.x,y,r,0,TAU);ctx.fill();circ(B.x,y,r,null,`rgba(210,250,255,${a})`,2.5);ctx.lineCap='round';ctx.beginPath();ctx.arc(B.x,y,r-8,Math.PI*1.1,Math.PI*1.4);ctx.strokeStyle='#ffffffaa';ctx.lineWidth=4;ctx.stroke();ctx.beginPath();ctx.arc(B.x,y,r+6,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,sh/shMax()));ctx.strokeStyle='#ffc65c';ctx.lineWidth=3.5;ctx.stroke();for(let i=0;i<2;i++){const an=G.t*2.4+i*Math.PI;dolphin(B.x+Math.cos(an)*r,y+Math.sin(an)*r,.42,an+Math.PI/2,1)}}
}
const shMax=()=>6+G.ease*.5;
function dolphin(x,y,s,rot,dir){ctx.save();ctx.translate(x,y);ctx.scale(s*dir,s);ctx.rotate(rot);
 ctx.fillStyle='#41637f';ctx.beginPath();ctx.moveTo(-32,2);ctx.quadraticCurveTo(-42,-3,-49,-11);ctx.quadraticCurveTo(-41,-1,-43,2);ctx.quadraticCurveTo(-41,6,-48,14);ctx.quadraticCurveTo(-40,9,-32,3);ctx.fill();
 ctx.beginPath();ctx.moveTo(-6,-13);ctx.quadraticCurveTo(-10,-26,-19,-27);ctx.quadraticCurveTo(-14,-16,-15,-11);ctx.fill();
 ctx.fillStyle=lg(0,-15,0,12,'#4f7c9f','#7fabc9','#f2fafd');ctx.beginPath();ctx.moveTo(-38,3);ctx.bezierCurveTo(-20,-17,14,-19,28,-6);ctx.quadraticCurveTo(38,-3,44,0);ctx.quadraticCurveTo(43,5,29,5);ctx.bezierCurveTo(12,15,-14,11,-38,3);ctx.fill();ctx.strokeStyle='#ffffffcc';ctx.lineWidth=1.3;ctx.stroke();
 ctx.beginPath();ctx.moveTo(-14,-9);ctx.quadraticCurveTo(4,-15,20,-9);ctx.strokeStyle='#ffffff66';ctx.lineWidth=2.6;ctx.lineCap='round';ctx.stroke();
 ctx.fillStyle='#41637f';ctx.beginPath();ctx.moveTo(8,6);ctx.quadraticCurveTo(3,18,-7,20);ctx.quadraticCurveTo(-3,11,-1,6);ctx.fill();
 circ(24,-4,2.3,'#12202c');circ(24.6,-4.7,.8,'#fff');ctx.beginPath();ctx.moveTo(41,2);ctx.quadraticCurveTo(33,4,27,0);ctx.strokeStyle='#41637f';ctx.lineWidth=1.2;ctx.stroke();ctx.restore()}
/* ---------- překážky ---------- */
function jelly(o){const p=Math.sin(G.t*4+o.ph);put(art.jglow,o.x,o.y);ctx.save();ctx.translate(o.x,o.y);
 ctx.lineCap='round';for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(i*4,4);ctx.bezierCurveTo(i*5+Math.sin(G.t*5+i+o.ph)*5,11,i*3+Math.sin(G.t*4+i)*5,17,i*4.5+Math.sin(G.t*4+i+1)*5,25-Math.abs(i)*2.4);ctx.strokeStyle=i%2?'#ffd8f2':'#ff8ed0';ctx.lineWidth=i%2?1.6:2.8;ctx.stroke()}
 ctx.scale(1+p*.09,1-p*.09);ctx.beginPath();ctx.arc(0,3,16.5,Math.PI,TAU);for(let i=0;i<4;i++)ctx.quadraticCurveTo(12.4-i*8.2,10,8.3-i*8.3,3);ctx.closePath();ctx.fillStyle=rg(-4,-8,1,24,'#ffd9f2','#ff7cca','#c9247f');ctx.fill();ctx.strokeStyle='#ffffffdd';ctx.lineWidth=1.6;ctx.stroke();
 ell(-6,-7,4.4,2.4,'#ffffffcc',-.6);circ(6,-8,1.5,'#ffffff88');circ(9,-3,1.1,'#ffffff88');for(const s of[-1,1]){circ(s*4.6,0,2.4,'#fff');circ(s*4.2,.5,1.4,'#4a1036');line(s*8,-4.6,s*2.6,-2.6,'#4a1036',1.7)}ctx.beginPath();ctx.arc(0,6,2.4,Math.PI*1.1,-.1);ctx.strokeStyle='#4a1036';ctx.lineWidth=1.3;ctx.stroke();ctx.restore()}
function bombDraw(b){if(b.t<=0)return;const k=1-b.t/b.T,r=b.r;ctx.save();ctx.translate(b.x,b.y);ctx.scale(1,.88);circ(0,0,r,`rgba(255,80,20,${.1+.18*k})`);circ(0,0,r*(.3+.62*k),`rgba(18,3,5,${.3+.42*k})`);
 ctx.save();ctx.rotate(G.t*.8);ctx.setLineDash([9,7]);circ(0,0,r,null,'#ffe98c',3.4);ctx.setLineDash([]);ctx.restore();circ(0,0,r*(1.95-.95*k),null,`rgba(255,120,60,${.3+.65*k})`,3);ctx.restore()}
function bombSky(b){if(b.t<=0){const k=-b.t/.6;ctx.save();ctx.globalAlpha=1-k;put(art.fire,b.x,b.y,1-k*.5);circ(b.x,b.y,b.r*(.6+k*1),null,'#fff',6*(1-k)+1);for(let i=0;i<9;i++){const a=i/9*TAU+b.x,q=eo(k);circ(b.x+Math.cos(a)*34*q,b.y+Math.sin(a)*24*q-26*q*(1-k),5*(1-k)+1.5,'#e8fbff')}for(let i=0;i<5;i++)circ(b.x+Math.cos(i*1.3)*22*k,b.y-40*k-i*5,8+15*k,'#ffffff48');ctx.restore();return}
 const k=b.t/b.T;if(k>.62)return;const h=k/.62,x=b.x+b.sx*h,y=b.y-430*h;
 for(let i=8;i>0;i--){const q=h+i*.022;circ(b.x+b.sx*q+Math.sin(i*2+G.t*20)*2,b.y-430*q,13-i*1.3,`rgba(255,${205-i*20},60,${.5-i*.05})`)}
 put(art.fire,x,y,.62);ctx.save();ctx.translate(x,y);ctx.rotate(G.t*5);poly(8,14,b.sx,1);ctx.fillStyle='#ff7a2e';ctx.fill();poly(8,14,b.sx,.8);ctx.fillStyle='#2e1518';ctx.fill();line(-5,-3,1,2,'#ffd45e',2);line(1,2,4,-5,'#ff7a2e',2);line(1,2,3,7,'#ffd45e',2);ctx.restore()}
function gull(x,y,s,ph,d){const f=Math.sin(G.t*5+ph);ctx.save();ctx.translate(x,y);ctx.scale(s*d,s);ctx.rotate(.12);for(const q of[-1,1]){ctx.beginPath();ctx.moveTo(3,0);ctx.quadraticCurveTo(4,q*(11+f*2),-5,q*(24+f*4));ctx.quadraticCurveTo(-5,q*10,-5,0);ctx.fillStyle='#f4f8fb';ctx.fill();ctx.beginPath();ctx.moveTo(-1.5,q*(17+f*3));ctx.lineTo(-5,q*(24+f*4));ctx.lineTo(-5,q*(15+f*2));ctx.fillStyle='#46525e';ctx.fill()}ell(0,0,10,3.6,'#fff');ctx.beginPath();ctx.moveTo(-8,0);ctx.lineTo(-15,-4);ctx.lineTo(-15,4);ctx.fill();circ(9,0,3,'#fff');line(12,0,14,0,'#ff9d2e',2);ctx.restore()}
/* ---------- krajina ---------- */
function shore(s){const c=cam+s*640,o=mod(c,LT);ctx.save();if(s){ctx.translate(W,0);ctx.scale(-1,1)}for(const y of[o-LT,o])if(y<H&&y+LT>0)ctx.drawImage(art.coast,0,y,96,LT);
 const P=(d,a)=>{ctx.beginPath();for(let y=-14;y<=H+14;y+=12){const x=E(y-c)+d+Math.sin(y*.09+G.t*1.3)*a;ctx[y<-10?'moveTo':'lineTo'](x,y)}};const f=(G.t*.32+s*.5)%1;
 ctx.lineJoin='round';P(2.5+Math.sin(G.t*1.4)*1.5,1.2);ctx.strokeStyle=lv?'#ffe3d088':'#ffffffee';ctx.lineWidth=3.4;ctx.stroke();P(20-f*17,2);ctx.strokeStyle=`rgba(255,255,255,${(lv?.35:.7)*Math.sin(f*Math.PI)})`;ctx.lineWidth=2.4;ctx.stroke();
 if(lv===1){for(let n=0;n<8;n++){const y=mod(n*160+34+hs(n+5)*14+c,LT);if(y>H+60)continue;const e=E(y-c);if(n%2===0){ctx.globalAlpha=.65+.25*Math.sin(G.t*1.5+n);put(art.fire,e+3,y,.62);ctx.globalAlpha=1;for(let i=0;i<4;i++){const q=(G.t*.35+i/4+hs(n))%1;circ(e+5+q*14,y-q*40,4+q*11,`rgba(255,255,255,${.42*(1-q)})`)}}else{ctx.globalAlpha=.5+.2*Math.sin(G.t*1.3+n);put(art.fire,2,y,.8);ctx.globalAlpha=1}}}
 ctx.restore()}
function sea(){ctx.drawImage(art.base,0,0,W,H);const o=mod(cam,LT);for(const y of[o-LT,o])if(y<H&&y+LT>0)ctx.drawImage(art.blot,0,y,W,LT);
 for(let i=0;i<5;i++){const y=mod(hs(i+70)*800+cam*.85,760)-60,x=mod(hs(i+40)*W+G.t*14*(i%2?1:-1),W+60)-30;for(let j=0;j<4;j++){const d=i%2?1:-1,a=x+(j%2)*17*d-j*6*d,b=y+j*8+Math.sin(G.t*2+j)*2;ell(a,b,7,2.4,lv===2?'#9fb2ff24':'#04384f40');line(a-7*d,b,a-11*d,b+Math.sin(G.t*9+j)*2.4,lv===2?'#9fb2ff24':'#04384f40',2)}}
 const A=[.3,.17,.13][lv],D=(s,al,dx,dy)=>{ctx.globalAlpha=al;const p=200*s;ctx.drawImage(caus,mod(dx,p)-p,mod(dy,p)-p,600*s,840*s)};
 D(1,A,G.t*7,cam);D(1.36,A*.75,-G.t*9+Math.sin(G.t*.6)*8,cam+G.t*6);ctx.globalAlpha=1;
 if(lv===2){for(let i=0;i<22;i++){const y=mod(i*31+cam*.3,682)-20,q=Math.sin(G.t*1.2+i*2.1);ell(296+Math.sin(G.t*.8+i*1.7)*10,y,22+hs(i)*34+q*9,2.6,`rgba(236,240,255,${.16+.07*q})`)}}
 ctx.beginPath();for(let i=0;i<22;i++){const y=mod(hs(i+100)*700+cam,690)-25,x=hs(i+200)*W+Math.sin(G.t*1.1+i)*5,w=(5+hs(i+300)*7)*(.8+.3*Math.sin(G.t*1.6+i*2));ctx.moveTo(x-w*2,y);ctx.quadraticCurveTo(x-w,y-w*.7,x,y);ctx.quadraticCurveTo(x+w,y-w*.7,x+w*2,y)}ctx.strokeStyle=lv===2?'#c4ceff55':'#ffffff77';ctx.lineWidth=2;ctx.lineCap='round';ctx.stroke();
 if(lv<2)shore(0);if(lv===1)shore(1)}
let crowd=[];
function pier(k){const y=-170+210*eo(k),n=lv===2;ctx.save();ctx.translate(0,y);
 rr(-10,48,420,74,4,'#00122a44');rr(168,90,80,72,4,'#00122a44');for(const x of[34,120,280,366]){rr(x-7,60,14,56,5,'#4a2f1b');rr(x-7,60,5,56,2,'#7a5233')}
 rr(-10,30,420,74,4,n?'#54576a':'#8a5a30');for(let x=-6;x<410;x+=21){rr(x,33,18.5,68,2,n?(x%2?'#7b8095':'#70748a'):(x%2?'#d6a368':'#c99459'));line(x+3,36,x+3,96,'#fff2',1)}
 rr(164,60,72,88,4,n?'#54576a':'#8a5a30');for(let i=0;i<5;i++){rr(167,63+i*16.8,66,14.4,2,n?'#7b8095':'#d6a368');line(170,65+i*16.8,230,65+i*16.8,'#fff2',1)}
 crowd.forEach((p,i)=>person(p,[34,82,318,366][i],72-Math.abs(Math.sin(G.t*5+i))*7,1,0,1));
 ctx.beginPath();for(let x=-10;x<=410;x+=70){ctx.moveTo(x,22);ctx.quadraticCurveTo(x+35,46,x+70,22)}ctx.strokeStyle='#0b2a3a';ctx.lineWidth=1.6;ctx.stroke();for(let i=0;i<24;i++){const x=-6+i*17.6,q=mod(x+10,70)/70;circ(x,22+48*q*(1-q)+4,4,['#ff5d73','#ffc65c','#5fe0a0','#69b8ff'][i%4]);circ(x-1,25+48*q*(1-q),1.2,'#fffa')}
 const s=['PŘÍSTAV','LÁVA BAR','AFTERPARTY'][lv];rr(122,46,160,40,9,'#0004');rr(120,42,160,40,9,n?'#0d0d13':'#16324a','#ffc65c',3);txt(s,200,63,20,'#ffe9b0','center',800);ctx.restore()}
/* ---------- řeč ---------- */
function say(who,s,prio=0){if(bub&&bub.t>0&&(bub.pr>prio||(!prio&&bub.a<1.1)))return;bub={who,s,t:2.8,a:0,pr:prio}}
function line1(list){let s,i=0;do s=pick(list);while(s===lastSay&&i++<8);lastSay=s;return s}
const deck={},touch=new Map();function next(i){if(!deck[i]||!deck[i].length)deck[i]=shuffle(SAY.pick[i]);return deck[i].pop()}
function bubble(){if(!bub||bub.t<=0)return;const b=bub,k=Math.min(back(b.a/.28),b.t/.18);ctx.save();ctx.globalAlpha=clamp(k,0,1);ctx.translate(34,82);const z=.6+.4*k;ctx.scale(z,z);ctx.translate(-34,-82);
 circ(35,85,24,'#0004');circ(34,82,24,b.who==='bouncer'?'#3a3f63':lv===2?'#5d68b8':'#1c7f9c','#fff8e7',2.5);
 ctx.save();ctx.beginPath();ctx.arc(34,82,22.6,0,TAU);ctx.clip();
 if(b.who==='bouncer'){rr(9,94,50,24,9,'#0b0b11','#d3dbff',1);rr(27,86,14,12,4,'#b07647');rr(22,67,24,27,10,'#c98a5c');ell(29,72,5,3,'#fff5',-.5);rr(22,76,11,6.6,2,'#08080c');rr(35,76,11,6.6,2,'#08080c');line(32,78,36,78,'#08080c',2);line(24,80,28,77.5,'#fff9',1.2);line(29,89.5,39,89.5,'#5b2b2b',2);ctx.beginPath();ctx.moveTo(46,82);ctx.quadraticCurveTo(51,90,46,99);ctx.strokeStyle='#eef1ff';ctx.lineWidth=1.6;ctx.stroke()}
 else{rr(18,95,32,20,8,b.who.shirt,b.who.cool?'#d3dbff':null,1);head(b.who,34,85,12)}ctx.restore();
 ctx.font='600 16px "Avenir Next","Segoe UI",Roboto,sans-serif';const m=ctx.measureText(b.s).width,w=Math.min(322,Math.max(58,m+30)),two=m>292;
 rr(68,two?59:65,w,two?52:40,13,'#0003');ctx.fillStyle='#fff8e7';ctx.beginPath();ctx.moveTo(59,82);ctx.lineTo(71,74);ctx.lineTo(71,90);ctx.fill();rr(66,two?56:62,w,two?52:40,13,'#fff8e7');wrap(b.s,66+w/2,82.5,292,16,'#2a1c10',1.2);ctx.restore()}
/* ---------- generátor ---------- */
function add(k,x,o={}){O.push({k,x,x0:x,y:-46,ph:rnd(0,6),r:18,...o})}
function row(){const L=i=>lo+14+(hi-lo-28)*i/4+rnd(-5,5),i=rowN++,p=prog(),far=(a,b)=>{const d=Math.abs(a-b);return d===1||d>2};let used=-9;
 if(lv<2){if(i===0){add('t',lv?200:225,{p:mkTour(),r:23});return}
  const T=i%5===0||i===2;if(T){used=ri(0,4);add('t',L(used),{p:mkTour(),r:23})}
  if(i<3&&!lv)return;
  const fr=[0,1,2,3,4].filter(q=>Math.abs(q-used)>1),a=pick(fr),one=T||(p<.2||Math.random()<G.ease*.15)||Math.random()<.45,set=q=>Math.random()<(lv?.34:p>.2?.34:0)?add('j',L(q),{r:14,am:rnd(12,26)}):add('r',L(q),{r:rnd(16,lv?21:25),i:ri(0,4)});set(a);
  if(!one){const b=fr.filter(q=>far(q,a));if(b.length)set(pick(b))}
 }else{const T=i%4===0||i===1;if(T){used=i?ri(0,4):2;add('g',L(used),{p:mkCool(),r:23})}
  if(i<2)return;
  const fr=[0,1,2,3,4].filter(q=>Math.abs(q-used)>1),a=pick(fr);
  if(T){if(p>.25&&Math.random()>.15*G.ease)bad1(L(a),p)}
  else if(p>.35&&Math.random()<.24)add('j',L(a),{r:14,am:22});
  else{bad1(L(a),p);if(p>.3&&Math.random()<.5-.1*G.ease){const b=fr.filter(q=>far(q,a));if(b.length)bad1(L(pick(b)),p)}}}}
function bad1(x,p){const d=p>.45&&(!saidDuck||Math.random()<.3);if(d&&!saidDuck){saidDuck=1;say('bouncer','Pozor. Černé tričko nestačí.',1)}add('x',x,{p:mkBad(d),r:17,sp:lerp(8,24,p)*(1-.15*G.ease)})}
/* ---------- srážky ---------- */
const gap=(x,y)=>Math.min(dist(x,y,B.x,B.y-24)-11,dist(x,y,B.x,B.y+2)-17,dist(x,y,B.x,B.y+25)-15);
function float(s,x,y,c='#fff'){fl.push({s,x,y,c,t:1.1})}
const LOSE=['Loď potřebuje záplatu. Zato turisté mají co vyprávět.','Sopka tentokrát vyhrála. Sleduj stíny na vodě a chytej delfíny.','Klub dneska zavřel dřív. Pamatuj: dovnitř jen lidi celí v černém.'];
function hurt(lines,who){if(inv>0||sh>0||fin)return false;lives--;inv=2;slow=.28;streak=0;B.sq=-1;bad();noise(.3,300,'lowpass',.4);burst(B.x,B.y-20,'#ff5a5a',18);burst(B.x,B.y-20,'#fff',10);float('−1 život',B.x,B.y-60,'#ffd9d0');say(who||(riders.length?pick(riders):mkTour()),line1(lines),2);if(lives<=0)lose(LOSE[lv]);return true}
function board(o){o.hop=.0001;got++;streak++;good();splash();beep(520+got*30,.12,'sine',.1,.06);burst(o.x,o.y,lv===2?'#cfd6ff':'#ffffff',14);float(streak%5===0?'Série '+streak+'!':got+' z '+need,B.x,B.y-62,'#fff3c9');if(streak%5===0){burst(B.x,B.y-30,'#ffc65c',18);beep(1320,.2,'triangle',.1,.16)}
 if(got===need)say(o.p,lv===2?'Dobrá tma. Zůstávám.':'Plná loď! Kdo sedí na mém ručníku?',1);else say(o.p,next(lv),0)}
/* ---------- hra ---------- */
GAMES.ladik={icon:'⛵',to:'Pro Ladíka',title:'Kapitán Lanzarote',part:'plavba',loseIcon:'🛟',
 intro:'Ladíku, tvoji turisté se zase rozutekli po celém moři. Posbírej je, než si toho všimne cestovka. A po setmění? To se z lodi stane nejpřísnější klub na oceánu.',
 theme:['#0b2a3a','#12405a','#ffc65c'],
 levels:[{name:'Ranní výlet',icon:'🌅',hint:'Táhni prstem kdekoli po obrazovce, loď jede stejným směrem. Prst nech klidně dole, ať na ni vidíš. Nalož 12 turistů a vyhni se skalám a medúzám.'},
  {name:'Sopečné pobřeží',icon:'🌋',hint:'Sopka se probudila! Kde je na vodě stín a kruh, tam za chvíli dopadne láva. Když chytíš delfína, na chvíli tě ochrání. Nalož 14 turistů.'},
  {name:'Noční loď',icon:'🪩',hint:'Pravidla znáš z Berlína. Na palubu smí jen lidé celí v černém, dnes jich vezmeme 15. Havajské košile, kachny a plameňáci stojí život. A pozor, plavou za tebou.'}],
 init(l){lv=l;[lo,hi]=BND[l];const k=l+'|'+cv.width;if(k!==artKey){artKey=k;bakeSea()}
  got=0;need=NEED[l];maxL=lives=3+(G.ease>=2?1:0)+(G.ease>=4?1:0);cam=5000;v=V[l][0];const x=l===0?225:200;B={x,y:740,tx:x,ty:430,rot:0,sq:0,vx:0};O=[];bombs=[];wake=[];fl=[];bub=null;rowD=60;rowN=0;touch.clear();inv=0;sh=G.ease>=2?6:0;bombT=6;dolT=9;fin=0;riders=[];moved=0;saidDuck=0;cnt={d:0,x:0};beatNext=0;beat0=0;stepN=0;clearing=0;slow=0;streak=0;quake=0;
  crowd=[0,1,2,3].map(()=>{if(l<2)return mkTour();const p=mkCool();p.wave=0;return p});slide(180,176,.6,'sawtooth',.05)},
 down(x,y,p){touch.set(p,[x,y])},
 move(x,y,p){const q=touch.get(p);if(!q||fin)return;const dx=(x-q[0])*1.35,dy=(y-q[1])*1.35;q[0]=x;q[1]=y;moved+=Math.abs(dx)+Math.abs(dy);B.tx=clamp(B.tx+dx,lo,hi);B.ty=clamp(B.ty+dy,190,505)},
 up(x,y,p){touch.delete(p)},
 update(dt){music();if(slow>0){slow-=dt;dt*=.3}
  const e=G.ease,ox=B.x;let vt=lerp(V[lv][0],V[lv][1],prog())*(1-.06*e);if(fin)vt*=1-eo((fin-.5)/2);v=lerp(v,vt,1-Math.exp(-3*dt));cam+=v*dt;
  if(fin){B.tx=200;B.ty=lerp(B.ty,252,1-Math.exp(-2*dt))}
  const f=1-Math.exp(-(fin?2.5:lerp(3,16,clamp(G.t-.5,0,1)))*dt);B.x+=(B.tx-B.x)*f;B.y+=(B.ty-B.y)*f;B.vx=lerp(B.vx,(B.x-ox)/dt,1-Math.exp(-10*dt));B.rot=clamp(B.vx*.0016,-.42,.42);B.sq*=Math.exp(-7*dt);
  inv=Math.max(0,inv-dt);sh=Math.max(0,sh-dt);quake=Math.max(0,quake-dt);if(bub){bub.t-=dt;bub.a+=dt}
  wake.push({x:B.x-Math.sin(B.rot)*40,y:B.y+42,t:1});for(const w of wake){w.y+=v*dt;w.t-=dt*1.05}wake=wake.filter(w=>w.t>0&&w.y<H+30);
  for(const q of fl){q.t-=dt;q.y-=34*dt}fl=fl.filter(q=>q.t>0);
  if(!fin){rowD-=v*dt;if(rowD<=0){rowD+=ROW[lv]*(1+.07*e);row()}}
  for(const o of O){
   if(o.hop){o.hop+=dt/.42;if(o.hop>=1){o.dead=1;o.p.on=G.t;riders.push(o.p);B.sq=1;beep(300,.07,'sine',.12)}continue}
   if(o.out){o.out+=dt;o.x+=o.ox*dt;o.y+=(-190+o.out*420)*dt;o.rot+=o.ox*.05*dt;if(o.out>.8){o.dead=1;splash();burst(o.x,o.y,'#cfd6ff',10)}continue}
   if(o.k==='d'){o.a+=dt/4.8;o.y+=v*.3*dt;o.x=o.dir>0?lerp(-60,W+60,o.a):lerp(W+60,-60,o.a);const j=Math.sin(o.a*Math.PI*5);o.h=Math.max(0,j)*32;const up=j>0;if(up!==o.up){o.up=up;burst(o.x,o.y,'#e8fbff',8);if(o.a<.95)splash()}
    if(!fin&&gap(o.x,o.y)<36){o.dead=1;sh=shMax();inv=0;cnt.d++;burst(B.x,B.y,'#9ff2ff',28);[660,880,1175,1568].forEach((q,i)=>beep(q,.16,'sine',.13,i*.07));float('Štít!',B.x,B.y-66,'#c9fbff');say(riders.length?pick(riders):mkTour(),line1(SAY.dolph),1)}else if(o.a>1)o.dead=1;continue}
   o.y+=v*dt;if(o.k==='j')o.x=clamp(o.x0+Math.sin(G.t*1.5+o.ph)*o.am,lo-8,hi+8);
   if(o.k==='x'&&!fin&&o.y>20&&o.y<B.y-30)o.x+=clamp(B.x-o.x,-1,1)*o.sp*dt;
   if(o.y>H+50){o.dead=1;continue}
   if(fin)continue;
   if(o.k==='t'||o.k==='g'){if(got<need&&gap(o.x,o.y)<o.r){board(o);continue}if(o.y>H-30&&!o.gone){o.gone=1;if(Math.random()<.6)say(o.p,line1(o.k==='t'?SAY.miss:SAY.missCool),0)}}
   else if(o.k==='x'){if(gap(o.x,o.y)<o.r-3){const h=hurt(o.p.duck?SAY.noDuck:o.p.fl==='flam'?[...SAY.noFlam,...SAY.no]:SAY.no,'bouncer');if(h||sh>0){o.out=.001;o.rot=0;o.ox=(o.x<B.x?-1:1)*150;slide(500,150,.35,'triangle',.12);if(state!=='play')return}}
    else if(o.y>H-60&&!o.gone){o.gone=1;cnt.x++;if(Math.random()<.4)Math.random()<.4?say('bouncer',line1(SAY.no),0):o.p.haw&&say(o.p,line1(o.p.fl==='flam'?SAY.past:SAY.past.filter(s=>!s.includes('plameňák'))),0)}}
   else if(gap(o.x,o.y)<o.r-2){if(sh>0){o.dead=1;burst(o.x,o.y,o.k==='r'?'#75606a':'#ff8ed0',20);noise(.2,600,'lowpass',.35);float(o.k==='r'?'Prásk!':'Žbluňk!',o.x,o.y-20)}else if(hurt(o.k==='r'?SAY.rock:SAY.jelly)&&o.k==='j'){o.dead=1;burst(o.x,o.y,'#ff8ed0',14)}if(state!=='play')return}
  }
  O=O.filter(o=>!o.dead);
  if(lv===1&&!fin){bombT-=dt;if(bombT<=0){bombT=lerp(3.3,2,prog())*(1+.2*e);const T=1.7+.12*e,n=prog()>.6&&Math.random()<.4-.1*e?2:1;for(let i=0;i<n;i++){const y=clamp(B.y+rnd(-60,30),190,500),x=clamp(B.x+(i?pick([-1,1])*rnd(85,130):rnd(-45,45)),lo,hi);bombs.push({x,y:y-v*T,T,t:T,r:36,sx:pick([-1,1])*rnd(60,150)})}slide(1300,380,T*.95,'sine',.045)}
   dolT-=dt;if(dolT<=0){dolT=rnd(13,16)-e;const dir=pick([-1,1]);O.push({k:'d',dir,a:0,x:dir>0?-60:460,y:B.y-100,h:0,ph:0})}}
  for(const b of bombs){b.y+=v*dt;const was=b.t;b.t-=dt;if(was>0&&b.t<=0){quake=.3;noise(.45,240,'lowpass',.55);slide(150,40,.35,'sine',.3);burst(b.x,b.y,'#ff9d3c',16);burst(b.x,b.y,'#e8fbff',12);if(gap(b.x,b.y)<b.r-8){if(sh>0)float('Těsně!',B.x,B.y-60);else hurt(SAY.bomb);if(state!=='play')return}}}
  bombs=bombs.filter(b=>b.t>-.6);
  if(got>=need&&!fin&&!O.some(o=>o.hop)){fin=.001;touch.clear();for(const o of O)if(o.k!=='d'){o.dead=1;burst(o.x,o.y,'#ffffff',6)}O=O.filter(o=>!o.dead);bombs=[];slide(220,215,.5,'sawtooth',.07);slide(277,272,.5,'sawtooth',.06)}
  if(fin){fin+=dt;if(fin>2.9&&!clearing){clearing=1;const q=lv===0||!S.st?{n:0,d:0,x:0}:S.st;S.st={n:q.n+need,d:q.d+cnt.d,x:q.x+cnt.x};burst(120,200,'#ff5d73',24);burst(280,200,'#69b8ff',24);
   clearLevel(['Všech dvanáct je na palubě a skoro nikdo se nespálil. Přístav tleská!','Láva, delfíni, čtrnáct turistů a žádná reklamace. To se jen tak nevidí.','Patnáct lidí v černém a jeden rozsvícený oceán.'][lv])}}
 },
 draw(){const e=quake*7;ctx.save();if(e)ctx.translate(Math.sin(G.t*50)*e,Math.cos(G.t*43)*e);sea();ctx.drawImage(art.top,0,0,W,H);
  if(lv===2&&fin){const a=.55*eo(fin/2.6);ctx.fillStyle=lg(0,0,0,H,`rgba(255,150,90,${a})`,`rgba(255,90,140,${a*.2})`);ctx.fillRect(0,0,W,H)}
  ctx.save();if(lv===2)ctx.globalCompositeOperation='lighter';for(const w of wake){const a=1-w.t,c=lv===2?'90,235,255':'255,255,255',m=lv===2?.17:.26;for(const s of[-1,1])circ(w.x+s*(6+a*24),w.y,3+a*6,`rgba(${c},${w.t*m})`);circ(w.x,w.y,8-a*3,`rgba(${c},${w.t*.2})`)}ctx.restore();
  for(const b of bombs)bombDraw(b);
  if(fin)pier((fin-.2)/2.2);
  for(const o of O){if(o.hop||o.out||o.k==='d')continue;if(o.k==='r'){const q=1+Math.sin(G.t*2+o.ph)*.02;circ(o.x,o.y,o.r*(1.25+((G.t*.5+o.ph)%1)*.5),null,`rgba(255,255,255,${.5*(1-(G.t*.5+o.ph)%1)})`,2);put(art.rock[o.i],o.x,o.y,o.r/24*q)}else if(o.k==='j')jelly(o);
   else{if(lv===2)put(art.pool,o.x,o.y+4,1.08);person(o.p,o.x,o.y,1.14)}}
  boat();
  for(const o of O){if(o.k==='d'){ell(o.x,o.y+14,26-o.h*.25,6,'#00243344');const c=Math.cos(o.a*Math.PI*5);circ(o.x,o.y-o.h,44+Math.sin(G.t*5)*3,'#c9fbff1c','#c9fbffaa',2);ctx.save();if(!o.up)ctx.globalAlpha=.6;dolphin(o.x,o.y-o.h,.95,-c*.5,o.dir);ctx.restore()}
   if(o.hop){const k=o.hop;person(o.p,lerp(o.x,B.x,k),lerp(o.y,B.y+8,k)-Math.sin(k*Math.PI)*46,lerp(1.14,.4,k),.01+k*.6)}
   if(o.out)person(o.p,o.x,o.y,1.1,o.rot||.01)}
  for(const b of bombs)bombSky(b);
  if(lv===0)for(let i=0;i<1;i++){const T=17,q=((G.t+4)%T)/T,d=i?-1:1,x=d>0?lerp(-60,480,q):lerp(460,-80,q),y=lerp(160+i*230,60+i*130,q);ctx.save();ctx.globalAlpha=.16;ctx.translate(x+34,y+52);ctx.scale(d,1);ell(0,0,10,3.4,'#00122a');ell(-1,0,4,20,'#00122a');ctx.restore();gull(x,y,.85,i,d)}
  if(lv===1)for(let i=0;i<20;i++){const q=(G.t*(.08+hs(i)*.08)+hs(i+7))%1;circ(hs(i+30)*W+Math.sin(G.t+i)*16,H-q*H,1.2+hs(i+3)*1.6,`rgba(255,175,80,${.8*(1-q)})`)}
  ctx.restore();
  for(const q of fl){ctx.save();ctx.globalAlpha=clamp(q.t*2,0,1);const x=clamp(q.x,56,344),z=back((1.1-q.t)/.25);ctx.translate(x,q.y);ctx.scale(z,z);ctx.font='800 21px "Avenir Next","Segoe UI",Roboto,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=5;ctx.lineJoin='round';ctx.strokeStyle='#0b2a3add';ctx.strokeText(q.s,0,0);txt(q.s,0,0,21,q.c,'center',800);ctx.restore()}
  if(lives===1&&!fin){ctx.fillStyle=rg(200,320,230,430,'#ff2a2a00',`rgba(255,42,42,${.22+.08*Math.sin(G.t*3)})`);ctx.fillRect(0,0,W,H)}
  ctx.fillStyle='#0b2a3ad9';ctx.fillRect(0,0,W,46);ctx.fillStyle='#ffc65c55';ctx.fillRect(0,45,W,1.5);for(let i=0;i<maxL;i++)i<lives?emo('❤️',20+i*25,23,i===lives-1&&lives===1?19+Math.sin(G.t*5)*1.5:19):emo('🖤',20+i*25,23,19,0,.45);
  bar(154,18,142,10,got/need,'#ffc65c','#ffffff2e');emo(lv===2?'🪩':'⛵',154+142*clamp(got/need,0,1),21,20);txt(`${got} / ${need}`,388,24,18,'#fff8e7','right',800);
  bubble();
  if(moved<60&&G.t<12&&lv===0&&!fin){const k=Math.sin(G.t*2.4);ctx.save();ctx.globalAlpha=clamp(G.t*2-1,0,1);rr(96,524,208,34,17,'#0b2a3ad9');txt('Táhni prstem kdekoli',200,542,17,'#fff8e7');line(150,592,250,592,'#ffffff99',4);emo('👆',200+k*48,604,36);ctx.restore()}
 },
 peek:()=>({B,O,bombs,got,need,lives,fin,sh,inv,lo,hi,riders,v}),
 win:'Ladíku, všichni turisté jsou v suchu, sopka spí a na palubě to pořád duní. Ať ti fouká jen tak akorát, ať se delfíni ukážou na každé plavbě a ať máš celý rok nad hlavou slunce. Tolik nám tu v zimě chybí!',
 winTitle:'Kapitán roku!',
 extra(c){if(!S.st)return;c.append(el('p','how',`Lodní deník. Naloženo: ${S.st.n}. Delfíni: ${S.st.d}. Odmítnuté havajské košile: ${S.st.x}.`))}
};
})();
