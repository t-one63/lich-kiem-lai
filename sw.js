const V = 'lkl-7f4ad0469af5', FILES = ["./","app.js","app.css","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","img/img_01.jpg","img/img_02.jpg","img/img_03.jpg","img/img_04.jpg","img/img_05.jpg","img/img_06.jpg","img/img_07a.jpg","img/img_07b.jpg","img/img_08.jpg","img/img_09.jpg","img/img_10.jpg","img/img_11.jpg","img/img_12.jpg"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('lkl-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// Giao diện và ảnh lấy từ bộ nhớ máy để mở được khi không có mạng. Dữ liệu từ Google luôn lấy mới.
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.origin === location.origin) {
    const home = e.request.mode === 'navigate' && /\/(index\.html)?$/.test(u.pathname);
    e.respondWith(caches.open(V).then(c => c.match(home ? './' : e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
  } else if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.open('lkl-fonts').then(c => c.match(e.request).then(r => r || fetch(e.request).then(res => { c.put(e.request, res.clone()); return res; }))));
  }
});
