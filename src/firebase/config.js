// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration

//⚠️Esto no deberia compartirse en un proyecto real
//📚En este proyecto educativo, por simplicidad para todos, lo utilizamos asi
//👉A futuro lo reemplazarían por variables de entorno y archivo .env😉
const firebaseConfig = {
  apiKey: "AIzaSyBt5QhOm-OZ4lj7ocyZakxo5AUWkgrJ1aM",
  authDomain: "pupast-tp.firebaseapp.com",
  projectId: "pupast-tp",
  storageBucket: "pupast-tp.firebasestorage.app",
  messagingSenderId: "547844770404",
  appId: "1:547844770404:web:c6188fd90e3315061ced71"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app);

//para el login
const auth = getAuth(app);

export { db, auth };
