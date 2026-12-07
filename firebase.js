import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyBQUN8hcjN_ugkV1mdwLRKnsvtxiV45_xo",
  authDomain: "hundeklubben-9c28f.firebaseapp.com",
  projectId: "hundeklubben-9c28f",
  storageBucket: "hundeklubben-9c28f.firebasestorage.app",
  messagingSenderId: "285466849029",
  appId: "1:285466849029:web:4d49e92f33fa5d38e9516c"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);