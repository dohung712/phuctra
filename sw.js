// Giữ sẵn trang để mở được khi mất mạng. Không đụng tới dữ liệu trong sổ.
const K='phuc-tra-trang-1',F=['./','manifest.webmanifest','icon.png'];
addEventListener('install',e=>e.waitUntil(caches.open(K).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(registration.scope))return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const b=r.clone();e.waitUntil(caches.open(K).then(c=>c.put(e.request,b)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./'))))});
