// The production build replaces this token with a hash of every public asset.
const CACHE = 'pinehaven-__BUILD_HASH__';
const ASSETS = [
  './','./index.html','./privacy.html','./style.css','./app.js','./engine.js','./art.js',
  './navigation.js','./characters.js','./icon.svg','./icon-192.png',
  './icon-512.png','./manifest.webmanifest','./dm-sans-400.ttf',
  './dm-sans-500.ttf','./dm-sans-600.ttf','./dm-sans-700.ttf',
  './dm-serif-display.ttf',
];
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    await cache.addAll(ASSETS.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const names=await caches.keys();
    await Promise.all(names.filter(name=>name.startsWith('pinehaven-')&&name!==CACHE).map(name=>caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin)return;
  const isAsset=ASSETS.some(path=>new URL(path,self.registration.scope).pathname===url.pathname);
  if(request.mode!=='navigate'&&!isAsset)return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const key=request.mode==='navigate'?(url.pathname.endsWith('/privacy.html')?new URL('./privacy.html',self.registration.scope).href:new URL('./index.html',self.registration.scope).href):new URL(url.pathname,url.origin).href;
    try{
      const response=await fetch(request);
      if(response.ok)await cache.put(key,response.clone());
      return response;
    }catch{
      const cached=await cache.match(key);
      return cached||Response.error();
    }
  })());
});
