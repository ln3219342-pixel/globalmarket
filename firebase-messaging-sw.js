importScripts("https://www.gstatic.com/firebasejs/12.13.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/12.13.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyCJOwemdpVk2Tkt8_1GHmVCgMjwsGP0h1M",
  authDomain: "marketworld-6f705.firebaseapp.com",
  projectId: "marketworld-6f705",
  storageBucket: "marketworld-6f705.firebasestorage.app",
  messagingSenderId: "210817038456",
  appId: "1:210817038456:web:42a2a98fbd7cf771d1158d"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  self.registration.showNotification(payload.notification.title, {
    body: payload.notification.body,
    icon: "/icon-192.png"
  });
});