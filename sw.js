const C='bakery-v4';
const CORE=['./','manifest.webmanifest','desktop.css','desktop.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const u=new URL(req.url);
  if(u.origin!==location.origin)return;
  const isDoc=req.mode==='navigate'||req.destination==='document';
  if(isDoc){
    e.respondWith(fetch(req,{cache:'reload'}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(req,cp)).catch(()=>{});return r}).catch(()=>caches.match(req).then(m=>m||caches.match('./'))));
    return;
  }
  e.respondWith(fetch(req).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(req,cp)).catch(()=>{});return r}).catch(()=>caches.match(req)));
});
