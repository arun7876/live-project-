// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAlIYN6isMs_poWiDFtPUki5OldmeJ_SuQ",
  authDomain: "hcp-project-ea356.firebaseapp.com",
  projectId: "hcp-project-ea356",
  storageBucket: "hcp-project-ea356.firebasestorage.app",
  messagingSenderId: "603304178809",
  appId: "1:603304178809:web:26e933d3cd6d6ca198d0a8",
  measurementId: "G-EPVP2QP5XY"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged };
