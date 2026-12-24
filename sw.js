// 갤러리에서 공유한 사진을 받아 잠깐 보관하고 화면으로 넘긴다
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='POST'||!u.pathname.endsWith('/share'))return;
  e.respondWith((async()=>{
    const fs=(await e.request.formData()).getAll('photos');
    await caches.delete('shared');const c=await caches.open('shared');
    for(const[i,f]of fs.entries())await c.put(`./shared/${i}`,new Response(f,{headers:{'content-type':f.type,'x-name':encodeURIComponent(f.name)}}));
    return Response.redirect('./#shared',303);
  })());
});
