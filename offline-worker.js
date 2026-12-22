'use strict';
const prefix='noodkompas-offline-';
const cacheName=prefix+'1.3.0';
const urls=['./','./index.html','./START.html','./Noodkompas.pdf','./TALEN.html','./START.en.html','./Noodkompas.en.pdf','./START.de.html','./Noodkompas.de.pdf','./START.fr.html','./Noodkompas.fr.pdf','./START.es.html','./Noodkompas.es.pdf','./START.pl.html','./Noodkompas.pl.pdf','./START.uk.html','./Noodkompas.uk.pdf','./START.tr.html','./Noodkompas.tr.pdf','./Noodkompas-talen.pdf','./Kaarten/Nederland.png','./manifest.webmanifest','./icon.svg'].map(p=>new URL(p,self.registration.scope).href);
const permitted=new Set(urls);
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(urls)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||!permitted.has(event.request.url))return;event.respondWith(caches.open(cacheName).then(cache=>cache.match(event.request.url).then(hit=>hit||fetch(event.request))))});
