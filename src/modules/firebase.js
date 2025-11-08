// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
     apiKey: "AIzaSyCAAaR2n0-9uY5LpzQbF4s2mnZkAJUcH2I",
     authDomain: "inbeta-4ce56.firebaseapp.com",
     projectId: "inbeta-4ce56",
     storageBucket: "inbeta-4ce56.firebasestorage.app",
     messagingSenderId: "430758771525",
     appId: "1:430758771525:web:0364048468a726ca229c2c",
     measurementId: "G-21D8FK0Q48"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export default db;