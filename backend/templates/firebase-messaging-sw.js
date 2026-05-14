importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "{{ firebase_api_key }}",
  projectId: "{{ firebase_project_id }}",
  messagingSenderId: "{{ firebase_messaging_sender_id }}",
  appId: "{{ firebase_app_id }}"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  const { title, body } = payload.notification || {};
  self.registration.showNotification(title || 'YEN Golf', {
    body: body || '',
    icon: '/static/images/logo.png'
  });
});
