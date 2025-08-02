// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBm1DrOC9J6_j7Ptn67LYT5DVZlUiBqShU",
  authDomain: "app-e10f2.firebaseapp.com",
  projectId: "app-e10f2",
  storageBucket: "app-e10f2.firebasestorage.app",
  messagingSenderId: "980779156969",
  appId: "1:980779156969:web:a8e972f7fa928ed44bb778",
  measurementId: "G-V034CR4N9E"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);