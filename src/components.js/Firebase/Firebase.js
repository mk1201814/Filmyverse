import { initializeApp } from "firebase/app";
import { getFirestore, collection } from "firebase/firestore";
import {getAuth} from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyBCvL8Z9VdnF0xr-HoNcom6u1DUWNPo2as",
  authDomain: "loginpage-f7d42.firebaseapp.com",
  projectId: "loginpage-f7d42",
  storageBucket: "loginpage-f7d42.firebasestorage.app",
  messagingSenderId: "221487102643",
  appId: "1:221487102643:web:d508c4d9edca8db1d48ec6",
  measurementId: "G-7EQXYQ1RDN"
};

const app = initializeApp(firebaseConfig);
export  const auth=getAuth(app);
export const db = getFirestore(app);
export const moviesRef = collection(db,"Movies")
export default app;
