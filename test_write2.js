import { initializeApp } from 'firebase/app';
import { getFirestore, doc, setDoc } from 'firebase/firestore';
import { readFileSync } from 'fs';

const firebaseConfig = JSON.parse(readFileSync('./firebase-applet-config.json', 'utf8'));

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function test() {
  try {
    await setDoc(doc(db, 'test', 'test'), { timestamp: Date.now() });
    console.log("Write successful!");
    process.exit(0);
  } catch(e) {
    console.error("Write failed:", e);
    process.exit(1);
  }
}
test();
