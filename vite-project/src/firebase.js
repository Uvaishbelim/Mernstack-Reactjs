// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyANJuNnrGSYTgggtmJg612YXgRiAipD8PQ",
  authDomain: "fir-2990c.firebaseapp.com",
  projectId: "fir-2990c",
  storageBucket: "fir-2990c.firebasestorage.app",
  messagingSenderId: "580274142112",
  appId: "1:580274142112:web:23526446beb5de267482c5",
  measurementId: "G-32K0H0E37C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app)
export{db}