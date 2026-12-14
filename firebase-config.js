import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAIJ7GYagk1heqo_JhJscEbQD4-LNBYroc",
  authDomain: "arcade-kreyol-c98dc.firebaseapp.com",
  projectId: "arcade-kreyol-c98dc",
  storageBucket: "arcade-kreyol-c98dc.firebasestorage.app",
  messagingSenderId: "991265761046",
  appId: "1:991265761046:web:f2524ce6dd8be80d37d237"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
