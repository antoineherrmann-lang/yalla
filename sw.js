/* Yalla : permet d'ouvrir l'app sans réseau. La page vient toujours du réseau quand il répond,
   donc une mise à jour envoyée sur GitHub n'est jamais masquée par le cache. */
const CACHE = "yalla-v2";
const FILES = ["./index.html","./glass-lib.js?v=1","./voix.bin?v=1","./font-latin.woff2","./font-latin-ext.woff2","./font-affiche.woff2","./font-lecture.woff2","./manifest.json","./icon-192.png","./apple-touch-icon.png","./favicon-32.png"];
self.addEventListener("install", e=>{ e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(FILES.map(f=>c.add(f)))).then(()=>self.skipWaiting())); });
self.addEventListener("activate", e=>{ e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("yalla-") && n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())); });
self.addEventListener("fetch", e=>{
  const u = new URL(e.request.url);
  if(e.request.method!=="GET" || u.origin!==location.origin) return;
  if(e.request.mode==="navigate"){
    e.respondWith((async()=>{
      const c = await caches.open(CACHE);
      try{
        const ctl = new AbortController(), t = setTimeout(()=>ctl.abort(), 5000);
        const r = await fetch(u.href, {cache:"no-store", signal:ctl.signal}); clearTimeout(t);
        if(r.ok) await c.put("./index.html", r.clone());
        return r;
      }catch(x){ return (await c.match("./index.html")) || Response.error(); }
    })());
    return;
  }
  if(u.searchParams.has("_")) return; /* recherche de mise à jour : réseau uniquement */
  e.respondWith(caches.match(e.request).then(h=>h || fetch(e.request)));
});
