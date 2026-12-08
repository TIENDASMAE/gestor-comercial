
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyByHuywhzQVWZJUs43uCQLfrvMEGgV8pMI",
  authDomain: "gestor-comercial-3bc82.firebaseapp.com",
  projectId: "gestor-comercial-3bc82",
  storageBucket: "gestor-comercial-3bc82.firebasestorage.app",
  messagingSenderId: "455332641464",
  appId: "1:455332641464:web:2d0eec6733b4d55475124d",
  measurementId: "G-YJ0Y95ZGD9"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
