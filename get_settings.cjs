const admin = require('firebase-admin');
const { getFirestore } = require('firebase-admin/firestore');
const fs = require('fs');

async function run() {
  const config = JSON.parse(fs.readFileSync('firebase-applet-config.json', 'utf8'));
  admin.initializeApp({
    projectId: config.projectId
  });
  
  const db = getFirestore();
  const doc = await db.collection('portfolio').doc('globalSettings').get();
  console.log(doc.data());
}

run().catch(console.error);
