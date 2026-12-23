'use strict';
// Grote bestanden rechtstreeks naar de USB-stick. Boeken komen van de Kiwix-spiegel die dat toestaat, kaarten en vertaler uit onze eigen opslag.
const w=i=>H.talen[taal].w[i],BOEK='https://mirror.download.kiwix.org/zim/',EIGEN='https://raw.githubusercontent.com/Mixxly/emergency-compass/downloads/';
const mb=s=>{const m=/([\d.]+)([KMG])/.exec(s);return+m[1]*{K:.001,M:1,G:1024}[m[2]]},gr=n=>n>=1000?(n/1024).toFixed(1)+' GB':Math.round(n)+' MB',NM=c=>NAAM[c]||(H.kort[c]||[c])[0];
const B=H.boeken,mijn=x=>x[0]===taal||x[0]==='en',boek=(x,naam)=>({naam,mb:mb(x[2]),url:BOEK+x[1],pad:'books/'+x[1].split('/').pop()});
const boek2=(x,n)=>Object.assign(boek(x,n),{best:x[0]===taal||x[0]==='en'&&!B.med.some(y=>y[0]===taal)&&B.med.includes(x)||x[0]==='en'&&B.prak.includes(x)&&mb(x[2])<300});
const vol=l=>[...l].sort((a,b)=>(b[0]===taal)-(a[0]===taal)||(b[0]==='en')-(a[0]==='en'));
const landnu=(()=>{try{return localStorage.getItem('noodkompas-land')}catch{}})(),osm=(naam,mb,r)=>({naam,mb:mb*1.4,r});
const ISO={"Albania":"AL","Andorra":"AD","Bosnia and Herzegovina":"BA","Bulgaria":"BG","Croatia":"HR","Cyprus":"CY","Czech Republic":"CZ","Denmark":"DK","Estonia":"EE","Finland":"FI","Greece":"GR","Hungary":"HU","Iceland":"IS","Ireland":"IE","Italy":"IT","Kosovo":"XK","Latvia":"LV","Liechtenstein":"LI","Lithuania":"LT","Luxembourg":"LU","Malta":"MT","Moldova":"MD","Monaco":"MC","Montenegro":"ME","North Macedonia":"MK","Norway":"NO","Portugal":"PT","Romania":"RO","San Marino":"SM","Serbia":"RS","Slovakia":"SK","Slovenia":"SI","Sweden":"SE"},GN=g=>{if(g.n[taal])return g.n[taal];try{const c=g.c||ISO[g.n.en];if(c)return new Intl.DisplayNames([taal],{type:'region'}).of(c)}catch{}return g.n.en};
const GROEP=[[w(39),[...GEBIED].sort((a,b)=>(b.c&&b.c===landnu)-(a.c&&a.c===landnu)||GN(a).localeCompare(GN(b),taal)).map(g=>g.d.length?{naam:GN(g),onder:g.d.map(d=>osm(d[0],d[1],d[2]))}:Object.assign(osm(GN(g),g.mb,g.r),{land:g.c}))],
 [w(72),[{naam:'Emergency Compass · Kiwix (ZIM)',mb:41,url:EIGEN+'emergency-compass.zim',pad:'emergency-compass.zim',altijd:true}]],
 [w(20),KAARTEN.map(k=>({naam:k.eu?w(32):k.naam,mb:k.mb,url:EIGEN+k.bestand,kaart:true,eu:k.eu}))],
 [w(0),Object.keys(VMB).map(l=>({naam:VNAAM[l]+' ↔ '+NAAM.en,taal:l,mb:VMB[l],url:EIGEN+'emergency-compass-translator-'+l+'.zip',vertaler:true}))],
 [w(21)+' · '+T(35),vol(B.med).map(x=>boek2(x,'Wikipedia '+T(35)+' · '+NM(x[0])))],[T(36),B.prak.filter(mijn).map(x=>boek2(x,(H.talen[taal].b[x[3]]||x[3])+' · '+NM(x[0])))],['Wikipedia',vol(B.wiki).map(x=>boek(x,NM(x[0])))],['Wikivoyage',vol(B.reis).map(x=>boek(x,NM(x[0])))]];
const alles=[];let map=null,stop=null;const zeg=(t,p)=>{$('melding').textContent=t;$('balk').hidden=p===undefined;$('balk').value=p||0};
const keus=()=>alles.filter(x=>x.vak.checked);const tel=()=>{$('totaal').textContent=w(33)+': '+gr(keus().reduce((a,x)=>a+x.mb,0));$('start').disabled=!map||!keus().length||!!stop};
async function plek(m,pad){const d=pad.split('/'),n=d.pop();for(const x of d)m=await m.getDirectoryHandle(x,{create:true});return m.getFileHandle(n,{create:true})}
async function schrijf(pad,blob){const s=await(await plek(map,pad)).createWritable();try{await s.write(blob);await s.close()}catch(e){try{await s.abort()}catch{}throw e}}
async function lees(pad){try{let m=map;const d=pad.split('/'),n=d.pop();for(const x of d)m=await m.getDirectoryHandle(x);return await(await m.getFileHandle(n)).getFile()}catch{return null}}
// Straten: blokken die al op de stick staan worden overgeslagen, dus na stoppen gaat hij verder waar hij was.
async function straten(x,stap){const n=new Set();for(let i=0;i<x.r.length;i+=3)for(let q=0;q<x.r[i+2];q++){const X=x.r[i+1]+q,Y=x.r[i];n.add('8/'+(X>>3)+'/'+(Y>>3));n.add('11/'+X+'/'+Y)}
 const oud=await lees('maps/osm/list.js');let al=new Set();try{const t=await oud.text();al=new Set(JSON.parse(t.slice(t.indexOf('['),t.lastIndexOf(']')+1)))}catch{}
 const rij=[...n].filter(k=>!al.has(k)),tot=n.size;let klaar=tot-rij.length,fout=null,sinds=0;const lijst=()=>schrijf('maps/osm/list.js','OSMLIJST('+JSON.stringify([...al])+');\n');
 let slot=Promise.resolve();await Promise.all(Array.from({length:6},async()=>{for(let k;!fout&&(k=rij.shift());)try{const b=await Osm.haalBlok(k,stop.signal);await schrijf('maps/osm/'+k.replaceAll('/','_')+'.js',await Osm.alsScript(k,b));al.add(k);stap(++klaar/tot*x.mb*1048576);if(++sinds%100===0)await(slot=slot.then(lijst))}catch(e){fout=e}}));await slot;await lijst();if(fout)throw fout}
async function doe(x,stap){if(x.r)return straten(x,stap);const o={stap,signaal:stop.signal};
 if(x.pad){const nu=await lees(x.pad);if(!x.altijd&&nu&&nu.size>x.mb*1048576*.93)return;const s=await(await plek(map,x.pad)).createWritable();try{await haalOp(x.url,{...o,schrijf:b=>s.write(b)});await s.close()}catch(e){try{await s.abort()}catch{}throw e}return}
 const inhoud=[...await leesZip(await haalOp(x.url,o))];
 if(x.vertaler){for(const[n,g]of inhoud)if(/^translator\/[\w.-]+$/.test(n))await schrijf(n,await g());return}
 // Tegels los op de stick zetten, zodat de kaart ze zonder iets te kiezen vindt.
 const nieuw=[];for(const[n,g]of inhoud){const m=tegelNaam.exec(n);if(!m)continue;stop.signal.throwIfAborted();await schrijf((+m[1].split('/')[0]<8?'maps/eu/':'maps/nl/')+m[1]+'.webp',await g());nieuw.push(m[1])}
 const oud=await lees('maps/extra.js'),t=oud?await oud.text():'';let al=[];try{al=JSON.parse(t.slice(t.indexOf('['),t.lastIndexOf(']')+1))}catch{}await schrijf('maps/extra.js','EXTRA('+JSON.stringify([...new Set([...al,...nieuw])])+');\n')}
$('kies').addEventListener('click',async()=>{let m;try{m=await showDirectoryPicker({id:'noodkompas',mode:'readwrite'})}catch{return}map=m;if(!await lees('START.html')){map=null;zeg(H.talen[taal].u[7])}else zeg('✓ '+m.name);tel()});
$('start').addEventListener('click',async()=>{const l=keus(),tot=l.reduce((a,x)=>a+x.mb,0);let voor=0;stop=new AbortController();$('stop').hidden=false;tel();try{for(const x of l){await doe(x,n=>{const p=Math.min(99,Math.floor((voor+n/1048576)/tot*100));zeg(x.naam+' · '+gr(n/1048576)+' · '+p+'%',p)});voor+=x.mb;x.vak.checked=false;x.vak.parentElement.append(' ✓')}zeg('✓ '+w(18))}catch(e){zeg(e.name==='AbortError'?'':w(11))}stop=null;$('stop').hidden=true;tel()});
$('stop').addEventListener('click',()=>stop?.abort());addEventListener('beforeunload',e=>{if(stop)e.preventDefault()});
window.vernieuw=()=>{$('lijst').replaceChildren(...GROEP.map(([t,l],i)=>maak('details',{className:'panel',open:i===0},maak('summary',{},t),...l.map(function rij(x){if(x.onder)return maak('details',{},maak('summary',{},x.naam),...x.onder.map(rij));x.vak=maak('input',{type:'checkbox',op:{change:tel}});alles.push(x);return maak('label',{className:'kies'},x.vak,x.naam+' · '+gr(x.mb))}))));if(!window.showDirectoryPicker){$('kies').hidden=$('start').hidden=true;zeg(w(16))}tel()};

$('pakket').addEventListener('click',()=>{for(const x of alles)x.vak.checked=!!(x.best||x.eu||x.land&&x.land===landnu||x.taal&&(x.taal===taal||taal==='en'&&['fr','de','es'].includes(x.taal))||x.altijd);tel()});
