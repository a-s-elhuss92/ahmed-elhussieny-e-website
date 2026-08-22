const { initializeApp } = require('firebase/app');
const { getFirestore, doc, getDoc, setDoc } = require('firebase/firestore');
const fs = require('fs');
const firebaseConfig = JSON.parse(fs.readFileSync('firebase-applet-config.json', 'utf8'));
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
setDoc(doc(db, 'portfolio', 'globalSettings'), { heroVideoUrl: '/video4.mp4' }, { merge: true }).then(() => {
  console.log("Updated db successfully");
  process.exit(0);
}).catch(console.error);
