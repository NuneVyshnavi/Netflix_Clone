import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyACwsH11-IrLc97TIGt1fbYQ7RWRSErH_4",
  authDomain: "netflix-clone-34d9d.firebaseapp.com",
  projectId: "netflix-clone-34d9d",
  storageBucket: "netflix-clone-34d9d.firebasestorage.app",
  messagingSenderId: "232738714946",
  appId: "1:232738714946:web:725a6dd0a47b95f0ad44db"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);