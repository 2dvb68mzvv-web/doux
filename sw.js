const CACHE="doux-static-v1.0.0";
const ASSETS=["./","./index.html","./style.css","./app.js","./foods.js","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png"];
self.addEventListener("install",event=>{
  event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(ASSETS.map(url=>new Request(url,{cache:"reload"})));await self.skipWaiting();})());
});
self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith("doux-static-")&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim();})());
});
self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET"||!request.url.startsWith(self.registration.scope))return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;
  if(request.mode==="navigate"){
    event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(new URL("./index.html",self.registration.scope)))||fetch(request);})());
  }else{
    event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(request,{ignoreSearch:true}))||fetch(request);})());
  }
});
