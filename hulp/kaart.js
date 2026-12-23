'use strict';
// Kleine kaartviewer voor tegels van 1024 px (Web Mercator), uit de map Kaarten/nl of rechtstreeks uit een zip.
const vlak=$('vlak'),tegels=new Map(),mis=new Set(),zips=[],MIN=5,MAXT=12,MAXZ=14.5;
let z=Math.log2(Math.min(vlak.clientWidth/.0125,vlak.clientHeight/.0135)/1024),cx=.5147,cy=.3297,pos=null,volg=false,ids=null,doel=null,zh=[];
const naarX=lo=>(lo+180)/360,naarY=la=>(1-Math.asinh(Math.tan(la*Math.PI/180))/Math.PI)/2;
const bereik=()=>1024*2**z;
async function bron(k){for(const b of zips){const f=b.get(k);if(f)return URL.createObjectURL(await f())}return BASIS.has(k)?'Kaarten/nl/'+k+'.webp':null}
const BASIS=new Set(TEGELS);
let raf=0;const teken=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;nu()})};
function nu(){const w=vlak.clientWidth,h=vlak.clientHeight,s=bereik(),L=Math.max(8,Math.min(MAXT,Math.round(z+(devicePixelRatio>1.5?.5:0)))),nodig=new Set();
 for(let l=8;l<=L;l++){const n=2**l,g=s/n,x0=Math.floor((cx*s-w/2)/g),x1=Math.floor((cx*s+w/2)/g),y0=Math.floor((cy*s-h/2)/g),y1=Math.floor((cy*s+h/2)/g);
  for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++){const k=l+'/'+x+'_'+y;if(mis.has(k)||(x1-x0)*(y1-y0)>120)continue;nodig.add(k);let t=tegels.get(k);
   if(!t){t=maak('img',{alt:'',draggable:false});t.style.zIndex=l;t.onerror=()=>{mis.add(k);tegels.delete(k);t.remove()};tegels.set(k,t);vlak.prepend(t);bron(k).catch(()=>null).then(u=>{if(!u)return t.onerror();t.src=u;if(u.startsWith('blob:'))t.onload=()=>URL.revokeObjectURL(u)})}
   t.style.width=t.style.height=Math.ceil(g)+1+'px';t.style.transform=`translate(${Math.round(x*g-cx*s+w/2)}px,${Math.round(y*g-cy*s+h/2)}px)`}}
 for(const[k,t]of tegels)if(!nodig.has(k)){t.remove();tegels.delete(k)}
 const zet=(e,x,y)=>{e.style.transform=`translate(${x*s-cx*s+w/2}px,${y*s-cy*s+h/2}px)`};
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
 if(ids===null)ids=navigator.geolocation.watchPosition(p=>{const eerst=!pos,c=p.coords;pos={x:naarX(c.longitude),y:naarY(c.latitude),m:c.accuracy,la:c.latitude};$('melding').textContent='± '+Math.round(c.accuracy)+' m · '+c.latitude.toFixed(5)+', '+c.longitude.toFixed(5);if(volg){cx=pos.x;cy=pos.y;if(eerst)z=Math.max(z,11.5)}teken()},()=>{navigator.geolocation.clearWatch(ids);ids=null;if(!pos)nee()},{enableHighAccuracy:true,timeout:60000,maximumAge:5000})});
// Zip zonder compressie lezen: alleen de inhoudsopgave in het geheugen, tegels per stuk uit het bestand.
async function leesZip(f){const e=new DataView(await f.slice(Math.max(0,f.size-65557)).arrayBuffer());let i=e.byteLength-22;while(i>=0&&e.getUint32(i,true)!==0x06054b50)i--;if(i<0)throw Error('zip');
 const n=e.getUint16(i+10,true),len=e.getUint32(i+12,true),off=e.getUint32(i+16,true),b=await f.slice(off,off+len).arrayBuffer(),d=new DataView(b),td=new TextDecoder(),m=new Map();let p=0;
 for(let q=0;q<n;q++){if(d.getUint32(p,true)!==0x02014b50)throw Error('zip');const meth=d.getUint16(p+10,true),gr=d.getUint32(p+20,true),nl=d.getUint16(p+28,true),xl=d.getUint16(p+30,true),cl=d.getUint16(p+32,true),lo=d.getUint32(p+42,true),naam=td.decode(new Uint8Array(b,p+46,nl)),k=/(\d+\/\d+_\d+)\.webp$/.exec(naam);
  if(k&&meth===0)m.set(k[1],async()=>{const h=new DataView(await f.slice(lo,lo+30).arrayBuffer()),s=lo+30+h.getUint16(26,true)+h.getUint16(28,true);return f.slice(s,s+gr,'image/webp')});p+=46+nl+xl+cl}
 if(!m.size)throw Error('leeg');return m}
const db=()=>new Promise((ok,nee)=>{const r=indexedDB.open('noodkompas-kaart',1);r.onupgradeneeded=()=>r.result.createObjectStore('zip');r.onsuccess=()=>ok(r.result);r.onerror=()=>nee(r.error)});
async function erbij(f){const m=await leesZip(f);zips.unshift(m);mis.clear();teken()}
$('zip').addEventListener('change',async e=>{for(const f of e.target.files){try{await erbij(f);$('melding').textContent='✓ '+f.name;try{const d=await db();await new Promise((ok,nee)=>{const t=d.transaction('zip','readwrite');t.objectStore('zip').put(f,f.name);t.oncomplete=ok;t.onerror=()=>nee(t.error);t.onabort=()=>nee(t.error)})}catch{}}catch{$('melding').textContent='✗ '+f.name}}});
(async()=>{try{const d=await db(),r=d.transaction('zip').objectStore('zip').getAll();r.onsuccess=()=>r.result.forEach(f=>erbij(f).catch(()=>{}))}catch{}})();
// Overzichtskaart bewaren voor offline gebruik (alleen via de website)
if(location.protocol==='https:'&&'caches'in window){$('bewaar').hidden=false;$('bewaar').onclick=async()=>{const k=$('bewaar');k.disabled=true;try{const c=await caches.open('noodkompas-kaart'),l=TEGELS;for(let i=0;i<l.length;i+=8){await Promise.all(l.slice(i,i+8).map(async t=>{const u='Kaarten/nl/'+t+'.webp';if(!await c.match(u))await c.add(u)}));$('melding').textContent=Math.round(100*Math.min(1,(i+8)/l.length))+'%'}$('melding').textContent='✓ '+K(9)}catch{$('melding').textContent='✗'}k.disabled=false}}
function naarDoel(){const[,la,lo]=deel().map(Number);if(la>50&&la<54&&lo>3&&lo<8){doel=[naarX(lo),naarY(la)];cx=doel[0];cy=doel[1];z=11.6}teken()}
addEventListener('hashchange',naarDoel);addEventListener('resize',teken);
laad('NL').then(d=>{zh=d.i.filter(x=>x[0]===0).map(x=>{const e=maak('div',{className:'zh knop'+(x[6]?'':' klein'),title:x[3],op:{click:()=>{$('melding').textContent=(x[6]?'🚑 SEH / ER · ':'🏥 ')+x[3]+(x[4]?' · '+x[4]:'')}}},'H');e.px=naarX(x[2]/1e4);e.py=naarY(x[1]/1e4);vlak.append(e);return e});teken()}).catch(()=>{});
window.vernieuw=()=>{};naarDoel();
