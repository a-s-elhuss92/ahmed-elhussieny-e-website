import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { readFileSync } from 'fs';

const serviceAccount = JSON.parse(readFileSync('./firebase-applet-config.json', 'utf8'));

const app = initializeApp({
  credential: cert(serviceAccount.admin_credentials)
});

const db = getFirestore(app);

async function test() {
  try {
    await db.collection('test').doc('test').set({ timestamp: Date.now() });
    console.log("Write successful!");
  } catch(e) {
    console.error("Write failed:", e);
  }
}
test();
