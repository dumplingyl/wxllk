const CACHE_NAME = 'wxllk-v1.0.1';

// 核心代码文件（体积小，必缓存，有网时优先拉最新）
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './css/title.css',
  './css/game.css',
  './js/config.js',
  './js/sfx.js',
  './js/bg.js',
  './js/bgm-tracks.js',
  './js/bgm-engine.js',
  './js/board.js',
  './js/render.js',
  './js/title.js',
  './js/game.js',
  './js/input.js',
  './js/debug.js',
  './js/main.js'
];

// 媒体资源（体积大，很少变化，走缓存优先；单个失败不影响更新）
const MEDIA_ASSETS = [
  './assets/tiles/pokemon.png',
  './assets/tiles/greece.png',
  './assets/tiles/sushi.png',
  './assets/tiles/kawai.png',
  './assets/sounds/select.wav',
  './assets/sounds/start.wav',
  './assets/sounds/match.wav',
  './assets/sounds/same_bad.wav',
  './assets/sounds/bad.wav',
  './assets/sounds/hint.wav',
  './assets/sounds/shuffle.wav',
  './assets/sounds/undo.wav',
  './assets/sounds/win1.wav',
  './assets/sounds/win2.wav',
  './assets/sounds/win3.wav',
  './assets/sounds/lose.wav',
  './assets/sounds/exit.wav',
  './assets/sounds/pause.wav',
  './assets/sounds/rank.wav',
  './assets/sounds/magic.wav',
  './assets/sounds/bomb.wav',
  './assets/icons/icon-180.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png'
];

// 单个文件安全缓存（失败不抛错）
async function safeCache(cache, url, fetchOptions) {
  try {
    const res = await fetch(new Request(url, fetchOptions));
    if (res && res.ok) {
      await cache.put(url, res);
    }
  } catch (e) {
    // 忽略单个文件超时或波动，不拖垮整个更新
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      // 代码文件强制刷新缓存
      await Promise.all(APP_SHELL.map((url) => safeCache(cache, url, { cache: 'no-cache' })));
      // 媒体资源尽量复用已有缓存，避免重复大流量下载
      await Promise.all(MEDIA_ASSETS.map((url) => safeCache(cache, url)));
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // 1. 图片、音效、图标：缓存优先
  if (url.pathname.includes('/assets/')) {
    event.respondWith(
      caches.match(event.request, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return res;
        }).catch(() => new Response('', { status: 503, statusText: 'Offline' }));
      })
    );
    return;
  }

  // 2. HTML / CSS / JS / manifest.json：网络优先（离线回退缓存）
  event.respondWith(
    fetch(url.href, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(async () => {
        const cached = await caches.match(event.request, { ignoreSearch: true });
        if (cached) return cached;
        if (event.request.mode === 'navigate') {
          return caches.match('./index.html');
        }
        return new Response('', { status: 503, statusText: 'Offline' });
      })
  );
});