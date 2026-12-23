/* Keeps the camera working without internet. Newest version is used when online. */
const N='sitecam-2',F=['./','index.html','call.html','map.json','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(N).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const t=new Promise((_,j)=>setTimeout(()=>j(new Error('slow')),4000));
  e.respondWith(Promise.race([fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(N).then(x=>x.put(e.request,c))}return r}),t]).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))))});
