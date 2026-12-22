// Muskel-Quartett: Offline-Unterstützung. Wird von build/tools/make_app.py erzeugt.
const SHELL_CACHE="mq-shell-1d36b1fdeb", DATA_CACHE="mq-data-b0c9299688";
const SHELL=["./", "index.html", "manifest.webmanifest", "fonts.css", "vendor/three.min.js", "vendor/OrbitControls.js", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "fonts/IBMPlexMono-500.woff2", "fonts/IBMPlexSans-400.woff2", "fonts/IBMPlexSans-500.woff2", "fonts/IBMPlexSans-600.woff2", "fonts/Spectral-500.woff2", "fonts/Spectral-500i.woff2", "fonts/Spectral-700.woff2", "fonts/BarlowCondensed-600.woff2", "fonts/BarlowCondensed-800i.woff2", "cover-portrait.jpg","wissen.js"], DATA=["arm.json", "arm-1.bin", "leg.json", "leg-1.bin", "trunk.json", "trunk-1.bin", "trunk-2.bin", "trunk-3.bin", "trunk-4.bin", "head.json", "head-1.bin", "head-2.bin", "arm-lb.json", "leg-lb.json", "trunk-lb.json", "head-lb.json", "trunk-org.json", "head-neuro.json"];
self.addEventListener("install",e=>{ e.waitUntil(caches.open(SHELL_CACHE).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())); });
self.addEventListener("activate",e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("mq-")&&k!==SHELL_CACHE&&k!==DATA_CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener("fetch",e=>{
  const req=e.request; if(req.method!=="GET") return;
  const url=new URL(req.url); if(url.origin!==location.origin) return;
  if(req.mode==="navigate"){ e.respondWith(caches.match("index.html").then(r=>r||fetch(req))); return; }
  const name=url.pathname.split("/").pop();
  if(DATA.includes(name)){
    e.respondWith(caches.open(DATA_CACHE).then(c=>c.match(req,{ignoreSearch:true}).then(r=>r||fetch(req).then(res=>{ if(res.ok) c.put(req,res.clone()); return res; }))));
    return;
  }
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(r=>r||fetch(req)));
});
