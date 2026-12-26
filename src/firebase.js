// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBa_NqrciyhpS5i3SLs9MbOzbejuOvT7Kk",
  authDomain: "scholarai-fee61.firebaseapp.com",
  projectId: "scholarai-fee61",
  storageBucket: "scholarai-fee61.firebasestorage.app",
  messagingSenderId: "848940683992",
  appId: "1:848940683992:web:24bf5e0921c768331e7dad"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);