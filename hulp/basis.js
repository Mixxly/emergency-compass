'use strict';
// Gedeeld door de hulpmiddelen: taalkeuze en kleine helpers. H komt uit teksten.js.
const NAAM={nl:'Nederlands',en:'English',de:'Deutsch',fr:'Français',es:'Español',pl:'Polski',uk:'Українська',tr:'Türkçe'};
const deel=()=>location.hash.slice(1).split(',');
let taal=NAAM[deel()[0]]?deel()[0]:'nl';
const $=id=>document.getElementById(id);
function maak(tag,eig={},...kind){const e=document.createElement(tag);for(const k in eig){if(k==='op')for(const n in eig.op)e.addEventListener(n,eig.op[n]);else if(k in e&&k!=='list')e[k]=eig[k];else e.setAttribute(k,eig[k])}e.append(...kind.filter(x=>x!=null));return e}
function kies(c,zelf){taal=c;if(zelf)try{localStorage.setItem('noodkompas-taal',c)}catch{}const r=deel();r[0]=c;history.replaceState(null,'','#'+r.join(','));document.documentElement.lang=c;
 const b=$('talen');b.replaceChildren(...Object.keys(NAAM).map(x=>x===c?maak('b',{lang:x},NAAM[x]):maak('a',{lang:x,href:'#'+x,op:{click:e=>{e.preventDefault();kies(x,true)}}},NAAM[x])));
 $('terug').href=c==='nl'?'START.html':'START.'+c+'.html';
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=H.talen[c].t[e.dataset.t]);document.querySelectorAll('[data-k]').forEach(e=>e.textContent=H.talen[c].k[e.dataset.k]);
 document.querySelectorAll('[data-u]').forEach(e=>e.textContent=H.talen[c].u[e.dataset.u]);
 $('terug').textContent='← '+H.talen[c].n;document.title=H.talen[c].n+' · '+$('titel').textContent;if(window.vernieuw)vernieuw()}
const T=i=>H.talen[taal].t[i],K=i=>H.talen[taal].k[i];
addEventListener('hashchange',()=>{const c=deel()[0];if(NAAM[c]&&c!==taal)kies(c)});
// Zoekgegevens per land laden (werkt ook vanaf een USB-stick)
const ZOEK={};function ZD(l,d){ZOEK[l]=d}
const laad=l=>ZOEK[l]?Promise.resolve(ZOEK[l]):new Promise((ok,nee)=>{const s=maak('script',{src:'zoekdata/'+l+'.js'});s.onload=()=>ok(ZOEK[l]);s.onerror=nee;document.head.append(s)});
function afstand(a,b,c,d){const r=Math.PI/180,x=(d-b)*r*Math.cos((a+c)*r/2),y=(c-a)*r;return[Math.hypot(x,y)*6371,'↑↗→↘↓↙←↖'[Math.round(Math.atan2(x,y)/(Math.PI/4)+8)%8]]}
