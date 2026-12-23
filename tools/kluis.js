'use strict';
// Formaat: "NOODKLUIS1" | salt 16 | iv 12 | AES-256-GCM( lengte kop (4, big endian) | kop JSON | bestanden )
// Sleutel: PBKDF2-SHA-256, 600.000 rondes. De eerste 38 bytes zijn als extra gegevens mee beveiligd.
const MERK=new TextEncoder().encode('NOODKLUIS1'),MAX=100*1024*1024;
async function sleutel(zin,salt,doel){const m=await crypto.subtle.importKey('raw',new TextEncoder().encode(zin.normalize('NFC')),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:600000},m,{name:'AES-GCM',length:256},false,[doel])}
async function sluit(zin,notitie,best){const inh=await Promise.all(best.map(f=>f.arrayBuffer())),kop=new TextEncoder().encode(JSON.stringify({notitie,bestanden:best.map((f,i)=>({naam:f.name,type:f.type,grootte:inh[i].byteLength}))}));
 const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),len=new Uint8Array(4);new DataView(len.buffer).setUint32(0,kop.length);
 const plat=new Uint8Array(await new Blob([len,kop,...inh]).arrayBuffer()),voor=new Uint8Array(await new Blob([MERK,salt,iv]).arrayBuffer());
 return new Blob([voor,await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:voor},await sleutel(zin,salt,'encrypt'),plat)],{type:'application/octet-stream'})}
async function open_(zin,file){const b=new Uint8Array(await file.arrayBuffer());if(b.length<58||MERK.some((x,i)=>b[i]!==x))throw Error('merk');const voor=b.slice(0,38);
 const p=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(26,38),additionalData:voor},await sleutel(zin,b.slice(10,26),'decrypt'),b.subarray(38))),n=new DataView(p.buffer).getUint32(0),kop=JSON.parse(new TextDecoder().decode(p.subarray(4,4+n)));let o=4+n;
 return{notitie:kop.notitie,bestanden:kop.bestanden.map(f=>{const d=p.slice(o,o+f.grootte);o+=f.grootte;return{naam:f.naam,data:d}})}}
const bewaar=(blob,naam)=>{const u=URL.createObjectURL(blob);maak('a',{href:u,download:naam}).click();setTimeout(()=>URL.revokeObjectURL(u),60000)};
$('nieuw').addEventListener('submit',async e=>{e.preventDefault();const m=$('m1'),z=$('w1').value,f=[...$('bestanden').files];m.textContent='';
 if(z.length<14||z!==$('w2').value){m.textContent=T(24);return}if(f.reduce((a,x)=>a+x.size,0)>MAX){m.textContent=T(26);return}
 const k=e.submitter||$('maak');k.disabled=true;m.textContent='…';try{bewaar(await sluit(z,$('notitie').value,f),'Noodkompas-'+new Date().toISOString().slice(0,10)+'.kluis');m.textContent=T(25);$('w1').value=$('w2').value=$('notitie').value='';$('bestanden').value=''}catch(x){m.textContent=String(x.message||x)}k.disabled=false});
$('openen').addEventListener('submit',async e=>{e.preventDefault();const m=$('m2'),f=$('kluis').files[0];$('inhoud').replaceChildren();if(!f)return;m.textContent='…';
 try{const r=await open_($('w3').value,f);m.textContent='';$('w3').value='';$('inhoud').replaceChildren(...(r.notitie?[maak('pre',{},r.notitie)]:[]),...r.bestanden.map(x=>maak('button',{type:'button',op:{click:()=>bewaar(new Blob([x.data],{type:'application/octet-stream'}),x.naam)}},'⬇ '+x.naam)))}catch{m.textContent=T(23)}});

if(!globalThis.crypto?.subtle)document.querySelector('main').append(maak('div',{className:'alert'},maak('p',{},H.talen[taal].w[84])));
