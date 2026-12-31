const key='family-quiz-v4-pwa-20270101a'
const assets=['/','/manifest.webmanifest','/icon-192.png','/icon-512.png']
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const responses=await Promise.all(assets.map(url=>fetch(url,{cache:'reload'})))
 if(responses.some(r=>!r.ok||r.redirected)||!(await responses[0].clone().text()).includes('id="installQuiz"'))throw Error('Missing app')
 const c=await caches.open(key)
 await Promise.all(assets.map((url,i)=>c.put(url,responses[i])))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const id of await caches.keys())if(id.startsWith('family-quiz-v4-')&&id!==key)await caches.delete(id)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 const path=u.pathname==='/index.html'?'/':u.pathname
 if(e.request.method!=='GET'||u.origin!==location.origin||!assets.includes(path))return
 e.respondWith((async()=>{const c=await caches.open(key);return (await c.match(path))||fetch(e.request)})())
})
