// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth"; // We added this to use Authentication!

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyCR9-2NqLY6DKsMGaMxOEx_Vag5t4cyb3A",
    authDomain: "wonder-vista-8806e.firebaseapp.com",
    projectId: "wonder-vista-8806e",
    storageBucket: "wonder-vista-8806e.firebasestorage.app",
    messagingSenderId: "1080122764311",
    appId: "1:1080122764311:web:048f085d258d35086cc052",
    measurementId: "G-SLGK7VNS3G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app); // We export this so we can import it in AuthContext.jsx