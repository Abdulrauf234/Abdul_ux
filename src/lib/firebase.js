import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Firebase Web App public client identifiers (overridable via .env / host env vars)
const DEFAULT_PUBLIC_FIREBASE_CONFIG = {
  apiKey: 'AIzaSyCPLf7HRxjn9vD-hX63RBgiKyss4ZGJ0oo',
  authDomain: 'abduldx-9c235.firebaseapp.com',
  projectId: 'abduldx-9c235',
  storageBucket: 'abduldx-9c235.firebasestorage.app',
  messagingSenderId: '685097209712',
  appId: '1:685097209712:web:2db34960fd56bba0e49b5',
};

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY?.trim() || DEFAULT_PUBLIC_FIREBASE_CONFIG.apiKey,
  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN?.trim() || DEFAULT_PUBLIC_FIREBASE_CONFIG.authDomain,
  projectId:
    import.meta.env.VITE_FIREBASE_PROJECT_ID?.trim() || DEFAULT_PUBLIC_FIREBASE_CONFIG.projectId,
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET?.trim() ||
    DEFAULT_PUBLIC_FIREBASE_CONFIG.storageBucket,
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID?.trim() ||
    DEFAULT_PUBLIC_FIREBASE_CONFIG.messagingSenderId,
  appId: import.meta.env.VITE_FIREBASE_APP_ID?.trim() || DEFAULT_PUBLIC_FIREBASE_CONFIG.appId,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId
);

let app = null;
let auth = null;
let db = null;
let storage = null;

if (isFirebaseConfigured) {
  app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
}

export function isAllowedAdminEmail(email) {
  const raw = import.meta.env.VITE_ADMIN_EMAILS?.trim();
  if (!raw) return true; // Enforced server-side by firestore.rules when deployed
  const allowed = raw
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return allowed.includes((email || '').trim().toLowerCase());
}

export { app, auth, db, storage };
