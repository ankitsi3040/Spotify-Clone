import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBlnvBGztsUtSzLJuj-QtNngGyKBxING10",
  authDomain: "song-site-fe891.firebaseapp.com",
  projectId: "song-site-fe891",
  appId: "1:633906383136:web:3b230e8d150c47bc7d6f45"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

window.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("googleLoginBtn");
  const logoutBtn = document.getElementById("logoutBtn");
  const text = document.querySelector(".explorepremium");

  // LOGIN
  loginBtn.addEventListener("click", async () => {
    try {
      await signInWithPopup(auth, provider);
    } catch (err) {
      alert(err.message);
    }
  });

  // LOGOUT
  logoutBtn.addEventListener("click", async () => {
    try {
      await signOut(auth);
      console.log("User logged out");
    } catch (err) {
      console.error(err);
    }
  });

  // AUTH STATE CHANGE
  onAuthStateChanged(auth, (user) => {
    if (user) {
      text.innerText = `Hello, ${user.displayName}`;
      loginBtn.style.display = "none";
      logoutBtn.style.display = "inline-block";
    } else {
      text.innerText = "Explore Premium";
      loginBtn.style.display = "inline-block";
      logoutBtn.style.display = "none";
    }
  });
});
