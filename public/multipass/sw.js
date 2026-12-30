// Increment when changing any file in this directory.
const cacheName='kb-event-4911-1'
const files=['pass.html','Kurt-Bauer-Calling-Card.png','Multipass.png','Kurt-Bauer.vcf','app.webmanifest','apple.png','kb.png','small.png','space-bold.woff','geist.woff','geist-mono.woff'].map(p=>new URL(p,self.registration.scope).href)
self.oninstall=e=>e.waitUntil((async()=>{
  const cache=await caches.open(cacheName)
  await cache.addAll(files.map(url=>new Request(url,{cache:'reload'})))
})())
self.onactivate=e=>e.waitUntil((async()=>{
  for(const key of await caches.keys()) if(key.startsWith('kb-event-')&&key!==cacheName) await caches.delete(key)
  await clients.claim()
})())
self.onfetch=e=>{
  const url=new URL(e.request.url)
  url.search=''
  if(e.request.method!=='GET'||!files.includes(url.href))return
  e.respondWith((async()=>{
    const cache=await caches.open(cacheName)
    const hit=await cache.match(url.href)
    if(hit)return hit
    const response=await fetch(url.href)
    if(response.ok)await cache.put(url.href,response.clone())
    return response
  })())
}
self.onmessage=e=>e.waitUntil((async()=>{
  const cache=await caches.open(cacheName)
  const results=await Promise.all(files.map(url=>cache.match(url)))
  e.ports[0]?.postMessage(results.every(r=>r?.ok))
})())
