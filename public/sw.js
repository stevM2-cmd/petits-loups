// Réseau d'abord (mises à jour immédiates si 5G), cache en secours (patinoire sans réseau)
const C='ptitsloups-v10', A=['./','index.html','manifest.json','logo.png','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith((async()=>{
    const cache=await caches.open(C);
    try{
      const ctl=new AbortController(); const t=setTimeout(()=>ctl.abort(),3500);
      const res=await fetch(e.request,{signal:ctl.signal,cache:'no-store'}); clearTimeout(t);
      if(res.ok) cache.put(e.request,res.clone());
      return res;
    }catch(_){
      return (await cache.match(e.request,{ignoreSearch:true}))||(await cache.match('index.html'));
    }
  })());
});
