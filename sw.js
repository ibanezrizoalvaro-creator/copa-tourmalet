const V="copa-1797579696",SHELL=["./", "index.html", "supabase.js", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-512-maskable.png", "gaspard/foto1.jpg", "gaspard/foto2.jpg", "gaspard/foto3.jpg", "gaspard/foto4.jpg", "gaspard/foto5.jpg", "gaspard/foto6.jpg", "gaspard/gaspard-santa.png", "gaspard/gaspard.png", "gaspard/peek.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin)return;
  const page=r.mode==="navigate"||u.pathname.endsWith("/index.html");
  if(page){
    e.respondWith((async()=>{
      const c=await caches.open(V);
      try{
        const res=await Promise.race([fetch(r),new Promise((_,j)=>setTimeout(j,4000))]);
        if(res&&res.ok)c.put("index.html",res.clone());
        return res;
      }catch(err){return(await c.match("index.html"))||(await c.match("./"))||Response.error()}
    })());
    return;
  }
  e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));
});
