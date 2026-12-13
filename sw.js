const CACHE='shirogiri-horror-v2.0.0';
const BASE=new URL('./',self.location.href);
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'].map(x=>new URL(x,BASE).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('shirogiri-horror-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==BASE.origin||!u.pathname.startsWith(BASE.pathname))return;if(r.mode==='navigate'){event.respondWith(fetch(r).then(res=>{if(!res.ok)throw new Error('network');let copy=res.clone();event.waitUntil(caches.open(CACHE).then(c=>c.put(FILES[1],copy)));return res}).catch(()=>caches.match(FILES[1])));return;}if(FILES.includes(u.href))event.respondWith(caches.match(r).then(res=>res||fetch(r)));});
