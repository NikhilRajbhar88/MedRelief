
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBP8zQiKJMf_K7xptqrE7KO_jhr6B7WoH0",
  authDomain: "medrelief-ca467.firebaseapp.com",
  projectId: "medrelief-ca467",
  storageBucket: "medrelief-ca467.firebasestorage.app",
  messagingSenderId: "53139116007",
  appId: "1:53139116007:web:a9e538e3f8383dfca83742",
  measurementId: "G-W6Z35PBQ2M"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
