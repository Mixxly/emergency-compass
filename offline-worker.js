'use strict';
const prefix='noodkompas-offline-';
const cacheName=prefix+'1.5.1';
const urls=['./','./index.html','./START.html','./Noodkompas.pdf','./TALEN.html','./START.en.html','./Noodkompas.en.pdf','./START.de.html','./Noodkompas.de.pdf','./START.fr.html','./Noodkompas.fr.pdf','./START.es.html','./Noodkompas.es.pdf','./START.pl.html','./Noodkompas.pl.pdf','./START.uk.html','./Noodkompas.uk.pdf','./START.tr.html','./Noodkompas.tr.pdf','./Noodkompas-talen.pdf','./Kaarten/Nederland.png','./KAART.html','./ZOEK.html','./KLUIS.html','./ZINNEN.html','./BIBLIOTHEEK.html','./BIJWERKEN.html','./hulp/stick.js','./hulp/bijwerken.js','./hulp/teksten.js','./hulp/basis.js','./hulp/kaart.js','./hulp/zoek.js','./hulp/kluis.js','./hulp/zinnen.js','./hulp/bibliotheek.js','./zoekdata/NL.js','./manifest.webmanifest','./icon.svg'].map(p=>new URL(p,self.registration.scope).href);
const permitted=new Set(urls);
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(urls.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Kaarttegels en zoekgegevens van andere landen blijven bewaard zodra ze een keer geladen zijn.
const los=u=>/\/(Kaarten\/nl\/\d+\/\d+_\d+\.webp|zoekdata\/[A-Z]{2}\.js)$/.test(u);
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;const url=event.request.url.split('#')[0].split('?')[0];
if(permitted.has(url))event.respondWith(caches.open(cacheName).then(cache=>cache.match(url).then(hit=>hit||fetch(event.request))));
else if(url.startsWith(self.registration.scope)&&los(url))event.respondWith(caches.open('noodkompas-kaart').then(cache=>cache.match(url).then(hit=>hit||fetch(event.request).then(r=>{if(r.ok)cache.put(url,r.clone());return r}))))});
