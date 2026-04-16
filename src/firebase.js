import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCTUMhC6rppIkL73-k75Kw1KmzPUN9492k",
  authDomain: "debate-cf370.firebaseapp.com",
  projectId: "debate-cf370",
  storageBucket: "debate-cf370.firebasestorage.app",
  messagingSenderId: "1049334018150",
  appId: "1:1049334018150:web:2190cbb1e075534983bda7",
  measurementId: "G-WQ60ZCEB4L"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export { auth, db, storage, analytics };
export default app;
