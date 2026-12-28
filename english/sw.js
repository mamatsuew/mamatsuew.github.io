const C='english-v8',A='english-voice-1',F=['tutor-worker.js','./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','voice/index.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('english-')&&x!==C&&x!==A).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const keep=(n,q,r)=>{if(r.ok){const c=r.clone();caches.open(n).then(x=>x.put(q,c))}return r};
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(u.pathname.endsWith('.bin'))return e.respondWith(caches.open(A).then(c=>c.match(e.request)).then(r=>r||fetch(e.request).then(r=>keep(A,e.request,r))));
 e.respondWith(fetch(e.request).then(r=>keep(C,e.request,r)).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
