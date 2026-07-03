import { initializeApp } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';
import { getStorage, connectStorageEmulator } from 'firebase/storage';

// Mock Firebase config for development/testing
const firebaseConfig = {
  apiKey: 'AIzaSyABC123DEF456GHI789JKL012MNO345PQR',
  authDomain: 'distributor-core-os.firebaseapp.com',
  projectId: 'distributor-core-os',
  storageBucket: 'distributor-core-os.appspot.com',
  messagingSenderId: '123456789012',
  appId: '1:123456789012:web:abcdef123456ghijklmno',
};

let app: any;
let auth: any;
let firestore: any;
let storage: any;

export const initializeFirebase = () => {
  try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    firestore = getFirestore(app);
    storage = getStorage(app);

    console.log('[Firebase] Firebase initialized successfully');
  } catch (error) {
    console.error('[Firebase] Error initializing Firebase:', error);
  }
};

export { auth, firestore, storage };
