const version='4206ea19a94b',base=new URL('./',self.location.href);
const prefix='jjk5e:'+base.pathname+':',store=prefix+version;
const resources=["index.html","style.css?v=4206ea19a94b","app.js?v=4206ea19a94b","data/catalog.json.gz?v=4206ea19a94b","fonts/open-sans-2809606237a6.woff2","fonts/open-sans-9dbf8ed5c11e.woff2","fonts/open-sans-d8e4fe0452aa.woff2","fonts/open-sans-186836b74cea.woff2"];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(store);
 await cache.addAll(resources.map(k=>new URL(k,base).href));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const names=await caches.keys();
 await Promise.all(names.filter(k=>k.startsWith(prefix)&&k!==store&&!k.slice(prefix.length).includes(':')).map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==base.origin||!u.pathname.startsWith(base.pathname))return;
 let file=u.pathname.slice(base.pathname.length);
 const root=file===''||file==='index.html';
 if(!root&&!resources.includes(file+u.search)&&!(file.startsWith('data/')&&u.searchParams.get('v')===version))return;
 event.respondWith((async()=>{
  const cache=await caches.open(store);
  const target=root?new URL('index.html',base).href:req;
  let response=await cache.match(target);
  if(response)return response;
  response=await fetch(req);
  if(response.ok&&response.type==='basic'){try{await cache.put(target,response.clone())}catch{}}
  return response
 })());
});

