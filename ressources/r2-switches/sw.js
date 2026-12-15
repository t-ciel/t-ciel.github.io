const cache='r2-switches-v1'
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./','./index.html','./tp.css','./tp.js'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 const url=new URL(e.request.url)
 if(url.href.startsWith(self.registration.scope)&&e.request.method==='GET')
 e.respondWith(caches.open(cache).then(c=>c.match(e.request,{ignoreSearch:true})).then(x=>x||fetch(e.request)))
}
