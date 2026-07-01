/* =============================================
   BAROLEANDO · firebase.js
   ============================================= */

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey:            "AIzaSyCN9n-VfAN8VNT4haUR9M6nRXZFCkv3C0Y",
  authDomain:        "baroleando-a412a.firebaseapp.com",
  projectId:         "baroleando-a412a",
  storageBucket:     "baroleando-a412a.firebasestorage.app",
  messagingSenderId: "38088187592",
  appId:             "1:38088187592:web:9fc1c07a719ba557618ffd",
  measurementId:     "G-5ZXQ1RCYMQ"
};

const app  = initializeApp(firebaseConfig);

export const db      = getFirestore(app);
export const storage = getStorage(app);
export const auth    = getAuth(app);
