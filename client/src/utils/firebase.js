
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-f0f06.firebaseapp.com",
  projectId: "interviewiq-f0f06",
  storageBucket: "interviewiq-f0f06.firebasestorage.app",
  messagingSenderId: "1008374420051",
  appId: "1:1008374420051:web:ee973a4d1a08c226feeca6"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}