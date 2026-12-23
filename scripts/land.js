
(()=>{"use strict";const D=/*DATA*/,T=D.t,$=i=>document.getElementById(i),KEY='noodkompas-land';
// Land raden uit de tijdzone van het toestel, niet uit de taal: een Turks sprekende in Nederland volgt de Nederlandse regels.
const ZONE={'Europe/Amsterdam':'NL','Europe/Istanbul':'TR','Asia/Istanbul':'TR','Europe/Berlin':'DE','Europe/Busingen':'DE','Europe/Brussels':'BE','Europe/Paris':'FR','Europe/Madrid':'ES','Atlantic/Canary':'ES','Africa/Ceuta':'ES','Europe/Warsaw':'PL','Europe/Kyiv':'UA','Europe/Kiev':'UA','Europe/Uzhgorod':'UA','Europe/Zaporozhye':'UA','Europe/London':'GB','Europe/Belfast':'GB','Europe/Vienna':'AT','Europe/Zurich':'CH'};
let c=null;try{c=localStorage.getItem(KEY)}catch{}
if(c!=='XX'&&!D.land[c]){try{c=ZONE[Intl.DateTimeFormat().resolvedOptions().timeZone]}catch{}c=c||(D.taal==='nl'?'NL':'XX')}
const el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const lijst=a=>a.flatMap(([v,n],i)=>[i?el('br'):'',v?v+' ':'',n?el('a',{href:'tel:'+n.replace(/[^\d]/g,''),textContent:n}):'']);
const link=u=>[el('a',{href:u,textContent:new URL(u).hostname.replace(/^www\./,'')})];
// Tekst met Nederlandse namen of nummers onthouden, zodat die per land kan wisselen.
const vast=[],wt=$('water').parentElement.lastChild,wtekst=wt.data;const loop=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(loop.nextNode()){const n=loop.currentNode,p=n.parentElement;if(!p.closest('script,style,#land')&&(/NL-Alert|0800-9009/.test(n.data)||p.className==='tag'))vast.push([n,n.data])}
const kaart=new Map([...document.querySelectorAll('.nlr[data-search],.sirene')].map(x=>[x,x.classList.contains('sirene')]));
function toon(){const d=D.land[c],nl=c==='NL';document.body.classList.toggle('bl',!nl);document.body.classList.toggle('ua',!!(d&&d.schuil));
for(const [x,s] of kaart){if(s?d&&d.schuil:!nl)x.dataset.weg=1;else delete x.dataset.weg}
for(const [n,o] of vast)n.data=nl?o:n.parentElement.className==='tag'?o.replace(/• .* •/,'• '+(d?D.namen[c]:T.ander).toLocaleUpperCase(D.taal)+' •'):o.replace(/NL-Alert/g,d?d.alert:T.alert).replace(/0800-9009/g,d&&d.gas?d.gas.map(g=>(g[0]?g[0]+' ':'')+g[1]).join(' / '):'112');
const uit=[];if(d){const dl=el('dl');const rij=(k,v)=>dl.append(el('dt',{textContent:T[k]}),el('dd',{},...v));
for(const k of ['alles','politie','ambulance','brand','arts','gif','gas','stroom'])if(d[k])rij(k,lijst(d[k]));
rij('alert',[d.alert]);rij('water',[d.water?d.water+' '+T.dag+(d.dagen?' (× '+d.dagen+')':''):T.geenwater]);rij('info',link(d.site));rij('zorg',link(d.zorg));uit.push(dl)}else uit.push(el('p',{textContent:T.onbekend}));
if(d&&d.schuil)uit.push(el('p',{className:'alert',textContent:T.schuil}));if(!nl)uit.push(el('p',{className:'small',textContent:T.sirene}),el('p',{className:'small',textContent:T.noot}));
$('landinfo').replaceChildren(...uit);$('landkeus').value=c;wt.data=nl?wtekst:'';window.WATER=d&&d.water?d.water*3:9;$('adults').dispatchEvent(new Event('input'))}
$('landkeus').addEventListener('change',e=>{c=e.target.value;try{localStorage.setItem(KEY,c)}catch{}toon()});toon()})();
