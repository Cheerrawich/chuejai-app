// Keeps the whole app on the phone so it opens without internet.
// tools/build_web.sh fills in the version and the file list.
const VERSION = '1b9b7b98933b4517';
const FILES = ["./", "assets/AssetManifest.bin", "assets/AssetManifest.bin.json", "assets/FontManifest.json", "assets/NOTICES", "assets/assets/circle.png", "assets/assets/fonts/NotoSansThai-Bold.ttf", "assets/assets/fonts/NotoSansThai-Regular.ttf", "assets/assets/hero.png", "assets/assets/logo.png", "assets/assets/mascot.png", "assets/assets/medal.png", "assets/assets/news1.jpg", "assets/assets/news2.jpg", "assets/fonts/MaterialIcons-Regular.otf", "assets/fonts/fallback/Roboto-Regular.ttf", "assets/packages/cupertino_icons/assets/CupertinoIcons.ttf", "assets/packages/material_ui/shaders/ink_sparkle.frag", "assets/shaders/ink_sparkle.frag", "assets/shaders/stretch_effect.frag", "canvaskit/canvaskit.js", "canvaskit/canvaskit.wasm", "flutter_bootstrap.js", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "main.dart.js", "manifest.json", "version.json"];
// Reads text from pictures. Big, so it is fetched again only when it changes.
const READER = 'reader-4c026adca0714860';
const READER_FILES = ["reader/core.wasm.js", "reader/eng.traineddata.gz", "reader/reader.js", "reader/tesseract.min.js", "reader/tha.traineddata.gz", "reader/worker.min.js"];

async function keepReader() {
  const cache = await caches.open(READER);
  for (const file of READER_FILES) {
    if (!(await cache.match(file))) await cache.add(new Request(file, { cache: 'reload' }));
  }
}

self.addEventListener('install', (event) => {
  self.skipWaiting(); // A fix reaches people the next time they open the app.
  event.waitUntil(
    caches.open(VERSION).then((cache) =>
      cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' }))),
    ),
  );
  // The app works without it, so a slow line does not hold the app back.
  event.waitUntil(keepReader().catch(() => {}));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(names.filter((n) => n !== VERSION && n !== READER).map((n) => caches.delete(n))),
    ),
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== location.origin) return;
  event.respondWith(
    caches.open(url.pathname.includes('/reader/') ? READER : VERSION).then(async (cache) => {
      const key = event.request.mode === 'navigate' ? './' : event.request;
      return (await cache.match(key, { ignoreSearch: true })) ?? fetch(event.request);
    }),
  );
});
