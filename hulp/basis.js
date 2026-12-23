'use strict';
// Gedeeld door de hulpmiddelen: taalkeuze en kleine helpers. H komt uit teksten.js.
const NAAM={nl:'Nederlands',en:'English',de:'Deutsch',fr:'Français',es:'Español',pl:'Polski',uk:'Українська',tr:'Türkçe'};
const deel=()=>location.hash.slice(1).split(',');
// Elke taal heeft eigen bestanden, zoals ARAMA.tr.html. De taal van het bestand telt; een link met #taal stuurt door naar het juiste bestand.
const taal=document.documentElement.lang,PAGINA=document.body.dataset.pagina,pad=(p,c=taal)=>H.paden[c][p];
const doorsturen=()=>{const c=deel()[0];if(NAAM[c]&&c!==taal)location.replace(pad(PAGINA,c)+location.hash)};doorsturen();
const $=id=>document.getElementById(id);
function maak(tag,eig={},...kind){const e=document.createElement(tag);for(const k in eig){if(k==='op')for(const n in eig.op)e.addEventListener(n,eig.op[n]);else if(k in e&&k!=='list')e[k]=eig[k];else e.setAttribute(k,eig[k])}e.append(...kind.filter(x=>x!=null));return e}
function start(){const r=deel();r[0]='';
 $('talen').replaceChildren(...Object.keys(NAAM).map(x=>x===taal?maak('b',{lang:x},NAAM[x]):maak('a',{lang:x,hreflang:x,href:pad(PAGINA,x)+(r.length>1?'#'+r.join(','):''),op:{click:()=>{try{localStorage.setItem('noodkompas-taal',x)}catch{}}}},NAAM[x])));
 if(window.vernieuw)vernieuw()}
const T=i=>H.talen[taal].t[i],K=i=>H.talen[taal].k[i];
addEventListener('hashchange',doorsturen);
// Zoekgegevens per land laden (werkt ook vanaf een USB-stick)
const ZOEK={};function ZD(l,d){ZOEK[l]=d}
const LAADT={},laad=l=>LAADT[l]||=new Promise((ok,nee)=>{const s=maak('script',{src:'zoekdata/'+l+'.js'});s.onload=()=>ok(ZOEK[l]);s.onerror=()=>{delete LAADT[l];s.remove();nee(Error(l))};document.head.append(s)});
function afstand(a,b,c,d){const r=Math.PI/180,x=(d-b)*r*Math.cos((a+c)*r/2),y=(c-a)*r;return[Math.hypot(x,y)*6371,'↑↗→↘↓↙←↖'[Math.round(Math.atan2(x,y)/(Math.PI/4)+8)%8]]}
