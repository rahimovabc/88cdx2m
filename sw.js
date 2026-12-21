// версия 2 (2026-12-21): новая страница — дубль сообщений, имя «Каландар»
// sw.js — нужен для уведомлений (Android Chrome и iPhone «на экране Домой»). Ничего не кэширует.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
    for (const c of cs) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./');
  }));
});
