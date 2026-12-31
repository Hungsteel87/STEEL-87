// Service worker tối thiểu: chỉ để trình duyệt cho phép "Cài ứng dụng". Không lưu dữ liệu nghiệp vụ.
self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) { });
