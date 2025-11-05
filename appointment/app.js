import { auth, db } from "../firbase.js"; 

import {
  ref,
  onValue,
  remove,
  query,
  orderByChild,
  equalTo,
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-database.js";

import {
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js";


document.getElementById("logoutBtn").addEventListener("click", () => {
  signOut(auth).then(() => (location.href = "../login/login.html"));
});

onAuthStateChanged(auth, (user) => {
  if (!user) {
    location.href = "../login/login.html";
    return;
  }
  loadAppointments(user.uid);
});

function loadAppointments(uid) {
  const appointmentsQuery = query(
    ref(db, "appointments"),
    orderByChild("userId"),
    equalTo(uid)
  );

  onValue(appointmentsQuery, (snapshot) => {
    const container = document.getElementById("appointments");
    container.innerHTML = "";

    if (!snapshot.exists()) {
      container.innerHTML = `
        <p class="text-center text-gray-500 py-10">
          No appointments yet. Book one!
        </p>`;
      return;
    }

    Object.entries(snapshot.val()).forEach(([id, apt]) => {
      const card = document.createElement("div");
      card.className = "bg-white p-6 rounded-xl shadow";
      card.innerHTML = `
        <div class="flex justify-between items-start">
          <div>
            <h3 class="font-bold text-xl">${apt.doctor}</h3>
            <p class="text-gray-600">${apt.date} • ${apt.time}</p>
            <p class="mt-2">${apt.reason || "No reason provided"}</p>
          </div>
          <div class="text-right">
            <span class="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
              ${apt.status || "Booked"}
            </span>
            <button onclick="cancelAppointment('${id}')"
              class="block mt-3 text-red-600 text-sm">
              Cancel
            </button>
          </div>
        </div>
      `;
      container.appendChild(card);
    });
  });
}

window.cancelAppointment = (id) => {
  if (confirm("Cancel this appointment?")) {
    remove(ref(db, `appointments/${id}`));
  }
};
