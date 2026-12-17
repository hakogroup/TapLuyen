// Đổi số phiên bản mỗi khi cập nhật app
const CACHE='luyen-tap-v6';
const FILES=['./','index.html','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('luyen-tap-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Ưu tiên mạng, mất mạng thì dùng bản đã lưu. Chỉ lưu tệp của app, không đụng API.
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  const own=FILES.some(f=>new URL(f,self.registration.scope).pathname===u.pathname);
  if(r.method!=='GET'||u.origin!==location.origin||!own)return;
  e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res})
    .catch(()=>caches.match(r,{ignoreSearch:true})));
});
