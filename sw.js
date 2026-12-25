// Tabl3 offline cache: the app shell loads without a connection; boards are fetched fresh when online.
const CACHE='tabl3-v23';
const SHELL=['./','index.html','n3twork.js','not3-file.js','design.html','DESIGN.md','boards/assets/Cad3t.svg','boards/assets/DJ3.svg','boards/assets/SC3NE.svg','boards/assets/nois3.svg','boards/assets/r3mesher.svg','boards/assets/tabl3.svg','tokens.css','geist.woff2','icon-180.png','manifest.webmanifest','icon-192.png','icon-512.png'];
SHELL.push('wordmark.woff2','network-wordmark.woff2');
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('tabl3-')&&n!==CACHE).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(!e.request.url.startsWith(self.registration.scope)||e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));
});
