// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCKqfGlCV2gETW74LAjiA64Y0jbzpwpf3E",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "hcp-project-2e390.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "hcp-project-2e390",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "hcp-project-2e390.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "959005556019",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:959005556019:web:bfdaebf8efe52f47a5d246",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-G2P5KEH865",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged };
