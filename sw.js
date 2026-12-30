// Keeps the whole app on the phone so it opens without internet.
// tools/build_web.sh fills in the version and the file list.
const VERSION = '45b55deec667694a';
const FILES = ["./", "assets/AssetManifest.bin", "assets/AssetManifest.bin.json", "assets/FontManifest.json", "assets/NOTICES", "assets/assets/circle.png", "assets/assets/fonts/NotoSansThai-Bold.ttf", "assets/assets/fonts/NotoSansThai-Regular.ttf", "assets/assets/hero.png", "assets/assets/logo.png", "assets/assets/mascot.png", "assets/assets/medal.png", "assets/fonts/MaterialIcons-Regular.otf", "assets/fonts/fallback/Roboto-Regular.ttf", "assets/packages/cupertino_icons/assets/CupertinoIcons.ttf", "assets/packages/material_ui/shaders/ink_sparkle.frag", "assets/shaders/ink_sparkle.frag", "assets/shaders/stretch_effect.frag", "canvaskit/canvaskit.js", "canvaskit/canvaskit.wasm", "flutter_bootstrap.js", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "main.dart.js", "manifest.json", "version.json"];

self.addEventListener('install', (event) => {
  self.skipWaiting(); // A fix reaches people the next time they open the app.
  event.waitUntil(
    caches.open(VERSION).then((cache) =>
      cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' }))),
    ),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(names.filter((n) => n !== VERSION).map((n) => caches.delete(n))),
    ),
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== location.origin) return;
  event.respondWith(
    caches.open(VERSION).then(async (cache) => {
      const key = event.request.mode === 'navigate' ? './' : event.request;
      return (await cache.match(key, { ignoreSearch: true })) ?? fetch(event.request);
    }),
  );
});
