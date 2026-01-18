
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyA6gELFRW5L-yMqBccMICoVo9yaglVlLpM",
  authDomain: "edit-badi.firebaseapp.com",
  projectId: "edit-badi",
  storageBucket: "edit-badi.firebasestorage.app",
  messagingSenderId: "779635153696",
  appId: "1:779635153696:web:efec1fe06bae50d4bed545"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);
