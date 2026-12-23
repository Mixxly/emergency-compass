'use strict';
// Zip lezen: alleen de inhoudsopgave in het geheugen, bestanden per stuk. Geeft Map(naam -> functie die een Blob geeft).
async function leesZip(f){const e=new DataView(await f.slice(Math.max(0,f.size-65557)).arrayBuffer());let i=e.byteLength-22;while(i>=0&&e.getUint32(i,true)!==0x06054b50)i--;if(i<0)throw Error('zip');
 const n=e.getUint16(i+10,true),len=e.getUint32(i+12,true),off=e.getUint32(i+16,true),b=await f.slice(off,off+len).arrayBuffer(),d=new DataView(b),td=new TextDecoder(),m=new Map();let p=0;
 for(let q=0;q<n;q++){if(d.getUint32(p,true)!==0x02014b50)throw Error('zip');const meth=d.getUint16(p+10,true),gr=d.getUint32(p+20,true),nl=d.getUint16(p+28,true),xl=d.getUint16(p+30,true),cl=d.getUint16(p+32,true),lo=d.getUint32(p+42,true),naam=td.decode(new Uint8Array(b,p+46,nl));
  if(meth===0||meth===8)m.set(naam,async soort=>{const h=new DataView(await f.slice(lo,lo+30).arrayBuffer()),s=lo+30+h.getUint16(26,true)+h.getUint16(28,true),deel=f.slice(s,s+gr,soort||'');return meth?new Response(deel.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob():deel});p+=46+nl+xl+cl}
 return m}
const tegelNaam=/(\d+\/\d+_\d+)\.webp$/;
// Downloaden met voortgang. Valt de verbinding weg, dan gaat hij verder waar hij was.
async function haalOp(url,{stap=()=>{},schrijf=null,signaal}={}){let n=0,tot=0,mis=0;const stukken=[];
 while(true){try{const r=await fetch(url,{headers:n?{Range:'bytes='+n+'-'}:{},signal:signaal,credentials:'omit',referrerPolicy:'no-referrer'});if(!r.ok||(n&&r.status!==206))throw Object.assign(Error('http '+r.status),{hard:r.status===404||n>0&&r.status===200});
  if(!n)tot=+r.headers.get('content-length')||0;const l=r.body.getReader();for(;;){const{done,value}=await l.read();if(done)break;if(schrijf)await schrijf(value).catch(e=>{throw Object.assign(e,{hard:true})});else stukken.push(value);n+=value.length;mis=0;stap(n,tot)}
  if(tot&&n<tot)throw Error('afgebroken');return schrijf?n:new Blob(stukken)}catch(e){if(e.name==='AbortError'||e.hard||++mis>6)throw e;await new Promise(ok=>setTimeout(ok,1500*mis))}}}
// Talen van de vertaler: grootte in MB en namen
const VMB={"nl":52,"de":51,"fr":52,"es":52,"pl":51,"uk":40,"tr":30,"it":53,"pt":52,"ro":30,"ru":39,"bg":51,"ar":51,"cs":51,"hu":42,"el":30,"sv":31},VNAAM=Object.assign({},NAAM,{"it":"Italiano","pt":"Português","ro":"Română","ru":"Русский","bg":"Български","ar":"العربية","cs":"Čeština","hu":"Magyar","el":"Ελληνικά","sv":"Svenska"});
