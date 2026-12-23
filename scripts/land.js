
(()=>{"use strict";const D=/*DATA*/,T=D.t,$=i=>document.getElementById(i),KEY='noodkompas-land';
// Land raden uit de tijdzone van het toestel, niet uit de taal: een Turks sprekende in Nederland volgt de Nederlandse regels.
const ZONE={'Europe/Amsterdam':'NL','Europe/Istanbul':'TR','Asia/Istanbul':'TR','Europe/Berlin':'DE','Europe/Busingen':'DE','Europe/Brussels':'BE','Europe/Paris':'FR','Europe/Madrid':'ES','Atlantic/Canary':'ES','Africa/Ceuta':'ES','Europe/Warsaw':'PL','Europe/Kyiv':'UA','Europe/Kiev':'UA','Europe/Uzhgorod':'UA','Europe/Zaporozhye':'UA','Europe/London':'GB','Europe/Belfast':'GB','Europe/Vienna':'AT','Europe/Zurich':'CH'};
let c=null;try{c=localStorage.getItem(KEY)}catch{}
if(c!=='XX'&&!D.land[c]){try{c=ZONE[Intl.DateTimeFormat().resolvedOptions().timeZone]}catch{}c=c||(D.taal==='nl'?'NL':'XX')}
const el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const lijst=a=>a.flatMap(([v,n],i)=>[i?el('br'):'',v?v+' ':'',n?el('a',{href:'tel:'+n.replace(/[^\d]/g,''),textContent:n}):'']);
const link=u=>[el('a',{href:u,textContent:new URL(u).hostname.replace(/^www\./,'')})];
// Tekst met Nederlandse namen of nummers onthouden, zodat die per land kan wisselen.
const vast=[],wt=$('water').parentElement.lastChild,wtekst=wt.data;const loop=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(loop.nextNode()){const n=loop.currentNode,p=n.parentElement;if(!p.closest('script,style,#land')&&(/NL-Alert|0800-9009/.test(n.data)||p.className==='tag'||p.closest('article')&&/\b112\b/.test(n.data)))vast.push([n,n.data])}
const kaart=[...document.querySelectorAll('.nlr[data-search]')],alle=[...document.querySelectorAll('article')].slice(0,30);
const nr=(d,s)=>{const n=(d[s]||d.alles)[0][1];return n==='112'?n:n+'/112'};
// Medische kaarten noemen het ambulancenummer, brandkaarten het brandweernummer van het gekozen land.
const alarm=(n,o,d)=>{const a=n.parentElement.closest('article'),i=alle.indexOf(a);return a.classList.contains('eu')||i>14||i===8?o.replace(/\b112\b/g,nr(d,'ambulance')):i===3||i===12?o.replace(/\b112\b/g,nr(d,'brand')):o};
// Per kaart: eigen tekst van het land, of dezelfde tekst met een bron uit dat land, of een waarschuwing dat dit nog niet is gecontroleerd.
function kaarten(d,nl){alle.forEach((a,i)=>{a.querySelectorAll('.landkaart').forEach(x=>x.remove());a.classList.remove('eigenkaart');const oud=[...a.children],k=d&&!nl?(D.kaart[c]||{})[i]:null;
for(const x of oud)x.classList.remove('verberg');if(nl||a.classList.contains('nlr'))return;
const toe=(...x)=>x.forEach(y=>{y.classList.add('landkaart');a.append(y)}),naam=d?D.namen[c]:T.ander;
if(!k){toe(el('p',{className:'landstatus open',textContent:'⚠ '+D.niet.replace('{l}',naam)}));if(i===28&&d&&d.gif)toe(el('p',{},T.gif+': ',...lijst(d.gif)));return}
const bron=a.querySelector(':scope>p.small:last-of-type');if(bron)bron.classList.add('verberg');
if(k.e){a.classList.add('eigenkaart');for(const x of oud)if(/^(P|OL|UL)$/.test(x.tagName))x.classList.add('verberg');toe(el('ol',{},...k.e.map(t=>el('li',{textContent:t}))))}
if(k.x)toe(...k.x.map(t=>el('p',{textContent:t})));if(i===28&&d.gif)toe(el('p',{},T.gif+': ',...lijst(d.gif)));
toe(el('p',{className:'landstatus',textContent:'✓ '+D.ok.replace('{l}',naam)}),el('p',{className:'small'},...link(k.u)))})}

function toon(){const d=D.land[c],nl=c==='NL';document.body.classList.toggle('bl',!nl);
for(const x of kaart){if(!nl)x.dataset.weg=1;else delete x.dataset.weg}kaarten(d,nl);
for(const [n,o] of vast)n.data=nl?o:n.parentElement.className==='tag'?o.replace(/• .* •/,'• '+(d?D.namen[c]:T.ander).toLocaleUpperCase(D.taal)+' •'):o.replace(/NL-Alert/g,d?d.alert:T.alert).replace(/0800-9009/g,d&&d.gas?d.gas.map(g=>(g[0]?g[0]+' ':'')+g[1]).join(' / '):'112');
if(!nl&&d)for(const [n] of vast)if(n.parentElement.closest('article'))n.data=alarm(n,n.data,d);
const uit=[];if(d){const dl=el('dl');const rij=(k,v)=>dl.append(el('dt',{textContent:T[k]}),el('dd',{},...v));
for(const k of ['alles','politie','ambulance','brand','arts','gif','gas','stroom'])if(d[k])rij(k,lijst(d[k]));
rij('alert',[d.alert]);rij('water',[d.water?d.water+' '+T.dag+(d.dagen?' (× '+d.dagen+')':''):T.geenwater]);rij('info',link(d.site));rij('zorg',link(d.zorg));uit.push(dl)}else uit.push(el('p',{textContent:T.onbekend}));
if(d&&d.schuil)uit.push(el('p',{className:'alert',textContent:T.schuil}));if(!nl)uit.push(el('p',{className:'small',textContent:T.sirene}),el('p',{className:'small',textContent:T.noot}));
$('landinfo').replaceChildren(...uit);$('landkeus').value=c;wt.data=nl?wtekst:'';window.BL=!nl;window.WATER=d&&d.water?d.water*3:9;$('adults').dispatchEvent(new Event('input'))}
$('landkeus').addEventListener('change',e=>{c=e.target.value;try{localStorage.setItem(KEY,c)}catch{}toon()});toon()})();
