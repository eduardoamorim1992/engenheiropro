const version='meu-tutor-shell-v2';
const assets=['./','./index.html','./style.css','./app.js','./content.js','./math.js','./visual.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install', event=>{
  event.waitUntil(caches.open(version).then(cache=>cache.addAll(assets)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('meu-tutor-shell-')&&key!==version).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if (request.method!=='GET'||new URL(request.url).origin!==self.location.origin) return;
  if (request.mode==='navigate') {
    event.respondWith(fetch(request).catch(()=>caches.match('./index.html')));
  } else if (assets.some(asset=>new URL(asset,self.location.href).href===request.url)) {
    event.respondWith(caches.match(request).then(cached=>cached||fetch(request)));
  }
});
