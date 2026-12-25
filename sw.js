// версия 3 (2026-12-25): настоящий Web Push — уведомление приходит при закрытой странице
// sw.js — уведомления (Android Chrome и iPhone «на экране Домой»). Ничего не кэширует.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
// push: в нём нет текста сообщения и имён — только факт «пришло новое». Сам текст страница читает после открытия по подписанному каналу.
// Safari требует показывать уведомление на каждый push (иначе отключает подписку), поэтому показываем всегда.
// Один tag + renotify: каждое новое сообщение звучит, но в списке не копятся дубли.
self.addEventListener('push', (e) => {
  e.waitUntil(self.registration.showNotification('Чат', {
    body: 'Новое сообщение', tag: 'chat-new', renotify: true, icon: 'icon-192.png', data: { open: './' },
  }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((cs) => {
    for (const c of cs) if ('focus' in c) return c.focus();
    return self.clients.openWindow('./');
  }));
});
