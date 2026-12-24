/* Fotolov: lov s foťákem. Všechna zvířata jsou kreslená ručně, nohy stojí na y=0 a dívají se doprava. */
(()=>{
const INK='#2a1c10',PAPER='#fff8e7',SERIF='Georgia,"Times New Roman",serif',SANS='"Avenir Next","Segoe UI",Roboto,sans-serif';
/* ---------- kreslicí pomůcky (vlastní kontext, aby šlo kreslit i mimo plátno) ---------- */
const PC={};
const P=(c,d,f,s,w=2)=>{const p=PC[d]||(PC[d]=new Path2D(d));if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(p)}};
const E=(c,x,y,a,b,f,r=0)=>{c.beginPath();c.ellipse(x,y,Math.max(.1,a),Math.max(.1,b),r,0,7);c.fillStyle=f;c.fill()};
const LG=(c,y0,y1,a,b)=>{const g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
const RG=(c,x,y,r,a,b)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,a);g.addColorStop(1,b);return g};
const eye=(c,x,y,r,t,iris)=>{if(t%4.1<.13){c.beginPath();c.moveTo(x-r,y);c.lineTo(x+r,y);c.strokeStyle='#1a120c';c.lineWidth=1.6;c.stroke();return}
  if(iris){E(c,x,y,r,r,iris);E(c,x,y,r*.58,r*.58,'#120c08')}else E(c,x,y,r,r,'#1a120c');E(c,x+r*.3,y-r*.35,r*.32,r*.32,'#fff')};
const rot=(c,x,y,a,f)=>{c.save();c.translate(x,y);c.rotate(a);c.translate(-x,-y);f();c.restore()};
const seed=n=>()=>(n=(n*16807)%2147483647)/2147483647;
const ez=x=>{x=clamp(x,0,1);return 1-Math.pow(1-x,3)},back=x=>{x=clamp(x,0,1);const k=1.5;return 1+(k+1)*Math.pow(x-1,3)+k*Math.pow(x-1,2)};
const off=(w,h,k,f)=>{const o=document.createElement('canvas');o.width=w*k;o.height=h*k;const c=o.getContext('2d');c.scale(k,k);f(c);return o};

/* ---------- zvířata ---------- */
const ART={
jelen(c,t){const g=LG(c,-112,-30,'#b87543','#87502a'),d='#6d3f20',n=Math.sin(t*1.3)*.035;
  P(c,'M-26,-58 L-24,-30 L-28,0 L-21,0 L-17,-30 L-8,-52Z M20,-54 L27,-30 L26,0 L33,0 L34,-30 L34,-56Z',d);
  P(c,'M-46,-66 q-9,4 -7,14 q8,0 11,-8Z','#f1dfc0');
  P(c,'M-46,-62 C-48,-82 -20,-84 8,-80 C22,-78 24,-94 29,-106 L50,-100 C50,-82 48,-60 36,-50 C14,-40 -14,-44 -26,-44 C-38,-44 -45,-52 -46,-62Z',g);
  P(c,'M-46,-64 C-46,-54 -40,-46 -30,-45 C-34,-54 -36,-66 -40,-74 C-44,-72 -46,-68 -46,-64Z','#ecd7b2');
  P(c,'M-42,-56 L-41,-30 L-45,0 L-37,0 L-33,-30 L-20,-48Z M10,-52 L15,-30 L13,0 L21,0 L23,-30 L28,-52Z','#935930');
  P(c,'M-45,0 h8 v-6 h-7Z M13,0 h8 v-6 h-7Z M-28,0 h7 v-6 h-6Z M26,0 h7 v-6 h-7Z','#2f1d12');
  P(c,'M30,-100 C26,-84 24,-70 30,-58 C38,-54 46,-66 49,-84 L49,-98Z','#754422');
  P(c,'M30,-84 l-5,9 M34,-76 l-4,10 M41,-80 l-2,10','','#59331a',2);
  rot(c,36,-100,n,()=>{
    P(c,'M40,-116 C38,-132 44,-146 58,-156 M41,-130 L54,-136 M44,-141 L40,-156 M50,-150 L50,-162','','#b3966a',4);
    P(c,'M33,-115 C20,-128 14,-144 22,-164 M35,-117 C38,-122 46,-124 54,-122 M22,-130 L8,-134 M17,-143 L4,-152 M19,-154 L34,-164','','#e0c697',4.6);
    P(c,'M27,-108 C18,-118 6,-118 4,-112 C10,-104 20,-102 28,-102Z',g);P(c,'M22,-108 C16,-113 10,-114 8,-112 C12,-107 18,-105 24,-105Z','#e6bd98');
    P(c,'M26,-106 C26,-118 42,-120 50,-112 L68,-101 C73,-97 71,-90 65,-90 L48,-90 C36,-88 26,-94 26,-106Z','#b06d3c');
    P(c,'M50,-92 L65,-90 C71,-90 73,-97 68,-101 C62,-98 54,-97 50,-92Z','#ecd7b2');E(c,69,-98,4,3.4,'#22150d',.5);eye(c,46,-107,3.4,t)})},
divocak(c,t){const g=LG(c,-80,-10,'#6b5547','#33261f'),b=Math.sin(t*2);
  P(c,'M-32,-24 L-30,0 L-20,0 L-18,-24Z M24,-24 L26,0 L36,0 L36,-24Z','#241a15');
  P(c,'M-54,-46 q-14,2 -12,16 q3,3 5,0','','#33261f',3.5);
  P(c,'M-56,-42 C-58,-66 -28,-80 2,-82 C24,-83 40,-72 50,-56 L76,-38 C81,-34 80,-20 74,-19 L54,-17 C42,-10 20,-10 -10,-12 C-38,-12 -54,-22 -56,-42Z',g);
  c.strokeStyle='#1f1612';c.lineWidth=2.6;c.lineCap='round';c.beginPath();for(let i=0;i<19;i++){const x=-46+i*4.6,y=-65-16*Math.sin((i+1.4)/20*2.5);c.moveTo(x,y+6);c.lineTo(x-5,y-6-b)}c.stroke();
  c.strokeStyle='#8a705d66';c.lineWidth=1.8;const r=seed(7);c.beginPath();for(let i=0;i<26;i++){const x=-46+r()*74,y=-60+r()*38;c.moveTo(x,y);c.lineTo(x-6,y+4)}c.stroke();
  P(c,'M-46,-26 L-44,0 L-33,0 L-28,-20Z M8,-22 L11,0 L22,0 L24,-20Z','#3a2c24');P(c,'M-44,0 h11 v-5 h-11Z M11,0 h11 v-5 h-11Z','#120c09');
  P(c,'M24,-66 C20,-84 26,-94 34,-94 C42,-86 44,-74 40,-64Z','#4a382e');P(c,'M29,-70 C27,-82 30,-88 33,-88 C37,-82 38,-74 36,-68Z','#8c6a58');
  E(c,77,-28,5,9.5,'#a87a6b',-.12);E(c,77.5,-31,1.5,2,'#3b221b');E(c,78,-25,1.5,2,'#3b221b');
  P(c,'M56,-21 C64,-21 69,-28 66,-40 C74,-32 73,-17 62,-15Z','#fff6de','#b9a889',1);P(c,'M48,-20 q10,4 24,1','','#1c1310',2);
  E(c,48,-50,6.4,5.4,'#8a7160');eye(c,49,-50,3.3,t)},
liska(c,t){const o='#e07a2c',g=LG(c,-75,-14,'#ee9040','#cf6420'),w=Math.sin(t*2.2)*.09;
  rot(c,-26,-34,w,()=>{P(c,'M-22,-40 C-40,-66 -76,-66 -88,-40 C-82,-18 -46,-12 -20,-26Z',LG(c,-60,-16,'#ea8636','#b9551a'));P(c,'M-88,-40 C-84,-52 -74,-58 -65,-59 C-70,-48 -68,-32 -62,-20 C-76,-22 -86,-30 -88,-40Z','#fff3df')});
  P(c,'M-18,-26 L-17,0 L-10,0 L-8,-26Z M14,-28 L18,0 L25,0 L25,-28Z','#8a4015');
  P(c,'M-34,-34 C-34,-52 -8,-52 14,-52 C28,-52 32,-38 28,-26 C14,-16 -18,-16 -30,-20Z',g);P(c,'M12,-20 C22,-20 30,-26 29,-38 C24,-44 16,-40 12,-20Z','#fff3df');
  P(c,'M-32,-26 L-28,-14 L-30,0 L-22,0 L-19,-14 L-12,-24Z M6,-26 L8,0 L15,0 L18,-26Z',o);P(c,'M-29,-11 L-30,0 L-22,0 L-20,-11Z M7,-13 L8,0 L15,0 L16,-13Z M-17,-11 L-17,0 L-10,0 L-9,-11Z M16,-13 L18,0 L25,0 L25,-13Z','#2b1a14');
  rot(c,24,-50,Math.sin(t*1.2)*.05,()=>{P(c,'M34,-76 L42,-98 L52,-72Z','#b3551c');P(c,'M12,-68 L12,-98 L32,-78Z',o);P(c,'M12,-86 L12,-98 L20,-90Z M38,-88 L42,-98 L46,-88Z','#2b1a14');P(c,'M16,-73 L15,-88 L26,-78Z','#fbd9b8');
    P(c,'M8,-62 C8,-80 34,-84 48,-72 L70,-56 C73,-52 69,-47 64,-47 L42,-40 C22,-36 8,-44 8,-62Z',g);P(c,'M14,-48 C24,-56 44,-58 68,-57 C73,-52 69,-47 64,-47 L42,-40 C28,-38 18,-41 14,-48Z','#fff3df');
    E(c,70,-55,4.4,3.8,'#20130e');eye(c,42,-65,3.6,t);P(c,'M50,-47 q8,1 14,-2','','#8a4015',1.6)})},
zajic(c,t){const g=LG(c,-80,0,'#c39c6b','#92693f'),e=Math.sin(t*1.7)*.07;
  E(c,-34,-14,9,8,'#fff6e6');E(c,-31,-20,6,4,'#3a2a1c');
  rot(c,16,-74,-.1+e,()=>{P(c,'M14,-74 C2,-96 -2,-122 6,-134 C18,-126 26,-98 25,-76Z','#8f6840');P(c,'M6,-134 C1,-128 0,-122 1,-116 L15,-116 C13,-124 10,-130 6,-134Z','#20150e')});
  rot(c,24,-74,.12-e*.6,()=>{P(c,'M17,-73 C12,-98 14,-126 24,-138 C35,-126 38,-96 32,-73Z',g);P(c,'M21,-77 C18,-98 19,-116 24,-126 C31,-114 32,-94 29,-77Z','#e9bd98');P(c,'M24,-138 C18,-131 16,-124 15,-117 L33,-117 C32,-125 29,-132 24,-138Z','#20150e')});
  P(c,'M-34,-20 C-38,-50 -10,-62 6,-64 C24,-62 28,-40 26,-18 C24,-4 10,0 -10,0 C-26,0 -33,-8 -34,-20Z',g);P(c,'M12,-56 C26,-52 28,-30 24,-8 C18,-6 14,-14 12,-26Z','#f3e2c6');
  E(c,-12,-20,21,19,'#a87c4e');E(c,-14,-24,15,12,'#b88d5c');P(c,'M-26,-7 C-10,-10 12,-9 14,-3 C14,0 8,1 -22,1Z','#a87c4e');P(c,'M14,-38 L17,-3 C17,1 28,1 27,-3 L24,-38Z','#b88d5c');
  P(c,'M4,-68 C4,-84 24,-88 36,-80 C48,-74 50,-62 42,-56 C28,-50 6,-52 4,-68Z',g);E(c,39,-61,8,5.4,'#f3e2c6',.2);E(c,30,-72,6.4,5.4,'#ecd2a8');eye(c,31,-72,4,t,'#a5661e');
  P(c,'M44,-68 l5,1 l-4,4Z','#7a4a3c');P(c,'M41,-60 l16,-3 M41,-58 l16,2 M40,-57 l13,6','','#fff9',1)},
veverka(c,t){const g=LG(c,-70,0,'#d4682e','#9c3f16'),w=Math.sin(t*2.4)*.05;
  rot(c,-16,-6,w,()=>{P(c,'M-10,-2 C-46,0 -62,-32 -50,-66 C-42,-92 -8,-96 -4,-76 C-2,-64 -16,-60 -20,-66 C-26,-50 -20,-26 0,-18Z',LG(c,-90,0,'#e27a38','#8c3712'));P(c,'M-42,-34 q-6,-20 3,-36 M-34,-26 q-8,-22 2,-44 M-26,-20 q-8,-20 -2,-38','','#f4a05e88',2.4)});
  P(c,'M-14,-14 C-18,-38 2,-50 14,-50 C26,-46 26,-20 20,-6 C12,0 -10,0 -14,-14Z',g);P(c,'M12,-46 C24,-42 24,-20 19,-8 C10,-10 8,-28 12,-46Z','#fff1dc');E(c,-1,-13,13,12,'#c4591f');P(c,'M-8,-4 C4,-8 20,-6 20,-2 C20,1 14,1 -6,1Z','#8c3712');
  P(c,'M8,-72 L5,-92 L18,-76Z M20,-76 L25,-92 L30,-73Z','#9c3f16');
  P(c,'M0,-58 C0,-76 20,-80 32,-70 C40,-64 42,-54 34,-50 C22,-44 2,-44 0,-58Z',g);E(c,30,-54,8,5,'#fff1dc',.2);eye(c,23,-62,4,t);E(c,38,-59,2.4,2,'#2b1510');
  c.save();c.translate(0,Math.sin(t*9)*1.2);E(c,34,-37,6.4,7,'#a9743c');P(c,'M27,-41 C30,-47 38,-47 41,-41Z','#6f4520');c.restore();P(c,'M12,-38 C20,-32 26,-32 31,-36','','#b5501c',6)},
datel(c,t){const k=(t%2.6),pk=k<.9?Math.abs(Math.sin(k*17))*.24:0;
  P(c,'M-4,-24 L8,4 L16,6 L10,-28Z','#0d0f14');P(c,'M14,-32 l12,-3 M14,-28 l12,3 M12,-38 l14,-7','','#8d8a85',3);
  P(c,'M-8,-92 C-22,-76 -24,-48 -10,-26 C-4,-16 6,-16 11,-26 C18,-44 20,-70 12,-90Z',LG(c,-92,-20,'#333a4a','#101218'));P(c,'M-12,-78 C-24,-62 -20,-36 -4,-14 C2,-30 0,-60 -12,-78Z','#1b1f29');P(c,'M-14,-62 q0,22 10,40 M-9,-66 q2,20 7,34','','#465069',1.8);
  rot(c,0,-88,pk,()=>{P(c,'M-14,-98 C-14,-116 10,-122 18,-108 C22,-100 18,-86 8,-82 C-6,-80 -14,-86 -14,-98Z','#1c202a');P(c,'M-20,-100 C-20,-118 2,-126 15,-113 C6,-111 -4,-106 -10,-94Z','#e2261c');P(c,'M17,-108 L44,-101 L17,-97Z','#e8dcc0','#a9987a',1);eye(c,8,-104,3.8,t,'#fbf3cf')})},
kachna(c,t){P(c,'M-48,-20 C-58,-30 -58,-36 -50,-36 C-40,-34 -34,-30 -28,-26Z','#1c1c1f');P(c,'M-50,-34 q-4,-10 5,-10 q3,5 -2,9','','#1c1c1f',3);
  P(c,'M-50,-22 C-34,-40 0,-40 22,-32 C40,-28 44,-10 34,2 L-34,2 C-46,-4 -50,-12 -50,-22Z',LG(c,-40,2,'#d9d5cc','#a19c93'));P(c,'M10,-36 C36,-36 46,-14 36,2 L14,2 C4,-10 2,-26 10,-36Z','#7a4327');
  P(c,'M-38,-26 C-18,-40 6,-34 12,-20 C2,-6 -24,-6 -38,-26Z','#8b8378');P(c,'M-24,-18 L-4,-12 L4,-20 L-16,-25Z','#3a56c4','#fff',1.6);P(c,'M-32,-26 q16,-9 36,-5','','#6d665c',1.8);
  rot(c,24,-36,Math.sin(t*1.5)*.06,()=>{P(c,'M13,-34 C15,-46 12,-54 14,-60 C18,-78 44,-78 47,-60 C48,-50 40,-46 38,-34Z',LG(c,-76,-34,'#2ea06b','#0c4c3b'));P(c,'M12,-37 C20,-32 32,-32 39,-37 L39,-32 C30,-27 20,-27 12,-32Z','#fff');P(c,'M45,-63 C54,-62 66,-58 68,-54 C66,-50 52,-50 45,-52Z','#f2c230','#b5861a',1);eye(c,36,-62,3.2,t)})},
labut(c,t){P(c,'M-62,-26 C-72,-44 -56,-52 -40,-46 C-20,-60 8,-50 24,-32 C40,-26 44,-8 34,2 L-36,2 C-52,-4 -60,-14 -62,-26Z',LG(c,-54,2,'#ffffff','#cfd8e6'));P(c,'M-58,-32 C-46,-60 -2,-58 12,-30 C0,-14 -36,-12 -58,-32Z','#fff','#c3cede',1.8);P(c,'M-46,-30 q22,12 48,-4 M-38,-38 q18,10 36,0','','#c3cede',1.8);
  rot(c,28,-14,Math.sin(t*1.1)*.04,()=>{P(c,'M27,-10 C46,-32 14,-56 22,-82 C27,-98 44,-98 50,-86','','#c8d2e2',16);P(c,'M27,-10 C45,-32 13,-56 21,-82 C26,-97 43,-97 49,-87','','#fff',13);
  E(c,46,-87,11,9,'#fff',.4);P(c,'M52,-92 L74,-78 C72,-73 62,-74 52,-80Z','#ee7a24');P(c,'M51,-95 C57,-96 58,-90 57,-88 L53,-80 L48,-87Z','#1d1a1a');eye(c,46,-89,2.8,t);E(c,72,-77,2.6,2,'#1d1a1a',.5)})},
cap(c,t){P(c,'M2,-52 L2,0 M2,0 l9,0 M2,0 l-7,0','','#d63c2a',4);P(c,'M-6,-52 L8,-30 L-8,-24','','#b12d1e',4);
  P(c,'M-50,-56 C-44,-78 -10,-88 14,-82 C28,-76 26,-56 10,-50 C-10,-44 -34,-48 -50,-56Z',LG(c,-88,-46,'#fff','#d5dbe2'));P(c,'M-62,-46 C-54,-64 -30,-72 -8,-68 C-6,-58 -22,-50 -36,-50 C-46,-48 -54,-44 -62,-46Z','#191a20');P(c,'M-50,-52 l24,-9 M-42,-52 l24,-7','','#4d5060',1.6);
  rot(c,12,-74,Math.sin(t*1.2)*.04,()=>{P(c,'M6,-68 C26,-72 12,-100 20,-116','','#fff',15);P(c,'M12,-66 l3,14 M17,-68 l4,12','','#e6eaef',4);E(c,22,-120,12,10,'#fff');const o=t%5<1.4?Math.max(0,Math.sin(t*22))*5:0;P(c,'M31,-125 L72,-112 L31,-116Z','#e2402c');rot(c,31,-116,o*.03,()=>P(c,'M31,-117 L71,-111 L30,-112Z','#b92e1d'));P(c,'M24,-122 l8,0 l-4,4Z','#191a20');eye(c,25,-122,2.6,t)})},
zaba(c,t){const g=LG(c,-62,0,'#8fd24c','#3f8c2c'),b=(Math.sin(t*3)+1)/2;
  E(c,0,0,60,11,'#2f7a45');E(c,0,-2,56,9,'#48a057');P(c,'M0,-2 L52,-8 M0,-2 L-50,-6 M0,-2 L20,5 M0,-2 L-22,5','','#2f7a45',1.6);
  P(c,'M-26,-8 C-52,-12 -50,-40 -30,-34Z M26,-8 C52,-12 50,-40 30,-34Z','#3f8c2c');P(c,'M-46,-2 C-40,-10 -28,-10 -22,-3Z M46,-2 C40,-10 28,-10 22,-3Z','#6bb63c');
  P(c,'M-32,-22 C-38,-52 -20,-60 0,-60 C20,-60 38,-52 32,-22 C28,-4 -28,-4 -32,-22Z',g);E(c,0,-16,20+b*3,12+b*3,'#e3efa6');
  for(const s of[-1,1]){E(c,s*18,-60,12,12,'#6bb63c');E(c,s*18,-61,8.6,8.6,'#f6d64a');if((t%3.7)<.13)E(c,s*18,-60,9.5,9.5,'#6bb63c');else{E(c,s*18,-61,6,3.6,'#16130a');E(c,s*18+2.4,-63.5,1.8,1.8,'#fff')}E(c,s*4,-46,1.4,1.4,'#2c5a1c')}
  P(c,'M-26,-37 C-14,-25 14,-25 26,-37','','#2c5a1c',2.6);E(c,-24,-24,3,2.4,'#3f8c2c');E(c,25,-22,3.4,2.4,'#3f8c2c');E(c,0,-55,3,1.8,'#3f8c2c');P(c,'M-16,-10 L-20,1 M-16,-10 L-12,1 M16,-10 L20,1 M16,-10 L12,1','','#6bb63c',4)},
bobr(c,t){const g=LG(c,-80,0,'#96633a','#5b371d');
  rot(c,-26,-6,Math.sin(t*1.8)*.05,()=>{P(c,'M-22,-10 C-40,-20 -76,-22 -84,-8 C-82,4 -46,4 -22,0Z','#4b3f3a','#2f2623',1.6);P(c,'M-36,-14 l-6,14 M-48,-17 l-6,18 M-60,-18 l-6,18 M-72,-16 l-4,14 M-32,-8 L-80,-9 M-34,-2 L-78,-3','','#2f262399',1.4)});
  P(c,'M-34,-20 C-38,-52 -14,-68 8,-68 C32,-66 38,-34 32,-10 C24,2 -24,2 -34,-20Z',g);P(c,'M10,-52 C30,-46 34,-22 26,-6 C10,-6 4,-30 10,-52Z','#bd8d5e');E(c,-10,-14,18,15,'#74471f');P(c,'M-20,-2 C-6,-9 14,-7 16,-2 C16,1 8,2 -16,2Z','#38271c');
  E(c,3,-86,6,6.5,'#5b371d');E(c,4,-86,3,3.6,'#a8764b');P(c,'M-6,-66 C-8,-88 18,-94 34,-84 C48,-78 52,-62 42,-55 C26,-46 -4,-48 -6,-66Z',g);E(c,38,-64,11,9,'#b9875a',.2);E(c,46,-72,5,3.8,'#21150e',.3);eye(c,25,-74,3.2,t);
  P(c,'M39,-57 L40,-46 L46,-46 L47,-58Z','#f08a24','#a9560f',1);P(c,'M43,-57 L43,-47','','#a9560f',1);
  c.save();c.translate(0,Math.sin(t*8)*1.4);P(c,'M12,-34 L66,-46','','#8b6238',7);P(c,'M12,-35 L66,-47','','#c79a63',2.4);P(c,'M60,-46 q8,-12 16,-9 q-2,10 -14,11Z','#6fae45');c.restore();P(c,'M8,-40 C18,-30 26,-32 32,-38','','#74471f',8)},
krtek(c,t){const w=Math.sin(t*3)*3;
  P(c,'M-34,4 C-40,-44 -24,-74 0,-74 C24,-74 40,-44 34,4Z',LG(c,-74,4,'#4b4a58','#1d1c25'));P(c,'M-20,-58 q6,-10 14,-11 M-26,-42 q2,-8 5,-12','','#77768a',2.4);
  E(c,0,-44,16,13,'#5a5968');P(c,'M-7,-50 C-6,-60 6,-60 7,-50 C7,-42 -7,-42 -7,-50Z','#f39aa0');E(c,-2.6,-50,1.3,1.8,'#8c3d47');E(c,2.6,-50,1.3,1.8,'#8c3d47');E(c,-2,-55,2.4,1.4,'#ffd3d5');
  E(c,-14,-58,2.3,2.3,'#0c0b10');E(c,14,-58,2.3,2.3,'#0c0b10');E(c,-13.4,-58.7,.8,.8,'#fff');E(c,14.6,-58.7,.8,.8,'#fff');P(c,'M-8,-38 q8,6 16,0','','#1d1c25',2);P(c,'M-11,-45 l-17,-4 M-11,-42 l-17,2 M11,-45 l17,-4 M11,-42 l17,2','','#b9b8c9aa',1);
  for(const s of[-1,1]){c.save();c.scale(s,1);c.translate(0,s*w*.5);E(c,38,-22,13,14,'#e58b90',.3);P(c,'M28,-31 L27,-44 L33,-34 M34,-34 L36,-48 L40,-35 M41,-33 L46,-46 L47,-31 M47,-28 L55,-38 L51,-23','#fff1e2','#d9b8a0',1);E(c,38,-20,7,7,'#f4aeb0');c.restore()}
  P(c,'M-66,8 C-52,-12 -34,-22 -14,-14 C2,-24 30,-22 40,-12 C56,-10 62,0 68,8Z',LG(c,-22,8,'#7a5130','#4a2e19'));for(const[x,y,r]of[[-40,-4,5],[-18,-8,4],[10,-9,5],[34,-4,6],[50,2,4],[-52,3,4],[-4,1,5]])E(c,x,y,r,r*.7,'#95673f')},
sova(c,t){const g=LG(c,-96,0,'#a27a50','#5f4229'),h=Math.sin(t*.8)*(Math.sin(t*.37)>0?1:.2)*7;
  P(c,'M-34,-40 C-36,-78 -18,-92 0,-92 C18,-92 36,-78 34,-40 C32,-14 14,-2 0,-2 C-14,-2 -32,-14 -34,-40Z',g);P(c,'M-19,-52 C-24,-26 -10,-6 0,-6 C10,-6 24,-26 19,-52Z','#ead6b0');P(c,'M-12,-44 v7 M0,-46 v7 M12,-44 v7 M-8,-32 v7 M6,-32 v7 M-1,-21 v7 M-14,-30 v5 M13,-29 v5','','#7a5533',3);
  P(c,'M-34,-54 C-44,-34 -34,-10 -18,-4 C-16,-22 -20,-40 -34,-54Z M34,-54 C44,-34 34,-10 18,-4 C16,-22 20,-40 34,-54Z','#6d4c2e');P(c,'M-33,-38 q2,14 9,24 M33,-38 q-2,14 -9,24','','#b48b5d',2);
  P(c,'M-12,-5 v7 M-8,-5 v7 M-4,-5 v7 M4,-5 v7 M8,-5 v7 M12,-5 v7','','#e3b54c',3);
  c.save();c.translate(h,0);P(c,'M-33,-76 C-34,-104 -16,-106 0,-104 C16,-106 34,-104 33,-76 C32,-58 14,-54 0,-54 C-14,-54 -32,-58 -33,-76Z','#8c6640');P(c,'M-28,-96 L-31,-113 L-14,-103Z M28,-96 L31,-113 L14,-103Z','#6d4c2e');
  for(const s of[-1,1]){E(c,s*14,-79,16,17,'#f0dfbe');E(c,s*14,-79,13.8,14.6,'#dfc697');E(c,s*13,-80,9.5,9.5,'#f5a623');if((t%4.6)<.16)E(c,s*13,-80,10,10,'#c9a873');else{E(c,s*13+h*.25,-80,5.6,5.6,'#130d08');E(c,s*13+h*.25+2,-82.5,2,2,'#fff')}}P(c,'M-5,-76 C-2,-80 2,-80 5,-76 L0,-63Z','#3b2a1a');P(c,'M0,-104 L-5,-90 M0,-104 L5,-90','','#5f4229',2.4);c.restore()},
jezek(c,t){const n=Math.sin(t*4);P(c,'M-24,-6 v7 M-10,-5 v6 M12,-5 v6 M24,-6 v7','','#6d4a32',7);
  const r=seed(11);for(let q=0;q<3;q++){c.strokeStyle=['#3a2a20','#6d5240','#c9ae8a'][q];c.lineWidth=[4,3,1.9][q];c.lineCap='round';c.beginPath();for(let i=0;i<34;i++){const a=3.35+(i/33)*2.55,k=1-q*.2+r()*.05,x=-4+Math.cos(a)*40*k,y=-12+Math.sin(a)*42*k,l=15+r()*4;c.moveTo(x*.86,y*.86);c.lineTo(x+Math.cos(a-.22)*l*.7,y+Math.sin(a-.22)*l*.7)}c.stroke();if(!q)P(c,'M-46,-10 C-46,-44 -22,-54 -2,-54 C20,-54 34,-38 34,-14 C32,-2 -40,0 -46,-10Z','#4d3a2d')}
  c.strokeStyle='#d8c09b';c.lineWidth=1.9;const s=seed(5);c.beginPath();for(let i=0;i<44;i++){const x=-38+s()*58,y=-44+s()*34;if((x+4)**2/1500+(y+12)**2/1500>1)continue;c.moveTo(x,y);c.lineTo(x-9,y-6)}c.stroke();
  P(c,'M16,-36 C30,-40 42,-28 58,-15 C61,-11 58,-6 53,-6 C40,-2 20,0 14,-6 C8,-16 10,-32 16,-36Z','#dcb98d');P(c,'M-34,-6 C-10,0 14,0 30,-3 L20,-10Z','#c39d72');E(c,20,-30,6.5,7,'#b98d61');E(c,21,-29,3.6,4,'#8a5c40');E(c,58,-13+n*.6,4.6,4.2,'#1b110c');eye(c,40,-22,3.6,t);P(c,'M42,-9 q7,2 11,-1','','#8a5c40',1.8)},
jezevec(c,t){P(c,'M-34,-16 L-34,0 L-22,0 L-20,-16Z M14,-16 L16,0 L28,0 L28,-16Z','#15130f');P(c,'M-54,-30 C-68,-32 -74,-24 -72,-16 C-62,-14 -54,-18 -50,-22Z','#cfcabf');
  P(c,'M-58,-26 C-58,-52 -26,-60 0,-58 C24,-58 36,-46 34,-26 C30,-8 -50,-6 -58,-26Z',LG(c,-60,-8,'#b9b6ae','#6a6761'));P(c,'M-56,-20 C-30,-10 14,-10 34,-24 C32,-6 -48,-2 -56,-20Z','#1c1a17');
  c.strokeStyle='#e4e1d8aa';c.lineWidth=1.8;c.lineCap='round';const r=seed(3);c.beginPath();for(let i=0;i<34;i++){const x=-48+r()*70,y=-50+r()*24;c.moveTo(x,y);c.lineTo(x-8,y+3)}c.stroke();
  P(c,'M-48,-16 L-50,0 L-37,0 L-34,-14Z M4,-16 L4,0 L17,0 L18,-14Z','#24211d');P(c,'M4,1 l-2,3 M9,1 l-1,3 M14,1 l0,3 M-49,1 l-2,3 M-44,1 l-1,3','','#d8d0bd',2);
  rot(c,26,-36,Math.sin(t*1.4)*.05,()=>{E(c,24,-59,7,6.5,'#15130f');E(c,24,-61,4.6,3,'#fff');P(c,'M12,-38 C12,-60 36,-64 52,-52 L78,-32 C82,-28 80,-20 74,-20 L46,-16 C24,-14 12,-22 12,-38Z','#fbf8f0');P(c,'M20,-53 C34,-54 52,-46 72,-28 C56,-28 34,-30 16,-28 C10,-36 14,-48 20,-53Z','#15130f');E(c,78,-27,5,4.6,'#15130f');E(c,48,-39,4.6,4.4,'#5d574c');eye(c,48,-39,3.4,t);P(c,'M52,-20 q12,2 20,-2','','#8f897b',1.8)})},
netopyr(c,t){const f=Math.sin(t*9)*.32;for(const s of[-1,1]){c.save();c.scale(s,1);c.translate(0,-46);c.rotate(-f*.8);P(c,'M8,-8 C24,-34 40,-36 48,-38 C62,-30 76,-10 80,12 C70,4 62,4 56,14 C48,4 40,6 35,18 C28,8 18,8 10,16Z',LG(c,-38,18,'#8d6a59','#4b332c'));P(c,'M10,-6 L48,-37 L56,14 M48,-37 L35,18 M48,-37 L80,12','','#b99480',2.4);P(c,'M48,-38 l3,-7','','#cfae98',2.6);c.restore()}
  E(c,0,-42,13,20,LG(c,-62,-22,'#a47758','#6b4836'));E(c,0,-36,8,12,'#c79a78');P(c,'M-13,-70 L-17,-94 L-2,-76Z M13,-70 L17,-94 L2,-76Z','#6b4836');P(c,'M-11,-74 L-14,-87 L-5,-77Z M11,-74 L14,-87 L5,-77Z','#d99a88');E(c,0,-68,14,12.5,'#96694c');eye(c,-6,-70,3.1,t);eye(c,6,-70,3.1,t);E(c,0,-63,4,3,'#5a372b');P(c,'M-5,-59 q5,4 10,0','','#4a2a20',1.6);P(c,'M-3,-58 l1.4,4 l1.4,-3Z M3,-58 l-1.4,4 l-1.4,-3Z','#fff');P(c,'M-5,-24 l-2,8 M5,-24 l2,8','','#6b4836',3)},
rys(c,t){const g=LG(c,-104,0,'#dba768','#a87439'),sp='#4c3119';
  rot(c,-28,-14,Math.sin(t*2)*.12,()=>{P(c,'M-24,-18 C-40,-20 -50,-30 -48,-40','','#c08d50',10);P(c,'M-49,-34 L-48,-41','','#1c130d',10)});
  P(c,'M-34,-16 C-38,-52 -20,-72 2,-72 C24,-70 32,-44 30,-10 C26,2 -28,2 -34,-16Z',g);E(c,-18,-18,17,18,'#c18e50');P(c,'M-4,-60 C10,-56 14,-30 10,-10 C-2,-10 -8,-40 -4,-60Z','#f7e8cd');
  for(const[x,y]of[[-24,-46],[-16,-56],[-28,-32],[-18,-38],[-24,-20],[-14,-22],[-20,-9],[22,-46],[24,-34],[-10,-44]])E(c,x,y,3,2.2,sp,.5);
  P(c,'M0,-40 L-2,-2 C-2,2 12,2 12,-2 L12,-40Z M14,-40 L16,-2 C16,2 30,2 29,-2 L27,-40Z','#d09c5c');E(c,5,-22,2.4,1.8,sp);E(c,22,-24,2.4,1.8,sp);E(c,7,-13,2,1.6,sp);P(c,'M-30,-4 C-22,-10 -8,-8 -6,-2 C-6,1 -10,2 -28,2Z','#c18e50');
  c.save();c.translate(6,-84);c.rotate(Math.sin(t*1.1)*.05);P(c,'M-22,-8 L-24,-38 L-5,-20Z M22,-8 L24,-38 L5,-20Z','#b57f42');P(c,'M-18,-14 L-20,-30 L-9,-20Z M18,-14 L20,-30 L9,-20Z','#f7e8cd');P(c,'M-24,-36 L-28,-53 M24,-36 L28,-53','','#1c130d',4);
  P(c,'M-24,-2 L-34,20 L-22,14 L-18,26 L-8,16Z M24,-2 L34,20 L22,14 L18,26 L8,16Z','#f7e8cd');P(c,'M-27,6 L-31,17 M27,6 L31,17','',sp,2.6);
  P(c,'M-25,-2 C-26,-22 -12,-25 0,-25 C12,-25 26,-22 25,-2 C22,14 10,20 0,20 C-10,20 -22,14 -25,-2Z',g);E(c,-6,9,8.5,7,'#fff6e4');E(c,6,9,8.5,7,'#fff6e4');E(c,-10,-10,6.5,3,'#f7e8cd',.3);E(c,10,-10,6.5,3,'#f7e8cd',-.3);
  eye(c,-10,-4,4.8,t,'#e9c93f');eye(c,10,-4,4.8,t,'#e9c93f');P(c,'M-4.5,2 L4.5,2 L0,7Z','#b0584c');P(c,'M0,7 v4 M0,11 q-5,4 -8,1 M0,11 q5,4 8,1','','#3b2415',1.7);P(c,'M-4,-20 v7 M4,-20 v7 M0,-22 v7','',sp,2.2);P(c,'M-10,8 l-18,-2 M-10,11 l-17,4 M10,8 l18,-2 M10,11 l17,4','','#fffb',1);c.restore()},
vlk(c,t){const g=LG(c,-120,0,'#a9b0ba','#59606c'),h=Math.sin(t*1.6)*.05;
  P(c,'M-28,-14 C-48,-20 -66,-8 -70,4 C-52,8 -34,4 -22,0Z','#6b727e');P(c,'M-70,4 C-68,-3 -62,-8 -57,-11 C-58,-4 -56,2 -53,5Z','#2e333c');
  P(c,'M-36,-14 C-42,-44 -16,-74 6,-90 L30,-84 C34,-60 30,-30 28,-10 C20,2 -28,2 -36,-14Z',g);P(c,'M28,-82 C36,-58 30,-32 27,-12 C16,-24 14,-56 18,-76Z','#e8eaee');P(c,'M20,-74 l-4,12 M26,-68 l-4,13 M22,-54 l-3,12 M-10,-60 l-8,10 M-18,-48 l-6,11','','#7b838f',2.4);
  E(c,-16,-16,18,17,'#7e8692');P(c,'M10,-42 L14,-2 C14,2 28,2 27,-2 L26,-42Z','#aeb5bf');P(c,'M-30,-3 C-16,-9 0,-7 2,-2 C2,1 -4,2 -26,2Z','#929aa6');
  rot(c,16,-90,h,()=>{P(c,'M4,-104 L-14,-114 L0,-92Z','#4a515c');P(c,'M2,-88 C-2,-104 8,-114 20,-114 L44,-142 C49,-144 53,-139 51,-134 L38,-104 C36,-90 30,-78 16,-78 C8,-78 4,-82 2,-88Z','#949ca8');P(c,'M37,-108 L56,-128 C57,-124 55,-118 52,-114 L38,-94 C32,-94 32,-102 37,-108Z','#e8eaee');P(c,'M38,-106 L51,-131','','#5b2b2b',3);P(c,'M12,-106 L-2,-124 L20,-114Z','#6b727e');E(c,48,-141,4.6,4,'#14161a',-.7);P(c,'M21,-106 q5,-1 7,-6','','#14161a',2.6)})}
};
/* n jméno, w/h rozměr, k měřítko, s místa, c komentář psa, f fakt */
const Z={
jelen:{n:'jelen',w:112,h:165,k:.72,s:'g',c:'Jelen. Takový věšák na klobouky s nohama.',f:'Jelen každý rok shodí paroží a naroste mu nové. V nejrychlejší fázi přidá i přes dva centimetry za den.'},
divocak:{n:'divočák',w:140,h:94,k:.86,s:'g',c:'Divočák. Toho stačí pozdravit z dálky.',f:'V zoo v Basileji si divočáci nosí jablka obalená pískem k potoku. Než je snědí, pečlivě je umyjí.'},
liska:{n:'liška',w:150,h:98,k:.88,s:'g',c:'Liška. Vzdálená rodina. Na Vánoce si nepíšeme.',f:'Čeští vědci zjistili, že liška skáče na myši nejradši směrem na severovýchod. Zřejmě přitom vnímá magnetické pole Země.'},
zajic:{n:'zajíc',w:84,h:136,k:.78,s:'g',c:'Zajíc. Toho znám hlavně zezadu.',f:'Samice zajíce může znovu zabřeznout ještě dřív, než porodí. Pak čeká dva vrhy najednou.'},
veverka:{n:'veverka',w:96,h:94,k:.92,s:'gt',hug:46,c:'Veverka. Pořád nechápu, jak leze na ten strom.',f:'Veverka umí běžet po kmeni hlavou dolů. Zadní tlapky si přitom vytočí skoro úplně dozadu.'},
datel:{n:'datel',w:66,h:122,k:.86,s:'t',hug:23,c:'Datel. Zase ťuká a zase nikdo neotvírá.',f:'Datlova jazylka je tak dlouhá, že se zezadu ovíjí kolem lebky až na čelo. Díky ní vystrčí jazyk hluboko do stromu.'},
kachna:{n:'kachna',w:122,h:78,k:.9,s:'w',c:'Kachna. Koupe se dobrovolně. Nechápu.',f:'Kachna na kraji hejna spí s jedním okem otevřeným. Půlka mozku odpočívá a druhá hlídá.'},
labut:{n:'labuť',w:140,h:100,k:.86,s:'w',c:'Labuť. Krásná, a moc dobře to ví.',f:'Labuť má v krku přes dvacet obratlů. Ty jich tam máš sedm, úplně stejně jako žirafa.'},
cap:{n:'čáp',w:130,h:134,k:.8,s:'g',c:'Čáp. Dneska má volno, nic nenese.',f:'V roce 1822 přiletěl do Německa čáp s africkým oštěpem v krku. Pomohl tak dokázat, kam ptáci na zimu odlétají.'},
zaba:{n:'žába',w:112,h:76,k:.9,s:'w',up:1,c:'Žába. Neolizovat. Neptej se, odkud to vím.',f:'Žába si při polykání pomáhá očima. Zatáhne je dovnitř hlavy a zatlačí jimi sousto do krku.'},
bobr:{n:'bobr',w:145,h:94,k:.86,s:'g',c:'Bobr. Taky nosí klacky, ale nikdy je nevrátí.',f:'V Brdech bobři sami postavili hráze, které úřady roky jen plánovaly. Státu tím ušetřili odhadem 30 milionů korun.'},
krtek:{n:'krtek',w:126,h:76,k:.98,s:'g',c:'Krtek. Konečně někdo, kdo hrabe víc než já.',f:'Krtkovi se na zimu zmenší lebka asi o desetinu, aby spotřeboval méně energie. Na jaře zase trochu povyroste.'},
sova:{n:'sova',w:80,h:114,k:.88,s:'b',hug:52,c:'Sova. Zírá, jako by chtěla zkoušet z matematiky.',f:'Sova očima skoro nehýbá. Zato dokáže otočit hlavu až o 270 stupňů.'},
jezek:{n:'ježek',w:112,h:62,k:1.05,s:'g',c:'Ježek. Čuchat jen jednou. Věř mi.',f:'Při zimním spánku ježkovi zpomalí srdce zhruba ze 190 úderů za minutu na pouhých dvacet.'},
jezevec:{n:'jezevec',w:154,h:68,k:.92,s:'g',c:'Jezevec. Pruhy jako pyžamo, a v noci nespí.',f:'Jezevec je čistotný. Vyměňuje si v noře podestýlku a na záchod chodí ven do vyhrabaných jamek.'},
netopyr:{n:'netopýr',w:160,h:96,k:.8,s:'a',c:'Netopýr. Myš, která si koupila letenku.',f:'Netopýr Brandtův váží jen asi sedm gramů, a přesto se jeden dožil nejméně 41 let.'},
rys:{n:'rys',w:88,h:138,k:.8,s:'g',c:'Rys. Velká kočka. O kočkách se nebavím.',f:'Rys je největší kočka v české přírodě. A přesto umí příst, úplně jako ta domácí.'},
vlk:{n:'vlk',w:124,h:146,k:.74,s:'g',c:'Vlk. Slavný strejda. Na gauč ho ale nepustí.',f:'Když vlci vyjí společně, každý drží jiný tón. Smečka pak zní větší, než doopravdy je.'}};
const LV=[['jelen','divocak','liska','zajic','veverka','datel'],['kachna','labut','cap','zaba','bobr','krtek'],['sova','jezek','jezevec','netopyr','rys','vlk']];
/* krátké předložky a čísla nenechat viset na konci řádku */
const nb=s=>s.replace(/(^|[\s(])([kosuvzaiKOSUVZAI]) /g,'$1$2\u00a0').replace(/(\d) /g,'$1\u00a0');for(const z of Object.values(Z)){z.c=nb(z.c);z.f=nb(z.f)}
const lvOf=id=>LV.findIndex(l=>l.includes(id));
const SPOTS=[
 [{k:'g',x:112,y:262,s:.86},{k:'g',x:238,y:278,s:.88},{k:'t',e:334,d:-1,y:232,s:.95},{k:'t',e:50,d:1,y:372,s:1},{k:'g',x:255,y:386,s:1},{k:'g',x:112,y:496,s:1.12},{k:'g',x:290,y:500,s:1.12}],
 [{k:'g',x:92,y:250,s:.86},{k:'g',x:300,y:246,s:.86},{k:'w',x:118,y:332,s:.92,d:-1},{k:'w',x:285,y:386,s:1,d:1},{k:'g',x:105,y:500,s:1.1},{k:'g',x:290,y:504,s:1.1}],
 [{k:'g',x:98,y:284,s:.9},{k:'b',e:352,d:-1,y:236,s:.95},{k:'b',e:46,d:1,y:392,s:1},{k:'g',x:262,y:388,s:1},{k:'g',x:112,y:500,s:1.1},{k:'g',x:290,y:504,s:1.12},{k:'a',x:180,y:208,s:.9},{k:'a',x:205,y:300,s:1}]];
const JOKES=[['Co udělá datel, než vejde na návštěvu?','Zaťuká.'],['Proč čáp stojí na jedné noze?','Protože kdyby zvedl i tu druhou, tak spadne.'],['Který pes umí čarovat?','Labrakadabrador.']];
const AFTER=['Pes se nesměje. Má roky praxe.','Pes zůstal jen kvůli večeři.','Pes žádá, ať to zůstane v lese.'];
const SAY={go:['Ticho po lese. Lovíme jen foťákem.','Pozor na boty, je tu mokro.','Posviť. Já se tmy nebojím. Skoro.'],empty:['To je křoví. Křoví v albu nechceme.','Hezká fotka ničeho.','Vyfocený vzduch. Tomu se říká umění.','Tady nikdo není. Ani já ne.'],ok:['Cvak. A je to v albu!','To bude do rámečku!','Trefa! Jako podání na eso.','Ani drápek není rozmazaný.','Tohle si pověsím nad pelech.'],ball:['Aport! Tohle je vážná práce.','Mám ho! Kdo podává?','Nejlepší zvíře v celém lese. Míček.','Výměna! Patnáct nula pro nás.'],hint:['Psst. Koukej, kde se to třpytí.','Čenich ukazuje na ten kroužek.'],dog:['Mě fotit nemusíš, mě máš doma.','Drbání přijímám průběžně.']};

/* ---------- pes ---------- */
function dogSit(c,t,wag=1,happy=0){const b='#b5763d',d='#7b4a22',w='#fff4e0',tw=Math.sin(t*(5+happy*3))*.32*wag;
  rot(c,-26,-12,tw,()=>{P(c,'M-24,-12 C-42,-14 -52,-30 -48,-46','',b,10);P(c,'M-49,-39 L-48,-47','',w,9)});
  P(c,'M-32,-14 C-36,-40 -18,-62 4,-68 L24,-62 C30,-40 28,-16 24,-4 C10,2 -26,2 -32,-14Z',LG(c,-70,0,'#c98a4c','#8f5a2b'));P(c,'M8,-64 C26,-58 28,-30 22,-6 C10,-8 4,-40 8,-64Z',w);E(c,-14,-15,17,16,'#a96c35');P(c,'M-26,-3 C-14,-9 2,-7 4,-2 C4,1 -2,2 -24,2Z',w);P(c,'M8,-34 L10,-2 C10,2 24,2 23,-2 L22,-36Z',b);P(c,'M10,-9 L10,-2 C10,2 24,2 23,-2 L23,-9Z',w);
  P(c,'M-2,-64 C8,-56 20,-56 29,-62 L30,-54 C20,-47 6,-48 -4,-56Z','#cf2f2a');P(c,'M2,-54 L-6,-34 L6,-36 L10,-52Z','#a92320');E(c,20,-50,4.4,4.4,'#f2c14b');
  rot(c,10,-72,Math.sin(t*1.3)*.07-happy*.12,()=>{P(c,'M-8,-78 C-8,-100 16,-108 32,-98 C40,-94 46,-88 58,-84 C64,-82 63,-72 56,-70 L36,-66 C16,-58 -8,-60 -8,-78Z',b);P(c,'M30,-98 C36,-94 44,-88 58,-84 C64,-82 63,-72 56,-70 L36,-66 C30,-76 28,-88 30,-98Z',w);E(c,59,-82,5.6,4.6,'#1b110c');E(c,57.6,-83.6,1.8,1.1,'#fff9');eye(c,27,-86,4,t);
    P(c,'M36,-70 q10,5 19,0','',d,2);if(happy>.1)P(c,'M42,-68 C42,-58 52,-56 52,-68Z','#ea6d74');P(c,'M4,-100 C-14,-104 -22,-82 -16,-64 C-8,-58 2,-66 4,-80 C8,-88 10,-96 4,-100Z',d)})}
function dogRun(c,t,ball){const a=Math.sin(t*20)*.75,b='#b5763d',d='#7b4a22',w='#fff4e0';c.save();c.translate(0,-Math.abs(Math.sin(t*10))*9);
  const leg=(x,r,col)=>{c.save();c.translate(x,-30);c.rotate(r);P(c,'M-5,-2 L-4,26 C-4,30 6,30 5,26 L6,-2Z',col);E(c,1,27,5.4,4,w);c.restore()};
  leg(-24,-a,d);leg(20,a,d);P(c,'M-34,-44 C-48,-48 -54,-60 -56,-68','',b,9);P(c,'M-38,-40 C-38,-58 -10,-56 16,-58 C32,-58 34,-36 24,-28 C6,-22 -22,-22 -34,-26Z',LG(c,-60,-20,'#c98a4c','#8f5a2b'));P(c,'M14,-28 C28,-30 34,-42 28,-54 C20,-50 14,-40 14,-28Z',w);leg(-28,a,b);leg(16,-a,b);
  c.save();c.translate(8,18);P(c,'M-8,-78 C-8,-100 16,-108 32,-98 C40,-94 46,-88 58,-84 C64,-82 63,-72 56,-70 L36,-66 C16,-58 -8,-60 -8,-78Z',b);P(c,'M30,-98 C36,-94 44,-88 58,-84 C64,-82 63,-72 56,-70 L36,-66 C30,-76 28,-88 30,-98Z',w);E(c,59,-82,5.6,4.6,'#1b110c');eye(c,27,-86,4,1);P(c,'M4,-98 C-14,-108 -28,-98 -30,-84 C-20,-76 -4,-78 4,-84Z',d);P(c,'M-8,-68 C4,-58 14,-58 22,-62','','#cf2f2a',8);if(ball)tennis(c,56,-66,11,0);else P(c,'M42,-68 C42,-58 54,-56 52,-69Z','#ea6d74');c.restore();c.restore()}
function tennis(c,x,y,r,a){c.save();c.translate(x,y);c.rotate(a);E(c,0,0,r,r,RG(c,-r*.3,-r*.4,r*1.4,'#f1ff7a','#a9cc1f'));c.strokeStyle='#fff';c.lineWidth=Math.max(1.4,r*.15);c.beginPath();c.arc(-r*1.15,0,r*.95,-.78,.78);c.stroke();c.beginPath();c.arc(r*1.15,0,r*.95,Math.PI-.78,Math.PI+.78);c.stroke();c.restore()}

/* ---------- krajina (kreslí se jednou do mezipaměti) ---------- */
const hill=(c,pts,col)=>{c.beginPath();c.moveTo(-10,700);c.lineTo(-10,pts[0]);const n=pts.length-1;for(let i=0;i<n;i++){const x0=i*420/n-10,x1=(i+1)*420/n-10;c.bezierCurveTo((x0+x1)/2,pts[i],(x0+x1)/2,pts[i+1],x1,pts[i+1])}c.lineTo(410,700);c.closePath();c.fillStyle=col;c.fill()};
const spruce=(c,x,y,h,col,hi)=>{c.fillStyle=col;c.fillRect(x-h*.022,y-h*.12,h*.044,h*.13);for(let i=0;i<5;i++){const w=h*(.09+i*.062),a=y-h+i*h*.17,b=a+h*.27;c.beginPath();c.moveTo(x,a);c.quadraticCurveTo(x+w*.4,b-h*.07,x+w,b);c.quadraticCurveTo(x,b-h*.05,x-w,b);c.quadraticCurveTo(x-w*.4,b-h*.07,x,a);c.fillStyle=col;c.fill();if(hi){c.beginPath();c.moveTo(x,a);c.quadraticCurveTo(x-w*.4,b-h*.07,x-w,b);c.quadraticCurveTo(x-w*.3,b-h*.05,x-w*.1,b-h*.04);c.closePath();c.fillStyle=hi;c.fill()}}};
const trunk=(c,x0,x1,y0,y1,a,b,sd)=>{const g=c.createLinearGradient(x0,0,x1,0);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y0);c.lineTo(x1,y1-22);c.quadraticCurveTo(x1+2,y1-4,x1+20,y1+4);c.lineTo(x0-20,y1+4);c.quadraticCurveTo(x0-2,y1-4,x0,y1-22);c.fill();c.save();c.clip();const r=seed(sd);c.lineCap='round';for(let i=0;i<46;i++){const x=x0+r()*(x1-x0),y=y0+r()*(y1-y0);c.strokeStyle=r()>.5?'#00000038':'#ffffff18';c.lineWidth=2+r()*2;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+4*r(),y+12,x-2,y+18+r()*26);c.stroke()}c.restore()};
const branch=(c,x0,x1,y,col,hi,leaf)=>{c.strokeStyle=col;c.lineCap='round';c.lineWidth=11;c.beginPath();c.moveTo(x0,y+12);c.quadraticCurveTo((x0+x1)/2,y+4,x1,y+4);c.stroke();c.strokeStyle=hi;c.lineWidth=2.4;c.beginPath();c.moveTo(x0,y+8);c.quadraticCurveTo((x0+x1)/2,y+1,x1,y+1);c.stroke();const d=Math.sign(x1-x0);for(let i=0;i<5;i++)E(c,x1+d*(i%3)*7-d*6,y+6+(i-2)*6,9,4.5,leaf[i%leaf.length],d*(i-2)*.4)};
const grass=(c,x,y,n,w,h,cols,sd)=>{const r=seed(sd);c.lineCap='round';for(let i=0;i<n;i++){const px=x+(r()-.5)*w,l=h*(.5+r()*.6),b=(r()-.5)*14;c.strokeStyle=cols[Math.floor(r()*cols.length)];c.lineWidth=2+r()*2;c.beginPath();c.moveTo(px,y+4);c.quadraticCurveTo(px,y-l*.5,px+b,y-l);c.stroke()}};
const PAL=[{l:['#2f6a3b','#3f8246','#57a052','#78b95c'],d:'#1d4a2c'},{l:['#4c9a3f','#6cb648','#8fce58','#b7e070'],d:'#357a35'},{l:['#1f4e44','#2b6350','#3b7b5c','#549268'],d:'#123730'}];
function bush(lv,i){return off(180,84,2.5,c=>{c.translate(90,62);const r=seed(31+i*17+lv*101),p=PAL[lv];
  if(lv===1){grass(c,0,14,46,150,34,p.l,40+i);for(let q=0;q<7;q++){const x=-66+q*22+r()*8,y=-4-r()*14;c.strokeStyle=p.d;c.lineWidth=2;c.beginPath();c.moveTo(x,14);c.lineTo(x,y);c.stroke();const col=['#fff','#ff8fa8','#ffd84d','#9fb4ff'][Math.floor(r()*4)];for(let a=0;a<6;a++)E(c,x+Math.cos(a*1.05)*4.6,y+Math.sin(a*1.05)*4.6,3.2,2.4,col,a*1.05);E(c,x,y,2.6,2.6,'#f4b52c')}return}
  E(c,0,14,82,12,'#0003');for(let q=0;q<58;q++){const a=r()*Math.PI,k=.3+r()*.7,x=Math.cos(a)*74*k,y=8-Math.sin(a)*24*k*(1-Math.abs(x)/150),s=clamp(Math.floor((1-(y+22)/36)*2.6+r()*1.6),0,3);E(c,x,y,10+r()*6,5+r()*3,p.l[s],(r()-.5)*2)}
  if(i%2)for(let q=0;q<6;q++){const x=-56+r()*112,y=-6+r()*14;E(c,x,y,3.6,3.6,lv?'#d6dcf5':'#d8322b');E(c,x-1,y-1,1.1,1.1,'#fff')}
  else for(const x of[-58,52]){c.save();c.translate(x,0);P(c,'M-3,14 L-2,0 L4,0 L5,14Z','#f3e8d2');P(c,'M-13,2 C-12,-16 14,-16 15,2 C6,6 -6,6 -13,2Z',lv?'#8b5a86':'#d2362c');E(c,-4,-5,2.6,2,'#fff');E(c,5,-7,2.2,1.8,'#fff');E(c,8,0,1.8,1.4,'#fff');c.restore()}})}
function scene(lv){return off(W,H,2.5,c=>{const r=seed(9+lv);
 if(lv===0){let g=c.createLinearGradient(0,0,0,360);g.addColorStop(0,'#f7c98a');g.addColorStop(.45,'#fbe6b8');g.addColorStop(1,'#cfe3b6');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.fillStyle=RG(c,205,140,190,'#fffbe0','#fffbe000');c.fillRect(0,0,W,400);E(c,205,140,30,30,'#fffdf0');
  hill(c,[205,180,212,176,200],'#b5c9a0');for(let i=0;i<17;i++)spruce(c,i*26-6+r()*10,232+r()*10,70+r()*52,'#9ab890');
  hill(c,[240,226,244,228,238],'#9cbd84');for(let i=0;i<9;i++){const x=i*52-10+r()*22;spruce(c,x,254+r()*8,104+r()*56,'#6d9a72','#84ae80')}
  c.fillStyle=LG(c,190,290,'#fff6d800','#fff6d8aa');c.fillRect(0,190,W,90);
  hill(c,[262,252,268,262,250],LG(c,250,390,'#8fbd62','#5d9548'));for(let i=0;i<30;i++)grass(c,r()*400,272+r()*90,4,16,12,['#a8d070','#6fa650'],i+3);
  P(c,'M170,640 C120,560 210,480 190,420 C176,372 226,330 214,284 L230,284 C250,334 214,372 238,416 C268,480 210,560 290,640Z','#d9bd86');P(c,'M196,420 C182,372 230,330 219,286 L224,286 C240,334 206,374 222,416Z','#ead6a6');
  hill(c,[400,392,378,390,402],LG(c,376,520,'#5c9a49','#3b7539'));for(let i=0;i<40;i++)grass(c,r()*400,404+r()*90,4,18,14,['#79b558','#4c8a42','#97cc66'],i+50);
  trunk(c,-26,50,60,420,'#4b3120','#8a5e3b',4);trunk(c,334,430,60,412,'#9a6b45','#4b3120',8);branch(c,340,262,232,'#6b4529','#a87a50',['#5a9a46','#7ab958']);branch(c,44,128,372,'#6b4529','#a87a50',['#5a9a46','#7ab958']);E(c,372,170,15,20,'#2b1a10');E(c,374,172,12,17,'#170d07');
  for(let i=0;i<34;i++)E(c,r()*400,66+r()*46*(.5+Math.abs(i-17)/17),30,19,['#3f8246','#57a052','#2f6a3b','#78b95c'][i%4],r());
  hill(c,[520,506,514,508,522],LG(c,505,640,'#2f6a35','#173f25'));
 }else if(lv===1){let g=c.createLinearGradient(0,0,0,240);g.addColorStop(0,'#58b4e8');g.addColorStop(1,'#d9f2f4');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.fillStyle=RG(c,330,130,90,'#fff3b0aa','#fff3b000');c.fillRect(200,30,200,200);E(c,330,130,26,26,'#fff3b0');
  hill(c,[190,150,186,160,196],'#a5cbb9');hill(c,[204,196,176,200,190],'#86ba93');for(let i=0;i<24;i++)E(c,i*18+r()*8,206+r()*6,13+r()*7,11+r()*7,['#5e9d63','#6cab69','#4f8d5a'][i%3]);
  P(c,'M30,196 h34 v-22 h-34Z','#fff3dc');P(c,'M24,176 L47,156 L70,176Z','#c4523a');P(c,'M42,196 v-12 h8 v12Z','#7a4a2e');P(c,'M80,198 v-34 h12 v34Z','#fff3dc');P(c,'M77,165 L86,146 L95,165Z','#a63f2c');
  hill(c,[212,206,214,206,210],LG(c,205,300,'#a9d765','#74b64a'));for(let i=0;i<46;i++)grass(c,r()*400,224+r()*64,3,14,11,['#c3e67c','#86c353'],i+3);for(let i=0;i<40;i++)E(c,r()*400,222+r()*62,2.2,1.8,['#fff','#ffd84d','#ff9db3'][i%3]);
  P(c,'M-10,300 C60,276 190,286 260,282 C330,278 380,284 410,294 L410,420 C330,446 210,430 120,434 C60,436 10,424 -10,414Z','#8a7a4c');
  P(c,'M-10,306 C60,284 190,293 260,289 C330,285 380,291 410,301 L410,412 C330,436 210,421 120,426 C60,428 10,416 -10,406Z',LG(c,286,430,'#9fdbe6','#2f86ab'));
  P(c,'M-10,306 C60,284 190,293 260,289 C330,285 380,291 410,301 L410,312 C300,306 120,318 -10,318Z','#5f9f7a66');
  for(const[x,y,q]of[[40,392,1],[70,404,.8],[212,322,.7],[372,330,.8],[190,406,.8]]){E(c,x,y,24*q,8*q,'#2f7a45');E(c,x,y-1.5,22*q,6.6*q,'#54ad5c');P(c,`M${x},${y-1} l${22*q},${-5*q} l0,${7*q}Z`,'#4d9ebd')}for(const[x,y]of[[40,388],[372,326]]){for(let a=-2;a<3;a++)E(c,x+a*4.4,y-5+Math.abs(a)*1.5,3,7,a%2?'#ff9fc0':'#ffd0df',a*.4);E(c,x,y-3,3,2.4,'#ffd84d')}
  hill(c,[426,436,424,438,420],LG(c,420,520,'#7cc04c','#4e9a3e'));for(let i=0;i<46;i++)grass(c,r()*400,440+r()*60,4,18,15,['#a4dc62','#5dab43','#8ccc54'],i+80);
  for(const[x,s]of[[8,1],[24,3],[382,2],[394,6]])for(let i=0;i<5;i++){const px=x+(i-2)*8,h=70+(i*s*13)%44;c.strokeStyle='#4c8f3e';c.lineWidth=3;c.beginPath();c.moveTo(px,440);c.quadraticCurveTo(px,440-h*.6,px+(i-2)*3,440-h);c.stroke();if(i%2)E(c,px+(i-2)*3,440-h,4.4,13,'#6d4426')}
  hill(c,[522,508,516,508,522],LG(c,505,640,'#418a3a','#225a2c'));
 }else{let g=c.createLinearGradient(0,0,0,300);g.addColorStop(0,'#1a2450');g.addColorStop(1,'#4b6496');c.fillStyle=g;c.fillRect(0,0,W,H);for(let i=0;i<60;i++)E(c,r()*400,90+r()*120,.7+r(),.7+r(),'#fffbe0');
  c.fillStyle=RG(c,90,140,120,'#dfe8ffaa','#dfe8ff00');c.fillRect(0,20,240,250);E(c,90,140,28,28,'#fbf6de');E(c,82,134,6,5,'#e6dfc0');E(c,98,148,5,4,'#e6dfc0');E(c,99,130,3,3,'#e6dfc0');
  hill(c,[215,190,216,186,205],'#41598a');for(let i=0;i<17;i++)spruce(c,i*26-6+r()*10,240+r()*10,74+r()*56,'#36507a');
  hill(c,[262,276,262,268,258],LG(c,250,400,'#4d7f74','#2f5d57'));for(let i=0;i<7;i++)spruce(c,170+i*30+r()*10,276+r()*8,96+r()*44,'#2d5a5a','#3a6b67');
  P(c,'M22,300 C26,274 56,268 76,280 C110,268 160,276 170,302Z','#7d8798');P(c,'M30,296 C36,280 60,276 74,286 C100,276 140,280 152,292','','#a5afbf',3);
  for(let i=0;i<30;i++)grass(c,r()*400,300+r()*70,4,16,12,['#6a9f86','#4b8070'],i+3);
  hill(c,[402,396,384,396,404],LG(c,380,520,'#41786a','#24524a'));for(let i=0;i<40;i++)grass(c,r()*400,410+r()*80,4,18,14,['#5f9c80','#3f7564','#7db594'],i+50);
  trunk(c,352,440,60,416,'#6d6070','#352c3c',8);trunk(c,-30,46,60,426,'#352c3c','#6d6070',4);branch(c,360,262,236,'#514456','#8c7c90',['#3b7b5c','#549268']);branch(c,40,140,392,'#514456','#8c7c90',['#3b7b5c','#549268']);for(let i=0;i<30;i++)E(c,190+r()*230,64+r()*44*(i/30+.3),30,18,['#2b6350','#1f4e44','#3b7b5c'][i%3],r());for(let i=0;i<9;i++)E(c,r()*50-10,66+r()*30,28,17,['#2b6350','#1f4e44'][i%2],r());
  hill(c,[520,506,514,508,522],LG(c,505,640,'#1f4a42','#0e2826'))}
 for(let i=0;i<26;i++)grass(c,r()*400,530+r()*110,4,20,14,lv===2?['#2c6354','#1d483f']:lv?['#5aa548','#2f7434']:['#4a8c45','#255a2e'],i+200)})}
const SC={},BU={},photos={},POL={};
const scenes=lv=>SC[lv]||(SC[lv]=scene(lv)),bushes=lv=>BU[lv]||(BU[lv]=SPOTS[lv].map((s,i)=>s.k==='g'?bush(lv,i):0));
/* fotky do alba */
function photo(id){if(photos[id])return photos[id];const lv=lvOf(id),z=Z[id];return photos[id]=off(300,220,2.4,c=>{const bg=scenes(lv);
  const cx=z.s==='w'?150:200,by=z.s==='w'?z.up?360:352:lv===2?z.s==='g'?380:300:300;c.save();const q=1.5;c.translate(150,z.s==='a'?170:184);c.scale(q,q);c.drawImage(bg,-cx,-by,W,H);c.restore();
  c.fillStyle=lv===2?'#0a143055':'#ffffff1c';c.fillRect(0,0,300,220);
  if(id==='datel')trunk(c,184,240,-10,250,'#9a6b45','#4b3120',8);if(z.s==='b')branch(c,310,60,186,'#514456','#8c7c90',['#3b7b5c','#549268']);
  const s=Math.min(172/z.h,236/z.w,1.9),y=z.s==='a'?168:id==='datel'?212:192,dx={datel:12,jezevec:-4,liska:8,bobr:10,labut:-2,cap:-4}[id]||0;
  if(z.s==='g'||id==='veverka')E(c,150,y,z.w*s*.45,9,'#0004');c.save();c.beginPath();c.rect(0,0,300,z.s==='w'&&!z.up?y:220);c.clip();c.translate(150+dx,y);c.scale(s,s);ART[id](c,1.05);c.restore();
  if(z.s==='w'&&!z.up){c.strokeStyle='#ffffffaa';c.lineWidth=3;c.beginPath();c.ellipse(150,y,z.w*s*.5,7,0,0,7);c.stroke()}
  if(z.s==='g'&&id!=='krtek'){grass(c,20,222,14,70,34,PAL[lv].l,5);grass(c,285,222,14,60,34,PAL[lv].l,8)}
  const g=c.createRadialGradient(150,110,90,150,110,190);g.addColorStop(0,'#0000');g.addColorStop(1,'#0006');c.fillStyle=g;c.fillRect(0,0,300,220)})}
const box=(c,x,y,w,h,r,col)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();c.fillStyle=col;c.fill()};
/* polaroid 120x114 i se stínem v mezipaměti 144x138 */
const pol=id=>POL[id]||(POL[id]=off(144,138,3,c=>{c.shadowColor='#0008';c.shadowBlur=18;c.shadowOffsetY=9;box(c,12,10,120,114,3,'#fffdf5');c.shadowColor='transparent';c.drawImage(photo(id),19,17,106,78);c.font=`700 19px ${SERIF}`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=INK;c.fillText(Z[id].n,72,109)}));
let night=null,cardBg=null;

/* ---------- stav hry ---------- */
let st={};
const say=(s,ms=4.2)=>{st.say=nb(s);st.sayT=ms;st.sayA=0;st.sayL=null};
const target=()=>st.queue[st.n];
const pos=a=>{const s=a.spot,z=Z[a.id],k=z.k*s.s,h=a.h;let x=s.x,y=s.y;
  if(s.k==='t'||s.k==='b'){x=s.e+s.d*z.hug*s.s-s.d*(1-h)*(z.w*k+14);if(a.id==='datel')y-=16}
  else if(s.k==='w'&&!z.up){x=s.x+Math.sin(a.t*.55)*34;x+=(1-h)*s.d*230}
  else if(s.k==='a'){x+=Math.sin(a.t*1.1)*46;y+=Math.sin(a.t*2.2)*16-(1-h)*260}
  else y+=(1-h)*(z.h*k+12);
  return{x,y,k,cx:x,cy:y-z.h*k/2,rx:Math.max(40,z.w*k/2+8),ry:Math.max(40,z.h*k/2+8)}};
const lit=a=>{if(st.lv<2)return true;const p=pos(a);return dist(p.cx,p.cy,st.torch.x,st.torch.y)<104};
function spawn(id,keep){const z=Z[id],used=st.act.map(a=>a.spot),all=SPOTS[st.lv].filter(s=>z.s.includes(s.k));let f=all.filter(s=>!used.includes(s)&&s!==st.lastSpot[id]);if(!f.length)f=all.filter(s=>!used.includes(s));
  if(!f.length){if(!keep)return;const v=st.act.find(a=>all.includes(a.spot));if(v&&v.out==null)v.out=0;return}
  const s=pick(f);st.lastSpot[id]=s;const side=s.k==='t'||s.k==='b';
  st.act.push({id,spot:s,t:rnd(0,3),h:0,hi:0,age:0,life:keep?[9,8,13][st.lv]:rnd(4.5,7),out:null,f:id==='datel'?-s.d:side?s.d:s.k==='w'?(z.up?1:-s.d):s.x<200?1:-1,sq:0});
  st.rust[SPOTS[st.lv].indexOf(s)]=.8;
  if(s.k==='g')for(let i=0;i<6;i++)st.leaf.push({x:s.x+rnd(-45,45),y:s.y-10,vx:rnd(-40,40),vy:rnd(-90,-40),t:1,c:pick(PAL[st.lv].l),a:rnd(0,6)});
  if(z.up){beep(300,.08,'sine',.05);burst(s.x,s.y,'#c9f1fa',9)}else beep(rnd(180,240),.05,'triangle',.03)}
function snap(a){const p=pos(a);st.phase='flash';st.pt=0;st.shot=a.id;st.from={x:p.cx,y:p.cy};if(st.ball){st.ball=null;st.ballT=3}st.ring=0;
  beep(2100,.025,'square',.1);beep(800,.05,'square',.1,.05);beep(1500,.03,'square',.07,.12);good();if(navigator.vibrate)navigator.vibrate(30)}
function tapHunt(x,y){
  if(st.ball&&dist(x,y,st.ball.x,st.ball.y)<48){const b=st.ball;st.ball=null;S.balls=(S.balls||0)+1;save();beep(420,.05,'square',.1);beep(880,.1,'triangle',.12,.05);burst(b.x,b.y,'#dcf04a',16);st.run={t:0,bx:b.x,by:b.y};st.sayT=0;return}
  if(x<118&&y>530&&!st.run){st.happy=1.4;beep(330,.07,'square',.07);beep(280,.1,'square',.07,.1);say(pick(SAY.dog));burst(60,545,'#ff8fa8',8);return}
  if(y<98){st.pulse=1;beep(500,.05);return}
  const inn=a=>{if(a.h<.4)return false;const p=pos(a);return((x-p.cx)/p.rx)**2+((y-p.cy)/p.ry)**2<1.05};
  const hits=st.act.filter(inn),was=hits.filter(lit),hit=was.find(a=>a.id===target());
  if(st.lv===2)st.torch.to={x,y:Math.min(y,500)};
  if(hit)return snap(hit);
  if(was.length){const a=was.sort((p,q)=>q.spot.y-p.spot.y)[0];a.sq=1;st.pulse=1;say(Z[a.id].c,5);beep(300,.08,'triangle',.1);beep(230,.12,'triangle',.1,.09);return}
  if(st.lv===2&&(dist(x,y,st.torch.x,st.torch.y)>60||hits.length)){beep(700,.03,'triangle',.04);return}
  st.empty++;st.puff.push({x,y,t:.4});beep(200,.04,'triangle',.06);if(st.empty%3===1&&st.sayT<=0)say(pick(SAY.empty))}

/* hlásky zvířat: [výška, délka, tvar, hlasitost, zpoždění] */
const VOICE={kachna:[[330,.12,'sawtooth',.06,0],[300,.14,'sawtooth',.06,.2]],zaba:[[150,.09,'square',.06,0],[210,.13,'square',.06,.1]],cap:[0,.08,.16,.24,.32,.4].map(d=>[950,.03,'square',.05,d]),datel:[0,.07,.14,.21,.28].map(d=>[620,.04,'square',.07,d]),sova:[[370,.22,'sine',.12,0],[330,.5,'sine',.12,.35]],vlk:[[300,.25,'sine',.1,0],[390,.3,'sine',.1,.2],[440,.8,'sine',.11,.42],[350,.4,'sine',.07,1.05]],divocak:[[110,.12,'sawtooth',.08,0],[95,.16,'sawtooth',.08,.18]],jelen:[[140,.5,'sawtooth',.06,0],[120,.5,'sawtooth',.05,.3]],netopyr:[0,.09,.18].map(d=>[4300,.05,'sine',.05,d]),rys:[0,.1,.2,.3,.4,.5].map(d=>[70,.09,'sawtooth',.07,d]),labut:[[230,.25,'sawtooth',.05,0]]};
const voice=id=>{for(const v of VOICE[id]||[])beep(...v)};

/* ---------- vykreslení ---------- */
const T=(s,x,y,z,col,serif,al='center')=>{ctx.font=`700 ${z}px ${serif?SERIF:SANS}`;ctx.textAlign=al;ctx.textBaseline='middle';ctx.fillStyle=col;ctx.fillText(s,x,y)};
const mini=(id,x,y,s)=>{ctx.save();rr(x,y,s,s,12,'#d9caa5');ctx.clip();ctx.drawImage(photo(id),96,0,528,528,x,y,s,s);ctx.restore();rr(x,y,s,s,12,null,'#c9ad72',2.5)};
function polaroid(id,x,y,w,a){const k=w/120;ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(k,k);ctx.drawImage(pol(id),-72,-67,144,138);ctx.restore()}
function button(s,x,y,w,al){ctx.save();ctx.globalAlpha=al;const k=1+Math.sin(st.time*4)*.014;ctx.translate(x,y);ctx.scale(k,k);rr(-w/2,-28,w,60,18,'#c98613');rr(-w/2,-32,w,59,18,'#f2b84b');T(s,0,-3,22,'#1c1405');ctx.restore()}
function drawAnimal(a){const p=pos(a),z=Z[a.id],s=a.spot,sq=1+Math.sin(a.sq*12)*a.sq*.08,br=1+Math.sin(a.t*2.3)*.008,up=s.k==='g'||z.up?1+Math.sin(clamp(a.hi*1.7,0,1)*Math.PI)*.1:1;ctx.save();ctx.beginPath();
  if(s.k==='t'||s.k==='b'){if(s.d<0)ctx.rect(-60,0,s.e+60,560);else ctx.rect(s.e,0,460,560)}else if(s.k==='a')ctx.rect(-60,96,520,470);else ctx.rect(-60,0,520,s.y+(z.up?9:3));ctx.clip();
  ctx.translate(p.x,p.y);ctx.scale(a.f*p.k/sq/up,p.k*sq*br*up);ART[a.id](ctx,a.t);ctx.restore();
  if(s.k==='w'){const w=z.w*p.k*.5;ctx.strokeStyle='#ffffffa0';ctx.lineWidth=2.4;for(let i=0;i<2;i++){const q=(a.t*.5+i*.5)%1;ctx.globalAlpha=(1-q)*.8*a.h;ctx.beginPath();ctx.ellipse(p.x,s.y+3,w*(.8+q*.45),5+q*6,0,0,Math.PI);ctx.stroke()}ctx.globalAlpha=1}}
const EYES={sova:[[-13,-80],[13,-80]],jezek:[[40,-22]],jezevec:[[48,-39]],netopyr:[[-6,-70],[6,-70]],rys:[[-4,-88],[16,-88]],vlk:[[24,-108]]};
function drawDark(){if(!night)night=off(W,H,1,()=>{});const c=night.getContext('2d');c.globalCompositeOperation='source-over';c.clearRect(0,0,W,H);c.fillStyle='rgba(5,9,26,.78)';c.fillRect(0,0,W,H);c.globalCompositeOperation='destination-out';
  const hole=(x,y,r,q)=>{const g=c.createRadialGradient(x,y,r*.35,x,y,r);g.addColorStop(0,`rgba(0,0,0,${q})`);g.addColorStop(.45,`rgba(0,0,0,${q*.86})`);g.addColorStop(.78,`rgba(0,0,0,${q*.36})`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
  hole(st.torch.x,st.torch.y,142+Math.sin(st.time*3)*2,1);hole(62,585,112,.9);hole(352,585,84,.8);hole(90,140,96,.7);ctx.drawImage(night,0,0,W,H);
  const g=ctx.createRadialGradient(st.torch.x,st.torch.y,10,st.torch.x,st.torch.y,118);g.addColorStop(0,'#ffeaa838');g.addColorStop(1,'#ffeaa800');ctx.fillStyle=g;ctx.fillRect(0,90,W,460);
  for(const a of st.act){if(a.h<.7||lit(a)||(a.t%4.1)<.16)continue;const p=pos(a);for(const[x,y]of EYES[a.id]){const X=p.x+x*p.k*a.f,Y=p.y+y*p.k;circ(X,Y,8,'#d8ff7a38');circ(X,Y,3.8,'#eaffa0')}}}
function drawWorld(){const lv=st.lv,t=st.time;ctx.drawImage(scenes(lv),0,0,W,H);
  if(lv===0){ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle='#ffe9a0';for(let i=0;i<4;i++){ctx.globalAlpha=.07+.05*Math.sin(t*.5+i*1.7);ctx.beginPath();ctx.moveTo(196+i*8,120);ctx.lineTo(30+i*100,500);ctx.lineTo(100+i*108,500);ctx.closePath();ctx.fill()}ctx.restore();ctx.globalAlpha=.16;for(let i=0;i<3;i++)E(ctx,(t*7*(1+i*.3)+i*170)%620-110,262+i*52,120,13,'#fff');ctx.globalAlpha=1}
  if(lv===1){ctx.globalAlpha=.85;for(let i=0;i<3;i++){const x=(t*5+i*180)%560-80,y=122+i*17;E(ctx,x,y,32,9,'#fff');E(ctx,x-9,y-7,13,10,'#fff');E(ctx,x+9,y-5,11,8,'#fff')}for(let i=0;i<13;i++){const y=308+(i*37)%104,x=(i*89)%370+15+Math.sin(t+i)*7;ctx.globalAlpha=.25+.25*Math.sin(t*1.6+i*2);line(x,y,x+20+(i%3)*9,y,'#fff',2)}ctx.globalAlpha=1}
  const B=bushes(lv),SP=SPOTS[lv];
  for(let i=0;i<SP.length;i++){const s=SP[i],a=st.act.find(q=>q.spot===s);if(a&&a.h>.01)drawAnimal(a);if(B[i]){const w=Math.sin(st.rust[i]*26)*st.rust[i]*.13+Math.sin(t*1.1+i)*.012;ctx.save();ctx.translate(s.x,s.y+8);ctx.transform(1,0,w,1,0,0);ctx.scale(s.s,s.s);ctx.drawImage(B[i],-90,a&&a.id==='krtek'?-44:-56,180,84);ctx.restore()}}
  for(const l of st.leaf){ctx.globalAlpha=clamp(l.t*1.6,0,1);E(ctx,l.x,l.y,5,2.8,l.c,l.a)}ctx.globalAlpha=1;
  for(let i=0;i<9;i++){const x=(i*97+t*(6+i%4*2))%430-15,y=150+(i*61)%330+Math.sin(t*.8+i)*16;if(lv===0)E(ctx,x,y,1.8,1.8,'#fffbe0b0');if(lv===1&&i<3){const f=Math.abs(Math.sin(t*9+i)),q=['#ffd84d','#fff','#ff9a5c'][i];E(ctx,x-4*f,y+60,5*f+1,6,q,-.3);E(ctx,x+4*f,y+60,5*f+1,6,q,.3);E(ctx,x,y+60,1.2,5,'#33241a')}}
  if(lv===2){drawDark();for(let i=0;i<9;i++){const x=(i*97+t*9)%430-15,y=190+(i*61)%300+Math.sin(t*.8+i)*18,q=Math.max(0,Math.sin(t*1.7+i*2));circ(x,y,7,`rgba(220,255,120,${q*.2})`);circ(x,y,2,`rgba(235,255,150,${q})`)}}}
function drawHud(){const id=target(),p=1+Math.sin(st.pulse*16)*st.pulse*.035;ctx.save();ctx.translate(200,50);ctx.scale(p,p);ctx.translate(-200,-50);rr(10,14,380,82,16,'#0004');rr(10,10,380,82,16,PAPER);if(id){mini(id,17,17,68);T('Vyfoť:',98,32,20,'#7a5a2a',0,'left');T(Z[id].n,98,64,33,INK,1,'left')}
  for(let i=0;i<6;i++){const x=306+(i%3)*30,y=36+Math.floor(i/3)*30;rr(x-12,y-11,24,22,4,i<st.n?'#f2b84b':'#e8dcc0','#b98a2f',1.6);if(i<st.n){ctx.strokeStyle='#4a2f0c';ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-5,y);ctx.lineTo(x-1,y+4);ctx.lineTo(x+6,y-5);ctx.stroke()}}ctx.restore()}
function drawAlbum(){const b=1+Math.sin(st.alb*14)*st.alb*.12;ctx.save();ctx.translate(352,588);ctx.rotate(-.06);ctx.scale(b,b);rr(-35,-34,72,72,8,'#0004');rr(-36,-38,72,72,8,'#8e2f2a');rr(-36,-38,12,72,5,'#6d211e');rr(-18,-28,48,36,4,PAPER);if(st.n)ctx.drawImage(photo(st.queue[Math.min(st.n,6)-1]),-15,-25,42,30);else{rr(-7,-17,26,17,4,'#8b7a5a');circ(6,-8,5.5,PAPER)}T(st.n+' / 6',6,21,19,PAPER);ctx.restore()}
function drawDog(){const c=ctx,t=st.time;if(st.run){const q=st.run.t,go=q<1.1,x=go?62+(q/1.1)*250:312-clamp((q-1.35)/1.15,0,1)*250;E(c,x,630,44,7,'#0004');c.save();c.translate(x,630);c.scale(q<1.35?1:-1,1);dogRun(c,q,!go);c.restore();if(go){const k=clamp(q/.8,0,1);tennis(c,st.run.bx+(352-st.run.bx)*k,st.run.by+(610-st.run.by)*k*k,13,q*12)}return}
  const j=st.happy>0?Math.abs(Math.sin(st.happy*9))*12:0;E(c,58,630,44,7,'#0004');c.save();c.translate(56,630-j);dogSit(c,t,1,clamp(st.happy,0,1));c.restore()}
function drawSay(){if(st.sayT<=0||!st.say||st.run)return;if(!st.sayL){ctx.font=`600 19px ${SANS}`;const L=[];let l='';for(const q of st.say.split(' ')){const n=l?l+' '+q:q;if(ctx.measureText(n).width>172&&l){L.push(l);l=q}else l=n}L.push(l);st.sayL=L}
  const L=st.sayL,h=L.length*24+20,k=back(st.sayA/.25),y=627-h;ctx.save();ctx.globalAlpha=clamp(st.sayT*3,0,1);ctx.translate(124,600);ctx.scale(k,k);ctx.translate(-124,-600);P(ctx,'M128,590 L108,574 L130,572Z',PAPER);rr(120,y,192,h,14,PAPER);L.forEach((q,i)=>txt(q,216,y+22+i*24,19,INK));ctx.restore()}
function drawJoke(){const s=st,big=k=>{ctx.save();ctx.translate(66,630);ctx.scale(1.08,1.08);dogSit(ctx,k?1.3:s.time,k?0:1,0);ctx.restore()};ctx.fillStyle=`rgba(12,24,17,${clamp(s.pt*2+s.joke,0,.78)})`;ctx.fillRect(-10,-10,W+20,H+20);
  s.queue.forEach((id,i)=>{const q=s.joke?1:back((s.pt-i*.09)/.4);if(q>0)polaroid(id,75+(i%3)*125,72+Math.floor(i/3)*122,112*Math.max(.05,q),[-.05,.03,-.02,.04,-.03,.05][i])});
  P(ctx,'M84,468 L78,506 L118,468Z',PAPER);rr(18,268,364,206,18,PAPER);const J=JOKES[s.lv];T('Vtip na závěr stránky',200,294,19,'#8a5a14');wrap(nb(J[0]),200,338,326,23,INK,1.25,700);
  if(s.joke){const k=back(s.pt/.3);ctx.save();ctx.translate(200,392);ctx.scale(k,k);wrap(J[1],0,0,326,24,'#b3261e',1.2,800);ctx.restore();if(s.pt>.5)wrap(AFTER[s.lv],200,444,336,18.5,'#6d5636',1.2,500)}else T('?',200,412,46,'#d9b469',1);
  big(s.joke);if(s.pt>1)button(s.joke?(s.lv<2?'Jdeme dál':'Zavřít album'):'A pointa?',266,566,220,1)}

GAMES.deda={icon:'📷',to:'Pro dědu',title:'Fotolov',theme:['#14291d','#234531','#f2c265'],
 intro:'Lovecká výprava, ze které se nosí jen fotky. Zvířata vykukují, pes radí a prohrát se nedá.',
 levels:[{name:'Ranní les',icon:'🌲',hint:'Nahoře vidíš, koho vyfotit. Až to zvíře vykoukne, ťukni na něj. A kdyby letěl kolem tenisák, ťukni na něj taky. Pes už čeká.'},
  {name:'Louka a rybník',icon:'🦆',hint:'Někdo tu plave, někdo hrabe a někdo stojí na jedné noze. Plavci se po vodě pohybují, tak je sleduj a pak ťukni.'},
  {name:'Noc s baterkou',icon:'🔦',hint:'Je tma. Jezdi prstem po obrazovce a sviť si. Kde se lesknou oči, tam někdo je. Posviť na něj a pak na něj ťukni.'}],
 win:'Osmnáct úlovků a nikdo nepřišel ani o chlup. Dědo, tomu se říká lov. Pes hlásí, že příště chce taky foťák.',winTitle:'Album je plné!',
 dbg:()=>({st,pos,lit,target:target()}),
 init(lv){st={lv,n:0,queue:shuffle(LV[lv]),act:[],lastSpot:{},rust:SPOTS[lv].map(()=>0),leaf:[],puff:[],phase:'hunt',pt:0,time:0,wait:2.2,dec:.5,ballT:rnd(6,9),ball:null,run:null,happy:0,say:'',sayT:0,sayA:0,pulse:0,alb:0,empty:0,ring:0,still:0,chirp:3,torch:{x:200,y:300,to:null,id:null},joke:0};
  scenes(lv);bushes(lv);LV[lv].forEach(pol);say(SAY.go[lv],5)},
 update(dt){const s=st;s.time+=dt;s.pt+=dt;if(!s.run&&s.phase!=='fact'){s.sayA+=dt;s.sayT=Math.max(0,s.sayT-dt)}s.happy=Math.max(0,s.happy-dt);s.pulse=Math.max(0,s.pulse-dt);s.alb=Math.max(0,s.alb-dt);for(let i=0;i<s.rust.length;i++)s.rust[i]=Math.max(0,s.rust[i]-dt);
  for(const l of s.leaf){l.t-=dt;l.vy+=160*dt;l.x+=l.vx*dt;l.y+=l.vy*dt;l.a+=dt*4}s.leaf=s.leaf.filter(l=>l.t>0);for(const p of s.puff)p.t-=dt;s.puff=s.puff.filter(p=>p.t>0);
  if(s.torch.to){const k=1-Math.exp(-dt*16);s.torch.x+=(s.torch.to.x-s.torch.x)*k;s.torch.y+=(s.torch.to.y-s.torch.y)*k}
  if(s.run){s.run.t+=dt;if(s.run.t>1.1&&!s.run.got){s.run.got=1;beep(300,.06,'square',.08);beep(380,.08,'square',.08,.08);burst(330,600,'#dcf04a',10)}if(s.run.t>2.5){s.run=null;s.happy=1.2;if(s.phase==='hunt'&&s.sayT<=0)say(pick(SAY.ball))}}
  if(s.phase==='flash'){if(s.pt>.45){s.phase='fact';s.pt=0;s.act=[];voice(s.shot)}return}
  if(s.phase==='fly'){if(s.pt>.65){s.n++;s.alb=.6;beep(500,.06);beep(750,.09,'triangle',.12,.06);burst(352,580,'#f2b84b',14);s.happy=1.3;s.pt=0;if(s.n>=6)s.phase='joke';else{s.phase='hunt';s.wait=rnd(1.4,2.8);s.dec=.3;s.still=0;s.pulse=.8;say(pick(SAY.ok),3)}}return}
  if(s.phase!=='hunt')return;
  const id=target();let on=null;
  for(const a of s.act){a.t+=dt;a.sq=Math.max(0,a.sq-dt*1.6);if(!(s.lv===2&&a.id===id&&lit(a)))a.age+=dt;if(a.out==null&&a.age>a.life)a.out=0;if(a.out!=null)a.h=Math.max(0,a.h-dt*2);else{a.hi+=dt;a.h=ez(a.hi*(a.spot.k==='w'||a.spot.k==='a'?.9:1.7))}if(a.id===id&&a.out==null)on=a}
  s.act=s.act.filter(a=>a.out==null||a.h>0);
  if(!s.act.some(a=>a.id===id)){s.wait-=dt;if(s.wait<=0){spawn(id,true);s.wait=s.act.some(a=>a.id===id)?1.3:.15}}
  const decN=s.act.filter(a=>a.id!==id).length,mx=[s.n<2?1:2,2,2][s.lv];s.dec-=dt;if(s.dec<=0){s.dec=rnd(1,2.4);if(decN<mx)spawn(pick(LV[s.lv].filter(q=>q!==id&&!s.act.some(a=>a.id===q))),false)}
  s.still+=dt;if(on&&s.still>[13,13,16][s.lv]){if(!s.ring)say(pick(SAY.hint));s.ring=1;on.age=Math.min(on.age,on.life-1)}
  if(s.ball){const b=s.ball;b.t+=dt;b.x=b.d>0?-30+b.t*112:430-b.t*112;b.y=300-Math.abs(Math.sin(b.t*1.55))*130;if(b.x<-40||b.x>440)s.ball=null}else if(!s.run){s.ballT-=dt;if(s.ballT<=0){s.ballT=rnd(13,19);s.ball={t:0,d:pick([-1,1]),x:-99,y:0};beep(500,.05,'square',.06);beep(500,.05,'square',.04,.3)}}
  s.chirp-=dt;if(s.chirp<=0){s.chirp=rnd(4,8);if(s.lv===2){beep(330,.25,'sine',.04);beep(290,.4,'sine',.04,.32)}else{const f=rnd(1700,2300);beep(f,.06,'sine',.03);beep(f*1.2,.07,'sine',.03,.1);beep(f,.05,'sine',.03,.2)}}},
 down(x,y,p){const s=st;
  if(s.phase==='hunt'){if(s.lv===2)s.torch.id=p;tapHunt(x,y)}
  else if(s.phase==='fact'&&s.pt>.9){s.phase='fly';s.pt=0;beep(600,.06)}
  else if(s.phase==='joke'){if(!s.joke&&s.pt>1){s.joke=1;s.pt=0;s.happy=0;beep(160,.09,'triangle',.2);beep(120,.12,'triangle',.2,.16);beep(4200,.3,'square',.03,.36);beep(5100,.25,'square',.02,.36)}else if(s.joke&&s.pt>1.1)clearLevel(['První stránka alba je plná. Teď k vodě!','Druhá stránka je plná. Vezmi si baterku.','Hotovo!'][s.lv])}},
 move(x,y,p){if(st.lv===2&&st.torch.id===p&&st.phase==='hunt')st.torch.to={x:clamp(x,10,390),y:clamp(y,100,510)}},
 up(x,y,p){if(st.torch.id===p)st.torch.id=null},
 draw(){const s=st,cam=s.phase==='flash'?1+ez(s.pt/.45)*.14:1;ctx.save();if(cam>1){ctx.translate(s.from.x,s.from.y);ctx.scale(cam,cam);ctx.translate(-s.from.x,-s.from.y)}drawWorld();ctx.restore();
  if(s.ring&&s.phase==='hunt'){const a=s.act.find(q=>q.id===target());if(a&&a.h>.5){const p=pos(a),k=(s.time*.8)%1,R=Math.max(p.rx,p.ry);ctx.globalAlpha=1-k;circ(p.cx,p.cy,R*(.85+k*.35),null,'#fff3a0',5);ctx.globalAlpha=1;circ(p.cx,p.cy,R*.92,null,'#ffe066cc',3)}}
  if(s.ball){for(let i=1;i<5;i++)circ(s.ball.x-s.ball.d*i*11,s.ball.y+Math.cos(s.ball.t*1.55)*i*4,11-i*2,'rgba(230,250,110,'+(.3-i*.06)+')');tennis(ctx,s.ball.x,s.ball.y,18,s.ball.t*7)}
  for(const p of s.puff)circ(p.x,p.y,34*(1-p.t/.4)+6,null,`rgba(255,248,231,${p.t*2})`,3);
  if(s.phase==='joke')return drawJoke();
  drawDog();drawAlbum();drawSay();drawHud();
  if(s.phase==='flash'){const q=s.pt/.45,r=q<.4?300*(1-q/.4):300*(q-.4)/.6+10;ctx.save();ctx.beginPath();ctx.rect(-10,-10,W+20,H+20);for(let i=0;i<=8;i++){const a=-i*Math.PI/4-q*1.2;ctx[i?'lineTo':'moveTo'](s.from.x+Math.cos(a)*(r+18)*1.6,s.from.y+Math.sin(a)*(r+18)*1.6)}ctx.fillStyle='#0b0b10ee';ctx.fill('evenodd');ctx.restore();ctx.fillStyle=`rgba(255,255,255,${clamp(1-Math.abs(q-.45)*3.2,0,1)})`;ctx.fillRect(-10,-10,W+20,H+20)}
  if(s.phase==='fact'){const q=back(s.pt/.45),m=1-ez(s.pt/.45),z=Z[s.shot];ctx.fillStyle=`rgba(10,20,14,${clamp(s.pt*3,0,.62)})`;ctx.fillRect(-10,-10,W+20,H+20);
   if(!cardBg)cardBg=off(W,H,2,c=>{c.shadowColor='#0009';c.shadowBlur=36;c.shadowOffsetY=12;box(c,22,44,356,548,12,'#fffdf5')});
   ctx.save();ctx.translate(200+(s.from.x-200)*m,320+(s.from.y-320)*m);ctx.rotate((1-q)*-.35-.008);ctx.scale(Math.max(.05,q),Math.max(.05,q));ctx.translate(-200,-320);
   ctx.drawImage(cardBg,0,0,W,H);ctx.drawImage(photo(s.shot),38,60,324,237.6);if(s.pt<1.1){ctx.fillStyle=`rgba(46,36,26,${clamp(1-s.pt/1.1,0,1)})`;ctx.fillRect(38,60,324,237.6)}
   T(z.n[0].toUpperCase()+z.n.slice(1),200,330,34,INK,1);wrap(z.f,200,436,322,23,INK,1.3,500);ctx.restore();if(s.pt>.9)button('Do alba',200,552,280,clamp((s.pt-.9)*3,0,1))}
  if(s.phase==='fly'){const q=clamp(s.pt/.65,0,1),e=q*q*(3-2*q);polaroid(s.shot,200+152*e,300+285*e-Math.sin(q*Math.PI)*90,330*(1-e)+44*e,e*6.1)}}};
/* album na závěrečné obrazovce */
GAMES.deda.extra=card=>{const h=el('p','step','Tvoje album. Ťukni na fotku.'),g=el('div'),f=el('p','how');g.style.cssText='display:grid;grid-template-columns:repeat(3,1fr);gap:9px;margin:0 0 12px';f.style.cssText='grid-column:1/-1;margin:2px 0';f.setAttribute('aria-live','polite');const bs=[];
  LV.flat().forEach((id,i)=>{const b=el('button');b.style.cssText=`margin:0;padding:6px 6px 4px;min-height:0;border-radius:4px;background:#fffdf5;color:${INK};font:700 17px/1.4 ${SERIF};box-shadow:0 3px 8px #0006;transform:rotate(${[-1.5,1,-.6,1.4,-1,.7][i%6]}deg)`;
   const m=document.createElement('canvas');m.width=300;m.height=220;m.getContext('2d').drawImage(photo(id),0,0,300,220);m.style.cssText='position:static;width:100%;height:auto;display:block;pointer-events:none';b.append(m,Z[id].n);
   b.onclick=()=>{f.textContent=Z[id].f;bs[Math.floor(i/3)*3+2].after(f);beep(1500,.03,'square',.06)};bs.push(b);g.append(b)});
  card.append(h,g);const n=S.balls||0;if(n)card.append(el('p','',`Pes navíc přinesl ${n} ${n===1?'tenisák':n<5?'tenisáky':'tenisáků'}.`))};
})();
