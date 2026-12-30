const V='daily-plate-68afee25f3',CORE=['./','foods.json','athkar.json','adhan.js','icon-180.png','manifest.webmanifest','fonts/instrument-sans-latin-400-normal.woff2','fonts/instrument-sans-latin-500-normal.woff2','fonts/instrument-sans-latin-600-normal.woff2','fonts/instrument-sans-latin-700-normal.woff2','fonts/instrument-serif-latin-400-italic.woff2','fonts/patrick-hand-sc-latin-400-normal.woff2','fonts/dm-mono-latin-400-normal.woff2','fonts/dm-mono-latin-500-normal.woff2'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x.startsWith('daily-plate-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
  const keep=async x=>{if(x.ok){const c=await caches.open(V);await c.put(r,x.clone())}return x};
  if(r.mode==='navigate')e.respondWith(fetch(r).then(keep).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./'))));
  else e.respondWith(caches.match(r).then(x=>x||fetch(r).then(keep)))});
