
import { app, auth, db } from "../firbase.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
import {
  ref,
  get,
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";

const loginForm = document.getElementById("loginForm");
const loginText = document.getElementById("loginText");

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  loginText.innerText = "Logging in...";

  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    const userRef = ref(db, "users/" + user.uid);
    const userSnapshot = await get(userRef);

    if (userSnapshot.exists()) {
      console.log("User Data:", userSnapshot.val());
    }

    alert("Login Successful ✅");

    window.location.href = "../index.html"; 
  } catch (error) {
    console.error(error);
    alert(error.message);
  }

  loginText.innerText = "Login";
});
