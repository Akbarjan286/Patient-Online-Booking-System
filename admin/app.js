import { app, auth, db } from "../firbase.js";
import {
  ref,
  onValue,
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";

const table = document.getElementById("adminAppointments");


const totalDoctors = document.getElementById("totalDoctors");
const totalPatients = document.getElementById("totalPatients");
const totalAppointments = document.getElementById("totalAppointments");


document.getElementById("logoutAdmin").onclick = () => {
  alert("Logged out successfully");
  window.location.href = "../login/login.html";
};


function loadCounts() {
  onValue(ref(db, "doctorData"), (snap) => {
    totalDoctors.innerText = snap.size; 
  });

  onValue(ref(db, "patients"), (snap) => {
    totalPatients.innerText = snap.size; 
  });

  onValue(ref(db, "appointments"), (snap) => {
    totalAppointments.innerText = snap.size;
  });
}

function loadAppointments() {
  const appointmentRef = ref(db, "appointments");

  onValue(appointmentRef, (snapshot) => {
    table.innerHTML = "";

    snapshot.forEach((child) => {
      const d = child.val();

      table.innerHTML += `
        <tr class="border-b">
          <td class="p-3">${d.patientName}</td>
          <td class="p-3">${d.doctorName || d.doctor}</td>
          <td class="p-3">${d.date}</td>
        </tr>
      `;
    });
  });
}
loadCounts();
loadAppointments();
