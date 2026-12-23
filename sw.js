const APP='vitaliva-app-4',TILES='vitaliva-tiles',FILES=['./','index.html','manifest.json','icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(APP).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
const tile=u.hostname==='tile.openstreetmap.org',font=u.hostname.startsWith('fonts.');
if(!tile&&!font&&u.origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(tile?TILES:APP),hit=await c.match(r);
if(hit&&(tile||font))return hit;
try{const res=await fetch(r);if(res.ok){await c.put(r,res.clone());if(tile){const k=await c.keys();if(k.length>1500)await c.delete(k[0])}}return res}catch(err){return hit||Response.error()}})())});
