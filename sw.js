/* Opens from the saved copy at once, offline too, and fetches a newer copy for the next launch. */
const CACHE='snow-day',FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 const key=r.mode==='navigate'?'./':r,fresh=fetch(r.mode==='navigate'?self.registration.scope:r,{cache:'no-cache'}).then(async q=>{if(q.ok)await (await caches.open(CACHE)).put(key,q.clone());return q});
 e.waitUntil(fresh.catch(()=>{}));
 e.respondWith(caches.open(CACHE).then(c=>c.match(key)).then(q=>q||fresh));
});
