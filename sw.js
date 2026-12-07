// N-123 (2026-11-28): the installable app is parked. This version only removes itself:
// a phone or computer that installed the app before fetches this, drops the service worker
// and reloads its open pages, which then load straight from the website. The icon already
// on a home screen keeps working: it just opens the website.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => {
    await self.registration.unregister();
    const pages = await self.clients.matchAll({ type: 'window' });
    pages.forEach((p) => p.navigate(p.url).catch(() => {}));
})()));

/* ─── Parked: the N-061 / N-081 service worker, to bring back with the add-on ───
// Service worker (N-061, N-081): only so phones offer "Install app" / "Add to home screen".
// It caches nothing. N-081: opening the app always fetches the newest page
// (bypassing the browser's 10-minute copy of index.html after a deploy), so a
// fresh open never shows an old version. Files and data go straight to the network.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
    if (e.request.method !== 'GET') return;
    if (e.request.mode === 'navigate') {
        e.respondWith(fetch(e.request, { cache: 'no-store' }).catch(() => fetch(e.request)));
        return;
    }
    e.respondWith(fetch(e.request));
});

─── end parked ─── */
