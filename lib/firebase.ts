// Firebase configuration
// TODO: Replace with your actual Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBuLzPwBVErDf1_YWryPxN-7M55kNkHxL8",
  authDomain: "optima-finops.firebaseapp.com",
  projectId: "optima-finops",
  storageBucket: "optima-finops.firebasestorage.app",
  messagingSenderId: "406425588578",
  appId: "1:406425588578:web:ba881f99e6d0eab9c7123b",
  measurementId: "G-JQLD869T6W",
};

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

export default app;
