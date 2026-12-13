// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCz2qGhxHDum_N1lS-xA63Bl55gk5J4bk8",
  authDomain: "qltccg-app.firebaseapp.com",
  projectId: "qltccg-app",
  storageBucket: "qltccg-app.firebasestorage.app",
  messagingSenderId: "906168162709",
  appId: "1:906168162709:web:9240b0251f67bd5d127e9c",
  measurementId: "G-R1JHSG33QX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);