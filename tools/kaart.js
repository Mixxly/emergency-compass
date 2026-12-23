'use strict';
// Kleine kaartviewer voor tegels van 1024 px (Web Mercator), uit de map maps/nl of rechtstreeks uit een zip.
const vlak=$('vlak'),tegels=new Map(),mis=new Set(),zips=[],MIN=2.6,MAXT=14,MAXZ=16.5;
let z=Math.log2(Math.min(vlak.clientWidth/.0125,vlak.clientHeight/.0135)/1024),cx=.5147,cy=.3297,pos=null,volg=false,ids=null,doel=null,zh=[];
const naarX=lo=>(lo+180)/360,naarY=la=>(1-Math.asinh(Math.tan(la*Math.PI/180))/Math.PI)/2;
const bereik=()=>1024*2**z;
const raster=k=>zips.some(b=>b.has(k))||BASIS.has(k);
async function bron(k){for(const b of zips){const f=b.get(k);if(f)return URL.createObjectURL(await f())}return BASIS.has(k)?(+k.split('/')[0]<8?'maps/eu/':'maps/nl/')+k+'.webp':null}
window.EXTRA=l=>{for(const k of l)BASIS.add(k);opnieuw()}; // losse tegels die 'Stick vullen' op de stick heeft gezet
const BASIS=new Set(TEGELS);
const opnieuw=()=>{mis.clear();for(const t of tegels.values())t.remove();tegels.clear();teken()};Osm.nieuw=()=>opnieuw();
let raf=0;const teken=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;nu()})};
function nu(){const w=vlak.clientWidth,h=vlak.clientHeight,s=bereik(),L=Math.max(3,Math.min(MAXT,Math.round(z+(devicePixelRatio>1.5?.5:0)))),nodig=new Set();
 for(let l=3;l<=Math.max(L,z>4.2?8:0);l++){if(l>L&&l!==8)continue;const n=2**l,g=s/n,x0=Math.floor((cx*s-w/2)/g),x1=Math.floor((cx*s+w/2)/g),y0=Math.floor((cy*s-h/2)/g),y1=Math.floor((cy*s+h/2)/g);
  for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++){const k=l+'/'+x+'_'+y,plat=raster(k);if(!plat&&(l<8||![L,L-1,10].includes(l)||!Osm.heeft(k))||mis.has(k)||(x1-x0)*(y1-y0)>120)continue;nodig.add(k);let t=tegels.get(k);
   if(!t){t=plat?maak('img',{alt:'',draggable:false}):maak('canvas',{width:1,height:1});t.style.zIndex=l;t.onerror=()=>{mis.add(k);tegels.delete(k);t.remove()};tegels.set(k,t);vlak.prepend(t);if(!plat)Osm.teken(t,k).catch(()=>t.onerror());else bron(k).catch(()=>null).then(u=>{if(!u)return t.onerror();t.src=u;if(u.startsWith('blob:'))t.onload=()=>URL.revokeObjectURL(u)})}
   t.style.width=t.style.height=Math.ceil(g)+1+'px';t.style.transform=`translate(${Math.round(x*g-cx*s+w/2)}px,${Math.round(y*g-cy*s+h/2)}px)`}}
 for(const[k,t]of tegels)if(!nodig.has(k)){t.remove();tegels.delete(k)}
 const zet=(e,x,y)=>{e.style.transform=`translate(${x*s-cx*s+w/2}px,${y*s-cy*s+h/2}px)`};
 window.naTeken?.(w,h,s);
 $('hier').hidden=!pos;if(pos){zet($('hier'),pos.x,pos.y);const r=pos.m/(40075017*Math.cos(pos.la*Math.PI/180))*s;$('ring').style.width=$('ring').style.height=2*Math.min(r,3000)+'px'}
 $('doel').hidden=!doel;if(doel)zet($('doel'),doel[0],doel[1]);
 for(const e of zh){e.hidden=z<9.5;if(z>=9.5)zet(e,e.px,e.py)}
 const m=[.05,.1,.25,.5,1,2,5,10,20,50,100].find(k=>k*1000/(40075017*Math.cos(Math.atan(Math.sinh(Math.PI*(1-2*cy)))))*s>60)||100;$('schaal').style.width=m*1000/(40075017*Math.cos(Math.atan(Math.sinh(Math.PI*(1-2*cy)))))*s+'px';$('schaal').textContent=m<1?m*1000+' m':m+' km'}
function zoom(nz,px=vlak.clientWidth/2,py=vlak.clientHeight/2){nz=Math.max(MIN,Math.min(MAXZ,nz));const w=vlak.clientWidth/2,h=vlak.clientHeight/2,a=bereik(),x=cx+(px-w)/a,y=cy+(py-h)/a;z=nz;const b=bereik();cx=x-(px-w)/b;cy=y-(py-h)/b;teken()}
const pt=new Map();
vlak.addEventListener('pointerdown',e=>{if(e.target.closest('.knop'))return;vlak.setPointerCapture(e.pointerId);pt.set(e.pointerId,[e.clientX,e.clientY])});
vlak.addEventListener('pointermove',e=>{const o=pt.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY],r=vlak.getBoundingClientRect();
 if(pt.size===2){const a=[...pt.entries()].find(([k])=>k!==e.pointerId)[1],d0=Math.hypot(o[0]-a[0],o[1]-a[1]),d1=Math.hypot(n[0]-a[0],n[1]-a[1]);if(d0>5&&d1>5)zoom(z+Math.log2(d1/d0),(n[0]+a[0])/2-r.left,(n[1]+a[1])/2-r.top)}
 const s=bereik()*pt.size;cx-=(n[0]-o[0])/s;cy-=(n[1]-o[1])/s;pt.set(e.pointerId,n);volg=false;teken()});
for(const t of['pointerup','pointercancel'])vlak.addEventListener(t,e=>pt.delete(e.pointerId));
vlak.addEventListener('wheel',e=>{e.preventDefault();const r=vlak.getBoundingClientRect();zoom(z-e.deltaY*(e.deltaMode?.05:.002),e.clientX-r.left,e.clientY-r.top)},{passive:false});
vlak.addEventListener('keydown',e=>{const d=80/bereik();if(e.key==='+'||e.key==='=')zoom(z+.5);else if(e.key==='-')zoom(z-.5);else if(e.key==='ArrowLeft')cx-=d;else if(e.key==='ArrowRight')cx+=d;else if(e.key==='ArrowUp')cy-=d;else if(e.key==='ArrowDown')cy+=d;else return;e.preventDefault();teken()});
$('plus').onclick=()=>zoom(z+.7);$('min').onclick=()=>zoom(z-.7);
$('gps').addEventListener('click',()=>{const nee=()=>{$('melding').textContent=T(9)};if(!navigator.geolocation)return nee();volg=true;$('melding').textContent='…';if(pos){cx=pos.x;cy=pos.y;teken()}
 if(ids===null)ids=navigator.geolocation.watchPosition(p=>{const eerst=!pos,c=p.coords;pos={x:naarX(c.longitude),y:naarY(c.latitude),m:c.accuracy,la:c.latitude};$('melding').textContent='± '+Math.round(c.accuracy)+' m · '+c.latitude.toFixed(5)+', '+c.longitude.toFixed(5);if(volg){cx=pos.x;cy=pos.y;if(eerst)z=Math.max(z,11.5)}teken();window.opPos?.()},()=>{navigator.geolocation.clearWatch(ids);ids=null;if(!pos)nee()},{enableHighAccuracy:true,timeout:60000,maximumAge:5000})});
const db=()=>new Promise((ok,nee)=>{const r=indexedDB.open('noodkompas-kaart',1);r.onupgradeneeded=()=>r.result.createObjectStore('zip');r.onsuccess=()=>ok(r.result);r.onerror=()=>nee(r.error)});
async function erbij(f){const m=new Map();for(const[n,g]of await leesZip(f)){const x=tegelNaam.exec(n);if(x)m.set(x[1],()=>g('image/webp'))}if(!m.size)throw Error('leeg');zips.unshift(m);opnieuw();teken()}
$('zip').addEventListener('change',async e=>{for(const f of e.target.files){try{await erbij(f);$('melding').textContent='✓ '+f.name;try{const d=await db();await new Promise((ok,nee)=>{const t=d.transaction('zip','readwrite');t.objectStore('zip').put(f,f.name);t.oncomplete=ok;t.onerror=()=>nee(t.error);t.onabort=()=>nee(t.error)})}catch{}}catch{$('melding').textContent='✗ '+f.name}}});
(async()=>{try{const d=await db(),r=d.transaction('zip').objectStore('zip').getAll();r.onsuccess=()=>r.result.forEach(f=>erbij(f).catch(()=>{}))}catch{}})();
// Overzichtskaart bewaren voor offline gebruik (alleen via de website)
if(location.protocol==='https:'&&'caches'in window){$('bewaar').hidden=false;$('bewaar').onclick=async()=>{const k=$('bewaar');k.disabled=true;try{const c=await caches.open('noodkompas-kaart'),l=TEGELS;for(let i=0;i<l.length;i+=8){await Promise.all(l.slice(i,i+8).map(async t=>{const u=(+t.split('/')[0]<8?'maps/eu/':'maps/nl/')+t+'.webp';if(!await c.match(u))await c.add(u)}));$('melding').textContent=Math.round(100*Math.min(1,(i+8)/l.length))+'%'}$('melding').textContent='✓ '+K(9)}catch{$('melding').textContent='✗'}k.disabled=false}}
// Buiten Nederland: begin bij het gekozen land
const MIDDEN={TR:[39,35,5.6],DE:[51.2,10.4,5.9],BE:[50.6,4.6,7.5],FR:[46.6,2.5,5.7],ES:[40,-3.7,5.7],PL:[52.1,19.3,6],UA:[48.9,31.5,5.5],GB:[54.3,-2.8,5.5],AT:[47.6,13.6,6.8],CH:[46.8,8.2,7.3]};
try{const m=MIDDEN[localStorage.getItem('noodkompas-land')];if(m&&deel().length<2){cx=naarX(m[1]);cy=naarY(m[0]);z=m[2]}}catch{}
if(location.protocol==='file:')document.head.append(maak('script',{src:'maps/extra.js'}));
// Straten van OpenStreetMap: pas na een tik, want dan gaat er een verzoek naar internet
const wt=i=>H.talen[taal].w[i],aan=()=>{Osm.online=$('straten').checked;try{localStorage.setItem('noodkompas-straten',Osm.online?'1':'')}catch{}opnieuw()};
try{$('straten').checked=!!localStorage.getItem('noodkompas-straten')}catch{}Osm.online=$('straten').checked;$('straten').addEventListener('change',aan);
$('gebied').addEventListener('click',async()=>{const s=bereik(),w=vlak.clientWidth/2/s,h=vlak.clientHeight/2/s,b=[];for(const q of[8,11]){const n=2**q;for(let x=Math.floor((cx-w)*n);x<=(cx+w)*n;x++)for(let y=Math.floor((cy-h)*n);y<=(cy+h)*n;y++)b.push(q+'/'+x+'/'+y)}
 if(b.length>90){$('melding').textContent=wt(38);return}$('gebied').disabled=true;let n=0;try{navigator.storage?.persist?.();const rij=[...b];await Promise.all([1,2,3,4].map(async()=>{for(let k;k=rij.shift();){await Osm.bewaar(k);$('melding').textContent=Math.round(++n/b.length*100)+'%'}}));$('melding').textContent='✓ '+K(9)}catch{$('melding').textContent=wt(11)}$('gebied').disabled=false;opnieuw()});Osm.start();
function naarDoel(){const[,la,lo]=deel().map(Number);if(la>33&&la<72&&lo>-25&&lo<46){doel=[naarX(lo),naarY(la)];cx=doel[0];cy=doel[1];z=11.6}teken()}
addEventListener('hashchange',naarDoel);addEventListener('resize',teken);
laad('NL').then(d=>{zh=d.i.filter(x=>x[0]===0).map(x=>{const e=maak('div',{className:'zh knop'+(x[6]?'':' klein'),title:x[3],op:{click:()=>{$('melding').textContent=(x[6]?'🚑 SEH / ER · ':'🏥 ')+x[3]+(x[4]?' · '+x[4]:'')}}},'H');e.px=naarX(x[2]/1e4);e.py=naarY(x[1]/1e4);vlak.append(e);return e});teken()}).catch(()=>{});
window.vernieuw=()=>{};naarDoel();
