'use strict';
// Route voor lopen en fietsen over de opgeslagen straten van OpenStreetMap, met gesproken aanwijzingen. Alles gebeurt op het toestel.
const Route=(()=>{
const Z=14,E=4096,GRENS=25000,mpe=y=>40075016.7/Math.cosh(Math.PI*(1-2*y/(2**Z*E)))/(2**Z*E);
const naarE=([x,y])=>[x*2**Z*E,y*2**Z*E];
// Kosten per meter: hoger = liever niet. 0 = niet gebruiken.
function prijs(e,fiets){const k=e.kind,d=e.kind_detail;if(k==='highway'||k==='rail'||k==='ferry'||k==='aeroway'||d==='busway'||d==='raceway'||e.access==='private'||e.access==='no')return 0;
 if(k==='major_road'){const p=/^trunk/.test(d)?[6,8]:/^primary/.test(d)?[1.5,1.6]:/^secondary/.test(d)?[1.25,1.3]:[1.1,1.1];return p[+fiets]}
 if(!fiets)return d==='steps'?1.3:d==='track'?1.1:d==='service'?1.15:1;
 return{steps:12,footway:4,sidewalk:4,crossing:2,corridor:8,platform:8,pedestrian:2,cycleway:.85,path:1.9,track:1.8,service:1.3}[d]||1}
// Tegels rond de lijn van start naar doel
function tegels(a,b,ruim){const m=mpe(a[1]),D=Math.hypot(a[0]-b[0],a[1]-b[1])*m,max=D*(ruim?1.5:1.15)+(ruim?5000:2200),uit=[],r=max/m;const x0=Math.floor((Math.min(a[0],b[0])-r/2)/E),x1=Math.floor((Math.max(a[0],b[0])+r/2)/E),y0=Math.floor((Math.min(a[1],b[1])-r/2)/E),y1=Math.floor((Math.max(a[1],b[1])+r/2)/E);
 for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++){const cx=(x+.5)*E,cy=(y+.5)*E;if((Math.hypot(cx-a[0],cy-a[1])+Math.hypot(cx-b[0],cy-b[1]))*m<=max)uit.push([x,y])}
 return uit.sort((p,q)=>(p[0]>>3)-(q[0]>>3)||(p[1]>>3)-(q[1]>>3))}
const blokken=t=>[...new Set(t.map(([x,y])=>Osm.blokVan(Z,x,y)))];
// Wegennet maken. Kruisingen: gedeelde punten, eindpunten vlak bij een weg, en gelijkvloerse lijnen die elkaar snijden.
async function net(t,stap=()=>{}){const X=[],Y=[],ids=new Map(),sa=[],sb=[],sw=[],wegen=[],eind=new Set();
 const punt=(x,y)=>{const k=x*67108864+y;let i=ids.get(k);if(i===undefined){i=X.length;ids.set(k,i);X.push(x);Y.push(y)}return i};
 let n=0;for(const[tx,ty]of t){let l=[];try{l=await Osm.wegen(Z+'/'+tx+'/'+ty)}catch{}
  for(const f of l){const e=f.e,p=[prijs(e,false),prijs(e,true)];if(!p[0]&&!p[1])continue;const w=wegen.length;wegen.push({p,naam:e.name||e.ref||'',brug:e.is_bridge?1:e.is_tunnel?2:0,een:e.oneway==='yes'||e.oneway===true,stoep:e.kind_detail});
   for(const r of f.lijnen()){let vorig=-1;for(let i=0;i<r.length-1;i++){let ax=r[i][0]*4,ay=r[i][1]*4,bx=r[i+1][0]*4,by=r[i+1][1]*4,u=0,v=1;const dx=bx-ax,dy=by-ay;let weg=false;
     for(const[p,q]of[[-dx,ax],[dx,E-ax],[-dy,ay],[dy,E-ay]]){if(p===0){if(q<0)weg=true}else{const s=q/p;if(p<0){if(s>u)u=s}else if(s<v)v=s}}
     if(weg||u>=v){vorig=-1;continue}
     const A=punt(tx*E+Math.round(ax+u*dx),ty*E+Math.round(ay+u*dy)),B=punt(tx*E+Math.round(ax+v*dx),ty*E+Math.round(ay+v*dy));if(A===B)continue;if(vorig!==A)eind.add(A);sa.push(A);sb.push(B);sw.push(w);vorig=B;if(v<1||i===r.length-2)eind.add(B)}}}
  if(++n%6===0){stap(n/t.length);await new Promise(k=>setTimeout(k))}}
 const C=96,vak=new Map(),cel=(x,y)=>x*1048576+y;
 for(let s=0;s<sa.length;s++){const x0=Math.min(X[sa[s]],X[sb[s]])-6,x1=Math.max(X[sa[s]],X[sb[s]])+6,y0=Math.min(Y[sa[s]],Y[sb[s]])-6,y1=Math.max(Y[sa[s]],Y[sb[s]])+6;const a=X[sa[s]],b=Y[sa[s]],dx=X[sb[s]]-a,dy=Y[sb[s]]-b,L=Math.hypot(dx,dy);
  for(let i=Math.floor(x0/C);i<=Math.floor(x1/C);i++)for(let j=Math.floor(y0/C);j<=Math.floor(y1/C);j++){if(Math.abs((i*C+C/2-a)*dy-(j*C+C/2-b)*dx)/L>C*.72+6)continue;const k=cel(i,j);let q=vak.get(k);if(!q)vak.set(k,q=[]);q.push(s)}}
 const splits=new Map(),plus=[],voeg=(s,f,p)=>{let q=splits.get(s);if(!q)splits.set(s,q=[]);q.push([f,p])};
 const isEind=new Uint8Array(X.length);for(const i of eind)isEind[i]=1;
 // punt vlak bij een andere lijn
 const niveau=new Int8Array(X.length).fill(-1);for(let s=0;s<sa.length;s++)for(const i of[sa[s],sb[s]]){const b=wegen[sw[s]].brug;niveau[i]=niveau[i]===-1||niveau[i]===b?b:0}
 for(let i=0,N=X.length;i<N;i++){const tol=isEind[i]?5:1.5;for(const s of vak.get(cel(Math.floor(X[i]/C),Math.floor(Y[i]/C)))||[]){const a=sa[s],b=sb[s];if(a===i||b===i)continue;if(!isEind[i]&&(niveau[i]||wegen[sw[s]].brug))continue;const dx=X[b]-X[a],dy=Y[b]-Y[a],f=((X[i]-X[a])*dx+(Y[i]-Y[a])*dy)/(dx*dx+dy*dy);if(f<-.5||f>1.5)continue;const g=Math.max(0,Math.min(1,f));if(Math.hypot(X[a]+g*dx-X[i],Y[a]+g*dy-Y[i])>tol)continue;if(g===0)plus.push([i,a,s]);else if(g===1)plus.push([i,b,s]);else voeg(s,g,i)}}
 for(const q of vak.values())for(let i=0;i<q.length;i++){const s=q[i];if(wegen[sw[s]].brug)continue;const a=sa[s],b=sb[s],rx=X[b]-X[a],ry=Y[b]-Y[a];for(let j=i+1;j<q.length;j++){const u=q[j];if(sw[u]===sw[s]||wegen[sw[u]].brug)continue;const c=sa[u],d=sb[u];if(a===c||a===d||b===c||b===d)continue;const qx=X[d]-X[c],qy=Y[d]-Y[c],D=rx*qy-ry*qx;if(!D)continue;const f=((X[c]-X[a])*qy-(Y[c]-Y[a])*qx)/D,g=((X[c]-X[a])*ry-(Y[c]-Y[a])*rx)/D;if(f<=0||f>=1||g<=0||g>=1)continue;const p=punt(Math.round(X[a]+f*rx),Math.round(Y[a]+f*ry));if(p!==a&&p!==b)voeg(s,f,p);if(p!==c&&p!==d)voeg(u,g,p)}}
 stap(1);const ea=[],eb=[],ew=[],erbij=(a,b,w)=>{if(a!==b){ea.push(a);eb.push(b);ew.push(w)}};
 for(let s=0;s<sa.length;s++){let v=sa[s];const q=splits.get(s);if(q)for(const[,p]of q.sort((x,y)=>x[0]-y[0])){erbij(v,p,sw[s]);v=p}erbij(v,sb[s],sw[s])}
 for(const[a,b,s]of plus)erbij(a,b,sw[s]);
 const N=X.length,kop=new Int32Array(N+1),M=ea.length;for(let i=0;i<M;i++){kop[ea[i]+1]++;kop[eb[i]+1]++}for(let i=0;i<N;i++)kop[i+1]+=kop[i];const lijst=new Int32Array(2*M),p=kop.slice();for(let i=0;i<M;i++){lijst[p[ea[i]]++]=i;lijst[p[eb[i]]++]=i}
 return{X,Y,ea,eb,ew,wegen,kop,lijst,N,m:mpe(Y[0]||0),deel:[]}}
function delen(g,f){if(g.deel[f])return g.deel[f];const o=Int32Array.from({length:g.N},(_,i)=>i),v=i=>{while(o[i]!==i)i=o[i]=o[o[i]];return i};for(let i=0;i<g.ea.length;i++)if(g.wegen[g.ew[i]].p[f])o[v(g.ea[i])]=v(g.eb[i]);for(let i=0;i<g.N;i++)o[i]=v(i);return g.deel[f]=o}
// Per losstaand deel van het net de weg die het dichtst bij het punt ligt
function dichtbij(g,P,f){const d=delen(g,f),b=new Map();for(let i=0;i<g.ea.length;i++){const w=g.wegen[g.ew[i]];if(!w.p[f])continue;const a=g.ea[i],c=g.eb[i],dx=g.X[c]-g.X[a],dy=g.Y[c]-g.Y[a],t=Math.max(0,Math.min(1,((P[0]-g.X[a])*dx+(P[1]-g.Y[a])*dy)/(dx*dx+dy*dy))),x=g.X[a]+t*dx,y=g.Y[a]+t*dy,s=Math.hypot(x-P[0],y-P[1])*g.m;if(s>1500)continue;const k=d[a],q=b.get(k);if(!q||s<q.s)b.set(k,{s,i,t,x,y})}return b}
function zoek(g,A,B,fiets){const f=+fiets,p=dichtbij(g,A,f),q=dichtbij(g,B,f);let best=null;for(const[k,a]of p){const b=q.get(k);if(b&&(!best||a.s+b.s<best[2]))best=[a,b,a.s+b.s]}if(!best)return null;const[a,b]=best,m=g.m,min=f?.85:1;
 const kost=new Float64Array(g.N).fill(Infinity),van=new Int32Array(g.N).fill(-1),via=new Int32Array(g.N).fill(-1),klaar=new Uint8Array(g.N),hk=[],hv=[];
 const duw=(k,v)=>{let i=hk.length;hk.push(k);hv.push(v);while(i){const o=i-1>>1;if(hk[o]<=k)break;hk[i]=hk[o];hv[i]=hv[o];i=o}hk[i]=k;hv[i]=v},pak=()=>{const r=hv[0],k=hk.pop(),v=hv.pop(),n=hk.length;if(n){let i=0;for(;;){let c=2*i+1;if(c>=n)break;if(c+1<n&&hk[c+1]<hk[c])c++;if(hk[c]>=k)break;hk[i]=hk[c];hv[i]=hv[c];i=c}hk[i]=k;hv[i]=v}return r};
 const h=i=>Math.hypot(g.X[i]-b.x,g.Y[i]-b.y)*m*min,L=(i,x,y)=>Math.hypot(g.X[i]-x,g.Y[i]-y)*m;
 const stuk=(e,heen)=>{const w=g.wegen[g.ew[e]];return w.p[f]*(f&&w.een&&!heen?1.6:1)};
 const naar=(i,k,v,e)=>{if(k<kost[i]){kost[i]=k;van[i]=v;via[i]=e;duw(k+h(i),i)}};
 naar(g.ea[a.i],L(g.ea[a.i],a.x,a.y)*stuk(a.i,false),-1,a.i);naar(g.eb[a.i],L(g.eb[a.i],a.x,a.y)*stuk(a.i,true),-1,a.i);
 let eind=-1,beste=a.i===b.i?Math.hypot(a.x-b.x,a.y-b.y)*m*stuk(a.i,b.t>a.t):Infinity;const ba=g.ea[b.i],bb=g.eb[b.i];
 while(hk.length){if(hk[0]>=beste)break;const i=pak();if(klaar[i])continue;klaar[i]=1;if(i===ba||i===bb){const k=kost[i]+L(i,b.x,b.y)*stuk(b.i,i===ba);if(k<beste){beste=k;eind=i}}
  for(let q=g.kop[i];q<g.kop[i+1];q++){const e=g.lijst[q],j=g.ea[e]===i?g.eb[e]:g.ea[e],w=g.wegen[g.ew[e]];if(klaar[j]||!w.p[f])continue;naar(j,kost[i]+L(i,g.X[j],g.Y[j])*stuk(e,g.ea[e]===i),i,e)}}
 if(beste===Infinity)return null;
 const pt=[[b.x,b.y,0,b.i]];for(let i=eind;i>=0;i=van[i]){const buren=new Set();for(let q=g.kop[i];q<g.kop[i+1];q++){const e=g.lijst[q];if(g.wegen[g.ew[e]].p[f])buren.add(g.ea[e]===i?g.eb[e]:g.ea[e])}pt.push([g.X[i],g.Y[i],buren.size,via[i]])}pt.push([a.x,a.y,0,a.i]);pt.reverse();
 return afmaken(g,pt,f)}
function afmaken(g,pt,f){const m=g.m,s=[0];pt=pt.filter((p,i)=>!i||Math.hypot(p[0]-pt[i-1][0],p[1]-pt[i-1][1])>.3||i===pt.length-1);let trap=0;for(let i=1;i<pt.length;i++){const l=Math.hypot(pt[i][0]-pt[i-1][0],pt[i][1]-pt[i-1][1])*m;s.push(s[i-1]+l);if(g.wegen[g.ew[pt[i][3]]].stoep==='steps')trap+=l}
 const r={pt,s,lengte:s[s.length-1],stappen:[]};r.tijd=r.lengte/(f?4.3:1.33)+trap;
 const op=d=>{d=Math.max(0,Math.min(r.lengte,d));let i=1;while(i<s.length-1&&s[i]<d)i++;const t=s[i]>s[i-1]?(d-s[i-1])/(s[i]-s[i-1]):0;return[pt[i-1][0]+t*(pt[i][0]-pt[i-1][0]),pt[i-1][1]+t*(pt[i][1]-pt[i-1][1])]};
 // Afslag: hoek tussen de 18 meter ervoor en erna, alleen waar je echt kunt kiezen
 let vorig=-99;for(let i=1;i<pt.length-1;i++){if(pt[i][2]<3||s[i]<8||r.lengte-s[i]<8)continue;const a=op(s[i]-18),c=op(s[i]+18),h1=Math.atan2(pt[i][1]-a[1],pt[i][0]-a[0]),h2=Math.atan2(c[1]-pt[i][1],c[0]-pt[i][0]);let d=(h2-h1)*180/Math.PI;d=((d+540)%360)-180;const k=Math.abs(d);if(k<32)continue;const st={d:s[i],hoek:d,soort:k>155?4:k<55?(d<0?2:3):(d<0?0:1),naam:''};for(let j=i+1;j<pt.length&&s[j]<s[i]+60;j++){const n=g.wegen[g.ew[pt[j][3]]].naam;if(n&&s[j]>s[i]+12){st.naam=n;break}}
  if(s[i]-vorig<16){const v=r.stappen[r.stappen.length-1];if(k>Math.abs(v.hoek))Object.assign(v,st)}else r.stappen.push(st);vorig=s[i]}
 r.op=op;r.m=m;return r}
// Waar op de route zijn we? Zoekt vooral vooruit vanaf de vorige plek.
function plek(r,P,vanaf=0){let b=null;for(let i=1;i<r.pt.length;i++){if(r.s[i]<vanaf-40||r.s[i-1]>vanaf+400&&b&&b.a<25)continue;const a=r.pt[i-1],c=r.pt[i],dx=c[0]-a[0],dy=c[1]-a[1],q=dx*dx+dy*dy,t=q?Math.max(0,Math.min(1,((P[0]-a[0])*dx+(P[1]-a[1])*dy)/q)):0,af=Math.hypot(a[0]+t*dx-P[0],a[1]+t*dy-P[1])*r.m;if(!b||af<b.a-1)b={a:af,d:r.s[i-1]+t*(r.s[i]-r.s[i-1])}}return b}
return{tegels,blokken,net,zoek,plek,naarE,GRENS,afstand:(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])*mpe(a[1])}})();
// Bediening en navigatie op de kaartpagina
(()=>{
const w=i=>H.talen[taal].w[i],NA=['↰','↱','↖','↗','⟲'],vul=(t,o)=>t.replace(/\{(\w)\}/g,(_,k)=>o[k]);
let van=null,naar=null,kies=null,route=null,graaf=null,sleutel='',bezig=false,nav=null,slot=null,geluid=null,stem=null,praat=0;
const zeg=t=>{$('routemelding').textContent=t},fiets=()=>$('fiets').checked,nu=()=>pos&&Route.naarE([pos.x,pos.y]);
const rond=m=>m<30?Math.max(5,Math.round(m/5)*5):m<250?Math.round(m/10)*10:m<1000?Math.round(m/50)*50:Math.round(m/100)*100;
const lang=m=>m<1000?rond(m)+' m':(m/1000).toLocaleString(taal,{maximumFractionDigits:1})+' km';
// Stem: liefst een die op het toestel zelf staat
const zoekStem=()=>{const l=(window.speechSynthesis?.getVoices()||[]).filter(v=>v.lang.toLowerCase().replace('_','-').split('-')[0]===taal);stem=l.find(v=>v.localService)||l[0]||null;return stem};
if(window.speechSynthesis){zoekStem();speechSynthesis.addEventListener?.('voiceschanged',zoekStem)}
function piep(){if(!geluid)return;const o=geluid.createOscillator(),g=geluid.createGain(),t=geluid.currentTime;o.frequency.value=740;g.gain.setValueAtTime(.3,t);g.gain.exponentialRampToValueAtTime(.001,t+.4);o.connect(g).connect(geluid.destination);o.start(t);o.stop(t+.4)}
function spreek(t){try{navigator.vibrate?.(120)}catch{}if(!stem&&!zoekStem())return piep();if(Date.now()-praat>2500)speechSynthesis.cancel();praat=Date.now();const u=new SpeechSynthesisUtterance(t);u.lang=stem.lang;u.voice=stem;u.onerror=e=>{if(e.error!=='canceled'&&e.error!=='interrupted')piep()};speechSynthesis.speak(u)}
// Route over de kaart tekenen
const laag=maak('canvas',{id:'routelijn'});vlak.append(laag);
window.naTeken=(b,h,s)=>{const r=devicePixelRatio||1;if(laag.width!==Math.round(b*r)||laag.height!==Math.round(h*r)){laag.width=Math.round(b*r);laag.height=Math.round(h*r);laag.style.width=b+'px';laag.style.height=h+'px'}const c=laag.getContext('2d');c.setTransform(r,0,0,r,0,0);c.clearRect(0,0,b,h);const S=2**14*4096,px=p=>[p[0]/S*s-cx*s+b/2,p[1]/S*s-cy*s+h/2];
 if(route){c.beginPath();route.pt.forEach((p,i)=>{const q=px(p);i?c.lineTo(...q):c.moveTo(...q)});c.lineJoin=c.lineCap='round';c.strokeStyle='#fff';c.lineWidth=11;c.stroke();c.strokeStyle='#1673e6';c.lineWidth=6;c.stroke()}
 if(van){const q=px(Route.naarE(van));c.beginPath();c.arc(q[0],q[1],9,0,7);c.fillStyle='#1f8a3b';c.fill();c.strokeStyle='#fff';c.lineWidth=3;c.stroke()}};
const wis=()=>{route=null;stopNav();$('routeinfo').textContent='';$('stappenblok').hidden=true;$('nav').hidden=true;$('ophalen').hidden=true;teken()};
for(const[id,wat]of[['bestemming','naar'],['startpunt','van']])$(id).addEventListener('click',()=>{kies=wat;zeg(w(48));vlak.scrollIntoView({block:'center',behavior:'smooth'})});
let neer=null;vlak.addEventListener('pointerdown',e=>{neer=e.target.closest('.zoomknop')||neer&&e.isPrimary===false?null:[e.clientX,e.clientY]});
vlak.addEventListener('pointerup',e=>{if(!kies||!neer||Math.hypot(e.clientX-neer[0],e.clientY-neer[1])>9)return;const r=vlak.getBoundingClientRect(),s=bereik(),p=[cx+(e.clientX-r.left-vlak.clientWidth/2)/s,cy+(e.clientY-r.top-vlak.clientHeight/2)/s];if(kies==='naar'){naar=p;doel=p}else van=p;kies=null;wis();zeg('');if(naar&&(van||pos))bereken();else if(naar&&!pos)$('gps').click()});
for(const i of['lopen','fiets'])$(i).addEventListener('change',()=>{if(route)bereken()});
$('bereken').addEventListener('click',()=>bereken());
async function bereken(stil){if(bezig)return;naar||=doel;if(!naar)return zeg(w(49));const A=van&&!nav?Route.naarE(van):nu();if(!A){$('gps').click();return zeg(w(50))}const B=Route.naarE(naar);if(Route.afstand(A,B)>Route.GRENS)return zeg(w(51));
 bezig=true;$('bereken').disabled=true;if(!stil)wis();try{let r=null;for(const ruim of[false,true]){const t=Route.tegels(A,B,ruim),mist=Route.blokken(t).filter(b=>!Osm.stick.has(b)&&!Osm.hier.has(b));
   if(mist.length&&!(Osm.online&&navigator.onLine)){if(ruim&&!stil&&!graaf)break;if(ruim)break;if(stil)break;$('ophalen').hidden=false;$('ophalen').onclick=()=>haal(mist);zeg(vul(w(52),{m:Math.max(1,Math.round(mist.length*1.5))}));return}
   const k=t.map(x=>x.join()).join(';');if(k!==sleutel){graaf=null;graaf=await Route.net(t,p=>stil||zeg(w(10)+' '+Math.round(p*100)+'%'));sleutel=k}r=Route.zoek(graaf,A,B,fiets());if(r)break}
  if(!r){if(!stil)zeg(w(53));return}route=r;toonRoute(stil)}catch{if(!stil)zeg(w(11))}finally{bezig=false;$('bereken').disabled=false}}
async function haal(l){$('ophalen').disabled=true;try{navigator.storage?.persist?.();let n=0;const rij=[...l];await Promise.all([1,2,3].map(async()=>{for(let k;k=rij.shift();){await Osm.bewaar(k);zeg(w(10)+' '+Math.round(++n/l.length*100)+'%')}}));$('ophalen').hidden=true;opnieuw();bereken()}catch{zeg(w(11))}$('ophalen').disabled=false}
const actie=s=>w(56+s.soort);
function toonRoute(stil){$('routeinfo').textContent=lang(route.lengte)+' · '+Math.max(1,Math.round(route.tijd/60))+' min';$('stappen').replaceChildren(...route.stappen.map((s,i)=>maak('li',{},NA[s.soort]+' '+vul(w(55),{m:rond(s.d-(i?route.stappen[i-1].d:0)),a:actie(s)})+(s.naam?' ('+s.naam+')':''))),maak('li',{},'🏁 '+w(62)));$('stappenblok').hidden=false;$('nav').hidden=false;if(stil){teken();return}zeg('');
 const x=route.pt.map(p=>p[0]/2**26),y=route.pt.map(p=>p[1]/2**26);let a=Infinity,b=-a,c=a,d=-a;for(let i=0;i<x.length;i++){a=Math.min(a,x[i]);b=Math.max(b,x[i]);c=Math.min(c,y[i]);d=Math.max(d,y[i])}cx=(a+b)/2;cy=(c+d)/2;volg=false;z=Math.max(MIN,Math.min(16,Math.log2(Math.min(vlak.clientWidth*.8/(b-a+1e-9),vlak.clientHeight*.75/(d-c+1e-9))/1024)));teken()}
// Navigeren
const wakker=async()=>{try{slot=await navigator.wakeLock.request('screen')}catch{}};
document.addEventListener('visibilitychange',()=>{if(nav&&document.visibilityState==='visible')wakker()});
function stopNav(){if(!nav)return;nav=null;slot?.release().catch(()=>{});slot=null;try{speechSynthesis.cancel()}catch{}$('navbalk').hidden=true;$('nav').textContent=w(46)}
$('nav').addEventListener('click',async()=>{if(nav)return stopNav();if(!route)return;try{geluid||=new(window.AudioContext||window.webkitAudioContext)();geluid.resume()}catch{}nav={d:0,i:0,ver:0,mis:0,t:0};$('nav').textContent=w(47);$('navbalk').hidden=false;$('navbalk').textContent=w(63);spreek(w(63));if(!zoekStem())zeg(w(65));wakker();if(ids===null)$('gps').click();volg=true;if(pos){cx=pos.x;cy=pos.y;z=Math.max(z,15);opPos()}else if(!van)zeg(w(50));vlak.scrollIntoView({block:'center'});teken()});
window.opPos=async()=>{if(!nav||!route||bezig)return;const p=nu(),n=nav,q=Route.plek(route,p,n.d),speling=Math.max(35,Math.min(80,pos.m*1.3)),f=fiets();if(!n.los){n.los=true;volg=true;if(z<15)z=15}
 if(q.a>speling){if(pos.m<60&&++n.mis>=3&&Date.now()-n.t>12000){n.mis=0;n.t=Date.now();const oud=route;await bereken(true);if(nav===n&&route!==oud){Object.assign(n,{d:0,i:0,ver:0});spreek(w(64))}}return}
 n.mis=0;n.d=q.d;const rest=route.lengte-q.d;if(rest<(f?25:15)){spreek(w(62));zeg('🏁 '+w(62));stopNav();return}
 while(n.i<route.stappen.length&&route.stappen[n.i].d<q.d-4){n.i++;n.ver=0}const s=route.stappen[n.i];if(!s){$('navbalk').textContent='🏁 '+lang(rest);return}
 const m=s.d-q.d,dicht=f?28:14,voor=f?160:80;$('navbalk').textContent=NA[s.soort]+' '+lang(m)+(s.naam?' · '+s.naam:'')+' — '+lang(rest);
 if(m<=dicht&&n.ver<2){n.ver=2;spreek(vul(w(61),{a:actie(s)}))}else if(m<=voor&&m>dicht*1.7&&n.ver<1){n.ver=1;spreek(vul(w(55),{m:rond(m),a:actie(s)}))}};
})();
