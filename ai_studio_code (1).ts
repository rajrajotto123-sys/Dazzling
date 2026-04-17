import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import config from '../firebase-applet-config.json';

const app = initializeApp(config);
export const db = getFirestore(app, config.firestoreDatabaseId);
export const auth = getAuth(app);

// Custom error handler for security rules visibility
export const handleFirestoreError = (error: any, op: string, path: string) => {
  console.error(`Firestore ${op} failed on ${path}:`, error);
  throw error;
};