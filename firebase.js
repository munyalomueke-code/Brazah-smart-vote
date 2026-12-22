
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBkp7QJoPuSVk94NcVIhxpOTFxcxpzv3M8",
  authDomain: "brazah-smart-vote.firebaseapp.com",
  projectId: "brazah-smart-vote",
  storageBucket: "brazah-smart-vote.firebasestorage.app",
  messagingSenderId: "752610776282",
  appId: "1:752610776282:web:0d778c70cd702fda3ac1e3"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
