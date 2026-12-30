/* Macht die App offline nutzbar. Die Songs liegen separat im Speicher des Browsers. */
const C='loffee-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','icon-180.png','icon-192.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('loffee-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const save=(q,r)=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r};
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith('http'))return;
  if(q.mode==='navigate')e.respondWith(fetch(q).then(r=>save('./',r)).catch(()=>caches.match('./')));
  else e.respondWith(caches.match(q).then(m=>m||fetch(q).then(r=>save(q,r))));
});
