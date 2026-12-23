'use strict';
// Vertalen op het toestel zelf (Bergamot, de motor achter Firefox). Alles loopt via Engels; er gaat geen tekst naar buiten.
const MODEL={},GELADEN=new Set();let werker=null,nr=0;const wachtend=new Map();
const uitpak=async b64=>{const r=await fetch('data:application/octet-stream;base64,'+b64).catch(()=>null);const bytes=r?r.body:new Blob([Uint8Array.from(atob(b64),c=>c.charCodeAt(0))]).stream();return new Response(bytes.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()};
window.VERTAALMODEL=(k,d)=>{MODEL[k]=d};
const vraag=(name,...args)=>new Promise((ok,nee)=>{const id=++nr;wachtend.set(id,[ok,nee]);werker.postMessage({id,name,args})});
async function motor(){if(werker)return;const [w,s]=await Promise.all([MOTOR.werker,MOTOR.wasm].map(uitpak));
 werker=new Worker(URL.createObjectURL(new Blob([w],{type:'text/javascript'})));werker.onmessage=({data:{id,result,error}})=>{const p=wachtend.get(id);wachtend.delete(id);if(p)error?p[1](Error(error.message)):p[0](result)};werker.onerror=e=>{for(const p of wachtend.values())p[1](Error(e.message));wachtend.clear()};
 werker.postMessage({wasm:s});await vraag('initialize',{cacheSize:0})}
async function model(k){if(GELADEN.has(k))return;const d=MODEL[k];if(!d)throw Error('model');const [m,x,v]=await Promise.all([d.model,d.lex,d.vocab].map(uitpak)),[from,to]=k.split('-');await vraag('loadTranslationModel',{from,to},{model:m,shortlist:x,vocabs:[v]});GELADEN.add(k)}
const route=(van,naar)=>van==='en'?['en-'+naar]:naar==='en'?[van+'-en']:[van+'-en','en-'+naar];
async function vertaal(tekst,van,naar){const r=route(van,naar);
 if(werker&&new Set([...GELADEN,...r]).size>2){werker.terminate();werker=null;GELADEN.clear();wachtend.clear()}
 await motor();for(const k of r)await model(k);const u=await vraag('translate',{models:r.map(k=>({from:k.split('-')[0],to:k.split('-')[1]})),texts:[{text:tekst,html:false}]});return u[0].target.text}
// Gegevens: eerst de map 'translator' op de stick, dan wat eerder is opgeslagen, anders downloaden.
const MB=VMB,OPSLAG='noodkompas-vertaler',ZIPS='https://raw.githubusercontent.com/Mixxly/emergency-compass/downloads/',ww=i=>H.talen[taal].w[i];
const taalVan=k=>k.split('-').find(x=>x!=='en');
const script=u=>new Promise((ok,nee)=>{const s=maak('script',{src:u});s.onload=()=>{s.remove();ok()};s.onerror=()=>{s.remove();nee(Error(u))};document.head.append(s)});
const uitZip=async f=>{for(const[n,g]of await leesZip(f)){const m=/([a-z]{2}-[a-z]{2})\.js$/.exec(n);if(m){const t=await(await g()).text();VERTAALMODEL(m[1],JSON.parse(t.slice(t.indexOf(',')+1,t.lastIndexOf(')'))))}}};
const adres=l=>ZIPS+'emergency-compass-translator-'+l+'.zip';
async function zoekModel(k){if(MODEL[k])return true;if(location.protocol==='file:')try{await script('translator/'+k+'.js');return !!MODEL[k]}catch{}
 try{const r=await(await caches.open(OPSLAG)).match(adres(taalVan(k)));if(r){await uitZip(await r.blob());return !!MODEL[k]}}catch{}return false}
const ontbreekt=async()=>{const u=[];for(const k of route($('van').value,$('naar').value))if(!await zoekModel(k)&&!u.includes(taalVan(k)))u.push(taalVan(k));return u};
let mist=[];const zeg=(t,p)=>{$('melding').textContent=t;$('balk').hidden=p===undefined;$('balk').value=p||0};
async function kijk(){$('uit').hidden=true;for(const o of $('naar').options)o.disabled=o.value===$('van').value;if($('van').value===$('naar').value)$('naar').value=$('van').value==='en'?'nl':'en';zeg(ww(10));mist=await ontbreekt();$('haal').hidden=!mist.length;$('vertaal').disabled=!!mist.length;zeg(mist.length?ww(7).replace('{mb}',mist.reduce((a,l)=>a+MB[l],0)):'')}
$('haal').addEventListener('click',async()=>{$('haal').disabled=true;const tot=mist.reduce((a,l)=>a+MB[l],0);let voor=0;try{for(const l of mist){const b=await haalOp(adres(l),{stap:n=>{const p=Math.min(99,Math.round((voor+n/1e6)/tot*100));zeg(ww(10)+' '+p+'%',p)}});await uitZip(b);try{await(await caches.open(OPSLAG)).put(adres(l),new Response(b))}catch{}voor+=MB[l]}await kijk()}catch{zeg(ww(11))}$('haal').disabled=false});
$('vorm').addEventListener('submit',async e=>{e.preventDefault();const t=$('tekst').value.trim();if(!t||$('vertaal').disabled)return;$('vertaal').disabled=true;zeg(ww(10));try{const u=await vertaal(t,$('van').value,$('naar').value);$('resultaat').textContent=u;$('resultaat').lang=$('naar').value;$('resultaat').dir=$('grootzin').dir='auto';$('uit').hidden=false;zeg('')}catch{if(werker){werker.terminate();werker=null;GELADEN.clear()}zeg(ww(11))}$('vertaal').disabled=false});
$('wissel').addEventListener('click',()=>{const a=$('van').value;$('van').value=$('naar').value;$('naar').value=a;if(!$('uit').hidden)$('tekst').value=$('resultaat').textContent;kijk()});
$('toon').addEventListener('click',()=>{$('grootzin').textContent=$('resultaat').textContent;$('groot').showModal()});$('groot').addEventListener('click',()=>$('groot').close());
for(const i of['van','naar'])$(i).addEventListener('change',kijk);
window.vernieuw=()=>{for(const i of['van','naar'])$(i).replaceChildren(...Object.keys(VNAAM).map(x=>maak('option',{value:x},VNAAM[x])));$('van').value=VNAAM[taal]?taal:'nl';$('naar').value=taal==='en'?'nl':'en';kijk()};
