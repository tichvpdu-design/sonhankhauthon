// Giữ một bản của phần mềm trên máy để mở được khi mất mạng. Không lưu dữ liệu dân cư ở đây.
const KHO="snk-{BAN}",TEP=["./","manifest.webmanifest","bieutuong-192.png","bieutuong-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(KHO).then(c=>c.addAll(TEP)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(L=>Promise.all(L.filter(k=>k.startsWith("snk-")&&k!==KHO).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;   // lời gọi Google Drive đi thẳng
  if(e.request.mode==="navigate")e.respondWith(fetch(e.request).then(r=>{if(r.ok){const b=r.clone();caches.open(KHO).then(c=>c.put("./",b))}return r}).catch(()=>caches.match("./")));
  else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
