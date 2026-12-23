'use strict';
const LAND={NL:'Nederland',BE:'België / Belgique',DE:'Deutschland',LU:'Lëtzebuerg',FR:'France',ES:'España',PL:'Polska',DK:'Danmark',SE:'Sverige'};
const plat=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').replace(/ø/g,'o').replace(/ß/g,'ss').toLowerCase().replace(/^['’]s[- ]/,'').replace(/[-'’]/g,' ').trim();
let hier=null,soort=0;
$('land').replaceChildren(...Object.keys(LAND).map(k=>maak('option',{value:k},LAND[k])));
async function suggestie(){const q=plat($('plaats').value);$('melding').textContent='';if(q.length<2){$('keuze').replaceChildren();return}
 const l=$('land').value;if(!ZOEK[l])$('melding').textContent='…';let d;try{d=await laad(l)}catch{$('melding').textContent='✗ '+l;return}
 if(l!==$('land').value||q!==plat($('plaats').value))return;$('melding').textContent='';const steden=d.p.filter(p=>p[3]>=2),r=[];
 for(const p of d.p){const n=p[0].split('/').map(plat),i=n.some(x=>x===q)?3:n.some(x=>x.startsWith(q))?2:0;if(i)r.push([i*10+p[3],p])}
 r.sort((a,b)=>b[0]-a[0]||a[1][0].localeCompare(b[1][0]));
 $('keuze').replaceChildren(...r.slice(0,8).map(([,p])=>{let bij='';if(p[3]<2){let m=1e9;for(const s of steden){const a=afstand(p[1]/1e4,p[2]/1e4,s[1]/1e4,s[2]/1e4)[0];if(a<m&&s[0]!==p[0]){m=a;bij=' ('+s[0].split('/')[0]+')'}}}
  return maak('button',{type:'button',op:{click:()=>{hier=[p[1]/1e4,p[2]/1e4];$('plaats').value=p[0].split('/')[0];$('keuze').replaceChildren();toon()}}},p[0].split('/')[0]+bij)}));
 if(!r.length)$('melding').textContent=T(7)}
async function toon(){if(!hier)return;const l=$('land').value;let d;try{d=await laad(l)}catch{$('melding').textContent='✗ '+l;return}
 if(l!==$('land').value||!hier)return;
 const r0=d.i.filter(x=>x[0]===soort).map(x=>[...afstand(hier[0],hier[1],x[1]/1e4,x[2]/1e4),x]).sort((a,b)=>a[0]-b[0]);
 // Ziekenhuizen met spoedeisende hulp (binnen 60 km) eerst
 const sp=r0.filter(x=>x[2][6]&&x[0]<60).slice(0,6),r=[...sp,...r0.filter(x=>!sp.includes(x))].slice(0,20);
 $('uit').replaceChildren(...r.map(([km,pijl,x])=>{const la=x[1]/1e4,lo=x[2]/1e4;return maak('article',{},
  maak('h3',{},x[3]||[T(2),T(3),T(4)][soort]),maak('p',{},maak('b',{},(km<1?Math.round(km*100)*10+' m':km.toFixed(1)+' km')+' '+pijl),x[4]?' · '+x[4]:''),
  x[6]?maak('p',{className:'status'},'🚑 SEH / ER'):null,
  maak('p',{className:'tools'},x[5]?maak('a',{className:'button',href:'tel:'+x[5].replace(/[^\d+]/g,'')},'☎ '+x[5]):null,maak('a',{className:'button',href:'geo:'+la+','+lo+'?q='+la+','+lo},T(8)),l==='NL'?maak('a',{className:'button',href:pad('MAP')+'#'+taal+','+la+','+lo},K(6)):null))}))}
$('plaats').addEventListener('input',suggestie);
try{const l=localStorage.getItem('noodkompas-land');if(LAND[l])$('land').value=l}catch{}
$('land').addEventListener('change',()=>{hier=null;$('uit').replaceChildren();suggestie()});
document.querySelectorAll('[name=soort]').forEach(e=>e.addEventListener('change',()=>{soort=+e.value;toon()}));
$('gps').addEventListener('click',()=>{const nee=()=>{$('melding').textContent=T(9)};if(!navigator.geolocation)return nee();navigator.geolocation.getCurrentPosition(p=>{hier=[p.coords.latitude,p.coords.longitude];$('melding').textContent='';toon()},nee,{enableHighAccuracy:true,timeout:30000,maximumAge:60000})});
window.vernieuw=()=>{let n=null;try{n=new Intl.DisplayNames([taal],{type:'region'})}catch{}for(const o of $('land').options)o.textContent=n?n.of(o.value):LAND[o.value];$('plaats').placeholder=T(5);toon()};
