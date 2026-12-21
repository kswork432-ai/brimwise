// Shows reminder notifications that Brimwise's server sends, also while the app is closed.
// Nothing is stored here and nothing is sent anywhere.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  let note = {};
  try {
    note = event.data ? event.data.json() : {};
  } catch {
    note = { title: event.data ? event.data.text() : '' };
  }
  event.waitUntil(
    self.registration.showNotification(note.title || 'Brimwise', {
      body: note.body || '',
      tag: note.tag,
      data: note.data || {},
      icon: new URL('icon.png', self.registration.scope).href,
    }),
  );
});

// A tap opens the Plan page, where the reminder can be marked done.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = new URL('plan', self.registration.scope).href;
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((open) => {
      const app = open.find((client) => 'focus' in client);
      if (app) return app.navigate(url).then((client) => (client || app).focus());
      return self.clients.openWindow(url);
    }),
  );
});
