import { app, auth, db } from "../../firbase.js";
import {
  ref,
  onValue,
  push,
  set,
  remove,
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";

const table = document.getElementById("potientsTable");

document.getElementById("logoutAdmin").onclick = () =>
  (location.href = "../login/login.html");

// ✅ Load Doctors & Bind Delete
function loadDoctors() {
  const doctorRef = ref(db, "patients");

  onValue(doctorRef, (snapshot) => {
    table.innerHTML = "";

    snapshot.forEach((child) => {
      const d = child.val();
      const id = child.key; 

      console.log(d, "d");
      table.innerHTML += `
        <tr class="border-b">
          <td class="p-3">${d.name}</td>
          <td class="p-3">${d.email}</td>
          <td class="p-3">${d.phone}</td>
          <td class="p-3">
            <button class="text-red-600" data-id="${id}">
                  <i class="fas fa-trash"></i>
            </button>
          </td>
        </tr>
      `;
    });

  
   document.querySelectorAll("[data-id]").forEach((btn) => {
      btn.addEventListener("click", function () {
        console.log(btn.dataset.id, "btn");
        remove(ref(db, "patients/" + btn.dataset.id));
      });
    });
  });
}

loadDoctors();


document.getElementById("logoutAdmin").onclick = () => {
  alert("Logged out successfully");
  window.location.href = "../login/login.html";
};
