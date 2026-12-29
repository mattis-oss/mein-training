// Erst Netz, sonst Kopie auf dem Gerät: Die App startet auch ohne Empfang.
const C='mt-2',F=['./','index.html','data.js','plan.js','app.js','standalone.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('mt-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
  const key=u.origin===location.origin&&e.request.mode==='navigate'?'./':e.request,net=new AbortController,t=setTimeout(()=>net.abort(),4000);
  e.respondWith(fetch(e.request.mode==='navigate'?u.origin+u.pathname:e.request,{signal:net.signal}).then(r=>{clearTimeout(t);if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,k)))}return r}).catch(()=>caches.match(key,{ignoreSearch:true}).then(r=>r||Response.error())))});
