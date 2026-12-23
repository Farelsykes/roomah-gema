importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:"AIzaSyDZwC1rEq7amVlmJeV0mfQpcwOvlYS-gRM",authDomain:"roomah-gema.firebaseapp.com",projectId:"roomah-gema",storageBucket:"roomah-gema.firebasestorage.app",messagingSenderId:"879295196591",appId:"1:879295196591:web:878979782d77fce0ae935a"});
const messaging=firebase.messaging();
messaging.onBackgroundMessage(m=>{const d=m.data||{};return self.registration.showNotification(d.title||'Roomah Gema',{body:d.body||'',icon:'icon-192.png',tag:'rg-pagi'})});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('./'))});
