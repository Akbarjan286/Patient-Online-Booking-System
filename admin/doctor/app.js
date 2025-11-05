import { app, auth, db } from "../../firbase.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";
import {
  ref,
  onValue,
  push,
  set,
  remove,
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";

const doctorForm = document.getElementById("doctorForm");
const doctorTable = document.getElementById("doctorTable");

// ✅ Add Doctor
doctorForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("docName").value;
  const speciality = document.getElementById("docSpeciality").value;
  const contact = document.getElementById("docContact").value;

  const doctorRef = ref(db, "doctorData");
  const newDocRef = push(doctorRef);

  set(newDocRef, {
    id: newDocRef.key,
    name,
    speciality,
    contact,
  })
    .then(() => {
      alert("Doctor added!");
      doctorForm.reset();
    })
    .catch((err) => alert(err));
});


function loadDoctors() {
  const doctorRef = ref(db, "doctorData");

  onValue(doctorRef, (snapshot) => {
    doctorTable.innerHTML = "";

    snapshot.forEach((child) => {
      const d = child.val();

      doctorTable.innerHTML += `
        <tr class="border-b">
          <td class="p-3">${d.name}</td>
          <td class="p-3">${d.speciality}</td>
          <td class="p-3">${d.contact}</td>
          <td class="p-3">
            <button class="deleteBtn text-red-600 hover:underline" data-id="${d.id}">Delete</button>
          </td>
        </tr>
      `;
    });

    // ✅ Attach delete buttons AFTER table render
    document.querySelectorAll("[data-id]").forEach((btn) => {
      btn.addEventListener("click", function () {
        console.log(btn.dataset.id, "btn");
        remove(ref(db, "doctorData/" + btn.dataset.id));
      });
    });
  });
}

loadDoctors();

// ✅ Logout
document.getElementById("logoutAdmin").onclick = () => {
  alert("Logged out successfully");
  window.location.href = "../login/login.html";
};
