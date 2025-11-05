import { app, auth, db } from "../firbase.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
import {
  ref,
  push,
  onValue,
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";

const form = document.getElementById("appointmentForm");
const doctorOption = document.getElementById("doctorSelect");

onAuthStateChanged(auth, (user) => {
  if (!user) {
    alert("Please login to book an appointment!");
    window.location.href = "../login/login.html";
  }
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const user = auth.currentUser;
  if (!user) {
    alert("Please login first");
    return;
  }

  const appointmentData = {
    patientName: document.getElementById("patientName").value,
    doctor: document.getElementById("doctorSelect").value,
    date: document.getElementById("appointmentDate").value,
    time: document.getElementById("appointmentTime").value,
    reason: document.getElementById("appointmentReason").value,
    userId: user.uid,
    createdAt: new Date().toISOString(),
  };
  console.log(appointmentData, "appointmentData");

  try {
    await push(ref(db, "appointments/"), appointmentData);
    alert("✅ Appointment booked successfully!");
    window.location.href = "../appointment/my-appointment.html";
    form.reset();
  } catch (error) {
    alert("❌ Error: " + error.message);
  }
});

function loadDoctors() {
  const doctorRef = ref(db, "doctorData");

  onValue(doctorRef, (snapshot) => {
    doctorOption.innerHTML = `<option value="">Select Doctor</option>`;

    snapshot.forEach((child) => {
      const d = child.val();
      doctorOption.innerHTML += `
        <option value="${d.name}">${d.name} - ${d.speciality}</option>
      `;
    });
  });
}

loadDoctors();
