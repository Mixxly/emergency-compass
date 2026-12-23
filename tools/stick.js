'use strict';
// Kern van het bijwerken. Eerst alles downloaden en controleren, dan pas schrijven. Alleen de oude paginanamen van Noodkompas zelf (tot 1.7.1) worden opgeruimd.
const Stick=(()=>{
const BASIS='https://raw.githubusercontent.com/Mixxly/emergency-compass/main/',GOED=/^(?!.*\.\.)(?!\/)[\w. -]+(\/[\w. -]+)*\.(html|js|mjs|json|pdf|png|webp|svg|webmanifest|md|txt|py)$/;
const num=v=>/^\d+\.\d+\.\d+$/.test(v)?v.split('.').reduce((a,x)=>a*1000+ +x,0):0;
const hex=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');
const haal=async p=>{const r=await fetch(BASIS+p.split('/').map(encodeURIComponent).join('/'),{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok)throw Error(p);return r.arrayBuffer()};
async function plek(map,pad,maken){const d=pad.split('/'),n=d.pop();for(const x of d)map=await map.getDirectoryHandle(x,{create:maken});return map.getFileHandle(n,{create:maken})}
async function lokaal(map,pad){try{return await(await plek(map,pad,false)).getFile()}catch{return null}}
async function schrijf(map,pad,data){const w=await(await plek(map,pad,true)).createWritable();try{await w.write(data);await w.close()}catch(e){try{await w.abort()}catch{}throw e}}
// Versie op de stick: null = stick niet aanwezig of geen Noodkompas-map, '0.0.0' = heel oude versie
async function versieOp(map){const s=await lokaal(map,'START.html');if(!s)return null;let t;try{t=await s.text()}catch{return null}return t.includes('Noodkompas')?(/VERSIE='([\d.]+)'/.exec(t)||[])[1]||'0.0.0':null}
const db=()=>new Promise((ok,nee)=>{const r=indexedDB.open('noodkompas-stick',1);r.onupgradeneeded=()=>r.result.createObjectStore('map');r.onsuccess=()=>ok(r.result);r.onerror=()=>nee(r.error)});
const onthoud=async h=>{const d=await db();await new Promise((ok,nee)=>{const t=d.transaction('map','readwrite');t.objectStore('map').put(h,'stick');t.oncomplete=ok;t.onerror=t.onabort=()=>nee(t.error)});d.close()};
const bekend=async()=>{try{const d=await db();return await new Promise(ok=>{const r=d.transaction('map').objectStore('map').get('stick');r.onsuccess=()=>{d.close();ok(r.result||null)};r.onerror=()=>{d.close();ok(null)}})}catch{return null}};
const OUD=["KAART.html", "ZOEK.html", "KLUIS.html", "ZINNEN.html", "BIBLIOTHEEK.html", "BIJWERKEN.html", "TALEN.html"];
async function ruimOp(map,lijst){if(lijst.some(([p])=>OUD.includes(p)))return;for(const p of OUD)try{const f=await lokaal(map,p);if(f&&/noodkompas/i.test(await f.text()))await map.removeEntry(p)}catch{}}
// Alleen bestanden uit onze vorige lijst die niet meer bestaan en die niet door de gebruiker zijn veranderd.
async function weg(map,oud,lijst){const blijft=new Set(lijst.map(x=>x[0]));const mappen=new Set();for(const[p,som]of Object.entries(oud))if(!blijft.has(p)&&GOED.test(p))try{const f=await lokaal(map,p);if(!f||await hex(await f.arrayBuffer())!==som)continue;let m=map;const d=p.split('/'),n=d.pop();for(const x of d)m=await m.getDirectoryHandle(x);await m.removeEntry(n);for(let i=d.length;i;i--)mappen.add(d.slice(0,i).join('/'))}catch{}
 // Lege mappen; een map waar nog iets in staat blijft staan.
 for(const p of[...mappen].sort((a,b)=>b.length-a.length))try{let m=map;const d=p.split('/'),n=d.pop();for(const x of d)m=await m.getDirectoryHandle(x);await m.removeEntry(n)}catch{}}
async function lees(){const ruw=await haal('versie.json'),v=JSON.parse(new TextDecoder().decode(ruw)),lijst=Object.entries(v.bestanden);if(!num(v.versie)||!lijst.length||lijst.some(([p])=>!GOED.test(p)))throw Error('lijst');return{ruw,lijst,versie:v.versie}}
let bezig=false;
// Geeft 'map' (verkeerde map), 'gelijk' of de nieuwe versie terug
async function werkBij(map,stap=()=>{}){if(bezig)throw Error('bezig');bezig=true;try{const op=await versieOp(map);if(op===null)return'map';const v=await lees();if(num(op)>num(v.versie))return'gelijk';
 const nieuw=[];let i=0;for(const[p,[som,gr]]of v.lijst){const f=await lokaal(map,p);if(!f||f.size!==gr||await hex(await f.arrayBuffer())!==som)nieuw.push([p,som]);if(++i%20===0)stap(Math.round(20*i/v.lijst.length))}
 if(!nieuw.length)return'gelijk';
 const klaar=[];let n=0,stop=false;const rij=[...nieuw];await Promise.all(Array.from({length:6},async()=>{for(let x;!stop&&(x=rij.shift());){try{const b=await haal(x[0]);if(await hex(b)!==x[1])throw Error('controle '+x[0]);klaar.push([x[0],b])}catch(e){stop=true;throw e}if(!stop)stap(20+Math.round(60*++n/nieuw.length))}}));
 // START-bestanden als laatste: wordt schrijven onderbroken, dan ziet de volgende controle nog de oude versie en gaat het verder.
 klaar.sort((a,b)=>/^START/.test(a[0])-/^START/.test(b[0]));n=0;for(const[p,b]of klaar){await schrijf(map,p,b);stap(80+Math.round(20*++n/klaar.length))}
 let oud={};try{for(const[p,[som]]of Object.entries(JSON.parse(await(await lokaal(map,'versie.json')).text()).bestanden))oud[p]=som}catch{}
 try{Object.assign(oud,JSON.parse(await(await lokaal(map,'tools/old-files.json')).text()))}catch{}
 await schrijf(map,'versie.json',v.ruw);await ruimOp(map,v.lijst);await weg(map,oud,v.lijst);return v.versie}finally{bezig=false}}
// Houdt de stick in de gaten zolang de pagina open is. Vraagt nooit zelf om toestemming.
function waak(meld,tussen=15000){let was=false,laatst=0,klok;const kijk=async()=>{try{const map=await bekend();if(!map||!navigator.onLine||bezig||await map.queryPermission({mode:'readwrite'})!=='granted')return;const op=await versieOp(map);if(op===null){was=false;return}
 if(was&&Date.now()-laatst<3600000)return;const v=await lees();if(num(v.versie)>num(op)){meld('bezig');const r=await werkBij(map,p=>meld('stap',p));meld('klaar',r)}was=true;laatst=Date.now()}catch{was=false;meld('fout')}};
 const rond=async()=>{await kijk();klok=setTimeout(rond,tussen)};rond();return()=>clearTimeout(klok)}
return{werkBij,waak,onthoud,bekend,versieOp,num}})();
