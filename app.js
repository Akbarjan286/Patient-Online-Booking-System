import { auth } from "./firbase.js";
import {
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";

// UI elements
const navAppointmentsBtn = document.querySelector("#navAppointments");
const signupBtn = document.querySelector("#signupLink");
const userMenu = document.querySelector("#userMenu");
const userName = document.querySelector("#userName");
const logoutBtn = document.querySelector("#logoutBtn");
const loginBox = document.getElementById("guestMenu");
const LogotBox = document.getElementById("userMenu");
const bookingSection = document.querySelector("#booking");
const appointmentsSection = document.querySelector("#appointments");


onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("User logged in:", user);

    loginBox.classList.add("hidden");
    LogotBox.classList.remove("hidden");
    navAppointmentsBtn.classList.remove("hidden");

    bookingSection?.classList.remove("hidden");
    appointmentsSection?.classList.remove("hidden");
  } else {
    console.log("No user logged in");
    loginBox.classList.remove("hidden");
    LogotBox.classList.add("hidden");
    navAppointmentsBtn.classList.add("hidden");

    if (userMenu) userMenu.style.display = "none";

    bookingSection?.classList.add("hidden");
    appointmentsSection?.classList.add("hidden");
  }
});

if (logoutBtn) {
  logoutBtn.addEventListener("click", (e) => {
    e.preventDefault(); 

    const userConfirmed = confirm("You want to log out?");

    if (userConfirmed) {
      signOut(auth)
        .then(() => {
          localStorage.removeItem("user"); 
          sessionStorage.clear();
        
          window.location.href = "./login/login.html";
        })
        .catch((error) => {
          console.error("Logout failed:", error);
          alert("Logout failed. Please try again.");
        });
    }
  });
}