// Change VERSION whenever any app file changes.
const VERSION='mylife-v2',FILES=['./','index.html','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('mylife-')&&n!=VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;
 const keep=res=>{if(res.ok||res.type=='opaque'){const copy=res.clone();caches.open(VERSION).then(c=>c.put(r,copy))}return res};
 if(r.mode=='navigate')e.respondWith(fetch(r).then(keep).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
 else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(keep)))});
