const C='bucle-v1'
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{const r=await fetch('./index.html');const h=await r.clone().text();await c.put('./index.html',r);await c.addAll([...h.matchAll(/(?:src|href)="(\.\/[^"]+)"/g)].map(m=>m[1]))}))})
self.addEventListener('activate',e=>e.waitUntil(clients.claim()))
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.location.origin))return
  e.respondWith(fetch(q).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(q,x))}return r}).catch(async()=>await caches.match(q,{ignoreVary:true})||(q.mode==='navigate'?caches.match('./index.html'):Response.error())))})
