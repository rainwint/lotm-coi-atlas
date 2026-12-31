// Network-first Service Worker：开发更新即时生效，断网自动回退本地缓存
const CACHE_NAME = 'lotm-coi-atlas-v49';
const CORE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './atelier_luxury.css',
  './data.js',
  './data_extra.js',
  './data_lore.js',
  './data_grand.js',
  './data_matrix220.js',
  './music_albums.js',
  './bgm.js',
  './app.js',
  './immersive.js',
  './quality_upgrade.js',
  './atelier_and_pwa.js',
  './lore_expansion.js',
  './grand_features.js',
  './masterpiece.js',
  './disruptive.js',
  './lifesim.js',
  './motion_polish.js',
  './palace3d.js',
  './museum_suite.js',
  './upgrade_suite.js',
  './product_polish.js',
  './epic_suite.css',
  './epic_suite.js',
  './transcend_suite.css',
  './transcend_suite.js',
  './assets/world_map_parchment.jpg',
  './assets/bronze_table_sefirah.jpg',
  './assets/pantheon_astrolabe.jpg',
  './manifest.json',
  './icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return;

  event.respondWith(
    fetch(event.request, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});