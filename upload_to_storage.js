import { initializeApp } from 'firebase/app';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';

const firebaseConfig = JSON.parse(readFileSync('./firebase-applet-config.json', 'utf8'));
const app = initializeApp(firebaseConfig);
const storage = getStorage(app);

async function run() {
  const imageDir = './public/images';
  const files = readdirSync(imageDir);
  const urls = {};
  for (const file of files) {
    if (!file.endsWith('.jpg') && !file.endsWith('.png')) continue;
    const filePath = join(imageDir, file);
    const data = readFileSync(filePath);
    const fileRef = ref(storage, `portfolio/images/${file}`);
    console.log(`Uploading ${file}...`);
    await uploadBytes(fileRef, data, { contentType: 'image/jpeg' });
    const url = await getDownloadURL(fileRef);
    console.log(`Uploaded ${file}: ${url}`);
    urls[file] = url;
  }
  
  // Write the URLs to a local file for reference
  import('fs').then(fs => {
     fs.writeFileSync('uploaded_urls.json', JSON.stringify(urls, null, 2));
  });
  console.log("All uploads complete.");
  process.exit(0);
}

run().catch(console.error);
