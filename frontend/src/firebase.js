// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCWhnzHhRUmthiAKSa_FV0tsQXiRLIGftQ",
  authDomain: "sihuser-fa4fa.firebaseapp.com",
  projectId: "sihuser-fa4fa",
  storageBucket: "sihuser-fa4fa.firebasestorage.app",
  messagingSenderId: "707378356070",
  appId: "1:707378356070:web:4dadc1dc9f5f8160bd32a7",
  measurementId: "G-8MWDC54M1E"
};

const app = initializeApp(firebaseConfig);

// 🔹 Create and export auth + provider
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();