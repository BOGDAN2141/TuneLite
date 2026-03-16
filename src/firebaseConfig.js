import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDx6TodAIIHxNptI48fHP5w1tjz0HRUVf8",
  authDomain: "tunelite-891c4.firebaseapp.com",
  databaseURL: "https://tunelite-891c4-default-rtdb.firebaseio.com", // ✅ Убраны пробелы в конце!
  projectId: "tunelite-891c4",
  storageBucket: "tunelite-891c4.firebasestorage.app",
  messagingSenderId: "743686621662",
  appId: "1:743686621662:web:4435d7b84cebc67161f54f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);
export const auth = getAuth(app);