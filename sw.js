const C='cesam-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icone-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>{const w=l.find(c=>c.url.startsWith(registration.scope));return w?w.focus():clients.openWindow(registration.scope)}))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
e.respondWith(fetch(q).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(q,x))}return r}).catch(()=>caches.match(q).then(r=>r||Response.error())))});
