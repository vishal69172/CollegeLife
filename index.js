// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAFpiRyWKTPhyyP97cgW2tWqlut4orHigw",
  authDomain: "campuslife-98a42.firebaseapp.com",
  projectId: "campuslife-98a42",
  storageBucket: "campuslife-98a42.firebasestorage.app",
  messagingSenderId: "1080303103330",
  appId: "1:1080303103330:web:dd0d460ad1754c3eb2103b",
  measurementId: "G-YS0T7L9YVT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
console.log(db);