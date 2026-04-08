import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { getFirestore, doc, setDoc, getDoc } from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCbrNP1V-7tRCgXqiuyB0qs94uHn2VOLjs",
    authDomain: "neuronavi-a31c8.firebaseapp.com",
    projectId: "neuronavi-a31c8",
    storageBucket: "neuronavi-a31c8.firebasestorage.app",
    messagingSenderId: "140851845966",
    appId: "1:140851845966:web:38bee30c8dbd6f266f9c1f",
    measurementId: "G-VVCBYCCYXP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const googleProvider = new GoogleAuthProvider();

export { auth, db, storage, googleProvider, signInWithPopup, signOut, onAuthStateChanged, doc, setDoc, getDoc, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile, ref, uploadBytes, getDownloadURL };
