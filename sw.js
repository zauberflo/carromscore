const C="carrom-v19",F=["./","index.html","manifest.json","click.mp3","icon-180.png","icon-192.png","icon-512.png","favicon-32.png","icon.svg","jsqr.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET")return;
const own=u.origin===location.origin,sdk=u.hostname==="www.gstatic.com"||u.hostname==="cdnjs.cloudflare.com"||u.hostname==="cdn.jsdelivr.net"||u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com";if(!own&&!sdk)return; // Datenbank-Verkehr nie cachen
e.respondWith(fetch(e.request,{cache:"no-cache"}).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
