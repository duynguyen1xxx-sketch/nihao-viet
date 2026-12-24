/* Lưu app vào máy để học không cần mạng. Đổi VER khi cập nhật nội dung. */
const VER = 'nihao-v32';
const CORE = ['./', 'index.html', 'css/app.css', 'js/app.js', 'js/native.js', 'js/vendor/hanzi-writer.min.js', 'manifest.webmanifest', 'assets/icon-192.png',
  'data/phatam.js', 'data/net.js', 'data/hsk1.js', 'data/giaotiep.js', 'data/thucte.js', 'data/chude1.js', 'data/chude2.js', 'data/chude3.js', 'data/chude4.js', 'data/chude5.js', 'data/chude6.js', 'data/hsk5.js', 'data/hsk6.js', 'data/hsk2.js', 'data/hsk3.js', 'data/hsk4.js', 'data/nangcao.js', 'data/phonthe.js', 'data/am/ds.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(VER).then(c => Promise.allSettled(CORE.map(u => fetch(u, { cache: 'reload' }).then(r => r.ok && c.put(u, r))))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VER).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || e.request.url.includes('/assets/video/')) return;  // video để trình duyệt tự tải từng đoạn
  // nét chữ Hanzi Writer (CDN) và file app: lấy cache trước, rồi lưu bản mới
  e.respondWith(caches.match(e.request).then(hit => {
    const net = fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') { const cp = r.clone(); caches.open(VER).then(c => c.put(e.request, cp)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});
