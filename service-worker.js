self.addEventListener('install',event=>{
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate',event=>{
  event.waitUntil(self.clients.claim());
});

self.addEventListener('notificationclick',event=>{
  event.notification.close();
  event.waitUntil((async()=>{
    const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const appWindow=windows.find(client=>new URL(client.url).origin===self.location.origin);
    if(appWindow){await appWindow.focus();return;}
    await self.clients.openWindow('/');
  })());
});
