// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB7EKtLq1PGzmAlWlbMMZJ0_FAhTrQ_Gto",
  authDomain: "testing-rutas.firebaseapp.com",
  projectId: "testing-rutas",
  storageBucket: "testing-rutas.firebasestorage.app",
  messagingSenderId: "690772586257",
  appId: "1:690772586257:web:3d40a17e76e744425366b0"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);