const CACHE="jpt-v18";
const CORE=["fuji.webp","favorites.js","analytics.js","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(async c=>{
  await c.addAll(CORE);
  const page=await fetch("index.html?release="+CACHE,{cache:"reload"});
  if(!page.ok || !page.headers.get("content-type")?.includes("text/html"))throw Error("Homepage unavailable");
  await Promise.all([c.put("./",page.clone()),c.put("index.html",page)]);
 }).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('jpt-v')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
 const target=new URL(e.request.url);
 const root=new URL(self.registration.scope);
 if(e.request.mode==="navigate" && (target.pathname===root.pathname || target.pathname===root.pathname+"index.html")){
  e.respondWith(caches.open(CACHE).then(async c=>(await c.match("index.html"))||fetch(e.request)));
  return;
 }
 e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{
  if(!res.ok||res.status===206)return res;
  const copy=res.clone();
  caches.open(CACHE).then(c=>c.put(e.request,copy));
  return res;
 }).catch(()=>e.request.mode==="navigate"?caches.match("index.html"):Response.error())));
});
