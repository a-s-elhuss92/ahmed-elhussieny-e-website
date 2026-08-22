import { db } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const CHUNK_SIZE = 900 * 1024;

export const saveFileToDB = async (collectionName: string, docId: string, dataUrl: string) => {
  try {
    const numChunks = Math.ceil(dataUrl.length / CHUNK_SIZE);
    for(let i = 0; i < numChunks; i++) {
      const chunkData = dataUrl.slice(i * CHUNK_SIZE, (i+1) * CHUNK_SIZE);
      await setDoc(doc(db, collectionName, `${docId}_chunk_${i}`), { data: chunkData });
    }
    await setDoc(doc(db, collectionName, docId), { chunks: numChunks, hasFile: true }, { merge: true });
    return true;
  } catch (err) {
    console.error(`Error saving ${docId}`, err);
    throw err;
  }
};

export const loadFileFromDB = async (collectionName: string, docId: string): Promise<string | null> => {
  try {
    const docSnap = await getDoc(doc(db, collectionName, docId));
    if (!docSnap.exists()) return null;
    
    const data = docSnap.data();
    if (data.url) return data.url;
    
    if (data.chunks) {
      let fullData = "";
      for (let i = 0; i < data.chunks; i++) {
        const chunkSnap = await getDoc(doc(db, collectionName, `${docId}_chunk_${i}`));
        if (chunkSnap.exists()) fullData += chunkSnap.data().data;
      }
      return fullData;
    }
    
    if (data.data) return data.data;
    
    return null;
  } catch (err) {
    console.error(`Error loading ${docId}`, err);
    return null;
  }
};

export const deleteFileFromDB = async (collectionName: string, docId: string) => {
  try {
    await setDoc(doc(db, collectionName, docId), { chunks: null, data: null, url: null, hasFile: false }, { merge: true });
  } catch (err) {
    console.error(`Error deleting ${docId}`, err);
    throw err;
  }
};
