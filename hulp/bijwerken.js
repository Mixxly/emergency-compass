'use strict';
// Werkt een map (USB-stick) bij. Eerst alles downloaden en controleren, dan pas schrijven. Er wordt nooit iets verwijderd.
const BASIS='https://raw.githubusercontent.com/Mixxly/noodkompas/main/',GOED=/^(?!.*\.\.)(?!\/)[\w. -]+(\/[\w. -]+)*\.(html|js|mjs|json|pdf|png|webp|svg|webmanifest|md|txt|py)$/;
const W=i=>H.talen[taal].u[i],zeg=t=>{$('melding').textContent=t};
const hex=async b=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');
const haal=async p=>{const r=await fetch(BASIS+p.split('/').map(encodeURIComponent).join('/'),{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok)throw Error(p);return r.arrayBuffer()};
async function plek(map,pad,maken){const d=pad.split('/'),n=d.pop();for(const x of d)map=await map.getDirectoryHandle(x,{create:maken});return map.getFileHandle(n,{create:maken})}
async function lokaal(map,pad){try{return await(await plek(map,pad,false)).getFile()}catch{return null}}
async function schrijf(map,pad,data){const w=await(await plek(map,pad,true)).createWritable();try{await w.write(data);await w.close()}catch(e){try{await w.abort()}catch{}throw e}}
async function werkBij(map){const s=await lokaal(map,'START.html');if(!s||!(await s.text()).includes('Noodkompas')){zeg(W(7));return}
 zeg('…');const ruw=await haal('versie.json'),v=JSON.parse(new TextDecoder().decode(ruw)),lijst=Object.entries(v.bestanden);if(!lijst.length||lijst.some(([p])=>!GOED.test(p)))throw Error('lijst');
 const nieuw=[];let i=0;for(const[p,[som,gr]]of lijst){const f=await lokaal(map,p);if(!f||f.size!==gr||await hex(await f.arrayBuffer())!==som)nieuw.push([p,som]);if(++i%20===0)zeg(Math.round(20*i/lijst.length)+'%')}
 if(!nieuw.length){zeg(W(8));return}
 const klaar=[];let n=0,stop=false;const rij=[...nieuw];await Promise.all(Array.from({length:6},async()=>{for(let x;!stop&&(x=rij.shift());){try{const b=await haal(x[0]);if(await hex(b)!==x[1])throw Error('controle '+x[0]);klaar.push([x[0],b])}catch(e){stop=true;throw e}if(!stop)zeg(20+Math.round(60*++n/nieuw.length)+'%')}}));
 // START.html als laatste: wordt schrijven onderbroken, dan blijft de melding staan en kun je het opnieuw doen.
 klaar.sort((a,b)=>/^START/.test(a[0])-/^START/.test(b[0]));n=0;for(const[p,b]of klaar){await schrijf(map,p,b);zeg(80+Math.round(20*++n/klaar.length)+'%')}
 await schrijf(map,'versie.json',ruw);zeg('✓ '+v.versie+' · '+W(9))}
$('start').addEventListener('click',async()=>{let map;try{map=await showDirectoryPicker({id:'noodkompas',mode:'readwrite'})}catch(e){if(e.name!=='AbortError')zeg(W(10));return}$('start').disabled=true;try{await werkBij(map)}catch{zeg(W(10))}$('start').disabled=false});
window.vernieuw=()=>{if(!window.showDirectoryPicker){$('start').hidden=true;zeg(W(5))}};
