// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
const firebaseConfig = {
  apiKey: "AIzaSyBm1DrOC9J6_j7Ptn67LYT5DVZlUiBqShU",
  authDomain: "app-e10f2.firebaseapp.com",
  projectId: "app-e10f2",
  storageBucket: "app-e10f2.firebasestorage.app",
  messagingSenderId: "980779156969",
  appId: "1:980779156969:web:a8e972f7fa928ed44bb778",
  measurementId: "G-V034CR4N9E",
  databaseURL:"https://console.firebase.google.com/project/app-e10f2/database/app-e10f2-default-rtdb/data/~2Fhttps://app-e10f2-default-rtdb.asia-southeast1.firebasedatabase.app"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);