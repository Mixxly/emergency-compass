import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict';
const h=fs.readFileSync(new URL('../START.html',import.meta.url),'utf8');
const els={};const make=id=>els[id]??={value:id==='adults'?'1':id==='kids'?'0':'',textContent:'',style:{},listeners:{},checked:false,hidden:false,setAttribute(k,v){this[k]=v},addEventListener(k,v){this.listeners[k]=v},parentElement:{textContent:'test'}};
const keys=['adults','kids','water','cash','progress','pct','fill','bar','query','searchstatus','reset','print','export'];keys.forEach(make);
const items=Array.from({length:15},(_,i)=>make('c'+i));assert.equal((h.match(/type="checkbox"/g)||[]).length,15);
const cards=[{textContent:'stroomuitval',hidden:false},{textContent:'brand',hidden:false}];
const plan=[make('plan0')];const state={};let exported=false;
const context={document:{getElementById:make,querySelectorAll:s=>s==='[data-search]'?cards:s==='#list input'?items:s==='[data-plan]'?plan:[...items,make('adults'),make('kids')],createElement(){return {click(){exported=true}}}},localStorage:{getItem:k=>state[k],setItem:(k,v)=>state[k]=v},window:{print(){}},confirm:()=>true,Blob,URL,setTimeout:()=>0};
vm.runInNewContext(h.match(/<script>([\s\S]+?)<\/script>/)[1],context);
assert.equal(make('water').textContent,'9 liter');assert.equal(make('cash').textContent,'€70');assert.equal(make('progress').textContent,'0 / 15');
make('kids').value='2';make('kids').listeners.input();assert.equal(make('water').textContent,'27 liter');assert.equal(make('cash').textContent,'€130');
items[0].checked=true;items[0].listeners.input();assert.equal(make('progress').textContent,'1 / 15');assert.equal(make('bar')['aria-valuenow'],7);
make('query').value='brand';make('query').listeners.input();assert.equal(cards[0].hidden,true);assert.equal(cards[1].hidden,false);assert.equal(make('searchstatus').textContent,'1 onderdeel gevonden');
make('export').listeners.click();assert.equal(exported,true);
make('plan0').value='Dorpshuis';make('plan0').listeners.input();assert.equal(state['noodkompas-plan-v1'],'["Dorpshuis"]');
make('reset').listeners.click();assert.equal(make('progress').textContent,'0 / 15');
assert.ok(!/<script[^>]+src=|<link[^>]+href=["']https?:|XMLHttpRequest/.test(h));assert.equal(h.split('fetch(').length,3);assert.ok(h.includes('fetch(a.href)'));assert.ok(h.includes("fetch('https://raw.githubusercontent.com/Mixxly/emergency-compass/main/versie.json'"));
assert.ok(h.includes('href="Noodkompas.pdf"'));
assert.ok(h.includes("location.protocol!=='https:'"));
assert.ok(h.includes("noodkompas-offline-1.14.0"));
assert.ok(fs.existsSync(new URL('../Noodkompas.pdf',import.meta.url)));
const worker=fs.readFileSync(new URL('../offline-worker.js',import.meta.url),'utf8');
assert.ok(worker.includes("cache.addAll(urls.map("));
assert.ok(worker.includes("permitted.has(url)"));
const lees=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
assert.deepEqual(fs.readdirSync(new URL('..',import.meta.url)).filter(f=>/\.(cmd|bat|ps1|exe)$/i.test(f)),[]);assert.ok(!/\.cmd|powershell/i.test(h));
for(const m of h.matchAll(/href="([^"#:]+)"/g))assert.ok(fs.existsSync(new URL('../'+m[1],import.meta.url)),m[1]);
for(const t of ['Koolmonoxide','112 is niet bereikbaar','Verslikking (baby','Reanimatie kind','Reanimatie baby','Onderkoeling'])assert.ok(h.includes(t),t);
const talen=lees('LANGUAGES.html');assert.equal((talen.match(/<details /g)||[]).length,32);assert.equal((talen.match(/href="tel:112"/g)||[]).length,32);
for(const f of ['./LANGUAGES.html','./Noodkompas-talen.pdf','./maps/Netherlands.png'])assert.ok(worker.includes(f));
for(const c of ['en','de','fr','es','pl','uk','tr']){const x=lees('START.'+c+'.html');const tel=(re,s)=>(s.match(re)||[]).length;
assert.ok(x.includes('<html lang="'+c+'"'));for(const re of [/<article/g,/<li>/g,/type="checkbox"/g,/data-plan maxlength/g,/href="https:/g])assert.equal(tel(re,x),tel(re,h),c+re);
for(const m of x.matchAll(/<script>([\s\S]+?)<\/script>/g))new vm.Script(m[1]);
for(const w of ['Bel 112','Koolmonoxide zie','beademingen','Noodpakket ·'])assert.ok(!x.includes(w),c+w);
for(const m of x.matchAll(/href="([^"#:]+)"/g))assert.ok(fs.existsSync(new URL('../'+m[1],import.meta.url)),m[1]);
assert.ok(worker.includes('./START.'+c+'.html')&&worker.includes('./Noodkompas.'+c+'.pdf'))}
const hc={};vm.runInNewContext(lees('tools/teksten.js')+';uit=H',hc);const H=hc.uit;
for(const c of Object.keys(H.talen)){assert.equal(H.talen[c].t.length,41);assert.equal(H.talen[c].k.length,12);assert.equal(H.talen[c].w.length,90);assert.ok(H.talen[c].w.every(Boolean));assert.equal(H.talen[c].z.length,20);assert.ok(![...H.talen[c].t,...H.talen[c].k,...H.talen[c].z].some(x=>!x))}
const XT=JSON.parse(lees('translations/extra.json'));assert.equal(Object.keys(XT).length,25);for(const [c,x] of Object.entries(XT)){for(const a of 'tkuwz'){assert.equal(x[a].length,H.talen.en[a].length,c+a);assert.ok(x[a].every(Boolean),c+a)}new vm.Script(lees('tools/lang/'+c+'.js'));assert.ok(worker.includes('./tools/lang/'+c+'.js'));assert.equal(H.kort[c].length,21)}
const PD=JSON.parse(lees('translations/bestanden.json'));for(const [tl,ns] of Object.entries(PD))for(const n of Object.values(ns)){const x=lees(n);assert.ok(worker.includes("'./"+n+"'"));assert.ok(x.includes('<html lang="'+tl+'"'));assert.ok(lees(tl==='nl'?'START.html':'START.'+tl+'.html').includes('href="'+n+'"'),n);for(const m of x.matchAll(/<script src="([^"]+)"/g)){new vm.Script(lees(m[1]));assert.ok(worker.includes('./'+m[1])||m[1]==='tools/vertaalmotor.js',m[1])}for(const m of x.matchAll(/data-t="(\\d+)"/g))assert.ok(+m[1]<41)}
for(const l of ['NL','BE','DE','LU','FR','ES','PL','DK','SE']){let d;vm.runInNewContext(lees('places/'+l+'.js'),{ZD:(a,b)=>{assert.equal(a,l);d=b}});assert.ok(d.p.length>400&&[0,1,2].every(k=>d.i.some(x=>x[0]===k)),l)}
const vj=JSON.parse(lees('versie.json'));const goed=new RegExp(/GOED=\/(.*?)\/;/.exec(lees('tools/stick.js'))[1]);assert.deepEqual(Object.keys(vj.bestanden).filter(f=>!goed.test(f)),[]);assert.ok(h.includes("VERSIE='"+vj.versie+"'")&&worker.includes("'"+vj.versie+"'"));const {createHash}=await import('node:crypto');for(const [f,[s]] of Object.entries(vj.bestanden))assert.equal(createHash('sha256').update(fs.readFileSync(new URL('../'+f,import.meta.url))).digest('hex'),s,f);
assert.equal((h.match(/class="tek"/g)||[]).length,43);assert.equal((h.match(/<tr>/g)||[]).length,13);assert.ok(lees('tools/kluis.js').includes('iterations:600000'));
const LL=JSON.parse(lees('translations/landen.json'));for(const c of Object.keys(LL.t)){assert.equal(Object.values(LL.t[c]).filter(Boolean).length,22);const x=lees(c==='nl'?'START.html':'START.'+c+'.html');assert.ok(x.includes('id="landkeus"')&&x.includes(LL.t[c].noot));for(const k in LL.land)assert.ok(x.includes('<option value="'+k+'">'+LL.namen[c][k]))}
assert.equal((lees('sitemap.xml').match(/<url>/g)||[]).length,9);
const KK=JSON.parse(lees('translations/kaarten.json'));for(const c of Object.keys(LL.t))assert.equal(Object.keys(KK.tekst[c]).length,Object.keys(KK.tekst.nl).length);for(const [c,ks] of Object.entries(KK.land)){assert.ok(LL.land[c]);for(const [i,k] of Object.entries(ks))assert.ok(+i<30&&/^https:/.test(k.u),c+i)}
const NN=JSON.parse(lees('translations/naam.json'));for(const c of ['en','de','fr','es','pl','uk','tr']){const x=lees('START.'+c+'.html').replace(/<script>[\s\S]*?<\/script>/g,'').replace(/<[^>]+>/g,' ');assert.ok(!/noodkompas/i.test(x),c);assert.ok(x.includes(NN[c]));assert.equal(JSON.parse(lees('manifest.'+c+'.webmanifest')).name,NN[c]);assert.ok(!/Noodkompas/.test(JSON.stringify(H.talen[c])),c)}
const RM=['README.md',...['nl','de','fr','es','pl','uk','tr'].map(c=>'readme/README.'+c+'.md')];const vorm=x=>[/^## /gm,/^- /gm,/^\d\. /gm].map(r=>(x.slice(x.indexOf('**[')).match(r)||[]).length).join();for(const f of RM){const x=lees(f);assert.equal(vorm(x),vorm(lees(RM[1])),f);assert.ok(!/<[A-Z]+>/.test(x),f);for(const m of x.matchAll(/\]\((?!https?:|#)([^)]+)\)/g))assert.ok(fs.existsSync(new URL(m[1],new URL('../'+f,import.meta.url))),f+m[1])}
assert.ok(fs.statSync(new URL('../maps/Netherlands.png',import.meta.url)).size<4e6);
console.log('All dashboard tests passed.');