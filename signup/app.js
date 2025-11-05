import { app, auth, db } from "../firbase.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
import {
  ref,
  set,
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";

const signupForm = document.getElementById("signupForm");
const signupText = document.getElementById("signupText");
const signupSpinner = document.getElementById("signupSpinner");
const signupError = document.getElementById("signupError");

signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value;

  const phone = document.getElementById("patientPhone").value;
  const gender = document.getElementById("patientGender").value;
  const age = document.getElementById("patientAge").value;
  const city = document.getElementById("patientCity").value;
  const address = document.getElementById("patientAddress").value;
  const bloodGroup = document.getElementById("patientBloodGroup").value;

  signupText.textContent = "Creating account...";
  signupSpinner.classList.remove("hidden");
  // signupError.classList.add("hidden");

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    const user = userCredential.user;

    await set(ref(db, "patients/" + user.uid), {
      uid: user.uid,
      name,
      email,
      role: "patient",
      phone,
      gender,
      age,
      city,
      address,
      bloodGroup,
      createdAt: new Date().toISOString(),
    });

    alert("Signup successful ✅ Redirecting to login...");
    window.location.href = "../login/login.html";
  } catch (error) {
    signupError.textContent = error.message;
    // signupError.classList.remove("hidden");
  }

  signupText.textContent = "Sign Up";
  signupSpinner.classList.add("hidden");
});
