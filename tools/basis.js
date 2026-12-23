'use strict';
// Gedeeld door de hulpmiddelen: taalkeuze en kleine helpers. H komt uit teksten.js.
const NAAM={nl:'Nederlands',en:'English',de:'Deutsch',fr:'Français',es:'Español',pl:'Polski',uk:'Українська',tr:'Türkçe'};
const deel=()=>location.hash.slice(1).split(',');
// Elke taal heeft eigen bestanden, zoals ARAMA.tr.html. De taal van het bestand telt; een link met #taal stuurt door naar het juiste bestand.
const taal=document.documentElement.lang,PAGINA=document.body.dataset.pagina,pad=(p,c=taal)=>H.paden[c][p];
// De 25 andere talen gebruiken het Engelse bestand met de taal in de link: MAP.html#it.
const VOL=!!NAAM[taal],link=(p,c=taal)=>pad(p,NAAM[c]?c:'en')+(NAAM[c]?'':'#'+c),TAALNAAM=c=>NAAM[c]||(H.kort[c]||[c])[0];
const doorsturen=nu=>{const c=deel()[0];if(!c||c===taal||!NAAM[c]&&!H.kort[c])return;const p=pad(PAGINA,NAAM[c]?c:'en');if(p!==pad(PAGINA))location.replace(p+location.hash);else if(nu!==true)location.reload()};doorsturen(true);
const $=id=>document.getElementById(id);
function maak(tag,eig={},...kind){const e=document.createElement(tag);for(const k in eig){if(k==='op')for(const n in eig.op)e.addEventListener(n,eig.op[n]);else if(k in e&&k!=='list')e[k]=eig[k];else e.setAttribute(k,eig[k])}e.append(...kind.filter(x=>x!=null));return e}
function start(){const r=deel();r[0]='';
 if(!VOL){for(const [a,l] of [['t','t'],['k','k'],['u','u'],['w','w']])for(const e of document.querySelectorAll('[data-'+a+']'))e.textContent=H.talen[taal][l][+e.dataset[a]];document.title=$('titel').textContent+' · '+H.talen[taal].n;const g=$('terug');g.href='LANGUAGES.html#'+taal;g.textContent='← '+H.talen[taal].n;for(const e of document.querySelectorAll('main [lang]'))e.removeAttribute('lang')}
 $('talen').replaceChildren(...(VOL?[]:[maak('b',{},TAALNAAM(taal))]),...Object.keys(NAAM).map(x=>x===taal?maak('b',{lang:x},NAAM[x]):maak('a',{lang:x,hreflang:x,href:pad(PAGINA,x)+(r.length>1?'#'+r.join(','):''),op:{click:()=>{try{localStorage.setItem('noodkompas-taal',x)}catch{}}}},NAAM[x])),maak('a',{href:'LANGUAGES.html'},'+ 25'));
 if(window.vernieuw)vernieuw()}
const T=i=>H.talen[taal].t[i],K=i=>H.talen[taal].k[i];
addEventListener('hashchange',()=>doorsturen());
// Zoekgegevens per land laden (werkt ook vanaf een USB-stick)
const ZOEK={};function ZD(l,d){ZOEK[l]=d}
const LAADT={},laad=l=>LAADT[l]||=new Promise((ok,nee)=>{const s=maak('script',{src:'places/'+l+'.js'});s.onload=()=>ok(ZOEK[l]);s.onerror=()=>{delete LAADT[l];s.remove();nee(Error(l))};document.head.append(s)});
function afstand(a,b,c,d){const r=Math.PI/180,x=(d-b)*r*Math.cos((a+c)*r/2),y=(c-a)*r;return[Math.hypot(x,y)*6371,'↑↗→↘↓↙←↖'[Math.round(Math.atan2(x,y)/(Math.PI/4)+8)%8]]}
