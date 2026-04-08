import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { getFirestore, doc, setDoc, getDoc } from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "your firebase apikey",
    authDomain: "your domain name.firebaseapp.com",
    projectId: "your project id",
    storageBucket: "projectname.firebasestorage.app",
    messagingSenderId: "senderid",
    appId: "your api id",
    measurementId: "your id"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const googleProvider = new GoogleAuthProvider();

export { auth, db, storage, googleProvider, signInWithPopup, signOut, onAuthStateChanged, doc, setDoc, getDoc, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile, ref, uploadBytes, getDownloadURL };
