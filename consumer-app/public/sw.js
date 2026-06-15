/**
 * Service worker: web-push display/click-through + an offline app shell. The
 * cache layer makes the installed PWA boot offline — it serves the cached HTML
 * shell + static assets when the network is gone. It deliberately never touches
 * cross-origin data requests and never caches POSTs.
 */
const CACHE = "dogid-shell-v1";
const ASSET_RE = /\.(?:js|css|woff2?|ttf|png|jpe?g|svg|webp|ico|gif)$/;

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      // Precache the app shell so the very first offline navigation works.
      try {
        await cache.add("/");
      } catch {
        /* offline at install — assets cache lazily via the fetch handler */
      }
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((k) => k.startsWith("dogid-shell-") && k !== CACHE).map((k) => caches.delete(k)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // never intercept cross-origin

  // App navigations: network-first, fall back to the cached shell offline.
  if (req.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          return await fetch(req);
        } catch {
          const cache = await caches.open(CACHE);
          return (await cache.match("/")) || (await cache.match("/index.html")) || Response.error();
        }
      })(),
    );
    return;
  }

  // Static assets: stale-while-revalidate (instant offline, fresh when online).
  if (ASSET_RE.test(url.pathname)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE);
        const cached = await cache.match(req);
        const network = fetch(req)
          .then((res) => {
            if (res.ok) cache.put(req, res.clone());
            return res;
          })
          .catch(() => cached);
        return cached || network;
      })(),
    );
  }
});

self.addEventListener("push", (event) => {
  let data = { title: "Notification", body: "", url: "/", icon: "/icon.svg" };
  try {
    data = { ...data, ...event.data.json() };
  } catch {
    /* non-JSON payload — show defaults */
  }
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: data.icon,
      badge: data.icon,
      data: { url: data.url },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = event.notification.data?.url || "/";
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ("focus" in client) {
          client.navigate(url);
          return client.focus();
        }
      }
      return self.clients.openWindow(url);
    }),
  );
});
