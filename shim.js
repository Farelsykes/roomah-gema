const CFG={apiKey:"AIzaSyDZwC1rEq7amVlmJeV0mfQpcwOvlYS-gRM",authDomain:"roomah-gema.firebaseapp.com",projectId:"roomah-gema",storageBucket:"roomah-gema.firebasestorage.app",messagingSenderId:"879295196591",appId:"1:879295196591:web:878979782d77fce0ae935a"};
const VAPID='BOnhtbZKObS7fz3t_ynIsvkyF37NWxfukHQA7g_9Ulo_ksSqpDNTttpdQ9JFhILZz69kUo0WoDdhTQiSR_AZiXQ';
const app=firebase.initializeApp(CFG,'roomah');
const fa=app.auth(),fs=app.firestore();
const map=p=>p.replace(/^stok(?=\/|$)/,'rg_stok');
window.claude={use:async()=>({collection:c=>fs.collection(map(c)),doc:p=>{const r=fs.doc(map(p));return{update:d=>r.update(d),set:d=>r.set(d),delete:()=>r.delete()}}})};
