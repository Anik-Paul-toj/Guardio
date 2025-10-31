import { getAnalytics } from 'firebase/analytics';
import { initializeApp } from 'firebase/app';
import { Auth, getAuth, GoogleAuthProvider, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { Platform } from 'react-native';

// Your Firebase config object
// IMPORTANT: Replace these placeholder values with your actual Firebase web app config
const firebaseConfig = {
  apiKey: "AIzaSyAsRDBT1_OkTOVJXa92Z4veoqRbra3-T2o",
  authDomain: "guardio-500a0.firebaseapp.com",
  projectId: "guardio-500a0",
  storageBucket: "guardio-500a0.firebasestorage.app",
  messagingSenderId: "306632039905",
  appId: "1:306632039905:web:a05da0839bbd6425b8c6a0",
  measurementId: "G-25GG6SNYS7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth with proper persistence
let auth: Auth;
if (Platform.OS === 'web') {
  auth = getAuth(app);
} else {
  // For React Native, Firebase v12 handles persistence automatically
  // but we can still use initializeAuth to avoid the warning
  try {
    auth = initializeAuth(app);
  } catch (error) {
    // If already initialized, get the existing instance
    auth = getAuth(app);
  }
}

// Google Auth Provider
const googleProvider = new GoogleAuthProvider();

// Initialize Firestore
const db = getFirestore(app);

// Initialize Analytics (only for web)
let analytics;
if (Platform.OS === 'web') {
  analytics = getAnalytics(app);
}

export { analytics, auth, db, googleProvider };
export default app;
