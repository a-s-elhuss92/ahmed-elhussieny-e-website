import React, { createContext, useContext, useState, useEffect } from 'react';
import { db } from './firebase';
import { doc, getDoc, onSnapshot, setDoc } from 'firebase/firestore';
import { portfolioData as defaultData } from './data';

const ContentContext = createContext<any>(null);

export const ContentProvider = ({ children }: { children: React.ReactNode }) => {
  const [data, setData] = useState(defaultData);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'portfolio', 'content'), (docSnap) => {
      if (docSnap.exists()) {
        // Deep merge default with Firestore data
        const mergeDeep = (target: any, source: any) => {
          const isObject = (obj: any) => obj && typeof obj === 'object' && !Array.isArray(obj);
          if (!isObject(target) || !isObject(source)) {
            return source;
          }
          Object.keys(source).forEach(key => {
            const targetValue = target[key];
            const sourceValue = source[key];
            if (Array.isArray(targetValue) && Array.isArray(sourceValue)) {
              target[key] = sourceValue;
            } else if (isObject(targetValue) && isObject(sourceValue)) {
              target[key] = mergeDeep(Object.assign({}, targetValue), sourceValue);
            } else {
              target[key] = sourceValue;
            }
          });
          return target;
        };
        // Clone default data to prevent mutating the original
        const clonedDefault = JSON.parse(JSON.stringify(defaultData));
        setData(mergeDeep(clonedDefault, docSnap.data()));
      }
    });
    return () => unsub();
  }, []);

  const updateContent = async (newData: any) => {
    try {
      await setDoc(doc(db, 'portfolio', 'content'), newData, { merge: true });
    } catch (err) {
      console.error('Error updating content:', err);
      throw err;
    }
  };

  return (
    <ContentContext.Provider value={{ data, updateContent }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => useContext(ContentContext);
