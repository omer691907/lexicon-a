const SHARE_CACHE = 'tablens-share-v1';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  if (event.request.method === 'POST' && url.pathname.endsWith('/share-target')) {
    event.respondWith(
      (async () => {
        try {
          const formData = await event.request.formData();
          const videoFile = formData.get('video');
          if (videoFile) {
            const cache = await caches.open(SHARE_CACHE);
            await cache.put(
              './shared-video',
              new Response(videoFile, {
                headers: { 'Content-Type': videoFile.type || 'video/mp4' }
              })
            );
          }
        } catch (err) {}
        return Response.redirect('./?shared=1', 303);
      })()
    );
  }
});
