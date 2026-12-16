import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
import vm from 'node:vm';
test('service worker precaches every game asset and falls back offline',async()=>{
  const handlers={},stores=new Map([['pinehaven-old',new Map()],['unrelated-cache',new Map()]]);let claimed=false,skipped=false,offline=false;
  const wrap=store=>({async addAll(requests){for(const r of requests){await access(new URL('../'+new URL(r.url).pathname.slice(1),import.meta.url));store.set(r.url,new Response('cached:'+new URL(r.url).pathname));}},async match(key){return store.get(typeof key==='string'?key:key.url)?.clone();},async put(key,value){store.set(typeof key==='string'?key:key.url,value);}});
  // The root request is the same document as index.html.
  const caches={async open(name){if(!stores.has(name))stores.set(name,new Map());const cache=wrap(stores.get(name));const addAll=cache.addAll;cache.addAll=requests=>addAll(requests.map(r=>new URL(r.url).pathname==='/'?new Request('https://town.test/index.html'):r));return cache;},async keys(){return [...stores.keys()];},async delete(name){return stores.delete(name);}};
  const self={registration:{scope:'https://town.test/'},location:{origin:'https://town.test'},clients:{async claim(){claimed=true;}},async skipWaiting(){skipped=true;},addEventListener(name,fn){handlers[name]=fn;}};
  vm.runInNewContext(await readFile(new URL('../sw.js',import.meta.url),'utf8'),{self,caches,Request,Response,URL,fetch:async()=>{if(offline)throw Error('offline');return new Response('online');}});
  let pending;handlers.install({waitUntil(p){pending=p;}});await pending;assert.equal(skipped,true);
  handlers.activate({waitUntil(p){pending=p;}});await pending;assert.equal(claimed,true);assert.ok(!stores.has('pinehaven-old'));assert.ok(stores.has('unrelated-cache'));
  offline=true;
  for(const [path,mode]of [['/','navigate'],['/index.html','navigate'],['/privacy.html','navigate'],['/app.js','cors'],['/style.css','cors'],['/characters.js','cors'],['/navigation.js','cors'],['/dm-sans-400.ttf','cors']]){
    handlers.fetch({request:{url:'https://town.test'+path,mode,method:'GET'},respondWith(p){pending=p;}});
    const response=await pending;assert.equal(response.status,200);assert.match(await response.text(),/cached:/);
  }
  let intercepted=false;handlers.fetch({request:{url:'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js',mode:'no-cors',method:'GET'},respondWith(){intercepted=true;}});assert.equal(intercepted,false);
});
