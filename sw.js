const V='estante-v3';
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(["./", "index.html", "manifest.json", "icon.png", "pdf.min.js", "pdf.worker.min.js"]))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))));
